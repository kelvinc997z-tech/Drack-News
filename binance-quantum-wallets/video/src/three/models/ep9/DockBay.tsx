// DockBay: a dark rack with eight docking slots in two rows; each slot holds a small glass tile that lights green when filled.
// progress 0..1 fills the slots one by one (round(progress * 8) lit); glow > 0 lights the frame trim.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function DockBay({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#202327', .35)); const mC = useMemo(() => chrome('#dfe3e7', .14), []); const mG = useMemo(() => gloss('#6b7178', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.3), []);
  const n = Math.round(clamp01(progress) * 8);
  return <group scale={size}>
    <mesh material={mB} position={[0, .75, 0]}><boxGeometry args={[2.4, 1.5, .5]} /></mesh>
    <mesh material={glow > 0 ? mA : mC} position={[0, 1.52, 0]}><boxGeometry args={[2.46, .04, .54]} /></mesh>
    {Array.from({ length: 8 }, (_, i) => { const c = i % 4, r = Math.floor(i / 4); return <group key={i} position={[-.84 + c * .56, .98 - r * .62, .26]}>
      <mesh material={mC}><boxGeometry args={[.46, .46, .03]} /></mesh>
      <mesh material={i < n ? mA : mG} position={[0, 0, .03]}><boxGeometry args={[.36, .36, .03]} /></mesh></group>; })}
  </group>;
}
