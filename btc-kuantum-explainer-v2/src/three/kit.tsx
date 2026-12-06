// 3D kit: a chrome/white "studio" look built entirely locally (three.js RoomEnvironment → PMREM; no HDR download),
// plus the film's objects, all built from primitives: ₿ token coin, padlock, key, quantum chip, domino, document slab, block.
import React, { useLayoutEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';

export const GREEN = '#4CD359', MINT = '#7FE9B2';

function Env({ intensity = 1 }: { intensity?: number }) {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.035).texture;
    scene.environment = tex; (scene as any).environmentIntensity = intensity;
    return () => { tex.dispose(); pm.dispose(); };
  }, [gl, scene, intensity]);
  return null;
}

// soft contact shadow: a radial-gradient disc on the floor
const shadowTex = (() => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(.55, 'rgba(0,0,0,.18)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t;
})();
export const Shadow = ({ x = 0, z = 0, y = -1, w = 2.6, d = 2.6, opacity = 1 }: any) =>
  <mesh position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[w, d]} /><meshBasicMaterial map={shadowTex} transparent opacity={opacity} depthWrite={false} /></mesh>;

// camera follows the props every frame (each shot computes its own push or orbit)
function CamRig({ cam, target }: { cam: [number, number, number]; target: [number, number, number] }) {
  const { camera } = useThree();
  useLayoutEffect(() => { camera.position.set(...cam); camera.lookAt(...target); camera.updateProjectionMatrix(); });
  return null;
}

// Studio: transparent WebGL canvas over the CSS gradient background
export const Studio: React.FC<{ children: React.ReactNode; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; dark?: boolean; dpr?: number }> =
  ({ children, cam = [0, 1.2, 9], target = [0, 0, 0], fov = 28, dark = false, dpr = 1 }) => (
    <ThreeCanvas width={1080} height={1920} style={{ position: 'absolute', inset: 0 }} gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      dpr={dpr} camera={{ position: cam, fov, near: .1, far: 100 }} onCreated={({ camera, gl }) => { camera.lookAt(...target); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = dark ? 1.05 : 1.0; }}>
      <CamRig cam={cam} target={target} />
      <Env intensity={dark ? .9 : 1.1} />
      <ambientLight intensity={dark ? .15 : .35} />
      <directionalLight position={[3, 6, 5]} intensity={dark ? 1.4 : 1.1} />
      <directionalLight position={[-5, 2, -3]} intensity={.5} color={'#cfefff'} />
      {children}
    </ThreeCanvas>);

export const chrome = (c = '#f2f4f6', r = .16) => new THREE.MeshStandardMaterial({ color: c, metalness: 1, roughness: r });
export const gloss = (c = '#f4f5f7', r = .28) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0, roughness: r, clearcoat: 1, clearcoatRoughness: .12 });
// accent glow: mint body with a green emissive core, like the reference's lit cubes
export const glow = (c = MINT, k = 1.6, e = GREEN) => new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: k, roughness: .35 });

const font = new FontLoader().parse(helvBold as any);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ₿-style token: chrome disc, raised rim, an extruded B with two short strokes (generic, not a logo copy)
export function Coin({ rot = 0, tilt = .25, scale = 1, glowRim = 0 }: { rot?: number; tilt?: number; scale?: number; glowRim?: number }) {
  const bGeo = useMemo(() => { const g = new TextGeometry('B', { font, size: .95, depth: .06, curveSegments: 6, bevelEnabled: true, bevelThickness: .015, bevelSize: .012, bevelSegments: 2 }); g.center(); return g; }, []);
  const m = useMemo(() => chrome('#e4e8ec', .13), []); const mFace = useMemo(() => chrome('#d9dde2', .3), []);
  const mDark = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#141619', roughness: .25, metalness: .2, clearcoat: 1, clearcoatRoughness: .08 }), []);
  const mGlow = useMemo(() => glow(MINT, 1.6), []);
  return <group rotation={[Math.PI / 2 - tilt, rot, 0]} scale={scale}>
    <mesh material={m}><cylinderGeometry args={[1.25, 1.25, .2, 96]} /></mesh>
    <mesh material={glowRim > 0 ? mGlow : m} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.25, .07, 16, 96]} /></mesh>
    {[1, -1].map(sd => <group key={sd} rotation={[sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? 0 : Math.PI, 0]} position={[0, .101 * sd, 0]}>
      <mesh material={mDark} position={[0, 0, .002]}><circleGeometry args={[1.02, 96]} /></mesh>
      <mesh material={mFace} position={[0, 0, .004]}><ringGeometry args={[1.02, 1.08, 96]} /></mesh>
      <mesh geometry={bGeo} material={m} position={[.02, 0, .03]} />
      {[-.17, .13].map(x => <mesh key={x} material={m} position={[x, .6, .03]}><boxGeometry args={[.11, .26, .07]} /></mesh>)}
      {[-.17, .13].map(x => <mesh key={'b' + x} material={m} position={[x, -.6, .03]}><boxGeometry args={[.11, .26, .07]} /></mesh>)}
    </group>)}
  </group>;
}

