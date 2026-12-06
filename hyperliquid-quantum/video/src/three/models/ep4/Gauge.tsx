// Gauge: a round dial instrument facing the camera. White face with tick marks, chrome bezel, a dark needle.
// progress 0..1 sweeps the needle from the left end (-120 deg) to the right end (+120 deg); glow > 0 lights one tick green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Gauge({ size = 1, material, glow = 0, progress = .5 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e6e9ed', .12)); const mF = useMemo(() => gloss('#f6f6f4', .3), []);
  const mD = useMemo(() => darkGloss('#1b1d20', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const A = (p: number) => (-120 + 240 * p) * Math.PI / 180;
  return <group scale={size}>
    <mesh material={mC} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.15, 1.15, .3, 96]} /></mesh>
    <mesh material={mF} position={[0, 0, .152]}><circleGeometry args={[1.0, 96]} /></mesh>
    {Array.from({ length: 13 }, (_, i) => { const a = A(i / 12); return <mesh key={i} material={glow > 0 && i === 7 ? mA : mD} position={[Math.sin(a) * .82, Math.cos(a) * .82, .16]} rotation={[0, 0, -a]}><boxGeometry args={[.04, i % 3 ? .1 : .18, .01]} /></mesh>; })}
    <group position={[0, 0, .18]} rotation={[0, 0, -A(clamp01(progress))]}>
      <mesh material={mD} position={[0, .34, 0]}><boxGeometry args={[.05, .7, .02]} /></mesh>
    </group>
    <mesh material={mC} position={[0, 0, .19]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.08, .08, .04, 24]} /></mesh>
  </group>;
}
