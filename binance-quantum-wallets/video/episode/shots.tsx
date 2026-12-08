// Daily #9 shots: why Binance moved about 15 billion dollars of bitcoin to new wallets. One visual idea per shot, cut on a spoken
// word, light and dark studios alternating. Each shot gets T (film seconds), t (seconds since its own cut) and d (shot length).
// Beats use W(line, word). The metaphor: a freezer is cold storage, an envelope with a seal hides a public key, a conveyor moves
// the coins, a dock bay holds the eight new addresses, a wall with a patch is a fix that is not yet the whole fix.
import React from 'react';
import { Stage as Studio, Shadow, push, BtcMedal, FrostBox, Conveyor, EnvelopeSeal, QuantumChip, DockBay, WallPatch, PieDisc, DeskCalendar } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// motion helpers: pop = scale-in with a small overshoot starting at time a; bob = idle float; bump = a quick swell on a word
const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));
const num = (n: number) => Math.round(n).toLocaleString('en-US');

// 01 dark: the freezer lid lifts and the medal rises out on "bitcoin"; $15 billion counts up
const S01: React.FC<P> = ({ T, t, d }) => {
  const b = W('L01', 'bitcoin'), n = W('L01', '15');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9)} target={[0, .8, 0]}>
      <group position={[0, .55, 0]} rotation={[0, -.3 + t * .05, 0]} scale={pop(T, .05) * 0.5}><FrostBox size={1} glow={T >= n ? 1 : 0} progress={eio(seg(T, b - .5, b + .3))} /></group>
      <group position={[0, lerp(.95, 1.5, eo(seg(T, b - .1, b + .6))) + bob(t, .03), .1]} scale={pop(T, b - .1)}><BtcMedal size={.36} glow={T >= b ? 1 : 0} progress={t * .25} /></group>
      <Shadow y={.5} w={1.6} d={1} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Binance', 'moved', 'about']} at={ws('L01', ['binance', 'moved', 'about'])} y={1235} size={56} fill={PAPER} />
      <Txt y={1350} f={F.sans(112, 700)} fill={PAPER} o={eo(seg(T, n - .1, n + .2))}>{`$${Math.max(1, Math.round(lerp(1, 15, eo(seg(T, n - .1, W('L01', 'billion'))))))} billion`}</Txt>
      <Say T={T} words={['of', 'bitcoin']} at={ws('L01', ['of', 'bitcoin'])} y={1430} size={56} fill={PAPER} />
    </Svg>
  </>;
};

// 02 light: crates slide along the conveyor to the new wallets
const S02: React.FC<P> = ({ T, t, d }) => {
  const nw = W('L01', 'new'), w = W('L01', 'wallets');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .8, 0]}>
      <group position={[0, .6, 0]} rotation={[0, -.35, 0]} scale={pop(T, nw - .4) * 0.525}><Conveyor size={1} glow={T >= w ? 1 : 0} progress={seg(T, nw - .3, nw + 2)} /></group>
      <Shadow y={.58} w={1.6} d={.7} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['to', 'new', 'wallets']} at={ws('L01', ['to', 'new', 'wallets'])} y={1300} size={72} fill={INK} />
      <Say T={T} words={['this', 'weekend']} at={ws('L01', ['this', 'weekend'])} y={1390} size={52} fill={SUB_LIGHT} />
    </Svg>
  </>;
};

// 03 dark: signpost
const S03: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={PAPER} />
</Svg>;

// 04 light: an envelope with a sealed flap hides the key; the flap opens on "expose" and the key rises on "public"
const S04: React.FC<P> = ({ T, t, d }) => {
  const e = W('L02', 'expose'), p = W('L02', 'public');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, .6, 0]} rotation={[0, -.2 + t * .04, 0]} scale={pop(T, W('L02', 'older') - .2) * 0.562}><EnvelopeSeal size={1} glow={T >= p ? 1 : 0} progress={eio(seg(T, e - .1, e + .9))} /></group>
      <Shadow y={.58} w={1.4} d={.6} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['older', 'address', 'formats']} at={ws('L02', ['older', 'address', 'formats'])} y={1255} size={52} fill={SUB_LIGHT} />
      <Say T={T} words={['expose', 'a', "wallet's"]} at={ws('L02', ['expose', 'a', "wallet's"])} y={1340} size={64} fill={INK} />
      <Say T={T} words={['public', 'key']} at={ws('L02', ['public', 'key'])} y={1430} size={80} fill={INK} />
    </Svg>
  </>;
};

