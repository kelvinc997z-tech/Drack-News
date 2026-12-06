// QuarterDial: a year as a round dial cut into four raised quarter segments around a chrome hub.
// lit (0..3) is the quarter that turns green when glow > 0; progress 0..1 raises that quarter (1 = raised).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function QuarterDial({ size = 1, material, glow = 1, progress = 1, lit = 0 }: ModelProps & { lit?: number }) {
  const mB = useMat(material, () => gloss('#f2f3f5', .26)); const mC = useMemo(() => chrome('#e6e9ed', .12), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const q = Math.PI / 2, g = .05;
  return <group scale={size} rotation={[Math.PI / 2, 0, 0]}>
    {[0, 1, 2, 3].map(i => { const on = i === lit; const lift = on ? .18 * clamp01(progress) : 0;
      return <mesh key={i} material={on && glow > 0 ? mA : mB} position={[0, -lift, 0]} rotation={[0, -(i * q) + q - g / 2 + Math.PI / 2, 0]}>
        <cylinderGeometry args={[1.2, 1.2, .3, 48, 1, false, 0, q - g]} /></mesh>; })}
    <mesh material={mC}><cylinderGeometry args={[.28, .28, .44, 32]} /></mesh>
  </group>;
}
