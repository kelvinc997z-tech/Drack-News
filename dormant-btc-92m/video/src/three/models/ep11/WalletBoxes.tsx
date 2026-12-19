// WalletBoxes: four small white lockboxes in a row, each with a hinged lid and a tag. progress opens the lids one after
// another (box i opens over progress i/4..(i+1)/4) and lifts a coin out; glow lights the opened boxes' tags green.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { clamp01 } from '../types';

export function WalletBoxes({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mW = useMemo(() => gloss('#f2f3f5', .3), []), mK = useMemo(() => darkGloss('#22262b', .35), []), mC = useMemo(() => chrome('#e4b85e', .2), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  return <group scale={size}>
    {[0, 1, 2, 3].map(i => {
      const k = clamp01(progress * 4 - i), x = -2.1 + i * 1.4;
      return <group key={i} position={[x, 0, 0]}>
        <mesh material={mW} position={[0, .4, 0]}><boxGeometry args={[1.1, .8, .9]} /></mesh>
        <mesh material={mK} position={[0, .79, 0]}><boxGeometry args={[.95, .02, .75]} /></mesh>
        <group position={[0, .8, -.45]} rotation={[-k * 1.9, 0, 0]}><mesh material={mW} position={[0, .04, .45]}><boxGeometry args={[1.12, .08, .92]} /></mesh></group>
        <mesh material={glow > 0 && k > .5 ? mG : mK} position={[0, .4, .46]}><boxGeometry args={[.5, .22, .02]} /></mesh>
        <mesh material={mC} position={[0, .7 + .7 * k, 0]} rotation={[Math.PI / 2, 0, k * 3]} scale={k > 0 ? 1 : .001}><cylinderGeometry args={[.28, .28, .06, 40]} /></mesh>
      </group>;
    })}
  </group>;
}
