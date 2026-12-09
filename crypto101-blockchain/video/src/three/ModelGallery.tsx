// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, LedgerBook, NodeRing, GlassBlock, Stopwatch, ChainRow, FingerTag, RejectStamp, YearPlaque, LiquidOrb } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'LedgerBook', props: 'size, glow (ribbon), progress (rows written)', target: [0, .5, 0], shadow: [0, 2, 1.4],
    render: (p, g, t) => <group rotation={[.5, .3 - t * .08, 0]}><LedgerBook size={.6} glow={g} progress={p} /></group> },
  { name: 'NodeRing', props: 'size, glow (all screens), progress (screens on), bad', target: [0, .6, 0], shadow: [0, 2, 2],
    render: (p, g, t) => <group rotation={[0, t * .2, 0]}><NodeRing size={.65} glow={g} progress={p} /></group> },
  { name: 'GlassBlock', props: 'size, glow (frame), progress (slips drop in)', target: [0, .6, 0], shadow: [0, 1.4, 1.4],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .4 - t * .1, 0]}><GlassBlock size={.55} glow={g} progress={p} /></group> },
  { name: 'Stopwatch', props: 'size, glow (bezel), progress (hand laps)', target: [0, .7, 0], shadow: [0, 1.2, .6],
    render: (p, g, t) => <group position={[0, .8, 0]} rotation={[0, .3 - t * .1, 0]}><Stopwatch size={.6} glow={g} progress={t * .25} /></group> },
  { name: 'ChainRow', props: 'size, glow (badges), progress (build), breakAt, broken', target: [0, .5, 0], shadow: [0, 3, 1],
    render: (p, g, t) => <group position={[0, .6, 0]} rotation={[0, .3, 0]}><ChainRow size={.45} glow={g} progress={p} breakAt={g ? 2 : -1} broken={g ? p : 0} /></group> },
  { name: 'FingerTag', props: 'size, glow (print), progress (arcs), mismatch', target: [0, .7, 0], shadow: [0, 1.2, .6],
    render: (p, g, t) => <group position={[0, .8, 0]} rotation={[0, .3 - t * .1, 0]}><FingerTag size={.6} glow={g} progress={p} /></group> },
  { name: 'RejectStamp', props: 'size, glow (knob rim), progress (press, cross)', target: [0, .6, 0], shadow: [0, 1.8, 1.2],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><RejectStamp size={.6} glow={g} progress={p} /></group> },
  { name: 'YearPlaque', props: 'size, glow (edge), progress (year rises), label', target: [0, .6, 0], shadow: [0, 1.8, .8],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><YearPlaque size={.6} glow={g} progress={p} /></group> },
  { name: 'LiquidOrb', props: 'size, glow (core), progress (puddle to drop), t (ripple)', target: [0, .8, 0], shadow: [0, 1.4, 1.4],
    render: (p, g, t) => <group position={[0, .9, 0]}><LiquidOrb size={.6} glow={g} progress={p} t={t} /></group> },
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
