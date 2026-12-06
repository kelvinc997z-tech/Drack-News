// ChainLinks: five chrome chain links in a horizontal row, each linked into the one before (the chained audit log).
// progress 0..1 lights the links one by one from left to right; glow 0 keeps the lit links chrome but brighter.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ChainLinks({ size = 1, material, glow = 1, progress = 0 }: ModelProps) {
  const mC = useMat(material, () => chrome('#e6e9ed', .12)); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mW = useMemo(() => gloss('#f5f6f7', .25), []);
  const n = Math.floor(clamp01(progress) * 5 + 1e-6);
  return <group scale={size}>
    {Array.from({ length: 5 }, (_, i) => <mesh key={i} material={i < n ? (glow > 0 ? mA : mW) : mC} position={[(i - 2) * .78, 0, 0]} rotation={[i % 2 ? Math.PI / 2 : 0, 0, 0]} scale={[1.45, 1, 1]}>
      <torusGeometry args={[.36, .09, 16, 48]} /></mesh>)}
  </group>;
}
