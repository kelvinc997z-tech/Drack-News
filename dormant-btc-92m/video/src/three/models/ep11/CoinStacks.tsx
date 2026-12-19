// CoinStacks: a tall stack of gold coins on a white tray; progress slides a smaller stack off the top along a glass rail
// to a second, empty tray on the right. glow lights the destination tray's rim green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, chrome, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function CoinStacks({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mW = useMemo(() => gloss('#f2f3f5', .3), []), mGold = useMemo(() => chrome('#e3b55a', .2), []), mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const mRim = useMemo(() => chrome('#d9dde1', .18), []);
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .05, transmission: 1, thickness: .2, clearcoat: 1, envMapIntensity: 2 }), []);
  const coin = (k: number, y: number) => <mesh key={k} material={mGold} position={[0, y, 0]}><cylinderGeometry args={[.42, .42, .09, 40]} /></mesh>;
  const e = progress < .5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
  const x = -1.2 + 2.4 * e, lift = Math.sin(Math.PI * progress) * .6, base = 1.25 + (.3 - 1.25) * e;
  return <group scale={size}>
    {[-1.2, 1.2].map((tx, i) => <group key={tx} position={[tx, 0, 0]}>
      <mesh material={mW} position={[0, .06, 0]}><cylinderGeometry args={[.7, .75, .12, 48]} /></mesh>
      <mesh material={i && glow > 0 ? mG : mRim} position={[0, .13, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.7, .025, 10, 48]} /></mesh>
    </group>)}
    <group position={[-1.2, 0, 0]}>{Array.from({ length: 11 }, (_, i) => coin(i, .17 + i * .095))}</group>
    <group position={[x, base + lift - .17, 0]}>{Array.from({ length: 5 }, (_, i) => coin(i, .17 + i * .095))}</group>
  </group>;
}
