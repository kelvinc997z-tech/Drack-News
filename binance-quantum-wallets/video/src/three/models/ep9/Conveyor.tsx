// Conveyor: a dark belt on chrome rollers carrying four small crates with orange tops (coins in transit).
// progress 0..1 slides the crates from the left end across to the right end; glow > 0 lights the far end plate.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Conveyor({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#25282c', .4)); const mC = useMemo(() => chrome('#dfe3e7', .14), []);
  const mO = useMemo(() => new THREE.MeshLambertMaterial({ color: '#F7931A', emissive: '#F7931A', emissiveIntensity: .3 }), []);
  const mK = useMemo(() => gloss('#e8e9ea', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const p = clamp01(progress);
  return <group scale={size}>
    <mesh material={mB} position={[0, .22, 0]}><boxGeometry args={[3.2, .14, .9]} /></mesh>
    {Array.from({ length: 9 }, (_, i) => <mesh key={i} material={mC} position={[-1.5 + i * .375, .3, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.07, .07, .92, 12]} /></mesh>)}
    {[-.5, .5].map(z => <mesh key={z} material={mC} position={[0, .12, z * .9]}><boxGeometry args={[3.3, .24, .05]} /></mesh>)}
    {[.15, .5, .85, 1.2].map((o, i) => { const x = -1.35 + (((p * 2.7) + o) % 2.9); return <group key={i} position={[x, .62, 0]}>
      <mesh material={mK}><boxGeometry args={[.42, .3, .42]} /></mesh><mesh material={mO} position={[0, .17, 0]}><boxGeometry args={[.36, .04, .36]} /></mesh></group>; })}
    <mesh material={glow > 0 ? mA : mC} position={[1.68, .4, 0]}><boxGeometry args={[.06, .5, .9]} /></mesh>
  </group>;
}
