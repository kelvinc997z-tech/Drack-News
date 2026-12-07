// LabFlask: a glass conical flask with a chrome neck ring, half full of liquid with rising bubbles (a research lab).
// glow > 0 makes the liquid glow green (otherwise pale grey); progress drives the bubbles (pass a growing value to keep them rising).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function LabFlask({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .9, roughness: .05, thickness: .2, transparent: true, opacity: .3, side: THREE.DoubleSide }), []);
  const mC = useMat(material, () => chrome('#dfe3e7', .12)); const mA = useMemo(() => glowMat(GREEN, 1.1), []); const mL = useMemo(() => gloss('#c9cdd1', .3), []);
  const mB = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 }), []);
  return <group scale={size}>
    <mesh material={mG} position={[0, .7, 0]}><cylinderGeometry args={[.22, .8, 1.4, 40, 1, true]} /></mesh>
    <mesh material={mG} position={[0, 1.65, 0]}><cylinderGeometry args={[.2, .22, .5, 28, 1, true]} /></mesh>
    <mesh material={mC} position={[0, 1.92, 0]}><torusGeometry args={[.22, .04, 10, 28]} /></mesh>
    <mesh material={glow > 0 ? mA : mL} position={[0, .36, 0]}><cylinderGeometry args={[.6, .78, .7, 40]} /></mesh>
    {Array.from({ length: 6 }, (_, i) => { const f = (progress * 1.2 + i / 6) % 1; return <mesh key={i} material={mB} position={[Math.sin(i * 2.3) * .3 * (1 - f * .6), .2 + f * 1.5, Math.cos(i * 2.3) * .3 * (1 - f * .6)]} scale={.6 + f * .6}><sphereGeometry args={[.05, 12, 8]} /></mesh>; })}
  </group>;
}
