// Laptop: a chrome laptop with a dark screen showing one progress bar (signing in progress).
// progress 0..1 opens the lid; bar 0..1 fills the bar; glow > 0 makes the filled part green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Laptop({ size = 1, material, glow = 0, progress = 1, bar = 0 }: ModelProps & { bar?: number }) {
  const base = useMemo(() => new RoundedBoxGeometry(2.4, .1, 1.6, 4, .04), []); const lid = useMemo(() => new RoundedBoxGeometry(2.4, 1.56, .06, 4, .04), []);
  const mC = useMat(material, () => chrome('#dfe3e7', .14)); const mS = useMemo(() => darkGloss('#0f1113', .12), []); const mK = useMemo(() => darkGloss('#2a2d31', .4), []);
  const mT = useMemo(() => gloss('#3a3e43', .4), []); const mF = useMemo(() => gloss('#e9ecef', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const b = clamp01(bar);
  return <group scale={size}>
    <mesh geometry={base} material={mC} position={[0, .05, 0]} />
    <mesh material={mK} position={[0, .101, -.15]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.0, .8]} /></mesh>
    <group position={[0, .1, -.8]} rotation={[Math.PI / 2 - clamp01(progress) * (Math.PI / 2 + .25), 0, 0]}>
      <mesh geometry={lid} material={mC} position={[0, .78, -.03]} />
      <mesh material={mS} position={[0, .78, .002]}><planeGeometry args={[2.24, 1.4]} /></mesh>
      <mesh material={mT} position={[0, .7, .004]}><planeGeometry args={[1.6, .12]} /></mesh>
      {b > 0 && <mesh material={glow > 0 ? mA : mF} position={[-.8 + .8 * b, .7, .006]}><planeGeometry args={[1.6 * b, .12]} /></mesh>}
    </group>
  </group>;
}
