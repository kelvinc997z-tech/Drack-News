// BillStack: a neat stack of pale banknotes with a chrome band (fiat money), lying on the floor.
// progress 0..1 builds the stack note by note (12 notes); glow > 0 turns the band green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function BillStack({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const note = useMemo(() => new RoundedBoxGeometry(1.8, .045, .9, 2, .015), []);
  const mB = useMat(material, () => gloss('#e4e7e3', .4)); const mE = useMemo(() => gloss('#c9cec8', .45), []); const mC = useMemo(() => chrome('#e3e6ea', .14), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const n = Math.round(clamp01(progress) * 12);
  return <group scale={size}>
    {Array.from({ length: n }, (_, i) => <mesh key={i} geometry={note} material={i % 4 === 3 ? mE : mB} position={[(i % 3 - 1) * .015, .025 + i * .05, 0]} />)}
    {n >= 12 && <mesh material={glow > 0 ? mA : mC} position={[0, .3, 0]}><boxGeometry args={[.3, .62, .94]} /></mesh>}
  </group>;
}
