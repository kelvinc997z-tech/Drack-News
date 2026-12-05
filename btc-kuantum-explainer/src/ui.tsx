// 2D kit: type, pills, phrases, flip counters, progress ring, DRACK mark. One accent: DRACK cyan.
import React from 'react';
import TL from './timeline.json';

export const CYAN = '#3EC7F0';
export const INK = '#121315', LIGHT_TXT = '#1d1f22', DARK_TXT = '#e9ebee', GREY = '#8a8f96';
export const F = {
  sans: (s: number, w = 700) => ({ fontFamily: 'Sans', fontWeight: w, fontSize: s }),
  num: (s: number) => ({ fontFamily: 'Barlow', fontWeight: 800, fontSize: s }),
  mono: (s: number) => ({ fontFamily: 'Plex', fontWeight: 500, fontSize: s }),
  serif: (s: number) => ({ fontFamily: 'PlayfairItalic', fontStyle: 'italic' as const, fontWeight: 400, fontSize: s }),
};
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
export const eio = (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const back = (x: number, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);

// —— timeline: scene bounds and word times (film seconds) from the voice ——
export type Word = { w: string; t0: number; t1: number };
export type Scene = { id: string; A: number; B: number; vo: number; dur: number; words: Word[] };
export const SCENES = (TL as any).scenes as Scene[];
export const TOTAL = (TL as any).total as number;
export const scene = (id: string) => SCENES.find(s => s.id === id)!;
// local time (from scene start) of the n-th word that starts with `w` in scene `id`
export function wt(id: string, w: string, n = 0): number {
  const S = scene(id); const hits = S.words.filter(x => x.w.startsWith(w));
  if (!hits[n]) throw new Error(`word "${w}" #${n} not in ${id}`);
  return hits[n].t0 - S.A;
}

type TxtP = { x?: number; y: number; f: React.CSSProperties; fill: string; anchor?: 'start' | 'middle' | 'end'; ls?: number; o?: number; children: React.ReactNode };
export const Txt = ({ x = 540, y, f, fill, anchor = 'middle', ls = 0, o = 1, children }: TxtP) =>
  <text x={x} y={y} textAnchor={anchor} fill={fill} opacity={o} style={{ ...f, letterSpacing: ls }}>{children}</text>;

// a phrase that rises 24 px and fades in from time a
export const Rise = ({ t, a, y, children, x = 540, dur = .35 }: { t: number; a: number; y: number; x?: number; dur?: number; children: React.ReactNode }) => {
  const k = eo(seg(t, a, a + dur)); if (k <= 0) return null;
  return <g opacity={k} transform={`translate(0,${(1 - k) * 24})`}>{children}</g>;
};

// pill label (outlined or filled cyan), pops in
export function Pill({ x = 540, y, label, k, filled = false, dark = false, size = 26 }: { x?: number; y: number; label: string; k: number; filled?: boolean; dark?: boolean; size?: number }) {
  if (k <= 0) return null;
  const w = label.length * size * .64 + 56, h = size * 2.1, s = back(clamp(k), 2);
  const fg = filled ? INK : CYAN;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp(k * 2)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={filled ? CYAN : dark ? 'rgba(62,199,240,.08)' : 'rgba(255,255,255,.75)'} stroke={CYAN} strokeWidth={2.5} />
    <text x={0} y={size * .36} textAnchor="middle" fill={fg} style={{ ...F.sans(size, 700), letterSpacing: 2 }}>{label}</text>
  </g>;
}

// split-flap counter (centred); each tile flips from its old to its new character at t0 + i·stagger
export function Flip({ cx = 540, y, from, to, t0, t, tw = 104, th = 150, gap = 10, dark = true, col }: { cx?: number; y: number; from: string; to: string; t0: number; t: number; tw?: number; th?: number; gap?: number; dark?: boolean; col?: string }) {
  const n = Math.max(from.length, to.length), W = n * tw + (n - 1) * gap, x0 = cx - W / 2;
  const bgTop = dark ? '#2a2d31' : '#f6f7f8', bgBot = dark ? '#222428' : '#eceef0', fg = col ?? (dark ? '#f2f3f5' : '#1b1d20');
  return <g>{Array.from({ length: n }, (_, i) => {
    const a = from[i] ?? ' ', b = to[i] ?? ' ', p = a === b ? 1 : seg(t, t0 + i * .06, t0 + i * .06 + .28), x = x0 + i * (tw + gap);
    const narrow = b === '.' || b === ',';
    const face = (ch: string, top: boolean, sc: number) => <g transform={`translate(0,${y + th / 2}) scale(1,${sc}) translate(0,${-(y + th / 2)})`}>
      <clipPath id={`c${i}${top ? 't' : 'b'}${y}`}><rect x={x} y={top ? y : y + th / 2} width={tw} height={th / 2} /></clipPath>
      <g clipPath={`url(#c${i}${top ? 't' : 'b'}${y})`}>
        <rect x={x} y={y} width={tw} height={th} rx={10} fill={top ? bgTop : bgBot} />
        <text x={x + tw / 2} y={y + th * .76} textAnchor="middle" fill={fg} style={F.num(th * .78)}>{ch}</text>
      </g></g>;
    const parts = p >= 1 ? [face(b, true, 1), face(b, false, 1)] : p <= 0 ? [face(a, true, 1), face(a, false, 1)]
      : [face(b, true, 1), face(a, false, 1), p < .5 ? face(a, true, 1 - p * 2) : face(b, false, (p - .5) * 2)];
    return <g key={i} opacity={narrow ? 1 : 1}>
      <rect x={x + 4} y={y + 8} width={tw} height={th} rx={10} fill="rgba(0,0,0,.18)" />
      {parts}<rect x={x} y={y + th / 2 - 1.5} width={tw} height={3} fill={dark ? 'rgba(0,0,0,.55)' : 'rgba(0,0,0,.12)'} />
    </g>;
  })}</g>;
}

// progress ring (cyan arc over a faint track) with an optional % label
export function Ring({ cx = 540, cy, r, p, dark = false, w = 10 }: { cx?: number; cy: number; r: number; p: number; dark?: boolean; w?: number }) {
  const c = 2 * Math.PI * r;
  return <g transform={`rotate(-90 ${cx} ${cy})`}>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.10)'} strokeWidth={w} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={CYAN} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${c * clamp(p)} ${c}`} />
  </g>;
}

// DRACK mark: small cyan parallelogram plate with ink lettering
export function DrackMark({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  const w = 150 * s, h = 46 * s, k = h * .3;
  return <g opacity={o} transform={`translate(${x},${y})`}>
    <path d={`M${k},0 L${w + k},0 L${w - k},${h} L${-k},${h} Z`} fill={CYAN} />
    <path d={`M${k + 6 * s},0 L${k + 14 * s},0 L${-k + 14 * s},${h} L${-k + 6 * s},${h} Z`} fill={INK} />
    <text x={w / 2 + 8 * s} y={h * .76} textAnchor="middle" fill={INK} style={{ ...F.num(h * .78), letterSpacing: 1 * s }}>DRACK</text>
  </g>;
}
