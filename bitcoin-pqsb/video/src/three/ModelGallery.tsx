// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, QuantumChandelier, KeyCard, SkeletonKey, TearPad, PuzzlePiece, Laptop, ServerRack, BitcoinChip, ShieldVault, Magnifier, Envelope } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'QuantumChandelier', props: 'size, material, glow (chip)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .2, 0]} rotation={[0, t * .2, 0]}><QuantumChandelier size={.5} glow={g} /></group> },
  { name: 'KeyCard', props: 'size, material, glow (outline)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .3 - t * .1, 0]}><KeyCard size={.5} glow={g} /></group> },
  { name: 'SkeletonKey', props: 'size, material, glow (bow)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[.2, .3 - t * .1, 0]}><SkeletonKey size={.5} glow={g} /></group> },
  { name: 'TearPad', props: 'size, material, glow (stripe), progress (tear)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .6, 0]} rotation={[0, .3 - t * .1, 0]}><TearPad size={.45} glow={g} progress={p} /></group> },
  { name: 'PuzzlePiece', props: 'size, material, glow (outline), progress (turn)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]}><PuzzlePiece size={.4} glow={g} progress={.05 - t * .03} /></group> },
  { name: 'Laptop', props: 'size, material, glow (bar), progress (lid), bar', cam: [0, 2.4, 8.6], target: [0, .4, 0], shadow: [0, 1.6, 1.2],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><Laptop size={.5} glow={g} progress={p} bar={(t % 2) / 2} /></group> },
  { name: 'ServerRack', props: 'size, material, glow (LEDs), progress (LEDs on)', target: [0, .6, 0], shadow: [0, 1.4, 1.2],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><ServerRack size={.55} glow={g} progress={p} /></group> },
  { name: 'BitcoinChip', props: 'size, glow (face ring), progress (turn)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]}><BitcoinChip size={.42} glow={g} progress={t * .12} /></group> },
  { name: 'ShieldVault', props: 'size, material, glow (edges), progress (door closed), children', cam: [1.5, 2.6, 8.6], target: [0, .5, 0], shadow: [-.1, 1.6, 1.6],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><ShieldVault size={.5} glow={g} progress={p}><group position={[0, .5, 0]}><BitcoinChip size={.35} /></group></ShieldVault></group> },
  { name: 'Magnifier', props: 'size, material, glow (ring)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .75, 0]} rotation={[0, .3 - t * .1, 0]}><Magnifier size={.5} glow={g} /></group> },
  { name: 'Envelope', props: 'size, material, glow (seal)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .3 - t * .1, 0]}><Envelope size={.5} glow={g} /></group> },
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
