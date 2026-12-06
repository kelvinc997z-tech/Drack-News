// KeyCard: an upright white card with a gold chip and printed lines (a public key that anyone can see).
// glow > 0 shows a green outline behind it.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function KeyCard({ size = 1, material, glow = 0 }: ModelProps) {
  const card = useMemo(() => new RoundedBoxGeometry(2.0, 1.26, .05, 4, .1), []); const out = useMemo(() => new RoundedBoxGeometry(2.12, 1.38, .02, 4, .14), []);
  const mB = useMat(material, () => gloss('#f5f6f7', .28)); const mG = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e2b65c', metalness: 1, roughness: .25 }), []);
  const mL = useMemo(() => gloss('#c3c7cb', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  return <group scale={size}>
    {glow > 0 && <mesh geometry={out} material={mA} position={[0, 0, -.03]} />}
    <mesh geometry={card} material={mB} />
    <mesh material={mG} position={[-.55, .18, .03]}><boxGeometry args={[.4, .3, .02]} /></mesh>
    {[-.2, -.36].map((y, i) => <mesh key={i} material={mL} position={[i ? -.25 : -.1, y, .027]}><planeGeometry args={[i ? 1.1 : 1.4, .06]} /></mesh>)}
    {[.3, .18, .06].map((y, i) => <mesh key={'r' + i} material={mL} position={[.45, y, .027]}><planeGeometry args={[.7, .05]} /></mesh>)}
  </group>;
}
