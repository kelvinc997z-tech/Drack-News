// WalletPhone: a slim phone standing upright with a wallet screen: a balance bar and a big round pay button.
// glow > 0 lights the pay button; progress 0..1 fills the balance bar.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function WalletPhone({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#17191c', .25)); const mS = useMemo(() => gloss('#f2f3f4', .35), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mL = useMemo(() => gloss('#c5cace', .4), []); const mC = useMemo(() => chrome('#d8dce0', .15), []);
  const p = clamp01(progress);
  return <group scale={size}>
    <mesh material={mC}><boxGeometry args={[1.02, 2.02, .1]} /></mesh>
    <mesh material={mB} position={[0, 0, .052]}><boxGeometry args={[.98, 1.98, .01]} /></mesh>
    <mesh material={mS} position={[0, 0, .058]}><planeGeometry args={[.86, 1.8]} /></mesh>
    <mesh material={mL} position={[0, .55, .06]}><planeGeometry args={[.66, .08]} /></mesh>
    <mesh material={mB} position={[-.33 + .33 * p, .55, .062]}><planeGeometry args={[.66 * p + .001, .08]} /></mesh>
    {[.3, .18].map(y => <mesh key={y} material={mL} position={[0, y, .06]}><planeGeometry args={[.6, .04]} /></mesh>)}
    <mesh material={glow > 0 ? mA : mB} position={[0, -.45, .07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.2, .2, .02, 32]} /></mesh>
  </group>;
}
