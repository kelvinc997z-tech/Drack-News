// Binoculars: two dark barrels with chrome rims and a centre bridge, pointing at the camera (what to watch).
// glow > 0 lights the two front lens rings green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Binoculars({ size = 1, material, glow = 0 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#1d2024', .35)); const mC = useMemo(() => chrome('#e6e9ed', .12), []); const mL = useMemo(() => darkGloss('#0b0c0e', .08), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    {[-1, 1].map(s => <group key={s} position={[s * .55, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={mB}><cylinderGeometry args={[.42, .36, 1.3, 48]} /></mesh>
      <mesh material={mC} position={[0, .68, 0]}><cylinderGeometry args={[.45, .45, .1, 48]} /></mesh>
      <mesh material={mL} position={[0, .735, 0]}><cylinderGeometry args={[.36, .36, .01, 48]} /></mesh>
      <mesh material={glow > 0 ? mA : mC} position={[0, .74, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.4, .025, 10, 48]} /></mesh>
      <mesh material={mC} position={[0, -.7, 0]}><cylinderGeometry args={[.26, .3, .2, 32]} /></mesh>
    </group>)}
    <mesh material={mC} position={[0, .1, 0]}><boxGeometry args={[.6, .16, .5]} /></mesh>
    <mesh material={mC} position={[0, .1, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.09, .09, .9, 20]} /></mesh>
  </group>;
}
