// FishHook: a chrome fishing hook on a thin line from above (phishing). The line runs up out of frame.
// progress 0..1 lowers the hook by 1.2 (1 = fully down); glow > 0 makes the line green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

const HOOK = new THREE.CatmullRomCurve3([[0, .6, 0], [0, -.2, 0], [0, -.5, 0], [-.12, -.72, 0], [-.35, -.75, 0], [-.48, -.55, 0], [-.45, -.35, 0]].map(([a, b, c]) => new THREE.Vector3(a, b, c)));
export function FishHook({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const hook = useMemo(() => new THREE.TubeGeometry(HOOK, 80, .045, 12, false), []);
  const mC = useMat(material, () => chrome('#e6e9ed', .1)); const mL = useMemo(() => gloss('#9aa0a6', .5), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const y = 1.2 * (1 - clamp01(progress));
  return <group scale={size} position={[0, y, 0]}>
    <mesh geometry={hook} material={mC} />
    <mesh material={mC} position={[0, .66, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.08, .025, 8, 24]} /></mesh>
    <mesh material={mC} position={[-.45, -.33, 0]} rotation={[0, 0, .6]}><coneGeometry args={[.07, .16, 12]} /></mesh>
    <mesh material={glow > 0 ? mA : mL} position={[0, 3.2, 0]}><cylinderGeometry args={[.012, .012, 5, 6]} /></mesh>
  </group>;
}
