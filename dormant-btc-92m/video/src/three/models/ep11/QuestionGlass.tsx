// QuestionGlass: a large clear, iridescent glass question mark standing on a dark disc. progress rises and turns it into
// place; glow lights a ring under the disc green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';
import { textGeo } from './text';

export function QuestionGlass({ size = 1, glow = 0, progress = 1, tint = '#bfe6ff' }: ModelProps & { tint?: string }) {
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .03, transmission: 1, thickness: .8, ior: 1.35, iridescence: 1, iridescenceIOR: 1.4,
    clearcoat: 1, envMapIntensity: 2.5, attenuationColor: new THREE.Color(tint), attenuationDistance: 1.2 }), [tint]);
  const mK = useMemo(() => darkGloss('#22262b', .35), []), mG = useMemo(() => glowMat(GREEN, 1.2), []), mOff = useMemo(() => darkGloss('#3b4046', .4), []);
  return <group scale={size}>
    <mesh material={mK} position={[0, .08, 0]}><cylinderGeometry args={[1.1, 1.2, .16, 64]} /></mesh>
    <mesh material={glow > 0 ? mG : mOff} position={[0, .17, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.05, .03, 12, 64]} /></mesh>
    <mesh geometry={textGeo('?', 2.2, .5)} material={mGlass} position={[0, .2 + 1.25 * progress, 0]} rotation={[0, (1 - progress) * 2.5, 0]} />
  </group>;
}
