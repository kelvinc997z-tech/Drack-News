// FrostBox: a dark chest freezer with frost crystals on its glass lid (cold storage).
// progress 0..1 lifts the lid off to the side-up; glow > 0 lights a green strip along the front.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function FrostBox({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => darkGloss('#202327', .35)); const mC = useMemo(() => chrome('#dfe3e7', .12), []);
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dff3f8', transmission: .8, roughness: .2, thickness: .1, transparent: true, opacity: .55 }), []);
  const mI = useMemo(() => gloss('#eef8fb', .15), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const p = clamp01(progress);
  return <group scale={size}>
    <mesh material={mB} position={[0, .45, 0]}><boxGeometry args={[2.2, .9, 1.2]} /></mesh>
    <mesh material={glow > 0 ? mA : mC} position={[0, .45, .61]}><boxGeometry args={[1.6, .05, .02]} /></mesh>
    {[-1, 1].map(x => <mesh key={x} material={mC} position={[x * .95, .1, .5]}><cylinderGeometry args={[.08, .08, .2, 16]} /></mesh>)}
    <group position={[0, .9, -.6]} rotation={[-p * 1.25, 0, 0]}><group position={[0, .04, .6]}>
      <mesh material={mC}><boxGeometry args={[2.24, .08, 1.24]} /></mesh>
      <mesh material={mG} position={[0, .06, 0]}><boxGeometry args={[2.0, .04, 1.0]} /></mesh>
      {[[-.7, .25, .3], [-.2, .35, -.1], [.4, .3, .25], [.75, .22, -.2], [.1, .4, .3]].map(([x, h, z], i) => <mesh key={i} material={mI} position={[x, .08 + h / 2, z]}><coneGeometry args={[.07, h, 6]} /></mesh>)}
    </group></group>
  </group>;
}
