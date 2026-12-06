// Medallion: a thick chrome disc with turned concentric grooves and a raised centre dome (no symbol, no logo).
// glow > 0 lights the outer rim. Extras: rot (spin, radians), tilt (towards camera).
import React, { useMemo } from 'react';
import { chrome, darkGloss, glow as glowMat, MINT, useMat } from '../../materials';
import type { ModelProps } from '../types';

export function Medallion({ size = 1, material, glow = 0, rot = 0, tilt = .25 }: ModelProps & { rot?: number; tilt?: number }) {
  const m = useMat(material, () => chrome('#e6e9ed', .12)); const mGroove = useMemo(() => chrome('#b9bec4', .35), []);
  const mInlay = useMemo(() => darkGloss('#1a1d20', .3), []); const mGlow = useMemo(() => glowMat(MINT, 1.6), []);
  return <group rotation={[Math.PI / 2 - tilt, rot, 0]} scale={size}>
    <mesh material={m}><cylinderGeometry args={[1.25, 1.25, .26, 96]} /></mesh>
    <mesh material={glow > 0 ? mGlow : m} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.25, .09, 16, 96]} /></mesh>
    {[1, -1].map(sd => <group key={sd} position={[0, .131 * sd, 0]} rotation={[sd > 0 ? 0 : Math.PI, 0, 0]}>
      <mesh material={mInlay} position={[0, .002, 0]}><cylinderGeometry args={[.98, .98, .004, 96]} /></mesh>
      {[.86, .66, .46].map(r => <mesh key={r} material={mGroove} position={[0, .01, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r, .025, 10, 96]} /></mesh>)}
      <mesh material={m} position={[0, .0, 0]} scale={[1, .35, 1]}><sphereGeometry args={[.3, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    </group>)}
  </group>;
}
