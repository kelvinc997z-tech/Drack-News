// CrackPane: an upright frosted glass pane in a chrome frame (the maths underneath encryption).
// progress 0..1 grows dark crack lines out from a point on the pane; glow > 0 lights the cracks green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

const CRACKS: [number, number, number][] = [[.0, .55, .7], [1.1, .45, .5], [2.2, .6, .6], [3.0, .4, .45], [4.1, .65, .8], [5.2, .5, .5]];
export function CrackPane({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#eef3f5', transmission: .6, roughness: .35, thickness: .1, transparent: true, opacity: .75 }), []);
  const mC = useMat(material, () => chrome('#dfe3e7', .12)); const mK = useMemo(() => darkGloss('#1d2024', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.4), []);
  const p = clamp01(progress), c = [-.2, .15];
  return <group scale={size}>
    <mesh material={mG}><boxGeometry args={[1.6, 2, .04]} /></mesh>
    {[[0, 1.03, 1.7, .06], [0, -1.03, 1.7, .06], [-.83, 0, .06, 2.1], [.83, 0, .06, 2.1]].map(([x, y, w, h], i) => <mesh key={i} material={mC} position={[x, y, 0]}><boxGeometry args={[w, h, .08]} /></mesh>)}
    {p > 0 && CRACKS.map(([a, l, l2], i) => { const L = l * p, L2 = l2 * clamp01(p * 1.4 - .4);
      const ex = c[0] + Math.cos(a) * L, ey = c[1] + Math.sin(a) * L;
      return <group key={i}>
        <mesh material={glow > 0 ? mA : mK} position={[c[0] + Math.cos(a) * L / 2, c[1] + Math.sin(a) * L / 2, .03]} rotation={[0, 0, a]}><boxGeometry args={[L, .018, .01]} /></mesh>
        {L2 > 0 && <mesh material={glow > 0 ? mA : mK} position={[ex + Math.cos(a + .5) * L2 / 2 * .5, ey + Math.sin(a + .5) * L2 / 2 * .5, .03]} rotation={[0, 0, a + .5]}><boxGeometry args={[L2 * .5, .014, .01]} /></mesh>}
      </group>; })}
  </group>;
}
