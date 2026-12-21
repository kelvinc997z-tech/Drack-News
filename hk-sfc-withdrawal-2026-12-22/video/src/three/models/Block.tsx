// Block: a glossy rounded cube (a blockchain block, a unit of flow). size = edge length; glow > .5 lights it green.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { gloss, glow as glowMat, GREEN, useMat } from '../materials';
import type { ModelProps } from './types';

export function Block({ size = .6, material, glow = 0 }: ModelProps) {
  const g = useMemo(() => new RoundedBoxGeometry(size, size, size, 3, size * .12), [size]);
  const m = useMat(material, () => gloss('#eef0f2', .25)); const mG = useMemo(() => glowMat(GREEN, .8), []);
  return <mesh geometry={g} material={glow > .5 ? mG : m} />;
}
