// EmptyBox: an open white gloss box with four flaps and nothing inside (a company that holds no client funds).
// progress 0..1 opens the flaps from closed to fully open; glow > 0 lights the inner floor green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function EmptyBox({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mB = useMat(material, () => gloss('#f1f2f4', .3)); const mI = useMemo(() => gloss('#d4d7da', .45), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const W = 1.6, H = 1.0, T = .05, o = clamp01(progress) * 2.0;
  return <group scale={size}>
    <mesh material={glow > 0 ? mA : mI} position={[0, T / 2, 0]}><boxGeometry args={[W, T, W]} /></mesh>
    {[0, 1, 2, 3].map(i => <group key={i} rotation={[0, i * Math.PI / 2, 0]}>
      <mesh material={mB} position={[0, H / 2, W / 2]}><boxGeometry args={[W, H, T]} /></mesh>
      <group position={[0, H, W / 2]} rotation={[o, 0, 0]}><mesh material={mB} position={[0, 0, -W / 4]}><boxGeometry args={[W * .98, T, W / 2]} /></mesh></group>
    </group>)}
  </group>;
}
