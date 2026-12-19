// AnonBust: an anonymous hooded bust in matte white with an empty dark face and a small key pendant.
// progress turns the bust toward camera; glow lights the pendant green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, darkGloss, chrome, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function AnonBust({ size = 1, glow = 0, progress = 1 }: ModelProps) {
  const mW = useMemo(() => gloss('#eef0f2', .55), []), mK = useMemo(() => darkGloss('#0f1113', .5), []), mC = useMemo(() => chrome('#d6dade', .2), []), mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const hood = useMemo(() => new THREE.LatheGeometry([[.001, 0], [.95, .05], [1.05, .5], [.9, 1.3], [.75, 1.9], [.45, 2.3], [.001, 2.42]].map(([r, h]) => new THREE.Vector2(r, h)), 48), []);
  return <group scale={size} rotation={[0, (1 - progress) * 1.2, 0]}>
    <mesh material={mK} position={[0, .1, 0]}><cylinderGeometry args={[1.1, 1.2, .2, 48]} /></mesh>
    <mesh geometry={hood} material={mW} position={[0, .2, 0]} />
    <mesh material={mK} position={[0, 1.72, .8]} scale={[.4, .5, .12]}><sphereGeometry args={[1, 32, 24]} /></mesh>
    <mesh material={mC} position={[0, 1.15, .86]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.09, .02, 8, 20]} /></mesh>
    <mesh material={glow > 0 ? mG : mC} position={[0, .95, .9]}><boxGeometry args={[.1, .28, .04]} /></mesh>
  </group>;
}
