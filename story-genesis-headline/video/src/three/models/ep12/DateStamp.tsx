// DateStamp: a chrome-handled rubber date stamp over a white card. progress presses it down (0 up, .5 down, 1 lifted)
// and the printed date appears once it has touched; glow makes the print green. label = printed date.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function DateStamp({ size = 1, glow = 0, progress = 1, label = '03 JAN 2009' }: ModelProps & { label?: string }) {
  const mC = useMemo(() => chrome('#d6dade', .18), []), mW = useMemo(() => gloss('#f6f6f4', .45), []), mK = useMemo(() => darkGloss('#22262b', .4), []);
  const mInk = useMemo(() => darkGloss('#c0392b', .5), []), mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const down = progress < .5 ? progress * 2 : 2 - progress * 2, y = .35 + 1.1 * (1 - down);
  return <group scale={size}>
    <mesh material={mW} position={[0, .03, 0]}><boxGeometry args={[2.4, .06, 1.6]} /></mesh>
    {progress >= .5 && <mesh geometry={textGeo(label, .2, .005)} material={mInk} position={[0, .07, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
    <group position={[0, y, 0]}>
      <mesh material={mK} position={[0, -.18, 0]}><boxGeometry args={[1.9, .14, .6]} /></mesh>
      <mesh material={mC} position={[0, 0, 0]}><boxGeometry args={[1.95, .22, .65]} /></mesh>
      <mesh material={mC} position={[0, .45, 0]}><cylinderGeometry args={[.09, .12, .7, 20]} /></mesh>
      <mesh material={glow > 0 ? mG : mK} position={[0, .95, 0]}><sphereGeometry args={[.28, 32, 24]} /></mesh>
    </group>
  </group>;
}
