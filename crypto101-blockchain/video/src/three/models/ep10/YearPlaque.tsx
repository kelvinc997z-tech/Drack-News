// YearPlaque: a dark stone plaque on a small plinth with a raised white year and a row of tiny blocks along its top edge.
// progress raises the year out of the stone; glow lights the edge strip green; label sets the year text.
import React, { useMemo } from 'react';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { darkGloss, gloss, glow as glowMat, GREEN } from '../../materials';
import type { ModelProps } from '../types';

const font = new FontLoader().parse(helvBold as any);
export function YearPlaque({ size = 1, glow = 0, progress = 1, label = '2009' }: ModelProps & { label?: string }) {
  const g = useMemo(() => { const t = new TextGeometry(label, { font, size: .5, depth: .08, curveSegments: 8, bevelEnabled: true, bevelThickness: .01, bevelSize: .008, bevelSegments: 2 }); t.center(); return t; }, [label]);
  const mS = useMemo(() => darkGloss('#2c3138', .45), []), mW = useMemo(() => gloss('#f3f4f6', .25), []), mG = useMemo(() => glowMat(GREEN, 1.1), []);
  return <group scale={size}>
    <mesh material={mS} position={[0, .12, 0]}><boxGeometry args={[2.4, .24, .9]} /></mesh>
    <mesh material={mS} position={[0, .95, 0]}><boxGeometry args={[2.1, 1.4, .3]} /></mesh>
    <mesh material={glow > 0 ? mG : mW} position={[0, .28, .3]}><boxGeometry args={[2.1, .04, .02]} /></mesh>
    <mesh geometry={g} material={mW} position={[0, .9, .1 + .06 * progress]} />
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} material={mW} position={[-.84 + i * .28, 1.75, 0]}><boxGeometry args={[.18, .18, .18]} /></mesh>)}
  </group>;
}
