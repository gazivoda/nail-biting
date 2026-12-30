import { describe, it, expect, vi } from 'vitest';
import { createMemoryDb } from '../../test-utils/memorySqlite.js';
import { runMigrations } from '../db/migrate.js';
import { BILLING_MIGRATIONS } from '../billing/schema.js';
import { WEEKLY_EMAIL_MIGRATIONS, createPrefsStore } from '../weeklyEmail/prefs.js';
import { createOptOutStore } from '../emailOptOut.js';
import { FREE_PLAN_EMAIL_MIGRATIONS, SEND_APPROVED, findRecipients, runFreePlanEmail, startFreePlanEmailJob } from './freePlanEmail.js';

const NOW = Date.parse('2026-12-30T12:00:00Z');
const HOUR = 3600_000;
const DAY = 24 * HOUR;
const iso = ms => new Date(ms).toISOString();
const OWNER = 'owner@example.com';
const APP = 'https://stopbiting.test';
const OK = { data: { id: 'x' }, error: null };
const quiet = () => ({ log: vi.fn(), warn: vi.fn(), error: vi.fn() });

function world() {
  const db = createMemoryDb({ users: true });
  runMigrations(db, [...WEEKLY_EMAIL_MIGRATIONS, ...BILLING_MIGRATIONS, ...FREE_PLAN_EMAIL_MIGRATIONS]);
  const add = (id, { ended = 20, status = 'expired', sub = null, email = `${id}@example.com`, name = `${id} Person` } = {}) =>
    db.prepare(`INSERT INTO users (id, email, name, trial_end_date, subscription_status, paddle_subscription_id, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)`).run(id, email, name, iso(NOW - ended * DAY), status, sub, iso(NOW - (ended + 7) * DAY));
  return { db, add };
}
const ids = rows => rows.map(r => r.id).sort();
const go = (db, send, over = {}) => runFreePlanEmail({ db, send, appUrl: APP, ownerEmail: OWNER, now: NOW, log: quiet(), approved: false, pauseMs: 0, ...over });

describe('who gets it', () => {
  it('trial over for more than a week, never paid', () => {
    const { db, add } = world();
    add('yes');
    add('notFlippedYet', { status: 'trial' });
    add('recent', { ended: 5 });
    add('running', { ended: -3, status: 'trial' });
    add('active', { status: 'active', sub: 's1' });
    add('cancelled', { status: 'cancelled' });
    add('failedPayment', { sub: 's2' });
    add('noEmail', { email: '' });
    expect(ids(findRecipients(db, NOW))).toEqual(['notFlippedYet', 'yes']);
  });

  it('leaves out purchases, grants, a switched-off weekly summary and the stop link', () => {
    const { db, add } = world();
    for (const id of ['yes', 'bought', 'granted', 'weeklyOff', 'weeklyOn', 'neverAsked', 'stopped']) add(id);
    db.prepare("INSERT INTO billing_transactions (txn_id, kind, user_id, created_at) VALUES ('t', 'lifetime', 'bought', 'x')").run();
    db.prepare("INSERT INTO entitlements (user_id, kind, source, created_at) VALUES ('granted', 'referral', 'r', 'x')").run();
    const prefs = createPrefsStore(db);
    prefs.setEnabled('weeklyOn', true);
    prefs.setEnabled('weeklyOff', true);
    prefs.setEnabled('weeklyOff', false);
    prefs.ensure('neverAsked');
    createOptOutStore(db).stop('stopped');
    expect(ids(findRecipients(db, NOW))).toEqual(['neverAsked', 'weeklyOn', 'yes']);
  });

  it('counts an address once, and what one of its accounts did holds for the other', () => {
    const { db, add } = world();
    add('one', { email: 'Same@example.com' });
    add('two', { email: 'same@example.com ' });
    add('free', { email: 'p@example.com' });
    add('paid', { email: 'P@example.com', status: 'active', sub: 's' });
    add('old', { email: 'q@example.com' });
    add('new', { email: 'q@example.com', ended: -2, status: 'trial' });
    add('left', { email: 'r@example.com' });
    add('leftToo', { email: 'R@example.com' });
    createOptOutStore(db).stop('left');
    expect(findRecipients(db, NOW)).toHaveLength(1);
  });
});

