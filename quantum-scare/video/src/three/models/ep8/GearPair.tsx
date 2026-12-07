// GearPair: two meshing chrome gears standing upright on a dark stand (developers at work on an upgrade).
// spin (radians) turns them against each other; glow > 0 lights the small gear's hub; progress 0..1 slides the small gear in to mesh.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

function Gear({ r, n, m, hub }: { r: number; n: number; m: THREE.Material; hub: THREE.Material }) {
  return <group>
    <mesh material={m} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, .2, 48]} /></mesh>
    {Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return <mesh key={i} material={m} position={[Math.cos(a) * (r + .08), Math.sin(a) * (r + .08), 0]} rotation={[0, 0, a]}><boxGeometry args={[.18, .14, .2]} /></mesh>; })}
    <mesh material={hub} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, .02]}><cylinderGeometry args={[r * .3, r * .3, .26, 28]} /></mesh>
  </group>;
}
export function GearPair({ size = 1, material, glow = 0, progress = 1, spin = 0 }: ModelProps & { spin?: number }) {
  const mC = useMat(material, () => chrome('#dfe3e7', .12)); const mD = useMemo(() => darkGloss('#25282c', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const x = .95 + (1 - clamp01(progress)) * 1.2;
  return <group scale={size}>
    <mesh material={mD} position={[.2, .08, 0]}><boxGeometry args={[2.6, .16, .7]} /></mesh>
    <group position={[-.45, 1.05, 0]} rotation={[0, 0, spin]}><Gear r={.75} n={14} m={mC} hub={mD} /></group>
    <group position={[-.45 + x, 1.05 + .25, 0]} rotation={[0, 0, -spin * 14 / 9 + .2]}><Gear r={.45} n={9} m={mC} hub={glow > 0 ? mA : mD} /></group>
  </group>;
}