// 05 dark: the quantum chip's rings rise on "quantum"; its core lights on "private"
const S05: React.FC<P> = ({ T, t, d }) => {
  const q = W('L02', 'quantum'), pr = W('L02', 'private');
  return <>
    <Studio dark cam={[.4, 1.9, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .75, 0]}>
      <group position={[0, .6, 0]} rotation={[.2, -.4 + t * .1, 0]} scale={pop(T, q - .4) * 0.575}><QuantumChip size={1} glow={T >= pr ? 1 : 0} progress={eio(seg(T, q - .2, q + .7))} spin={t * 1.2} /></group>
      <Shadow y={.58} w={1.3} d={1.3} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['a', 'powerful', 'quantum', 'computer']} at={ws('L02', ['a', 'powerful', 'quantum', 'computer'])} y={1260} size={56} fill={PAPER} />
      <Say T={T} words={['could', 'one', 'day', 'find']} at={ws('L02', ['could', 'one', 'day', 'find'])} y={1345} size={48} fill={SUB_DARK} />
      <Say T={T} words={['the', 'private', 'key']} at={ws('L02', ['the', 'private', 'key'])} y={1430} size={72} fill={PAPER} />
    </Svg>
  </>;
};

// 06 light: eight docks fill one by one while 340,000 counts up
const S06: React.FC<P> = ({ T, t, d }) => {
  const n = W('L03', '340,000'), e = W('L03', 'eight');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .85, 0]}>
      <group position={[0, .5, 0]} rotation={[0, -.3, 0]} scale={pop(T, e - .6) * 0.525}><DockBay size={1} glow={T >= e + 1.3 ? 1 : 0} progress={eo(seg(T, e - .1, e + 1.5))} /></group>
      <Shadow y={.48} w={1.3} d={.6} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['Binance', 'moved', 'about']} at={ws('L03', ['binance', 'moved', 'about'])} y={1240} size={44} fill={SUB_LIGHT} />
      <Txt y={1340} f={F.sans(100, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>{num(lerp(0, 340000, eo(seg(T, n - .1, n + 1))))}</Txt>
      <Say T={T} words={['bitcoin', 'into', 'eight', 'new', 'addresses']} at={ws('L03', ['bitcoin', 'into', 'eight', 'new', 'addresses'])} y={1430} size={48} fill={INK} />
    </Svg>
  </>;
};

// 07 dark: a sealed envelope: the new addresses' keys have never been exposed
const S07: React.FC<P> = ({ T, t, d }) => {
  const w = W('L03', 'whose'), n = W('L03', 'never');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .85, 0]}>
      <group position={[0, .6, 0]} rotation={[0, .25 - t * .05, 0]} scale={pop(T, w - .1) * bump(T, n, .06) * 0.562}><EnvelopeSeal size={1} glow={T >= n ? 1 : 0} progress={0} /></group>
      <Shadow y={.58} w={1.4} d={.6} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['whose', 'keys', 'have']} at={ws('L03', ['whose', 'keys', 'have'])} y={1290} size={60} fill={PAPER} />
      <Say T={T} words={['never', 'been', 'exposed']} at={ws('L03', ['never', 'been', 'exposed'])} y={1385} size={80} fill={PAPER} />
    </Svg>
  </>;
};

// 08 light: crates ride the conveyor: planned internal transfers, not sales
const S08: React.FC<P> = ({ T, t, d }) => {
  const p = W('L04', 'planned'), s = W('L04', 'sales');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .8, 0]}>
      <group position={[0, .6, 0]} rotation={[0, .3, 0]} scale={pop(T, p - .3) * 0.525}><Conveyor size={1} glow={T >= s ? 1 : 0} progress={seg(T, p - .3, p + 3)} /></group>
      <Shadow y={.58} w={1.6} d={.7} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['it', 'calls', 'these']} at={ws('L04', ['it', 'calls', 'these'])} y={1250} size={44} fill={SUB_LIGHT} />
      <Say T={T} words={['planned', 'internal', 'transfers']} at={ws('L04', ['planned', 'internal', 'transfers'])} y={1335} size={60} fill={INK} />
      <Say T={T} words={['not', 'sales']} at={ws('L04', ['not', 'sales'])} y={1425} size={80} fill={INK} />
    </Svg>
  </>;
};

