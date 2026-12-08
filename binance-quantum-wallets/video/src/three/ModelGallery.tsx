// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, BtcMedal, FrostBox, Conveyor, EnvelopeSeal, QuantumChip, DockBay, WallPatch, PieDisc, DeskCalendar } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'BtcMedal', props: 'size, glow (ring), progress (turns)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .9, 0]}><BtcMedal size={.42} glow={g} progress={t * .1} /></group> },
  { name: 'FrostBox', props: 'size, material, glow (front strip), progress (lid)', target: [0, .5, 0], shadow: [0, 1.6, 1.2],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><FrostBox size={.5} glow={g} progress={p} /></group> },
  { name: 'Conveyor', props: 'size, material, glow (end plate), progress (crates)', target: [0, .5, 0], shadow: [0, 2, 1],
    render: (p, g, t) => <group rotation={[0, .4 - t * .08, 0]}><Conveyor size={.55} glow={g} progress={(t * .15) % 1} /></group> },
  { name: 'EnvelopeSeal', props: 'size, material, glow (seal), progress (flap, key)', target: [0, .6, 0], shadow: [0, 1.6, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><EnvelopeSeal size={.6} glow={g} progress={p} /></group> },
  { name: 'QuantumChip', props: 'size, material, glow (core), progress (rings rise), spin', target: [0, .6, 0], shadow: [0, 1.4, 1.4],
    render: (p, g, t) => <group rotation={[.2, .3 - t * .1, 0]}><QuantumChip size={.6} glow={g} progress={p} spin={t} /></group> },
  { name: 'DockBay', props: 'size, material, glow (trim), progress (slots filled)', target: [0, .6, 0], shadow: [0, 1.2, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><DockBay size={.55} glow={g} progress={p} /></group> },
  { name: 'WallPatch', props: 'size, material, glow (patch), progress (patch in)', target: [0, .5, 0], shadow: [0, 1.8, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .08, 0]}><WallPatch size={.6} glow={g} progress={p} /></group> },
  { name: 'PieDisc', props: 'size, material, glow (wedge), progress (wedge grows), share', target: [0, .6, 0], shadow: [0, 1.2, 1.2],
    render: (p, g, t) => <group position={[0, .9, 0]} rotation={[0, .3 - t * .1, 0]}><PieDisc size={.5} glow={g} progress={p} /></group> },
  { name: 'DeskCalendar', props: 'size, glow (rings), progress (pages flip), label', target: [0, .6, 0], shadow: [0, 1.4, 1],
    render: (p, g, t) => <group rotation={[0, .1 - t * .05, 0]}><DeskCalendar size={.5} glow={g} progress={p} /></group> },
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
