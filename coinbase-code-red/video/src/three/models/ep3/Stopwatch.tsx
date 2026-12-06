// Stopwatch: chrome case facing the camera, white dial with tick marks, crown on top, one hand.
// progress 0..1 turns the hand once round from 12 o'clock; glow lights the crown and the hand tip.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function Stopwatch({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e6e9ed', .12)); const mF = useMemo(() => gloss('#f6f6f4', .3), []);
  const mInk = useMemo(() => darkGloss('#1b1d20', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const ticks = useMemo(() => Array.from({ length: 12 }, (_, i) => i * Math.PI / 6), []);
  return <group scale={size}>
    <mesh material={mC} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.1, 1.1, .34, 96]} /></mesh>
    <mesh material={mC} position={[0, 0, .17]}><torusGeometry args={[1.02, .08, 16, 96]} /></mesh>
    <mesh material={mF} position={[0, 0, .172]}><circleGeometry args={[.98, 96]} /></mesh>
    {ticks.map(a => <mesh key={a} material={mInk} position={[Math.sin(a) * .82, Math.cos(a) * .82, .18]} rotation={[0, 0, -a]}><boxGeometry args={[.04, a % (Math.PI / 2) < .01 ? .18 : .1, .01]} /></mesh>)}
    <mesh material={glow > 0 ? mA : mC} position={[0, 1.28, 0]}><cylinderGeometry args={[.13, .13, .22, 32]} /></mesh>
    <mesh material={mC} position={[0, 1.15, 0]}><cylinderGeometry args={[.07, .07, .12, 16]} /></mesh>
    <group position={[0, 0, .2]} rotation={[0, 0, -progress * Math.PI * 2]}>
      <mesh material={mInk} position={[0, .34, 0]}><boxGeometry args={[.05, .72, .015]} /></mesh>
      <mesh material={glow > 0 ? mA : mInk} position={[0, .66, .002]}><boxGeometry args={[.07, .1, .02]} /></mesh>
    </group>
    <mesh material={mC} position={[0, 0, .21]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.07, .07, .03, 24]} /></mesh>
  </group>;
}
