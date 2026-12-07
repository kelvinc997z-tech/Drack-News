// ShieldDome: a glass half-dome with a chrome ring at its base over a dark round plinth (protection that still holds).
// progress 0..1 lowers the dome down over the plinth; glow > 0 lights the base ring; children sit on the plinth.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ShieldDome({ size = 1, material, glow = 0, progress = 1, children }: ModelProps & { children?: React.ReactNode }) {
  const mG = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transmission: .92, roughness: .05, thickness: .2, transparent: true, opacity: .28, side: THREE.DoubleSide }), []);
  const mC = useMat(material, () => chrome('#dfe3e7', .12)); const mD = useMemo(() => darkGloss('#222529', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.3), []);
  const y = (1 - clamp01(progress)) * 1.6;
  return <group scale={size}>
    <mesh material={mD} position={[0, .1, 0]}><cylinderGeometry args={[1.25, 1.35, .2, 48]} /></mesh>
    <group position={[0, .2, 0]}>{children}</group>
    <group position={[0, .2 + y, 0]}>
      <mesh material={mG}><sphereGeometry args={[1.15, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh material={glow > 0 ? mA : mC} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.16, .05, 12, 64]} /></mesh>
    </group>
  </group>;
}
