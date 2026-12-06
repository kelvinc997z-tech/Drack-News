// HashChain: a vertical column of 16 small rounded links, bottom to top (one value hashed forward 15 times).
// progress 0..1 lights the links one by one from the bottom; glow > 0 makes lit links glow green, otherwise lit links turn white.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function HashChain({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mO = useMat(material, () => darkGloss('#2a2d31', .35)); const mW = useMemo(() => gloss('#f4f5f6', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const n = Math.round(clamp01(progress) * 16);
  return <group scale={size}>
    {Array.from({ length: 16 }, (_, i) => <group key={i} position={[0, -1.5 + i * .2, 0]} rotation={[0, i % 2 ? Math.PI / 2 : 0, 0]}>
      <mesh material={i < n ? (glow > 0 ? mA : mW) : mO}><torusGeometry args={[.11, .035, 10, 24]} /></mesh></group>)}
  </group>;
}
