// KasCoin: a thick silver coin standing upright with a raised block letter "K" on both faces (a generic KAS coin, not a logo).
// glow > 0 lights the rim ring; progress spins the coin about its vertical axis (1 = one full turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function KasCoin({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => chrome('#dfe3e7', .14)); const mF = useMemo(() => gloss('#2a2e33', .3), []);
  const mK = useMemo(() => chrome('#f4f6f8', .1), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  const K = (z: number) => <group position={[0, 0, z]} scale={[z < 0 ? -1 : 1, 1, 1]}>
    <mesh material={mK} position={[-.32, 0, 0]}><boxGeometry args={[.2, 1.1, .06]} /></mesh>
    <mesh material={mK} position={[.08, .27, 0]} rotation={[0, 0, -.82]}><boxGeometry args={[.2, .78, .06]} /></mesh>
    <mesh material={mK} position={[.08, -.27, 0]} rotation={[0, 0, .82]}><boxGeometry args={[.2, .78, .06]} /></mesh>
  </group>;
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mB} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1, 1, .3, 64]} /></mesh>
    {[1, -1].map(s => <mesh key={s} material={mF} position={[0, 0, s * .151]}><circleGeometry args={[.82, 64]} /></mesh>)}
    {[1, -1].map(s => <mesh key={'r' + s} material={glow > 0 ? mA : mB} position={[0, 0, s * .155]}><ringGeometry args={[.84, .92, 64]} /></mesh>)}
    {K(.18)}{K(-.18)}
  </group>;
}
