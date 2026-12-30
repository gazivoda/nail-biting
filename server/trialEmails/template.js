// The trial emails: the welcome at signup, a check-in on the third day, the
// reminder about a day before the free trial ends, and the follow-up a day after it
// ended. Subject, HTML and plain text.
//
// Same look as the other emails (cream page, forest ink, 28px card, pill button),
// no images. Only approved facts: the list prices, the Lifetime plan when it is
// on sale, cancelling monthly or yearly from the app settings, and the published refund terms. No saving is
// quoted, no outcome is promised, nothing medical.

import { esc } from '../weeklyEmail/template.js';
import { FREE_TIER_DEFAULTS } from '../../shared/plans.js';

const BRAND_INK = '#0B2A1E';
const BODY_INK = '#1F2F27';
const MUTED_INK = '#5F6F67';
const SECONDARY_INK = '#3F5249';

export const ENDING_SUBJECT = 'Your Stop Biting trial ends in 24 hours';
export const endedSubject = firstName => `How did your Stop Biting trial go${firstName === 'there' ? '' : `, ${firstName}`}?`;

export function firstNameOf(name) {
  const first = typeof name === 'string' ? name.trim().split(/\s+/)[0] : '';
  return first || 'there';
}

/** 'December 23, 2026' (UTC, as the welcome email writes it), or null. */
export function formatTrialEnd(iso) {
  const d = new Date(iso ?? '');
  return Number.isNaN(d.getTime())
    ? null
    : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// The Refund Policy, section 3 (src/pages/RefundPage.tsx): first payment only, 14 days. Change both together.
const REFUND_SENTENCE = ' If a plan is not for you, you can get a full refund within 14 days of your first payment.';

/** The plans, and the refund. `lifetimeUsd` is a price label such as '$99', or null while the plan is off. */
export function plansSentence(lifetimeUsd) {
  return lifetimeUsd
    ? `The plans are $2.99 a month, $29 a year, or ${lifetimeUsd} once for Lifetime. Monthly and yearly can be cancelled anytime from the app settings.${REFUND_SENTENCE}`
    : `The plans are $2.99 a month or $29 a year, and you can cancel anytime from the app settings.${REFUND_SENTENCE}`;
}

const FREE_MINUTES = FREE_TIER_DEFAULTS.detectionMinutesPerDay;
const FREE_DAYS = FREE_TIER_DEFAULTS.historyDays;

function paragraphs(lines) {
  return lines
    .map(line => `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${BODY_INK};">${esc(line)}</p>`)
    .join('\n');
}

const TRIAL_REASON = "You're receiving this because you started a free trial of Stop Biting.";

/** `unsubscribeUrl`: the person's own stop link. The welcome email has none: it answers their sign-up. */
export function layout({ title, heading, bodyLines, button, afterButtonLines = [], appUrl, reason = TRIAL_REASON, unsubscribeUrl = null }) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#F7F7F1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F7F1;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#FFFFFF;border-radius:28px;padding:36px 32px;">
        <tr><td>
          <p style="margin:0 0 24px;font-size:16px;font-weight:800;letter-spacing:-0.03em;color:${BRAND_INK};">Stop Biting</p>
          <h1 style="margin:0 0 20px;font-size:24px;line-height:1.25;color:${BRAND_INK};">${esc(heading)}</h1>
          ${paragraphs(bodyLines)}
          <p style="margin:8px 0 24px;">
            <a href="${esc(button.href)}" style="display:inline-block;background:${BRAND_INK};color:#F7F7F1;font-weight:600;font-size:15px;text-decoration:none;padding:14px 32px;border-radius:999px;">${esc(button.label)}</a>
          </p>
          ${afterButtonLines.length ? paragraphs(afterButtonLines) : ''}
          <p style="margin:24px 0 0;font-size:14px;color:${SECONDARY_INK};">Igor, maker of Stop Biting</p>
        </td></tr>
      </table>
      <p style="margin:20px 0 0;font-size:12px;color:${MUTED_INK};">
        ${esc(reason)}
        <a href="${esc(appUrl)}" style="color:${MUTED_INK};">stopbiting.today</a>${unsubscribeUrl ? `
        · <a href="${esc(unsubscribeUrl)}" style="color:${MUTED_INK};">Unsubscribe</a>` : ''}
      </p>
    </td></tr>
  </table>
</body>
</html>`;
  const text = [
    heading,
    '',
    ...bodyLines.flatMap(l => [l, '']),
    `${button.label}: ${button.href}`,
    '',
    ...afterButtonLines.flatMap(l => [l, '']),
    'Igor, maker of Stop Biting',
    ...(unsubscribeUrl ? ['', reason, `Unsubscribe: ${unsubscribeUrl}`] : []),
  ].join('\n');
  return { html, text };
}

/** Sent right after signing up. Many people sign up on a phone, where nothing is detected: the first line is the computer. */
export function buildWelcomeEmail({ name, trialEndDate, appUrl }) {
  const firstName = firstNameOf(name);
  const date = formatTrialEnd(trialEndDate);
  const subject = 'Start here: your first alarm takes a minute';
  const { html, text } = layout({
    title: subject,
    heading: firstName === 'there' ? 'Welcome to Stop Biting' : `Welcome, ${firstName}`,
    bodyLines: [
      '1. Open Stop Biting on a laptop or desktop with a webcam. A phone cannot sound the alarm.',
      '2. Start detection and let your browser use the camera.',
      '3. Touch a fingertip to your lips and hold it there for a second. The alarm should sound.',
      'Then leave it open while you work. If you switch to another tab, press Minimize so a small window keeps watching.',
      date ? `Your free trial runs until ${date}. No card is needed.` : 'Your free trial has started. No card is needed.',
    ],
    button: { label: 'Open Stop Biting', href: appUrl },
    afterButtonLines: ['If the alarm does not sound, reply to this email and tell me what you see.'],
    appUrl,
  });
  return { subject, html, text };
}

export const CHECKIN_SUBJECT = 'Has the alarm caught you yet?';

/** Sent on about the third day, while there is still time to use the trial. */
export function buildTrialCheckinEmail({ name, trialEndDate, appUrl, unsubscribeUrl = null }) {
  const date = formatTrialEnd(trialEndDate);
  const { html, text } = layout({
    title: CHECKIN_SUBJECT,
    heading: `Hi ${firstNameOf(name)}, has it caught you yet?`,
    bodyLines: [
      'If it has, open History. It shows when the alarms happen, and you can tag what set them off.',
      'If you have not had the chance, open Stop Biting on a computer with a webcam, start detection, and hold a fingertip to your lips for a second. You will hear what the alarm does.',
      ...(date ? [`Your trial runs until ${date}, so there is still time for a few normal days at your desk.`] : []),
    ],
    button: { label: 'Open Stop Biting', href: appUrl },
    afterButtonLines: ['Does it go off when it should not, or miss bites? Reply and tell me what you were doing. That helps me fix it.'],
    appUrl,
    unsubscribeUrl,
  });
  return { subject: CHECKIN_SUBJECT, html, text };
}

/** Sent about a day before the trial ends, to someone who has not chosen a plan. */
export function buildTrialEndingEmail({ name, trialEndDate, appUrl, lifetimeUsd = null, freePlan = false, unsubscribeUrl = null }) {
  const firstName = firstNameOf(name);
  const date = formatTrialEnd(trialEndDate);
  const ends = date ? `Your free trial of Stop Biting ends on ${date}.` : 'Your free trial of Stop Biting ends in about a day.';
  const bodyLines = [
    ...(freePlan
      ? [
        `${ends} After that you keep ${FREE_MINUTES} minutes of detection a day for free, with the last ${FREE_DAYS} days of history. You do not have to do anything.`,
        'If you want it to run all day, choose a plan in the app.',
      ]
      : [`${ends} To keep detection running after that, choose a plan in the app.`]),
    plansSentence(lifetimeUsd),
  ];
  const { html, text } = layout({
    title: ENDING_SUBJECT,
    heading: `Hi ${firstName}, one day left`,
    bodyLines,
    button: { label: 'Open Stop Biting', href: appUrl },
    afterButtonLines: ['If the app did not catch your bites, or something was confusing, reply to this email and tell me.'],
    appUrl,
    unsubscribeUrl,
  });
  return { subject: ENDING_SUBJECT, html, text };
}

/** Sent a day after the trial ended, to someone who has not chosen a plan. */
export function buildTrialEndedEmail({ name, appUrl, lifetimeUsd = null, freePlan = false, unsubscribeUrl = null }) {
  const firstName = firstNameOf(name);
  const subject = endedSubject(firstName);
  const { html, text } = layout({
    title: subject,
    heading: `Hey ${firstName}, how did it go?`,
    bodyLines: [
      freePlan
        ? `Your free trial has ended, and you are on the free plan now: ${FREE_MINUTES} minutes of detection a day. Spread them over the day or use them for your worst half hour. To let it run all day, choose a plan in the app.`
        : 'Your free trial has ended. To keep using detection, choose a plan in the app.',
      plansSentence(lifetimeUsd),
    ],
    button: { label: 'Open Stop Biting', href: appUrl },
    afterButtonLines: [
      'If it did not work for you, I would like to know why. Did the detection catch you biting? Was anything confusing or broken? Just reply to this email.',
      'If the app helped, a short review goes a long way for a tiny indie app. A sentence or two in a reply is plenty.',
    ],
    appUrl,
    unsubscribeUrl,
  });
  return { subject, html, text };
}

export const FREE_PLAN_SUBJECT = `Stop Biting is now free for ${FREE_MINUTES} minutes a day`;

/** The one-time note to people whose trial ended before the free plan existed (server/jobs/freePlanEmail.js). Change the text only with the owner's yes. */
export function buildFreePlanEmail({ name, appUrl, unsubscribeUrl }) {
  const { html, text } = layout({
    title: FREE_PLAN_SUBJECT,
    heading: `Hi ${firstNameOf(name)},`,
    bodyLines: [
      `You tried Stop Biting, and your free trial has ended. You can use it again without paying: everyone now keeps ${FREE_MINUTES} minutes of detection a day for free after the trial.`,
      `There is nothing to set up. Sign in on your computer with the same account, start detection, and use the ${FREE_MINUTES} minutes when you bite most.`,
    ],
    button: { label: 'Open Stop Biting', href: appUrl },
    afterButtonLines: [
      `The free plan shows your last ${FREE_DAYS} days of history. If you want detection to run all day, there are paid plans in the app.`,
      'If Stop Biting did not work for you the first time, reply and tell me why. I read every answer.',
    ],
    appUrl,
    reason: 'You get this one email because you signed up for a free trial of Stop Biting.',
    unsubscribeUrl,
  });
  return { subject: FREE_PLAN_SUBJECT, html, text };
}
