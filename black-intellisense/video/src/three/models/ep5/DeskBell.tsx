// DeskBell: a service bell, chrome dome on a dark round base with a plunger on top (the bell on a shop counter).
// progress 0..1 presses the plunger (use a sine for one ring); glow > 0 lights a ring around the base green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function DeskBell({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#eef0f2', .1)); const mD = useMemo(() => darkGloss('#1b1d20', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const dy = -.12 * clamp01(progress);
  return <group scale={size}>
    <mesh material={mD} position={[0, .12, 0]}><cylinderGeometry args={[1.05, 1.1, .24, 72]} /></mesh>
    {glow > 0 && <mesh material={mA} position={[0, .25, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.95, .03, 12, 72]} /></mesh>}
    <mesh material={mC} position={[0, .24, 0]}><sphereGeometry args={[.88, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    <group position={[0, dy, 0]}>
      <mesh material={mC} position={[0, 1.18, 0]}><cylinderGeometry args={[.05, .05, .2, 16]} /></mesh>
      <mesh material={mC} position={[0, 1.3, 0]}><sphereGeometry args={[.11, 24, 16]} /></mesh>
    </group>
  </group>;
}
