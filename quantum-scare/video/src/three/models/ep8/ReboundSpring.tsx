// ReboundSpring: a chrome coil spring on a dark base with a flat plate on top (a rebound).
// progress 0..1 squeezes the spring down and lets it spring back past its rest height and settle; glow > 0 lights the plate edge;
// children ride on the plate.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ReboundSpring({ size = 1, material, glow = 0, progress = 0, children }: ModelProps & { children?: React.ReactNode }) {
  const mC = useMat(material, () => chrome('#dfe3e7', .1)); const mD = useMemo(() => darkGloss('#222529', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const p = clamp01(progress);
  const h = p < .35 ? 1 - .55 * Math.sin(p / .35 * Math.PI / 2) : .45 + .55 * (1 + .35 * Math.exp(-(p - .35) * 6) * Math.sin((p - .35) * 14) + (1 - Math.exp(-(p - .35) * 8)) * 0) * Math.min(1, (p - .35) * 4 + .2);
  const H = 1.2 * Math.max(.4, h);
  const coil = useMemo(() => { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2 * 6; pts.push(new THREE.Vector3(Math.cos(a) * .4, i / 240, Math.sin(a) * .4)); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 480, .045, 8, false); }, []);
  return <group scale={size}>
    <mesh material={mD} position={[0, .06, 0]}><cylinderGeometry args={[.6, .65, .12, 40]} /></mesh>
    <mesh material={mC} geometry={coil} position={[0, .12, 0]} scale={[1, H, 1]} />
    <group position={[0, .12 + H, 0]}>
      <mesh material={mD} position={[0, .04, 0]}><cylinderGeometry args={[.55, .55, .08, 40]} /></mesh>
      <mesh material={glow > 0 ? mA : mC} position={[0, .04, 0]}><torusGeometry args={[.55, .025, 8, 48]} /></mesh>
      <group position={[0, .08, 0]}>{children}</group>
    </group>
  </group>;
}
