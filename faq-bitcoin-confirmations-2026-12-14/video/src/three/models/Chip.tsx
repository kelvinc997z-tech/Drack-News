// Quantum chip: dark glossy package, chrome pins, a mint core. progress = pins sliding in (assembly);
// glow = core brightness (0 dim .. 1 bright; animate it to pulse); off = core switched off and grey.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, darkGloss, glow as glowMat, MINT, useMat } from '../materials';
import { clamp01, type ModelProps } from './types';

export function Chip({ size = 1, material, glow = .5, progress = 1, off = false }: ModelProps & { off?: boolean }) {
  const body = useMemo(() => new RoundedBoxGeometry(2.2, .32, 2.2, 4, .08), []);
  const top = useMemo(() => new RoundedBoxGeometry(1.2, .1, 1.2, 3, .04), []);
  const mB = useMat(material, () => darkGloss('#16181b', .35));
  const mP = useMemo(() => chrome('#dfe3e7', .2), []); const mC = useMemo(() => glowMat(MINT, 1), []);
  mC.emissiveIntensity = off ? 0 : .4 + glow * 2.2; mC.color.set(off ? '#9a9ea3' : MINT);
  const pins: [number, number, number, number][] = [];
  for (let i = 0; i < 7; i++) { const u = -.9 + i * .3; pins.push([u, 1.22, 0, 0], [u, -1.22, 0, 0], [1.22, u, 1, 0], [-1.22, u, 1, 0]); }
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    <mesh geometry={top} material={mC} position={[0, .2, 0]} />
    {pins.map(([a, b, r], i) => { const k = clamp01(progress * 1.6 - (i % 7) * .09), out = 1 + (1 - k) * .9; return k > 0 && <mesh key={i} material={mP} position={[a * (r ? out : 1), -.05, b * (r ? 1 : out)]} rotation={[0, r ? Math.PI / 2 : 0, 0]}>
      <boxGeometry args={[.12, .08, .32]} /></mesh>; })}
  </group>;
}
