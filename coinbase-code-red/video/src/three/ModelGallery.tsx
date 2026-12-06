// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, BitcoinCoin, Medallion, Beacon, Stopwatch, Shield, Keycap, Pen, DeskCalendar, Mailbox, Safe, PieChart, CoinStack } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'BitcoinCoin', props: 'size, glow (rim), rot, tilt', target: [0, .55, 0], shadow: [-.12, 1.5, .6],
    render: (p, g, t) => <group position={[0, .62, 0]}><BitcoinCoin size={.36} rot={t * .7} tilt={.15} glow={0} /></group> },
  { name: 'Medallion', props: 'size, material, glow (rim), rot, tilt', target: [0, .55, 0], shadow: [-.12, 1.5, .6],
    render: (p, g, t) => <group position={[0, .62, 0]}><Medallion size={.36} rot={t * .7} tilt={.15} glow={g} /></group> },
  { name: 'Beacon', props: 'size, material, glow (lamp), spin', target: [0, .45, 0], shadow: [-.12, 1.6, .9],
    render: (p, g, t) => <group position={[0, .45, 0]}><Beacon size={.42} glow={g * (.6 + .4 * Math.sin(t * 6))} spin={t * 4} /></group> },
  { name: 'Stopwatch', props: 'size, material, glow (crown, hand tip), progress (hand)', target: [0, .45, 0],
    render: (p, g, t) => <group position={[0, .5, 0]} rotation={[0, .3 - t * .1, 0]}><Stopwatch size={.44} glow={g} progress={p * .75} /></group> },
  { name: 'Shield', props: 'size, material, glow (band), progress (rim)', target: [0, .45, 0], shadow: [-.12, 1.4, .6],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, .4 - t * .15, 0]}><Shield size={.46} glow={g} progress={p} /></group> },
  { name: 'Keycap', props: 'size, material, glow (top), progress (pressed)', cam: [0, 3.2, 8.6], target: [0, .2, 0], shadow: [-.12, 2.2, 2.2],
    render: (p, g, t) => <group position={[0, .2, 0]} rotation={[0, .6 + t * .1, 0]}><Keycap size={.5} glow={g} progress={Math.sin(p * Math.PI)} /></group> },
  { name: 'Pen', props: 'size, material, glow (stroke), progress (written)', target: [0, .45, 0],
    render: (p, g, t) => <group position={[0, .45, 0]}><Pen size={.5} glow={g} progress={p} /></group> },
  { name: 'DeskCalendar', props: 'size, material, glow (header), progress (page flip)', target: [0, .45, 0], shadow: [-.12, 1.6, 1.0],
    render: (p, g, t) => <group position={[0, .35, 0]} rotation={[0, .5 - t * .1, 0]}><DeskCalendar size={.42} glow={g} progress={p} /></group> },
  { name: 'Mailbox', props: 'size, material, glow (flag), progress (flag up)', target: [0, .3, 0], shadow: [-.48, 1.0, 1.0],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, .7 - t * .12, 0]}><Mailbox size={.42} glow={g} progress={p} /></group> },
  { name: 'Safe', props: 'size, material, glow (keyhole), progress (door open)', target: [0, .45, 0], shadow: [-.12, 1.6, 1.4],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, .35 - t * .1, 0]}><Safe size={.4} glow={1} progress={p} /></group> },
  { name: 'PieChart', props: 'size, material, glow (slice), progress (lift), share', cam: [0, 4.2, 8.2], target: [0, .2, 0], shadow: [-.05, 2.4, 2.4],
    render: (p, g, t) => <group position={[0, .2, 0]} rotation={[0, t * .2, 0]}><PieChart size={.6} glow={g} progress={p} /></group> },
  { name: 'CoinStack', props: 'size, material, glow (top rim), progress (build), n', target: [0, .4, 0], shadow: [-.05, 1.6, 1.6],
    render: (p, g, t) => <group position={[0, -.0, 0]} rotation={[0, t * .2, 0]}><CoinStack size={.4} glow={g} progress={p} /></group> },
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
