import { Resend } from 'resend';
import { buildWelcomeEmail } from './server/trialEmails/template.js';

let resend = null;
function getResend() {
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY);
  return resend;
}
// onboarding@resend.dev only delivers to the Resend account owner; set EMAIL_FROM
// to an address on a domain verified in Resend before real users get mail.
const FROM = process.env.EMAIL_FROM || 'Stop Biting Nails <onboarding@resend.dev>';
export const ADMIN_EMAIL = 'gazivodai61@gmail.com';
const APP_URL = process.env.APP_URL || 'https://stopbiting.today';

function formatDate(isoString) {
  if (!isoString) return 'soon';
  const d = new Date(isoString);
  return isNaN(d) ? 'soon' : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// Generic transactional send for route modules (magic-link sign-in, weekly
// summaries): same Resend client and sender as the emails below. Each caller
// builds its own subject and body. Returns Resend's response; throws on failure.
export async function sendEmail({ to, subject, html, text, headers, replyTo }) {
  const message = { from: FROM, to, subject };
  if (replyTo !== undefined) message.replyTo = replyTo;
  if (html !== undefined) message.html = html;
  if (text !== undefined) message.text = text;
  if (headers !== undefined) message.headers = headers;
  return getResend().emails.send(message);
}

export async function sendWelcomeEmail({ name, email, trial_end_date }) {
  const { subject, html, text } = buildWelcomeEmail({ name, trialEndDate: trial_end_date, appUrl: APP_URL });
  const { error } = (await sendEmail({ to: email, subject, html, text, replyTo: ADMIN_EMAIL })) ?? {};
  if (error) throw new Error(`not accepted: ${error.name ?? error.message}`); // Resend answers { error } instead of throwing
}

export async function sendAdminNotification({ name, email, created_at, trial_end_date }) {
  const displayName = name || 'Unknown';
  const signedUpAt = new Date(created_at).toUTCString();
  const trialEnd = formatDate(trial_end_date);

  await getResend().emails.send({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `New signup: ${displayName}`,
    text: `New user signed up on Stop Biting Nails.\n\nName: ${displayName}\nEmail: ${email}\nSigned up: ${signedUpAt}\nTrial ends: ${trialEnd}`,
  });
}
