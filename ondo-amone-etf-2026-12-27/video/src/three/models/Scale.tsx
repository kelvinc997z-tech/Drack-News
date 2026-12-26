// Balance scale: chrome post and beam, two glossy pans on chain-like rods. progress = how level the beam is (1 level,
// 0 tipped to the left); glow lights the beam's centre pin.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { darkGloss, glow as glowMat, GREEN, useMat } from '../materials';
import type { ModelProps } from './types';

export function Scale({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const tilt = (1 - progress) * .26;                     // radians, left side down
  const mC = useMat(material, () => darkGloss('#2b2f34', .3)); const mP = mC;   // dark on the light studio; pass material="white" on the dark one
  const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mD = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6b7078', roughness: .5 }), []);
  const arm = 1.15, lift = Math.sin(tilt) * arm;
  const Pan = ({ x, y }: { x: number; y: number }) => <group position={[x, y, 0]}>
    <mesh material={mC} position={[0, .5, 0]}><cylinderGeometry args={[.035, .035, 1, 12]} /></mesh>
    <mesh material={mP} position={[0, -.04, 0]}><cylinderGeometry args={[.5, .42, .1, 48]} /></mesh>
  </group>;
  return <group scale={size}>
    <mesh material={mD} position={[0, -.78, 0]}><cylinderGeometry args={[.62, .72, .14, 48]} /></mesh>
    <mesh material={mC} position={[0, .05, 0]}><cylinderGeometry args={[.09, .11, 1.6, 24]} /></mesh>
    <group position={[0, .9, 0]} rotation={[0, 0, tilt]}>
      <mesh material={mC}><boxGeometry args={[2.4, .12, .14]} /></mesh>
      <mesh material={glow > 0 ? mA : mC} position={[0, 0, .08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.1, .1, .08, 24]} /></mesh>
    </group>
    <Pan x={-arm * Math.cos(tilt)} y={.9 + lift - 1.0} />
    <Pan x={arm * Math.cos(tilt)} y={.9 - lift - 1.0} />
  </group>;
}
