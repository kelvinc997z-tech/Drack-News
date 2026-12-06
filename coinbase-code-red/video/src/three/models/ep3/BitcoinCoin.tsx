// BitcoinCoin: the Bitcoin logo as a coin. Orange disc (#F7931A) with a raised rim and the white Bitcoin symbol on both
// faces (matte Lambert face plus a little emission: the studio's reflections washed a glossy orange out to beige, so the face is matte to read as the logo's #F7931A): a bold B with two strokes through the top and bottom, tilted 14 degrees clockwise like the logo. The Bitcoin
// logo is in the public domain. glow > 0 lights the rim. Extras: rot (spin, radians), tilt (towards camera).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { gloss, glow as glowMat, MINT } from '../../materials';
import type { ModelProps } from '../types';

export const BITCOIN_ORANGE = '#F7931A';
const font = new FontLoader().parse(helvBold as any);
const LOGO_TILT = -14 * Math.PI / 180;

export function BitcoinCoin({ size = 1, glow = 0, rot = 0, tilt = .25 }: ModelProps & { rot?: number; tilt?: number }) {
  const bGeo = useMemo(() => { const g = new TextGeometry('B', { font, size: 1.0, depth: .05, curveSegments: 8, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 }); g.center(); return g; }, []);
  const mO = useMemo(() => new THREE.MeshLambertMaterial({ color: BITCOIN_ORANGE, emissive: BITCOIN_ORANGE, emissiveIntensity: .35 }), []);
  const mRim = useMemo(() => new THREE.MeshStandardMaterial({ color: '#E07D0C', emissive: '#C86A05', emissiveIntensity: .25, metalness: .6, roughness: .3 }), []);
  const mW = useMemo(() => gloss('#ffffff', .25), []); const mG = useMemo(() => glowMat(MINT, 1.6), []);
  return <group rotation={[Math.PI / 2 - tilt, rot, 0]} scale={size}>
    <mesh material={mO}><cylinderGeometry args={[1.25, 1.25, .2, 96]} /></mesh>
    <mesh material={glow > 0 ? mG : mRim} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.25, .07, 16, 96]} /></mesh>
    {[1, -1].map(sd => <group key={sd} rotation={[sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? 0 : Math.PI, 0]} position={[0, .101 * sd, 0]}>
      <mesh material={mRim} position={[0, 0, .003]}><ringGeometry args={[1.08, 1.18, 96]} /></mesh>
      <group rotation={[0, 0, LOGO_TILT]} position={[0, 0, .03]}>
        <mesh geometry={bGeo} material={mW} position={[.03, 0, 0]} />
        {[-.16, .12].map(x => <mesh key={x} material={mW} position={[x, .62, 0]}><boxGeometry args={[.12, .28, .074]} /></mesh>)}
        {[-.16, .12].map(x => <mesh key={'b' + x} material={mW} position={[x, -.62, 0]}><boxGeometry args={[.12, .28, .074]} /></mesh>)}
      </group>
    </group>)}
  </group>;
}
