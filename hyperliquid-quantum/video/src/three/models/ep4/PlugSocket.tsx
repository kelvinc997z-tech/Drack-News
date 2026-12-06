// PlugSocket: a white wall socket plate on the right and a chrome plug with a dark cable on the left.
// progress 0..1 slides the plug home (1 = seated); glow > 0 lights the socket's ring green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, MINT, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function PlugSocket({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const plate = useMemo(() => new RoundedBoxGeometry(1.0, 1.6, .25, 5, .12), []);
  const mB = useMat(material, () => gloss('#f3f4f6', .24)); const mC = useMemo(() => chrome('#e6e9ed', .12), []);
  const mD = useMemo(() => darkGloss('#17191c', .35), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const x = -1.6 + 1.0 * clamp01(progress);
  const cable = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.6, 0, 0], [-1.3, -.1, 0], [-1.9, -.6, .2], [-2.6, -.9, .3]].map(([a, b, c]) => new THREE.Vector3(a, b, c))), 40, .07, 10, false), []);
  return <group scale={size}>
    <group position={[.9, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh geometry={plate} material={mB} />
      <mesh material={glow > 0 ? mA : mC} position={[0, 0, .13]}><torusGeometry args={[.32, .04, 10, 48]} /></mesh>
      <mesh material={mD} position={[0, 0, .126]}><circleGeometry args={[.3, 48]} /></mesh>
      {[-.1, .1].map(z => <mesh key={z} material={mC} position={[z, 0, .13]}><boxGeometry args={[.05, .14, .01]} /></mesh>)}
    </group>
    <group position={[x, 0, 0]}>
      <mesh material={mC} rotation={[0, 0, Math.PI / 2]} position={[.1, 0, 0]}><cylinderGeometry args={[.28, .32, .6, 40]} /></mesh>
      {[-.1, .1].map(z => <mesh key={z} material={mC} position={[.52, 0, z]}><boxGeometry args={[.25, .05, .03]} /></mesh>)}
      <mesh geometry={cable} material={mD} position={[.3, 0, 0]} />
    </group>
  </group>;
}
