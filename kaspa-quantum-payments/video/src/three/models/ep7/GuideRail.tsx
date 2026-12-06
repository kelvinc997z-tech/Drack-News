// GuideRail: a chrome S-shaped rail on a dark base with a small coin that can only travel along it (a covenant: rules for where a coin goes next).
// progress 0..1 moves the coin from start to end; glow > 0 lights the rail.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function GuideRail({ size = 1, material, glow = 0, progress = 0 }: ModelProps) {
  const mR = useMat(material, () => chrome('#dfe3e7', .1)); const mD = useMemo(() => darkGloss('#222529', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.1), []); const mK = useMemo(() => gloss('#f4f5f6', .25), []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(-1.2, .2, .5), new THREE.Vector3(-.6, .2, -.4), new THREE.Vector3(.1, .2, .3), new THREE.Vector3(.7, .2, -.3), new THREE.Vector3(1.2, .2, .4)]), []);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 120, .04, 10, false), [curve]);
  const pt = curve.getPointAt(clamp01(progress)), tg = curve.getTangentAt(clamp01(progress));
  return <group scale={size}>
    <mesh material={mD} position={[0, .05, 0]}><boxGeometry args={[2.8, .1, 1.4]} /></mesh>
    {[-.05, .05].map(o => <mesh key={o} material={glow > 0 ? mA : mR} geometry={tube} position={[0, 0, o * 3]} />)}
    {[-1.2, 1.2].map(x => <mesh key={x} material={mR} position={[x, .2, curve.getPointAt(x < 0 ? 0 : 1).z]}><sphereGeometry args={[.07, 16, 12]} /></mesh>)}
    <group position={[pt.x, .4, pt.z]} rotation={[0, Math.atan2(-tg.z, tg.x), 0]}>
      <mesh material={mK} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.2, .2, .07, 32]} /></mesh>
    </group>
  </group>;
}
