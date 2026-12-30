// One email, once, to people whose trial ended before the free plan existed.
//
// Two stages, and the lock between them is SEND_APPROVED:
//
//   1. Locked (false): the first run freezes the list of people it would write to, and sends
//      the owner ONE email with how many there are. Nobody else gets anything.
//   2. Approved (true): each person on that frozen list gets the email once, if they still
//      qualify at that moment, then the owner gets one email with how many were sent. The list never grows, so the number the owner approved is a maximum.
//
// Who: the trial ended more than a week ago (up to a week, the trial follow-up in trialEmails.js
// covers them and already names the free plan), never paid, no live grant, did not switch the weekly
// summary off, did not use the stop link. One email per address, even with two accounts.
//
// Once only: a row leaves 'listed' before the send, and only the provider's "over the limit"
// answers put it back. Any other failure is final: a lost email is better than a second one.

import { runMigrations, tableExists } from '../db/migrate.js';
import { isSendSuccess } from './weeklyEmail.js';
import { HOUR } from './trialEmails.js';
import { NOT_OPTED_OUT_SQL, createStopLinks, stopHeaders } from '../emailOptOut.js';
import { WEEKLY_EMAIL_MIGRATIONS } from '../weeklyEmail/prefs.js';
import { buildFreePlanEmail } from '../trialEmails/template.js';

/** THE LOCK. The owner saw the number of people and said yes to it on 2026-12-30. False stops all sending. */
export const SEND_APPROVED = true;

const DAY = 24 * HOUR;
/** Most of these emails in 24 hours, so they never use up the provider's daily allowance that sign-in links need. */
export const MAX_PER_DAY = 40;
const LIMIT_ERRORS = new Set(['rate_limit_exceeded', 'daily_quota_exceeded', 'monthly_quota_exceeded']);

export const FREE_PLAN_EMAIL_MIGRATIONS = [
  {
    id: 'free_plan_email_001',
    up: h => {
      h.createTable(`
        CREATE TABLE IF NOT EXISTS free_plan_email (
          user_id    TEXT PRIMARY KEY,
          state      TEXT NOT NULL DEFAULT 'listed',
          claimed_at INTEGER
        )`);
      h.createTable(`
        CREATE TABLE IF NOT EXISTS free_plan_email_list (
          id          INTEGER PRIMARY KEY CHECK (id = 1),
          frozen_at   INTEGER NOT NULL,
          reported_at INTEGER
        )`);
    },
  },
  { id: 'free_plan_email_002_result', up: h => { h.addColumn('free_plan_email_list', 'result_reported_at', 'INTEGER'); } },
];

