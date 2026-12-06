// BalanceScale: a chrome balance on a dark base; a small coin sits in the left pan and a big white block in the right.
// progress -1..1 tilts the beam (1 = right pan down); glow > 0 lights the coin green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function BalanceScale({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e6e9ed', .12)); const mD = useMemo(() => darkGloss('#1b1d20', .35), []); const mW = useMemo(() => gloss('#f3f4f6', .26), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const blk = useMemo(() => new RoundedBoxGeometry(.6, .5, .6, 4, .06), []);
  const a = -.28 * Math.max(-1, Math.min(1, progress)), L = 1.2;
  const pan = (s: number, load: React.ReactNode) => { const x = s * L * Math.cos(a), y = 2.0 - s * L * Math.sin(a);
    return <group position={[x, y, 0]}>
      {[[.0, .3], [.3, -.15], [-.3, -.15]].map(([px, pz], i) => <mesh key={i} material={mD} position={[px / 2, -.4, pz / 2]}><cylinderGeometry args={[.008, .008, .8, 6]} /></mesh>)}
      <mesh material={mC} position={[0, -.8, 0]}><cylinderGeometry args={[.45, .38, .06, 48]} /></mesh>
      <group position={[0, -.77, 0]}>{load}</group>
    </group>; };
  return <group scale={size}>
    <mesh material={mD} position={[0, .06, 0]}><cylinderGeometry args={[.7, .75, .12, 48]} /></mesh>
    <mesh material={mC} position={[0, 1.05, 0]}><cylinderGeometry args={[.05, .07, 1.9, 24]} /></mesh>
    <mesh material={mC} position={[0, 2.0, 0]} rotation={[0, 0, a]}><boxGeometry args={[2.5, .07, .07]} /></mesh>
    <mesh material={mC} position={[0, 2.06, 0]}><sphereGeometry args={[.09, 20, 14]} /></mesh>
    {pan(-1, <mesh material={glow > 0 ? mA : mC} position={[0, .04, 0]}><cylinderGeometry args={[.13, .13, .05, 32]} /></mesh>)}
    {pan(1, <mesh geometry={blk} material={mW} position={[0, .25, 0]} />)}
  </group>;
}
