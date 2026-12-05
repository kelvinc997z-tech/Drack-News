// Sound beats inside a shot, read from the same event list mix.py used (src/package/drack.js EVENTS = ../film/events.json),
// so the real-data animations land exactly on the existing break hit, flaps, clock and chips.
import { EVENTS, SHOTS } from '../package/drack.js';
export function beat(shot: string, type: string, n = 0): number {
  const S = (SHOTS as any[]).find(s => s.id === shot);
  const ev = (EVENTS as any[]).filter(e => e.type === type && e.t >= S.A && e.t < S.B);
  if (!ev[n]) throw new Error(`no ${type} #${n} in shot ${shot}`);
  return ev[n].t - S.A;
}
