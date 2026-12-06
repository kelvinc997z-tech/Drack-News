// Safe: a glossy white strongbox with a chrome door, dial and handle. progress 0..1 swings the door open (1 = open).
// Inside sits a lit keyhole plate (the "lock" a quantum attacker would need to see); glow sets its brightness.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function Safe({ size = 1, material, glow = 1, progress = 0 }: ModelProps) {
  const box = useMemo(() => new RoundedBoxGeometry(2.0, 2.0, 1.8, 5, .16), []);
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mIn = useMemo(() => darkGloss('#141618', .5), []); const mA = useMemo(() => glowMat(GREEN, .3 + glow), [glow]);
  const mDial = useMemo(() => darkGloss('#22262a', .3), []);
  const open = Math.min(1, Math.max(0, progress)) * 1.9;
  return <group scale={size}>
    <mesh geometry={box} material={mB} />
    <mesh material={mIn} position={[0, 0, .86]}><boxGeometry args={[1.56, 1.56, .1]} /></mesh>
    <group position={[0, 0, .915]}>
      <mesh material={mA} rotation={[Math.PI / 2, 0, 0]} position={[0, .15, 0]}><cylinderGeometry args={[.18, .18, .01, 32]} /></mesh>
      <mesh material={mA} position={[0, -.13, 0]}><boxGeometry args={[.14, .42, .01]} /></mesh>
    </group>
    <group position={[-.8, 0, .93]} rotation={[0, -open, 0]}>
      <group position={[.8, 0, 0]}>
        <mesh material={mC}><boxGeometry args={[1.6, 1.6, .12]} /></mesh>
        <mesh material={mDial} position={[.15, .1, .08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.32, .32, .08, 48]} /></mesh>
        <mesh material={mC} position={[.15, .1, .13]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.1, .1, .05, 32]} /></mesh>
        <mesh material={mC} position={[.15, -.42, .1]}><boxGeometry args={[.5, .08, .08]} /></mesh>
      </group>
      {[.55, -.55].map(y => <mesh key={y} material={mC} position={[0, y, -.02]}><cylinderGeometry args={[.06, .06, .3, 16]} /></mesh>)}
    </group>
    {[-.75, .75].map(x => <mesh key={x} material={mC} position={[x, -1.06, .6]}><boxGeometry args={[.25, .12, .25]} /></mesh>)}
  </group>;
}
