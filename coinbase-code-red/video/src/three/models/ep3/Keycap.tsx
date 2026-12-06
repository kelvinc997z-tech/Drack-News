// Keycap: a keyboard key. Rounded, slightly tapered white body with a dished top, on a dark stem plate.
// progress 0..1 = how far the key is pressed (1 = down); glow > 0 makes the top green.
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function Keycap({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const body = useMemo(() => { const g = new RoundedBoxGeometry(1.6, .9, 1.6, 5, .22); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); const k = 1 - .14 * (y + .45); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    g.computeVertexNormals(); return g; }, []);
  const mB = useMat(material, () => gloss('#f4f5f7', .26)); const mTop = useMemo(() => gloss('#e9eaec', .38), []);
  const mBase = useMemo(() => darkGloss('#1d2023', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const down = -.22 * progress;
  return <group scale={size}>
    <mesh material={mBase} position={[0, -.6, 0]}><boxGeometry args={[1.9, .12, 1.9]} /></mesh>
    <group position={[0, down, 0]}>
      <mesh geometry={body} material={mB} />
      <mesh material={glow > 0 ? mA : mTop} position={[0, .455, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1, .12]}><circleGeometry args={[.52, 48]} /></mesh>
    </group>
  </group>;
}
