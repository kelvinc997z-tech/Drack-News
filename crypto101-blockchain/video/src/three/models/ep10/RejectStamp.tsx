// RejectStamp: a rubber stamp (wooden knob, dark handle, red pad) above a paper slip; progress presses it down and lifts it,
// leaving a red cross on the slip from halfway; glow lights a green rim on the knob.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function RejectStamp({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mW = useMemo(() => gloss('#a8743f', .45), []), mH = useMemo(() => darkGloss('#22262b', .3), []), mP = useMemo(() => gloss('#f5f2e9', .5), []);
  const mRed = useMemo(() => new THREE.MeshStandardMaterial({ color: '#b5281c', roughness: .6 }), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  const down = Math.sin(Math.PI * Math.min(1, progress * 1.6)), y = 1.6 - 1.25 * down, mark = progress > .32;
  return <group scale={size}>
    <mesh material={mP} position={[0, .03, 0]}><boxGeometry args={[2.2, .06, 1.5]} /></mesh>
    {mark && [1, -1].map(s => <mesh key={s} material={mRed} position={[0, .065, 0]} rotation={[-Math.PI / 2, 0, s * Math.PI / 4]}><planeGeometry args={[1.1, .16]} /></mesh>)}
    <group position={[0, y, 0]}>
      <mesh material={mRed} position={[0, .05, 0]}><boxGeometry args={[1.3, .1, .9]} /></mesh>
      <mesh material={mH} position={[0, .2, 0]}><boxGeometry args={[1.4, .2, 1]} /></mesh>
      <mesh material={mH} position={[0, .6, 0]}><cylinderGeometry args={[.13, .18, .6, 24]} /></mesh>
      <mesh material={mW} position={[0, 1.05, 0]}><sphereGeometry args={[.32, 32, 24]} /></mesh>
      <mesh material={glow > 0 ? mG : mH} position={[0, .92, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.27, .03, 10, 32]} /></mesh>
    </group>
  </group>;
}
