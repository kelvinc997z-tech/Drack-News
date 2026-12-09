// FingerTag: a hexagonal dark tag with a fingerprint of nested arcs. progress draws the arcs from the centre out (1 = full
// print); glow turns the print green; mismatch (0..1) shifts the outer arcs sideways and turns them red.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function FingerTag({ size = 1, glow = 0, progress = 1, mismatch = 0 }: ModelProps & { mismatch?: number }) {
  const mT = useMemo(() => darkGloss('#1c232b', .3), []), mW = useMemo(() => gloss('#e9edf1', .3), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  const mR = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c0392b', emissive: '#e74c3c', emissiveIntensity: .8 }), []);
  const arcs = 8;
  return <group scale={size}>
    <mesh material={mT} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.2, 1.2, .18, 6]} /></mesh>
    <mesh material={mW} position={[0, 1.02, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.1, .035, 10, 24]} /></mesh>
    {Array.from({ length: arcs }, (_, i) => { const k = Math.min(1, Math.max(0, progress * arcs - i)); if (k <= 0) return null;
      const r = .12 + i * .1, outer = i >= arcs / 2, m = outer && mismatch > 0 ? mismatch : 0;
      return <mesh key={i} material={m > .3 ? mR : glow > 0 ? mG : mW} position={[m * .25 * (i % 2 ? 1 : -1), -.08 + m * .1, .095]}>
        <ringGeometry args={[r, r + .035, 40, 1, Math.PI * (.15 + (i % 3) * .1), Math.PI * (1.5 + (i % 2) * .2) * k]} /></mesh>; })}
  </group>;
}