describe('the lock', () => {
  it('is open: the owner approved the number of people', () => {
    expect(SEND_APPROVED).toBe(true);
  });

  it('locked: one email to the owner with numbers only, and nothing to anyone else', async () => {
    const { db, add } = world();
    add('a', { ended: 10 });
    add('b', { ended: 40 });
    add('c', { ended: 200 });
    const send = vi.fn(async () => OK);
    await go(db, send);
    await go(db, send, { now: NOW + HOUR });
    expect(send).toHaveBeenCalledTimes(1);
    const mail = send.mock.calls[0][0];
    expect(mail.to).toBe(OWNER);
    expect(mail.subject).toContain('3 people');
    expect(mail.text).toContain('more than 90 days ago: 1');
    expect(mail.text).not.toMatch(/@|Person/);
  });

  it('only exactly true unlocks it', async () => {
    const { db, add } = world();
    add('a');
    const send = vi.fn(async () => OK);
    for (const approved of [false, 'true', 1, null]) await go(db, send, { approved });
    expect(send.mock.calls.map(c => c[0].to)).toEqual([OWNER]);
  });

  it('retries the count when the provider refuses it', async () => {
    const { db } = world();
    expect((await go(db, vi.fn(async () => ({ data: null, error: { name: 'x' } })))).reported).toBe(false);
    expect((await go(db, vi.fn(async () => OK))).reported).toBe(true);
  });
});

describe('after the yes', () => {
  it('writes once to each person on the frozen list who still qualifies, never to anyone new', async () => {
    const { db, add } = world();
    for (const id of ['ana', 'paidSince', 'stoppedSince']) add(id);
    const send = vi.fn(async () => OK);
    await go(db, send);
    send.mockClear();
    add('later');
    db.prepare("UPDATE users SET subscription_status = 'active' WHERE id = 'paidSince'").run();
    createOptOutStore(db).stop('stoppedSince');
    expect(await go(db, send, { approved: true })).toMatchObject({ sent: 1, failed: 0 });
    await go(db, send, { approved: true, now: NOW + 2 * DAY });
    expect(send).toHaveBeenCalledTimes(2);
    const [mail, report] = send.mock.calls.map(c => c[0]);
    expect(report).toMatchObject({ to: OWNER, subject: 'Free plan email: sent to 1 person' });
    expect(report.text).toContain('no longer qualify: 2');
    expect(mail).toMatchObject({ to: 'ana@example.com', replyTo: OWNER, subject: 'Stop Biting is now free for 30 minutes a day' });
    expect(mail.text).toMatch(/^Hi ana,\n/);
    const url = mail.headers['List-Unsubscribe'].slice(1, -1);
    expect(mail.html).toContain(`href="${url}"`);
    expect(mail.text).toContain('You get this one email because you signed up for a free trial of Stop Biting.');
  });

  it('keeps to the daily maximum', async () => {
    const { db, add } = world();
    for (let i = 0; i < 5; i++) add(`u${i}`);
    const send = vi.fn(async () => OK);
    const at = hours => go(db, send, { approved: true, perDay: 2, now: NOW + hours * HOUR });
    expect((await at(0)).sent).toBe(2);
    expect((await at(1)).sent).toBe(0);
    expect((await at(25)).sent).toBe(2);
    expect((await at(50)).sent).toBe(1);
  });

  it('waits on a provider limit, and does not try twice after any other failure', async () => {
    const { db, add } = world();
    add('a');
    add('b');
    const limited = vi.fn(async () => ({ data: null, error: { name: 'daily_quota_exceeded' } }));
    await go(db, limited, { approved: true });
    expect(limited).toHaveBeenCalledTimes(1);
    await go(db, vi.fn(async () => { throw new Error('timeout'); }), { approved: true });
    const send = vi.fn(async () => OK);
    await go(db, send, { approved: true });
    expect(send.mock.calls.map(c => c[0].to)).toEqual([OWNER]); // only the result, which the failing run could not send
  });
});

describe('startFreePlanEmailJob', () => {
  it('needs an email provider', () => {
    const run = vi.fn();
    expect(startFreePlanEmailJob({ db: createMemoryDb({ users: true }), send: vi.fn(), appUrl: APP, ownerEmail: OWNER, env: {}, run })).toBeNull();
    expect(run).not.toHaveBeenCalled();
  });

  it('creates its tables, runs at once and then hourly', () => {
    const db = createMemoryDb({ users: true });
    const run = vi.fn(async () => ({}));
    const setIntervalFn = vi.fn(() => ({ unref() {} }));
    startFreePlanEmailJob({ db, send: vi.fn(), appUrl: APP, ownerEmail: OWNER, env: { RESEND_API_KEY: 'k' }, run, setIntervalFn, log: quiet() });
    expect(run).toHaveBeenCalledTimes(1);
    expect(setIntervalFn).toHaveBeenCalledWith(expect.any(Function), HOUR);
    expect(db.prepare('SELECT COUNT(*) AS n FROM free_plan_email').get().n).toBe(0);
  });
});
