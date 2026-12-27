import { describe, it, expect } from 'vitest';
import { NAIL_GROWTH_CHART, NAIL_GROWTH_RATES } from '../../shared/nailGrowthChart.js';
import { monthsToGrow, FINGERNAIL_MM_PER_MONTH, TOENAIL_MM_PER_MONTH } from './nailGrowth';

describe('monthsToGrow', () => {
  it('uses the published averages', () => {
    expect(FINGERNAIL_MM_PER_MONTH).toBe(3.47);
    expect(TOENAIL_MM_PER_MONTH).toBe(1.62);
  });

  it('agrees with the chart the server and the page print', () => {
    expect(NAIL_GROWTH_RATES).toEqual({ fingernail: FINGERNAIL_MM_PER_MONTH, toenail: TOENAIL_MM_PER_MONTH });
    expect(NAIL_GROWTH_CHART.map(r => r.fingernail)).toEqual(['0.8 mm', '1.6 mm', '3.5 mm', '6.9 mm', '10.4 mm', '20.8 mm']);
    expect(NAIL_GROWTH_CHART.map(r => r.toenail)).toEqual(['0.4 mm', '0.7 mm', '1.6 mm', '3.2 mm', '4.9 mm', '9.7 mm']);
  });

  it('divides the length by the fingernail rate', () => {
    // 3.47 mm is one month at the average rate.
    expect(monthsToGrow(3.47, 'fingernail')).toEqual({ months: 1, weeks: 4 });
    // 10 mm / 3.47 = 2.88 months, about 12 weeks.
    expect(monthsToGrow(10, 'fingernail')).toEqual({ months: 2.9, weeks: 12 });
  });

  it('is slower for toenails', () => {
    expect(monthsToGrow(10, 'toenail').months).toBe(6.2);
  });

  it('treats blank, negative and non-numeric input as zero', () => {
    expect(monthsToGrow(NaN, 'fingernail')).toEqual({ months: 0, weeks: 0 });
    expect(monthsToGrow(-4, 'toenail')).toEqual({ months: 0, weeks: 0 });
    expect(monthsToGrow(Infinity, 'fingernail')).toEqual({ months: 0, weeks: 0 });
  });
});
