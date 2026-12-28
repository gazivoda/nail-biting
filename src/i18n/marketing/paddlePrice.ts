import type { LocalizedPrice } from '../../billing/prices';
import { intlTagOf, type Locale } from '../core';
import { formatUsd } from './bag';

/**
 * A US dollar price from Paddle, written the way the page writes its other prices. Paddle writes "$99.00" in every
 * language, so on a French page it stood next to "29,00 $US". Any other currency, and anything unexpected, is shown as
 * Paddle wrote it.
 */
export function priceInPageStyle(price: LocalizedPrice | undefined, locale: Locale): string | undefined {
  const dollars = price?.currency === 'USD' && locale !== 'en' ? /^\$([\d,]+\.\d{2})$/.exec(price.total) : null;
  return dollars ? formatUsd(intlTagOf(locale), Number(dollars[1].replace(/,/g, ''))) : price?.total;
}
