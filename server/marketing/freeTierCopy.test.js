import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { ANCHORS, FREE_BODY, FREE_HEADING, createFreeTierCopy } from './freeTierCopy.js';
import { createLifetimeCopy } from './lifetimeCopy.js';
import { FREE_AFTER_TRIAL, RULES, flagAware } from '../../shared/flagCopy.js';
import { FREE_TIER_DEFAULTS, TRIAL_HYPHEN } from '../../shared/plans.js';
import { messages } from '../../src/i18n/scopes/marketing-pricing.ts';
import { messages as home } from '../../src/i18n/scopes/marketing-home.ts';
import { messages as chrome } from '../../src/i18n/scopes/marketing-chrome.ts';

const FREE = createFreeTierCopy({ on: true });
const fill = text => text.replaceAll('{freeMinutes}', FREE_TIER_DEFAULTS.detectionMinutesPerDay).replaceAll('{freeDays}', FREE_TIER_DEFAULTS.historyDays);
const free = name => name === 'free_tier';
const both = name => name === 'free_tier' || name === 'lifetime_plan';

describe('the free plan in the words crawlers read', () => {
  it('says what the page says', () => {
    expect(fill(messages['free.heading'])).toBe(FREE_HEADING);
    expect(fill(messages['free.body'])).toBe(FREE_BODY);
    expect(fill(messages['faq.1.aFree']).endsWith(FREE_AFTER_TRIAL)).toBe(true);
    expect(flagAware(messages['faq.1.a'], both)).toBe(fill(messages['faq.1.aFree']));
  });

  it('finds its anchors in server.js', () => {
    const server = readFileSync(new URL('../../server.js', import.meta.url), 'utf8');
    for (const anchor of Object.values(ANCHORS)) expect(server.split(anchor).length, anchor).toBe(2);
  });

  it('writes the pricing description within the length a result shows', () => {
    const base = { title: 'Pricing: $2.99/month or $29/year | Stop Biting', description: `Stop Biting pricing: ${TRIAL_HYPHEN} free trial, no card required. Then $2.99/month or $29/year (about $2.42/month, save 19%). Cancel anytime.` };
    const { description } = FREE.meta(createLifetimeCopy({ on: true, price: 99 }).meta(base));
    expect(description).toBe(`Stop Biting pricing: ${TRIAL_HYPHEN} free trial, no card, then 30 free minutes a day. All-day use: $2.99/month, $29/year or $99 once for Lifetime.`);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it('adds one offer and one llms.txt line, once', () => {
    const shell = `<script type="application/ld+json">${JSON.stringify({ '@type': 'SoftwareApplication', offers: [{ name: 'Free Trial' }, { name: 'Monthly' }] })}</script>`;
    const once = FREE.shell(shell);
    expect(once.match(/Free plan/g)).toHaveLength(1);
    expect(FREE.shell(once)).toBe(once);
    const llms = FREE.llmsTxt(readFileSync(new URL('../../public/llms.txt', import.meta.url), 'utf8'));
    expect(llms.match(/^- Free plan: /gm)).toHaveLength(1);
    expect(llms).toContain('After the trial, 30 minutes of detection a day stay free.');
    expect(FREE.llmsTxt(llms)).toBe(llms);
  });

  it('changes nothing while the flag is off', () => {
    const off = createFreeTierCopy({ on: false });
    for (const name of ['meta', 'article', 'shell', 'llmsTxt', 'llmsFull']) { const x = { name }; expect(off[name](x)).toBe(x); }
  });

  it('leaves the homepage\'s sentences alone (its test runs to 2027-01-23)', () => {
    for (const text of [...Object.values(home), ...Object.values(chrome)]) expect(flagAware(text, free)).toBe(text);
  });

  it('every free-plan rule finds its sentence in the sources', () => {
    const sources = ['src/data/comparePages.ts', 'src/data/blogPosts.ts', 'src/data/featurePages.ts', 'src/pages/ComparePage.tsx', 'src/i18n/scopes/marketing-pricing.ts']
      .map(f => readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')).join('\n');
    for (const rule of RULES.filter(r => r.id.startsWith('free-'))) expect(sources.includes(rule.off), rule.id).toBe(true);
  });
});
