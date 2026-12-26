import { beforeEach, describe, expect, it } from 'vitest';
import { kv } from '../../storage/kv';
import { isSignInHref, keepPageLocale } from './keepLocale';

describe('the language of a localized page is kept for the sign-in page', () => {
  beforeEach(() => { kv.remove('i18n', 'locale'); });

  it('is stored when nothing was picked', () => {
    keepPageLocale('de');
    expect(kv.get('i18n', 'locale', null)).toBe('de');
  });
  it('never replaces a pick, English included', () => {
    kv.set('i18n', 'locale', 'en');
    keepPageLocale('de');
    expect(kv.get('i18n', 'locale', null)).toBe('en');
  });
  it('knows the sign-in links and nothing else', () => {
    expect(isSignInHref('/signin')).toBe(true);
    expect(isSignInHref('/signin?from=x')).toBe(true);
    expect(isSignInHref('/api/auth/google')).toBe(true);
    for (const other of ['/de/pricing', '/blog', 'https://example.com/signin', '', null]) expect(isSignInHref(other)).toBe(false);
  });
});
