// BlockCrate: an open glass crate with chrome corner posts and a dark floor (one Kaspa block), filled with small payment tiles.
// progress 0..1 drops tiles in until count are stacked (3 per row, front to back); glow > 0 lights the crate's top edge.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function BlockCrate({ size = 1, material, glow = 0, progress = 1, count = 26 }: ModelProps & { count?: number }) {
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .9, roughness: .08, thickness: .2, transparent: true, opacity: .35 }), []);
  const mC = useMat(material, () => chrome('#dfe3e7', .12)); const mD = useMemo(() => darkGloss('#24272b', .3), []);
  const mT = useMemo(() => gloss('#f5f5f3', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  const f = clamp01(progress) * count;
  return <group scale={size}>
    <mesh material={mD} position={[0, .04, 0]}><boxGeometry args={[2, .08, 1.2]} /></mesh>
    {[[-1, -.6], [1, -.6], [-1, .6], [1, .6]].map(([x, z]) => <mesh key={x + ',' + z} material={mC} position={[x, .8, z]}><boxGeometry args={[.06, 1.6, .06]} /></mesh>)}
    {[-.6, .6].map(z => <mesh key={z} material={glow > 0 ? mA : mC} position={[0, 1.6, z]}><boxGeometry args={[2.06, .05, .05]} /></mesh>)}
    {[-1, 1].map(x => <mesh key={x} material={glow > 0 ? mA : mC} position={[x, 1.6, 0]}><boxGeometry args={[.05, .05, 1.26]} /></mesh>)}
    <mesh material={mG} position={[0, .8, .6]}><planeGeometry args={[2, 1.6]} /></mesh>
    {Array.from({ length: count }, (_, i) => { const k = clamp01(f - i); if (k <= 0) return null; const col = i % 9, row = Math.floor(i / 9);
      const x = (col % 3 - 1) * .58, z = (Math.floor(col / 3) - 1) * .36, y = .13 + row * .1 + (1 - k) * (1 - k) * 1.6;
      return <mesh key={i} material={mT} position={[x, y, z]}><boxGeometry args={[.5, .08, .3]} /></mesh>; })}
  </group>;
}
