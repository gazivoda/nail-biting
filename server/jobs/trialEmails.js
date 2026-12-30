// The trial emails job. Runs hourly inside the web server (same pattern as
// weeklyEmail.js) and sends each trial user at most one email per step:
//
//   checkin on about the third day: is it working, and how to try it.
//   ending  about a day BEFORE the trial ends: the plans, and a reply-to for problems.
//   ended   a day AFTER the trial ended (the follow-up the old trialFollowup.js sent):
//           the plans first, then the feedback and review ask.
//
// Who: a trial user ('trial', or the lazily flipped 'expired') with an email address,
// no Paddle subscription and no live grant (lifetime, gift, referral days). Someone who
// paid at some point is 'cancelled', not a trial leaver, and is never mailed here. Neither is
// anyone who used the unsubscribe link in one of these emails (server/emailOptOut.js).
//
// Once only: each step has its own column on users. The job CLAIMS the row with one
// UPDATE ... WHERE column IS NULL and only the run that changed it sends; a refused or
// failed send hands the claim back, so the next hourly run retries inside the window.
// A crash between "sent" and "recorded" cannot double-send; the worst case is one lost
// email. The Resend SDK returns `{ data: null, error }` instead of throwing, so
// isSendSuccess() decides.

import { runMigrations, tableExists } from '../db/migrate.js';
import { isSendSuccess } from './weeklyEmail.js';
import { NOT_OPTED_OUT_SQL, createStopLinks, stopHeaders } from '../emailOptOut.js';
import { WEEKLY_EMAIL_MIGRATIONS } from '../weeklyEmail/prefs.js';
import { buildTrialCheckinEmail, buildTrialEndedEmail, buildTrialEndingEmail } from '../trialEmails/template.js';

export const HOUR = 60 * 60 * 1000;
/** Most emails one run will attempt, so a bug or a backlog cannot run away. */
export const MAX_SENDS_PER_RUN = 200;

export const TRIAL_EMAIL_MIGRATIONS = [
  // Existed before this module (trialFollowup.js added it without a migration id); addColumn is a no-op then.
  { id: 'trial_emails_001_followup_column', up: h => { h.addColumn('users', 'trial_followup_sent_at', 'TEXT'); } },
  { id: 'trial_emails_002_reminder_column', up: h => { h.addColumn('users', 'trial_reminder_sent_at', 'TEXT'); } },
  { id: 'trial_emails_003_checkin_column', up: h => { h.addColumn('users', 'trial_checkin_sent_at', 'TEXT'); } },
];

/**
 * The steps, in the order a person meets them. `window(now)` gives the trial_end_date range [from, until)
 * that is due at `now`; `minAgeMs` keeps a very short trial from getting the reminder right after signing up.
 */
export const TRIAL_EMAIL_STEPS = Object.freeze([
  Object.freeze({
    id: 'checkin',
    column: 'trial_checkin_sent_at',
    // Counted from the end, like the others: 4 to 5 days before it. A trial of 4 days or less never gets it.
    window: now => ({ from: now + 4 * 24 * HOUR, until: now + 5 * 24 * HOUR }),
    minAgeMs: 36 * HOUR,
    build: ({ user, appUrl, unsubscribeUrl }) => buildTrialCheckinEmail({ name: user.name, trialEndDate: user.trial_end_date, appUrl, unsubscribeUrl }),
  }),
  Object.freeze({
    id: 'ending',
    column: 'trial_reminder_sent_at',
    window: now => ({ from: now, until: now + 24 * HOUR }),
    minAgeMs: 12 * HOUR,
    build: ({ user, ...rest }) => buildTrialEndingEmail({ name: user.name, trialEndDate: user.trial_end_date, ...rest }),
  }),
  Object.freeze({
    id: 'ended',
    column: 'trial_followup_sent_at',
    // A day after the end, and no later than a week after, so a first run never mails trials that lapsed months ago.
    window: now => ({ from: now - 7 * 24 * HOUR, until: now - 24 * HOUR }),
    minAgeMs: 0,
    build: ({ user, ...rest }) => buildTrialEndedEmail({ name: user.name, ...rest }),
  }),
]);

const iso = ms => new Date(ms).toISOString();

