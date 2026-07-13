// ============================================================================
// Core tax type system
// ============================================================================

export type FilingStatus =
  | 'single'
  | 'marriedJoint'
  | 'marriedSeparate'
  | 'headOfHousehold';

export const FILING_STATUSES: { value: FilingStatus; label: string }[] = [
  { value: 'single', label: 'Single' },
  { value: 'marriedJoint', label: 'Married Filing Jointly' },
  { value: 'marriedSeparate', label: 'Married Filing Separately' },
  { value: 'headOfHousehold', label: 'Head of Household' },
];

/** A single progressive bracket. `rate` applies to income above `min`. */
export interface TaxBracket {
  min: number; // income threshold where this rate begins
  rate: number; // marginal rate, e.g. 0.05 for 5%
}

/** Brackets keyed by filing status. */
export type BracketsByStatus = Record<FilingStatus, TaxBracket[]>;

/** Standard deduction amounts keyed by filing status. */
export type DeductionByStatus = Record<FilingStatus, number>;

// ---------------------------------------------------------------------------
// State tax type — discriminated union covers every real-world case
// ---------------------------------------------------------------------------

/** States with no wage income tax (AK, FL, NV, SD, TX, WA, WY, TN, NH). */
export interface NoIncomeTax {
  type: 'none';
}

/** Flat-rate states (e.g. CO, IL, PA). */
export interface FlatTax {
  type: 'flat';
  rate: number;
  /** Some flat states still allow a standard deduction. */
  standardDeduction?: DeductionByStatus;
}

/** Progressive-bracket states (e.g. CA, NY). */
export interface ProgressiveTax {
  type: 'progressive';
  brackets: BracketsByStatus;
  standardDeduction?: DeductionByStatus;
}

export type StateTaxRule = NoIncomeTax | FlatTax | ProgressiveTax;

export interface StateTaxConfig {
  code: string; // 'CA'
  name: string; // 'California'
  rule: StateTaxRule;
}

// ---------------------------------------------------------------------------
// Federal + FICA constants (2025)
// ---------------------------------------------------------------------------

export interface FederalConfig {
  brackets: BracketsByStatus;
  standardDeduction: DeductionByStatus;
}

export interface FicaConfig {
  socialSecurityRate: number;
  socialSecurityWageCap: number;
  medicareRate: number;
  additionalMedicareRate: number;
  additionalMedicareThreshold: Record<FilingStatus, number>;
}

// ---------------------------------------------------------------------------
// Calculator input / output
// ---------------------------------------------------------------------------

export interface TaxInput {
  grossIncome: number;
  stateCode: string;
  filingStatus: FilingStatus;
  preTaxDeductions?: number; // 401k, HSA, etc.
}

export interface TaxBreakdown {
  grossIncome: number;
  taxableIncomeFederal: number;
  taxableIncomeState: number;
  federalTax: number;
  stateTax: number;
  socialSecurity: number;
  medicare: number;
  ficaTotal: number;
  totalTax: number;
  takeHome: number;
  effectiveRate: number; // totalTax / grossIncome
  marginalRateFederal: number;
  marginalRateState: number;
}
