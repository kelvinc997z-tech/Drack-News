import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
if (typeof document !== 'undefined') {
  const h = delayRender('font');
  Promise.all([['Anton', 'anton.woff2'], ['Mono', 'mono.woff2']].map(([n, f]) => new FontFace(n, `url(${staticFile(f)})`).load().then(x => (document as any).fonts.add(x)))).then(() => continueRender(h));
}
export const CX = 518, CY = 985;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ez = (v: number) => { v = cl(v); return 1 - Math.pow(1 - v, 3); };
export const io = (v: number) => { v = cl(v); return v * v * (3 - 2 * v); };
export const back = (v: number) => { v = cl(v); const c = 1.4; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export type Th = {dark: boolean; ink: string; green: string; mut: string; line: string};
export const DARK: Th = {dark: true, ink: '#F8F6EF', green: '#86FBB0', mut: '#B9C7C0', line: '#2C3A37'};
export const LIGHT: Th = {dark: false, ink: '#101413', green: '#0A7350', mut: '#3A4441', line: '#A9AEA8'};
type V3 = [number, number, number];
export class Cam {
  C: number; S: number;
  constructor(public a: number, public ox = CX, public oy = CY, public k = 1) { this.C = Math.cos(a); this.S = Math.sin(a); }
  p([x, y, z]: V3): [number, number] { return [this.ox + this.k * (this.C * x - this.S * z), this.oy + this.k * (.46 * (this.S * x + this.C * z) - .89 * y)]; }
  d([x, , z]: V3) { return this.S * x + this.C * z; }
  m(o: V3, u: V3, v: V3) { const a = this.p(o), b = this.p([o[0] + u[0], o[1] + u[1], o[2] + u[2]]), c = this.p([o[0] + v[0], o[1] + v[1], o[2] + v[2]]); return `matrix(${b[0] - a[0]},${b[1] - a[1]},${c[0] - a[0]},${c[1] - a[1]},${a[0]},${a[1]})`; }
}
export type Pal = [string, string, string, string]; // atas, kanan, kiri, tepi
export const P: Record<string, Pal> = {
  slate: ['#26403A', '#0E1B19', '#172824', '#3F6A5D'], green: ['#58E08E', '#0C6B45', '#14935F', '#A9FFCC'], paper: ['#FFFFFF', '#C9CFC9', '#E6E9E4', '#B4BBB4'],
  ink: ['#2B3431', '#0B0F0E', '#161C1A', '#55625D'], navy: ['#24426E', '#0B1A30', '#142C4E', '#5C86BE'], grey: ['#C6CCC7', '#8B938E', '#A7AFAA', '#DDE2DE'], dim: ['#33403C', '#161E1C', '#222C29', '#4B5B55'], amber: ['#FFCF66', '#A8660F', '#DB9220', '#FFE5A6'],
  red: ['#FF8E7D', '#8A2219', '#C93F31', '#FFC9C0'], ice: ['#E4F7FF', '#8CC6E2', '#B9E3F5', '#FFFFFF'], hide: ['#8A5A36', '#3E2413', '#643D22', '#B98658'], card: ['#E3C08F', '#97703F', '#C79C63', '#F3DDB9'],
};
export const Box: React.FC<{c: Cam; x?: number; y?: number; z?: number; w: number; h: number; d: number; pal: Pal; o?: number; front?: React.ReactNode; top?: React.ReactNode; sw?: number}> = ({c, x = 0, y = 0, z = 0, w, h, d, pal, o = 1, front, top, sw = 1.6}) => {
  if (h <= .2 || o <= 0) return null;
  const q = (i: number, Y: number, j: number) => c.p([x + i * w / 2, Y, z + j * d / 2]).map(n => n.toFixed(1)).join(','); const U = y + h;
  return <g opacity={o} strokeLinejoin="round">
    <polygon points={[q(-1, U, -1), q(1, U, -1), q(1, U, 1), q(-1, U, 1)].join(' ')} fill={pal[0]} stroke={pal[3]} strokeWidth={sw} />
    <polygon points={[q(1, y, -1), q(1, y, 1), q(1, U, 1), q(1, U, -1)].join(' ')} fill={pal[1]} stroke={pal[3]} strokeWidth={sw} />
    <polygon points={[q(1, y, 1), q(-1, y, 1), q(-1, U, 1), q(1, U, 1)].join(' ')} fill={pal[2]} stroke={pal[3]} strokeWidth={sw} />
    {front && <g transform={c.m([x, y + h / 2, z + d / 2], [1, 0, 0], [0, -1, 0])}>{front}</g>}
    {top && <g transform={c.m([x, U, z], [1, 0, 0], [0, 0, 1])}>{top}</g>}
  </g>;
};
// koin tegak yang berputar pada sumbu vertikal
export const Coin: React.FC<{x: number; y: number; r: number; spin?: number; o?: number; src?: string; edge?: string}> = ({x, y, r, spin = 0, o = 1, src = 'usdt.svg', edge = '#046A66'}) => {
  const s = Math.cos(spin), w = Math.max(.06, Math.abs(s)), dx = Math.sin(spin) * r * .16;
  return <g opacity={o}>{[1, .75, .5, .25].map(k => <ellipse key={k} cx={x - dx * k} cy={y} rx={r * w} ry={r} fill={edge} />)}
    <g transform={`translate(${x},${y}) scale(${w},1)`}><image href={staticFile(src)} x={-r} y={-r} width={2 * r} height={2 * r} /></g></g>;
};
// koin rebah di ruang isometrik: USDT resmi atau token polos (jenis kripto tidak disebut polisi)
export const Flat: React.FC<{c: Cam; x: number; y: number; z: number; r: number; h?: number; o?: number; plain?: boolean}> = ({c, x, y, z, r, h = 20, o = 1, plain}) => {
  if (o <= 0) return null; const [ax, ay] = c.p([x, y, z]), [, by] = c.p([x, y + h, z]); const rx = r * c.k, ry = r * .46 * c.k;
  return <g opacity={o}><path d={`M${ax - rx},${by} L${ax - rx},${ay} A${rx},${ry} 0 0 0 ${ax + rx},${ay} L${ax + rx},${by} Z`} fill={`url(#${plain ? 'gold' : 'teal'})`} /><ellipse cx={ax} cy={by} rx={rx} ry={ry} fill={plain ? '#F2BE4A' : '#009393'} stroke={plain ? '#FFE9B0' : '#7BE3D8'} strokeWidth={1.6} />
    {plain ? <ellipse cx={ax} cy={by} rx={rx * .68} ry={ry * .68} fill="none" stroke="#A8660F" strokeWidth={4} /> : <g transform={`translate(${ax},${by}) scale(1,.46)`}><image href={staticFile('usdt.svg')} x={-rx * .97} y={-rx * .97} width={rx * 1.94} height={rx * 1.94} /></g>}</g>;
};
// kotak terbuka: dinding belakang, isi, lalu dinding depan
export const Open: React.FC<{c: Cam; x?: number; y?: number; z?: number; w: number; h: number; d: number; pal: Pal; th?: number; front?: React.ReactNode; children?: React.ReactNode}> = ({c, x = 0, y = 0, z = 0, w, h, d, pal, th = 16, front, children}) => <>
  <Box c={c} x={x} y={y - 12} z={z} w={w} h={12} d={d} pal={pal} /><Box c={c} x={x} y={y} z={z - d / 2 + th / 2} w={w} h={h} d={th} pal={pal} /><Box c={c} x={x - w / 2 + th / 2} y={y} z={z} w={th} h={h} d={d} pal={pal} />
  {children}<Box c={c} x={x + w / 2 - th / 2} y={y} z={z} w={th} h={h} d={d} pal={pal} /><Box c={c} x={x} y={y} z={z + d / 2 - th / 2} w={w} h={h} d={th} pal={pal} front={front} /></>;
export const Mark: React.FC<{src: string; s: number; r?: number}> = ({src, s}) => <image href={staticFile(src)} x={-s / 2} y={-s / 2} width={s} height={s} preserveAspectRatio="xMidYMid meet" />;
const cv = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
export const fit = (s: string, max: number, w = 834) => { if (!cv) return max; cv.font = `${max}px Anton`; const m = cv.measureText(s).width; return m > w ? Math.floor(max * w / m) : max; };
// judul bergerak: "Kata *hijau*"; tiap kata naik dari bawah
export const Head: React.FC<{t: number; at: number; s: string; th: Th; y?: number; max?: number; still?: boolean}> = ({t, at, s, th, y = 545, max = 168, still}) => {
  let hi = false; const ws = s.split(' ').map(w => { if (w.startsWith('*')) hi = true; const g = hi; if (w.replace(/[?!.]$/, '').endsWith('*')) hi = false; return {g, w: w.replace(/\*/g, '')}; }); const plain = ws.map(w => w.w).join(' '), f = fit(plain, max);
  if (cv) cv.font = `${f}px Anton`; const L = (z: string) => cv ? cv.measureText(z).width : 0; const x0 = CX - L(plain) / 2;
  return <g fontFamily="Anton" fontSize={f}>{ws.map((w, i) => { const k = still ? 1 : ez((t - at - i * .09) / .26); const pre = ws.slice(0, i).map(q => q.w + ' ').join('');
    return <text key={i} x={x0 + L(pre)} y={y + (1 - k) * 58} opacity={k} fill={w.g ? th.green : th.ink}>{w.w}</text>; })}</g>;
};
export const Kick: React.FC<{t: number; at: number; s: string; th: Th; y?: number}> = ({t, at, s, th, y = 392}) => { const k = ez((t - at) / .3); return <text x={CX} y={y + (1 - k) * 20} opacity={k} textAnchor="middle" fontFamily="Anton" fontSize={54} fill={th.green}>{s}</text>; };
export const Lab: React.FC<{s: string; th: Th}> = ({s, th}) => <text x={CX} y={1524} textAnchor="middle" fontFamily="Mono" fontSize={33} letterSpacing={.5} fill={th.ink} xmlSpace="preserve">{s}</text>;
export const Tag: React.FC<{x: number; y: number; s: string; fill?: string; o?: number; size?: number}> = ({x, y, s, fill = '#F8F6EF', o = 1, size = 44}) => <text x={x} y={y} opacity={o} textAnchor="middle" fontFamily="Anton" fontSize={size} fill={fill}>{s}</text>;
export const Shell: React.FC<{t: number; th: Th; children: React.ReactNode; bar?: boolean; hy?: number}> = ({t, th, children, bar = true, hy = 0}) => <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, background: th.dark ? '#07090B' : '#E2E3DE'}}>
  <defs><radialGradient id="g" cx="48%" cy="51%" r="46%" gradientTransform="translate(0 .11) scale(1 .78)"><stop offset="0" stopColor={th.dark ? '#17302A' : '#FFFFFF'} /><stop offset="1" stopColor={th.dark ? '#07090B' : '#E2E3DE'} /></radialGradient>
    <linearGradient id="teal"><stop offset="0" stopColor="#25B9AF" /><stop offset=".45" stopColor="#047A76" /><stop offset="1" stopColor="#034A49" /></linearGradient><linearGradient id="gold"><stop offset="0" stopColor="#E9AE3A" /><stop offset=".45" stopColor="#B87614" /><stop offset="1" stopColor="#6E430A" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#g)" />{children}
  <image href={staticFile(th.dark ? 'logo-dark-bening.svg' : 'drack-news-horizontal-light.svg')} x={88} y={196 + hy} height={106} width={364} preserveAspectRatio="xMinYMid meet" />
  <text x={934} y={262 + hy} textAnchor="end" fontFamily="Mono" fontSize={29} fill={th.ink}>26 DEC 2026</text>
  {bar && <><line x1={101} x2={935} y1={1636} y2={1636} stroke={th.line} strokeWidth={2} /><line x1={101} x2={101 + 834 * t / 60} y1={1636} y2={1636} stroke={th.green} strokeWidth={6} /></>}
</svg>;
