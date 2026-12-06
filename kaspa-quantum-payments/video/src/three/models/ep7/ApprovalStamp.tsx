// ApprovalStamp: a rubber stamp with a turned wooden-style handle above an ink pad (an audit sign-off that has not happened yet).
// progress 0..1 lowers the stamp onto the pad; glow > 0 lights the stamp face.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ApprovalStamp({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mH = useMat(material, () => gloss('#efefec', .3)); const mD = useMemo(() => darkGloss('#25282c', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mC = useMemo(() => chrome('#d9dde1', .12), []);
  const y = 1.3 - clamp01(progress) * .95;
  return <group scale={size}>
    <mesh material={mD} position={[0, .06, 0]}><boxGeometry args={[1.5, .12, 1]} /></mesh>
    <mesh material={mH} position={[0, .125, 0]}><boxGeometry args={[1.3, .01, .8]} /></mesh>
    <group position={[0, y, 0]}>
      <mesh material={glow > 0 ? mA : mD} position={[0, 0, 0]}><boxGeometry args={[.9, .06, .55]} /></mesh>
      <mesh material={mC} position={[0, .12, 0]}><boxGeometry args={[1, .18, .65]} /></mesh>
      <mesh material={mH} position={[0, .45, 0]}><cylinderGeometry args={[.1, .16, .5, 24]} /></mesh>
      <mesh material={mH} position={[0, .82, 0]}><sphereGeometry args={[.25, 28, 20]} /></mesh>
    </group>
  </group>;
}
