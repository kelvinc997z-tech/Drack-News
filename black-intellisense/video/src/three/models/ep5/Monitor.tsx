// Monitor: a trading screen on a stand, chrome frame, dark glass, four quote columns side by side.
// progress 0..1 raises the columns; glow > 0 lights the best column (the third) green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Monitor({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const frame = useMemo(() => new RoundedBoxGeometry(2.6, 1.6, .12, 4, .06), []);
  const mF = useMat(material, () => chrome('#dfe3e7', .14)); const mG = useMemo(() => darkGloss('#0f1113', .12), []); const mL = useMemo(() => gloss('#d9dcdf', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const H = [.55, .8, .95, .7], p = clamp01(progress);
  return <group scale={size}>
    <mesh geometry={frame} material={mF} position={[0, 1.3, 0]} />
    <mesh material={mG} position={[0, 1.3, .062]}><planeGeometry args={[2.44, 1.44]} /></mesh>
    {H.map((h, i) => { const hh = Math.max(.01, h * p); return <mesh key={i} material={glow > 0 && i === 2 ? mA : mL} position={[-.84 + i * .56, .72 + hh / 2, .07]}><planeGeometry args={[.36, hh]} /></mesh>; })}
    <mesh material={mF} position={[0, .25, -.05]}><boxGeometry args={[.16, .5, .08]} /></mesh>
    <mesh material={mF} position={[0, .02, 0]}><boxGeometry args={[.9, .04, .5]} /></mesh>
  </group>;
}
