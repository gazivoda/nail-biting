import { LegalPage } from './LegalPage';

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="December 26, 2026"
      sections={[
        {
          heading: '1. Overview',
          content:
            'Stop Biting is designed so that your camera feed never leaves your device, and your habit log stays in your own browser. This policy explains exactly what data exists, where it is kept, which third parties see any of it, and why.',
        },
        {
          heading: '2. Camera and Video Data',
          content: [
            'Your webcam feed is processed entirely on your device using MediaPipe running in WebAssembly.',
            'No video frames, images, or camera data are ever transmitted to any server.',
            'You can verify this yourself: disconnect from the internet and the detection continues to work exactly the same.',
            'The photo diary asks for the camera separately, only while you are taking a photo.',
            'Camera access can be revoked at any time from your browser or system settings.',
          ],
        },
        {
          heading: '3. Data We Collect',
          content: [
            'Account information: if you sign in with Google, your name, email address and profile picture, provided by Google. If you sign in with a link we email you, only the email address you enter.',
            'Habit data: your alarm and bite log, trigger tags, streaks, custom bite reasons and app settings. These are stored only in your browser (local storage) on the device you use. They are not sent to our server and do not follow you to another computer.',
            'Photo diary (optional): if you use it, the photos you take are saved only in this browser on this device. They are not uploaded, synced or emailed, and we cannot see them.',
            'Subscription data: your trial end date, subscription plan and status, renewal date, and Paddle subscription and customer IDs, used to manage your access.',
            'Website analytics: Google Analytics records page visits (pages viewed, approximate location, device and browser type) so we can see how people find and use the site. It never receives anything from your camera or your habit log.',
            'Messages you send us through the contact form: your name, email address and message.',
            'We do not collect biometric data or any data from your camera.',
          ],
        },
        {
          heading: '4. How We Use Your Data',
          content: [
            'To authenticate you and maintain your session.',
            'To give you access during your free trial and while your subscription is active.',
            'To manage your subscription and payment status via Paddle.',
            'To understand, in aggregate, which pages people visit (Google Analytics).',
            'To answer messages you send us.',
            'To send you account emails: sign-in links you ask for, a welcome message, and messages about your free trial.',
            'We do not sell, rent, or share your personal data with third parties for marketing purposes.',
          ],
        },
        {
          heading: '5. Authentication',
          content:
            'You can sign in with Google or, when the sign-in page offers it, with a link we email you. If you use Google (OAuth 2.0), we receive your name, email address, and profile picture, and never your Google password. If you use an emailed link, we receive only the email address you enter. If both methods confirm the same email address, they open the same account. Your session is maintained via a secure, HttpOnly cookie that expires after 14 days.',
        },
        {
          heading: '6. Payment Processing',
          content:
            'Payments are processed by Paddle, who acts as the merchant of record. We do not store your credit card number or full payment details. We receive and store your Paddle subscription ID to verify your subscription status. Paddle\'s privacy policy applies to all payment transactions.',
        },
        {
          heading: '7. Third Parties',
          content: [
            'Google: sign-in (Google OAuth) and website analytics (Google Analytics).',
            'Paddle: payments, as merchant of record.',
            'Resend: delivers the emails we send you, including sign-in links. It receives your email address and the content of those emails.',
            'Formspree: delivers messages sent through the contact form to our inbox.',
            'None of them receive camera data or your habit log.',
          ],
        },
        {
          heading: '8. Data Storage',
          content:
            'Your account and subscription data (name, email, profile picture, trial and subscription details, and which sign-in methods you have used) are stored on our server. When you ask for a sign-in link, we also store the email address you entered, the IP address the request came from, and a one-way hash of the link, not the link itself. We take reasonable technical and organisational measures to protect them. Your habit data and photo diary are stored only in your browser. Clearing this site\'s data in your browser deletes all of it permanently, and we cannot recover it. "Clear all data" in Settings deletes your history and settings, but not your photos: you can delete those one by one or all together in the app.',
        },
        {
          heading: '9. Data Retention',
          content:
            'We retain your account data for as long as your account is active. If you wish to delete your account and all associated data, contact us at hello@stopbiting.today and we will process the deletion within 30 days. Sign-in link records are deleted about 24 hours after the link expires. Your habit data is on your device, so you can delete it yourself at any time.',
        },
        {
          heading: '10. Cookies',
          content:
            'We use an HttpOnly session cookie (nh_session) to keep you logged in; it is not accessible to JavaScript and is used solely for authentication. During Google sign-in a short-lived HttpOnly cookie (oauth_state, 5 minutes) protects the login against forgery. Google Analytics sets its own cookies on this site (named _ga and _ga_*) to count visits. We do not use advertising cookies. You can block or delete cookies in your browser; the app needs the session cookie to keep you signed in.',
        },
        {
          heading: '11. Your Rights',
          content: [
            'Access: you may request a copy of the personal data we hold about you.',
            'Correction: you may request that we correct inaccurate data.',
            'Deletion: you may request that we delete your account and all associated data.',
            'Portability: you may request your account data in a machine-readable format. Your habit data never leaves your browser, so we do not hold a copy of it.',
            'To exercise any of these rights, contact hello@stopbiting.today.',
          ],
        },
        {
          heading: '12. Children\'s Privacy',
          content:
            'Stop Biting is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected such data, please contact us immediately.',
        },
        {
          heading: '13. Changes to This Policy',
          content:
            'We may update this Privacy Policy from time to time. We will notify users of significant changes by updating the "Last updated" date. Continued use of the Service after changes constitutes acceptance of the revised Policy.',
        },
        {
          heading: '14. Contact',
          content:
            'For any privacy-related questions or requests, contact us at hello@stopbiting.today.',
        },
      ]}
    />
  );
}
