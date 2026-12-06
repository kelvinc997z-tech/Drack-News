// ShopCounter: a long shop counter, white gloss body with a dark top slab and a chrome kick plate.
// glow > 0 lights a thin strip along the front edge green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ShopCounter({ size = 1, material, glow = 0 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(3.2, 1.2, 1.0, 4, .06), []); const top = useMemo(() => new RoundedBoxGeometry(3.5, .12, 1.25, 4, .05), []);
  const mB = useMat(material, () => gloss('#eeeff1', .3)); const mT = useMemo(() => darkGloss('#202326', .3), []); const mC = useMemo(() => chrome('#e3e6ea', .14), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <mesh geometry={body} material={mB} position={[0, .6, 0]} />
    <mesh geometry={top} material={mT} position={[0, 1.26, .05]} />
    <mesh material={mC} position={[0, .08, .51]}><boxGeometry args={[3.1, .16, .02]} /></mesh>
    <mesh material={glow > 0 ? mA : mC} position={[0, 1.18, .68]}><boxGeometry args={[3.3, .03, .02]} /></mesh>
  </group>;
}
