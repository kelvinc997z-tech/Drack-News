// FundJar: a glass jar with a chrome lid, full of small gold discs, on a dark stand; a spout at the bottom (money in a fund).
// progress 0..1 drains it: the discs sink away level by level and drop out of the spout; glow > 0 lights the lid band.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function FundJar({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .9, roughness: .06, thickness: .2, transparent: true, opacity: .3 }), []);
  const mC = useMat(material, () => chrome('#dfe3e7', .12)); const mD = useMemo(() => darkGloss('#24272b', .3), []);
  const mO = useMemo(() => chrome('#d6b25e', .2), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  const p = clamp01(progress), rows = 7, left = Math.round((1 - p) * rows);
  return <group scale={size}>
    <mesh material={mD} position={[0, .1, 0]}><cylinderGeometry args={[.8, .9, .2, 40]} /></mesh>
    <mesh material={mG} position={[0, 1.1, 0]}><cylinderGeometry args={[.7, .7, 1.8, 40, 1, true]} /></mesh>
    <mesh material={mC} position={[0, 2.05, 0]}><cylinderGeometry args={[.74, .74, .14, 40]} /></mesh>
    <mesh material={glow > 0 ? mA : mC} position={[0, 2.13, 0]}><cylinderGeometry args={[.6, .6, .04, 40]} /></mesh>
    <mesh material={mC} position={[.78, .35, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.07, .07, .3, 16]} /></mesh>
    {Array.from({ length: left }, (_, r) => Array.from({ length: 5 }, (_, k) => <mesh key={r + ':' + k} material={mO} position={[Math.cos(k * 1.26 + r) * .38, .3 + r * .22, Math.sin(k * 1.26 + r) * .38]} rotation={[.3 * Math.sin(r + k), 0, .3 * Math.cos(r * k)]}><cylinderGeometry args={[.17, .17, .05, 20]} /></mesh>))}
    {p > 0 && p < 1 && [0, 1, 2].map(i => { const f = (p * 6 + i / 3) % 1; return <mesh key={'d' + i} material={mO} position={[1.0 + f * .2, .35 - f * f * .5, 0]} rotation={[f * 3, 0, f * 2]}><cylinderGeometry args={[.12, .12, .04, 16]} /></mesh>; })}
  </group>;
}
