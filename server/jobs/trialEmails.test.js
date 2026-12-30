import { describe, it, expect, vi } from 'vitest';
import { createMemoryDb } from '../../test-utils/memorySqlite.js';
import { runMigrations } from '../db/migrate.js';
import { BILLING_MIGRATIONS } from '../billing/schema.js';
import {
  HOUR, TRIAL_EMAIL_MIGRATIONS, TRIAL_EMAIL_STEPS, findDue, runTrialEmails, startTrialEmailsJob,
} from './trialEmails.js';
import { WEEKLY_EMAIL_MIGRATIONS } from '../weeklyEmail/prefs.js';
import { createOptOutStore } from '../emailOptOut.js';
import { ENDING_SUBJECT } from '../trialEmails/template.js';

const NOW = Date.parse('2026-12-22T12:00:00Z');
const DAY = 24 * HOUR;
const iso = ms => new Date(ms).toISOString();
const APP = 'https://stopbiting.test';
const ACCEPTED = { data: { id: 'em_1' }, error: null };
const quietLog = () => ({ log: vi.fn(), warn: vi.fn(), error: vi.fn() });
const step = id => TRIAL_EMAIL_STEPS.find(s => s.id === id);

function world({ billing = false } = {}) {
  const db = createMemoryDb({ users: true });
  runMigrations(db, [...TRIAL_EMAIL_MIGRATIONS, ...WEEKLY_EMAIL_MIGRATIONS]);
  if (billing) runMigrations(db, BILLING_MIGRATIONS);
  const add = (id, { trialEnd, created = NOW - 3 * DAY, status = 'trial', sub = null, email = `${id}@example.com` }) =>
    db.prepare(`INSERT INTO users (id, email, name, trial_end_date, subscription_status, paddle_subscription_id, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)`).run(id, email, `${id} Person`, iso(trialEnd), status, sub, iso(created));
  return { db, add };
}

const ids = rows => rows.map(r => r.id).sort();

describe('who is due', () => {
  it('ending: trials that end within the next 24 hours, not later and not already over', () => {
    const { db, add } = world();
    add('soon', { trialEnd: NOW + 20 * HOUR });
    add('later', { trialEnd: NOW + 30 * HOUR });
    add('over', { trialEnd: NOW - HOUR, status: 'expired' });
    expect(ids(findDue(db, step('ending'), NOW))).toEqual(['soon']);
  });

  it('checkin: about the third day of the default trial, and never when the trial is short', () => {
    const { db, add } = world();
    const trial = (id, days, age) => add(id, { trialEnd: NOW - age * DAY + days * DAY, created: NOW - age * DAY });
    trial('dayOne', 7, 1);
    trial('dayTwo', 7, 2.5);
    trial('dayFour', 7, 4);
    trial('short', 3, 1.5);
    expect(ids(findDue(db, step('checkin'), NOW))).toEqual(['dayTwo']);
  });

  it('ending: never right after signing up, even with a one-day trial', () => {
    const { db, add } = world();
    add('new', { trialEnd: NOW + 20 * HOUR, created: NOW - 4 * HOUR });
    expect(findDue(db, step('ending'), NOW)).toEqual([]);
  });

  it('ended: one to seven days after the end (the old follow-up window)', () => {
    const { db, add } = world();
    add('justEnded', { trialEnd: NOW - 2 * HOUR, status: 'expired' });
    add('due', { trialEnd: NOW - 30 * HOUR, status: 'expired' });
    add('stale', { trialEnd: NOW - 8 * DAY, status: 'expired' });
    expect(ids(findDue(db, step('ended'), NOW))).toEqual(['due']);
  });

  it('nobody who pays, paid once, or has no address', () => {
    const { db, add } = world();
    add('active', { trialEnd: NOW + 20 * HOUR, status: 'active', sub: 'sub_1' });
    add('subscribedInTrial', { trialEnd: NOW + 20 * HOUR, sub: 'sub_2' });
    add('cancelled', { trialEnd: NOW - 30 * HOUR, status: 'cancelled' });
    add('noEmail', { trialEnd: NOW + 20 * HOUR, email: '' });
    expect(findDue(db, step('ending'), NOW)).toEqual([]);
    expect(findDue(db, step('ended'), NOW)).toEqual([]);
  });

  it('leaves out a lifetime plan or referral days, but not a revoked grant', () => {
    const { db, add } = world({ billing: true });
    for (const id of ['plain', 'lifetime', 'credit']) add(id, { trialEnd: NOW - 30 * HOUR, status: 'expired' });
    const t = iso(NOW);
    db.prepare("INSERT INTO entitlements (user_id, kind, days, starts_at, ends_at, source, created_at) VALUES ('lifetime', 'lifetime', NULL, ?, NULL, 'txn:1', ?)").run(t, t);
    db.prepare("INSERT INTO entitlements (user_id, kind, days, source, created_at) VALUES ('credit', 'referral_credit', 30, 'referral:x:referrer', ?)").run(t);
    expect(ids(findDue(db, step('ended'), NOW))).toEqual(['plain']);
    db.prepare("UPDATE entitlements SET revoked_at = ? WHERE user_id = 'lifetime'").run(t);
    expect(ids(findDue(db, step('ended'), NOW))).toEqual(['lifetime', 'plain']);
  });

  it('still works before the billing tables exist', () => {
    const { db, add } = world();
    add('plain', { trialEnd: NOW - 30 * HOUR, status: 'expired' });
    expect(ids(findDue(db, step('ended'), NOW))).toEqual(['plain']);
  });
});

