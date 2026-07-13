// ============================================================================
// All 50 states + DC — 2025 individual income tax data
// Source: Tax Foundation, "State Individual Income Tax Rates and Brackets,
// as of January 1, 2025" (https://taxfoundation.org/data/all/state/state-income-tax-rates/)
//
// MODELING NOTES / SIMPLIFICATIONS:
// - Single-filer brackets are captured verbatim. Married-filing-jointly uses
//   the source's distinct MFJ brackets where published, otherwise doubles the
//   single thresholds. Head-of-household and married-filing-separately are
//   approximated with single-filer brackets — several states actually differ.
// - Local income taxes (NYC, MD counties, PA localities, etc.) are NOT included.
// - Tax-benefit recapture (CT, NY), AMT, phase-outs of deductions/exemptions,
//   credit-based exemptions, and MN/CA investment surtaxes are NOT modeled.
// - Standard deductions shown where the state provides one as a deduction;
//   states using credit-based or federally-tied deductions may differ.
// - Mississippi taxes only income over $10,000 (flat 4.4%); modeled via an
//   equivalent standard-deduction of $10,000. Washington taxes only capital
//   gains (no wage tax) and is treated as no-wage-tax here.
//
// This is an ESTIMATION dataset, not tax-filing software.
// ============================================================================

import type { StateTaxConfig } from '../../lib/tax/types';

