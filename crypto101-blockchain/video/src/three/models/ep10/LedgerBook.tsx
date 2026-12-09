// LedgerBook: an open record book on a dark cover, ruled lines on both pages. progress writes the lines in (0 = blank pages,
// 1 = all rows written); glow lights a green ribbon bookmark.
import React, { useMemo } from 'react';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function LedgerBook({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMemo(() => darkGloss('#1f3a5c', .3), []), mP = useMemo(() => gloss('#f6f3ea', .5), []);
  const mL = useMemo(() => darkGloss('#3b4b5e', .5), []), mR = useMemo(() => glowMat(GREEN, 1.1), []), mRo = useMemo(() => gloss('#b84a3a', .4), []);
  const rows = 7, done = progress * rows * 2;
  return <group scale={size}>
    {[-1, 1].map(s => <group key={s} rotation={[0, 0, s * .12]}>
      <mesh material={mC} position={[s * 1.02, -.04, 0]}><boxGeometry args={[2.04, .06, 2.7]} /></mesh>
      <mesh material={mP} position={[s * 1, .06, 0]}><boxGeometry args={[1.92, .14, 2.56]} /></mesh>
      {Array.from({ length: rows }, (_, i) => { const k = Math.min(1, Math.max(0, done - (s < 0 ? i : rows + i))); return k > 0 &&
        <mesh key={i} material={mL} position={[s * 1 - .7 + .7 * k, .135, -.95 + i * .3]}><boxGeometry args={[1.4 * k, .01, .06]} /></mesh>; })}
    </group>)}
    <mesh material={glow > 0 ? mR : mRo} position={[.25, .14, 1.35]} rotation={[0, 0, .12]}><boxGeometry args={[.16, .02, .7]} /></mesh>
  </group>;
}
