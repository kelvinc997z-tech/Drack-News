// RateGauge: a semicircular dial with tick marks and a needle on a dark stand (an interest-rate decision).
// progress 0..1 swings the needle from left to right; glow > 0 lights the needle tip and the right-hand arc segment.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function RateGauge({ size = 1, material, glow = 0, progress = .5 }: ModelProps) {
  const mF = useMat(material, () => gloss('#f2f3f4', .3)); const mD = useMemo(() => darkGloss('#222529', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mC = useMemo(() => chrome('#d9dde1', .12), []); const mT = useMemo(() => gloss('#8a9097', .35), []);
  const a = Math.PI - clamp01(progress) * Math.PI;
  return <group scale={size}>
    <mesh material={mD} position={[0, .1, 0]}><boxGeometry args={[2.4, .2, .5]} /></mesh>
    <group position={[0, .3, 0]}>
      <mesh material={mF}><circleGeometry args={[1.1, 48, 0, Math.PI]} /></mesh>
      <mesh material={mC} position={[0, 0, -.03]}><cylinderGeometry args={[1.16, 1.16, .06, 48, 1, false, -Math.PI / 2, Math.PI]} /></mesh>
      <mesh material={glow > 0 ? mA : mT} position={[0, 0, .01]}><ringGeometry args={[.9, 1.0, 24, 1, 0, Math.PI / 3]} /></mesh>
      {Array.from({ length: 9 }, (_, i) => { const t = i / 8 * Math.PI; return <mesh key={i} material={mD} position={[Math.cos(t) * .8, Math.sin(t) * .8, .015]} rotation={[0, 0, t]}><boxGeometry args={[.14, .03, .01]} /></mesh>; })}
      <group rotation={[0, 0, a]} position={[0, 0, .04]}>
        <mesh material={mD} position={[.4, 0, 0]}><boxGeometry args={[.8, .05, .03]} /></mesh>
        <mesh material={glow > 0 ? mA : mD} position={[.8, 0, 0]}><sphereGeometry args={[.05, 12, 8]} /></mesh>
      </group>
      <mesh material={mC} position={[0, 0, .06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.09, .09, .06, 20]} /></mesh>
    </group>
  </group>;
}
