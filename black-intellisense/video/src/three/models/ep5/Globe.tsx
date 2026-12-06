// Globe: a white gloss globe on a chrome stand with meridian rings and fifteen pins (markets) on its surface.
// progress 0..1 adds the pins one by one; glow > 0 lights the pins green. rotation of the sphere is set by the shot.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

const PINS = Array.from({ length: 15 }, (_, i) => { const lat = Math.asin(((i * 7) % 15) / 15 * 1.4 - .7), lon = i * 2.39996; return [lat, lon] as const; });
export function Globe({ size = 1, material, glow = 0, progress = 1, spin = 0 }: ModelProps & { spin?: number }) {
  const mB = useMat(material, () => gloss('#f2f3f5', .3)); const mC = useMemo(() => chrome('#e3e6ea', .12), []); const mD = useMemo(() => darkGloss('#25282c', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const n = Math.round(clamp01(progress) * 15);
  return <group scale={size}>
    <mesh material={mD} position={[0, -1.32, 0]}><cylinderGeometry args={[.5, .6, .12, 48]} /></mesh>
    <mesh material={mC} position={[0, -1.18, 0]}><cylinderGeometry args={[.05, .05, .2, 16]} /></mesh>
    <mesh material={mC} rotation={[0, 0, .4]}><torusGeometry args={[1.1, .03, 10, 72, Math.PI]} /></mesh>
    <group rotation={[0, spin, .4]}>
      <mesh material={mB}><sphereGeometry args={[1, 64, 40]} /></mesh>
      {[0, Math.PI / 3, Math.PI * 2 / 3].map(r => <mesh key={r} material={mC} rotation={[0, r, 0]}><torusGeometry args={[1.005, .008, 6, 96]} /></mesh>)}
      <mesh material={mC} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.005, .008, 6, 96]} /></mesh>
      {PINS.slice(0, n).map(([la, lo], i) => { const v = new THREE.Vector3(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo));
        return <mesh key={i} material={glow > 0 ? mA : mD} position={v.multiplyScalar(1.05).toArray()}><sphereGeometry args={[.06, 16, 12]} /></mesh>; })}
    </group>
  </group>;
}
