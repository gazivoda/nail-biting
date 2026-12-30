// The free plan in the words a crawler or an AI assistant reads (flag `free_tier`): 30 minutes of detection a day once
// the trial is over. The sibling of lifetimeCopy.js, and it runs after it: the same idea (server.js keeps its sentences,
// this module finds them by their exact text and adds to them at serve time), so with the flag off the site is unchanged.
// The sentences of the page itself that turn on the flag are in shared/flagCopy.js. The homepage's text is not touched.

import { FREE_TIER_DEFAULTS } from '../../shared/plans.js';

const { detectionMinutesPerDay: MINUTES, historyDays: DAYS } = FREE_TIER_DEFAULTS;

/** The plate on /pricing, word for word (src/i18n/scopes/marketing-pricing.ts, `free.heading` and `free.body`; a test compares them). */
export const FREE_HEADING = `Free plan: ${MINUTES} minutes a day`;
export const FREE_BODY = `After the trial you keep ${MINUTES} minutes of detection a day, with your streak, every alert and the last ${DAYS} days of history. It starts by itself and needs no card. Older history stays on your device and shows again with a paid plan.`;

/** Sentences of server.js this module looks for (a test finds each one there). */
export const ANCHORS = Object.freeze({
  monthlySection: '<section><h2>Monthly — $2.99/month</h2>',
  includes: '<h2>What every plan includes</h2>',
});
const BULLET = `- Free plan: ${MINUTES} minutes of detection a day once the trial is over, with the last ${DAYS} days of history; no credit card required`;

const identity = value => value;
const OFF = Object.freeze({ on: false, meta: identity, article: identity, shell: identity, llmsTxt: identity, llmsFull: identity });

/** "... 7-day free trial, no card required. Then $2.99/month, $29/year (about $2.42/month, save 19%) or $99 once for Lifetime." */
function pricingDescription(text) {
  return text
    .replace(' free trial, no card required. Then ', ` free trial, no card, then ${MINUTES} free minutes a day. All-day use: `)
    .replace(' (about $2.42/month, save 19%)', '');
}

export function createFreeTierCopy({ on } = {}) {
  if (!on) return OFF;

  const meta = base => (typeof base.description === 'string' && base.description.startsWith('Stop Biting pricing: ')
    ? { ...base, description: pricingDescription(base.description) }
    : base);

  function article(html) {
    if (!html.includes(ANCHORS.monthlySection) || html.includes(FREE_HEADING)) return html;
    return html
      .replace(ANCHORS.monthlySection, () => `<section><h2>${FREE_HEADING}</h2><p>${FREE_BODY}</p></section>${ANCHORS.monthlySection}`)
      .replace(ANCHORS.includes, '<h2>What every paid plan includes</h2>');
  }

  /** A zero-price offer next to the trial's in the SoftwareApplication node. */
  function shell(html, { warn = console.warn } = {}) {
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      let node;
      try { node = JSON.parse(match[1]); } catch { continue; }
      if (node?.['@type'] !== 'SoftwareApplication' || !Array.isArray(node.offers)) continue;
      if (node.offers.some(o => o?.name === 'Free plan')) return html;
      const offer = {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        name: 'Free plan',
        description: `${MINUTES} minutes of detection a day after the free trial, with the last ${DAYS} days of history. No credit card required`,
      };
      const [first, ...rest] = node.offers;
      const json = JSON.stringify({ ...node, offers: [first, offer, ...rest] }, null, 2).replace(/\n/g, '\n    ');
      const start = match.index + '<script type="application/ld+json">'.length;
      return `${html.slice(0, start)}\n    ${json}\n    ${html.slice(start + match[1].length)}`;
    }
    warn('[marketing] free_tier: no SoftwareApplication node with offers in the shell (index.html): the free plan is not in the structured data.');
    return html;
  }

  const addBullet = text => (text.includes(BULLET) ? text : text.replace(/^- Free trial: .*$/m, line => `${line}\n${BULLET}`));

  function llmsTxt(text) {
    return addBullet(text)
      .replace(/ after a free trial, no credit card required\.(?! After the trial)/, ` after a free trial, no credit card required. After the trial, ${MINUTES} minutes of detection a day stay free.`)
      .replace(/^- \[[^\]\n]*\]\(https:\/\/stopbiting\.today\/pricing\): .*$/m, pricingDescription);
  }

  return Object.freeze({ on: true, meta, article, shell, llmsTxt, llmsFull: addBullet });
}
