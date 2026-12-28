import { ArrowRight } from 'lucide-react';
import { track } from '../../utils/track';
import { useIsPhone } from '../../hooks/useIsPhone';
import { canShare, PHONE_LINK_QUERY, shareToComputer } from '../../utils/phoneLink';
import { useSignInHref } from '../../auth/useSignInProviders';
import { useCopyFlag } from '../../features/useFlagCopy';
import { useT as useChromeT } from '../../i18n/scopes/marketing-chrome';
import { useSiteT } from '../../i18n/marketing/useSite';

// The app needs a computer webcam, and the trial clock starts at sign-in, so a
// phone visitor who signs in here spends the trial before they can use it.
// They get a way to send themselves the link instead. A mailto needs no
// backend and stores nothing. The small header button keeps its label: it is
// also where an existing account signs in from a phone.

type ButtonProps = { tone?: 'solid' | 'light'; size?: 'md' | 'sm'; source?: string };

// Every trial button. A new tab on purpose (92360d2): the landing tab, and any
// demo running in it, stays open.
export function TrialButton({ tone = 'solid', size = 'md', source = 'cta_button' }: ButtonProps) {
  const phone = useIsPhone();
  const t = useChromeT();
  const signInHref = useSignInHref(); // /api/auth/google unless another sign-in method is switched on
  const className = `sg-btn group ${tone === 'light' ? 'sg-btn-light' : ''} ${size === 'sm' ? 'sg-btn-sm' : ''}`;

  const startTrial = (
    <a
      href={signInHref}
      target="_blank"
      rel="nofollow noopener noreferrer"
      onClick={() => track('trial_click', source)}
      className={className}
    >
      {size === 'sm' ? t('trial.startShort') : t('trial.start')}
      <ArrowRight size={size === 'sm' ? 15 : 18} aria-hidden="true" className={`transition-transform duration-150 group-hover:translate-x-0.5 ${size === 'sm' ? 'max-sm:hidden' : ''}`} />
    </a>
  );

  if (phone && size !== 'sm') return <PhoneTrialButton className={className} source={source} signInHref={signInHref} />;
  return startTrial;
}

// A phone visitor. The alarm runs only on a computer, so the main button sends the link there. From 27 September to
// 25 December 2026, 9 phone visitors pressed "Start free trial" and 2 finished signing in (11 and 6 on a computer), and
// those who did spent trial days on a screen that detects nothing. With the phone companion (flag phone_companion, WS6)
// a phone can log bites, so signing in here stays possible as a second, quieter link. The flag comes from the marker the
// server wrote into the page (src/features/copyFlags.ts), never from a request.
function PhoneTrialButton({ className, source, signInHref }: { className: string; source: string; signInHref: string }) {
  const companion = useCopyFlag('phone_companion');
  const t = useSiteT(useChromeT);

  // With the share sheet the link goes wherever the visitor picks; the href
  // stays a mailto for browsers without it and for when sharing fails.
  const mailto =
    'mailto:?subject=' + encodeURIComponent(t('trial.mailSubject')) +
    '&body=' + encodeURIComponent(t('trial.mailBody') + PHONE_LINK_QUERY);
  const share = canShare(navigator);
  const onPhoneClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    track('phone_link_click', source);
    if (!share) return;
    e.preventDefault();
    void shareToComputer(
      data => navigator.share({ ...data, title: t('trial.mailSubject'), text: t('trial.shareText') }),
      () => { window.location.href = mailto; },
    );
  };
  const sendLink = (
    // The label may wrap: on one line "Email me the link for my computer" is wider than a phone's column and pushed the
    // whole hero past the screen edge.
    <a href={mailto} onClick={onPhoneClick} className={`${className} max-w-full !shrink !whitespace-normal py-2 text-start`}>
      {share ? t('trial.send') : t('trial.email')}
      <ArrowRight size={18} aria-hidden="true" className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
    </a>
  );
  if (!companion) return sendLink;
  return (
    <span className="inline-flex max-w-full flex-col items-start gap-1">
      {sendLink}
      <a
        href={signInHref}
        target="_blank"
        rel="nofollow noopener noreferrer"
        onClick={() => track('trial_click', `${source}_phone`)}
        className="sg-link inline-flex min-h-11 items-center"
      >
        {t('trial.startHere')}
      </a>
    </span>
  );
}
