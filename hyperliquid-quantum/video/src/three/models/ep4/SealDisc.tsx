// SealDisc: a round seal impression, a thick glossy disc with a soft scalloped edge and a pressed ring mark on top.
// glow 0..1 lights the pressed mark green. progress 0..1 = how deep the mark is (0 = blank disc).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function SealDisc({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mB = useMat(material, () => gloss('#eef0f2', .3)); const mC = useMemo(() => chrome('#cfd4d9', .3), []);
  const mA = useMemo(() => glowMat(GREEN, .2 + glow), [glow]); const p = clamp01(progress);
  return <group scale={size}>
    <mesh material={mB}><cylinderGeometry args={[1, 1, .22, 18]} /></mesh>
    <mesh material={mB} rotation={[0, Math.PI / 18, 0]}><cylinderGeometry args={[.98, .98, .22, 18]} /></mesh>
    {p > 0 && <group position={[0, .112, 0]} scale={[1, p, 1]}>
      <mesh material={glow > 0 ? mA : mC} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.62, .05, 10, 64]} /></mesh>
      <mesh material={glow > 0 ? mA : mC}><cylinderGeometry args={[.22, .22, .02, 32]} /></mesh>
    </group>}
  </group>;
}
