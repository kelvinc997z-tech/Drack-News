// ChainRow: a row of rounded white blocks joined by chrome links, each block with a small fingerprint badge on its face.
// progress builds the row left to right (blocks pop in, then their link); glow lights the badges green. breakAt = index of
// the changed block (-1 none) and broken (0..1) knocks that block and every block after it loose, tinted red, links gone.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, chrome, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function ChainRow({ size = 1, glow = 0, progress = 1, n = 4, breakAt = -1, broken = 0 }: ModelProps & { n?: number; breakAt?: number; broken?: number }) {
  const mB = useMemo(() => gloss('#bcc5cf', .25), []), mL = useMemo(() => chrome('#c8ced4', .18), []), mK = useMemo(() => darkGloss('#25303b', .35), []);
  const mG = useMemo(() => glowMat(GREEN, 1.0), []), mR = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c0392b', emissive: '#e74c3c', emissiveIntensity: .7, roughness: .4 }), []);
  const mBr = useMemo(() => gloss('#e9b8b0', .3), []);
  const gap = 1.7, x0 = -(n - 1) * gap / 2;
  return <group scale={size}>
    {Array.from({ length: n }, (_, i) => { const k = Math.min(1, Math.max(0, progress * n - i)); if (k <= 0) return null;
      const bad = breakAt >= 0 && i >= breakAt, b = bad ? broken : 0, s = k < 1 ? 1 - Math.pow(1 - k, 3) : 1;
      const lk = Math.min(1, Math.max(0, progress * n - i - .6) / .4);
      return <group key={i}>
        <group position={[x0 + i * gap, -b * .35 * (1 + (i - breakAt) * .3), b * .3 * ((i % 2) ? 1 : -1)]} rotation={[b * .25, 0, b * (i % 2 ? .35 : -.3)]} scale={s}>
          <mesh material={bad && b > .3 ? mBr : mB}><boxGeometry args={[1.1, 1.1, 1.1]} /></mesh>
          <mesh material={bad && b > .3 ? mR : glow > 0 ? mG : mK} position={[0, 0, .56]}><circleGeometry args={[.28, 32]} /></mesh>
          {[.08, .15, .22].map(r => <mesh key={r} material={mK} position={[0, 0, .565]}><ringGeometry args={[r, r + .025, 32, 1, .3, 5.2]} /></mesh>)}
        </group>
        {i < n - 1 && lk > 0 && !(breakAt >= 0 && i >= breakAt - 1 && broken > .15) && <group position={[x0 + i * gap + gap / 2, 0, 0]} scale={lk}>
          <mesh material={mL} rotation={[0, 0, 0]}><torusGeometry args={[.2, .06, 12, 32]} /></mesh>
          <mesh material={mL} position={[.18, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.2, .06, 12, 32]} /></mesh>
          <mesh material={mL} position={[-.18, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.2, .06, 12, 32]} /></mesh>
        </group>}
      </group>; })}
  </group>;
}
