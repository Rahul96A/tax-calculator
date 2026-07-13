'use client';

import { useEffect, useRef, useState } from 'react';
import { usd } from '../lib/format';

/** Smoothly animates from the previous value to the next when it changes. */
export function AnimatedAmount({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const from = prev.current;
    const to = value;
    const start = performance.now();
    const dur = 450;

    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (to - from) * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else prev.current = to;
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      prev.current = to;
    };
  }, [value]);

  return <span className={className}>{usd(display)}</span>;
}
