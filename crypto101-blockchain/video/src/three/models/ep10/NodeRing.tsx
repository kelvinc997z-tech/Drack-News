// NodeRing: five small computer monitors on stands in a ring, each screen showing the same little record book. progress
// switches the screens on one after another; glow turns every screen green (all copies agree). bad = index of one screen
// shown red (a copy that does not match), -1 for none.
import React, { useMemo } from 'react';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import * as THREE from 'three';
import type { ModelProps } from '../types';

export function NodeRing({ size = 1, glow = 0, progress = 1, bad = -1, n = 5 }: ModelProps & { bad?: number; n?: number }) {
  const mB = useMemo(() => darkGloss('#22262b', .3), []), mS = useMemo(() => gloss('#c9d2dc', .3), []);
  const mOn = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2d5b8c', emissive: '#4f8fd6', emissiveIntensity: .6, roughness: .4 }), []);
  const mG = useMemo(() => glowMat(GREEN, 1.0), []), mRed = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c0392b', emissive: '#e74c3c', emissiveIntensity: .9 }), []);
  const mPg = useMemo(() => gloss('#f4f1e8', .5), []);
  return <group scale={size}>
    {Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, on = progress * n > i;
      const scr = i === bad ? mRed : glow > 0 ? mG : on ? mOn : mB;
      return <group key={i} position={[Math.sin(a) * 1.6, 0, Math.cos(a) * 1.6]} rotation={[0, a, 0]}>
        <mesh material={mS} position={[0, .03, 0]}><cylinderGeometry args={[.32, .36, .06, 32]} /></mesh>
        <mesh material={mS} position={[0, .35, -.05]}><boxGeometry args={[.1, .6, .08]} /></mesh>
        <mesh material={mB} position={[0, .85, 0]}><boxGeometry args={[1.05, .72, .08]} /></mesh>
        <mesh material={scr} position={[0, .85, .045]}><planeGeometry args={[.94, .6]} /></mesh>
        {on && <group position={[0, .85, .05]}><mesh material={mPg} position={[-.13, 0, 0]} rotation={[0, .25, 0]}><planeGeometry args={[.24, .32]} /></mesh><mesh material={mPg} position={[.13, 0, 0]} rotation={[0, -.25, 0]}><planeGeometry args={[.24, .32]} /></mesh></group>}
      </group>; })}
  </group>;
}
