import React from 'react';
import { F, PILL } from './tokens';

// DRACK mark: a small slanted plate in pill green with white lettering.
export function DrackMark({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  const w = 150 * s, h = 44 * s, k = h * .3;
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <path d={`M${k},0 L${w + k},0 L${w - k},${h} L${-k},${h} Z`} fill={PILL.body} />
    <path d={`M${k},0 L${w + k},0 L${w + k - 2 * s},${h * .22} L${k - 2 * s},${h * .22} Z`} fill={PILL.hi} opacity={.55} />
    <text x={w / 2} y={h * .7} textAnchor="middle" fill="#FFFFFF" style={{ ...F.sans(h * .56, 700), letterSpacing: 2 * s }}>DRACK</text>
  </g>;
}
