// Magnifier: a magnifying glass with a chrome ring, clear lens and dark handle, standing upright facing the camera.
// glow > 0 lights the ring green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Magnifier({ size = 1, material, glow = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e6e9ed', .12)); const mH = useMemo(() => darkGloss('#1d2024', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const mL = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dfe9ef', transmission: .9, transparent: true, opacity: .3, roughness: .05, thickness: .2 }), []);
  return <group scale={size}>
    <mesh material={glow > 0 ? mA : mC}><torusGeometry args={[.8, .1, 20, 64]} /></mesh>
    <mesh material={mL} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.76, .76, .06, 64]} /></mesh>
    <group position={[.56, -.56, 0]} rotation={[0, 0, Math.PI / 4]}>
      <mesh material={mC} position={[0, -.18, 0]}><cylinderGeometry args={[.1, .1, .25, 24]} /></mesh>
      <mesh material={mH} position={[0, -.75, 0]}><cylinderGeometry args={[.12, .14, .9, 24]} /></mesh>
    </group>
  </group>;
}
