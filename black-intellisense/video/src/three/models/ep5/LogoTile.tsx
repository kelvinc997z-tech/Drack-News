// LogoTile: an app-icon style tile, white gloss with a chrome edge, carrying a company's favicon image on its front face.
// src is a file in public/ (staticFile path); the image is loaded before the frame renders. glow > 0 lights the edge green.
import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { continueRender, delayRender, staticFile } from 'remotion';
import { useThree } from '@react-three/fiber';
import { chrome, gloss, glow as glowMat, GREEN, useMat } from '../../materials';
import { type ModelProps } from '../types';

export function LogoTile({ size = 1, material, glow = 0, src = 'brand/blackintellisense-favicon.png' }: ModelProps & { src?: string }) {
  const [tex, setTex] = useState<THREE.Texture | null>(null); const advance = useThree(st => st.advance);
  const [handle] = useState(() => delayRender('LogoTile texture'));
  useEffect(() => {
    new THREE.TextureLoader().load(staticFile(src), t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t); },
      undefined, e => { console.error('LogoTile: could not load ' + src, e); continueRender(handle); });
  }, [src, handle]);
  useEffect(() => { if (tex) { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); } }, [tex, handle, advance]);
  const body = useMemo(() => new RoundedBoxGeometry(2.0, 2.0, .24, 8, .36), []);
  const face = useMemo(() => new RoundedBoxGeometry(1.84, 1.84, .02, 8, .3), []);
  const mB = useMat(material, () => chrome('#e6e9ed', .12)); const mA = useMemo(() => glowMat(GREEN, 1.0), []); const mW = useMemo(() => gloss('#ffffff', .3), []);
  const mF = useMemo(() => tex ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : null, [tex]);
  return <group scale={size}>
    <mesh geometry={body} material={glow > 0 ? mA : mB} />
    <mesh geometry={face} material={mW} position={[0, 0, .12]} />
    {mF && <mesh material={mF} position={[0, 0, .14]}><planeGeometry args={[1.7, 1.7]} /></mesh>}
  </group>;
}
