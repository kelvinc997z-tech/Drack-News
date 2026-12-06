// ShieldVault: a clear glass box on a dark base with chrome edges and a hinged glass door at the front (a quantum-safe
// address). Children are placed inside. progress 0..1 closes the door; glow > 0 turns the edges green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ShieldVault({ size = 1, material, glow = 0, progress = 1, children }: ModelProps & { children?: React.ReactNode }) {
  const mE = useMat(material, () => chrome('#e3e6ea', .12)); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mD = useMemo(() => darkGloss('#1b1d20', .35), []);
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .9, transparent: true, opacity: .25, roughness: .05, metalness: 0, depthWrite: false }), []);
  const e = glow > 0 ? mA : mE, S = 1.0, t = .05;
  const edges: [number, number, number, number, number, number][] = [];
  for (const y of [0, 2 * S]) for (const z of [-S, S]) edges.push([0, y, z, 2 * S, t, t]);
  for (const y of [0, 2 * S]) for (const x of [-S, S]) edges.push([x, y, 0, t, t, 2 * S]);
  for (const x of [-S, S]) for (const z of [-S, S]) edges.push([x, S, z, t, 2 * S, t]);
  return <group scale={size}>
    <mesh material={mD} position={[0, -.08, 0]}><boxGeometry args={[2.3, .16, 2.3]} /></mesh>
    {edges.map(([x, y, z, w, h, d], i) => <mesh key={i} material={e} position={[x, y, z]}><boxGeometry args={[w, h, d]} /></mesh>)}
    {[[-S, 0, Math.PI / 2], [S, 0, Math.PI / 2], [0, -S, 0]].map(([x, z, r], i) => <mesh key={'g' + i} material={mG} position={[x, S, z]} rotation={[0, r, 0]}><planeGeometry args={[2 * S, 2 * S]} /></mesh>)}
    <mesh material={mG} position={[0, 2 * S, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2 * S, 2 * S]} /></mesh>
    <group position={[-S, S, S]} rotation={[0, -(1 - clamp01(progress)) * 1.6, 0]}>
      <mesh material={mG} position={[S, 0, 0]}><planeGeometry args={[2 * S, 2 * S]} /></mesh>
      <mesh material={e} position={[2 * S - .15, 0, .04]}><boxGeometry args={[.06, .4, .06]} /></mesh>
    </group>
    <group position={[0, .02, 0]}>{children}</group>
  </group>;
}