/** Trial users due for `step` at `now`. trial_end_date and created_at are ISO strings, which compare in time order. */
export function findDue(db, step, now) {
  const { from, until } = step.window(now);
  const noGrant = tableExists(db, 'entitlements')
    ? 'AND NOT EXISTS (SELECT 1 FROM entitlements e WHERE e.user_id = users.id AND e.revoked_at IS NULL)'
    : '';
  const notOptedOut = tableExists(db, 'email_opt_outs') ? NOT_OPTED_OUT_SQL : '';
  return db.prepare(`
    SELECT * FROM users
    WHERE ${step.column} IS NULL
      AND email IS NOT NULL AND email != ''
      AND subscription_status IN ('trial', 'expired')
      AND paddle_subscription_id IS NULL
      AND trial_end_date >= ?
      AND trial_end_date <  ?
      AND created_at <= ?
      ${noGrant}
      ${notOptedOut}
  `).all(iso(from), iso(until), iso(now - step.minAgeMs));
}

/**
 * One pass over every step. Pure apart from the database and `send`.
 *
 * @param {object} p
 * @param {import('better-sqlite3').Database} p.db
 * @param {(msg: {to: string, subject: string, html: string, text: string, replyTo?: string}) => Promise<unknown>} p.send
 * @param {string} p.appUrl
 * @param {string | null} [p.lifetimeUsd]   price label while the Lifetime plan is on sale, else null
 * @param {boolean} [p.freePlan]   the free plan is on (flag free_tier): detection does not stop when the trial ends
 * @param {string} [p.replyTo]
 * @param {number} [p.now]
 */
export async function runTrialEmails({ db, send, appUrl, lifetimeUsd = null, freePlan = false, replyTo, now = Date.now(), log = console, cap = MAX_SENDS_PER_RUN, steps = TRIAL_EMAIL_STEPS }) {
  const result = { sent: 0, failed: 0, byStep: {} };
  const stopLink = createStopLinks(db, appUrl);
  for (const step of steps) {
    const claim = db.prepare(`UPDATE users SET ${step.column} = ? WHERE id = ? AND ${step.column} IS NULL`);
    const release = db.prepare(`UPDATE users SET ${step.column} = NULL WHERE id = ? AND ${step.column} = ?`);
    result.byStep[step.id] = 0;

    for (const user of findDue(db, step, now)) {
      if (result.sent + result.failed >= cap) return result;
      const stamp = iso(now);
      if (claim.run(stamp, user.id).changes !== 1) continue;

      let ok = false;
      try {
        const unsubscribeUrl = stopLink(user.id);
        const message = step.build({ user, appUrl, lifetimeUsd, freePlan, unsubscribeUrl });
        const response = await send({ to: user.email, subject: message.subject, html: message.html, text: message.text, replyTo, headers: stopHeaders(unsubscribeUrl) });
        ok = isSendSuccess(response);
        if (!ok) log.error(`[trial-emails] ${step.id} not accepted for user ${user.id}:`, response?.error?.name ?? response?.error?.message ?? 'no result');
      } catch (err) {
        log.error(`[trial-emails] ${step.id} send threw for user ${user.id}:`, err?.name ?? 'error');
      }

      if (ok) {
        result.sent++;
        result.byStep[step.id]++;
        log.log(`[trial-emails] ${step.id} sent to user ${user.id}`);
      } else {
        result.failed++;
        release.run(user.id, stamp);
      }
    }
  }
  return result;
}

/**
 * Starts the hourly job. Returns the timer, or null when no email provider is configured.
 * `lifetimeUsd` is read on every run so the emails follow the flag without a restart.
 */
export function startTrialEmailsJob({ db, send, appUrl, lifetimeUsd = () => null, freePlan = false, replyTo, env = process.env, log = console, run = runTrialEmails, setIntervalFn = setInterval }) {
  if (!env.RESEND_API_KEY) {
    log.warn('[trial-emails] RESEND_API_KEY not set, job disabled');
    return null;
  }
  runMigrations(db, [...TRIAL_EMAIL_MIGRATIONS, ...WEEKLY_EMAIL_MIGRATIONS]); // the second list has the tables behind the unsubscribe link
  const tick = () => Promise.resolve()
    .then(() => run({ db, send, appUrl, lifetimeUsd: lifetimeUsd(), freePlan, replyTo, now: Date.now(), log }))
    .catch(err => log.error('[trial-emails] run failed:', err?.message ?? err));
  tick();
  const timer = setIntervalFn(tick, HOUR);
  timer?.unref?.();
  return timer;
}
