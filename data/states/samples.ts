import type { StateTaxConfig } from '../../lib/tax/types';

// ---------------------------------------------------------------------------
// TYPE 1: No income tax
// ---------------------------------------------------------------------------
export const TEXAS: StateTaxConfig = {
  code: 'TX',
  name: 'Texas',
  rule: { type: 'none' },
};

// ---------------------------------------------------------------------------
// TYPE 2: Flat tax (Colorado — 4.4% flat, no separate std deduction;
//         it conforms to federal taxable income)
// ---------------------------------------------------------------------------
export const COLORADO: StateTaxConfig = {
  code: 'CO',
  name: 'Colorado',
  rule: {
    type: 'flat',
    rate: 0.044,
  },
};

// Illinois — 4.95% flat with a per-exemption allowance modeled as a
// small standard deduction here for simplicity.
export const ILLINOIS: StateTaxConfig = {
  code: 'IL',
  name: 'Illinois',
  rule: {
    type: 'flat',
    rate: 0.0495,
    standardDeduction: {
      single: 2775,
      marriedJoint: 5550,
      marriedSeparate: 2775,
      headOfHousehold: 2775,
    },
  },
};

// ---------------------------------------------------------------------------
// TYPE 3: Progressive (California — 2024 brackets, single/HoH shown;
//         MFJ roughly doubles single thresholds)
// ---------------------------------------------------------------------------
export const CALIFORNIA: StateTaxConfig = {
  code: 'CA',
  name: 'California',
  rule: {
    type: 'progressive',
    standardDeduction: {
      single: 5540,
      marriedJoint: 11080,
      marriedSeparate: 5540,
      headOfHousehold: 11080,
    },
    brackets: {
      single: [
        { min: 0, rate: 0.01 },
        { min: 10756, rate: 0.02 },
        { min: 25499, rate: 0.04 },
        { min: 40245, rate: 0.06 },
        { min: 55866, rate: 0.08 },
        { min: 70606, rate: 0.093 },
        { min: 360659, rate: 0.103 },
        { min: 432787, rate: 0.113 },
        { min: 721314, rate: 0.123 },
      ],
      marriedJoint: [
        { min: 0, rate: 0.01 },
        { min: 21512, rate: 0.02 },
        { min: 50998, rate: 0.04 },
        { min: 80490, rate: 0.06 },
        { min: 111732, rate: 0.08 },
        { min: 141212, rate: 0.093 },
        { min: 721318, rate: 0.103 },
        { min: 865574, rate: 0.113 },
        { min: 1442628, rate: 0.123 },
      ],
      marriedSeparate: [
        { min: 0, rate: 0.01 },
        { min: 10756, rate: 0.02 },
        { min: 25499, rate: 0.04 },
        { min: 40245, rate: 0.06 },
        { min: 55866, rate: 0.08 },
        { min: 70606, rate: 0.093 },
        { min: 360659, rate: 0.103 },
        { min: 432787, rate: 0.113 },
        { min: 721314, rate: 0.123 },
      ],
      headOfHousehold: [
        { min: 0, rate: 0.01 },
        { min: 21527, rate: 0.02 },
        { min: 51000, rate: 0.04 },
        { min: 65744, rate: 0.06 },
        { min: 81364, rate: 0.08 },
        { min: 96107, rate: 0.093 },
        { min: 490493, rate: 0.103 },
        { min: 588593, rate: 0.113 },
        { min: 980987, rate: 0.123 },
      ],
    },
  },
};

export const SAMPLE_STATES: StateTaxConfig[] = [
  TEXAS,
  COLORADO,
  ILLINOIS,
  CALIFORNIA,
];
