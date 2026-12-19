// QubitCore: a quantum chip: a dark square package with gold contact pads, a glowing core and three tilted orbit rings
// with a bead each. t spins the beads (seconds); progress raises the rings from the chip; glow turns the core green
// (blue when off).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function QubitCore({ size = 1, glow = 0, progress = 1, t = 0 }: ModelProps & { t?: number }) {
  const mK = useMemo(() => darkGloss('#17191c', .3), []), mGold = useMemo(() => chrome('#e3b55a', .2), []), mR = useMemo(() => chrome('#dfe3e7', .14), []);
  const mG = useMemo(() => glowMat(GREEN, 1.4), []), mB = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8fd0ff', emissive: '#3b8fd9', emissiveIntensity: 1.1, roughness: .3 }), []);
  const core = glow > 0 ? mG : mB, y = .35 + .75 * progress;
  return <group scale={size}>
    <mesh material={mK} position={[0, .1, 0]}><boxGeometry args={[2, .2, 2]} /></mesh>
    {Array.from({ length: 24 }, (_, i) => { const s = Math.floor(i / 6), k = i % 6 - 2.5, p = [[k * .3, 1.02], [1.02, k * .3], [k * .3, -1.02], [-1.02, k * .3]][s];
      return <mesh key={i} material={mGold} position={[p[0], .1, p[1]]}><boxGeometry args={[s % 2 ? .1 : .14, .12, s % 2 ? .14 : .1]} /></mesh>; })}
    <mesh material={core} position={[0, y, 0]}><sphereGeometry args={[.28, 32, 24]} /></mesh>
    {[0, 1, 2].map(i => <group key={i} position={[0, y, 0]} rotation={[1.1, i * Math.PI / 3, 0]} scale={.3 + .7 * progress}>
      <mesh material={mR}><torusGeometry args={[.8, .02, 10, 80]} /></mesh>
      <mesh material={core} position={[Math.cos(t * 2 + i * 2) * .8, Math.sin(t * 2 + i * 2) * .8, 0]}><sphereGeometry args={[.07, 16, 12]} /></mesh>
    </group>)}
  </group>;
}
