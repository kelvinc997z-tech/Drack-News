// ValueTower: two white plinths side by side, a short gold bar on the left and a tall glass-and-gold tower on the right.
// solo shows only the left plinth and bar. low (0..1) sets how much of the small bar shows; progress raises the tall tower; glow lights the tower's top cap green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, chrome, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function ValueTower({ size = 1, glow = 0, progress = 0, low = 1, solo = false }: ModelProps & { low?: number; solo?: boolean }) {
  const mW = useMemo(() => gloss('#f2f3f5', .3), []), mGold = useMemo(() => chrome('#e2b45a', .2), []), mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .05, transmission: 1, thickness: .5, ior: 1.35, iridescence: .8, clearcoat: 1, envMapIntensity: 2, attenuationColor: new THREE.Color('#e8c47a'), attenuationDistance: 1.2 }), []);
  const h = .05 + 3.2 * progress, l = .12 * low + .001;
  return <group scale={size}>
    <mesh material={mW} position={[-1, .1, 0]}><boxGeometry args={[1, .2, 1]} /></mesh>
    {!solo && <>
    <mesh material={mW} position={[1, .1, 0]}><boxGeometry args={[1.2, .2, 1.2]} /></mesh>
    <mesh material={mGold} position={[-1, .2 + l / 2, 0]}><boxGeometry args={[.6, l, .6]} /></mesh>
    <mesh material={mGlass} position={[1, .2 + h / 2, 0]}><boxGeometry args={[.9, h, .9]} /></mesh>
    <mesh material={mGold} position={[1, .2 + h * .45 / 2, 0]}><boxGeometry args={[.6, h * .45, .6]} /></mesh>
    <mesh material={glow > 0 ? mG : mGold} position={[1, .22 + h, 0]}><boxGeometry args={[.95, .06, .95]} /></mesh></>}
  </group>;
}
