// NodeTower: a validator node as a slim server tower. Glossy white case, dark front with three drive slots and an LED strip.
// glow 0..1 lights the LED strip green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function NodeTower({ size = 1, material, glow = 0 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(.8, 2.0, .9, 5, .08), []);
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mD = useMemo(() => darkGloss('#17191c', .3), []);
  const mC = useMemo(() => chrome('#cfd4d9', .25), []); const mA = useMemo(() => glowMat(GREEN, .3 + glow), [glow]);
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    <mesh material={mD} position={[0, 0, .452]}><planeGeometry args={[.64, 1.8]} /></mesh>
    {[.55, .25, -.05].map(y => <mesh key={y} material={mC} position={[0, y, .46]}><boxGeometry args={[.5, .12, .02]} /></mesh>)}
    <mesh material={glow > 0 ? mA : mC} position={[0, -.6, .46]}><boxGeometry args={[.5, .05, .02]} /></mesh>
  </group>;
}
