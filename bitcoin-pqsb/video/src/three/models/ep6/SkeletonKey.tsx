// SkeletonKey: an ornate chrome key lying along the x axis, ring bow at the left and two bits at the right end (a private key).
// glow > 0 lights the bow ring green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function SkeletonKey({ size = 1, material, glow = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e9ecef', .12)); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <mesh material={glow > 0 ? mA : mC} position={[-1.0, 0, 0]}><torusGeometry args={[.36, .08, 16, 48]} /></mesh>
    <mesh material={mC} position={[-1.0, 0, 0]}><torusGeometry args={[.16, .04, 12, 32]} /></mesh>
    <mesh material={mC} position={[.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.07, .07, 1.7, 24]} /></mesh>
    {[-.55, -.4].map(x => <mesh key={x} material={mC} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.11, .11, .06, 24]} /></mesh>)}
    <mesh material={mC} position={[.82, -.2, 0]}><boxGeometry args={[.12, .34, .08]} /></mesh>
    <mesh material={mC} position={[.62, -.15, 0]}><boxGeometry args={[.12, .24, .08]} /></mesh>
  </group>;
}
