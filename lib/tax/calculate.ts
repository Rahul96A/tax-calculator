import type {
  TaxBracket,
  BracketsByStatus,
  FilingStatus,
  StateTaxConfig,
  StateTaxRule,
  TaxInput,
  TaxBreakdown,
  FederalConfig,
  FicaConfig,
} from './types';

/**
 * Apply progressive brackets to a taxable amount.
 * Brackets must be sorted ascending by `min`.
 */
export function taxFromBrackets(
  taxable: number,
  brackets: TaxBracket[]
): number {
  if (taxable <= 0) return 0;
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const { min, rate } = brackets[i];
    if (taxable <= min) break;
    const next = brackets[i + 1]?.min ?? Infinity;
    const upper = Math.min(taxable, next);
    tax += (upper - min) * rate;
  }
  return tax;
}

/** Marginal rate = the rate of the highest bracket the income reaches. */
export function marginalRate(
  taxable: number,
  brackets: TaxBracket[]
): number {
  let rate = 0;
  for (const b of brackets) {
    if (taxable > b.min) rate = b.rate;
    else break;
  }
  return rate;
}

function bracketsFor(
  set: BracketsByStatus,
  status: FilingStatus
): TaxBracket[] {
  return set[status];
}

/** Federal income tax on gross income (after pre-tax deductions). */
export function calcFederal(
  income: number,
  status: FilingStatus,
  cfg: FederalConfig
): { tax: number; taxable: number; marginal: number } {
  const taxable = Math.max(0, income - cfg.standardDeduction[status]);
  const brackets = bracketsFor(cfg.brackets, status);
  return {
    tax: taxFromBrackets(taxable, brackets),
    taxable,
    marginal: marginalRate(taxable, brackets),
  };
}

/** State income tax — dispatches on the discriminated union. */
export function calcState(
  income: number,
  status: FilingStatus,
  rule: StateTaxRule
): { tax: number; taxable: number; marginal: number } {
  switch (rule.type) {
    case 'none':
      return { tax: 0, taxable: 0, marginal: 0 };

    case 'flat': {
      const deduction = rule.standardDeduction?.[status] ?? 0;
      const taxable = Math.max(0, income - deduction);
      return { tax: taxable * rule.rate, taxable, marginal: rule.rate };
    }

    case 'progressive': {
      const deduction = rule.standardDeduction?.[status] ?? 0;
      const taxable = Math.max(0, income - deduction);
      const brackets = bracketsFor(rule.brackets, status);
      return {
        tax: taxFromBrackets(taxable, brackets),
        taxable,
        marginal: marginalRate(taxable, brackets),
      };
    }
  }
}

/** FICA: Social Security (capped) + Medicare (+ additional surtax). */
export function calcFica(
  grossIncome: number,
  status: FilingStatus,
  cfg: FicaConfig
): { socialSecurity: number; medicare: number } {
  const ssBase = Math.min(grossIncome, cfg.socialSecurityWageCap);
  const socialSecurity = ssBase * cfg.socialSecurityRate;

  let medicare = grossIncome * cfg.medicareRate;
  const threshold = cfg.additionalMedicareThreshold[status];
  if (grossIncome > threshold) {
    medicare += (grossIncome - threshold) * cfg.additionalMedicareRate;
  }
  return { socialSecurity, medicare };
}

/** Full breakdown. `preTaxDeductions` reduce income for income-tax purposes. */
export function calculateTax(
  input: TaxInput,
  states: StateTaxConfig[],
  federal: FederalConfig,
  fica: FicaConfig
): TaxBreakdown {
  const { grossIncome, filingStatus, stateCode } = input;
  const preTax = input.preTaxDeductions ?? 0;
  const incomeForIncomeTax = Math.max(0, grossIncome - preTax);

  const state = states.find((s) => s.code === stateCode);
  if (!state) throw new Error(`Unknown state code: ${stateCode}`);

  const fed = calcFederal(incomeForIncomeTax, filingStatus, federal);
  const st = calcState(incomeForIncomeTax, filingStatus, state.rule);
  // FICA is on gross wages, not reduced by 401k for Medicare/SS in reality;
  // simplified here to gross for clarity.
  const { socialSecurity, medicare } = calcFica(grossIncome, filingStatus, fica);

  const ficaTotal = socialSecurity + medicare;
  const totalTax = fed.tax + st.tax + ficaTotal;
  const takeHome = grossIncome - totalTax - preTax;

  return {
    grossIncome,
    taxableIncomeFederal: fed.taxable,
    taxableIncomeState: st.taxable,
    federalTax: round(fed.tax),
    stateTax: round(st.tax),
    socialSecurity: round(socialSecurity),
    medicare: round(medicare),
    ficaTotal: round(ficaTotal),
    totalTax: round(totalTax),
    takeHome: round(takeHome),
    effectiveRate: grossIncome > 0 ? totalTax / grossIncome : 0,
    marginalRateFederal: fed.marginal,
    marginalRateState: st.marginal,
  };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
