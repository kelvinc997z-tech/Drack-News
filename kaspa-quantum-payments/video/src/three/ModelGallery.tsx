// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, KasCoin, QubitOrb, AddressTag, HashChain, KeyRing, RoundSafe, ByteStack, BlockCrate, Mailbox, GuideRail, PayTerminal, WalletPhone, ApprovalStamp } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'KasCoin', props: 'size, material, glow (rim), progress (turns)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .75, 0]}><KasCoin size={.42} glow={g} progress={t * .1} /></group> },
  { name: 'QubitOrb', props: 'size, material, glow (core, beads), progress (beads)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .75, 0]}><QubitOrb size={.5} glow={g} progress={t * .3} /></group> },
  { name: 'AddressTag', props: 'size, material, glow (window), progress (swing)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, -.1, 0]} rotation={[0, .3 - t * .1, 0]}><AddressTag size={.5} glow={g} progress={p} /></group> },
  { name: 'HashChain', props: 'size, material, glow (lit links), progress (links lit)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, 1.2, 0]} rotation={[0, t * .3, 0]}><HashChain size={.55} glow={g} progress={p} /></group> },
  { name: 'KeyRing', props: 'size, material, glow (front bow), progress (next key)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, 1.3, 0]} rotation={[0, .3 - t * .1, 0]}><KeyRing size={.6} glow={g} progress={p} /></group> },
  { name: 'RoundSafe', props: 'size, material, glow (door rim), progress (door), spin (dial), children', cam: [1.2, 2.4, 8.6], target: [0, .5, 0], shadow: [0, 1.6, 1.4],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><RoundSafe size={.5} glow={g} progress={p} spin={t * 2} /></group> },
  { name: 'ByteStack', props: 'size, material, glow (top brick), progress (build), count', target: [0, .6, 0], shadow: [0, 1.2, 1.2],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><ByteStack size={.55} glow={g} progress={p} /></group> },
  { name: 'BlockCrate', props: 'size, material, glow (top edge), progress (fill), count', cam: [0, 2.6, 8.6], target: [0, .4, 0], shadow: [0, 2, 1.4],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><BlockCrate size={.6} glow={g} progress={p} /></group> },
  { name: 'Mailbox', props: 'size, material, glow (flag), progress (flag up), letters', target: [0, .6, 0], shadow: [0, 1, 1],
    render: (p, g, t) => <group rotation={[0, .5 - t * .1, 0]}><Mailbox size={.6} glow={g} progress={p} letters={Math.floor(p * 3)} /></group> },
  { name: 'GuideRail', props: 'size, material, glow (rail), progress (coin)', cam: [0, 3.2, 8.4], target: [0, .3, 0], shadow: [0, 2.6, 1.4],
    render: (p, g, t) => <group rotation={[0, .2 - t * .05, 0]}><GuideRail size={.6} glow={g} progress={p} /></group> },
  { name: 'PayTerminal', props: 'size, material, glow (screen), progress (slip)', target: [0, .6, 0], shadow: [0, 1, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><PayTerminal size={.6} glow={g} progress={p} /></group> },
  { name: 'WalletPhone', props: 'size, material, glow (pay button), progress (balance bar)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .3 - t * .1, 0]}><WalletPhone size={.55} glow={g} progress={p} /></group> },
  { name: 'ApprovalStamp', props: 'size, material, glow (face), progress (lower)', target: [0, .6, 0], shadow: [0, 1.4, 1],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><ApprovalStamp size={.6} glow={g} progress={p} /></group> },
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
