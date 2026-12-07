// AntiqueChest: an old dark wooden-toned chest with brass bands and corner plates, a coin pile inside (a long-dormant wallet).
// progress 0..1 lifts the lid open; glow > 0 lights the lock plate.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function AntiqueChest({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#3a2f28', .5)); const mBr = useMemo(() => chrome('#b8964f', .25), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mO = useMemo(() => new THREE.MeshLambertMaterial({ color: '#F7931A', emissive: '#F7931A', emissiveIntensity: .3 }), []);
  const o = clamp01(progress) * 1.6;
  return <group scale={size}>
    <mesh material={mB} position={[0, .45, 0]}><boxGeometry args={[2, .9, 1.2]} /></mesh>
    {[-.7, .7].map(x => <mesh key={x} material={mBr} position={[x, .45, 0]}><boxGeometry args={[.1, .92, 1.22]} /></mesh>)}
    {o > .05 && Array.from({ length: 9 }, (_, i) => <mesh key={i} material={mO} position={[(i % 3 - 1) * .4, .92 + Math.floor(i / 3) * .03, (Math.floor(i / 3) - 1) * .3]} rotation={[Math.PI / 2 + (i % 2) * .2, 0, 0]}><cylinderGeometry args={[.16, .16, .05, 20]} /></mesh>)}
    <group position={[0, .9, -.6]} rotation={[-o, 0, 0]}><group position={[0, 0, .6]}>
      <mesh material={mB} position={[0, .15, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.6, .6, 2, 32, 1, false, 0, Math.PI]} /></mesh>
      {[-.7, .7].map(x => <mesh key={x} material={mBr} position={[x, .15, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.61, .61, .1, 32, 1, false, 0, Math.PI]} /></mesh>)}
    </group></group>
    <mesh material={glow > 0 ? mA : mBr} position={[0, .75, .61]}><boxGeometry args={[.26, .3, .04]} /></mesh>
  </group>;
}