/** Everyone who qualifies at `now`, one account per address (the newest). */
export function findRecipients(db, now) {
  const never = (table, extra = '') => (tableExists(db, table)
    ? `AND NOT EXISTS (SELECT 1 FROM ${table} x JOIN users xu ON xu.id = x.user_id
        WHERE lower(trim(xu.email)) = lower(trim(users.email)) ${extra})`
    : '');
  const rows = db.prepare(`
    SELECT * FROM users
    WHERE email LIKE '%_@_%'
      AND subscription_status IN ('trial', 'expired')
      AND trial_end_date < ?
      AND NOT EXISTS (
        SELECT 1 FROM users pu
        WHERE lower(trim(pu.email)) = lower(trim(users.email))
          AND (pu.paddle_subscription_id IS NOT NULL
            OR pu.subscription_status NOT IN ('trial', 'expired')
            OR pu.trial_end_date >= ?))
      ${never('billing_transactions')}
      ${never('entitlements', 'AND x.revoked_at IS NULL')}
      ${never('email_preferences', 'AND x.weekly_summary = 0 AND x.opted_in_at IS NOT NULL')}
      ${NOT_OPTED_OUT_SQL}
    ORDER BY created_at DESC, id
  `).all(new Date(now - 7 * DAY).toISOString(), new Date(now - 7 * DAY).toISOString());

  const seen = new Set();
  return rows.filter(u => {
    const key = u.email.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Freezes the list on the first call; later calls change nothing. */
export function freezeList(db, now) {
  db.transaction(() => {
    const first = db.prepare('INSERT OR IGNORE INTO free_plan_email_list (id, frozen_at) VALUES (1, ?)').run(now).changes === 1;
    if (!first) return;
    const add = db.prepare('INSERT INTO free_plan_email (user_id) VALUES (?)');
    for (const user of findRecipients(db, now)) add.run(user.id);
  }).immediate();
}

/** The owner's email: numbers only, no names or addresses. */
export function buildCountEmail(users, now) {
  const age = u => (now - Date.parse(u.trial_end_date)) / DAY;
  const between = (from, to) => users.filter(u => age(u) >= from && age(u) < to).length;
  return {
    subject: `Free plan email: ${users.length} ${users.length === 1 ? 'person' : 'people'} would get it`,
    text: [
      `People whose trial ended more than a week ago and who never paid: ${users.length}`,
      '',
      `Ended 7 to 30 days ago: ${between(0, 30)}`,
      `Ended 30 to 90 days ago: ${between(30, 90)}`,
      `Ended more than 90 days ago: ${between(90, Infinity)}`,
      '',
      'Nothing has been sent to them. The email stays locked until you approve this number.',
    ].join('\n'),
  };
}

async function reportCount({ db, send, ownerEmail, now, log }) {
  // Claimed first, so a restart or a second process cannot send it twice.
  if (db.prepare('UPDATE free_plan_email_list SET reported_at = ? WHERE id = 1 AND reported_at IS NULL').run(now).changes !== 1) return false;
  const users = db.prepare('SELECT users.* FROM free_plan_email f JOIN users ON users.id = f.user_id').all();
  let ok = false;
  try {
    ok = isSendSuccess(await send({ to: ownerEmail, ...buildCountEmail(users, now) }));
  } catch { /* handled below */ }
  if (!ok) {
    db.prepare('UPDATE free_plan_email_list SET reported_at = NULL WHERE id = 1').run();
    log.error('[free-plan-email] the count could not be sent to the owner, will retry');
  }
  return ok;
}

/** Once nobody on the list is waiting any more: one email to the owner with how it went, numbers only. */
async function reportResult({ db, send, ownerEmail, now, log }) {
  if (db.prepare('UPDATE free_plan_email_list SET result_reported_at = ? WHERE id = 1 AND result_reported_at IS NULL').run(now).changes !== 1) return false;
  const count = state => db.prepare('SELECT COUNT(*) AS n FROM free_plan_email WHERE state = ?').get(state).n;
  const sent = count('sent');
  let ok = false;
  try {
    ok = isSendSuccess(await send({
      to: ownerEmail,
      subject: `Free plan email: sent to ${sent} ${sent === 1 ? 'person' : 'people'}`,
      text: [
        `Sent: ${sent}`,
        `Not accepted or unclear, not tried again: ${count('failed') + count('claimed')}`,
        `Left out because they no longer qualify: ${count('listed')}`,
      ].join('\n'),
    }));
  } catch { /* handled below */ }
  if (!ok) {
    db.prepare('UPDATE free_plan_email_list SET result_reported_at = NULL WHERE id = 1').run();
    log.error('[free-plan-email] the result could not be sent to the owner, will retry');
  }
  return ok;
}

/**
 * One pass. While `approved` is not exactly true, the only address this can write to is `ownerEmail`.
 */
export async function runFreePlanEmail({ db, send, appUrl, ownerEmail, approved = SEND_APPROVED, now = Date.now(), log = console, perDay = MAX_PER_DAY, pauseMs = 700 }) {
  const result = { reported: false, sent: 0, failed: 0 };
  freezeList(db, now);
  if (approved !== true) {
    result.reported = await reportCount({ db, send, ownerEmail, now, log });
    return result;
  }

  const stopLink = createStopLinks(db, appUrl);
  const claim = db.prepare("UPDATE free_plan_email SET state = 'claimed', claimed_at = ? WHERE user_id = ? AND state = 'listed'");
  const finish = db.prepare('UPDATE free_plan_email SET state = ? WHERE user_id = ?');
  const listed = new Set(db.prepare("SELECT user_id FROM free_plan_email WHERE state = 'listed'").all().map(r => r.user_id));
  const recent = db.prepare('SELECT COUNT(*) AS n FROM free_plan_email WHERE claimed_at > ?').get(now - DAY).n;
  const optedOut = db.prepare('SELECT user_id FROM email_opt_outs WHERE user_id = ?');

  for (const user of findRecipients(db, now).filter(u => listed.has(u.id)).slice(0, Math.max(0, perDay - recent))) {
    if (result.sent + result.failed > 0) await new Promise(r => setTimeout(r, pauseMs)); // the provider allows a few a second
    if (optedOut.get(user.id)) continue; // used the stop link while this run was going
    if (claim.run(now, user.id).changes !== 1) continue;
    let response = null;
    try {
      const unsubscribeUrl = stopLink(user.id);
      response = await send({
        to: user.email, ...buildFreePlanEmail({ name: user.name, appUrl, unsubscribeUrl }), replyTo: ownerEmail, headers: stopHeaders(unsubscribeUrl),
      });
    } catch (err) {
      log.error(`[free-plan-email] send threw for user ${user.id}:`, err?.name ?? 'error');
    }
    if (isSendSuccess(response)) {
      finish.run('sent', user.id);
      result.sent++;
      continue;
    }
    result.failed++;
    const reason = response?.error?.name;
    if (LIMIT_ERRORS.has(reason)) {
      db.prepare("UPDATE free_plan_email SET state = 'listed', claimed_at = NULL WHERE user_id = ?").run(user.id);
      log.warn(`[free-plan-email] provider limit (${reason}), the rest waits for the next run`);
      break;
    }
    finish.run('failed', user.id);
    log.error(`[free-plan-email] not accepted for user ${user.id}:`, reason ?? 'no result');
  }
  const waiting = new Set(db.prepare("SELECT user_id FROM free_plan_email WHERE state = 'listed'").all().map(r => r.user_id));
  if (!findRecipients(db, now).some(u => waiting.has(u.id))) {
    result.reported = await reportResult({ db, send, ownerEmail, now, log });
  }
  return result;
}

/** Starts the hourly job. Returns the timer, or null when no email provider is configured. */
export function startFreePlanEmailJob({ db, send, appUrl, ownerEmail, env = process.env, log = console, run = runFreePlanEmail, setIntervalFn = setInterval }) {
  if (!env.RESEND_API_KEY) return null;
  runMigrations(db, [...WEEKLY_EMAIL_MIGRATIONS, ...FREE_PLAN_EMAIL_MIGRATIONS]);
  let running = false; // a slow run must not overlap the next one
  const tick = async () => {
    if (running) return;
    running = true;
    try {
      await run({ db, send, appUrl, ownerEmail, now: Date.now(), log });
    } catch (err) {
      log.error('[free-plan-email] run failed:', err?.message ?? err);
    } finally {
      running = false;
    }
  };
  tick();
  const timer = setIntervalFn(tick, HOUR);
  timer?.unref?.();
  return timer;
}
