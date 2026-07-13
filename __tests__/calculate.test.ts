import { describe, it, expect } from 'vitest';
import {
  taxFromBrackets,
  marginalRate,
  calcState,
  calcFica,
  calculateTax,
} from '../lib/tax/calculate';
import { SAMPLE_STATES, CALIFORNIA } from '../data/states/samples';
import { FEDERAL_2025, FICA_2025 } from '../data/federal';
import type { TaxBracket } from '../lib/tax/types';

const brackets: TaxBracket[] = [
  { min: 0, rate: 0.1 },
  { min: 1000, rate: 0.2 },
  { min: 5000, rate: 0.3 },
];

describe('taxFromBrackets', () => {
  it('returns 0 for non-positive income', () => {
    expect(taxFromBrackets(0, brackets)).toBe(0);
    expect(taxFromBrackets(-50, brackets)).toBe(0);
  });

  it('taxes within the first bracket only', () => {
    expect(taxFromBrackets(500, brackets)).toBeCloseTo(50);
  });

  it('spans multiple brackets progressively', () => {
    // 1000*0.1 + 4000*0.2 + 1000*0.3 = 100 + 800 + 300 = 1200
    expect(taxFromBrackets(6000, brackets)).toBeCloseTo(1200);
  });
});

describe('marginalRate', () => {
  it('finds the top applicable rate', () => {
    expect(marginalRate(500, brackets)).toBe(0.1);
    expect(marginalRate(3000, brackets)).toBe(0.2);
    expect(marginalRate(9000, brackets)).toBe(0.3);
  });
});

describe('calcState', () => {
  it('no-tax state returns zero', () => {
    const r = calcState(100000, 'single', { type: 'none' });
    expect(r.tax).toBe(0);
  });

  it('flat state multiplies after deduction', () => {
    const r = calcState(100000, 'single', { type: 'flat', rate: 0.05 });
    expect(r.tax).toBeCloseTo(5000);
    expect(r.marginal).toBe(0.05);
  });

  it('progressive state uses brackets', () => {
    const r = calcState(100000, 'single', CALIFORNIA.rule);
    expect(r.tax).toBeGreaterThan(0);
    expect(r.marginal).toBeGreaterThan(0);
  });
});

describe('calcFica', () => {
  it('caps social security at the wage base', () => {
    const r = calcFica(500000, 'single', FICA_2025);
    expect(r.socialSecurity).toBeCloseTo(176100 * 0.062);
  });

  it('adds the additional medicare surtax above threshold', () => {
    const r = calcFica(300000, 'single', FICA_2025);
    const base = 300000 * 0.0145;
    const surtax = (300000 - 200000) * 0.009;
    expect(r.medicare).toBeCloseTo(base + surtax);
  });
});

describe('calculateTax integration', () => {
  it('take-home + total tax + preTax = gross', () => {
    const r = calculateTax(
      { grossIncome: 100000, stateCode: 'CA', filingStatus: 'single', preTaxDeductions: 5000 },
      SAMPLE_STATES,
      FEDERAL_2025,
      FICA_2025
    );
    expect(r.takeHome + r.totalTax + 5000).toBeCloseTo(100000, 0);
  });

  it('throws on unknown state', () => {
    expect(() =>
      calculateTax(
        { grossIncome: 100000, stateCode: 'ZZ', filingStatus: 'single' },
        SAMPLE_STATES,
        FEDERAL_2025,
        FICA_2025
      )
    ).toThrow(/Unknown state/);
  });
});
