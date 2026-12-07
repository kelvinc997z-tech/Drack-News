// KasCoin: a thick silver coin standing upright with the Kaspa logo on both faces: the official mark from kaspa.org/icon.svg
// (public/brand/kaspa-icon.svg), its shape and colours unchanged, laid flat on the face.
// glow > 0 lights the rim ring; progress spins the coin about its vertical axis (1 = one full turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { chrome, glow as glowMat, GREEN, useMat } from '../../materials';
import { type ModelProps } from '../types';

// the teal mark with the white K cut out of it, copied from kaspa.org/icon.svg (viewBox 30 30 137 137, centre 98.5, 98.4)
const MARK = 'm149.42,76.34c-2.8-6.76-7.22-13.03-12.32-18.12-5.08-5.1-11.61-8.91-18.38-11.71-6.51-2.71-13.78-4.07-21.28-4.07s-15.21.27-21.72,2.98c-6.76,2.8-12.42,8.12-17.51,13.22-5.1,5.1-11.02,10.51-13.82,17.26-2.71,6.53-1.83,14.48-1.83,21.99s.55,14.85,3.26,21.38c2.8,6.76,8.52,11.54,13.6,16.64,5.1,5.1,9.71,11.18,16.47,13.98,6.53,2.71,14.04,4.55,21.54,4.55s14.87-2.22,21.4-4.94c6.75-2.8,12.86-7.18,17.96-12.27,5.1-5.1,9.19-11.32,12.01-18.08,2.7-6.51,5.79-13.76,5.79-21.26s-2.48-15-5.19-21.53Zm-36.26,53.49l-11.88-1.75,3.39-23-24.87,19.16-7.32-9.56,21.82-16.8-21.82-16.81,7.32-9.56,24.87,19.16-3.39-22.99,11.88-1.77,4.73,31.98-4.73,31.96Z';
const TEAL = '#6fc7ba';

export function KasCoin({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mB = useMat(material, () => chrome('#dfe3e7', .14)); const mA = useMemo(() => glowMat(GREEN, 1.1), []);
  const mW = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), []);
  const mT = useMemo(() => new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, side: THREE.DoubleSide }), []);
  const mark = useMemo(() => {
    const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${MARK}"/></svg>`);
    const g = new THREE.ShapeGeometry(data.paths.flatMap(p => SVGLoader.createShapes(p)), 24);
    const k = .82 / 57; g.translate(-98.5, -98.4, 0); g.scale(k, -k, 1); return g;
  }, []);
  const face = (s: number) => <group key={s} position={[0, 0, s * .152]} rotation={[0, s < 0 ? Math.PI : 0, 0]}>
    <mesh material={mW}><circleGeometry args={[.84, 64]} /></mesh>
    <mesh material={mT} geometry={mark} position={[0, 0, .002]} />
    <mesh material={glow > 0 ? mA : mB} position={[0, 0, .003]}><ringGeometry args={[.86, .93, 64]} /></mesh>
  </group>;
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mB} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1, 1, .3, 64]} /></mesh>
    {face(1)}{face(-1)}
  </group>;
}
