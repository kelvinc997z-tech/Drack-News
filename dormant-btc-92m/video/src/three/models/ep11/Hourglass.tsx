// Hourglass: a clear glass hourglass in a dark wood-tone frame with sand flowing from the top bulb to the bottom.
// progress moves the sand (0 = all on top, 1 = all below); glow tints the sand green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { darkGloss, chrome, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function Hourglass({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .04, transmission: 1, thickness: .3, ior: 1.4, clearcoat: 1, envMapIntensity: 2, iridescence: .6 }), []);
  const mF = useMemo(() => darkGloss('#2b2f35', .4), []), mPin = useMemo(() => chrome('#d6dade', .2), []);
  const mS = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e8c07a', roughness: .8 }), []), mG = useMemo(() => glowMat(GREEN, 1), []);
  const bulb = useMemo(() => new THREE.LatheGeometry([0, .45, .62, .6, .45, .25, .06].map((r, i) => new THREE.Vector2(Math.max(r, .001), i * .14)), 48), []);
  const s = glow > 0 ? mG : mS, top = 1 - progress, bot = progress;
  return <group scale={size}>
    {[-1, 1].map(y => <mesh key={y} material={mF} position={[0, 1.08 + y * 1.08, 0]}><cylinderGeometry args={[.85, .85, .14, 48]} /></mesh>)}
    {[0, 1, 2].map(i => { const a = i / 3 * Math.PI * 2; return <mesh key={i} material={mPin} position={[Math.sin(a) * .72, 1.08, Math.cos(a) * .72]}><cylinderGeometry args={[.04, .04, 2.1, 12]} /></mesh>; })}
    <mesh geometry={bulb} material={mGlass} position={[0, .2, 0]} />
    <mesh geometry={bulb} material={mGlass} position={[0, 1.96, 0]} rotation={[Math.PI, 0, 0]} />
    <mesh material={s} position={[0, .2 + .2 * bot, 0]} scale={[1, Math.max(bot, .01), 1]}><cylinderGeometry args={[.4, .52, .4, 32]} /></mesh>
    <mesh material={s} position={[0, 1.42 + .18 * top, 0]} scale={[top * .9 + .1, Math.max(top, .01), top * .9 + .1]}><cylinderGeometry args={[.5, .12, .5, 32]} /></mesh>
    {progress > 0 && progress < 1 && <mesh material={s} position={[0, .9, 0]}><cylinderGeometry args={[.015, .015, .9, 8]} /></mesh>}
  </group>;
}
