// ModelGallery composition: every model in turn, first on the light studio, then on the dark one, with a slow orbit and its
// progress and glow animating, so models can be polished and previewed without rendering an episode.
// npx remotion render ModelGallery out/model_gallery.mp4   (or open it in `npx remotion studio`)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Stage, Shadow, ChatBubble, DeskBell, ShopCounter, Funnel, PriceTag, BillStack, Token, Monitor, Receipt, ChainLinks, BalanceScale, EmptyBox, IdBadge, Clipboard, Institution, Globe, Binoculars, LogoTile, CryptoCoin, CandleScreen, HardwareWallet } from './index';
import { BG_LIGHT, BG_DARK, F, INK, PAPER, SUB_LIGHT, SUB_DARK } from '../kit/tokens';
import { seg, eio, lerp } from '../kit/timing';

type G = { name: string; props: string; cam?: [number, number, number]; target?: [number, number, number]; fov?: number; shadow?: [number, number, number];
  render: (p: number, glow: number, t: number) => React.ReactNode };
// p: progress 0..1 over the first half of each half, glow: off in the light half, on in the dark half
export const GALLERY: G[] = [
  { name: 'ChatBubble', props: 'size, material, glow (dots), progress (dots in)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .3 - t * .1, 0]}><ChatBubble size={.45} glow={g} progress={p} /></group> },
  { name: 'DeskBell', props: 'size, material, glow (base ring), progress (press)', target: [0, .4, 0], shadow: [0, 1.4, 1.4],
    render: (p, g, t) => <group rotation={[0, t * .2, 0]}><DeskBell size={.5} glow={g} progress={Math.sin(p * Math.PI)} /></group> },
  { name: 'ShopCounter', props: 'size, material, glow (front strip)', cam: [1, 2.6, 8.6], target: [0, .4, 0], shadow: [0, 2.6, 1.4],
    render: (p, g, t) => <group rotation={[0, -.3, 0]}><ShopCounter size={.6} glow={g} /></group> },
  { name: 'Funnel', props: 'size, material, glow (output drop), progress (drops, loops)', target: [0, .5, 0],
    render: (p, g, t) => <group position={[0, .5, 0]}><Funnel size={.4} glow={g} progress={t * .5} /></group> },
  { name: 'PriceTag', props: 'size, material, glow (outline), progress (swing)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .3 - t * .1, 0]}><PriceTag size={.5} glow={g} progress={Math.sin(t * 2) * .5} /></group> },
  { name: 'BillStack', props: 'size, material, glow (band), progress (notes)', cam: [0, 3, 8.6], target: [0, .2, 0], shadow: [0, 1.8, 1.2],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><BillStack size={.6} glow={g} progress={p} /></group> },
  { name: 'Token', props: 'size, material, glow (rim), progress (turn)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]}><Token size={.45} glow={g} progress={t * .15} /></group> },
  { name: 'Monitor', props: 'size, material, glow (best column), progress (columns)', target: [0, .6, 0], shadow: [0, 1.4, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><Monitor size={.45} glow={g} progress={p} /></group> },
  { name: 'Receipt', props: 'size, material, glow (check), progress (feed)', target: [0, .6, 0], shadow: [0, 1.2, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><Receipt size={.5} glow={g} progress={p} /></group> },
  { name: 'ChainLinks', props: 'size, material, glow, progress (links lit)', target: [0, .5, 0],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[0, .3 - t * .1, 0]}><ChainLinks size={.42} glow={g} progress={p} /></group> },
  { name: 'BalanceScale', props: 'size, material, glow (coin), progress (tilt)', target: [0, .6, 0], shadow: [0, 1.6, 1],
    render: (p, g, t) => <group rotation={[0, t * .1, 0]}><BalanceScale size={.5} glow={g} progress={p} /></group> },
  { name: 'EmptyBox', props: 'size, material, glow (floor), progress (flaps open)', cam: [0, 3.2, 8.6], target: [0, .3, 0], shadow: [0, 1.6, 1.6],
    render: (p, g, t) => <group rotation={[0, .5 - t * .1, 0]}><EmptyBox size={.5} glow={g} progress={p} /></group> },
  { name: 'IdBadge', props: 'size, material, glow (stripe), progress (turn in)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .65, 0]}><IdBadge size={.5} glow={g} progress={p} /></group> },
  { name: 'Clipboard', props: 'size, material, glow (ticks), progress (ticks)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .65, 0]} rotation={[0, .3 - t * .1, 0]}><Clipboard size={.45} glow={g} progress={p} /></group> },
  { name: 'Institution', props: 'size, material, glow (strip)', target: [0, .5, 0], shadow: [0, 2.4, 1.6],
    render: (p, g, t) => <group rotation={[0, .4 - t * .1, 0]}><Institution size={.5} glow={g} /></group> },
  { name: 'Globe', props: 'size, material, glow (pins), progress (pins), spin', target: [0, .6, 0], shadow: [0, 1.2, 1.2],
    render: (p, g, t) => <group position={[0, .72, 0]}><Globe size={.5} glow={g} progress={p} spin={t * .4} /></group> },
  { name: 'Binoculars', props: 'size, material, glow (lens rings)', target: [0, .5, 0],
    render: (p, g, t) => <group position={[0, .55, 0]} rotation={[.1, .5 - t * .15, 0]}><Binoculars size={.45} glow={g} /></group> },
  { name: 'LogoTile', props: 'size, material, glow (edge), src (favicon in public/)', target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]} rotation={[0, .4 - t * .15, 0]}><LogoTile size={.45} glow={g} /></group> },
  { name: 'CryptoCoin', props: "size, glow (rim), progress (turn), variant 'btc' | 'eth' | 'usd'", target: [0, .6, 0],
    render: (p, g, t) => <group position={[0, .7, 0]}>{(['btc', 'eth', 'usd'] as const).map((v, i) => <group key={v} position={[(i - 1) * .75, 0, 0]}><CryptoCoin size={.3} variant={v} glow={g} progress={-.08 + Math.sin(t + i) * .06} /></group>)}</group> },
  { name: 'CandleScreen', props: 'size, material, glow (last candle), progress (candles)', target: [0, .6, 0], shadow: [0, 1.4, 1],
    render: (p, g, t) => <group rotation={[0, .3 - t * .1, 0]}><CandleScreen size={.45} glow={g} progress={p} /></group> },
  { name: 'HardwareWallet', props: 'size, material, glow (screen), progress (cap)', cam: [0, 3.0, 8.6], target: [0, .2, 0], shadow: [0, 1.6, 1],
    render: (p, g, t) => <group position={[0, .1, 0]} rotation={[0, .4 - t * .1, 0]}><HardwareWallet size={.5} glow={g} progress={p} /></group> },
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
