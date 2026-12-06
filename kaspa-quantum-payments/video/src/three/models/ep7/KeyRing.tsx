// KeyRing: a steel ring holding five flat keys fanned below it (a supply of one-time keys).
// progress 0..1 drops the front key away and slides the others round one place; glow > 0 lights the front key's bow.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function KeyRing({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mR = useMat(material, () => chrome('#dde1e5', .12)); const mK = useMemo(() => chrome('#bfc5cb', .2), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const p = clamp01(progress), k = p * p;
  const key = (m: THREE.Material, bow: THREE.Material) => <group>
    <mesh material={bow} position={[0, -.3, 0]}><cylinderGeometry args={[.16, .16, .05, 28]} /></mesh>
    <mesh material={m} position={[0, -.85, 0]}><boxGeometry args={[.09, .9, .05]} /></mesh>
    {[-1.1, -1.22].map(y => <mesh key={y} material={m} position={[.08, y, 0]}><boxGeometry args={[.12, .06, .05]} /></mesh>)}
  </group>;
  return <group scale={size}>
    <mesh material={mR}><torusGeometry args={[.32, .04, 12, 48]} /></mesh>
    {[0, 1, 2, 3, 4].map(i => { const a = (i - 2) * .32 - (i > 0 ? p * .32 : 0);
      return i === 0 ? <group key={i} position={[0, -k * 1.4, k * .5]} rotation={[0, 0, -.64 - k * .8]}>{key(mK, glow > 0 && p < .5 ? mA : mK)}</group>
        : <group key={i} rotation={[0, (i - 2) * .12, a]}>{key(mK, glow > 0 && i === 1 && p >= .5 ? mA : mK)}</group>; })}
  </group>;
}
