// Institution: a classical building in white gloss, two steps, five columns and a pediment (institutional clients).
// glow > 0 lights a thin strip under the pediment green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Institution({ size = 1, material, glow = 0 }: ModelProps) {
  const mB = useMat(material, () => gloss('#f1f2f4', .28)); const mC = useMemo(() => chrome('#e3e6ea', .14), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <mesh material={mB} position={[0, .08, 0]}><boxGeometry args={[2.6, .16, 1.5]} /></mesh>
    <mesh material={mB} position={[0, .22, 0]}><boxGeometry args={[2.35, .12, 1.3]} /></mesh>
    {[-2, -1, 0, 1, 2].map(i => <mesh key={i} material={mB} position={[i * .5, .88, .3]}><cylinderGeometry args={[.1, .11, 1.2, 32]} /></mesh>)}
    <mesh material={mB} position={[0, .82, -.25]}><boxGeometry args={[2.2, 1.1, .5]} /></mesh>
    <mesh material={mB} position={[0, 1.56, 0]}><boxGeometry args={[2.4, .16, 1.2]} /></mesh>
    <mesh material={glow > 0 ? mA : mC} position={[0, 1.66, .61]}><boxGeometry args={[2.3, .04, .02]} /></mesh>
    <mesh material={mB} position={[0, 1.9, 0]} rotation={[0, 0, 0]} scale={[1, .38, 1]}><cylinderGeometry args={[0, 1.35, 1.4, 4, 1, false, Math.PI / 4]} /></mesh>
  </group>;
}
