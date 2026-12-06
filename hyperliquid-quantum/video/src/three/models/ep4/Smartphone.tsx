// Smartphone: a phone standing upright, chrome frame, dark glass, a light post card on the screen (text is added in 2D).
// glow > 0 outlines the post card green. progress 0..1 slides the card up into place.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Smartphone({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(1.2, 2.4, .12, 6, .16), []);
  const mF = useMat(material, () => chrome('#dfe3e7', .14)); const mG = useMemo(() => darkGloss('#0f1113', .12), []);
  const mCard = useMemo(() => gloss('#f4f5f7', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mL = useMemo(() => gloss('#c9cdd1', .4), []);
  const y = -.35 * (1 - clamp01(progress));
  return <group scale={size}>
    <mesh geometry={body} material={mF} />
    <mesh material={mG} position={[0, 0, .062]}><planeGeometry args={[1.08, 2.26]} /></mesh>
    <mesh material={mG} position={[0, 1.02, .07]}><boxGeometry args={[.3, .07, .01]} /></mesh>
    <group position={[0, .2 + y, .066]}>
      {glow > 0 && <mesh material={mA} position={[0, 0, -.001]}><planeGeometry args={[.96, .86]} /></mesh>}
      <mesh material={mCard} position={[0, 0, .001]}><planeGeometry args={[.9, .8]} /></mesh>
      <mesh material={mL} position={[-.28, .26, .003]}><circleGeometry args={[.08, 24]} /></mesh>
      {[.26, .06, -.1, -.26].map((yy, i) => <mesh key={i} material={mL} position={[i ? -.05 : .02, yy, .003]}><planeGeometry args={[i ? .7 : .42, .06]} /></mesh>)}
    </group>
  </group>;
}