// 09 dark: type only: customers need do nothing
const S09: React.FC<P> = ({ T }) => {
  const n = W('L04', 'nothing');
  return <Svg>
    <Say T={T} words={['and', 'says', 'customers']} at={ws('L04', ['and', 'says', 'customers'])} y={900} size={56} fill={SUB_DARK} />
    <g transform={`translate(540 1010) scale(${bump(T, n, .06)}) translate(-540 1010)`}>
      <Say T={T} words={['need', 'do', 'nothing']} at={ws('L04', ['need', 'do', 'nothing'])} y={1020} size={88} fill={PAPER} />
    </g>
  </Svg>;
};

// 10 light: the envelope opens again on "exposes": spending shows the key
const S10: React.FC<P> = ({ T, t, d }) => {
  const s = W('L05', 'spending'), e = W('L05', 'exposes');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, .6, 0]} rotation={[0, -.25 + t * .04, 0]} scale={pop(T, s - .3) * 0.562}><EnvelopeSeal size={1} glow={T >= e + .6 ? 1 : 0} progress={eio(seg(T, e - .1, e + .9))} /></group>
      <Shadow y={.58} w={1.4} d={.6} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['But', 'spending', 'from', 'a', 'new', 'address']} at={ws('L05', ['but', 'spending', 'from', 'a', 'new', 'address'])} y={1290} size={44} fill={SUB_LIGHT} />
      <Say T={T} words={['exposes', 'its', 'key', 'again']} at={ws('L05', ['exposes', 'its', 'key', 'again'])} y={1385} size={68} fill={INK} />
    </Svg>
  </>;
};

// 11 dark: the patch brick slides into the wall's gap on "changes": a patch, not the whole wall
const S11: React.FC<P> = ({ T, t, d }) => {
  const f = W('L05', 'full'), c = W('L05', 'changes'), b = W('L05', 'bitcoin');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .85, 0]}>
      <group position={[0, .55, 0]} rotation={[0, -.3 + t * .03, 0]} scale={pop(T, f - .3) * 0.55}><WallPatch size={1} glow={T >= b ? 1 : 0} progress={eio(seg(T, c - .2, c + .9))} /></group>
      <Shadow y={.53} w={1.5} d={.7} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['full', 'protection', 'needs']} at={ws('L05', ['full', 'protection', 'needs'])} y={1260} size={52} fill={SUB_DARK} />
      <Say T={T} words={['changes', 'to']} at={ws('L05', ['changes', 'to'])} y={1350} size={68} fill={PAPER} />
      <Say T={T} words={['Bitcoin', 'itself']} at={ws('L05', ['bitcoin', 'itself'])} y={1440} size={80} fill={PAPER} />
    </Svg>
  </>;
};

// 12 light: a pie wedge grows while "under 7 million" lands
const S12: React.FC<P> = ({ T, t, d }) => {
  const g = W('L06', 'galaxy'), n = W('L06', '7'), s = W('L06', 'still');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .85, 0]}>
      <group position={[0, .9, 0]} rotation={[0, .2, 0]} scale={pop(T, g - .2) * 0.525}><PieDisc size={1} glow={0} progress={eio(seg(T, n - .2, s))} /></group>
      <Shadow y={.5} w={1.1} d={.5} opacity={.25} />
    </Studio>
    <Svg>
      <Say T={T} words={['Galaxy', 'Research', 'counts']} at={ws('L06', ['galaxy', 'research', 'counts'])} y={1240} size={44} fill={SUB_LIGHT} />
      <g transform={`translate(540 1340) scale(${bump(T, n, .08)}) translate(-540 -1340)`}><Txt y={1350} f={F.sans(96, 700)} fill={INK} o={eo(seg(T, n - .15, n + .2))}>under 7 million</Txt></g>
      <Say T={T} words={['bitcoin', 'with', 'exposed', 'keys']} at={ws('L06', ['bitcoin', 'with', 'exposed', 'keys'])} y={1430} size={48} fill={INK} />
    </Svg>
  </>;
};

