// QubitOrb: a dark glass core inside three tilted orbit rings with a bead on each (a quantum computer, drawn as a qubit).
// glow > 0 lights the core and beads; progress 0..1 runs the beads once round their rings (pass a growing value to keep them moving).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function QubitOrb({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => darkGloss('#1b1e22', .2)); const mR = useMemo(() => chrome('#d9dde2', .12), []);
  const mA = useMemo(() => glowMat(GREEN, 1.6), []); const mW = useMemo(() => gloss('#f2f3f4', .3), []);
  const a = progress * Math.PI * 2;
  return <group scale={size}>
    <mesh material={glow > 0 ? mA : mC}><sphereGeometry args={[.42, 48, 32]} /></mesh>
    {[[0, 0, 0], [1.05, 0, .5], [-1.05, 0, -.5]].map((r, i) => <group key={i} rotation={r as [number, number, number]}>
      <mesh material={mR} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1, .035, 12, 96]} /></mesh>
      <mesh material={glow > 0 ? mA : mW} position={[Math.cos(a * (1 + i * .3) + i * 2), 0, Math.sin(a * (1 + i * .3) + i * 2)]}><sphereGeometry args={[.09, 20, 14]} /></mesh>
    </group>)}
  </group>;
}
