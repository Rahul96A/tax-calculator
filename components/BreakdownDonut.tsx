'use client';

import { useMemo } from 'react';
import type { TaxBreakdown } from '../lib/tax/types';
import { usd } from '../lib/format';

interface Segment {
  label: string;
  value: number;
  color: string;
}

export function BreakdownDonut({ b }: { b: TaxBreakdown }) {
  const segments: Segment[] = useMemo(
    () => [
      { label: 'Take-home', value: Math.max(b.takeHome, 0), color: 'var(--ink)' },
      { label: 'Federal', value: b.federalTax, color: 'var(--fed)' },
      { label: 'State', value: b.stateTax, color: 'var(--state)' },
      { label: 'FICA', value: b.ficaTotal, color: 'var(--fica)' },
    ],
    [b]
  );

  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 180 180" className="donut" role="img" aria-label="Income breakdown">
        <g transform="rotate(-90 90 90)">
          {segments.map((s) => {
            const frac = s.value / total;
            const dash = frac * C;
            const el = (
              <circle
                key={s.label}
                cx="90"
                cy="90"
                r={R}
                fill="none"
                stroke={s.color}
                strokeWidth="26"
                strokeDasharray={`${dash} ${C - dash}`}
                strokeDashoffset={-offset}
                className="seg"
              />
            );
            offset += dash;
            return el;
          })}
        </g>
        <text x="90" y="84" textAnchor="middle" className="donut-pct">
          {(((total - Math.max(b.takeHome, 0)) / total) * 100).toFixed(0)}%
        </text>
        <text x="90" y="102" textAnchor="middle" className="donut-sub">
          to taxes
        </text>
      </svg>
      <ul className="legend">
        {segments.map((s) => (
          <li key={s.label}>
            <span className="swatch" style={{ background: s.color }} />
            <span className="legend-label">{s.label}</span>
            <span className="legend-val">{usd(s.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
