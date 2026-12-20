// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, Coin, Padlock, Key, Chip, Domino, Slab, Block, CubeGrid, Scale, Scroll } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'Coin', props: 'size, material, glow (rim), rot, tilt', target: [0, .55, 0], shadow: [-.12, 1.5, .6],
    render: (p, g, t) => <group position={[0, .62, 0]}><Coin size={.36} rot={t * .7} tilt={.15} glow={g} /></group> },
  { name: 'Padlock', props: 'size, material, glow (shackle), progress (closed)', target: [0, .45, 0], shadow: [-.12, 1.6, .8],
    render: (p, g, t) => <group position={[0, .6, 0]} rotation={[0, .5 - t * .15, 0]}><Padlock size={.42} glow={g} progress={p} /></group> },
  { name: 'Key', props: 'size, material, glow, progress (build)', target: [0, .45, 0],
    render: (p, g, t) => <group position={[-.3, .6, 0]} rotation={[0, t * .2, -.4]}><Key size={.42} glow={g} progress={Math.max(.02, p)} /></group> },
  { name: 'Chip', props: 'size, material, glow (core), progress (pins), off', cam: [1.2, 3.4, 8.4], target: [0, .1, 0], shadow: [.05, 2, 2],
    render: (p, g, t) => <group position={[0, .25, 0]} rotation={[0, .4 + t * .15, 0]}><Chip size={.6} progress={p} glow={g ? .5 + .5 * Math.sin(t * 3) : .3} off={!g && p < 1} /></group> },
  { name: 'Slab', props: 'size, material, lines, w, h, d', target: [0, .45, 0], shadow: [-.12, 1.6, .6],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[-.08, lerp(.9, .15, p), 0]}><Slab size={.62} lines /></group> },
  { name: 'Domino', props: 'size, material, progress (tip), x', cam: [2.6, 2.6, 9], target: [.2, -.1, 0],
    render: (p, g, t) => <group scale={.22} position={[-.1, .5, 0]}>{Array.from({ length: 7 }, (_, i) =>
      <Domino key={i} x={-3.0 + i * .95} progress={eio(seg(p, i * .1, i * .1 + .4)) * (i === 6 ? 1.08 : .62)} />)}<Shadow y={-1.01} w={8} d={2.2} opacity={.8} /></group> },
  { name: 'Block', props: 'size (edge), material, glow', target: [0, .45, 0], shadow: [.3, 1.3, 1.3],
    render: (p, g, t) => <group position={[0, .62, 0]} rotation={[0, .6 + t * .2, 0]}><Block size={.5} glow={g} /></group> },
  { name: 'CubeGrid', props: 'size, material, progress (rise), n, gap, lit(i, j)', cam: [18, 17.2, 18], target: [0, -.3, 0], fov: 30,
    render: (p, g, t) => <CubeGrid progress={p} lit={(i, j) => g > 0 && (i * 3 + j * 2) % 5 === 0} /> },
  { name: 'Scale', props: 'size, material, glow (pin), progress (level)', target: [0, .5, 0], shadow: [-.8, 1.8, .8],
    render: (p, g, t) => <group position={[0, .75, 0]} rotation={[0, .4 - t * .1, 0]}><Scale size={.42} glow={g} progress={p} /></group> },
  { name: 'Scroll', props: 'size, material, glow (seal), progress (unrolled)', target: [0, .45, 0], shadow: [-.12, 1.6, .6],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, .3 - t * .1, 0]}><Scroll size={.5} glow={g} progress={p} /></group> },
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
