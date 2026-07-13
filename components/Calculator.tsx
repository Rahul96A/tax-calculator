'use client';

import { useEffect, useMemo, useState } from 'react';
import { calculateTax } from '../lib/tax/calculate';
import { ALL_STATES, STATE_OPTIONS } from '../data/states/all-states';
import { FEDERAL_2025, FICA_2025 } from '../data/federal';
import { FILING_STATUSES, type FilingStatus } from '../lib/tax/types';
import { usd, pct, formatWhileTyping, parseAmount } from '../lib/format';
import {
  decodeStateFromUrl,
  useShareableUrl,
  toTaxInput,
  type CalcState,
} from '../hooks/useShareableUrl';
import { AnimatedAmount } from './AnimatedAmount';
import { BreakdownDonut } from './BreakdownDonut';

const DEFAULTS: CalcState = {
  grossIncome: 85000,
  stateCode: 'CA',
  filingStatus: 'single',
  preTaxDeductions: 0,
};

export function Calculator() {
  const [state, setState] = useState<CalcState>(DEFAULTS);
  const [incomeStr, setIncomeStr] = useState('85,000');
  const [pretaxStr, setPretaxStr] = useState('0');
  const [copied, setCopied] = useState(false);
  const buildUrl = useShareableUrl();

  // Hydrate from URL on mount
  useEffect(() => {
    const s = decodeStateFromUrl(DEFAULTS);
    setState(s);
    setIncomeStr(s.grossIncome.toLocaleString('en-US'));
    setPretaxStr(s.preTaxDeductions.toLocaleString('en-US'));
  }, []);

  // Keep URL in sync (debounced)
  useEffect(() => {
    const t = setTimeout(() => buildUrl(state), 400);
    return () => clearTimeout(t);
  }, [state, buildUrl]);

  const result = useMemo(
    () => calculateTax(toTaxInput(state), ALL_STATES, FEDERAL_2025, FICA_2025),
    [state]
  );

  const monthly = result.takeHome / 12;
  const biweekly = result.takeHome / 26;

  const share = async () => {
    const url = buildUrl(state);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="calc">
      <div className="panel inputs">
        <div className="field">
          <label htmlFor="income">Annual gross income</label>
          <div className="money">
            <span className="prefix">$</span>
            <input
              id="income"
              inputMode="numeric"
              value={incomeStr}
              onChange={(e) => {
                const f = formatWhileTyping(e.target.value);
                setIncomeStr(f);
                setState((s) => ({ ...s, grossIncome: parseAmount(f) }));
              }}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="state">State</label>
          <select
            id="state"
            value={state.stateCode}
            onChange={(e) => setState((s) => ({ ...s, stateCode: e.target.value }))}
          >
            {STATE_OPTIONS.map((o) => (
              <option key={o.code} value={o.code}>
                {o.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="status">Filing status</label>
          <select
            id="status"
            value={state.filingStatus}
            onChange={(e) =>
              setState((s) => ({ ...s, filingStatus: e.target.value as FilingStatus }))
            }
          >
            {FILING_STATUSES.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="pretax">
            Pre-tax deductions <span className="hint">401(k), HSA</span>
          </label>
          <div className="money">
            <span className="prefix">$</span>
            <input
              id="pretax"
              inputMode="numeric"
              value={pretaxStr}
              onChange={(e) => {
                const f = formatWhileTyping(e.target.value);
                setPretaxStr(f);
                setState((s) => ({ ...s, preTaxDeductions: parseAmount(f) }));
              }}
            />
          </div>
        </div>

        <button className="share" onClick={share}>
          {copied ? 'Link copied' : 'Copy shareable link'}
        </button>
      </div>

      <div className="panel results">
        <div className="headline">
          <span className="eyebrow">Estimated take-home pay</span>
          <AnimatedAmount value={result.takeHome} className="takehome" />
          <div className="cadence">
            <span>{usd(monthly)}/mo</span>
            <span className="dot">·</span>
            <span>{usd(biweekly)}/paycheck</span>
          </div>
        </div>

        <BreakdownDonut b={result} />

        <dl className="stats">
          <div>
            <dt>Federal tax</dt>
            <dd>{usd(result.federalTax)}</dd>
            <span className="marg">{pct(result.marginalRateFederal)} marginal</span>
          </div>
          <div>
            <dt>State tax</dt>
            <dd>{usd(result.stateTax)}</dd>
            <span className="marg">
              {result.stateTax === 0 ? 'no state tax' : `${pct(result.marginalRateState)} marginal`}
            </span>
          </div>
          <div>
            <dt>FICA</dt>
            <dd>{usd(result.ficaTotal)}</dd>
            <span className="marg">SS + Medicare</span>
          </div>
          <div className="total">
            <dt>Total tax</dt>
            <dd>{usd(result.totalTax)}</dd>
            <span className="marg">{pct(result.effectiveRate)} effective</span>
          </div>
        </dl>
      </div>
    </div>
  );
}
