// HardwareWallet: a crypto hardware wallet lying flat: a dark rounded stick with a small screen, two chrome buttons and a
// chrome cap at the USB end. glow > 0 lights the screen green (asset received); progress 0..1 slides the cap open.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function HardwareWallet({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(2.4, .3, .9, 6, .14), []); const cap = useMemo(() => new RoundedBoxGeometry(.6, .34, .94, 6, .14), []);
  const mB = useMat(material, () => darkGloss('#1b1d20', .3)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mS = useMemo(() => darkGloss('#08090a', .08), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    <mesh material={glow > 0 ? mA : mS} position={[-.15, .152, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.1, .5]} /></mesh>
    {[-1, 1].map(s => <mesh key={s} material={mC} position={[.7, .16, s * .2]}><cylinderGeometry args={[.09, .09, .04, 24]} /></mesh>)}
    <mesh geometry={cap} material={mC} position={[-1.2 - .45 * clamp01(progress), 0, 0]} />
  </group>;
}
