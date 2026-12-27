// Scroll: a rolled document with two chrome rods and a seal. progress = how far it is unrolled (0 closed roll, 1 open);
// glow turns the seal green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, glow as glowMat, GREEN, useMat } from '../materials';
import type { ModelProps } from './types';

export function Scroll({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const w = .16 + 1.5 * progress;                        // visible sheet width
  const mS = useMat(material, () => gloss('#f7f7f8', .35)); const mR = useMemo(() => chrome('#e9ecef', .14), []);
  const mL = useMemo(() => gloss('#9EA2A8', .5), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const mD = useMemo(() => new THREE.MeshStandardMaterial({ color: '#15171a', roughness: .5 }), []);
  const h = 1.9;
  return <group scale={size}>
    <mesh material={mS}><boxGeometry args={[w, h, .05]} /></mesh>
    {progress > .5 && [.5, .3, .1, -.1].map(y => <mesh key={y} position={[-.05, y, .03]} material={mL}><boxGeometry args={[Math.max(.1, w - .5), .06, .01]} /></mesh>)}
    {[-1, 1].map(s => <group key={s} position={[s * (w / 2 + .02), 0, 0]}>
      <mesh material={mR} rotation={[0, 0, 0]}><cylinderGeometry args={[.1, .1, h + .24, 28]} /></mesh>
      <mesh material={mD} position={[0, h / 2 + .13, 0]}><sphereGeometry args={[.11, 20, 20]} /></mesh>
      <mesh material={mD} position={[0, -h / 2 - .13, 0]}><sphereGeometry args={[.11, 20, 20]} /></mesh>
    </group>)}
    <mesh material={glow > 0 ? mA : mD} position={[0, -.62, .06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.17, .17, .05, 32]} /></mesh>
  </group>;
}
