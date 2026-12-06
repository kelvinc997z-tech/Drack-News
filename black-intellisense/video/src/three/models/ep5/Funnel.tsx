// Funnel: three feed pipes drop small coins into one chrome funnel; a single coin leaves the spout (many feeds, one price).
// progress drives the drops (any value, it loops each 1.0); glow > 0 makes the output coin green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Funnel({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e8ebee', .12)); const mP = useMemo(() => gloss('#f2f3f5', .3), []); const mD = useMemo(() => darkGloss('#2a2d31', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  useMemo(() => { (mC as THREE.MeshStandardMaterial).side = THREE.DoubleSide; }, [mC]);
  const pipes: [number, number][] = [[-1.0, .5], [0, .7], [1.0, .5]];
  return <group scale={size}>
    <mesh material={mC} position={[0, .3, 0]}><cylinderGeometry args={[1.0, .16, 1.1, 64, 1, true]} /></mesh>
    <mesh material={mC} position={[0, -.5, 0]}><cylinderGeometry args={[.16, .16, .5, 32, 1, true]} /></mesh>
    {pipes.map(([x, h], i) => <group key={i}>
      <mesh material={mP} position={[x * 1.1, 1.3 + h * .5, 0]} rotation={[0, 0, x * -.35]}><cylinderGeometry args={[.12, .12, h + .4, 24]} /></mesh>
      {progress > 0 && (() => { const f = (progress * 1.5 + i / 3) % 1; return <mesh material={mD} position={[x * .9 * (1 - f), 1.2 - f * 1.0, 0]} rotation={[Math.PI / 2, f * 3, 0]}><cylinderGeometry args={[.13, .13, .04, 24]} /></mesh>; })()}
    </group>)}
    {progress > 0 && (() => { const f = (progress * 1.5) % 1; return <mesh material={glow > 0 ? mA : mD} position={[0, -.85 - f * .5, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.16, .16, .05, 28]} /></mesh>; })()}
  </group>;
}
