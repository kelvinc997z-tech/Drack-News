// Token: a generic stablecoin token, upright, dark face, chrome rim, an embossed ring and an equals sign (one to one).
// progress turns it about its vertical axis (0..1 is one turn); glow > 0 lights the rim green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Token({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e9ecef', .12)); const mF = useMemo(() => darkGloss('#1d2024', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mF} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1, 1, .2, 72]} /></mesh>
    <mesh material={glow > 0 ? mA : mC}><torusGeometry args={[1, .07, 16, 72]} /></mesh>
    {[1, -1].map(s => <group key={s} rotation={[0, s > 0 ? 0 : Math.PI, 0]}>
      <mesh material={mC} position={[0, 0, .1]}><torusGeometry args={[.72, .03, 10, 64]} /></mesh>
      {[.13, -.13].map(y => <mesh key={y} material={mC} position={[0, y, .11]}><boxGeometry args={[.6, .1, .03]} /></mesh>)}
    </group>)}
  </group>;
}
