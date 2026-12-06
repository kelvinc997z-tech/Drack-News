// ChatBubble: an upright speech bubble in white gloss with a tail at the lower left and three typing dots.
// progress 0..1 pops the dots in one after another; glow > 0 lights the dots green.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ChatBubble({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const body = useMemo(() => new RoundedBoxGeometry(2.0, 1.3, .36, 6, .3), []);
  const mB = useMat(material, () => gloss('#f4f5f7', .28)); const mD = useMemo(() => darkGloss('#2a2d31', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const p = clamp01(progress);
  return <group scale={size}>
    <mesh geometry={body} material={mB} />
    <mesh material={mB} position={[-.55, -.72, 0]} rotation={[0, 0, .5]}><coneGeometry args={[.22, .5, 4]} /></mesh>
    {[-1, 0, 1].map(i => { const k = clamp01(p * 3 - (i + 1)); return <mesh key={i} material={glow > 0 ? mA : mD} position={[i * .45, 0, .19]} scale={k + .001}><sphereGeometry args={[.13, 24, 16]} /></mesh>; })}
  </group>;
}
