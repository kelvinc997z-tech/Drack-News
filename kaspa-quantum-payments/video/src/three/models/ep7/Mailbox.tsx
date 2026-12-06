// Mailbox: a rounded white mailbox on a post with a side flag (a reusable inbox address).
// progress 0..1 raises the flag; glow > 0 lights the flag; letters (0..3) shows that many envelopes sticking out of the slot.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Mailbox({ size = 1, material, glow = 0, progress = 0, letters = 0 }: ModelProps & { letters?: number }) {
  const mB = useMat(material, () => gloss('#f2f3f4', .3)); const mD = useMemo(() => darkGloss('#26292d', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mF = useMemo(() => gloss('#8e959c', .3), []); const mE = useMemo(() => gloss('#fbfbf9', .4), []);
  return <group scale={size}>
    <mesh material={mD} position={[0, .55, 0]}><boxGeometry args={[.16, 1.1, .16]} /></mesh>
    <group position={[0, 1.4, 0]}>
      <mesh material={mB} position={[0, -.1, 0]}><boxGeometry args={[.8, .5, 1.3]} /></mesh>
      <mesh material={mB} position={[0, .15, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.4, .4, 1.3, 40, 1, false, -Math.PI / 2, Math.PI]} /></mesh>
      <mesh material={mD} position={[0, .02, .66]}><boxGeometry args={[.6, .08, .02]} /></mesh>
      {Array.from({ length: Math.min(3, Math.round(letters)) }, (_, i) => <mesh key={i} material={mE} position={[-.15 + i * .15, .1, .7]} rotation={[.15, 0, (i - 1) * .12]}><boxGeometry args={[.32, .22, .01]} /></mesh>)}
      <group position={[.42, -.1, .2]} rotation={[-clamp01(progress) * Math.PI / 2, 0, 0]}>
        <mesh material={mF} position={[.02, 0, -.3]}><boxGeometry args={[.03, .06, .6]} /></mesh>
        <mesh material={glow > 0 ? mA : mF} position={[.02, .1, -.55]}><boxGeometry args={[.03, .25, .18]} /></mesh>
      </group>
    </group>
  </group>;
}
