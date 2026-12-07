// HexBitcoin: a thick hexagonal token with the Bitcoin logo (public domain) in white on an orange face and a dark bevelled edge.
// glow > 0 lights a thin green hexagon inset on the face; progress turns it about its vertical axis (1 = one turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const ORANGE = '#F7931A';
const font = new FontLoader().parse(helvBold as any);
export function HexBitcoin({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const b = useMemo(() => { const g = new TextGeometry('B', { font, size: .9, depth: .05, curveSegments: 8, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 }); g.center(); return g; }, []);
  const mO = useMemo(() => new THREE.MeshLambertMaterial({ color: ORANGE, emissive: ORANGE, emissiveIntensity: .35 }), []);
  const mD = useMemo(() => darkGloss('#25282c', .3), []); const mW = useMemo(() => gloss('#ffffff', .25), []); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mD} rotation={[Math.PI / 2, Math.PI / 6, 0]}><cylinderGeometry args={[1.2, 1.2, .3, 6]} /></mesh>
    {[1, -1].map(s => <group key={s} rotation={[0, s > 0 ? 0 : Math.PI, 0]} position={[0, 0, .151 * s]}>
      <mesh material={mO} rotation={[0, 0, Math.PI / 6]}><circleGeometry args={[1.08, 6]} /></mesh>
      <mesh material={glow > 0 ? mA : mW} rotation={[0, 0, Math.PI / 6]} position={[0, 0, .003]}><ringGeometry args={[.92, .98, 6]} /></mesh>
      <group position={[0, 0, .03]} rotation={[0, 0, -14 * Math.PI / 180]}>
        <mesh geometry={b} material={mW} />
        {[-.14, .12].map(x => [.57, -.57].map(y => <mesh key={x + ':' + y} material={mW} position={[x, y, 0]}><boxGeometry args={[.09, .22, .074]} /></mesh>))}
      </group>
    </group>)}
  </group>;
}
