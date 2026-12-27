// Document slab: a thin rounded sheet; lines = grey text lines on its face (a document); w/h/d its dimensions.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { gloss, useMat } from '../materials';
import type { ModelProps } from './types';

export function Slab({ size = 1, material, lines = false, w = 1.4, h = 1.9, d = .08 }: ModelProps & { lines?: boolean; w?: number; h?: number; d?: number }) {
  const g = useMemo(() => new RoundedBoxGeometry(w, h, d, 3, .03), [w, h, d]);
  const m = useMat(material, () => gloss('#f7f7f8', .35));
  const mL = useMemo(() => gloss('#9EA2A8', .5), []);
  return <group scale={size}>
    <mesh geometry={g} material={m} />
    {lines && [.55, .3, .05, -.2, -.45].map(y => <mesh key={y} position={[-.05, y, .05]} material={mL}><boxGeometry args={[y === -.45 ? .55 : .95, .06, .01]} /></mesh>)}
  </group>;
}
