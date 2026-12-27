// The rows of the growth chart on /tools/nail-growth-timeline-calculator. server.js
// prints them for crawlers and NailGrowthCalculator.tsx renders them, so the two
// cannot drift. The rates are the averages of Yaemsiri et al. 2010 (PubMed
// 19744178), explained in src/utils/nailGrowth.ts; its test checks they agree.
const RATES = { fingernail: 3.47, toenail: 1.62 };   // mm a month

const PERIODS = [
  ['1 week', 12 / 52],
  ['2 weeks', 24 / 52],
  ['1 month', 1],
  ['2 months', 2],
  ['3 months', 3],
  ['6 months', 6],
];

const mm = n => `${n.toFixed(1)} mm`;

export const NAIL_GROWTH_CHART = PERIODS.map(([period, months]) => ({
  period,
  fingernail: mm(RATES.fingernail * months),
  toenail: mm(RATES.toenail * months),
}));

export const NAIL_GROWTH_RATES = RATES;

export const NAIL_GROWTH_CHART_ANSWER =
  'At the average rate, a fingernail grows about 0.8 mm in a week, 1.6 mm in two weeks and 3.5 mm in a month. ' +
  'A toenail grows about half as fast: 1.6 mm in a month.';