// padlock: rounded glossy body, chrome shackle (opens by lifting), keyhole
export function Padlock({ open = 0, accent = 0, scale = 1 }: { open?: number; accent?: number; scale?: number }) {
  const body = useMemo(() => new RoundedBoxGeometry(2.0, 1.6, .7, 6, .22), []);
  const mB = useMemo(() => gloss('#f3f4f6'), []); const mS = useMemo(() => chrome('#e9ecef', .12), []);
  const mA = useMemo(() => glow(GREEN, 1.0), []); const mK = useMemo(() => new THREE.MeshStandardMaterial({ color: '#15171a', roughness: .5 }), []);
  return <group scale={scale}>
    <mesh geometry={body} material={mB} position={[0, -.3, 0]} />
    <group position={[0, .5 + open * .55, 0]}>
      <mesh material={accent ? mA : mS} position={[0, .45, 0]}><torusGeometry args={[.62, .13, 20, 64, Math.PI]} /></mesh>
      <mesh material={accent ? mA : mS} position={[-.62, .1, 0]}><cylinderGeometry args={[.13, .13, .7, 24]} /></mesh>
      <mesh material={accent ? mA : mS} position={[.62, .1 + open * -.2, 0]}><cylinderGeometry args={[.13, .13, .7 - open * .4, 24]} /></mesh>
    </group>
    <mesh material={mK} position={[0, -.18, .36]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.13, .13, .02, 32]} /></mesh>
    <mesh material={mK} position={[0, -.42, .36]}><boxGeometry args={[.09, .32, .02]} /></mesh>
  </group>;
}

export function Key({ scale = 1, accent = false }: { scale?: number; accent?: boolean }) {
  const m = useMemo(() => accent ? glow(GREEN, 1.0) : chrome('#e6e9ec', .14), [accent]);
  return <group scale={scale}>
    <mesh material={m}><torusGeometry args={[.42, .12, 20, 64]} /></mesh>
    <mesh material={m} position={[1.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.09, .09, 1.5, 20]} /></mesh>
    {[1.45, 1.75].map(x => <mesh key={x} material={m} position={[x, -.2, 0]}><boxGeometry args={[.12, .3, .1]} /></mesh>)}
  </group>;
}

// quantum chip: dark glossy package, chrome pins that slide in with `build`, a mint core whose glow can pulse or switch off
export function Chip({ pulse = .5, scale = 1, build = 1, off = false }: { pulse?: number; scale?: number; build?: number; off?: boolean }) {
  const body = useMemo(() => new RoundedBoxGeometry(2.2, .32, 2.2, 4, .08), []);
  const top = useMemo(() => new RoundedBoxGeometry(1.2, .1, 1.2, 3, .04), []);
  const mB = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#16181b', roughness: .35, clearcoat: 1, clearcoatRoughness: .1 }), []);
  const mP = useMemo(() => chrome('#dfe3e7', .2), []); const mC = useMemo(() => glow(MINT, 1), []);
  mC.emissiveIntensity = off ? 0 : .4 + pulse * 2.2; mC.color.set(off ? '#9a9ea3' : MINT);
  const pins: [number, number, number, number][] = [];
  for (let i = 0; i < 7; i++) { const u = -.9 + i * .3; pins.push([u, 1.22, 0, 0], [u, -1.22, 0, 0], [1.22, u, 1, 0], [-1.22, u, 1, 0]); }
  return <group scale={scale}>
    <mesh geometry={body} material={mB} />
    <mesh geometry={top} material={mC} position={[0, .2, 0]} />
    {pins.map(([a, b, r], i) => { const k = clamp01(build * 1.6 - (i % 7) * .09), out = 1 + (1 - k) * .9; return k > 0 && <mesh key={i} material={mP} position={[a * (r ? out : 1), -.05, b * (r ? 1 : out)]} rotation={[0, r ? Math.PI / 2 : 0, 0]}>
      <boxGeometry args={[.12, .08, .32]} /></mesh>; })}
  </group>;
}

export function Domino({ tip = 0, x = 0, mat }: { tip?: number; x?: number; mat?: THREE.Material }) {
  const g = useMemo(() => new RoundedBoxGeometry(.5, 2.0, 1.0, 4, .06), []);
  const m = useMemo(() => mat ?? gloss('#f2f3f5', .22), [mat]);
  return <group position={[x + .25, -1, 0]} rotation={[0, 0, -tip * 1.2]}><mesh geometry={g} material={m} position={[-.25, 1, 0]} /></group>;
}

export function Slab({ w = 1.4, h = 1.9, d = .08, mat }: { w?: number; h?: number; d?: number; mat?: THREE.Material }) {
  const g = useMemo(() => new RoundedBoxGeometry(w, h, d, 3, .03), [w, h, d]);
  const m = useMemo(() => mat ?? gloss('#f7f7f8', .35), [mat]);
  return <mesh geometry={g} material={m} />;
}

export function Block({ size = .6, lit = 0 }: { size?: number; lit?: number }) {
  const g = useMemo(() => new RoundedBoxGeometry(size, size, size, 3, size * .12), [size]);
  const m = useMemo(() => gloss('#eef0f2', .25), []); const mG = useMemo(() => glow(GREEN, .8), []);
  return <mesh geometry={g} material={lit > .5 ? mG : m} />;
}
