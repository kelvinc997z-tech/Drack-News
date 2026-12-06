// DeskCalendar: a tent calendar. Two leaning white boards, chrome binder rings along the top, a dark header band.
// progress 0..1 flips the front page over the top (1 = flipped). glow > 0 turns the header band green.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

const LEAN = .32;
export function DeskCalendar({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const board = useMemo(() => new RoundedBoxGeometry(2.2, 1.9, .08, 4, .03), []);
  const mB = useMat(material, () => gloss('#f4f5f7', .3)); const mP = useMemo(() => gloss('#fbfbfa', .45), []);
  const mC = useMemo(() => chrome('#e6e9ed', .12), []); const mH = useMemo(() => darkGloss('#1c1f22', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const page = (k: number, key: string, dz: number) => <group key={key} position={[0, .95, 0]} rotation={[-LEAN - k * (Math.PI - 2 * LEAN), 0, 0]}>
    <group position={[0, -.95, dz]}>
      <mesh material={mP}><boxGeometry args={[2.0, 1.8, .015]} /></mesh>
      <mesh material={glow > 0 ? mA : mH} position={[0, .62, .01]}><boxGeometry args={[2.0, .42, .012]} /></mesh>
      {[-.55, 0, .55].map(x => [-.15, -.5].map(y => <mesh key={x + ':' + y} material={mH} position={[x, y, .01]}><boxGeometry args={[.32, .2, .006]} /></mesh>))}
    </group>
  </group>;
  return <group scale={size}>
    <group position={[0, .95, 0]} rotation={[-LEAN, 0, 0]}><mesh geometry={board} material={mB} position={[0, -.95, 0]} /></group>
    <group position={[0, .95, 0]} rotation={[LEAN, 0, 0]}><mesh geometry={board} material={mB} position={[0, -.95, 0]} /></group>
    {page(0, 'under', .065)}
    {page(Math.min(1, Math.max(0, progress)), 'front', .09)}
    {[-.75, -.25, .25, .75].map(x => <mesh key={x} material={mC} position={[x, .97, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.11, .025, 10, 32]} /></mesh>)}
  </group>;
}
