// Key: ring bow, shaft, two bits. progress = how much of the key exists along its length (it "builds" from the bow);
// glow > 0 makes the whole key green.
import React from 'react';
import { chrome, glow as glowMat, GREEN, useMat } from '../materials';
import type { ModelProps } from './types';

export function Key({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const m = useMat(material, () => (glow > 0 ? glowMat(GREEN, 1.0) : chrome('#e6e9ec', .14)), [glow > 0]);
  return <group scale={[progress, 1, 1]}><group scale={size}>
    <mesh material={m}><torusGeometry args={[.42, .12, 20, 64]} /></mesh>
    <mesh material={m} position={[1.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.09, .09, 1.5, 20]} /></mesh>
    {[1.45, 1.75].map(x => <mesh key={x} material={m} position={[x, -.2, 0]}><boxGeometry args={[.12, .3, .1]} /></mesh>)}
  </group></group>;
}
