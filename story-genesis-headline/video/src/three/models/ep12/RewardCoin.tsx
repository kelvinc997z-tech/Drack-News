// RewardCoin: a thick gold coin stamped "50" on both faces, standing on a small dark stand, with five thin coins
// stacked beside it. progress spins it up from flat to standing; glow lights the stand ring green.
import React, { useMemo } from 'react';
import { chrome, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function RewardCoin({ size = 1, glow = 0, progress = 1, label = '50' }: ModelProps & { label?: string }) {
  const mGold = useMemo(() => chrome('#e3b55a', .2), []), mD = useMemo(() => chrome('#b88a35', .3), []), mK = useMemo(() => darkGloss('#22262b', .35), []), mG = useMemo(() => glowMat(GREEN, 1.2), []);
  return <group scale={size}>
    <mesh material={mK} position={[0, .08, 0]}><cylinderGeometry args={[1, 1.05, .16, 48]} /></mesh>
    <mesh material={glow > 0 ? mG : mD} position={[0, .17, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.98, .025, 10, 64]} /></mesh>
    <group position={[0, .2 + .95 * progress, 0]} rotation={[(1 - progress) * Math.PI / 2, progress * Math.PI * 2, 0]}>
      <mesh material={mGold} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.9, .9, .16, 64]} /></mesh>
      <mesh material={mD} position={[0, 0, .08]}><torusGeometry args={[.8, .03, 10, 64]} /></mesh>
      <mesh material={mD} position={[0, 0, -.08]}><torusGeometry args={[.8, .03, 10, 64]} /></mesh>
      <mesh geometry={textGeo(label, .62, .06)} material={mD} position={[0, 0, .08]} />
      <mesh geometry={textGeo(label, .62, .06)} material={mD} position={[0, 0, -.08]} rotation={[0, Math.PI, 0]} />
    </group>
    {Array.from({ length: 5 }, (_, i) => <mesh key={i} material={mGold} position={[1.45, .05 + i * .09, .3]}><cylinderGeometry args={[.35, .35, .08, 40]} /></mesh>)}
  </group>;
}
