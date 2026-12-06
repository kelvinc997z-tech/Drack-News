// BitcoinChip: a thick Bitcoin coin in casino-chip style, upright: the Bitcoin logo (public domain) on an orange face,
// with white edge inlays around the rim. glow > 0 lights a green ring on the face. progress turns it (1 = one turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export const BITCOIN_ORANGE = '#F7931A';
const font = new FontLoader().parse(helvBold as any);
export function BitcoinChip({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const b = useMemo(() => { const g = new TextGeometry('B', { font, size: .95, depth: .05, curveSegments: 8, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 }); g.center(); return g; }, []);
  const mO = useMemo(() => new THREE.MeshLambertMaterial({ color: BITCOIN_ORANGE, emissive: BITCOIN_ORANGE, emissiveIntensity: .35 }), []);
  const mW = useMemo(() => gloss('#ffffff', .25), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mO} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.2, 1.2, .34, 96]} /></mesh>
    {Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return <mesh key={i} material={mW} position={[Math.cos(a) * 1.19, Math.sin(a) * 1.19, 0]} rotation={[0, 0, a]}><boxGeometry args={[.04, .26, .35]} /></mesh>; })}
    {[1, -1].map(s => <group key={s} rotation={[0, s > 0 ? 0 : Math.PI, 0]} position={[0, 0, .17 * s]}>
      <mesh material={glow > 0 ? mA : mW} position={[0, 0, .003]}><ringGeometry args={[.96, 1.02, 96]} /></mesh>
      <group position={[0, 0, .03]} rotation={[0, 0, -14 * Math.PI / 180]}>
        <mesh geometry={b} material={mW} />
        {[-.15, .13].map(x => [.6, -.6].map(y => <mesh key={x + ':' + y} material={mW} position={[x, y, 0]}><boxGeometry args={[.1, .24, .074]} /></mesh>))}
      </group>
    </group>)}
  </group>;
}
