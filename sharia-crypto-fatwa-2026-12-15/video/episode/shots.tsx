// Episode shots: Indonesia's sharia crypto fatwa is not out yet. One visual idea per shot, cut on a spoken word, light and
// dark studios alternating (DESIGN.md, Motion). 2D pieces come from ../src/kit, 3D models from ../src/three.
import React from 'react';
import { Stage as Studio, Shadow, push, Coin, Slab, Scale, Scroll } from '../src/three';
import { Svg, INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, seg, lerp, eo, eio, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// 01 dark: cold open, type only
const S01: React.FC<P> = ({ T }) => <Svg>
  <Txt y={760} f={F.sans(32, 500)} fill={SUB_DARK} ls={6} o={eo(seg(T, W('L01', 'fatwa') - .2, W('L01', 'fatwa') + .2))}>INDONESIA · SHARIA CRYPTO FATWA</Txt>
  <Say T={T} words={['Not', 'out', 'yet.']} at={ws('L01', ['not', 'out', 'yet'])} y={1010} size={190} fill={PAPER} />
</Svg>;

// 02 light: a coin drops in while the investor count rolls up
const S02: React.FC<P> = ({ T, t, d }) => {
  const k = seg(t, 0, .8), y = 1.5 - 1.15 * k * k + .05 * Math.sin(Math.PI * seg(t, .8, 1.1));
  const a = W('L02', 'about'), n = Math.min(1, Math.max(0, (T - a) / 1.4)), v = (23.69 * eo(n)).toFixed(2);
  return <>
    <Studio cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, y, 0]}><Coin rot={.6 + t * .35} tilt={.2} size={.34} /></group>
      <Shadow y={-.12} w={1.5 * (.5 + .5 * k)} d={.7} opacity={.35 + .4 * k} />
    </Studio>
    <Svg>
      <Txt y={1290} f={F.sans(120, 700)} fill={INK}>{v}M</Txt>
      <Txt y={1370} f={F.sans(36, 500)} fill={SUB_LIGHT} o={eo(seg(T, a + .6, a + 1))}>crypto investors in Indonesia</Txt>
    </Svg>
  </>;
};

// 03 dark: the regulator, as a document
const S03: React.FC<P> = ({ T, t, d }) => {
  const o = W('L02', 'according');
  return <>
    <Studio dark cam={push(t, d, 10, 9.3)} target={[0, .35, 0]}>
      <group position={[0, .5, 0]} rotation={[-.1, .25, 0]} scale={.5}><Slab lines /></group>
      <Shadow y={-.05} w={2} d={.8} opacity={.6} />
    </Studio>
    <Svg>
      <Txt y={1250} f={F.sans(64, 700)} fill={PAPER} o={eo(seg(T, o, o + .3))}>OJK</Txt>
      <Txt y={1320} f={F.sans(34, 500)} fill={SUB_DARK} o={eo(seg(T, o + .3, o + .6))}>the financial regulator</Txt>
    </Svg>
  </>;
};

// 04 light: the scale swings and settles; the council weighs when crypto can meet the rules
const S04: React.FC<P> = ({ T, t, d }) => {
  const w = W('L03', 'working');
  return <>
    <Studio cam={[0, 1.5, lerp(9.4, 8.8, eio(seg(t, 0, d)))]} target={[0, .55, 0]}>
      <group position={[0, .8, 0]} rotation={[0, .35, 0]}><Scale size={.52} progress={.35 + .5 * eio(seg(T, w, w + 1.6))} /></group>
      <Shadow y={-.1} w={1.6} d={.8} opacity={.5} />
    </Studio>
    <Svg>
      <Say T={T} words={['National', 'sharia', 'council']} at={ws('L03', ['national', 'sharia', 'council'])} y={1370} size={62} fill={INK} />
    </Svg>
  </>;
};

// 05 dark: type only, "reported"
const S05: React.FC<P> = ({ T }) => <Svg>
  <Pill y={760} label="REPORTED" k={seg(T, W('L04', 'reported') - .1, W('L04', 'reported') + .3)} size={36} />
  <Say T={T} words={['Two', 'types', 'most', 'likely']} at={ws('L04', ['two', 'types', 'most', 'likely'])} y={1010} size={110} fill={PAPER} />
</Svg>;

// 06 light: real-asset token, the coin turns on "gold"
const S06: React.FC<P> = ({ T, t, d }) => {
  const g = W('L04', 'gold');
  return <>
    <Studio cam={push(t, d)} target={[0, .5, 0]}>
      <group position={[0, .65, 0]}><Coin rot={t * .8} tilt={.15} size={.4} glow={seg(T, g - .1, g + .3)} /></group>
      <Shadow y={-.12} w={1.5} d={.7} opacity={.6} />
    </Studio>
    <Svg>
      <Say T={T} words={['Tokens', 'backed', 'by', 'real', 'assets']} at={ws('L04', ['tokens', 'backed', 'by', 'real', 'assets'])} y={1340} size={58} fill={INK} />
      <Txt y={1420} f={F.sans(34, 500)} fill={SUB_LIGHT} o={eo(seg(T, g, g + .3))}>for example, gold</Txt>
    </Svg>
  </>;
};

