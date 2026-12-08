// QuantumChip: a flat dark chip with chrome pins on all four sides and a glowing core square (a quantum processor, drawn as a part).
// spin (radians) turns three thin rings above the core; glow > 0 lights the core green; progress 0..1 raises the rings up from the chip.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function QuantumChip({ size = 1, material, glow = 0, progress = 1, spin = 0 }: ModelProps & { spin?: number }) {
  const mB = useMat(material, () => darkGloss('#1d2024', .3)); const mC = useMemo(() => chrome('#dfe3e7', .14), []); const mA = useMemo(() => glowMat(GREEN, 1.3), []); const mG = useMemo(() => gloss('#8a9097', .35), []);
  const p = clamp01(progress);
  return <group scale={size}>
    <mesh material={mB} position={[0, .1, 0]}><boxGeometry args={[1.6, .2, 1.6]} /></mesh>
    <mesh material={glow > 0 ? mA : mG} position={[0, .21, 0]}><boxGeometry args={[.7, .03, .7]} /></mesh>
    {Array.from({ length: 8 }, (_, i) => [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dx, dz], k) => <mesh key={i + ':' + k} material={mC} position={[dx ? dx * .88 : -.7 + i * .2, .1, dz ? dz * .88 : -.7 + i * .2]}><boxGeometry args={[dx ? .16 : .06, .05, dz ? .16 : .06]} /></mesh>))}
    {[0, 1, 2].map(i => <group key={i} position={[0, .4 + p * (.25 + i * .22), 0]} rotation={[Math.PI / 2 + .25 * (i - 1), 0, spin * (1 + i * .5)]}><mesh material={mC}><torusGeometry args={[.42 + i * .12, .018, 8, 56]} /></mesh>
      <mesh material={mA} position={[.42 + i * .12, 0, 0]}><sphereGeometry args={[.045, 12, 8]} /></mesh></group>)}
  </group>;
}
