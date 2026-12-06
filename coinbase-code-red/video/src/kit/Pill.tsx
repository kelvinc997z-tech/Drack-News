import React from 'react';
import { F, PILL } from './tokens';
import { clamp, lerp, back } from './timing';

// Glossy green pill (the reference's date pill): vertical gloss on the left, fading into dark grey-green on the right.
export function Pill({ x = 540, y, label, k, size = 34 }: { x?: number; y: number; label: string; k: number; size?: number }) {
  if (k <= 0) return null;
  const id = `pill${Math.round(x)}_${Math.round(y)}`;
  const w = label.length * size * .78 + size * 2.2, h = size * 2.3, s = lerp(.86, 1, back(clamp(k), 1.4));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp(k * 2.5)}>
    <defs>
      <linearGradient id={id + 'v'} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={PILL.hi} /><stop offset=".22" stopColor={PILL.body} /><stop offset=".8" stopColor={PILL.mid} /><stop offset="1" stopColor={PILL.low} />
      </linearGradient>
      <linearGradient id={id + 'h'} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={PILL.side} stopOpacity={0} /><stop offset=".72" stopColor={PILL.side} stopOpacity={0} /><stop offset="1" stopColor={PILL.side} stopOpacity={.9} />
      </linearGradient>
    </defs>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={`url(#${id}v)`} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={`url(#${id}h)`} />
    <text x={0} y={size * .37} textAnchor="middle" fill="#FFFFFF" style={{ ...F.sans(size, 700), letterSpacing: 2 }}>{label}</text>
  </g>;
}

