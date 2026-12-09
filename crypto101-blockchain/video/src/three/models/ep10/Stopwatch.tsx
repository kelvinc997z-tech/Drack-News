// Stopwatch: a chrome stopwatch with a white dial, twelve ticks and a crown button. progress turns the hand (1 = one lap);
// glow lights the bezel ring green.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function Stopwatch({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMemo(() => chrome('#cfd4d9', .2), []), mD = useMemo(() => gloss('#f6f7f8', .3), []), mK = useMemo(() => darkGloss('#1d2024', .3), []);
  const mG = useMemo(() => glowMat(GREEN, 1.1), []), mH = useMemo(() => gloss('#d1452f', .3), []);
  return <group scale={size}>
    <mesh material={mC} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.1, 1.1, .3, 64]} /></mesh>
    <mesh material={mD} position={[0, 0, .151]}><circleGeometry args={[.95, 64]} /></mesh>
    <mesh material={glow > 0 ? mG : mK} position={[0, 0, .155]}><ringGeometry args={[.95, 1.02, 64]} /></mesh>
    {Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return <mesh key={i} material={mK} position={[Math.sin(a) * .8, Math.cos(a) * .8, .16]} rotation={[0, 0, -a]}><boxGeometry args={[.05, i % 3 ? .1 : .2, .01]} /></mesh>; })}
    <group position={[0, 0, .17]} rotation={[0, 0, -progress * Math.PI * 2]}><mesh material={mH} position={[0, .35, 0]}><boxGeometry args={[.05, .75, .02]} /></mesh></group>
    <mesh material={mK} position={[0, 0, .18]}><cylinderGeometry args={[.07, .07, .03, 24]} /></mesh>
    <mesh material={mC} position={[0, 1.22, 0]}><cylinderGeometry args={[.12, .12, .2, 24]} /></mesh>
    <mesh material={mC} position={[0, 1.38, 0]}><boxGeometry args={[.36, .1, .18]} /></mesh>
  </group>;
}
