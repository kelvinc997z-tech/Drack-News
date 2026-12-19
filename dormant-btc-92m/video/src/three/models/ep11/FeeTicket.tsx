// FeeTicket: a small dark receipt printer feeding out a white paper slip with a printed price. progress feeds the slip
// out (0 = inside, 1 = fully out); label is the printed amount; glow lights the printer's status lamp green.
import React, { useMemo } from 'react';
import { gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function FeeTicket({ size = 1, glow = 0, progress = 1, label = '$11.54' }: ModelProps & { label?: string }) {
  const mK = useMemo(() => darkGloss('#22262b', .35), []), mW = useMemo(() => gloss('#fbfbf9', .5), []), mInk = useMemo(() => darkGloss('#2a2d31', .5), []);
  const mG = useMemo(() => glowMat(GREEN, 1.3), []), mOff = useMemo(() => gloss('#8a9097', .4), []);
  const L = 1.9 * progress;
  return <group scale={size}>
    <mesh material={mK} position={[0, .45, 0]}><boxGeometry args={[1.8, .9, 1.2]} /></mesh>
    <mesh material={mK} position={[0, .92, -.2]}><boxGeometry args={[1.5, .08, .7]} /></mesh>
    <mesh material={glow > 0 ? mG : mOff} position={[.65, .7, .61]}><sphereGeometry args={[.06, 16, 12]} /></mesh>
    <group position={[0, .9, .3]} rotation={[-.35, 0, 0]}>
      <group position={[0, L / 2, 0]}>
        <mesh material={mW}><boxGeometry args={[1.2, Math.max(L, .01), .01]} /></mesh>
        {progress > .55 && <mesh geometry={textGeo(label, .24, .01)} material={mInk} position={[0, L / 2 - .45, .01]} />}
        {progress > .3 && [0, 1, 2].map(i => <mesh key={i} material={mInk} position={[-.1 + (i % 2) * .1, L / 2 - .85 - i * .14, .008]}><boxGeometry args={[.8 - i * .15, .04, .003]} /></mesh>)}
        {progress > .2 && <mesh geometry={textGeo('NETWORK FEE', .09, .005)} material={mInk} position={[0, L / 2 - .17, .008]} />}
      </group>
    </group>
  </group>;
}
