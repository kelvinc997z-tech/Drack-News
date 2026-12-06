// CandleScreen: a trading monitor on a stand showing a candlestick chart: green candles close up, grey candles close down.
// progress 0..1 draws the candles in from left to right; glow > 0 lights the last candle's outline (the live price).
import React, { useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { clamp01, type ModelProps } from '../types';

// [open, close, low, high] in screen units, a rising chart with a few pullbacks
const C: [number, number, number, number][] = [[.1, .25, .05, .3], [.25, .2, .14, .3], [.2, .38, .17, .44], [.38, .32, .27, .42], [.32, .5, .3, .56],
  [.5, .58, .45, .66], [.58, .5, .44, .62], [.5, .66, .48, .72], [.66, .78, .6, .84], [.78, .72, .66, .82], [.72, .9, .7, .96]];

export function CandleScreen({ size = 1, material, glow = 0, progress = 1 }: ModelProps) {
  const frame = useMemo(() => new RoundedBoxGeometry(2.6, 1.6, .12, 4, .06), []);
  const mF = useMat(material, () => chrome('#dfe3e7', .14)); const mG = useMemo(() => darkGloss('#0f1113', .12), []);
  const mUp = useMemo(() => glowMat(GREEN, .55), []); const mDn = useMemo(() => gloss('#8d9298', .4), []); const mA = useMemo(() => glowMat(GREEN, 1.2), []);
  const mGrid = useMemo(() => gloss('#2a2d31', .5), []);
  const n = Math.round(clamp01(progress) * C.length);
  return <group scale={size}>
    <mesh geometry={frame} material={mF} position={[0, 1.3, 0]} />
    <mesh material={mG} position={[0, 1.3, .062]}><planeGeometry args={[2.44, 1.44]} /></mesh>
    {[.3, .6, .9, 1.2].map(y => <mesh key={y} material={mGrid} position={[0, .65 + y, .064]}><planeGeometry args={[2.3, .008]} /></mesh>)}
    <group position={[-1.05, .62, .066]}>
      {C.slice(0, n).map(([o, c, l, h], i) => { const up = c >= o, x = i * .21, s = 1.2;
        return <group key={i} position={[x, 0, 0]}>
          {glow > 0 && i === C.length - 1 && <mesh material={mA} position={[0, (o + c) / 2 * s, -.001]}><planeGeometry args={[.16, Math.abs(c - o) * s + .06]} /></mesh>}
          <mesh material={up ? mUp : mDn} position={[0, (l + h) / 2 * s, 0]}><planeGeometry args={[.018, (h - l) * s]} /></mesh>
          <mesh material={up ? mUp : mDn} position={[0, (o + c) / 2 * s, .001]}><planeGeometry args={[.11, Math.max(.02, Math.abs(c - o) * s)]} /></mesh>
        </group>; })}
    </group>
    <mesh material={mF} position={[0, .25, -.05]}><boxGeometry args={[.16, .5, .08]} /></mesh>
    <mesh material={mF} position={[0, .02, 0]}><boxGeometry args={[.9, .04, .5]} /></mesh>
  </group>;
}
