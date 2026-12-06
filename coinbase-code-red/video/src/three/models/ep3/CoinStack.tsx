// CoinStack: a short, slightly uneven stack of plain chrome discs with ridged edges, as coins left untouched.
// progress 0..1 builds the stack bottom to top; glow > 0 lights the top disc's rim. Extra: n (discs, default 7).
import React, { useMemo } from 'react';
import { chrome, glow as glowMat, MINT, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function CoinStack({ size = 1, material, glow = 0, progress = 1, n = 7 }: ModelProps & { n?: number }) {
  const m = useMat(material, () => chrome('#c9ced3', .28)); const mE = useMemo(() => chrome('#aeb3b9', .4), []); const mG = useMemo(() => glowMat(MINT, 1.6), []);
  const shown = Math.round(n * Math.min(1, Math.max(0, progress)));
  return <group scale={size}>
    {Array.from({ length: shown }, (_, i) => { const dx = Math.sin(i * 2.3) * .05, dz = Math.cos(i * 1.7) * .05;
      return <group key={i} position={[dx, i * .2, dz]} rotation={[0, i * .4, 0]}>
        <mesh material={m}><cylinderGeometry args={[1, 1, .17, 72]} /></mesh>
        <mesh material={glow > 0 && i === shown - 1 ? mG : mE}><cylinderGeometry args={[1.012, 1.012, .12, 72, 1, true]} /></mesh>
      </group>; })}
  </group>;
}
