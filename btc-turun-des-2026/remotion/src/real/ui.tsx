// SVG building blocks for the real-data shots, matching the package look of src/package/drack.js
// (same palette, type, flap tiles, cards and "push" text reveals).
import React, { useId } from 'react';
import { C } from '../package/drack.js';
import { seg, eo, back } from './btc';

export { C };
export const FONT = {
  s9: (s: number) => ({ fontFamily: 'Sans', fontWeight: 900, fontSize: s }),
  s7: (s: number) => ({ fontFamily: 'Sans', fontWeight: 700, fontSize: s }),
  b8: (s: number) => ({ fontFamily: 'Barlow', fontWeight: 800, fontSize: s }),
  mono: (s: number) => ({ fontFamily: 'Plex', fontWeight: 500, fontSize: s }),
};
const uid = () => 'u' + useId().replace(/[^a-zA-Z0-9]/g, '');

type TxtProps = { x: number; y: number; f: React.CSSProperties; fill: string; anchor?: 'start' | 'middle' | 'end'; ls?: number; opacity?: number; children: React.ReactNode };
export const Txt = ({ x, y, f, fill, anchor = 'start', ls = 0, opacity = 1, children }: TxtProps) =>
  <text x={x} y={y} textAnchor={anchor} fill={fill} opacity={opacity} style={{ ...f, letterSpacing: ls }}>{children}</text>;

// eyebrow: mono caps, gold, fades in (source + date, native move 8)
export const Eyebrow = ({ s, t, a, y = 350 }: { s: string; t: number; a: number; y?: number }) =>
  <Txt x={60} y={y} f={FONT.mono(22)} fill={C.gold} ls={3} opacity={eo(seg(t, a, a + .2))}>{s}</Txt>;

// mask push: text rises from below a clip line
export function Push({ x, y, h, k, f, fill, anchor = 'start', ls = 0, children }: { x: number; y: number; h: number; k: number; f: React.CSSProperties; fill: string; anchor?: 'start' | 'middle' | 'end'; ls?: number; children: React.ReactNode }) {
  const id = uid();
  if (k <= 0) return null;
  return <g>
    <defs><clipPath id={id}><rect x={0} y={y - h} width={1080} height={h + 14} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><Txt x={x} y={y + (1 - eo(k)) * (h + 14)} f={f} fill={fill} anchor={anchor} ls={ls}>{children}</Txt></g>
  </g>;
}

// package card: drop shadow, ink body, accent top edge
export const Card = ({ x, y, w, h, fill = C.ink2, opacity = 1 }: { x: number; y: number; w: number; h: number; fill?: string; opacity?: number }) =>
  <g opacity={opacity}>
    <rect x={x + 10} y={y + 12} width={w} height={h} fill="rgba(0,0,0,.35)" />
    <rect x={x} y={y} width={w} height={h} fill={fill} />
    <rect x={x} y={y} width={w} height={6} fill={C.acc} />
  </g>;

// chip with accent outline that pops in (back easing)
export function Chip({ x, y, label, k, size = 26, fill = C.ink3, color = C.acc }: { x: number; y: number; label: string; k: number; size?: number; fill?: string; color?: string }) {
  if (k <= 0) return null;
  const s = back(k, 2.2), w = label.length * size * .62 + 40, h = size * 1.9;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={w} height={h} fill={fill} stroke={color} strokeWidth={2} />
    <Txt x={20} y={h * .68} f={FONT.s9(size)} fill={color} ls={1}>{label}</Txt>
  </g>;
}

// split-flap tile (same logic as flipTile in the package code)
function FlapTile({ x, y, w, h, from, to, t0, t, size, col }: { x: number; y: number; w: number; h: number; from: string | null; to: string; t0: number; t: number; size: number; col: string }) {
  const id = uid();
  const p = from === null ? (t >= t0 ? 1 : -1) : seg(t, t0, t0 + .26);
  const half = (s: string, top: boolean, sc = 1, key = '') => (
    <g key={key + (top ? 't' : 'b')} clipPath={`url(#${id}${top ? 't' : 'b'})`}>
      <g transform={`translate(0,${y + h / 2}) scale(1,${sc}) translate(0,${-(y + h / 2)})`}>
        <rect x={x} y={y} width={w} height={h} fill={top ? '#2B3038' : '#262A31'} />
        {s ? <Txt x={x + w / 2} y={y + h * .77} f={FONT.b8(size)} fill={col} anchor="middle">{s}</Txt> : null}
      </g>
    </g>);
  let parts: React.ReactNode[];
  if (p < 0) parts = [half('', true), half('', false)];
  else if (p >= 1) parts = [half(to, true), half(to, false)];
  else if (p <= 0) parts = [half(from!, true), half(from!, false)];
  else parts = [half(to, true, 1, 'a'), half(from!, false, 1, 'a'), p < .5 ? half(from!, true, 1 - p * 2, 'c') : half(to, false, (p - .5) * 2, 'c')];
  return <g>
    <defs>
      <clipPath id={id + 't'}><rect x={x} y={y} width={w} height={h / 2} /></clipPath>
      <clipPath id={id + 'b'}><rect x={x} y={y + h / 2} width={w} height={h / 2} /></clipPath>
    </defs>
    {parts}
    <rect x={x} y={y + h / 2 - 1.5} width={w} height={3} fill="rgba(0,0,0,.6)" />
  </g>;
}
export function Board({ x, y, from, to, t0, t, tw = 96, th = 120, gap = 8, col = C.acc, stagger = .07 }: { x: number; y: number; from: string | null; to: string; t0: number; t: number; tw?: number; th?: number; gap?: number; col?: string; stagger?: number }) {
  const n = Math.max((from || '').length, to.length);
  return <g>{Array.from({ length: n }, (_, i) =>
    <FlapTile key={i} x={x + i * (tw + gap)} y={y} w={tw} h={th} from={from ? from[i] || ' ' : null} to={to[i] || ' '} t0={t0 + i * stagger} t={t} size={th * .82} col={col} />)}</g>;
}
