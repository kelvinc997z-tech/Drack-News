// CoinHeap: three stacks of thick orange coins with a raised white B on the top coin of each stack. progress grows the
// stacks coin by coin (0 empty, 1 full); glow lights a green rim on each top coin.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const font = new FontLoader().parse(helvBold as any);
export function CoinHeap({ size = 1, glow = 0, progress = 1 }: ModelProps) {
  const b = useMemo(() => { const g = new TextGeometry('B', { font, size: .38, depth: .03, curveSegments: 6 }); g.center(); return g; }, []);
  const mO = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e8891a', metalness: .6, roughness: .3 }), []);
  const mO2 = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c96f0e', metalness: .6, roughness: .35 }), []);
  const mW = useMemo(() => gloss('#ffffff', .25), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  const stacks: [number, number, number][] = [[-.75, 0, .1], [.15, 0, -.2], [.85, 0, .25]], hMax = [9, 12, 7], t = .13;
  return <group scale={size}>
    {stacks.map(([x, , z], s) => { const n = Math.max(1, Math.round(hMax[s] * progress)); return <group key={s} position={[x, 0, z]}>
      {Array.from({ length: n }, (_, i) => <mesh key={i} material={i % 2 ? mO2 : mO} position={[Math.sin(i * 1.7) * .02, t / 2 + i * t, Math.cos(i * 1.3) * .02]}><cylinderGeometry args={[.42, .42, t * .92, 40]} /></mesh>)}
      <mesh geometry={b} material={mW} position={[0, n * t + .02, 0]} rotation={[-Math.PI / 2, 0, -.25]} />
      <mesh material={glow > 0 ? mG : mO2} position={[0, n * t + .002, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[.36, .42, 40]} /></mesh>
    </group>; })}
  </group>;
}
