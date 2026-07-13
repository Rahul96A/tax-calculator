import type { FederalConfig, FicaConfig } from '../lib/tax/types';

// 2025 federal income tax brackets (IRS)
export const FEDERAL_2025: FederalConfig = {
  standardDeduction: {
    single: 15000,
    marriedJoint: 30000,
    marriedSeparate: 15000,
    headOfHousehold: 22500,
  },
  brackets: {
    single: [
      { min: 0, rate: 0.1 },
      { min: 11925, rate: 0.12 },
      { min: 48475, rate: 0.22 },
      { min: 103350, rate: 0.24 },
      { min: 197300, rate: 0.32 },
      { min: 250525, rate: 0.35 },
      { min: 626350, rate: 0.37 },
    ],
    marriedJoint: [
      { min: 0, rate: 0.1 },
      { min: 23850, rate: 0.12 },
      { min: 96950, rate: 0.22 },
      { min: 206700, rate: 0.24 },
      { min: 394600, rate: 0.32 },
      { min: 501050, rate: 0.35 },
      { min: 751600, rate: 0.37 },
    ],
    marriedSeparate: [
      { min: 0, rate: 0.1 },
      { min: 11925, rate: 0.12 },
      { min: 48475, rate: 0.22 },
      { min: 103350, rate: 0.24 },
      { min: 197300, rate: 0.32 },
      { min: 250525, rate: 0.35 },
      { min: 375800, rate: 0.37 },
    ],
    headOfHousehold: [
      { min: 0, rate: 0.1 },
      { min: 17000, rate: 0.12 },
      { min: 64850, rate: 0.22 },
      { min: 103350, rate: 0.24 },
      { min: 197300, rate: 0.32 },
      { min: 250500, rate: 0.35 },
      { min: 626350, rate: 0.37 },
    ],
  },
};

export const FICA_2025: FicaConfig = {
  socialSecurityRate: 0.062,
  socialSecurityWageCap: 176100,
  medicareRate: 0.0145,
  additionalMedicareRate: 0.009,
  additionalMedicareThreshold: {
    single: 200000,
    marriedJoint: 250000,
    marriedSeparate: 125000,
    headOfHousehold: 200000,
  },
};
