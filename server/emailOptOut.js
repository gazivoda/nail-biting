// "Stop emailing me": one switch per person for every optional email (the trial
// emails, the free plan email, the weekly summary). Emails a person asks for
// (sign-in links) or that answer a sign-up or a purchase are not affected.
//
//   email_opt_outs (created in server/weeklyEmail/prefs.js)
//     user_id       the account
//     opted_out_at  epoch ms of the first time they used the link
//
// The link is signed with the person's own secret in email_preferences
// (server/weeklyEmail/token.js); the pages are in server/routes/weeklyEmail.js.

import { createPrefsStore } from './weeklyEmail/prefs.js';
import { STOP_ALL_CONTEXT, signUnsubscribeToken } from './weeklyEmail/token.js';

export const STOP_ALL_PATH = '/api/email/stop';

/** For a query over `users`. By address, not only by account: one person can have two accounts. */
export const NOT_OPTED_OUT_SQL = `AND NOT EXISTS (
        SELECT 1 FROM email_opt_outs o JOIN users ou ON ou.id = o.user_id
        WHERE lower(trim(ou.email)) = lower(trim(users.email)))`;

export function createOptOutStore(db, { now = Date.now } = {}) {
  const insert = db.prepare('INSERT OR IGNORE INTO email_opt_outs (user_id, opted_out_at) VALUES (?, ?)');
  const get = db.prepare('SELECT 1 FROM email_opt_outs WHERE user_id = ?');
  return {
    stop: userId => { insert.run(String(userId), now()); },
    has: userId => get.get(String(userId)) !== undefined,
  };
}

/** Returns userId => that person's stop link. */
export function createStopLinks(db, appUrl) {
  const prefs = createPrefsStore(db);
  const base = appUrl.replace(/\/+$/, '');
  return userId => `${base}${STOP_ALL_PATH}/${signUnsubscribeToken(userId, prefs.ensure(userId).unsubscribe_secret, STOP_ALL_CONTEXT)}`;
}

/** The headers that make mail apps show their own unsubscribe button (RFC 8058). */
export const stopHeaders = url => ({
  'List-Unsubscribe': `<${url}>`,
  'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
});