// 13 dark: the lit wedge: still about a third of supply
const S13: React.FC<P> = ({ T, t, d }) => {
  const s = W('L06', 'still'), th = W('L06', 'third');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .85, 0]}>
      <group position={[0, .9, 0]} rotation={[0, .2, 0]} scale={pop(T, .05) * bump(T, th, .06) * 0.525}><PieDisc size={1} glow={T >= th ? 1 : 0} progress={1} /></group>
      <Shadow y={.5} w={1.1} d={.5} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['still', 'about']} at={ws('L06', ['still', 'about'])} y={1290} size={52} fill={SUB_DARK} />
      <Say T={T} words={['a', 'third', 'of', 'supply']} at={ws('L06', ['a', 'third', 'of', 'supply'])} y={1385} size={80} fill={PAPER} />
    </Svg>
  </>;
};

// 14 light: the calendar flips toward January while the nine developers are named
const S14: React.FC<P> = ({ T, t, d }) => {
  const n = W('L07', 'nine'), dr = W('L07', 'draft'), j = W('L07', 'january');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, .5, 0]} scale={pop(T, dr - .3) * 0.5}><DeskCalendar size={1} glow={T >= j ? 1 : 0} progress={eio(seg(T, dr, j + .3))} label="JAN" /></group>
      <Shadow y={.48} w={1.2} d={.7} opacity={.3} />
    </Studio>
    <Svg>
      <Pill y={330} label="END OF JANUARY" k={seg(T, W('L07', 'end') - .1, W('L07', 'end') + .25)} size={36} />
      <Say T={T} words={['Nine', 'Bitcoin', 'Core', 'developers']} at={ws('L07', ['nine', 'bitcoin', 'core', 'developers'])} y={1260} size={52} fill={INK} />
      <Say T={T} words={['promised', 'draft']} at={ws('L07', ['promised', 'draft'])} y={1345} size={52} fill={INK} />
      <Say T={T} words={['post-quantum', 'proposals']} at={ws('L07', ['post-quantum', 'proposals'])} y={1430} size={60} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: disclaimer
const S15: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L19', ['figures', 'are', 'estimates'])} y={930} size={60} fill={PAPER} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={PAPER} />
</Svg>;

// 16 light: call to action: the medal turns, rim lit
const S16: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow');
  return <>
    <Studio cam={[.4, 1.8, lerp(9.0, 8.7, eio(seg(t, 0, 3)))]} target={[0, .85, 0]}>
      <group position={[0, .95, 0]} rotation={[0, -.3, 0]} scale={bump(T, f, .05)}><BtcMedal size={.4} glow={T >= f ? 1 : 0} progress={t * .3} /></group>
      <Shadow y={.5} w={.9} d={.5} opacity={.3} />
    </Studio>
    <Svg>
      <Txt y={1240} f={F.sans(72, 700)} fill={INK} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1340} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'to') , dark: false, C: S02 },
  { id: 'S03', at: cut('L02b') - .1, dark: true, C: S03 },
  { id: 'S04', at: cut('L02'), dark: false, C: S04 },
  { id: 'S05', at: cut('L02', 'which'), dark: true, C: S05 },
  { id: 'S06', at: cut('L03'), dark: false, C: S06 },
  { id: 'S07', at: cut('L03', 'whose'), dark: true, C: S07 },
  { id: 'S08', at: cut('L04'), dark: false, C: S08 },
  { id: 'S09', at: cut('L04', 'and'), dark: true, C: S09 },
  { id: 'S10', at: cut('L05'), dark: false, C: S10 },
  { id: 'S11', at: cut('L05', 'and'), dark: true, C: S11 },
  { id: 'S12', at: cut('L06'), dark: false, C: S12 },
  { id: 'S13', at: cut('L06', 'still'), dark: true, C: S13 },
  { id: 'S14', at: cut('L07'), dark: false, C: S14 },
  { id: 'S15', at: cut('L19'), dark: true, C: S15 },
  { id: 'S16', at: cut('L20'), dark: false, C: S16, mark: false },
];
