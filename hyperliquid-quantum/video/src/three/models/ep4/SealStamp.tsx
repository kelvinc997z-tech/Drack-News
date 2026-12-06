// SealStamp: a desk seal. Turned dark handle with a chrome collar and a swappable round head carrying an engraved curve.
// progress 0..1 presses the stamp down by 0.5 (1 = pressed). glow > 0 gives the head a green edge (the new signature).
// Extras: head (false = handle only, no head fitted), headDrop (0..1 lowers a head onto the handle from above).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

const CURVE = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => { const x = -.55 + i * 1.1 / 23; return new THREE.Vector3(x, .22 * Math.sin(x * 4.2), 0); }));
export function SealStamp({ size = 1, material, glow = 0, progress = 0, head = true, headDrop = 1 }: ModelProps & { head?: boolean; headDrop?: number }) {
  const mH = useMat(material, () => darkGloss('#17191c', .25)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mHead = useMemo(() => gloss('#f3f4f6', .22), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const groove = useMemo(() => new THREE.TubeGeometry(CURVE, 60, .035, 8, false), []);
  const down = -.5 * clamp01(progress), hd = (1 - clamp01(headDrop)) * 1.6;
  return <group scale={size} position={[0, down, 0]}>
    <mesh material={mH} position={[0, 1.55, 0]}><sphereGeometry args={[.42, 48, 24]} /></mesh>
    <mesh material={mH} position={[0, .95, 0]}><cylinderGeometry args={[.2, .3, 1.0, 48]} /></mesh>
    <mesh material={mC} position={[0, .4, 0]}><cylinderGeometry args={[.42, .42, .14, 48]} /></mesh>
    {head && <group position={[0, hd, 0]}>
      <mesh material={mHead} position={[0, .12, 0]}><cylinderGeometry args={[.85, .85, .34, 64]} /></mesh>
      <mesh material={glow > 0 ? mA : mC} position={[0, .12, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.85, .05, 12, 64]} /></mesh>
      <mesh geometry={groove} material={glow > 0 ? mA : mC} position={[0, -.06, 0]} rotation={[Math.PI / 2, 0, 0]} />
    </group>}
  </group>;
}
