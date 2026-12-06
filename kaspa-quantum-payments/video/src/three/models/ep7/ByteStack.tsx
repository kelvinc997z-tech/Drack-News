// ByteStack: a column of flat white bricks on a dark plinth (data size: more bytes, taller stack).
// progress 0..1 builds the stack up to count bricks, each dropping into place; glow > 0 lights the top brick.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ByteStack({ size = 1, material, glow = 0, progress = 1, count = 8 }: ModelProps & { count?: number }) {
  const mW = useMat(material, () => gloss('#f3f4f5', .3)); const mD = useMemo(() => darkGloss('#26292d', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const f = clamp01(progress) * count;
  return <group scale={size}>
    <mesh material={mD} position={[0, .05, 0]}><boxGeometry args={[1.3, .1, 1.3]} /></mesh>
    {Array.from({ length: count }, (_, i) => { const k = clamp01(f - i); if (k <= 0) return null; const d = (1 - k) * (1 - k);
      return <mesh key={i} material={glow > 0 && i === Math.ceil(f) - 1 ? mA : mW} position={[0, .2 + i * .22 + d * 1.2, 0]} rotation={[0, (i % 2) * .08, 0]}><boxGeometry args={[1, .19, 1]} /></mesh>; })}
  </group>;
}
