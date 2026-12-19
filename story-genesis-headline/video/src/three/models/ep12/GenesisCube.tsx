// GenesisCube: a liquid-glass cube on a dark plinth with a raised "0" inside and a thin paper slip floating in its core.
// progress raises the cube off the plinth and fades the slip in; glow lights the 0 and the plinth edge green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function GenesisCube({ size = 1, glow = 0, progress = 1, slip = 1, tint = '#bfe6ff', depth = 1.6 }: ModelProps & { slip?: number; tint?: string; depth?: number }) {
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .04, transmission: 1, thickness: .35, ior: 1.15, iridescence: 1, iridescenceIOR: 1.4,
    clearcoat: 1, envMapIntensity: 2.4, attenuationColor: new THREE.Color(tint), attenuationDistance: depth }), [tint, depth]);
  const mK = useMemo(() => darkGloss('#22262b', .35), []), mW = useMemo(() => gloss('#f6f6f4', .5), []), mG = useMemo(() => glowMat(GREEN, 1.3), []);
  const mZ = useMemo(() => gloss('#e9ecef', .25), []);
  const y = .3 + .9 + .35 * progress;
  return <group scale={size}>
    <mesh material={mK} position={[0, .15, 0]}><boxGeometry args={[2.2, .3, 2.2]} /></mesh>
    <mesh material={glow > 0 ? mG : mZ} position={[0, .31, 0]}><boxGeometry args={[2.22, .02, 2.22]} /></mesh>
    <group position={[0, y, 0]}>
      <mesh material={mGlass}><boxGeometry args={[1.8, 1.8, 1.8]} /></mesh>
      <mesh geometry={textGeo('0', .9, .2)} material={glow > 0 ? mG : mZ} position={[0, .15, 0]} />
      <mesh material={mW} position={[0, -.45, .25]} rotation={[-.2, .1, 0]} scale={Math.max(slip, .001)}><boxGeometry args={[1.1, .26, .01]} /></mesh>
    </group>
  </group>;
}
