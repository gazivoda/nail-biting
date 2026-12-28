import { describe, expect, it } from 'vitest';
import { priceInPageStyle } from './paddlePrice';

const plain = (s: string | undefined) => s?.replace(/\s/g, ' ');

describe('priceInPageStyle', () => {
  const usd = { total: '$99.00', currency: 'USD' };

  it('writes a dollar price the way the page writes its other prices', () => {
    expect(priceInPageStyle(usd, 'en')).toBe('$99.00');
    expect(plain(priceInPageStyle(usd, 'fr'))).toBe('99,00 $US');
    expect(plain(priceInPageStyle({ total: '$1,099.00', currency: 'USD' }, 'de'))).toBe('1.099,00 $');
  });

  it('leaves other currencies, unknown shapes and missing prices alone', () => {
    expect(priceInPageStyle({ total: '£79.00', currency: 'GBP' }, 'fr')).toBe('£79.00');
    expect(priceInPageStyle({ total: '99 USD', currency: 'USD' }, 'fr')).toBe('99 USD');
    expect(priceInPageStyle(undefined, 'fr')).toBeUndefined();
  });
});
