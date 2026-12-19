// NoteSlip: a paper slip with three printed lines and a dark quill pen above it. progress slides the slip forward into
// a glass cube on the right (x 0 -> 1.6) while the quill writes; glow lights the quill tip green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, darkGloss, chrome, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function NoteSlip({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const mW = useMemo(() => gloss('#fbfbf9', .5), []), mInk = useMemo(() => darkGloss('#2a2d31', .5), []), mC = useMemo(() => chrome('#d6dade', .2), []), mG = useMemo(() => glowMat(GREEN, 1.2), []);
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .04, transmission: 1, thickness: .5, ior: 1.2, iridescence: 1, clearcoat: 1, envMapIntensity: 2.4,
    attenuationColor: new THREE.Color('#4f9fe0'), attenuationDistance: .7 }), []);
  const w = Math.min(1, progress * 2), x = Math.max(0, progress * 2 - 1) * 1.7;
  return <group scale={size}>
    <mesh material={mGlass} position={[1.9, .7, 0]}><boxGeometry args={[1.4, 1.4, 1.4]} /></mesh>
    <group position={[-.6 + x, .5, 0]} rotation={[-Math.PI / 2 + .25, 0, 0]}>
      <mesh material={mW}><boxGeometry args={[1.6, .9, .01]} /></mesh>
      {[0, 1, 2].map(i => <mesh key={i} material={mInk} position={[-.7 + (1.3 - i * .25) * w / 2, .25 - i * .22, .008]}><boxGeometry args={[(1.3 - i * .25) * w + .001, .05, .003]} /></mesh>)}
    </group>
    <group position={[-.6 + x - .55 + 1.3 * w, 1.15, .2]} rotation={[0, 0, -.6]} scale={x > .1 ? .001 : 1}>
      <mesh material={mInk} position={[0, .45, 0]}><cylinderGeometry args={[.045, .03, .9, 12]} /></mesh>
      <mesh material={glow > 0 ? mG : mC} position={[0, -.05, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[.045, .14, 12]} /></mesh>
    </group>
  </group>;
}
