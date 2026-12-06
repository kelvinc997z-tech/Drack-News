// Envelope: a sealed white envelope with a dark flap line and a round seal (a signed transaction on its way).
// glow > 0 lights the seal green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Envelope({ size = 1, material, glow = 0 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(1.8, 1.1, .08, 3, .03), []);
  const mB = useMat(material, () => gloss('#f5f6f7', .3)); const mL = useMemo(() => gloss('#c3c7cb', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mD = useMemo(() => darkGloss('#2a2d31', .4), []);
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    {[-1, 1].map(s => <mesh key={s} material={mL} position={[s * .45, .2, .042]} rotation={[0, 0, s * .55]}><planeGeometry args={[1.06, .03]} /></mesh>)}
    <mesh material={glow > 0 ? mA : mD} position={[0, -.05, .05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.13, .13, .03, 32]} /></mesh>
  </group>;
}
