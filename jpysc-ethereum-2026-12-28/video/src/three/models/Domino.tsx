// Domino: a glossy upright tile hinged at its right bottom edge. progress = how far it has tipped (1 = 1.2 rad);
// extra x = position along the row (scene units, before the size scale).
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { gloss, useMat } from '../materials';
import type { ModelProps } from './types';

export function Domino({ size = 1, material, progress = 0, x = 0 }: ModelProps & { x?: number }) {
  const g = useMemo(() => new RoundedBoxGeometry(.5, 2.0, 1.0, 4, .06), []);
  const m = useMat(material, () => gloss('#f2f3f5', .22));
  return <group scale={size}><group position={[x + .25, -1, 0]} rotation={[0, 0, -progress * 1.2]}><mesh geometry={g} material={m} position={[-.25, 1, 0]} /></group></group>;
}
