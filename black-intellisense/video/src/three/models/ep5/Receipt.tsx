// Receipt: a paper slip rising out of a small dark terminal, printed lines and a check mark at the bottom of the slip.
// progress 0..1 feeds the slip up out of the slot; glow > 0 lights the check mark green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function Receipt({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const box = useMemo(() => new RoundedBoxGeometry(1.4, .5, .7, 4, .08), []);
  const mT = useMat(material, () => darkGloss('#1d2024', .35)); const mP = useMemo(() => gloss('#f7f7f5', .45), []); const mL = useMemo(() => gloss('#b9bdc1', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const y = .25 + 1.6 * clamp01(progress) - .8;
  return <group scale={size}>
    <mesh geometry={box} material={mT} position={[0, .25, 0]} />
    <group position={[0, y + .5, 0]}>
      <mesh material={mP}><boxGeometry args={[1.0, 1.6, .015]} /></mesh>
      {[.6, .45, .3, .15, 0].map((yy, i) => <mesh key={i} material={mL} position={[i % 2 ? -.1 : 0, yy, .009]}><planeGeometry args={[i % 2 ? .6 : .8, .05]} /></mesh>)}
      <group position={[0, -.45, .01]}>
        <mesh material={glow > 0 ? mA : mL} position={[-.08, -.02, 0]} rotation={[0, 0, .8]}><planeGeometry args={[.07, .22]} /></mesh>
        <mesh material={glow > 0 ? mA : mL} position={[.06, .05, 0]} rotation={[0, 0, -.6]}><planeGeometry args={[.07, .38]} /></mesh>
      </group>
    </group>
    <mesh material={mT} position={[0, .5, 0]}><boxGeometry args={[1.4, .01, .7]} /></mesh>
  </group>;
}
