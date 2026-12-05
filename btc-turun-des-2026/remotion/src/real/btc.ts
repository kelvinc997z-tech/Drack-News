// Real BTC data: Binance spot BTCUSDT, 15-minute bars, 2026-12-04 15:15 → 2026-12-05 15:00 UTC (96 bars; the last one was
// fetched seconds after it opened). Times are bar OPEN times in UTC. Every number on screen is computed from this file.
import raw from '../../../data/btcusdt_binance_15m_24h.json';

export type Bar = { t: string; i: number; hhmm: string; day: number; o: number; h: number; l: number; c: number; v: number };
export const BARS: Bar[] = (raw as any).rows.map((r: any[], i: number) => ({
  t: r[0], i, hhmm: (r[0] as string).slice(11, 16), day: +(r[0] as string).slice(8, 10),
  o: r[1], h: r[2], l: r[3], c: r[4], v: r[5],
}));
export const SOURCE_NOTE = (raw as any).source as string;

const argmax = (f: (b: Bar) => number) => BARS.reduce((a, b) => (f(b) > f(a) ? b : a));
const argmin = (f: (b: Bar) => number) => BARS.reduce((a, b) => (f(b) < f(a) ? b : a));
export const HIGH = argmax(b => b.h);                       // 51,464.01 @ 12-04 15:45
export const LOW = argmin(b => b.l);                        // 40,832.87 @ 12-05 13:00
export const FIRST = BARS[0], LAST = BARS[BARS.length - 1];
export const CHANGE_PCT = (LAST.c / FIRST.c - 1) * 100;     // close of the first bar → latest close: −15.7%
export const idx = (day: number, hhmm: string) => BARS.findIndex(b => b.day === day && b.hhmm === hhmm);
export const MIDNIGHT = idx(5, '00:00');

// first bar that CLOSES below a level (the real crossing), and where between the two closes the line crosses it
export function firstCloseBelow(level: number) {
  const k = BARS.findIndex((b, i) => i > 0 && BARS[i - 1].c >= level && b.c < level);
  const a = BARS[k - 1].c, b = BARS[k].c;
  return { k, frac: (a - level) / (a - b) };
}

// Indonesian number format: 49794.26 → "49.794"
export function usd(n: number, dec = 0) {
  const s = Math.abs(n).toFixed(dec); const [ip, fp] = s.split('.');
  const g = ip.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (n < 0 ? '−' : '') + '$' + g + (fp ? ',' + fp : '');
}
export function pct(n: number, dec = 1) { return (n < 0 ? '−' : '+') + Math.abs(n).toFixed(dec).replace('.', ',') + '%'; }
const DAY = { 4: 'JUM', 5: 'SAB' } as Record<number, string>;
export const dayName = (b: Bar) => DAY[b.day] ?? String(b.day);

// easing / timing helpers (same curves as the package code)
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
export const eio = (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const back = (x: number, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
