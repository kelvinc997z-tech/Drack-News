// IdBadge: an upright licence card with a chrome clip, a photo square and printed lines (a licensed firm).
// glow > 0 lights a stripe across the top of the card green; progress 0..1 gives a slight turn toward the camera.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function IdBadge({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const card = useMemo(() => new RoundedBoxGeometry(1.2, 1.7, .06, 4, .08), []);
  const mB = useMat(material, () => gloss('#f5f6f7', .28)); const mP = useMemo(() => gloss('#c3c7cb', .4), []); const mC = useMemo(() => chrome('#e3e6ea', .12), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mD = useMemo(() => darkGloss('#2a2d31', .4), []);
  return <group scale={size} rotation={[0, (1 - clamp01(progress)) * .6, 0]}>
    <mesh geometry={card} material={mB} />
    <mesh material={glow > 0 ? mA : mD} position={[0, .64, .032]}><planeGeometry args={[1.12, .16]} /></mesh>
    <mesh material={mP} position={[0, .18, .032]}><planeGeometry args={[.56, .56]} /></mesh>
    {[-.3, -.45, -.6].map((y, i) => <mesh key={i} material={mP} position={[0, y, .032]}><planeGeometry args={[i === 1 ? .6 : .85, .06]} /></mesh>)}
    <mesh material={mC} position={[0, .95, 0]}><boxGeometry args={[.36, .2, .1]} /></mesh>
  </group>;
}
