// MovingDolly: a chrome hand truck carrying a white crate stamped with a coin mark, rolling on two dark wheels.
// progress rolls it forward (x from -1 to 1, wheels turn); glow lights the coin mark green. tag shows a word on the crate side.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function MovingDolly({ size = 1, glow = 0, progress = 0, tag = 'MOVED' }: ModelProps & { tag?: string }) {
  const mC = useMemo(() => chrome('#d9dde1', .18), []), mW = useMemo(() => gloss('#f2f3f5', .35), []), mK = useMemo(() => darkGloss('#1d2024', .4), []);
  const mGold = useMemo(() => chrome('#e3b55a', .2), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  const x = -1 + 2 * progress, tilt = -.22;
  return <group scale={size} position={[x, 0, 0]}>
    {[-.45, .45].map(z => <mesh key={z} material={mK} position={[-.35, .3, z]} rotation={[Math.PI / 2, 0, -progress * 8]}><cylinderGeometry args={[.3, .3, .14, 32]} /></mesh>)}
    <group position={[-.35, .3, 0]} rotation={[0, 0, tilt]}>
      {[-.4, .4].map(z => <mesh key={z} material={mC} position={[-.1, 1.2, z]}><cylinderGeometry args={[.045, .045, 2.4, 12]} /></mesh>)}
      <mesh material={mC} position={[-.1, 2.4, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.045, .045, .9, 12]} /></mesh>
      <mesh material={mC} position={[.25, 0, 0]}><boxGeometry args={[.7, .05, .9]} /></mesh>
      <group position={[.45, .65, 0]}>
        <mesh material={mW}><boxGeometry args={[1.1, 1.2, 1]} /></mesh>
        <mesh material={glow > 0 ? mG : mGold} position={[.555, .15, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.28, .28, .02, 40]} /></mesh>
        <mesh geometry={textGeo(tag, .14, .02)} material={mK} position={[.565, -.35, 0]} rotation={[0, Math.PI / 2, 0]} />
      </group>
    </group>
  </group>;
}
