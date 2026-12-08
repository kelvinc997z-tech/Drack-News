// PieDisc: a thick round disc like a pie chart: a dark base with one raised light wedge.
// progress 0..1 grows the wedge from nothing to a third of the disc (set 'share' to change the full size); glow > 0 makes the wedge green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function PieDisc({ size = 1, material, glow = 0, progress = 1, share = 1 / 3 }: ModelProps & { share?: number }) {
  const mD = useMat(material, () => darkGloss('#2a2d31', .35)); const mW = useMemo(() => gloss('#f2f3f4', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []); const mC = useMemo(() => chrome('#dfe3e7', .14), []);
  const a = Math.max(.001, clamp01(progress) * share * Math.PI * 2);
  return <group scale={size} rotation={[-.35, 0, 0]}>
    <mesh material={mD} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.1, 1.1, .2, 64]} /></mesh>
    <mesh material={glow > 0 ? mA : mW} position={[0, 0, .12]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.1, 1.1, .12, 64, 1, false, 0, a]} /></mesh>
    <mesh material={mC} position={[0, 0, .2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.06, .06, .06, 16]} /></mesh>
  </group>;
}
