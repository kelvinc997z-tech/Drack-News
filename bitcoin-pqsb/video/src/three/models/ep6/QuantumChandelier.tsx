// QuantumChandelier: the gold "chandelier" of a quantum computer's cooling stack: four gold plates getting smaller toward
// the bottom, joined by rods and coiled cables, with a dark chip at the bottom. glow > 0 lights the chip green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function QuantumChandelier({ size = 1, material, glow = 0 }: ModelProps) {
  const mG = useMat(material, () => new THREE.MeshStandardMaterial({ color: '#e2b65c', metalness: 1, roughness: .22 }));
  const mC = useMemo(() => chrome('#dfe3e7', .14), []); const mD = useMemo(() => darkGloss('#16181b', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const P = [[1.0, 1.5], [.82, .9], [.64, .35], [.46, -.15]];
  return <group scale={size}>
    {P.map(([r, y], i) => <mesh key={i} material={mG} position={[0, y, 0]}><cylinderGeometry args={[r, r, .08, 64]} /></mesh>)}
    {[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return <group key={i}>
      {P.slice(0, 3).map(([r, y], j) => { const r2 = P[j + 1][0] * .8, x = Math.cos(a), z = Math.sin(a), h = y - P[j + 1][1];
        return <mesh key={j} material={i % 2 ? mC : mG} position={[x * (r * .8 + r2) / 2, y - h / 2, z * (r * .8 + r2) / 2]} rotation={[z * (r * .8 - r2) / h, 0, -x * (r * .8 - r2) / h]}><cylinderGeometry args={[.025, .025, h, 8]} /></mesh>; })}
    </group>; })}
    {[0, 2, 4].map(i => { const a = i * Math.PI / 3 + .5; return <mesh key={'c' + i} material={mC} position={[Math.cos(a) * .3, .6, Math.sin(a) * .3]}><torusKnotGeometry args={[.08, .015, 64, 8, 2, 7]} /></mesh>; })}
    <mesh material={mC} position={[0, -.42, 0]}><cylinderGeometry args={[.08, .12, .5, 24]} /></mesh>
    <mesh material={glow > 0 ? mA : mD} position={[0, -.72, 0]}><boxGeometry args={[.36, .1, .36]} /></mesh>
    <mesh material={mC} position={[0, 2.0, 0]}><cylinderGeometry args={[.06, .06, 1.0, 12]} /></mesh>
  </group>;
}
