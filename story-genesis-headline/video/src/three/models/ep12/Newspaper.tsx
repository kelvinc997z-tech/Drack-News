// Newspaper: a generic folded broadsheet (no masthead) with a bold two-line headline in 3D type, columns of grey text and
// a photo box. progress unfolds the top half; glow underlines the headline green. lines = headline lines.
import React, { useMemo } from 'react';
import { gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function Newspaper({ size = 1, glow = 0, progress = 1, lines = ['CHANCELLOR ON BRINK OF', 'SECOND BAILOUT FOR BANKS'] }: ModelProps & { lines?: string[] }) {
  const mP = useMemo(() => gloss('#f1ede4', .7), []), mInk = useMemo(() => darkGloss('#1d1f22', .5), []), mGrey = useMemo(() => gloss('#b9b5ad', .7), []);
  const mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const a = (1 - progress) * Math.PI * .95;
  return <group scale={size}>
    <mesh material={mP} position={[0, -.75, 0]}><boxGeometry args={[2.4, 1.5, .02]} /></mesh>
    {Array.from({ length: 4 }, (_, c) => Array.from({ length: 7 }, (_, r) => <mesh key={c + '-' + r} material={mGrey} position={[-.85 + c * .57, -.2 - r * .18, .012]}><boxGeometry args={[.48, .05, .004]} /></mesh>))}
    <group rotation={[-a, 0, 0]}>
      <mesh material={mP} position={[0, .75, 0]}><boxGeometry args={[2.4, 1.5, .02]} /></mesh>
      <mesh material={mInk} position={[0, 1.38, .012]}><boxGeometry args={[2.2, .02, .004]} /></mesh>
      {lines.map((l, i) => <mesh key={i} geometry={textGeo(l, .13, .02)} material={mInk} position={[0, 1.15 - i * .22, .02]} />)}
      <mesh material={glow > 0 ? mG : mInk} position={[0, .78, .014]}><boxGeometry args={[2.1, .025, .004]} /></mesh>
      <mesh material={mGrey} position={[-.55, .38, .012]}><boxGeometry args={[1, .55, .004]} /></mesh>
      {Array.from({ length: 4 }, (_, r) => <mesh key={r} material={mGrey} position={[.6, .6 - r * .15, .012]}><boxGeometry args={[.9, .05, .004]} /></mesh>)}
    </group>
  </group>;
}
