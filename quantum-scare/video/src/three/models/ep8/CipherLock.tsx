// CipherLock: a cryptex: a horizontal chrome cylinder of five dial rings between two end caps (encryption).
// progress 0..1 pulls the rings apart along the axis and shows dark gaps (the code giving way); glow > 0 lights the middle ring;
// spin (radians) turns the rings at different rates.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function CipherLock({ size = 1, material, glow = 0, progress = 0, spin = 0 }: ModelProps & { spin?: number }) {
  const mC = useMat(material, () => chrome('#e3e6ea', .12)); const mD = useMemo(() => darkGloss('#202327', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const g = clamp01(progress) * .14;
  return <group scale={size} rotation={[0, 0, Math.PI / 2]}>
    {[-1, 1].map(s => <mesh key={s} material={mD} position={[0, s * (1.05 + g * 3), 0]}><cylinderGeometry args={[.42, .42, .3, 40]} /></mesh>)}
    <mesh material={mD}><cylinderGeometry args={[.22, .22, 2.2 + g * 6, 24]} /></mesh>
    {[-2, -1, 0, 1, 2].map(i => <group key={i} position={[0, i * (.36 + g), 0]} rotation={[0, spin * (1 + i * .3), 0]}>
      <mesh material={glow > 0 && i === 0 ? mA : mC}><cylinderGeometry args={[.5, .5, .32, 12]} /></mesh>
      {Array.from({ length: 6 }, (_, k) => <mesh key={k} material={mD} position={[Math.cos(k * Math.PI / 3) * .49, 0, Math.sin(k * Math.PI / 3) * .49]} rotation={[0, -k * Math.PI / 3, 0]}><boxGeometry args={[.03, .2, .08]} /></mesh>)}
    </group>)}
  </group>;
}
