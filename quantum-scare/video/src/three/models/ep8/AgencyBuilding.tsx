// AgencyBuilding: a white classical government building: stepped base, six columns, pediment and a flagpole (a government agency).
// glow > 0 lights the flag; progress 0..1 raises the flag up the pole.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function AgencyBuilding({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mW = useMat(material, () => gloss('#f1f1ef', .35)); const mD = useMemo(() => darkGloss('#2a2d31', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mF = useMemo(() => gloss('#9aa1a8', .35), []); const mC = useMemo(() => chrome('#d9dde1', .14), []);
  const pent = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1.25, 0); s.lineTo(1.25, 0); s.lineTo(0, .5); s.closePath(); return s; }, []);
  return <group scale={size}>
    {[0, 1, 2].map(i => <mesh key={i} material={mW} position={[0, .06 + i * .12, 0]}><boxGeometry args={[2.8 - i * .2, .12, 1.6 - i * .15]} /></mesh>)}
    {[-1, -.6, -.2, .2, .6, 1].map(x => <mesh key={x} material={mW} position={[x, .98, .45]}><cylinderGeometry args={[.09, .1, 1.2, 20]} /></mesh>)}
    <mesh material={mD} position={[0, .95, -.05]}><boxGeometry args={[2.1, 1.2, .8]} /></mesh>
    <mesh material={mW} position={[0, 1.65, .1]}><boxGeometry args={[2.6, .16, 1.3]} /></mesh>
    <mesh material={mW} position={[0, 1.73, .1]}><extrudeGeometry args={[pent, { depth: 1.2, bevelEnabled: false }]} /></mesh>
    <mesh material={mC} position={[0, 2.6, .1]}><cylinderGeometry args={[.02, .02, 1.3, 8]} /></mesh>
    <mesh material={glow > 0 ? mA : mF} position={[.22, 2.05 + clamp01(progress) * .95, .1]}><boxGeometry args={[.4, .24, .02]} /></mesh>
  </group>;
}
