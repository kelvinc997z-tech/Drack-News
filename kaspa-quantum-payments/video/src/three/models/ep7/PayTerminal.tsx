// PayTerminal: a handheld card-payment terminal with a screen and keypad, tilted back on its own stand (paying at checkout).
// glow > 0 lights the screen green (payment accepted); progress 0..1 feeds a paper slip out of the top.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function PayTerminal({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#1d2024', .3)); const mS = useMemo(() => gloss('#3a4047', .2), []);
  const mA = useMemo(() => glowMat(GREEN, 1.3), []); const mK = useMemo(() => gloss('#e9ebed', .35), []); const mP = useMemo(() => gloss('#fbfbf9', .45), []);
  return <group scale={size}>
    <group rotation={[-.35, 0, 0]} position={[0, .9, 0]}>
      <mesh material={mB}><boxGeometry args={[1, 1.8, .2]} /></mesh>
      <mesh material={glow > 0 ? mA : mS} position={[0, .45, .101]}><planeGeometry args={[.8, .6]} /></mesh>
      {Array.from({ length: 12 }, (_, i) => <mesh key={i} material={mK} position={[(i % 3 - 1) * .25, -.12 - Math.floor(i / 3) * .18, .11]}><boxGeometry args={[.18, .12, .03]} /></mesh>)}
      <mesh material={mP} position={[0, .9 + clamp01(progress) * .35, .02]}><boxGeometry args={[.7, clamp01(progress) * .7 + .001, .01]} /></mesh>
    </group>
  </group>;
}
