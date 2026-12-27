// Easing helpers and the episode's word timings (episode/build/timeline.json, written by tools/timeline.py).
import TL from '../../episode/build/timeline.json';

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
export const eio = (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const back = (x: number, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);

export type Word = { w: string; t0: number; t1: number };
export type Line = { id: string; A: number; B: number; vo: number; dur: number; words: Word[] };
export const LINES = (TL as any).scenes as Line[];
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
// times of several words of one line, in order
export const ws = (id: string, list: string[]) => list.map(w => W(id, w));
