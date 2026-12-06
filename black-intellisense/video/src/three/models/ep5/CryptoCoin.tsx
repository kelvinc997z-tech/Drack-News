// CryptoCoin: a crypto coin standing upright, with a raised rim and the asset's symbol on both faces. variant 'btc' is the
// Bitcoin logo (public domain: orange disc, white B with two strokes, tilted 14 degrees); 'eth' is the Ethereum diamond
// (Ethereum Foundation logo, CC BY 3.0) in silver on a dark disc; 'usd' is a generic dollar stablecoin, a white disc with a
// dark "$" (no issuer's logo). glow > 0 lights the rim green. progress turns the coin about its vertical axis (1 = one turn).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { chrome, gloss, darkGloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

export const BITCOIN_ORANGE = '#F7931A';
const font = new FontLoader().parse(helvBold as any);
const text = (s: string, size: number) => { const g = new TextGeometry(s, { font, size, depth: .05, curveSegments: 8, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 }); g.center(); return g; };

function Symbol({ variant }: { variant: 'btc' | 'eth' | 'usd' }) {
  const mW = useMemo(() => gloss('#ffffff', .25), []); const mD = useMemo(() => darkGloss('#1b1d20', .3), []);
  const mS = useMemo(() => chrome('#e9ecef', .12), []); const mS2 = useMemo(() => chrome('#b9bec4', .2), []);
  const b = useMemo(() => text('B', 1.0), []); const usd = useMemo(() => text('$', 1.15), []);
  if (variant === 'btc') return <group rotation={[0, 0, -14 * Math.PI / 180]}>
    <mesh geometry={b} material={mW} />
    {[-.16, .14].map(x => [.62, -.62].map(y => <mesh key={x + ':' + y} material={mW} position={[x, y, 0]}><boxGeometry args={[.1, .26, .074]} /></mesh>))}
  </group>;
  if (variant === 'usd') return <mesh geometry={usd} material={mD} />;
  // eth: two stacked pyramids (upper and lower halves of the diamond), the right faces lighter like the logo
  return <group scale={[.62, .9, .62]}>
    <mesh material={mS} position={[0, .28, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[.7, 1.1, 4, 1]} /></mesh>
    <mesh material={mS2} position={[0, -.62, 0]} rotation={[Math.PI, Math.PI / 4, 0]}><coneGeometry args={[.7, .62, 4, 1]} /></mesh>
  </group>;
}

export function CryptoCoin({ size = 1, glow = 0, progress = 0, variant = 'btc' }: ModelProps & { variant?: 'btc' | 'eth' | 'usd' }) {
  const mFace = useMemo(() => variant === 'btc' ? new THREE.MeshLambertMaterial({ color: BITCOIN_ORANGE, emissive: BITCOIN_ORANGE, emissiveIntensity: .35 })
    : variant === 'eth' ? darkGloss('#202328', .3) : gloss('#f3f4f6', .26), [variant]);
  const mRim = useMemo(() => variant === 'btc' ? new THREE.MeshStandardMaterial({ color: '#E07D0C', emissive: '#C86A05', emissiveIntensity: .25, metalness: .6, roughness: .3 })
    : chrome('#e3e6ea', .12), [variant]);
  const mA = useMemo(() => glowMat(GREEN, 1.0), []);
  const flat = variant === 'eth';
  return <group scale={size} rotation={[0, progress * Math.PI * 2, 0]}>
    <mesh material={mFace} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.25, 1.25, .2, 96]} /></mesh>
    <mesh material={glow > 0 ? mA : mRim}><torusGeometry args={[1.25, .07, 16, 96]} /></mesh>
    {[1, -1].map(sd => <group key={sd} rotation={[0, sd > 0 ? 0 : Math.PI, 0]} position={[0, 0, .1 * sd]}>
      <mesh material={mRim} position={[0, 0, .003]}><ringGeometry args={[1.08, 1.18, 96]} /></mesh>
      <group position={[0, 0, flat ? .02 : .03]} scale={flat ? [1, 1, .08] : 1}><Symbol variant={variant} /></group>
    </group>)}
  </group>;
}
