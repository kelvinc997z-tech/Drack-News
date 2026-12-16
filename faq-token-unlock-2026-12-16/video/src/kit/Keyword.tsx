// The top keyword: one spoken word at a time, blank in the pauses between lines (the reference keeps the last word up only
// briefly). A word that finished before the current shot's cut does not carry over into the new shot.
import React from 'react';
import { F, INK, PAPER, KEYWORD } from './tokens';
import { LINES, Word } from './timing';

const ALL: Word[] = LINES.flatMap(s => s.words);
export function Keyword({ T, dark, cutAt }: { T: number; dark: boolean; cutAt: number }) {
  let cur: Word | null = null, next = Infinity;
  for (let i = 0; i < ALL.length; i++) if (ALL[i].t0 <= T) { cur = ALL[i]; next = ALL[i + 1]?.t0 ?? Infinity; }
  if (!cur || T > Math.min(next, cur.t1 + KEYWORD.holdAfter) || cur.t1 <= cutAt) return null;
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <text x={540} y={KEYWORD.y} textAnchor="middle" fill={dark ? PAPER : INK} style={F.sans(KEYWORD.size, KEYWORD.weight)}>{cur.w}</text>
  </svg>;
}
