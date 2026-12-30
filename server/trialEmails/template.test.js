import { describe, it, expect } from 'vitest';
import {
  ENDING_SUBJECT, buildTrialCheckinEmail, buildTrialEndedEmail, buildTrialEndingEmail, buildWelcomeEmail, firstNameOf, formatTrialEnd, plansSentence,
} from './template.js';

const APP = 'https://stopbiting.test';

describe('trial email copy', () => {
  it('first name, or "there"', () => {
    expect(firstNameOf('Ada Lovelace')).toBe('Ada');
    expect(firstNameOf('')).toBe('there');
    expect(firstNameOf(null)).toBe('there');
    expect(buildTrialEndedEmail({ name: null, appUrl: 'https://x.test' }).subject).toBe('How did your Stop Biting trial go?');
  });

  it('dates in UTC, null when unreadable', () => {
    expect(formatTrialEnd('2026-12-23T23:30:00Z')).toBe('December 23, 2026');
    expect(formatTrialEnd('nope')).toBeNull();
  });

  it('list prices; Lifetime only when on sale', () => {
    expect(plansSentence(null)).toBe('The plans are $2.99 a month or $29 a year, and you can cancel anytime from the app settings. If a plan is not for you, you can get a full refund within 14 days of your first payment.');
    expect(plansSentence('$99')).toContain('or $99 once for Lifetime');
    expect(plansSentence('$99')).toContain('full refund within 14 days of your first payment');
  });

  it('the reminder gives the end date, the plans and a link to the app', () => {
    const m = buildTrialEndingEmail({ name: 'Ada L', trialEndDate: '2026-12-23T10:00:00Z', appUrl: APP });
    expect(m.subject).toBe(ENDING_SUBJECT);
    expect(m.text).toContain('ends on December 23, 2026');
    expect(m.text).toContain('Open Stop Biting: https://stopbiting.test');
    expect(m.html).toContain(`href="${APP}"`);
  });

  it('the follow-up leads with the plans, then asks for feedback', () => {
    const m = buildTrialEndedEmail({ name: 'Ada', appUrl: APP, lifetimeUsd: '$99' });
    expect(m.subject).toBe('How did your Stop Biting trial go, Ada?');
    expect(m.text.indexOf('choose a plan')).toBeLessThan(m.text.indexOf('reply to this email'));
  });

  it('the welcome starts with the computer and works without a name', () => {
    const m = buildWelcomeEmail({ name: '', trialEndDate: '2027-01-02T10:00:00Z', appUrl: APP });
    expect(m.text).toMatch(/^Welcome to Stop Biting\n\n1\. Open Stop Biting on a laptop or desktop/);
    expect(m.text).toContain('until January 2, 2027');
  });

  it('escapes the name in the HTML', () => {
    const m = buildTrialEndedEmail({ name: '<b>x</b>', appUrl: APP });
    expect(m.html).not.toContain('<b>x</b>');
    expect(m.html).toContain('&lt;b&gt;x&lt;/b&gt;');
  });

  it('no claims beyond the approved facts', () => {
    const all = [buildWelcomeEmail({ name: 'A', trialEndDate: null, appUrl: APP }), buildTrialCheckinEmail({ name: 'A', trialEndDate: null, appUrl: APP }), buildTrialEndingEmail({ name: 'A', trialEndDate: null, appUrl: APP, lifetimeUsd: '$99' }), buildTrialEndedEmail({ name: 'A', appUrl: APP, lifetimeUsd: '$99' })]
      .map(m => m.text).join('\n');
    for (const banned of ['100%', 'private', 'guarantee', 'save', 'best', '—']) expect(all).not.toContain(banned);
  });
});

describe('the free plan in the trial emails', () => {
  it('says detection goes on for 30 minutes a day, and never that it stops', async () => {
    const { buildTrialEndingEmail: ending, buildTrialEndedEmail: ended } = await import('./template.js');
    const args = { name: 'Ana', trialEndDate: '2027-01-05T00:00:00Z', appUrl: 'https://stopbiting.today', lifetimeUsd: '$99', freePlan: true };
    for (const { text } of [ending(args), ended(args)]) {
      expect(text).toContain('30 minutes of detection a day');
      expect(text).not.toMatch(/To keep (using )?detection/);
      expect(text).toContain('$99 once for Lifetime');
    }
    expect(ending({ ...args, freePlan: false }).text).toContain('To keep detection running after that, choose a plan');
  });
});
