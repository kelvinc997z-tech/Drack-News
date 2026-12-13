// Cut logic. A shot starts on a spoken word: cut(line) = the line's start, cut(line, word, n) = 0.1 s before that word.
// Write SHOTS entries exactly as `{ id: 'S07', at: cut('L04', 'NSA'), dark: true, C: S07 }` (optionally `cut(...) - .1`):
// tools/mix.py and tools/checks.py read the cut times from that text.
import React from 'react';
import { W, line } from './timing';

export type ShotProps = { T: number; t: number; d: number };   // film seconds, seconds since the cut, shot length
export type Shot = { id: string; at: number; dark: boolean; C: React.FC<ShotProps>; mark?: boolean };   // mark: false hides the DRACK mark
export const cut = (id: string, w?: string, n = 0) => (w ? W(id, w, n) - .1 : line(id).A);
export const MIN_CUT_SPACING = 1.26;   // seconds between opposite-studio cuts; closer reads as a flash (reference minimum)
