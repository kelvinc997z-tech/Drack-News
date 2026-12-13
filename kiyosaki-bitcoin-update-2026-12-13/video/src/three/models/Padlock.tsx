// Padlock: rounded glossy body, chrome shackle, keyhole. progress = how closed the shackle is (1 closed, 0 lifted open);
// glow > 0 turns the shackle green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, glow as glowMat, GREEN, useMat } from '../materials';
import type { ModelProps } from './types';

export function Padlock({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const open = 1 - progress;
  const body = useMemo(() => new RoundedBoxGeometry(2.0, 1.6, .7, 6, .22), []);
  const mB = useMat(material, () => gloss('#f3f4f6')); const mS = useMemo(() => chrome('#e9ecef', .12), []);
  const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mK = useMemo(() => new THREE.MeshStandardMaterial({ color: '#15171a', roughness: .5 }), []);
  const sh = glow > 0 ? mA : mS;
  return <group scale={size}>
    <mesh geometry={body} material={mB} position={[0, -.3, 0]} />
    <group position={[0, .5 + open * .55, 0]}>
      <mesh material={sh} position={[0, .45, 0]}><torusGeometry args={[.62, .13, 20, 64, Math.PI]} /></mesh>
      <mesh material={sh} position={[-.62, .1, 0]}><cylinderGeometry args={[.13, .13, .7, 24]} /></mesh>
      <mesh material={sh} position={[.62, .1 + open * -.2, 0]}><cylinderGeometry args={[.13, .13, .7 - open * .4, 24]} /></mesh>
    </group>
    <mesh material={mK} position={[0, -.18, .36]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.13, .13, .02, 32]} /></mesh>
    <mesh material={mK} position={[0, -.42, .36]}><boxGeometry args={[.09, .32, .02]} /></mesh>
  </group>;
}
