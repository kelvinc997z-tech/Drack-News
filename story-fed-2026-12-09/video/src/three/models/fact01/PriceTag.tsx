// PriceTag: a white paper price tag with a punched hole, a string loop and a raised dark price. progress swings the tag in
// from the side and settles it; glow lights the hole's eyelet green; label sets the price text.
import React, { useMemo } from 'react';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import * as THREE from 'three';
import { gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const font = new FontLoader().parse(helvBold as any);
export function PriceTag({ size = 1, glow = 0, progress = 1, label = '$41' }: ModelProps & { label?: string }) {
  const g = useMemo(() => { const t = new TextGeometry(label, { font, size: .52, depth: .05, curveSegments: 8 }); t.center(); return t; }, [label]);
  const shape = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-1, -.7); s.lineTo(1, -.7); s.lineTo(1, .7); s.lineTo(-1, .7); s.lineTo(-1.5, 0); s.lineTo(-1, -.7);
    const h = new THREE.Path(); h.absarc(-1.05, 0, .12, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: .04, bevelEnabled: false }); }, []);
  const mP = useMemo(() => gloss('#f7f5ef', .45), []), mT = useMemo(() => darkGloss('#1d2a38', .3), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  const mS = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8a6a45', roughness: .9 }), []);
  const swing = (1 - progress) * 1.2 * Math.cos(progress * 9);
  return <group scale={size}><group rotation={[0, 0, swing]}>
    <mesh geometry={shape} material={mP} position={[0, 0, -.02]} />
    <mesh geometry={g} material={mT} position={[.2, 0, .05]} />
    <mesh material={glow > 0 ? mG : mT} position={[-1.05, 0, .03]}><torusGeometry args={[.13, .025, 10, 28]} /></mesh>
    <mesh material={mS} position={[-1.6, .45, 0]} rotation={[0, 0, -.75]}><cylinderGeometry args={[.015, .015, 1.3, 8]} /></mesh>
  </group></group>;
}
