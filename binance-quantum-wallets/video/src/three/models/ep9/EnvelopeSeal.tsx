// EnvelopeSeal: a cream envelope with a wax-style seal that hides a small chrome key inside (a public key hidden behind a hash).
// progress 0..1 lifts the flap open and raises the key out; glow > 0 lights the seal green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function EnvelopeSeal({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mE = useMat(material, () => gloss('#c8b78d', .45)); const mC = useMemo(() => chrome('#e6e9ec', .12), []); const mD = useMemo(() => darkGloss('#2b2e32', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mS = useMemo(() => gloss('#a8946a', .4), []);
  const p = clamp01(progress);
  const tri = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1.1, 0); s.lineTo(1.1, 0); s.lineTo(0, -.75); s.closePath(); return s; }, []);
  return <group scale={size}>
    <mesh material={mE} position={[0, .6, 0]}><boxGeometry args={[2.2, 1.2, .1]} /></mesh>
    <group position={[0, .9 - p * .5, .02 + p * .55]} scale={p > 0 ? 1 : 0.001}>
      <group rotation={[0, 0, Math.PI / 2]}><mesh material={mC} position={[0, 0, 0]}><cylinderGeometry args={[.05, .05, .8, 14]} /></mesh>
        <mesh material={mC} position={[.4, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.14, .04, 10, 24]} /></mesh>
        <mesh material={mC} position={[-.3, .1, 0]}><boxGeometry args={[.1, .2, .06]} /></mesh></group>
    </group>
    <mesh material={mE} position={[0, .3, .06]}><boxGeometry args={[2.1, .6, .04]} /></mesh>
    <group position={[0, 1.2, 0]} rotation={[p * 2.6, 0, 0]}><mesh material={mS} position={[0, 0, .05]}><extrudeGeometry args={[tri, { depth: .04, bevelEnabled: false }]} /></mesh></group>
    <mesh material={glow > 0 ? mA : mD} position={[0, .72, .12]} rotation={[Math.PI / 2, 0, 0]} scale={1 - p * .9 + .1}><cylinderGeometry args={[.2, .2, .05, 28]} /></mesh>
  </group>;
}
