// PieChart: a thick glossy disc cut into slices; one slice, `share` of the whole, lifts out and turns green.
// progress 0..1 lifts that slice; glow > 0 makes it green. Extra: share (0..1, default one third).
import React, { useMemo } from 'react';
import { gloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function PieChart({ size = 1, material, glow = 1, progress = 1, share = 1 / 3 }: ModelProps & { share?: number }) {
  const mB = useMat(material, () => gloss('#f3f4f6', .26)); const mB2 = useMemo(() => gloss('#e4e6e8', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const a = share * Math.PI * 2, mid = a / 2, lift = Math.min(1, Math.max(0, progress));
  const rest = Math.PI * 2 - a, half = rest / 2;
  return <group scale={size}>
    <mesh material={mB} rotation={[0, a, 0]}><cylinderGeometry args={[1.2, 1.2, .4, 96, 1, false, 0, half - .02]} /></mesh>
    <mesh material={mB2} rotation={[0, a + half, 0]}><cylinderGeometry args={[1.2, 1.2, .4, 96, 1, false, 0, half - .02]} /></mesh>
    <group position={[Math.sin(mid) * .35 * lift, .3 * lift, Math.cos(mid) * .35 * lift]}>
      <mesh material={glow > 0 ? mA : mB}><cylinderGeometry args={[1.2, 1.2, .4, 96, 1, false, .01, a - .02]} /></mesh>
    </group>
  </group>;
}