export const ALL_STATES: StateTaxConfig[] = [
  { code: 'AK', name: 'Alaska', rule: { type: 'none' } },
  { code: 'FL', name: 'Florida', rule: { type: 'none' } },
  { code: 'NV', name: 'Nevada', rule: { type: 'none' } },
  { code: 'NH', name: 'New Hampshire', rule: { type: 'none' } },
  { code: 'SD', name: 'South Dakota', rule: { type: 'none' } },
  { code: 'TN', name: 'Tennessee', rule: { type: 'none' } },
  { code: 'TX', name: 'Texas', rule: { type: 'none' } },
  { code: 'WY', name: 'Wyoming', rule: { type: 'none' } },
  { code: 'WA', name: 'Washington', rule: { type: 'none' } },
  { code: 'AZ', name: 'Arizona', rule: { type: 'flat', rate: 0.025, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } } },
  { code: 'CO', name: 'Colorado', rule: { type: 'flat', rate: 0.044, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } } },
  { code: 'GA', name: 'Georgia', rule: { type: 'flat', rate: 0.0539, standardDeduction: { single: 12000, marriedJoint: 24000, marriedSeparate: 12000, headOfHousehold: 12000 } } },
  { code: 'ID', name: 'Idaho', rule: { type: 'flat', rate: 0.05695, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } } },
  { code: 'IL', name: 'Illinois', rule: { type: 'flat', rate: 0.0495 } },
  { code: 'IN', name: 'Indiana', rule: { type: 'flat', rate: 0.03 } },
  { code: 'IA', name: 'Iowa', rule: { type: 'flat', rate: 0.038 } },
  { code: 'KY', name: 'Kentucky', rule: { type: 'flat', rate: 0.04, standardDeduction: { single: 3270, marriedJoint: 6540, marriedSeparate: 3270, headOfHousehold: 3270 } } },
  { code: 'MI', name: 'Michigan', rule: { type: 'flat', rate: 0.0425 } },
  { code: 'NC', name: 'North Carolina', rule: { type: 'flat', rate: 0.0425, standardDeduction: { single: 12750, marriedJoint: 25500, marriedSeparate: 12750, headOfHousehold: 12750 } } },
  { code: 'PA', name: 'Pennsylvania', rule: { type: 'flat', rate: 0.0307 } },
  { code: 'UT', name: 'Utah', rule: { type: 'flat', rate: 0.0455 } },
  { code: 'MS', name: 'Mississippi', rule: { type: 'flat', rate: 0.044, standardDeduction: { single: 10000, marriedJoint: 10000, marriedSeparate: 10000, headOfHousehold: 10000 } } },
  { code: 'LA', name: 'Louisiana', rule: { type: 'flat', rate: 0.03, standardDeduction: { single: 12500, marriedJoint: 25000, marriedSeparate: 12500, headOfHousehold: 12500 } } },
  {
    code: 'AL', name: 'Alabama',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.02 }, { min: 500, rate: 0.04 }, { min: 3000, rate: 0.05 }], marriedJoint: [{ min: 0, rate: 0.02 }, { min: 1000, rate: 0.04 }, { min: 6000, rate: 0.05 }], marriedSeparate: [{ min: 0, rate: 0.02 }, { min: 500, rate: 0.04 }, { min: 3000, rate: 0.05 }], headOfHousehold: [{ min: 0, rate: 0.02 }, { min: 500, rate: 0.04 }, { min: 3000, rate: 0.05 }] }, standardDeduction: { single: 3000, marriedJoint: 8500, marriedSeparate: 3000, headOfHousehold: 3000 } },
  },
  {
    code: 'AR', name: 'Arkansas',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.02 }, { min: 4500, rate: 0.039 }], marriedJoint: [{ min: 0, rate: 0.02 }, { min: 4500, rate: 0.039 }], marriedSeparate: [{ min: 0, rate: 0.02 }, { min: 4500, rate: 0.039 }], headOfHousehold: [{ min: 0, rate: 0.02 }, { min: 4500, rate: 0.039 }] }, standardDeduction: { single: 2410, marriedJoint: 4820, marriedSeparate: 2410, headOfHousehold: 2410 } },
  },
  {
    code: 'CA', name: 'California',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.01 }, { min: 10756, rate: 0.02 }, { min: 25499, rate: 0.04 }, { min: 40245, rate: 0.06 }, { min: 55866, rate: 0.08 }, { min: 70606, rate: 0.093 }, { min: 360659, rate: 0.103 }, { min: 432787, rate: 0.113 }, { min: 721314, rate: 0.123 }, { min: 1000000, rate: 0.133 }], marriedJoint: [{ min: 0, rate: 0.01 }, { min: 21512, rate: 0.02 }, { min: 50998, rate: 0.04 }, { min: 80490, rate: 0.06 }, { min: 111732, rate: 0.08 }, { min: 141732, rate: 0.093 }, { min: 721318, rate: 0.103 }, { min: 865574, rate: 0.113 }, { min: 1000000, rate: 0.123 }, { min: 1442628, rate: 0.133 }], marriedSeparate: [{ min: 0, rate: 0.01 }, { min: 10756, rate: 0.02 }, { min: 25499, rate: 0.04 }, { min: 40245, rate: 0.06 }, { min: 55866, rate: 0.08 }, { min: 70606, rate: 0.093 }, { min: 360659, rate: 0.103 }, { min: 432787, rate: 0.113 }, { min: 721314, rate: 0.123 }, { min: 1000000, rate: 0.133 }], headOfHousehold: [{ min: 0, rate: 0.01 }, { min: 10756, rate: 0.02 }, { min: 25499, rate: 0.04 }, { min: 40245, rate: 0.06 }, { min: 55866, rate: 0.08 }, { min: 70606, rate: 0.093 }, { min: 360659, rate: 0.103 }, { min: 432787, rate: 0.113 }, { min: 721314, rate: 0.123 }, { min: 1000000, rate: 0.133 }] }, standardDeduction: { single: 5540, marriedJoint: 11080, marriedSeparate: 5540, headOfHousehold: 5540 } },
  },
  {
    code: 'CT', name: 'Connecticut',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.02 }, { min: 10000, rate: 0.045 }, { min: 50000, rate: 0.055 }, { min: 100000, rate: 0.06 }, { min: 200000, rate: 0.065 }, { min: 250000, rate: 0.069 }, { min: 500000, rate: 0.0699 }], marriedJoint: [{ min: 0, rate: 0.02 }, { min: 20000, rate: 0.045 }, { min: 100000, rate: 0.055 }, { min: 200000, rate: 0.06 }, { min: 400000, rate: 0.065 }, { min: 500000, rate: 0.069 }, { min: 1000000, rate: 0.0699 }], marriedSeparate: [{ min: 0, rate: 0.02 }, { min: 10000, rate: 0.045 }, { min: 50000, rate: 0.055 }, { min: 100000, rate: 0.06 }, { min: 200000, rate: 0.065 }, { min: 250000, rate: 0.069 }, { min: 500000, rate: 0.0699 }], headOfHousehold: [{ min: 0, rate: 0.02 }, { min: 10000, rate: 0.045 }, { min: 50000, rate: 0.055 }, { min: 100000, rate: 0.06 }, { min: 200000, rate: 0.065 }, { min: 250000, rate: 0.069 }, { min: 500000, rate: 0.0699 }] } },
  },
  {
    code: 'DC', name: 'District of Columbia',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.04 }, { min: 10000, rate: 0.06 }, { min: 40000, rate: 0.065 }, { min: 60000, rate: 0.085 }, { min: 250000, rate: 0.0925 }, { min: 500000, rate: 0.0975 }, { min: 1000000, rate: 0.1075 }], marriedJoint: [{ min: 0, rate: 0.04 }, { min: 10000, rate: 0.06 }, { min: 40000, rate: 0.065 }, { min: 60000, rate: 0.085 }, { min: 250000, rate: 0.0925 }, { min: 500000, rate: 0.0975 }, { min: 1000000, rate: 0.1075 }], marriedSeparate: [{ min: 0, rate: 0.04 }, { min: 10000, rate: 0.06 }, { min: 40000, rate: 0.065 }, { min: 60000, rate: 0.085 }, { min: 250000, rate: 0.0925 }, { min: 500000, rate: 0.0975 }, { min: 1000000, rate: 0.1075 }], headOfHousehold: [{ min: 0, rate: 0.04 }, { min: 10000, rate: 0.06 }, { min: 40000, rate: 0.065 }, { min: 60000, rate: 0.085 }, { min: 250000, rate: 0.0925 }, { min: 500000, rate: 0.0975 }, { min: 1000000, rate: 0.1075 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'DE', name: 'Delaware',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0 }, { min: 2000, rate: 0.022 }, { min: 5000, rate: 0.039 }, { min: 10000, rate: 0.048 }, { min: 20000, rate: 0.052 }, { min: 25000, rate: 0.0555 }, { min: 60000, rate: 0.066 }], marriedJoint: [{ min: 0, rate: 0 }, { min: 2000, rate: 0.022 }, { min: 5000, rate: 0.039 }, { min: 10000, rate: 0.048 }, { min: 20000, rate: 0.052 }, { min: 25000, rate: 0.0555 }, { min: 60000, rate: 0.066 }], marriedSeparate: [{ min: 0, rate: 0 }, { min: 2000, rate: 0.022 }, { min: 5000, rate: 0.039 }, { min: 10000, rate: 0.048 }, { min: 20000, rate: 0.052 }, { min: 25000, rate: 0.0555 }, { min: 60000, rate: 0.066 }], headOfHousehold: [{ min: 0, rate: 0 }, { min: 2000, rate: 0.022 }, { min: 5000, rate: 0.039 }, { min: 10000, rate: 0.048 }, { min: 20000, rate: 0.052 }, { min: 25000, rate: 0.0555 }, { min: 60000, rate: 0.066 }] }, standardDeduction: { single: 3250, marriedJoint: 6500, marriedSeparate: 3250, headOfHousehold: 3250 } },
  },
  {
    code: 'HI', name: 'Hawaii',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.014 }, { min: 9600, rate: 0.032 }, { min: 14400, rate: 0.055 }, { min: 19200, rate: 0.064 }, { min: 24000, rate: 0.068 }, { min: 36000, rate: 0.072 }, { min: 48000, rate: 0.076 }, { min: 125000, rate: 0.079 }, { min: 175000, rate: 0.0825 }, { min: 225000, rate: 0.09 }, { min: 275000, rate: 0.1 }, { min: 325000, rate: 0.11 }], marriedJoint: [{ min: 0, rate: 0.014 }, { min: 19200, rate: 0.032 }, { min: 28800, rate: 0.055 }, { min: 38400, rate: 0.064 }, { min: 48000, rate: 0.068 }, { min: 72000, rate: 0.072 }, { min: 96000, rate: 0.076 }, { min: 250000, rate: 0.079 }, { min: 350000, rate: 0.0825 }, { min: 450000, rate: 0.09 }, { min: 550000, rate: 0.1 }, { min: 650000, rate: 0.11 }], marriedSeparate: [{ min: 0, rate: 0.014 }, { min: 9600, rate: 0.032 }, { min: 14400, rate: 0.055 }, { min: 19200, rate: 0.064 }, { min: 24000, rate: 0.068 }, { min: 36000, rate: 0.072 }, { min: 48000, rate: 0.076 }, { min: 125000, rate: 0.079 }, { min: 175000, rate: 0.0825 }, { min: 225000, rate: 0.09 }, { min: 275000, rate: 0.1 }, { min: 325000, rate: 0.11 }], headOfHousehold: [{ min: 0, rate: 0.014 }, { min: 9600, rate: 0.032 }, { min: 14400, rate: 0.055 }, { min: 19200, rate: 0.064 }, { min: 24000, rate: 0.068 }, { min: 36000, rate: 0.072 }, { min: 48000, rate: 0.076 }, { min: 125000, rate: 0.079 }, { min: 175000, rate: 0.0825 }, { min: 225000, rate: 0.09 }, { min: 275000, rate: 0.1 }, { min: 325000, rate: 0.11 }] }, standardDeduction: { single: 4400, marriedJoint: 8800, marriedSeparate: 4400, headOfHousehold: 4400 } },
  },
  {
    code: 'KS', name: 'Kansas',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.052 }, { min: 23000, rate: 0.0558 }], marriedJoint: [{ min: 0, rate: 0.052 }, { min: 46000, rate: 0.0558 }], marriedSeparate: [{ min: 0, rate: 0.052 }, { min: 23000, rate: 0.0558 }], headOfHousehold: [{ min: 0, rate: 0.052 }, { min: 23000, rate: 0.0558 }] }, standardDeduction: { single: 3605, marriedJoint: 8240, marriedSeparate: 3605, headOfHousehold: 3605 } },
  },
  {
    code: 'MA', name: 'Massachusetts',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.05 }, { min: 1083150, rate: 0.09 }], marriedJoint: [{ min: 0, rate: 0.05 }, { min: 1083150, rate: 0.09 }], marriedSeparate: [{ min: 0, rate: 0.05 }, { min: 1083150, rate: 0.09 }], headOfHousehold: [{ min: 0, rate: 0.05 }, { min: 1083150, rate: 0.09 }] } },
  },
  {
    code: 'MD', name: 'Maryland',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.02 }, { min: 1000, rate: 0.03 }, { min: 2000, rate: 0.04 }, { min: 3000, rate: 0.0475 }, { min: 100000, rate: 0.05 }, { min: 125000, rate: 0.0525 }, { min: 150000, rate: 0.055 }, { min: 250000, rate: 0.0575 }, { min: 300000, rate: 0.0625 }, { min: 500000, rate: 0.065 }], marriedJoint: [{ min: 0, rate: 0.02 }, { min: 1000, rate: 0.03 }, { min: 2000, rate: 0.04 }, { min: 3000, rate: 0.0475 }, { min: 150000, rate: 0.05 }, { min: 175000, rate: 0.0525 }, { min: 225000, rate: 0.055 }, { min: 300000, rate: 0.0575 }, { min: 350000, rate: 0.0625 }, { min: 600000, rate: 0.065 }], marriedSeparate: [{ min: 0, rate: 0.02 }, { min: 1000, rate: 0.03 }, { min: 2000, rate: 0.04 }, { min: 3000, rate: 0.0475 }, { min: 100000, rate: 0.05 }, { min: 125000, rate: 0.0525 }, { min: 150000, rate: 0.055 }, { min: 250000, rate: 0.0575 }, { min: 300000, rate: 0.0625 }, { min: 500000, rate: 0.065 }], headOfHousehold: [{ min: 0, rate: 0.02 }, { min: 1000, rate: 0.03 }, { min: 2000, rate: 0.04 }, { min: 3000, rate: 0.0475 }, { min: 100000, rate: 0.05 }, { min: 125000, rate: 0.0525 }, { min: 150000, rate: 0.055 }, { min: 250000, rate: 0.0575 }, { min: 300000, rate: 0.0625 }, { min: 500000, rate: 0.065 }] }, standardDeduction: { single: 2700, marriedJoint: 5450, marriedSeparate: 2700, headOfHousehold: 2700 } },
  },
  {
    code: 'ME', name: 'Maine',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.058 }, { min: 26800, rate: 0.0675 }, { min: 63450, rate: 0.0715 }], marriedJoint: [{ min: 0, rate: 0.058 }, { min: 53600, rate: 0.0675 }, { min: 126900, rate: 0.0715 }], marriedSeparate: [{ min: 0, rate: 0.058 }, { min: 26800, rate: 0.0675 }, { min: 63450, rate: 0.0715 }], headOfHousehold: [{ min: 0, rate: 0.058 }, { min: 26800, rate: 0.0675 }, { min: 63450, rate: 0.0715 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'MN', name: 'Minnesota',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0535 }, { min: 32570, rate: 0.068 }, { min: 106990, rate: 0.0785 }, { min: 198630, rate: 0.0985 }], marriedJoint: [{ min: 0, rate: 0.0535 }, { min: 47620, rate: 0.068 }, { min: 189180, rate: 0.0785 }, { min: 330410, rate: 0.0985 }], marriedSeparate: [{ min: 0, rate: 0.0535 }, { min: 32570, rate: 0.068 }, { min: 106990, rate: 0.0785 }, { min: 198630, rate: 0.0985 }], headOfHousehold: [{ min: 0, rate: 0.0535 }, { min: 32570, rate: 0.068 }, { min: 106990, rate: 0.0785 }, { min: 198630, rate: 0.0985 }] }, standardDeduction: { single: 14950, marriedJoint: 29900, marriedSeparate: 14950, headOfHousehold: 14950 } },
  },
  {
    code: 'MO', name: 'Missouri',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.02 }, { min: 1313, rate: 0.025 }, { min: 2626, rate: 0.03 }, { min: 3939, rate: 0.035 }, { min: 5252, rate: 0.04 }, { min: 6565, rate: 0.045 }, { min: 7878, rate: 0.047 }], marriedJoint: [{ min: 0, rate: 0.02 }, { min: 1313, rate: 0.025 }, { min: 2626, rate: 0.03 }, { min: 3939, rate: 0.035 }, { min: 5252, rate: 0.04 }, { min: 6565, rate: 0.045 }, { min: 7878, rate: 0.047 }], marriedSeparate: [{ min: 0, rate: 0.02 }, { min: 1313, rate: 0.025 }, { min: 2626, rate: 0.03 }, { min: 3939, rate: 0.035 }, { min: 5252, rate: 0.04 }, { min: 6565, rate: 0.045 }, { min: 7878, rate: 0.047 }], headOfHousehold: [{ min: 0, rate: 0.02 }, { min: 1313, rate: 0.025 }, { min: 2626, rate: 0.03 }, { min: 3939, rate: 0.035 }, { min: 5252, rate: 0.04 }, { min: 6565, rate: 0.045 }, { min: 7878, rate: 0.047 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'MT', name: 'Montana',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.047 }, { min: 21100, rate: 0.059 }], marriedJoint: [{ min: 0, rate: 0.047 }, { min: 42200, rate: 0.059 }], marriedSeparate: [{ min: 0, rate: 0.047 }, { min: 21100, rate: 0.059 }], headOfHousehold: [{ min: 0, rate: 0.047 }, { min: 21100, rate: 0.059 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'ND', name: 'North Dakota',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0 }, { min: 48475, rate: 0.0195 }, { min: 244825, rate: 0.025 }], marriedJoint: [{ min: 0, rate: 0 }, { min: 80975, rate: 0.0195 }, { min: 298075, rate: 0.025 }], marriedSeparate: [{ min: 0, rate: 0 }, { min: 48475, rate: 0.0195 }, { min: 244825, rate: 0.025 }], headOfHousehold: [{ min: 0, rate: 0 }, { min: 48475, rate: 0.0195 }, { min: 244825, rate: 0.025 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'NE', name: 'Nebraska',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0246 }, { min: 4030, rate: 0.0351 }, { min: 24120, rate: 0.0501 }, { min: 38870, rate: 0.052 }], marriedJoint: [{ min: 0, rate: 0.0246 }, { min: 8040, rate: 0.0351 }, { min: 48250, rate: 0.0501 }, { min: 77730, rate: 0.052 }], marriedSeparate: [{ min: 0, rate: 0.0246 }, { min: 4030, rate: 0.0351 }, { min: 24120, rate: 0.0501 }, { min: 38870, rate: 0.052 }], headOfHousehold: [{ min: 0, rate: 0.0246 }, { min: 4030, rate: 0.0351 }, { min: 24120, rate: 0.0501 }, { min: 38870, rate: 0.052 }] }, standardDeduction: { single: 8600, marriedJoint: 17200, marriedSeparate: 8600, headOfHousehold: 8600 } },
  },
  {
    code: 'NJ', name: 'New Jersey',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.014 }, { min: 20000, rate: 0.0175 }, { min: 35000, rate: 0.035 }, { min: 40000, rate: 0.05525 }, { min: 75000, rate: 0.0637 }, { min: 500000, rate: 0.0897 }, { min: 1000000, rate: 0.1075 }], marriedJoint: [{ min: 0, rate: 0.014 }, { min: 20000, rate: 0.0175 }, { min: 50000, rate: 0.0245 }, { min: 70000, rate: 0.035 }, { min: 80000, rate: 0.05525 }, { min: 150000, rate: 0.0637 }, { min: 500000, rate: 0.0897 }, { min: 1000000, rate: 0.1075 }], marriedSeparate: [{ min: 0, rate: 0.014 }, { min: 20000, rate: 0.0175 }, { min: 35000, rate: 0.035 }, { min: 40000, rate: 0.05525 }, { min: 75000, rate: 0.0637 }, { min: 500000, rate: 0.0897 }, { min: 1000000, rate: 0.1075 }], headOfHousehold: [{ min: 0, rate: 0.014 }, { min: 20000, rate: 0.0175 }, { min: 35000, rate: 0.035 }, { min: 40000, rate: 0.05525 }, { min: 75000, rate: 0.0637 }, { min: 500000, rate: 0.0897 }, { min: 1000000, rate: 0.1075 }] } },
  },
  {
    code: 'NM', name: 'New Mexico',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.015 }, { min: 5500, rate: 0.032 }, { min: 16500, rate: 0.043 }, { min: 33500, rate: 0.047 }, { min: 66500, rate: 0.049 }, { min: 210000, rate: 0.059 }], marriedJoint: [{ min: 0, rate: 0.015 }, { min: 8000, rate: 0.032 }, { min: 25000, rate: 0.043 }, { min: 50000, rate: 0.047 }, { min: 100000, rate: 0.049 }, { min: 315000, rate: 0.059 }], marriedSeparate: [{ min: 0, rate: 0.015 }, { min: 5500, rate: 0.032 }, { min: 16500, rate: 0.043 }, { min: 33500, rate: 0.047 }, { min: 66500, rate: 0.049 }, { min: 210000, rate: 0.059 }], headOfHousehold: [{ min: 0, rate: 0.015 }, { min: 5500, rate: 0.032 }, { min: 16500, rate: 0.043 }, { min: 33500, rate: 0.047 }, { min: 66500, rate: 0.049 }, { min: 210000, rate: 0.059 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'NY', name: 'New York',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.04 }, { min: 8500, rate: 0.045 }, { min: 11700, rate: 0.0525 }, { min: 13900, rate: 0.055 }, { min: 80650, rate: 0.06 }, { min: 215400, rate: 0.0685 }, { min: 1077550, rate: 0.0965 }, { min: 5000000, rate: 0.103 }, { min: 25000000, rate: 0.109 }], marriedJoint: [{ min: 0, rate: 0.04 }, { min: 17150, rate: 0.045 }, { min: 23600, rate: 0.0525 }, { min: 27900, rate: 0.055 }, { min: 161550, rate: 0.06 }, { min: 323200, rate: 0.0685 }, { min: 2155350, rate: 0.0965 }, { min: 5000000, rate: 0.103 }, { min: 25000000, rate: 0.109 }], marriedSeparate: [{ min: 0, rate: 0.04 }, { min: 8500, rate: 0.045 }, { min: 11700, rate: 0.0525 }, { min: 13900, rate: 0.055 }, { min: 80650, rate: 0.06 }, { min: 215400, rate: 0.0685 }, { min: 1077550, rate: 0.0965 }, { min: 5000000, rate: 0.103 }, { min: 25000000, rate: 0.109 }], headOfHousehold: [{ min: 0, rate: 0.04 }, { min: 8500, rate: 0.045 }, { min: 11700, rate: 0.0525 }, { min: 13900, rate: 0.055 }, { min: 80650, rate: 0.06 }, { min: 215400, rate: 0.0685 }, { min: 1077550, rate: 0.0965 }, { min: 5000000, rate: 0.103 }, { min: 25000000, rate: 0.109 }] }, standardDeduction: { single: 8000, marriedJoint: 16050, marriedSeparate: 8000, headOfHousehold: 8000 } },
  },
  {
    code: 'OH', name: 'Ohio',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0 }, { min: 26050, rate: 0.0275 }, { min: 100000, rate: 0.035 }], marriedJoint: [{ min: 0, rate: 0 }, { min: 26050, rate: 0.0275 }, { min: 100000, rate: 0.035 }], marriedSeparate: [{ min: 0, rate: 0 }, { min: 26050, rate: 0.0275 }, { min: 100000, rate: 0.035 }], headOfHousehold: [{ min: 0, rate: 0 }, { min: 26050, rate: 0.0275 }, { min: 100000, rate: 0.035 }] } },
  },
  {
    code: 'OK', name: 'Oklahoma',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0025 }, { min: 1000, rate: 0.0075 }, { min: 2500, rate: 0.0175 }, { min: 3750, rate: 0.0275 }, { min: 4900, rate: 0.0375 }, { min: 7200, rate: 0.0475 }], marriedJoint: [{ min: 0, rate: 0.0025 }, { min: 2000, rate: 0.0075 }, { min: 5000, rate: 0.0175 }, { min: 7500, rate: 0.0275 }, { min: 9800, rate: 0.0375 }, { min: 14400, rate: 0.0475 }], marriedSeparate: [{ min: 0, rate: 0.0025 }, { min: 1000, rate: 0.0075 }, { min: 2500, rate: 0.0175 }, { min: 3750, rate: 0.0275 }, { min: 4900, rate: 0.0375 }, { min: 7200, rate: 0.0475 }], headOfHousehold: [{ min: 0, rate: 0.0025 }, { min: 1000, rate: 0.0075 }, { min: 2500, rate: 0.0175 }, { min: 3750, rate: 0.0275 }, { min: 4900, rate: 0.0375 }, { min: 7200, rate: 0.0475 }] }, standardDeduction: { single: 6350, marriedJoint: 12700, marriedSeparate: 6350, headOfHousehold: 6350 } },
  },
  {
    code: 'OR', name: 'Oregon',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0475 }, { min: 4400, rate: 0.0675 }, { min: 11050, rate: 0.0875 }, { min: 125000, rate: 0.099 }], marriedJoint: [{ min: 0, rate: 0.0475 }, { min: 8800, rate: 0.0675 }, { min: 22100, rate: 0.0875 }, { min: 250000, rate: 0.099 }], marriedSeparate: [{ min: 0, rate: 0.0475 }, { min: 4400, rate: 0.0675 }, { min: 11050, rate: 0.0875 }, { min: 125000, rate: 0.099 }], headOfHousehold: [{ min: 0, rate: 0.0475 }, { min: 4400, rate: 0.0675 }, { min: 11050, rate: 0.0875 }, { min: 125000, rate: 0.099 }] }, standardDeduction: { single: 2800, marriedJoint: 5600, marriedSeparate: 2800, headOfHousehold: 2800 } },
  },
  {
    code: 'RI', name: 'Rhode Island',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0375 }, { min: 79900, rate: 0.0475 }, { min: 181650, rate: 0.0599 }], marriedJoint: [{ min: 0, rate: 0.0375 }, { min: 79900, rate: 0.0475 }, { min: 181650, rate: 0.0599 }], marriedSeparate: [{ min: 0, rate: 0.0375 }, { min: 79900, rate: 0.0475 }, { min: 181650, rate: 0.0599 }], headOfHousehold: [{ min: 0, rate: 0.0375 }, { min: 79900, rate: 0.0475 }, { min: 181650, rate: 0.0599 }] }, standardDeduction: { single: 10900, marriedJoint: 21800, marriedSeparate: 10900, headOfHousehold: 10900 } },
  },
  {
    code: 'SC', name: 'South Carolina',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0 }, { min: 3560, rate: 0.03 }, { min: 17830, rate: 0.062 }], marriedJoint: [{ min: 0, rate: 0 }, { min: 3560, rate: 0.03 }, { min: 17830, rate: 0.062 }], marriedSeparate: [{ min: 0, rate: 0 }, { min: 3560, rate: 0.03 }, { min: 17830, rate: 0.062 }], headOfHousehold: [{ min: 0, rate: 0 }, { min: 3560, rate: 0.03 }, { min: 17830, rate: 0.062 }] }, standardDeduction: { single: 15000, marriedJoint: 30000, marriedSeparate: 15000, headOfHousehold: 15000 } },
  },
  {
    code: 'VA', name: 'Virginia',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.02 }, { min: 3000, rate: 0.03 }, { min: 5000, rate: 0.05 }, { min: 17000, rate: 0.0575 }], marriedJoint: [{ min: 0, rate: 0.02 }, { min: 3000, rate: 0.03 }, { min: 5000, rate: 0.05 }, { min: 17000, rate: 0.0575 }], marriedSeparate: [{ min: 0, rate: 0.02 }, { min: 3000, rate: 0.03 }, { min: 5000, rate: 0.05 }, { min: 17000, rate: 0.0575 }], headOfHousehold: [{ min: 0, rate: 0.02 }, { min: 3000, rate: 0.03 }, { min: 5000, rate: 0.05 }, { min: 17000, rate: 0.0575 }] }, standardDeduction: { single: 8500, marriedJoint: 17000, marriedSeparate: 8500, headOfHousehold: 8500 } },
  },
  {
    code: 'VT', name: 'Vermont',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0335 }, { min: 47900, rate: 0.066 }, { min: 116000, rate: 0.076 }, { min: 242000, rate: 0.0875 }], marriedJoint: [{ min: 0, rate: 0.0335 }, { min: 79950, rate: 0.066 }, { min: 193300, rate: 0.076 }, { min: 294600, rate: 0.0875 }], marriedSeparate: [{ min: 0, rate: 0.0335 }, { min: 47900, rate: 0.066 }, { min: 116000, rate: 0.076 }, { min: 242000, rate: 0.0875 }], headOfHousehold: [{ min: 0, rate: 0.0335 }, { min: 47900, rate: 0.066 }, { min: 116000, rate: 0.076 }, { min: 242000, rate: 0.0875 }] }, standardDeduction: { single: 7400, marriedJoint: 14850, marriedSeparate: 7400, headOfHousehold: 7400 } },
  },
  {
    code: 'WI', name: 'Wisconsin',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.035 }, { min: 14680, rate: 0.044 }, { min: 29370, rate: 0.053 }, { min: 323290, rate: 0.0765 }], marriedJoint: [{ min: 0, rate: 0.035 }, { min: 19580, rate: 0.044 }, { min: 39150, rate: 0.053 }, { min: 431060, rate: 0.0765 }], marriedSeparate: [{ min: 0, rate: 0.035 }, { min: 14680, rate: 0.044 }, { min: 29370, rate: 0.053 }, { min: 323290, rate: 0.0765 }], headOfHousehold: [{ min: 0, rate: 0.035 }, { min: 14680, rate: 0.044 }, { min: 29370, rate: 0.053 }, { min: 323290, rate: 0.0765 }] }, standardDeduction: { single: 13560, marriedJoint: 25110, marriedSeparate: 13560, headOfHousehold: 13560 } },
  },
  {
    code: 'WV', name: 'West Virginia',
    rule: { type: 'progressive', brackets: { single: [{ min: 0, rate: 0.0222 }, { min: 10000, rate: 0.0296 }, { min: 25000, rate: 0.0333 }, { min: 40000, rate: 0.0444 }, { min: 60000, rate: 0.0482 }], marriedJoint: [{ min: 0, rate: 0.0222 }, { min: 10000, rate: 0.0296 }, { min: 25000, rate: 0.0333 }, { min: 40000, rate: 0.0444 }, { min: 60000, rate: 0.0482 }], marriedSeparate: [{ min: 0, rate: 0.0222 }, { min: 10000, rate: 0.0296 }, { min: 25000, rate: 0.0333 }, { min: 40000, rate: 0.0444 }, { min: 60000, rate: 0.0482 }], headOfHousehold: [{ min: 0, rate: 0.0222 }, { min: 10000, rate: 0.0296 }, { min: 25000, rate: 0.0333 }, { min: 40000, rate: 0.0444 }, { min: 60000, rate: 0.0482 }] } },
  },
];

export const STATE_OPTIONS = ALL_STATES.map((s) => ({ code: s.code, name: s.name }))
  .sort((a, b) => a.name.localeCompare(b.name));
