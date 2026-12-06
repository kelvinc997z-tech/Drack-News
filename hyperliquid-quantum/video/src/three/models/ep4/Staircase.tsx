// Staircase: two broad glossy steps (testnet, then mainnet), with chrome nosing on each tread.
// glow > 0 puts a green edge on the step named by lit (0 or 1).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Staircase({ size = 1, material, glow = 0, lit = 0 }: ModelProps & { lit?: number }) {
  const s1 = useMemo(() => new RoundedBoxGeometry(2.4, .5, 1.2, 4, .05), []); const s2 = useMemo(() => new RoundedBoxGeometry(2.4, 1.0, 1.2, 4, .05), []);
  const mB = useMat(material, () => gloss('#f2f3f5', .26)); const mC = useMemo(() => chrome('#e6e9ed', .12), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <mesh geometry={s1} material={mB} position={[-1.2, .25, 0]} />
    <mesh geometry={s2} material={mB} position={[1.2, .5, 0]} />
    <mesh material={glow > 0 && lit === 0 ? mA : mC} position={[-1.2, .5, .6]}><boxGeometry args={[2.4, .04, .04]} /></mesh>
    <mesh material={glow > 0 && lit === 1 ? mA : mC} position={[1.2, 1.0, .6]}><boxGeometry args={[2.4, .04, .04]} /></mesh>
  </group>;
}