describe('runTrialEmails', () => {
  it('sends each step once, with the reply-to, and a second run sends nothing', async () => {
    const { db, add } = world();
    add('a', { trialEnd: NOW + 20 * HOUR });
    add('b', { trialEnd: NOW - 30 * HOUR, status: 'expired' });
    const send = vi.fn(async () => ACCEPTED);
    const r1 = await runTrialEmails({ db, send, appUrl: APP, replyTo: 'owner@example.com', now: NOW, log: quietLog() });
    expect(r1).toMatchObject({ sent: 2, failed: 0, byStep: { ending: 1, ended: 1 } });
    expect(send.mock.calls.map(c => [c[0].to, c[0].replyTo])).toEqual([
      ['a@example.com', 'owner@example.com'],
      ['b@example.com', 'owner@example.com'],
    ]);
    expect(send.mock.calls[0][0].subject).toBe(ENDING_SUBJECT);

    const r2 = await runTrialEmails({ db, send, appUrl: APP, now: NOW + HOUR, log: quietLog() });
    expect(r2.sent).toBe(0);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it('the same person gets the reminder, then the follow-up two days later', async () => {
    const { db, add } = world();
    add('a', { trialEnd: NOW + 20 * HOUR });
    const send = vi.fn(async () => ACCEPTED);
    await runTrialEmails({ db, send, appUrl: APP, now: NOW, log: quietLog() });
    db.prepare("UPDATE users SET subscription_status = 'expired'").run();
    await runTrialEmails({ db, send, appUrl: APP, now: NOW + 2 * DAY, log: quietLog() });
    expect(send.mock.calls.map(c => c[0].subject)).toEqual([ENDING_SUBJECT, 'How did your Stop Biting trial go, a?']);
  });

  it('a refused or thrown send is retried on the next run', async () => {
    const { db, add } = world();
    add('a', { trialEnd: NOW + 20 * HOUR });
    const refused = vi.fn(async () => ({ data: null, error: { name: 'validation_error' } }));
    expect((await runTrialEmails({ db, send: refused, appUrl: APP, now: NOW, log: quietLog() })).failed).toBe(1);
    const throws = vi.fn(async () => { throw new Error('network'); });
    expect((await runTrialEmails({ db, send: throws, appUrl: APP, now: NOW + HOUR, log: quietLog() })).failed).toBe(1);
    const ok = vi.fn(async () => ACCEPTED);
    expect((await runTrialEmails({ db, send: ok, appUrl: APP, now: NOW + 2 * HOUR, log: quietLog() })).sent).toBe(1);
  });

  it('carries a personal unsubscribe link, and leaves out whoever used it', async () => {
    const { db, add } = world();
    add('a', { trialEnd: NOW + 20 * HOUR });
    add('b', { trialEnd: NOW + 20 * HOUR });
    createOptOutStore(db).stop('b');
    const send = vi.fn(async () => ACCEPTED);
    await runTrialEmails({ db, send, appUrl: APP, now: NOW, log: quietLog() });
    expect(send).toHaveBeenCalledTimes(1);
    const mail = send.mock.calls[0][0];
    const url = mail.headers['List-Unsubscribe'].slice(1, -1);
    expect(mail.to).toBe('a@example.com');
    expect(url).toMatch(/^https:\/\/stopbiting\.test\/api\/email\/stop\/[\w-]+\.[\w-]+$/);
    expect(mail.headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    expect(mail.html).toContain(`href="${url}"`);
    expect(mail.text).toContain(`Unsubscribe: ${url}`);
  });

  it('stops at the cap', async () => {
    const { db, add } = world();
    for (let i = 0; i < 5; i++) add(`u${i}`, { trialEnd: NOW + 20 * HOUR });
    const send = vi.fn(async () => ACCEPTED);
    const r = await runTrialEmails({ db, send, appUrl: APP, now: NOW, cap: 3, log: quietLog() });
    expect(r.sent).toBe(3);
  });

  it('names the Lifetime plan only when given its price', async () => {
    const { db, add } = world();
    add('a', { trialEnd: NOW + 20 * HOUR });
    add('b', { trialEnd: NOW + 21 * HOUR });
    const send = vi.fn(async () => ACCEPTED);
    await runTrialEmails({ db, send, appUrl: APP, now: NOW, cap: 1, lifetimeUsd: '$99', log: quietLog() });
    await runTrialEmails({ db, send, appUrl: APP, now: NOW, log: quietLog() });
    expect(send.mock.calls[0][0].text).toContain('$99 once for Lifetime');
    expect(send.mock.calls[1][0].text).not.toContain('Lifetime');
  });
});

describe('startTrialEmailsJob', () => {
  it('does nothing without an email provider', () => {
    const log = quietLog();
    const run = vi.fn();
    expect(startTrialEmailsJob({ db: createMemoryDb({ users: true }), send: vi.fn(), appUrl: APP, env: {}, log, run })).toBeNull();
    expect(run).not.toHaveBeenCalled();
  });

  it('migrates, runs at once and then hourly, reading the Lifetime price each run', async () => {
    const db = createMemoryDb({ users: true });
    const run = vi.fn(async () => ({}));
    const setIntervalFn = vi.fn(() => ({ unref() {} }));
    startTrialEmailsJob({ db, send: vi.fn(), appUrl: APP, env: { RESEND_API_KEY: 're_test' }, lifetimeUsd: () => '$99', run, setIntervalFn, log: quietLog() });
    await Promise.resolve(); await Promise.resolve();
    expect(run).toHaveBeenCalledWith(expect.objectContaining({ appUrl: APP, lifetimeUsd: '$99' }));
    expect(setIntervalFn).toHaveBeenCalledWith(expect.any(Function), HOUR);
    const cols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
    expect(cols).toEqual(expect.arrayContaining(['trial_followup_sent_at', 'trial_reminder_sent_at']));
  });

  it('keeps an existing trial_followup_sent_at column and its values', () => {
    const db = createMemoryDb({ users: true });
    db.exec('ALTER TABLE users ADD COLUMN trial_followup_sent_at TEXT');
    db.prepare("INSERT INTO users (id, email, trial_end_date, created_at, trial_followup_sent_at) VALUES ('u', 'u@x.y', 't', 'c', '2026-12-01')").run();
    runMigrations(db, TRIAL_EMAIL_MIGRATIONS);
    expect(db.prepare("SELECT trial_followup_sent_at FROM users WHERE id = 'u'").get().trial_followup_sent_at).toBe('2026-12-01');
  });
});
