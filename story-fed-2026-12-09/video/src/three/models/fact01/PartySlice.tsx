// PartySlice: one pizza slice standing on a small plate with a striped birthday candle in it. progress lights the flame
// (it grows and flickers with t); glow turns the plate rim green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const lam = (c: string) => new THREE.MeshStandardMaterial({ color: c, roughness: .8 });
export function PartySlice({ size = 1, glow = 0, progress = 1, t = 0 }: ModelProps & { t?: number }) {
  const wedge = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 1.4, -.35, .35, false); s.lineTo(0, 0);
    return new THREE.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }); }, []);
  const m = useMemo(() => ({ crust: lam('#c9873f'), cheese: lam('#f1c75b'), pep: lam('#8e2a1e'), plate: gloss('#f3f4f6', .3), rim: gloss('#3a4652', .3),
    g: glowMat(GREEN, 1.1), c1: gloss('#ffffff', .3), c2: gloss('#e05a8c', .3),
    flame: new THREE.MeshStandardMaterial({ color: '#ffcf4a', emissive: '#ffae00', emissiveIntensity: 1.6, transparent: true, opacity: .95 }) }), []);
  const f = progress * (1 + .12 * Math.sin(t * 13) + .06 * Math.sin(t * 29));
  return <group scale={size}>
    <mesh material={m.plate} position={[0, .03, 0]}><cylinderGeometry args={[1.2, 1.05, .06, 48]} /></mesh>
    <mesh material={glow > 0 ? m.g : m.rim} position={[0, .065, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.08, 1.2, 48]} /></mesh>
    <group position={[-.65, .07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh geometry={wedge} material={m.cheese} />
      <mesh material={m.crust} position={[0, 0, .08]} rotation={[0, 0, 0]}><torusGeometry args={[1.38, .09, 10, 24, .7]} /></mesh>
      {[[.6, .08], [.95, -.12], [1.05, .2]].map(([x, y], i) => <mesh key={i} material={m.pep} position={[x, y, .11]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.1, .1, .02, 20]} /></mesh>)}
    </group>
    <group position={[.15, .2, 0]}>
      {Array.from({ length: 6 }, (_, i) => <mesh key={i} material={i % 2 ? m.c2 : m.c1} position={[0, i * .1, 0]}><cylinderGeometry args={[.05, .05, .1, 16]} /></mesh>)}
      {f > .02 && <mesh material={m.flame} position={[0, .7 + .1 * f, 0]} scale={[.08 * f, .2 * f, .08 * f]}><sphereGeometry args={[1, 16, 12]} /></mesh>}
    </group>
  </group>;
}
