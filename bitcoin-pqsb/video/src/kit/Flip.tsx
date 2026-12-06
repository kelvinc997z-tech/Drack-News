import React from 'react';
import { F, TILE } from './tokens';
import { seg } from './timing';

// Split-flap counter: dark tiles, white digits, a dot between tiles. Tile i flips at t0 + i * 0.07 s.
export function Flip({ cx = 540, y, from, to, t0, T, tw = 132, th = 180, gap = 22 }: { cx?: number; y: number; from: string; to: string; t0: number; T: number; tw?: number; th?: number; gap?: number }) {
  const n = Math.max(from.length, to.length);
  const wOf = (ch: string) => (ch === '.' || ch === ',' ? tw * .42 : tw);
  const chars = Array.from({ length: n }, (_, i) => to[i] ?? ' ');
  const W0 = chars.reduce((s, c) => s + wOf(c), 0) + (n - 1) * gap;
  let x = cx - W0 / 2;
  return <g>{chars.map((_, i) => {
    const a = from[i] ?? ' ', b = to[i] ?? ' ', tw_ = wOf(b), x0 = x; x += tw_ + gap;
    const p = a === b ? 1 : seg(T, t0 + i * .07, t0 + i * .07 + .3);
    const id = `fl${i}_${y}`;
    const face = (ch: string, top: boolean, sc: number) => <g transform={`translate(0,${y + th / 2}) scale(1,${sc}) translate(0,${-(y + th / 2)})`}>
      <clipPath id={`${id}${top ? 't' : 'b'}`}><rect x={x0} y={top ? y : y + th / 2} width={tw_} height={th / 2} /></clipPath>
      <g clipPath={`url(#${id}${top ? 't' : 'b'})`}>
        <rect x={x0} y={y} width={tw_} height={th} rx={12} fill={top ? TILE.top : TILE.bottom} />
        <text x={x0 + tw_ / 2} y={y + th * .7} textAnchor="middle" fill={TILE.digit} style={F.sans(th * .62, 600)}>{ch}</text>
      </g></g>;
    const narrow = tw_ < tw;
    const parts = narrow ? [face(b, true, 1), face(b, false, 1)] : p >= 1 ? [face(b, true, 1), face(b, false, 1)] : p <= 0 ? [face(a, true, 1), face(a, false, 1)]
      : [face(b, true, 1), face(a, false, 1), p < .5 ? face(a, true, 1 - p * 2) : face(b, false, (p - .5) * 2)];
    return <g key={i}>
      {!narrow && <rect x={x0 + 3} y={y + 10} width={tw_} height={th} rx={12} fill="rgba(0,0,0,.35)" />}
      {parts}
      {!narrow && <rect x={x0} y={y + th / 2 - 2} width={tw_} height={4} fill="rgba(0,0,0,.6)" />}
      {i < n - 1 && !narrow && to[i + 1] !== '.' && <circle cx={x0 + tw_ + gap / 2} cy={y + th / 2} r={4} fill={TILE.dot} />}
    </g>;
  })}</g>;
}

