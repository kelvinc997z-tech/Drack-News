// Materials and lighting for the chrome/white studio look. Everything is local: reflections come from three's procedural
// RoomEnvironment through PMREM (no HDR file to download). Polish models by tuning these presets first.
import { useLayoutEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GREEN, MINT } from '../kit/tokens';

export { GREEN, MINT };
// mirror-like metal (coin, shackle, pins, key)
export const chrome = (c = '#f2f4f6', r = .16) => new THREE.MeshStandardMaterial({ color: c, metalness: 1, roughness: r });
// glossy white plastic with clear coat (padlock body, cubes, documents, dominoes)
export const gloss = (c = '#f4f5f7', r = .28) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0, roughness: r, clearcoat: 1, clearcoatRoughness: .12 });
// accent glow: mint body with a green emissive core, like the reference's lit cubes
export const glow = (c = MINT, k = 1.6, e = GREEN) => new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: k, roughness: .35 });
// near-black glossy (chip package, coin face)
export const darkGloss = (c = '#16181b', r = .35) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 1, clearcoatRoughness: .1 });

// Named presets for the `material` prop every model accepts. Undefined = the model's own tuned default.
export type MaterialPreset = 'chrome' | 'white' | 'dark' | 'glow';
export const PRESETS: Record<MaterialPreset, () => THREE.Material> = {
  chrome: () => chrome('#e9ecef', .14),
  white: () => gloss('#f3f4f6', .26),
  dark: () => darkGloss(),
  glow: () => glow(GREEN, 1.0),
};
// the preset if one is given, else the model's default factory; created once per mounted model
export function useMat(preset: MaterialPreset | undefined, fallback: () => THREE.Material, deps: unknown[] = []) {
  return useMemo(() => (preset ? PRESETS[preset]() : fallback()), [preset, ...deps]);
}

// Image-based lighting from RoomEnvironment; used by Stage
export function Environment({ intensity = 1 }: { intensity?: number }) {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.035).texture;
    scene.environment = tex; (scene as any).environmentIntensity = intensity;
    return () => { tex.dispose(); pm.dispose(); };
  }, [gl, scene, intensity]);
  return null;
}
