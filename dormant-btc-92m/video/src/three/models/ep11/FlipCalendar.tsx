// FlipCalendar: a desk calendar on a dark stand with two rings; pages flip over the top until the target page shows.
// progress flips the pages (pages fly up and back); label is the month on the final page, year below it; glow lights the stand edge.
import React, { useMemo } from 'react';
import { gloss, darkGloss, chrome, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { clamp01 } from '../types';
import { textGeo } from './text';

export function FlipCalendar({ size = 1, glow = 0, progress = 1, label = 'MAY', year = '2011' }: ModelProps & { label?: string; year?: string }) {
  const mW = useMemo(() => gloss('#f6f6f4', .35), []), mK = useMemo(() => darkGloss('#1f2328', .35), []), mR = useMemo(() => gloss('#d1452f', .3), []);
  const mC = useMemo(() => chrome('#d9dde1', .18), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  const N = 5;
  return <group scale={size}>
    <mesh material={mK} position={[0, .1, .2]}><boxGeometry args={[2.2, .2, 1.3]} /></mesh>
    <mesh material={glow > 0 ? mG : mC} position={[0, .21, .86]}><boxGeometry args={[2.2, .03, .02]} /></mesh>
    <group position={[0, .2, 0]} rotation={[-.18, 0, 0]}>
      <mesh material={mW} position={[0, 1, 0]}><boxGeometry args={[1.9, 2, .06]} /></mesh>
      <mesh material={mR} position={[0, 1.75, .035]}><boxGeometry args={[1.9, .5, .01]} /></mesh>
      <mesh geometry={textGeo(label, .3, .03)} material={mW} position={[0, 1.74, .05]} />
      <mesh geometry={textGeo(year, .5, .06)} material={mK} position={[0, .9, .06]} />
      {Array.from({ length: N }, (_, i) => {
        const k = clamp01(progress * (N + 1) - i), a = k * Math.PI * .95;
        return k < 1 && <group key={i} position={[0, 2, .05 + (N - i) * .012]} rotation={[-a, 0, 0]}>
          <mesh material={mW} position={[0, -1, 0]}><boxGeometry args={[1.9, 2, .01]} /></mesh>
          <mesh material={mR} position={[0, -.25, .006]}><boxGeometry args={[1.9, .5, .005]} /></mesh>
        </group>;
      })}
      {[-.5, .5].map(x => <mesh key={x} material={mC} position={[x, 2, .05]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.1, .025, 10, 24]} /></mesh>)}
    </group>
  </group>;
}
