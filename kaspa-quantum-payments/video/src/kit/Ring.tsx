import React from 'react';
import { RING } from './tokens';
import { clamp } from './timing';

// Progress ring: a faint track and a ring-green arc from 12 o'clock.
export function Ring({ cx = 540, cy, r, p, dark = false, w = 21 }: { cx?: number; cy: number; r: number; p: number; dark?: boolean; w?: number }) {
  const c = 2 * Math.PI * r;
  return <g transform={`rotate(-90 ${cx} ${cy})`}>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.11)'} strokeWidth={w} />
    {p > 0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={RING} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${c * clamp(p)} ${c}`} />}
  </g>;
}

