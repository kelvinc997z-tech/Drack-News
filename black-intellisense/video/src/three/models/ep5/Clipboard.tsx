// Clipboard: a dark clipboard with a chrome clip and a paper of four checkbox rows (an audit checklist).
// progress 0..1 ticks the rows one by one; glow > 0 draws the ticks green, otherwise dark.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Clipboard({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const board = useMemo(() => new RoundedBoxGeometry(1.6, 2.1, .06, 4, .08), []);
  const mB = useMat(material, () => darkGloss('#25282c', .4)); const mP = useMemo(() => gloss('#f7f7f5', .4), []); const mL = useMemo(() => gloss('#c3c7cb', .4), []);
  const mC = useMemo(() => chrome('#e3e6ea', .12), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mT = useMemo(() => darkGloss('#1b1d20', .4), []);
  const n = Math.floor(clamp01(progress) * 4 + 1e-6);
  return <group scale={size}>
    <mesh geometry={board} material={mB} />
    <mesh material={mP} position={[0, -.08, .032]}><planeGeometry args={[1.36, 1.8]} /></mesh>
    {[0, 1, 2, 3].map(i => { const y = .55 - i * .4; return <group key={i} position={[0, y, .034]}>
      <mesh material={mL} position={[-.45, 0, 0]}><ringGeometry args={[.09, .12, 4, 1, Math.PI / 4]} /></mesh>
      <mesh material={mL} position={[.12, 0, 0]}><planeGeometry args={[.8, .06]} /></mesh>
      {i < n && <group position={[-.45, 0, .002]}>
        <mesh material={glow > 0 ? mA : mT} position={[-.04, -.02, 0]} rotation={[0, 0, .8]}><planeGeometry args={[.05, .14]} /></mesh>
        <mesh material={glow > 0 ? mA : mT} position={[.04, .03, 0]} rotation={[0, 0, -.6]}><planeGeometry args={[.05, .24]} /></mesh>
      </group>}
    </group>; })}
    <mesh material={mC} position={[0, 1.02, .05]}><boxGeometry args={[.6, .2, .08]} /></mesh>
  </group>;
}
