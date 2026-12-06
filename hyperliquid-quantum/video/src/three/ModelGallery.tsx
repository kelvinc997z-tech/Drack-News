// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, SealStamp, SealDisc, QuarterDial, Smartphone, Megaphone, NodeTower, Staircase, PlugSocket, Wallet, FishHook, Gauge, Telescope } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'SealStamp', props: 'size, material, glow (head edge), progress (press), head, headDrop', target: [0, .5, 0], shadow: [-.12, 1.4, 1.4],
    render: (p, g, t) => <group position={[0, .05, 0]} rotation={[0, t * .2, 0]}><SealStamp size={.42} glow={g} progress={Math.sin(p * Math.PI)} /></group> },
  { name: 'SealDisc', props: 'size, material, glow (mark), progress (mark depth)', cam: [0, 3.4, 8.4], target: [0, .2, 0], shadow: [-.1, 2, 2],
    render: (p, g, t) => <group position={[0, .1, 0]} rotation={[0, t * .2, 0]}><SealDisc size={.6} glow={g} progress={p} /></group> },
  { name: 'QuarterDial', props: 'size, material, glow, progress (lift), lit', target: [0, .5, 0],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, .3 - t * .1, 0]}><QuarterDial size={.5} glow={g} progress={p} lit={0} /></group> },
  { name: 'Smartphone', props: 'size, material, glow (card outline), progress (card in)', target: [0, .5, 0], shadow: [-.12, 1.2, .6],
    render: (p, g, t) => <group position={[0, .6, 0]} rotation={[0, .35 - t * .12, 0]}><Smartphone size={.48} glow={g} progress={p} /></group> },
  { name: 'Megaphone', props: 'size, material, glow (rings), progress (rings out)', target: [.3, .5, 0],
    render: (p, g, t) => <group position={[-.3, .55, 0]} rotation={[0, .4, .1]}><Megaphone size={.42} glow={g} progress={(t % 2) / 1.4} /></group> },
  { name: 'NodeTower', props: 'size, material, glow (LED)', target: [0, .5, 0], shadow: [-.1, 2.6, 1.2],
    render: (p, g, t) => <group position={[0, .45, 0]} rotation={[0, .5 - t * .1, 0]}>{[-1, 0, 1].map(i => <group key={i} position={[i * .55, 0, 0]}><NodeTower size={.32} glow={g} /></group>)}</group> },
  { name: 'Staircase', props: 'size, material, glow, lit', cam: [1.5, 3.2, 8.6], target: [0, .3, 0], shadow: [-.1, 2.8, 1.4],
    render: (p, g, t) => <group position={[0, -.05, 0]} rotation={[0, -.3, 0]}><Staircase size={.42} glow={g} lit={p > .5 ? 1 : 0} /></group> },
  { name: 'PlugSocket', props: 'size, material, glow (ring), progress (seated)', target: [0, .5, 0],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, -.35, 0]}><PlugSocket size={.4} glow={p > .95 ? g : 0} progress={p} /></group> },
  { name: 'Wallet', props: 'size, material, glow (clasp)', cam: [0, 3.0, 8.6], target: [0, .2, 0], shadow: [-.08, 1.8, 1.4],
    render: (p, g, t) => <group position={[0, .05, 0]} rotation={[0, .5 - t * .1, 0]}><Wallet size={.42} glow={g} /></group> },
  { name: 'FishHook', props: 'size, material, glow (line), progress (lowered)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .9, 0]} rotation={[0, t * .4, 0]}><FishHook size={.55} glow={g} progress={p} /></group> },
  { name: 'Gauge', props: 'size, material, glow (tick), progress (needle)', target: [0, .5, 0],
    render: (p, g, t) => <group position={[0, .6, 0]} rotation={[0, .3 - t * .1, 0]}><Gauge size={.48} glow={g} progress={.4 + .2 * p} /></group> },
  { name: 'Telescope', props: 'size, material, glow (lens ring), aim', target: [0, .5, 0], shadow: [-.2, 1.4, 1.4],
    render: (p, g, t) => <group position={[0, .55, 0]}><Telescope size={.45} glow={g} aim={.6 - t * .2} /></group> },
];
export const GALLERY_SECONDS = 4;   // per model: 2 s light, 2 s dark

function Turn({ m }: { m: G }) {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps, half = GALLERY_SECONDS / 2;
  const dark = t >= half, u = dark ? t - half : t, p = eio(seg(u, 0, half * .7));
  const cam = m.cam ?? [0, 1.2, lerp(9.2, 8.6, eio(seg(t, 0, GALLERY_SECONDS)))];
  return <AbsoluteFill style={{ background: dark ? BG_DARK : BG_LIGHT }}>
    <Stage dark={dark} cam={[cam[0] + Math.sin(t * .3) * .4, cam[1], cam[2]]} target={m.target ?? [0, .4, 0]} fov={m.fov}>
      {m.render(p, dark ? 1 : 0, t)}
      {m.shadow && <Shadow y={m.shadow[0]} w={m.shadow[1]} d={m.shadow[2]} opacity={.5} />}
    </Stage>
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <text x={540} y={300} textAnchor="middle" fill={dark ? PAPER : INK} style={F.sans(64, 700)}>{m.name}</text>
      <text x={540} y={360} textAnchor="middle" fill={dark ? SUB_DARK : SUB_LIGHT} style={F.sans(30, 500)}>{dark ? 'dark studio, glow on' : 'light studio'}</text>
      <text x={540} y={1440} textAnchor="middle" fill={dark ? SUB_DARK : SUB_LIGHT} style={F.sans(28, 500)}>{m.props}</text>
    </svg>
  </AbsoluteFill>;
}

export const ModelGallery: React.FC = () => {
  const { fps } = useVideoConfig();
  return <AbsoluteFill>{GALLERY.map((m, i) =>
    <Sequence key={m.name} from={i * GALLERY_SECONDS * fps} durationInFrames={GALLERY_SECONDS * fps} layout="none"><Turn m={m} /></Sequence>)}</AbsoluteFill>;
};
