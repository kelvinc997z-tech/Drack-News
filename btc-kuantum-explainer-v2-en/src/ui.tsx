// 2D kit: type, word-by-word phrases, glossy pills, flip counter, progress ring, DRACK mark. Values come from DESIGN.md.
import React from 'react';
import TL from './timeline.json';

export const GREEN = '#4CD359', MINT = '#7FE9B2', RING = '#4F8A6A';
export const PILL = { hi: '#4ED958', body: '#2F7237', low: '#1C3020', side: '#2D3730' };
export const INK = '#111111', PAPER = '#EEEFEF', SUB_LIGHT = '#54575B', SUB_DARK = '#A3A6AA';
export const BG_LIGHT = 'radial-gradient(ellipse 85% 55% at 50% 42%, #F4F4F1 0%, #EFEFEF 45%, #D0D0CD 100%)';
export const BG_DARK = 'radial-gradient(ellipse 85% 55% at 50% 40%, #242424 0%, #161616 50%, #0C0C0C 100%)';

export const F = {
  sans: (s: number, w = 600) => ({ fontFamily: 'Montserrat', fontWeight: w, fontSize: s }),
  serif: (s: number) => ({ fontFamily: 'PlayfairItalic', fontStyle: 'italic' as const, fontWeight: 400, fontSize: s }),
};
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
export const eio = (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const back = (x: number, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);

export type Word = { w: string; t0: number; t1: number };
export type Line = { id: string; A: number; B: number; vo: number; dur: number; words: Word[] };
export const LINES = (TL as any).lines ?? (TL as any).scenes as Line[];
export const TOTAL = (TL as any).total as number;
export const line = (id: string) => LINES.find((s: Line) => s.id === id)! as Line;
// film time of the n-th word in line `id` equal to `w` (case and punctuation ignored), else the n-th word starting with it;
// throws so a script edit cannot silently desync a beat
const nw = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
export function W(id: string, w: string, n = 0): number {
  const ws = line(id).words, exact = ws.filter(x => nw(x.w) === nw(w));
  const hits = exact.length > n ? exact : ws.filter(x => x.w.toLowerCase().startsWith(w.toLowerCase()));
  if (!hits[n]) throw new Error(`word "${w}" #${n} not in ${id}`);
  return hits[n].t0;
}

export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>{children}</svg>;

type TxtP = { x?: number; y: number; f: React.CSSProperties; fill: string; anchor?: 'start' | 'middle' | 'end'; ls?: number; o?: number; children: React.ReactNode };
export const Txt = ({ x = 540, y, f, fill, anchor = 'middle', ls = 0, o = 1, children }: TxtP) =>
  <text x={x} y={y} textAnchor={anchor} fill={fill} opacity={o} style={{ ...f, letterSpacing: ls }}>{children}</text>;

// A phrase revealed word by word on the voice: each word enters at 35% opacity, 10 px low, and settles in 0.25 s.
// `at` holds each word's film time; the phrase is laid out once, centred, so words never shift while it builds.
// Width of a string in Montserrat, measured with the loaded font (Root.tsx waits for the fonts before the first frame).
let ctx: CanvasRenderingContext2D | null = null;
export function textWidth(s: string, size: number, weight = 600) {
  ctx = ctx ?? document.createElement('canvas').getContext('2d');
  ctx!.font = `${weight} ${size}px Montserrat`; return ctx!.measureText(s).width;
}
export const SAFE_W = 860;   // widest line allowed: the IG safe area is 900 px wide (x 60 to 960), less a margin

export function Say({ T, words, at, y, size = 72, fill, weight = 600, x = 540 }: { T: number; words: string[]; at: number[]; y: number; size?: number; fill: string; weight?: number; x?: number }) {
  const w = textWidth(words.join(' '), size, weight); if (w > SAFE_W) size = Math.floor(size * SAFE_W / w);
  return <text x={x} y={y} textAnchor="middle" fill={fill} style={F.sans(size, weight)}>
    {(() => {
      let prev = 0;
      return words.map((w, i) => {
        const k = eo(seg(T, at[i] - .05, at[i] + .2)), sh = (1 - k) * 10, dy = sh - prev; prev = sh;   // dy is relative, so undo the last shift
        return <tspan key={i} opacity={k <= 0 ? 0 : .35 + .65 * k} dy={dy}>{(i ? ' ' : '') + w}</tspan>;
      });
    })()}
  </text>;
}

// Glossy green pill (the reference's date pill): vertical gloss on the left, fading into dark grey-green on the right.
export function Pill({ x = 540, y, label, k, size = 34 }: { x?: number; y: number; label: string; k: number; size?: number }) {
  if (k <= 0) return null;
  const id = `pill${Math.round(x)}_${Math.round(y)}`;
  const w = label.length * size * .78 + size * 2.2, h = size * 2.3, s = lerp(.86, 1, back(clamp(k), 1.4));
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp(k * 2.5)}>
    <defs>
      <linearGradient id={id + 'v'} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={PILL.hi} /><stop offset=".22" stopColor={PILL.body} /><stop offset=".8" stopColor="#24502B" /><stop offset="1" stopColor={PILL.low} />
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
        <rect x={x0} y={y} width={tw_} height={th} rx={12} fill={top ? '#2A2A2A' : '#202020'} />
        <text x={x0 + tw_ / 2} y={y + th * .7} textAnchor="middle" fill="#F4F4F4" style={F.sans(th * .62, 600)}>{ch}</text>
      </g></g>;
    const narrow = tw_ < tw;
    const parts = narrow ? [face(b, true, 1), face(b, false, 1)] : p >= 1 ? [face(b, true, 1), face(b, false, 1)] : p <= 0 ? [face(a, true, 1), face(a, false, 1)]
      : [face(b, true, 1), face(a, false, 1), p < .5 ? face(a, true, 1 - p * 2) : face(b, false, (p - .5) * 2)];
    return <g key={i}>
      {!narrow && <rect x={x0 + 3} y={y + 10} width={tw_} height={th} rx={12} fill="rgba(0,0,0,.35)" />}
      {parts}
      {!narrow && <rect x={x0} y={y + th / 2 - 2} width={tw_} height={4} fill="rgba(0,0,0,.6)" />}
      {i < n - 1 && !narrow && to[i + 1] !== '.' && <circle cx={x0 + tw_ + gap / 2} cy={y + th / 2} r={4} fill="#9A9A9A" />}
    </g>;
  })}</g>;
}

// Progress ring: a faint track and a ring-green arc from 12 o'clock.
export function Ring({ cx = 540, cy, r, p, dark = false, w = 21 }: { cx?: number; cy: number; r: number; p: number; dark?: boolean; w?: number }) {
  const c = 2 * Math.PI * r;
  return <g transform={`rotate(-90 ${cx} ${cy})`}>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.11)'} strokeWidth={w} />
    {p > 0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke={RING} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${c * clamp(p)} ${c}`} />}
  </g>;
}

// DRACK mark: a small slanted plate in pill green with white lettering.
export function DrackMark({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  const w = 150 * s, h = 44 * s, k = h * .3;
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <path d={`M${k},0 L${w + k},0 L${w - k},${h} L${-k},${h} Z`} fill={PILL.body} />
    <path d={`M${k},0 L${w + k},0 L${w + k - 2 * s},${h * .22} L${k - 2 * s},${h * .22} Z`} fill={PILL.hi} opacity={.55} />
    <text x={w / 2} y={h * .7} textAnchor="middle" fill="#FFFFFF" style={{ ...F.sans(h * .56, 700), letterSpacing: 2 * s }}>DRACK</text>
  </g>;
}
