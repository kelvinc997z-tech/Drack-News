// RoundSafe: a squat dark safe with a round chrome door, dial and handle, on four short feet.
// progress 0..1 swings the door open; the dial turns with spin (radians); glow > 0 lights the door rim.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function RoundSafe({ size = 1, material, glow = 0, progress = 0, spin = 0, children }: ModelProps & { spin?: number; children?: React.ReactNode }) {
  const mB = useMat(material, () => darkGloss('#202327', .3)); const mC = useMemo(() => chrome('#e4e7ea', .1), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  const o = clamp01(progress) * 1.9;
  return <group scale={size}>
    <mesh material={mB} position={[0, 1.05, -.1]}><boxGeometry args={[2, 1.9, 1.5]} /></mesh>
    <group position={[0, 1.05, .2]}>{children}</group>
    {[[-.8, -.5], [.8, -.5], [-.8, .3], [.8, .3]].map(([x, z]) => <mesh key={x + ',' + z} material={mC} position={[x, .05, z]}><cylinderGeometry args={[.08, .1, .1, 16]} /></mesh>)}
    <group position={[-.7, 1.05, .66]} rotation={[0, -o, 0]}><group position={[.7, 0, 0]}>
      <mesh material={mC} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.72, .72, .12, 64]} /></mesh>
      <mesh material={glow > 0 ? mA : mC} position={[0, 0, .065]}><ringGeometry args={[.66, .72, 64]} /></mesh>
      <group position={[0, .15, .09]} rotation={[0, 0, spin]}>
        <mesh material={mB} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.22, .22, .08, 40]} /></mesh>
        <mesh material={mC} position={[0, .15, .05]}><boxGeometry args={[.04, .1, .02]} /></mesh>
      </group>
      <mesh material={mB} position={[0, -.35, .1]}><boxGeometry args={[.5, .07, .08]} /></mesh>
    </group></group>
  </group>;
}
