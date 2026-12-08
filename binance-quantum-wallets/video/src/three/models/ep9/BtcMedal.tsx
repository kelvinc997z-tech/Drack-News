// BtcMedal: a round dark medal with a beaded orange edge and the Bitcoin logo (public domain) in white on an orange face.
// glow > 0 lights a thin green ring inside the edge; progress turns it about its vertical axis (1 = one turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const ORANGE = '#F7931A';
const font = new FontLoader().parse(helvBold as any);
export function BtcMedal({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const b = useMemo(() => { const g = new TextGeometry('B', { font, size: .85, depth: .05, curveSegments: 8, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 }); g.center(); return g; }, []);
  const mO = useMemo(() => new THREE.MeshLambertMaterial({ color: ORANGE, emissive: ORANGE, emissiveIntensity: .35 }), []);
  const mD = useMemo(() => darkGloss('#2a2d31', .3), []); const mW = useMemo(() => gloss('#ffffff', .25), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mD} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.15, 1.15, .26, 64]} /></mesh>
    {Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2; return <mesh key={i} material={mO} position={[Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.05, .05, .3, 10]} /></mesh>; })}
    {[1, -1].map(s => <group key={s} rotation={[0, s > 0 ? 0 : Math.PI, 0]} position={[0, 0, .131 * s]}>
      <mesh material={mO}><circleGeometry args={[.95, 64]} /></mesh>
      <mesh material={glow > 0 ? mA : mW} position={[0, 0, .003]}><ringGeometry args={[.99, 1.04, 64]} /></mesh>
      <group position={[0, 0, .03]} rotation={[0, 0, -14 * Math.PI / 180]}>
        <mesh geometry={b} material={mW} />
        {[-.13, .11].map(x => [.52, -.52].map(y => <mesh key={x + ':' + y} material={mW} position={[x, y, 0]}><boxGeometry args={[.08, .2, .074]} /></mesh>))}
      </group>
    </group>)}
  </group>;
}
