// Shield: an extruded, bevelled shield in glossy white with a chrome inner rim and a raised centre band.
// glow > 0 turns the centre band green. progress 0..1 = how far the inner rim has drawn round (1 complete).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, glow as glowMat, GREEN, useMat } from '../../materials';
import type { ModelProps } from '../types';

function outline(s: number) {
  const p = new THREE.Shape();
  p.moveTo(0, 1.1 * s); p.quadraticCurveTo(.55 * s, .95 * s, .95 * s, 1.0 * s); p.lineTo(.95 * s, .1 * s);
  p.quadraticCurveTo(.9 * s, -.75 * s, 0, -1.15 * s); p.quadraticCurveTo(-.9 * s, -.75 * s, -.95 * s, .1 * s);
  p.lineTo(-.95 * s, 1.0 * s); p.quadraticCurveTo(-.55 * s, .95 * s, 0, 1.1 * s); return p;
}
export function Shield({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const body = useMemo(() => { const g = new THREE.ExtrudeGeometry(outline(1), { depth: .28, bevelEnabled: true, bevelThickness: .08, bevelSize: .07, bevelSegments: 6, curveSegments: 32 }); g.translate(0, 0, -.14); return g; }, []);
  const rim = useMemo(() => { const pts = outline(.8).getPoints(80).map(v => new THREE.Vector3(v.x, v.y, 0)); return new THREE.CatmullRomCurve3(pts, true); }, []);
  const rimGeo = useMemo(() => new THREE.TubeGeometry(rim, 160, .035, 10, true), [rim]);
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e6e9ed', .12), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  rimGeo.setDrawRange(0, Math.round(rimGeo.index!.count * Math.min(1, Math.max(0, progress)) / 6) * 6);   // the rim draws round with progress
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    <mesh geometry={rimGeo} material={mC} position={[0, 0, .23]} />
    <mesh material={glow > 0 ? mA : mC} position={[0, .05, .24]}><boxGeometry args={[.18, 1.35, .06]} /></mesh>
  </group>;
}
