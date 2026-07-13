'use client';

import { useCallback } from 'react';
import type { FilingStatus, TaxInput } from '../lib/tax/types';

/**
 * Encodes/decodes calculator inputs to URL query params so a result
 * is shareable. Kept framework-light: reads/writes window.location.
 */
export interface CalcState {
  grossIncome: number;
  stateCode: string;
  filingStatus: FilingStatus;
  preTaxDeductions: number;
}

const VALID_STATUS: FilingStatus[] = [
  'single',
  'marriedJoint',
  'marriedSeparate',
  'headOfHousehold',
];

export function decodeStateFromUrl(fallback: CalcState): CalcState {
  if (typeof window === 'undefined') return fallback;
  const p = new URLSearchParams(window.location.search);
  const income = parseInt(p.get('income') ?? '', 10);
  const state = p.get('state');
  const status = p.get('status') as FilingStatus | null;
  const pretax = parseInt(p.get('pretax') ?? '', 10);

  return {
    grossIncome: Number.isFinite(income) ? income : fallback.grossIncome,
    stateCode: state && state.length === 2 ? state.toUpperCase() : fallback.stateCode,
    filingStatus: status && VALID_STATUS.includes(status) ? status : fallback.filingStatus,
    preTaxDeductions: Number.isFinite(pretax) ? pretax : fallback.preTaxDeductions,
  };
}

export function useShareableUrl() {
  return useCallback((s: CalcState) => {
    const p = new URLSearchParams({
      income: String(s.grossIncome),
      state: s.stateCode,
      status: s.filingStatus,
      pretax: String(s.preTaxDeductions),
    });
    const url = `${window.location.pathname}?${p.toString()}`;
    window.history.replaceState(null, '', url);
    return `${window.location.origin}${url}`;
  }, []);
}

export function toTaxInput(s: CalcState): TaxInput {
  return {
    grossIncome: s.grossIncome,
    stateCode: s.stateCode,
    filingStatus: s.filingStatus,
    preTaxDeductions: s.preTaxDeductions,
  };
}
