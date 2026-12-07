// PriceSlide: a price line drawn as a chrome tube over a dark baseplate with faint grid bars: it falls, bottoms, and turns up.
// progress 0..1 draws the line from left to right with a glowing bead at its head; glow > 0 makes the line green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

const PTS: [number, number][] = [[-1.3, 1.45], [-.9, 1.35], [-.55, 1.0], [-.2, .75], [.1, .3], [.35, .22], [.6, .5], [.9, .62], [1.3, .7]];
export function PriceSlide({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const mL = useMat(material, () => chrome('#dfe3e7', .1)); const mD = useMemo(() => darkGloss('#222529', .3), []);
  const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mG = useMemo(() => gloss('#5b6067', .4), []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(PTS.map(([x, y]) => new THREE.Vector3(x, y, 0))), []);
  const p = Math.max(.02, clamp01(progress));
  const tube = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve.getSpacedPoints(80).slice(0, Math.max(2, Math.round(p * 80)))), 80, .04, 8, false), [curve, p]);
  const head = curve.getPointAt(p);
  return <group scale={size}>
    <mesh material={mD} position={[0, .05, 0]}><boxGeometry args={[3, .1, .8]} /></mesh>
    {[.5, .9, 1.3].map(y => <mesh key={y} material={mG} position={[0, y, -.3]}><boxGeometry args={[2.8, .01, .01]} /></mesh>)}
    <mesh material={glow > 0 ? mA : mL} geometry={tube} />
    <mesh material={mA} position={[head.x, head.y, 0]}><sphereGeometry args={[.08, 16, 12]} /></mesh>
  </group>;
}
