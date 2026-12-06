// Pen: a fountain pen writing a signature stroke. Dark glossy barrel, chrome grip and clip, a chrome nib, and a green
// stroke on the writing plane. progress 0..1 = how much of the stroke is written; the nib sits at the stroke's end.
// glow 0..1 sets the stroke's brightness (0 = an ink-dark stroke).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

const PATH = new THREE.CatmullRomCurve3([[-1.3, -.1], [-1.0, .25], [-.75, -.2], [-.45, .3], [-.2, -.15], [.1, .2], [.35, -.1], [.7, .15], [1.0, -.05], [1.3, .05]]
  .map(([x, y]) => new THREE.Vector3(x, y, 0)));
export function Pen({ size = 1, material, glow = 1, progress = 1 }: ModelProps) {
  const stroke = useMemo(() => new THREE.TubeGeometry(PATH, 200, .035, 8, false), []);
  const mBar = useMat(material, () => darkGloss('#17191c', .25)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mS = useMemo(() => glow > 0 ? glowMat(GREEN, glow) : darkGloss('#1a1c1f', .5), [glow > 0, glow]);
  const p = Math.min(1, Math.max(0, progress)); stroke.setDrawRange(0, Math.round(stroke.index!.count * p / 6) * 6);
  const tip = PATH.getPointAt(Math.max(.001, p));
  return <group scale={size}>
    <mesh geometry={stroke} material={mS} />
    <group position={[tip.x, tip.y, .02]} rotation={[0, 0, -.65]}>
      <group position={[0, 0, 0]} rotation={[.45, 0, 0]}>
        <mesh material={mC} position={[0, .18, 0]}><coneGeometry args={[.09, .36, 24]} /></mesh>
        <mesh material={mC} position={[0, .5, 0]} rotation={[Math.PI, 0, 0]}><cylinderGeometry args={[.1, .13, .3, 32]} /></mesh>
        <mesh material={mBar} position={[0, 1.25, 0]}><cylinderGeometry args={[.15, .14, 1.2, 32]} /></mesh>
        <mesh material={mC} position={[0, 1.88, 0]}><cylinderGeometry args={[.15, .15, .06, 32]} /></mesh>
        <mesh material={mBar} position={[0, 2.08, 0]}><sphereGeometry args={[.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh material={mC} position={[0, 1.6, .17]}><boxGeometry args={[.05, .7, .03]} /></mesh>
      </group>
    </group>
  </group>;
}
