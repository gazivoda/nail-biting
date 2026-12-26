import { kv } from '../../storage/kv';
import type { SiteLocale } from './routes';

// A visitor who opens /de from a search result and presses "start the free trial" would get an English sign-in page:
// /signin and the app read the stored pick (kv i18n/locale), and only the language switcher wrote one. So the language
// of the page is kept at the moment someone follows a sign-in link on it. A pick already made, English included, wins.

const SIGN_IN_PATHS = new Set(['/signin', '/api/auth/google']);

export function keepPageLocale(locale: SiteLocale): void {
  try {
    if (kv.get<unknown>('i18n', 'locale', null) === null) kv.set('i18n', 'locale', locale);
  } catch { /* storage refused: sign-in is in English */ }
}

/** Is this the address of one of the site's sign-in links? */
export function isSignInHref(href: string | null | undefined): boolean {
  return typeof href === 'string' && SIGN_IN_PATHS.has(href.split(/[?#]/)[0]);
}

/** Watches the page's sign-in links, whichever component draws them. Returns the clean-up. */
export function keepLocaleForSignIn(locale: SiteLocale, doc: Document = document): () => void {
  const onClick = (e: Event) => {
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (isSignInHref(link?.getAttribute('href'))) keepPageLocale(locale);
  };
  // capture: before a handler that stops the event. auxclick: a middle click opens the link too.
  doc.addEventListener('click', onClick, true);
  doc.addEventListener('auxclick', onClick, true);
  return () => {
    doc.removeEventListener('click', onClick, true);
    doc.removeEventListener('auxclick', onClick, true);
  };
}
