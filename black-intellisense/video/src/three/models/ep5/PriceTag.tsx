// PriceTag: a white gloss price tag with a pointed end, a punched hole and a loop of string; it stands facing the camera.
// progress -1..1 swings it on its string; glow > 0 shows a green outline behind it (a firm quote).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function PriceTag({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1.0, 0); s.lineTo(-.55, .55); s.lineTo(1.0, .55); s.lineTo(1.0, -.55); s.lineTo(-.55, -.55); s.lineTo(-1.0, 0);
    const h = new THREE.Path(); h.absarc(-.55, 0, .12, 0, Math.PI * 2, true); s.holes.push(h);
    return new THREE.ExtrudeGeometry(s, { depth: .08, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }); }, []);
  const out = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1.12, 0); s.lineTo(-.6, .64); s.lineTo(1.09, .64); s.lineTo(1.09, -.64); s.lineTo(-.6, -.64); s.lineTo(-1.12, 0); return new THREE.ShapeGeometry(s); }, []);
  const mB = useMat(material, () => gloss('#f5f6f7', .28)); const mS = useMemo(() => darkGloss('#2a2d31', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    <group position={[-.55, 0, 0]} rotation={[0, 0, .25 * progress]}><group position={[.55, 0, 0]}>
      {glow > 0 && <mesh geometry={out} material={mA} position={[0, 0, -.02]} />}
      <mesh geometry={geo} material={mB} position={[0, 0, -.04]} />
    </group></group>
    <mesh material={mS} position={[-.55, .02, .02]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.2, .02, 8, 32]} /></mesh>
  </group>;
}
