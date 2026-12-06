// Mailbox: an address, as a post box. Glossy white box with a rounded roof on a chrome post, a dark slot, and a flag.
// progress 0..1 raises the flag (1 = up); glow > 0 turns the flag green.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function Mailbox({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mD = useMemo(() => darkGloss('#1a1c1f', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <mesh material={mC} position={[0, -1.1, 0]}><cylinderGeometry args={[.09, .09, 1.4, 24]} /></mesh>
    <mesh material={mC} position={[0, -1.82, 0]}><cylinderGeometry args={[.4, .45, .06, 48]} /></mesh>
    <group position={[0, 0, 0]}>
      <mesh material={mB} position={[0, -.1, 0]}><boxGeometry args={[1.0, .6, 1.6]} /></mesh>
      <mesh material={mB} position={[0, .2, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.5, .5, 1.6, 48, 1, false, -Math.PI / 2, Math.PI]} /></mesh>
      <mesh material={mC} position={[0, -.42, 0]}><boxGeometry args={[1.06, .06, 1.66]} /></mesh>
      <mesh material={mB} position={[0, .05, .81]} scale={[1, 1, .04]}><cylinderGeometry args={[.52, .52, 1, 48, 1, false, -Math.PI / 2, Math.PI]} /></mesh>
      <mesh material={mB} position={[0, -.12, .81]}><boxGeometry args={[1.04, .6, .04]} /></mesh>
      <mesh material={mD} position={[0, .05, .835]}><boxGeometry args={[.5, .07, .01]} /></mesh>
      <group position={[.52, .0, -.3]} rotation={[0, 0, -(1 - progress) * Math.PI / 2]}>
        <mesh material={mC} position={[.02, .3, 0]}><boxGeometry args={[.04, .6, .06]} /></mesh>
        <mesh material={glow > 0 ? mA : mD} position={[.02, .55, .22]}><boxGeometry args={[.035, .26, .38]} /></mesh>
      </group>
    </group>
  </group>;
}
