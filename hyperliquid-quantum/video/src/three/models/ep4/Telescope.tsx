// Telescope: a white tube with chrome bands on a dark tripod, tilted up; aim (radians) turns it about the vertical axis.
// glow > 0 lights the lens ring green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Telescope({ size = 1, material, glow = 0, aim = 0 }: ModelProps & { aim?: number }) {
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mD = useMemo(() => darkGloss('#1a1c1f', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    {[0, 1, 2].map(i => { const a = i * Math.PI * 2 / 3; return <mesh key={i} material={mD} position={[Math.sin(a) * .35, -.75, Math.cos(a) * .35]} rotation={[Math.cos(a) * .4, 0, -Math.sin(a) * .4]}><cylinderGeometry args={[.04, .04, 1.5, 12]} /></mesh>; })}
    <group rotation={[0, aim, 0]}>
      <group rotation={[0, 0, -1.1]}>
        <mesh material={mB} position={[0, .2, 0]}><cylinderGeometry args={[.22, .26, 1.8, 40]} /></mesh>
        <mesh material={mB} position={[0, -.85, 0]}><cylinderGeometry args={[.13, .15, .5, 32]} /></mesh>
        {[.85, -.3].map(y => <mesh key={y} material={mC} position={[0, y, 0]}><cylinderGeometry args={[.25, .25, .08, 40]} /></mesh>)}
        <mesh material={glow > 0 ? mA : mC} position={[0, 1.12, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.22, .035, 10, 40]} /></mesh>
      </group>
    </group>
  </group>;
}
