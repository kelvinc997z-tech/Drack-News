// TearPad: a tear-off pad of white sheets on a dark backing, standing upright (one-time secrets: each sheet used once).
// progress 0..1 tears the top sheet off: it lifts, turns and flies up and away; glow > 0 lights a stripe on the top sheet; flutter (seconds) makes the top sheet's free edge wave.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function TearPad({ size = 1, material, glow = 0, progress = 0, flutter }: ModelProps & { flutter?: number }) {
  const mB = useMat(material, () => darkGloss('#202326', .4)); const mP = useMemo(() => gloss('#f7f7f5', .4), []); const mL = useMemo(() => gloss('#c8ccd0', .4), []);
  const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mC = useMemo(() => chrome('#e3e6ea', .12), []);
  const p = clamp01(progress), k = p * p;
  const sheet = (m: THREE.Material, stripe: boolean) => <group>
    <mesh material={m}><boxGeometry args={[1.4, 1.8, .012]} /></mesh>
    <mesh material={stripe ? mA : mL} position={[0, .62, .008]}><planeGeometry args={[1.1, .1]} /></mesh>
    {[.3, .1, -.1, -.3].map(y => <mesh key={y} material={mL} position={[0, y, .008]}><planeGeometry args={[1.0, .04]} /></mesh>)}
  </group>;
  return <group scale={size}>
    <mesh material={mB} position={[0, 0, -.12]}><boxGeometry args={[1.5, 2.0, .06]} /></mesh>
    {[0, 1, 2, 3, 4].map(i => <mesh key={i} material={mP} position={[0, -.02, -.08 + i * .016]}><boxGeometry args={[1.4, 1.8, .012]} /></mesh>)}
    <group position={[0, -.02, 0]}>{sheet(mP, false)}</group>
    <group position={[k * .8, -.02 + k * 2.4, .02 + k * .6]} rotation={[-k * .9 - (flutter === undefined ? 0 : .06 + .05 * Math.sin(flutter * 5)), k * .6, -k * .7]}>{p < 1 && sheet(mP, glow > 0)}</group>
    <mesh material={mC} position={[0, .98, -.04]}><boxGeometry args={[1.5, .14, .16]} /></mesh>
  </group>;
}
