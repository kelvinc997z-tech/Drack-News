// Megaphone: a white flared horn with a chrome mouth ring and a dark grip; points along +x.
// progress 0..1 sends three sound rings out of the mouth; glow > 0 makes the rings green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Megaphone({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mD = useMemo(() => darkGloss('#1a1c1f', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const mR = useMemo(() => new THREE.MeshStandardMaterial({ color: '#9aa0a6', roughness: .5, transparent: true, opacity: .8 }), []);
  return <group scale={size}>
    <group rotation={[0, 0, -Math.PI / 2]}>
      <mesh material={mB} position={[0, .2, 0]}><cylinderGeometry args={[.75, .25, 1.4, 64, 1, true]} /></mesh>
      <mesh material={mB} position={[0, .2, 0]} scale={[.98, 1, .98]}><cylinderGeometry args={[.75, .25, 1.4, 64, 1, true]} /></mesh>
      <mesh material={mC} position={[0, .9, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.75, .06, 12, 64]} /></mesh>
      <mesh material={mC} position={[0, -.6, 0]}><cylinderGeometry args={[.26, .3, .3, 32]} /></mesh>
    </group>
    <mesh material={mD} position={[-.3, -.45, 0]} rotation={[0, 0, .25]}><boxGeometry args={[.18, .6, .2]} /></mesh>
    {[0, 1, 2].map(i => { const k = clamp01(progress * 1.6 - i * .3); return k > 0 && k < 1 &&
      <mesh key={i} material={glow > 0 ? mA : mR} position={[1.0 + k * 1.4, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={.8 + k * .9}><torusGeometry args={[.75, .025, 8, 64]} /></mesh>; })}
  </group>;
}
