// Cube grid: n x n blocks rising from below in a diagonal wave, some raised a step, chosen cells lit.
// progress = the rise (0 hidden below the floor, 1 all risen; the wave takes 0.82 s at progress speed 1/0.82 per second);
// lit(i, j) = whether cell i, j glows.
import React from 'react';
import { Block } from './Block';
import type { ModelProps } from './types';

const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const CUBE_GRID_RISE_S = .82;

export function CubeGrid({ size = .62, material, progress = 1, n = 5, gap = 1.05, lit = () => false }: ModelProps & { n?: number; gap?: number; lit?: (i: number, j: number) => boolean }) {
  const t = progress * CUBE_GRID_RISE_S, c = (n - 1) / 2;
  return <group>{Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => {
    const rise = eo(seg(t, ((i + j) % 5) * .08, ((i + j) % 5) * .08 + .5));
    return <group key={`${i}${j}`} position={[(i - c) * gap, -1.2 + rise * 1.2 + (((i * 3 + j * 5) % 4 === 0) ? .62 : 0), (j - c) * gap]}><Block size={size} material={material} glow={lit(i, j) ? 1 : 0} /></group>;
  }))}</group>;
}
