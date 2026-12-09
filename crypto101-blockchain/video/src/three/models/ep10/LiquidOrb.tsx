// LiquidOrb: a "liquid glass" drop: a clear, iridescent glass blob whose surface ripples like liquid. t drives the ripple
// (seconds); tint and depth colour the glass (a short depth reads better on the light studio); progress morphs it from a flat puddle (0) to a round drop (1); glow tints the inner core green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export function LiquidOrb({ size = 1, glow = 0, progress = 1, t = 0, amp = .05, tint = '#bfe6ff', depth = 2.5 }: ModelProps & { t?: number; amp?: number; tint?: string; depth?: number }) {
  const base = useMemo(() => new THREE.IcosahedronGeometry(1, 24), []);
  const geo = useMemo(() => base.clone(), [base]);
  const mGlass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: .03, transmission: 1, thickness: .7, ior: 1.3,
    iridescence: 1, iridescenceIOR: 1.4, iridescenceThicknessRange: [250, 800], clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.5,
    attenuationColor: new THREE.Color(tint), attenuationDistance: depth, specularIntensity: 1 }), [tint, depth]);
  const mCore = useMemo(() => glowMat(GREEN, .9), []);
  const mCoreOff = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7fc4ff', emissive: '#3b8fd9', emissiveIntensity: .7, roughness: .3 }), []);
  // ripple: three travelling sine waves over the sphere, flattened toward a puddle while progress < 1
  const p = base.attributes.position as THREE.BufferAttribute, q = geo.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3();
  const flat = .35 + .65 * progress;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const r = 1 + amp * (Math.sin(v.x * 3.1 + t * 2.3) * Math.sin(v.y * 2.7 + t * 1.7) + .6 * Math.sin(v.z * 4.3 - t * 2.9) + .4 * Math.sin((v.x + v.y) * 5 + t * 3.4));
    q.setXYZ(i, v.x * r * (2 - flat), v.y * r * flat, v.z * r * (2 - flat));
  }
  q.needsUpdate = true; geo.computeVertexNormals();
  return <group scale={size}>
    <mesh geometry={geo} material={mGlass} />
    <mesh material={glow > 0 ? mCore : mCoreOff} scale={[.32 * (2 - flat), .32 * flat, .32 * (2 - flat)]} position={[0, 0, 0]}><sphereGeometry args={[1, 32, 24]} /></mesh>
  </group>;
}
