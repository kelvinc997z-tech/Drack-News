// GlassBlock: a clear, slightly iridescent "liquid glass" cube with a mint edge frame; record slips drop into it and stack. progress drops the slips in
// (0 = empty, 1 = full); glow lights the frame green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, glow as glowMat, darkGloss, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function GlassBlock({ size = 1, glow = 0, progress = 1 }: ModelProps) {
  const mGl = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dff1fb', transmission: 1, transparent: true, opacity: .4, roughness: .05, thickness: 1, ior: 1.42, iridescence: .5, iridescenceIOR: 1.3, clearcoat: 1, clearcoatRoughness: .03 }), []);
  const mE = useMemo(() => darkGloss('#2b3a48', .3), []), mEg = useMemo(() => glowMat(GREEN, 1.1), []);
  const mS = useMemo(() => gloss('#f5f2e9', .45), []), mInk = useMemo(() => darkGloss('#46566a', .5), []);
  const e = .06, h = 1, edges: [number, number, number, number, number, number][] = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) { edges.push([a * h, b * h, 0, e, e, 2 * h]); edges.push([a * h, 0, b * h, e, 2 * h, e]); edges.push([0, a * h, b * h, 2 * h, e, e]); }
  const slips = 6;
  return <group scale={size}>
    <mesh material={mGl}><boxGeometry args={[2 * h, 2 * h, 2 * h]} /></mesh>
    {edges.map((q, i) => <mesh key={i} material={glow > 0 ? mEg : mE} position={[q[0], q[1], q[2]]}><boxGeometry args={[q[3] + e, q[4] + e, q[5] + e]} /></mesh>)}
    {Array.from({ length: slips }, (_, i) => { const k = Math.min(1, Math.max(0, progress * slips - i)); if (k <= 0) return null;
      const y = -h + .1 + i * .14, y0 = h + .8; return <group key={i} position={[(i % 2 - .5) * .12, y0 + (y - y0) * (1 - Math.pow(1 - k, 3)), (i % 3 - 1) * .08]} rotation={[0, i * .3, 0]}>
        <mesh material={mS}><boxGeometry args={[1.3, .06, .9]} /></mesh>
        <mesh material={mInk} position={[0, .035, -.15]}><boxGeometry args={[.9, .01, .05]} /></mesh>
        <mesh material={mInk} position={[-.1, .035, .1]}><boxGeometry args={[.7, .01, .05]} /></mesh>
      </group>; })}
  </group>;
}
