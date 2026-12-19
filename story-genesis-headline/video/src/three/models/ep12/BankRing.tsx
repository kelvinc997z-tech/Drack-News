// BankRing: a classical white bank front (steps, four columns, pediment) with a red-and-white life ring.
// progress drops the life ring from above onto the front; glow lights the pediment edge green.
import React, { useMemo } from 'react';
import { gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function BankRing({ size = 1, glow = 0, progress = 1 }: ModelProps) {
  const mW = useMemo(() => gloss('#f2f3f5', .35), []), mK = useMemo(() => darkGloss('#2a2e33', .4), []), mR = useMemo(() => gloss('#d1452f', .3), []);
  const mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const e = 1 - Math.pow(1 - progress, 3), ry = 3.4 - 2.2 * e + Math.sin(progress * Math.PI) * .2;
  return <group scale={size}>
    {[0, 1, 2].map(i => <mesh key={i} material={mW} position={[0, .08 + i * .16, .3 - i * .12]}><boxGeometry args={[2.6 - i * .2, .16, 1.4 - i * .24]} /></mesh>)}
    <mesh material={mK} position={[0, 1.05, -.3]}><boxGeometry args={[1.9, 1.3, .2]} /></mesh>
    {[-.75, -.25, .25, .75].map(x => <mesh key={x} material={mW} position={[x, 1.05, .1]}><cylinderGeometry args={[.11, .13, 1.3, 24]} /></mesh>)}
    <mesh material={mW} position={[0, 1.78, 0]}><boxGeometry args={[2.2, .16, 1]} /></mesh>
    <mesh material={mW} position={[0, 1.985, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.3, .9, .5]}><cylinderGeometry args={[1, 1, 1, 3]} /></mesh>
    <mesh material={glow > 0 ? mG : mK} position={[0, 1.87, .51]}><boxGeometry args={[2.2, .03, .02]} /></mesh>
    <group position={[0, ry, .75]}>
      {Array.from({ length: 8 }, (_, i) => <mesh key={i} material={i % 2 ? mW : mR} rotation={[0, 0, i * Math.PI / 4]}><torusGeometry args={[.42, .13, 16, 12, Math.PI / 4]} /></mesh>)}
    </group>
  </group>;
}
