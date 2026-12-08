// WallPatch: a light brick wall with one brick missing (a gap), and a green patch brick waiting beside it.
// progress 0..1 slides the patch brick into the gap (it stays slightly proud, showing a patch rather than a repair of the wall itself);
// glow > 0 lights the patch brick.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function WallPatch({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mW = useMat(material, () => gloss('#d9d4ca', .5)); const mD = useMemo(() => darkGloss('#2b2e32', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mP = useMemo(() => gloss('#8fd3a0', .4), []);
  const p = clamp01(progress);
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { if (r === 2 && c === 2) continue; const x = -1 + c * .5 + (r % 2 ? .25 : 0); if (x > 1.1) continue; bricks.push(<mesh key={r + ':' + c} material={mW} position={[x, .2 + r * .26, 0]}><boxGeometry args={[.46, .22, .3]} /></mesh>); }
  const x0 = 1.9, x1 = 0, y0 = .2 + 2 * .26;
  return <group scale={size} position={[-.1, 0, 0]}>
    <mesh material={mD} position={[0, .05, 0]}><boxGeometry args={[2.8, .1, .6]} /></mesh>
    {bricks}
    <mesh material={glow > 0 ? mA : mP} position={[x0 + (x1 - x0) * p, y0 + (1 - p) * .1, .03 + (1 - p) * .1]}><boxGeometry args={[.46, .22, .34]} /></mesh>
  </group>;
}
