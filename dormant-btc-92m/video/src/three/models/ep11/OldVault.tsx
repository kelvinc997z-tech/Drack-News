// OldVault: a heavy steel safe with a combination dial and a spoked handle; a thin dust layer sits on top.
// progress swings the door open (1 = about 100 degrees) and slides the dust off; glow lights the gold stack inside green.
import React, { useMemo } from 'react';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function OldVault({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMemo(() => darkGloss('#3a4048', .5), []), mC = useMemo(() => chrome('#d8dce0', .18), []), mI = useMemo(() => darkGloss('#14171a', .6), []);
  const mDust = useMemo(() => gloss('#b9b2a3', .9), []), mG = useMemo(() => glowMat(GREEN, 1.2), []), mGold = useMemo(() => chrome('#e3b55a', .22), []);
  const a = -progress * 1.75;
  return <group scale={size}>
    <mesh material={mB} position={[0, .1, 0]}><boxGeometry args={[2, .2, 1.6]} /></mesh>
    <mesh material={mB} position={[0, 1.9, 0]}><boxGeometry args={[2, .2, 1.6]} /></mesh>
    {[-.9, .9].map(x => <mesh key={x} material={mB} position={[x, 1, 0]}><boxGeometry args={[.2, 1.6, 1.6]} /></mesh>)}
    <mesh material={mB} position={[0, 1, -.7]}><boxGeometry args={[1.6, 1.6, .2]} /></mesh>
    <mesh material={mI} position={[0, 1, -.59]}><boxGeometry args={[1.58, 1.58, .02]} /></mesh>
    {[0, 1, 2].map(i => <mesh key={i} material={glow > 0 ? mG : mGold} position={[0, .3 + i * .2, .1]}><boxGeometry args={[1.1, .18, .7]} /></mesh>)}
    <mesh material={mDust} position={[0, 2.02, 0]} scale={progress > .45 ? .001 : 1 - progress}><boxGeometry args={[1.96, .04, 1.56]} /></mesh>
    {[-.9, .9].map(x => <mesh key={'f' + x} material={mC} position={[x, -.04, x > 0 ? .6 : -.6]}><cylinderGeometry args={[.1, .12, .08, 16]} /></mesh>)}
    <group position={[-.8, 1, .82]} rotation={[0, a, 0]}>
      <group position={[.8, 0, 0]}>
        <mesh material={mB}><boxGeometry args={[1.6, 1.6, .16]} /></mesh>
        <mesh material={mC} position={[0, .2, .09]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.32, .32, .06, 48]} /></mesh>
        <mesh material={mI} position={[0, .2, .125]} rotation={[Math.PI / 2, progress * 6, 0]}><cylinderGeometry args={[.22, .22, .03, 32]} /></mesh>
        {Array.from({ length: 12 }, (_, i) => { const t = i / 12 * Math.PI * 2; return <mesh key={i} material={mC} position={[Math.sin(t) * .27, .2 + Math.cos(t) * .27, .13]}><boxGeometry args={[.02, .05, .01]} /></mesh>; })}
        <group position={[0, -.42, .12]} rotation={[0, 0, progress * 1.6]}>
          {[0, 1, 2].map(i => <mesh key={i} material={mC} rotation={[0, 0, i * Math.PI / 3]}><boxGeometry args={[.5, .05, .05]} /></mesh>)}
          <mesh material={mC} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.07, .07, .08, 20]} /></mesh>
        </group>
        {[-.55, .55].map(y => <mesh key={y} material={mC} position={[-.82, y, 0]}><cylinderGeometry args={[.05, .05, .3, 12]} /></mesh>)}
      </group>
    </group>
  </group>;
}
