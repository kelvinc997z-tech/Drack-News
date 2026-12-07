// Megaphone: a white loudhailer on its side with a dark handle (a public warning).
// glow > 0 lights the rim; progress 0..1 sends three sound rings out of the bell (pass a cycling value to repeat).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Megaphone({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mW = useMat(material, () => gloss('#f2f3f4', .3)); const mD = useMemo(() => darkGloss('#25282c', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.3), []); const mR = useMemo(() => new THREE.MeshBasicMaterial({ color: '#8fe3a0', transparent: true, opacity: .6 }), []);
  return <group scale={size}>
    <group rotation={[0, 0, -Math.PI / 2]}>
      <mesh material={mW} position={[0, .3, 0]}><cylinderGeometry args={[.75, .22, 1.3, 40, 1, true]} /></mesh>
      <mesh material={mD} position={[0, -.5, 0]}><cylinderGeometry args={[.22, .26, .4, 28]} /></mesh>
      <mesh material={glow > 0 ? mA : mW} position={[0, .95, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.75, .05, 12, 48]} /></mesh>
    </group>
    <mesh material={mD} position={[-.3, -.45, 0]} rotation={[0, 0, .2]}><boxGeometry args={[.16, .55, .2]} /></mesh>
    {[0, 1, 2].map(i => { const k = (clamp01(progress) * 1.5 - i * .25); if (k <= 0 || k >= 1) return null;
      return <mesh key={i} material={mR} position={[1.1 + k * 1.2, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={.6 + k * .8}><torusGeometry args={[.7, .025, 8, 48]} /></mesh>; })}
  </group>;
}
