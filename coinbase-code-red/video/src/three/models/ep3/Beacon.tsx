// Beacon: an alarm lamp. Glossy white base, chrome collar, a clear dome over a lamp and a turning reflector.
// glow 0..1 lights the lamp green. Extras: spin (reflector angle, radians).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function Beacon({ size = 1, material, glow = 0, spin = 0 }: ModelProps & { spin?: number }) {
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e9ecef', .12), []);
  const mDome = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .05, transmission: .9, thickness: .2, transparent: true, opacity: .35, clearcoat: 1 }), []);
  const mLamp = useMemo(() => glowMat(MINT, .2 + 1.8 * glow, GREEN), [glow]); const mOff = useMemo(() => gloss('#d9dcdf', .4), []);
  const lamp = glow > 0 ? mLamp : mOff;
  return <group scale={size}>
    <mesh material={mB} position={[0, -.75, 0]}><cylinderGeometry args={[1.05, 1.15, .5, 64]} /></mesh>
    <mesh material={mC} position={[0, -.44, 0]}><cylinderGeometry args={[.86, .9, .14, 64]} /></mesh>
    <mesh material={lamp} position={[0, .05, 0]}><cylinderGeometry args={[.28, .32, .85, 32]} /></mesh>
    <group rotation={[0, spin, 0]} position={[0, .05, 0]}>
      <mesh material={mC} position={[-.38, 0, 0]}><boxGeometry args={[.05, .7, .6]} /></mesh>
    </group>
    <mesh material={mDome} position={[0, -.37, 0]}><cylinderGeometry args={[.78, .78, .55, 64, 1, true]} /></mesh>
    <mesh material={mDome} position={[0, .18, 0]}><sphereGeometry args={[.78, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    <mesh material={mC} position={[0, .98, 0]}><cylinderGeometry args={[.12, .16, .06, 32]} /></mesh>
  </group>;
}
