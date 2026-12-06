// PuzzlePiece: one white gloss jigsaw piece standing upright, a knob on the top and right, a socket on the left.
// glow > 0 shows a green outline behind it (the puzzle solved for this recipient). progress turns it (1 = one turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

function shape(s = 1) { const p = new THREE.Shape(), r = .22 * s, w = 1 * s;
  p.moveTo(-w, -w); p.lineTo(w, -w); p.lineTo(w, -r); p.absarc(w + r * .9, 0, r, Math.PI * 1.15, Math.PI * .85, false); p.lineTo(w, w);
  p.lineTo(r, w); p.absarc(0, w + r * .9, r, -Math.PI * .35, Math.PI * 1.35, false); p.lineTo(-w, w);
  p.lineTo(-w, r); p.absarc(-w + r * .9, 0, r, Math.PI * .85, Math.PI * 1.15, true); p.lineTo(-w, -w); return p; }
export function PuzzlePiece({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const geo = useMemo(() => new THREE.ExtrudeGeometry(shape(), { depth: .22, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 3 }), []);
  const out = useMemo(() => new THREE.ShapeGeometry(shape(1.08)), []);
  const mB = useMat(material, () => gloss('#f3f4f6', .26)); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    {glow > 0 && <mesh geometry={out} material={mA} position={[0, 0, -.16]} />}
    <mesh geometry={geo} material={mB} position={[0, 0, -.11]} />
  </group>;
}
