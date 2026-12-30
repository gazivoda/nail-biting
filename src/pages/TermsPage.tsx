import { LegalPage } from './LegalPage';

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="December 30, 2026"
      sections={[
        {
          heading: '1. Acceptance of Terms',
          content:
            'By accessing or using Stop Biting ("the Service") at stopbiting.today, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.',
        },
        {
          heading: '2. Description of Service',
          content:
            'Stop Biting is a web-based habit tracking application that uses on-device AI (MediaPipe, running in WebAssembly) to detect nail-biting behaviour via your device\'s webcam. No camera data is transmitted to any server. The Service is provided for personal, non-commercial use.',
        },
        {
          heading: '3. Free Trial and Free Plan',
          content: [
            'New users receive a free trial with full access to all features. The length of the trial is stated on our Pricing page. No credit card is required to start the trial. At the end of the trial period, continued full access requires a paid plan: a subscription or the Lifetime plan.',
            'After a free trial ends, you may continue on the free plan, with detection for up to 30 minutes a day and the last 7 days of history shown. Your older history stays on your device and is shown again if you subscribe. We may change the limits of the free plan; we will tell you in the app first.',
          ],
        },
        {
          heading: '4. Subscriptions and Billing',
          content: [
            'Subscriptions are billed through Paddle, our merchant of record. By subscribing, you authorise recurring charges via your chosen payment method.',
            'Monthly plan: $2.99 per month, billed monthly.',
            'Yearly plan: $29.00 per year, billed annually.',
            'Lifetime plan: $99.00, a one-time payment (see section 5).',
            'Subscriptions automatically renew unless cancelled at least 24 hours before the renewal date.',
            'You may cancel your subscription at any time from within the app or via the cancellation link in your Paddle receipt email.',
          ],
        },
        {
          heading: '5. Lifetime Plan',
          content: [
            'The Lifetime plan is a one-time payment of $99.00, billed through Paddle, our merchant of record. It gives you access to the features of the monthly plan for as long as Stop Biting is offered, without further payments.',
            'The Lifetime plan is personal to the account it was bought for. It cannot be transferred or resold.',
            '"As long as Stop Biting is offered" means we may stop offering the Service. If we do, we will tell you by email at least 12 months in advance.',
            'The Lifetime plan does not include any new product we launch separately.',
            'Lifetime access is added to your account when Paddle confirms the payment, which is usually within a minute. Refunds for the Lifetime plan are described in our Refund Policy.',
          ],
        },
        {
          heading: '6. Referral Program',
          content: [
            'You can share a personal referral link. When a new user who signed up through your link makes their first payment for Stop Biting, you both receive 30 days of bonus access.',
            'Bonus access is saved on your account and starts automatically when you have no trial, subscription or other access running. It has no cash value, cannot be transferred, and does not change, pause or credit any subscription you have with Paddle.',
            'A referral counts once per new user, and only for that user\'s first payment. We do not give bonus access for payments that are refunded or charged back, and we take back bonus access that was given for a payment that is later refunded or charged back.',
            'We do not give bonus access for referring yourself, for accounts that share your email address (ignoring dots and "+" tags), your payment method or your Paddle customer record, or where we reasonably believe the program is being abused.',
            'We may change or end the referral program at any time. Bonus access already earned is not removed, except as described above.',
          ],
        },
        {
          heading: '7. Refunds',
          content:
            'Please refer to our Refund Policy at stopbiting.today/refund-policy for information on refunds and cancellations.',
        },
        {
          heading: '8. User Accounts',
          content:
            'To use the Service you sign in with a Google account or, when the sign-in page offers it, with a link sent to your email address. You are responsible for maintaining the security of your account and of the Google account or email inbox you use to sign in: anyone who can open a sign-in link sent to your address can use your Stop Biting account. We reserve the right to terminate accounts that violate these Terms.',
        },
        {
          heading: '9. Acceptable Use',
          content: [
            'You may not use the Service for any unlawful purpose.',
            'You may not attempt to reverse-engineer, copy, or redistribute the Service.',
            'You may not use the Service in any way that could damage, disable, or impair the Service.',
          ],
        },
        {
          heading: '10. Privacy',
          content:
            'Your privacy is important to us. Please review our Privacy Policy at stopbiting.today/privacy to understand how we handle your data. The core principle: your camera feed never leaves your device.',
        },
        {
          heading: '11. Disclaimer of Warranties',
          content:
            'The Service is provided "as is" without warranties of any kind, express or implied. We do not warrant that the Service will be uninterrupted, error-free, or that any defects will be corrected. Stop Biting is not a medical device and is not intended to diagnose, treat, or cure any condition.',
        },
        {
          heading: '12. Limitation of Liability',
          content:
            'To the fullest extent permitted by law, Stop Biting shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service. Our total liability for any claim shall not exceed the amount you paid us in the 12 months prior to the claim.',
        },
        {
          heading: '13. Changes to Terms',
          content:
            'We may update these Terms from time to time. We will notify users of significant changes by updating the "Last updated" date. Continued use of the Service after changes constitutes acceptance of the revised Terms.',
        },
        {
          heading: '14. Governing Law',
          content:
            'These Terms are governed by and construed in accordance with the laws of the European Union and applicable local law. Any disputes shall be resolved through good-faith negotiation, and if unresolved, through the appropriate courts of jurisdiction.',
        },
        {
          heading: '15. Contact',
          content:
            'If you have any questions about these Terms, please contact us at hello@stopbiting.today.',
        },
      ]}
    />
  );
}