// 07 dark: tokenized instrument, the scroll unrolls and its seal lights
const S07: React.FC<P> = ({ T, t, d }) => {
  const s = W('L04', 'government');
  return <>
    <Studio dark cam={push(t, d, 10, 9.3)} target={[0, .45, 0]}>
      <group position={[0, .6, 0]} rotation={[-.05, .2, 0]}><Scroll size={.5} progress={eio(seg(t, .1, 1.3))} glow={seg(T, s, s + .4)} /></group>
      <Shadow y={-.05} w={2} d={.8} opacity={.6} />
    </Studio>
    <Svg>
      <Say T={T} words={['Tokenized', 'Islamic', 'instruments']} at={ws('L04', ['tokenized', 'islamic', 'instruments'])} y={1340} size={56} fill={PAPER} />
      <Txt y={1420} f={F.sans(34, 500)} fill={SUB_DARK} o={eo(seg(T, s, s + .3))}>for example, government sukuk</Txt>
    </Svg>
  </>;
};

// 08 light: November, waiting for a written request
const S08: React.FC<P> = ({ T }) => {
  const n = W('L05', 'november');
  return <Svg>
    <Pill y={700} label="NOVEMBER" k={seg(T, n - .1, n + .3)} size={36} />
    <Say T={T} words={['Waiting', 'for', 'a', 'written', 'request']} at={ws('L05', ['waiting', 'for', 'a', 'written', 'request'])} y={960} size={84} fill={INK} />
    <Txt y={1100} f={F.sans(40, 600)} fill={SUB_LIGHT} o={eo(seg(T, W('L05', 'from'), W('L05', 'from') + .3))}>from OJK</Txt>
  </Svg>;
};

// 09 dark: December 8 and 9
const S09: React.FC<P> = ({ T }) => {
  const a = W('L06', 'december');
  return <Svg>
    <Pill y={700} label="DECEMBER" k={seg(T, a - .1, a + .3)} size={36} />
    <Txt y={1000} f={F.sans(210, 700)} fill={PAPER} o={eo(seg(T, W('L06', '8') - .1, W('L06', '8') + .25))}>8 and 9</Txt>
    <Txt y={1120} f={F.sans(36, 500)} fill={SUB_DARK} o={eo(seg(T, W('L06', 'took') - .1, W('L06', 'took') + .3))}>talks with OJK and DSN-MUI</Txt>
  </Svg>;
};

// 10 light: the scroll stays rolled, no result
const S10: React.FC<P> = ({ T, t, d }) => <>
  <Studio cam={push(t, d)} target={[0, .45, 0]}>
    <group position={[0, .6, 0]} rotation={[0, .3 - t * .08, 0]}><Scroll size={.5} progress={.05} /></group>
    <Shadow y={-.05} w={1.6} d={.8} opacity={.5} />
  </Studio>
  <Svg><Say T={T} words={['No', 'result', 'reported', 'yet']} at={ws('L06', ['no', 'result', 'has', 'been'])} y={1370} size={62} fill={INK} /></Svg>
</>;

// 11 dark: check the claim, scale level
const S11: React.FC<P> = ({ T, t, d }) => <>
  <Studio dark cam={[0, 1.5, lerp(9.4, 8.8, eio(seg(t, 0, d)))]} target={[0, .55, 0]}>
    <group position={[0, .8, 0]} rotation={[0, .35, 0]}><Scale material="white" size={.52} progress={eio(seg(t, 0, 1.2))} glow={seg(T, W('L07', 'check'), W('L07', 'check') + .3)} /></group>
  </Studio>
  <Svg>
    <Say T={T} words={['Check', 'who', 'makes', 'the', 'claim']} at={ws('L07', ['check', 'who', 'is', 'making', 'any'])} y={1360} size={64} fill={PAPER} />
  </Svg>
</>;

// 12 light: disclaimer
const S12: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Not', 'financial']} at={ws('L08', ['not', 'financial'])} y={930} size={64} fill={INK} />
  <Say T={T} words={['or', 'religious', 'advice.']} at={ws('L08', ['or', 'religious', 'advice'])} y={1020} size={64} fill={INK} />
</Svg>;

// 13 dark: call to action
const S13: React.FC<P> = ({ T, t }) => {
  const f = W('L09', 'follow');
  return <>
    <Studio dark cam={[0, 1.2, lerp(9.2, 8.8, eio(seg(t, 0, 4)))]} target={[0, .45, 0]}>
      <group position={[0, 1.0, 0]}><Coin rot={t * .6} tilt={.15} size={.36} glow={1} /></group>
    </Studio>
    <Svg>
      <Txt y={1150} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1290} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L02'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02', 'according'), dark: true, C: S03 },
  { id: 'S04', at: cut('L03'), dark: false, C: S04 },
  { id: 'S05', at: cut('L04'), dark: true, C: S05 },
  { id: 'S06', at: cut('L04', 'tokens'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04', 'tokenized'), dark: true, C: S07 },
  { id: 'S08', at: cut('L05'), dark: false, C: S08 },
  { id: 'S09', at: cut('L06'), dark: true, C: S09 },
  { id: 'S10', at: cut('L06', 'No'), dark: false, C: S10 },
  { id: 'S11', at: cut('L07'), dark: true, C: S11 },
  { id: 'S12', at: cut('L08'), dark: false, C: S12 },
  { id: 'S13', at: cut('L09'), dark: true, C: S13, mark: false },
];
