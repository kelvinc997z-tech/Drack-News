// ServerRack: a dark server cabinet with stacked chrome-faced units and a status LED on each (a mining pool or a node).
// glow > 0 lights the LEDs green; progress 0..1 lights them one by one from the top; blink (seconds) makes lit LEDs flicker.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

export function ServerRack({ size = 1, material, glow = 0, progress = 1, blink }: ModelProps & { blink?: number }) {
  const body = useMemo(() => new RoundedBoxGeometry(1.0, 2.0, .9, 4, .06), []);
  const mB = useMat(material, () => darkGloss('#1b1d20', .35)); const mU = useMemo(() => chrome('#c9ced3', .2), []);
  const mL = useMemo(() => darkGloss('#3a3e43', .3), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const n = Math.round(clamp01(progress) * 6);
  return <group scale={size}>
    <mesh geometry={body} material={mB} position={[0, 1.0, 0]} />
    {[0, 1, 2, 3, 4, 5].map(i => <group key={i} position={[0, 1.7 - i * .28, .455]}>
      <mesh material={mU}><boxGeometry args={[.84, .2, .01]} /></mesh>
      <mesh material={glow > 0 && i < n && (blink === undefined || Math.sin(blink * 9 + i * 2.1) > -.3) ? mA : mL} position={[.3, 0, .01]}><circleGeometry args={[.035, 16]} /></mesh>
      {[-.3, -.2, -.1].map(x => <mesh key={x} material={mL} position={[x, 0, .008]}><planeGeometry args={[.06, .12]} /></mesh>)}
    </group>)}
  </group>;
}
