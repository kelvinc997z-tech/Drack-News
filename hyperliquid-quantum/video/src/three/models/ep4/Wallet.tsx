// Wallet: a closed bifold wallet in chrome-edged dark leather style, lying on the floor, with a stitched seam and a clasp.
// glow > 0 lights the clasp green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Wallet({ size = 1, material, glow = 0 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(2.0, .32, 1.5, 6, .14), []);
  const mB = useMat(material, () => darkGloss('#1d2024', .45)); const mC = useMemo(() => chrome('#e6e9ed', .12), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const mS = useMemo(() => gloss('#8b9096', .5), []);
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    {[-1, 1].map(s => <mesh key={s} material={mS} position={[0, .163, s * .62]}><boxGeometry args={[1.76, .005, .02]} /></mesh>)}
    {[-1, 1].map(s => <mesh key={'v' + s} material={mS} position={[s * .88, .163, 0]}><boxGeometry args={[.02, .005, 1.24]} /></mesh>)}
    <mesh material={glow > 0 ? mA : mC} position={[.98, 0, 0]}><boxGeometry args={[.12, .2, .4]} /></mesh>
  </group>;
}
