// PizzaBox: a kraft cardboard pizza box with a hinged lid and a whole pizza inside (crust ring, sauce, cheese, pepperoni).
// progress opens the lid (0 closed, 1 open about 110 degrees); glow lights a green stripe on the lid's front edge.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const lam = (c: string) => new THREE.MeshStandardMaterial({ color: c, roughness: .85 });
export function PizzaBox({ size = 1, glow = 0, progress = 0 }: ModelProps) {
  const m = useMemo(() => ({ box: lam('#b98a55'), inner: lam('#d9b98c'), crust: lam('#c9873f'), sauce: lam('#b8392a'), cheese: lam('#f1c75b'),
    pep: lam('#8e2a1e'), g: glowMat(GREEN, 1.1), dark: lam('#6b4b2b') }), []);
  const W = 2.4, H = .28, a = -progress * 1.9;
  return <group scale={size}>
    <mesh material={m.box} position={[0, .02, 0]}><boxGeometry args={[W, .04, W]} /></mesh>
    {[[0, W / 2, W, .04], [0, -W / 2, W, .04], [W / 2, 0, .04, W], [-W / 2, 0, .04, W]].map(([x, z, w, d], i) =>
      <mesh key={i} material={m.box} position={[x, H / 2, z]}><boxGeometry args={[w, H, d]} /></mesh>)}
    <group position={[0, .06, 0]}>
      <mesh material={m.crust}><cylinderGeometry args={[1.05, 1.05, .1, 48]} /></mesh>
      <mesh material={m.sauce} position={[0, .055, 0]}><cylinderGeometry args={[.92, .92, .02, 48]} /></mesh>
      <mesh material={m.cheese} position={[0, .07, 0]}><cylinderGeometry args={[.86, .86, .02, 48]} /></mesh>
      {Array.from({ length: 9 }, (_, i) => { const r = i ? .55 : 0, q = i / 8 * Math.PI * 2; return <mesh key={i} material={m.pep} position={[Math.cos(q) * r, .09, Math.sin(q) * r]}><cylinderGeometry args={[.12, .12, .02, 24]} /></mesh>; })}
      {[0, 1, 2, 3].map(i => <mesh key={i} material={m.dark} position={[0, .085, 0]} rotation={[0, i * Math.PI / 4, 0]}><boxGeometry args={[1.9, .005, .015]} /></mesh>)}
    </group>
    <group position={[0, H, -W / 2]} rotation={[a, 0, 0]}>
      <mesh material={m.box} position={[0, .02, W / 2]}><boxGeometry args={[W, .04, W]} /></mesh>
      <mesh material={m.inner} position={[0, -.001, W / 2]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[W - .1, W - .1]} /></mesh>
      <mesh material={glow > 0 ? m.g : m.dark} position={[0, .045, W - .12]}><boxGeometry args={[W * .7, .01, .08]} /></mesh>
    </group>
  </group>;
}
