// DeskCalendar: a standing tear-off desk calendar: a dark base and board, a ring binder and a stack of white pages with a month label.
// progress 0..1 flips the front pages up and over the top, one by one (three pages); glow > 0 lights the binder rings.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import { clamp01, type ModelProps } from '../types';

const font = new FontLoader().parse(helvBold as any);
export function DeskCalendar({ size = 1, glow = 0, progress = 0, label = 'JAN' }: ModelProps & { label?: string }) {
  const t = useMemo(() => { const g = new TextGeometry(label, { font, size: .42, depth: .02, curveSegments: 6 }); g.center(); return g; }, [label]);
  const mD = useMemo(() => darkGloss('#25282c', .35), []); const mP = useMemo(() => gloss('#f6f6f4', .5), []); const mC = useMemo(() => chrome('#dfe3e7', .14), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []); const mK = useMemo(() => gloss('#2a2d31', .4), []);
  const p = clamp01(progress) * 3;
  return <group scale={size} rotation={[0, -.25, 0]}>
    <mesh material={mD} position={[0, .06, .1]}><boxGeometry args={[2.2, .12, .9]} /></mesh>
    <group position={[0, .12, -.1]} rotation={[-.2, 0, 0]}>
      <mesh material={mD} position={[0, 1.05, -.05]}><boxGeometry args={[2, 2.1, .08]} /></mesh>
      {[0, 1, 2, 3].map(i => { const f = Math.min(1, Math.max(0, p - i)); return <group key={i} position={[0, 2.0, 0]} rotation={[-f * 3.0 + 0, 0, 0]}>
        <mesh material={mP} position={[0, -.9, .03 + i * .004]}><boxGeometry args={[1.8, 1.8, .012]} /></mesh>
        {i === 3 && <mesh geometry={t} material={mK} position={[0, -.9, .05]} />}</group>; })}
      {Array.from({ length: 6 }, (_, i) => <mesh key={i} material={glow > 0 ? mA : mC} position={[-.75 + i * .3, 2.02, .03]} rotation={[0, 0, 0]}><torusGeometry args={[.07, .02, 8, 20]} /></mesh>)}
    </group>
  </group>;
}
