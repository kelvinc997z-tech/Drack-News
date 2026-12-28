// Token coin: chrome disc, raised rim, an extruded B with two short strokes on each face (generic, not a logo copy).
// glow > 0 lights the rim. Extras: rot (spin, radians), tilt (towards camera).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { chrome, glow as glowMat, MINT, useMat } from '../materials';
import type { ModelProps } from './types';

const font = new FontLoader().parse(helvBold as any);

export function Coin({ size = 1, material, glow = 0, rot = 0, tilt = .25 }: ModelProps & { rot?: number; tilt?: number }) {
  const bGeo = useMemo(() => { const g = new TextGeometry('B', { font, size: .95, depth: .06, curveSegments: 6, bevelEnabled: true, bevelThickness: .015, bevelSize: .012, bevelSegments: 2 }); g.center(); return g; }, []);
  const m = useMat(material, () => chrome('#e4e8ec', .13)); const mFace = useMemo(() => chrome('#d9dde2', .3), []);
  const mDark = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#141619', roughness: .25, metalness: .2, clearcoat: 1, clearcoatRoughness: .08 }), []);
  const mGlow = useMemo(() => glowMat(MINT, 1.6), []);
  return <group rotation={[Math.PI / 2 - tilt, rot, 0]} scale={size}>
    <mesh material={m}><cylinderGeometry args={[1.25, 1.25, .2, 96]} /></mesh>
    <mesh material={glow > 0 ? mGlow : m} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.25, .07, 16, 96]} /></mesh>
    {[1, -1].map(sd => <group key={sd} rotation={[sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? 0 : Math.PI, 0]} position={[0, .101 * sd, 0]}>
      <mesh material={mDark} position={[0, 0, .002]}><circleGeometry args={[1.02, 96]} /></mesh>
      <mesh material={mFace} position={[0, 0, .004]}><ringGeometry args={[1.02, 1.08, 96]} /></mesh>
      <mesh geometry={bGeo} material={m} position={[.02, 0, .03]} />
      {[-.17, .13].map(x => <mesh key={x} material={m} position={[x, .6, .03]}><boxGeometry args={[.11, .26, .07]} /></mesh>)}
      {[-.17, .13].map(x => <mesh key={'b' + x} material={m} position={[x, -.6, .03]}><boxGeometry args={[.11, .26, .07]} /></mesh>)}
    </group>)}
  </group>;
}
