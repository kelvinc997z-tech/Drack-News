// Stage: the transparent WebGL layer over the CSS studio gradient, with the camera, lights, environment and floor shadow.
// Each shot moves the camera itself (push or orbit below); the Stage just follows the props every frame.
import React, { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { Environment } from './materials';
import { lerp, eio, seg } from '../kit/timing';

type V3 = [number, number, number];

function CamRig({ cam, target }: { cam: V3; target: V3 }) {
  const { camera } = useThree();
  useLayoutEffect(() => { camera.position.set(...cam); camera.lookAt(...target); camera.updateProjectionMatrix(); });
  return null;
}

export const Stage: React.FC<{ children: React.ReactNode; cam?: V3; target?: V3; fov?: number; dark?: boolean; dpr?: number }> =
  ({ children, cam = [0, 1.2, 9], target = [0, 0, 0], fov = 28, dark = false, dpr = 1 }) => (
    <ThreeCanvas width={1080} height={1920} style={{ position: 'absolute', inset: 0 }} gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      dpr={dpr} camera={{ position: cam, fov, near: .1, far: 100 }} onCreated={({ camera, gl }) => { camera.lookAt(...target); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = dark ? 1.05 : 1.0; }}>
      <CamRig cam={cam} target={target} />
      <Environment intensity={dark ? .9 : 1.1} />
      <ambientLight intensity={dark ? .15 : .35} />
      <directionalLight position={[3, 6, 5]} intensity={dark ? 1.4 : 1.1} />
      <directionalLight position={[-5, 2, -3]} intensity={.5} color={'#cfefff'} />
      {children}
    </ThreeCanvas>);
export const Studio = Stage;   // older name used by the episode-2 shots

// soft contact shadow: a radial-gradient disc on the floor
const shadowTex = (() => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(.55, 'rgba(0,0,0,.18)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
})();
export const Shadow = ({ x = 0, z = 0, y = -1, w = 2.6, d = 2.6, opacity = 1 }: { x?: number; z?: number; y?: number; w?: number; d?: number; opacity?: number }) =>
  <mesh position={[x, y, z]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[w, d]} /><meshBasicMaterial map={shadowTex} transparent opacity={opacity} depthWrite={false} /></mesh>;

// camera moves: a slow push-in over the shot (t seconds since the cut, d shot length), or a slow orbit around the target
export const push = (t: number, d: number, z0 = 9.4, z1 = 8.8, y = 1.2): V3 => [0, y, lerp(z0, z1, eio(seg(t, 0, d)))];
export const orbit = (t: number, d: number, { r = 1.2, speed = .2, y = 3.4, z0 = 8.6, z1 = 8.0 } = {}): V3 => [Math.sin(t * speed) * r, y, lerp(z0, z1, eio(seg(t, 0, d)))];
