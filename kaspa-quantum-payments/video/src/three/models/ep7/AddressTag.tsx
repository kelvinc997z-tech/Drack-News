// AddressTag: a white luggage tag on a short string, with a small key printed through a clear window (an address that carries its public key).
// glow > 0 lights the window frame; progress 0..1 swings the tag (0 hangs still, 1 one full swing).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function AddressTag({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mT = useMat(material, () => gloss('#f5f5f3', .35)); const mD = useMemo(() => darkGloss('#25282c', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mK = useMemo(() => chrome('#c9a54a', .2), []); const mL = useMemo(() => gloss('#c8ccd0', .4), []);
  const sw = Math.sin(clamp01(progress) * Math.PI * 2) * .25;
  const shape = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-.7, -1); s.lineTo(.7, -1); s.lineTo(.7, .6); s.lineTo(.25, 1.05); s.lineTo(-.25, 1.05); s.lineTo(-.7, .6); s.closePath();
    const h = new THREE.Path(); h.absarc(0, .78, .09, 0, Math.PI * 2, true); s.holes.push(h); return s; }, []);
  return <group scale={size}>
    <mesh material={mD} position={[0, 1.55, 0]}><cylinderGeometry args={[.025, .025, .9, 8]} /></mesh>
    <group position={[0, 1.1, 0]} rotation={[0, 0, sw]}><group position={[0, -1.05, 0]}>
      <mesh material={mT} position={[0, 0, -.03]}><extrudeGeometry args={[shape, { depth: .06, bevelEnabled: false }]} /></mesh>
      <mesh material={glow > 0 ? mA : mD} position={[0, -.15, .04]}><boxGeometry args={[1.05, .75, .02]} /></mesh>
      <mesh material={mL} position={[0, -.15, .052]}><boxGeometry args={[.95, .65, .01]} /></mesh>
      <group position={[0, -.15, .07]}>
        <mesh material={mK} position={[-.25, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.13, .045, 10, 32]} /></mesh>
        <mesh material={mK} position={[.1, 0, 0]}><boxGeometry args={[.5, .07, .04]} /></mesh>
        <mesh material={mK} position={[.27, -.07, 0]}><boxGeometry args={[.06, .12, .04]} /></mesh>
        <mesh material={mK} position={[.15, -.06, 0]}><boxGeometry args={[.05, .09, .04]} /></mesh>
      </group>
      {[-.68, -.8].map(y => <mesh key={y} material={mL} position={[0, y, .03]}><boxGeometry args={[.9, .04, .01]} /></mesh>)}
    </group></group>
  </group>;
}
