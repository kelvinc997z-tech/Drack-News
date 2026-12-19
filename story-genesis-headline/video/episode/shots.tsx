// Evening story Dec 19 shots: the headline hidden in Bitcoin's first block. One visual idea per shot, cut on a spoken
// word, light and dark studios alternating. A glass block 0, a hooded figure, a slip of text, a folded paper, a date stamp,
// a bank with a life ring, a 50 coin.
import React from 'react';
import { Stage as Studio, Shadow, push, GenesisCube, AnonBust, NoteSlip, Newspaper, DateStamp, BankRing, RewardCoin } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));

// 01 dark: the glass block 0 with a slip of paper glowing in its core
const S01: React.FC<P> = ({ T, t, d }) => {
  const h = W('L01', 'headline'), s = W('L01', 'story');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9)} target={[0, .55, 0]}>
      <group position={[0, .15 + bob(t, .03), 0]} rotation={[0, .2 + t * .05, 0]} scale={pop(T, .05, .6) * .5}><GenesisCube size={1} glow={T >= h ? 1 : 0} progress={eo(seg(T, .1, h))} slip={eo(seg(T, W('L01', 'hides') - .1, h))} /></group>
      <Shadow y={.14} w={1.3} d={1.3} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={["Bitcoin's", 'very', 'first', 'block']} at={ws('L01', ["bitcoin's", 'very', 'first', 'block'])} y={1230} size={56} fill={SUB_DARK} />
      <Say T={T} words={['hides', 'a', 'newspaper']} at={ws('L01', ['hides', 'a', 'newspaper'])} y={1330} size={72} fill={PAPER} />
      <Say T={T} words={['headline.']} at={[h]} y={1420} size={72} fill={PAPER} />
      <Pill y={1500} label="HERE IS THE STORY" k={seg(T, s - .3, s + .1)} size={34} />
    </Svg>
  </>;
};

// 02 light: an anonymous hooded figure turns to camera
const S02: React.FC<P> = ({ T, t, d }) => {
  const n = W('L02', 'satoshi');
  return <>
    <Studio cam={push(t, d, 9.2, 8.8)} target={[0, .5, 0]}>
      <group position={[0, .1, 0]} scale={pop(T, W('L02', 'in') - .1) * .48}><AnonBust size={1} glow={T >= n ? 1 : 0} progress={eio(seg(T, W('L02', 'creator') - .3, n + .4))} /></group>
      <Shadow y={.1} w={1.2} d={1.2} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['In', 'January', '2009,']} at={ws('L02', ['in', 'january', '2009'])} y={1230} size={56} fill={SUB_LIGHT} />
      <Say T={T} words={['a', 'creator', 'called']} at={ws('L02', ['a', 'creator', 'called'])} y={1305} size={52} fill={SUB_LIGHT} />
      <Say T={T} words={['Satoshi', 'Nakamoto']} at={ws('L02', ['satoshi', 'nakamoto'])} y={1410} size={84} fill={INK} />
    </Svg>
  </>;
};

// 03 dark: block 0 rises off its plinth
const S03: React.FC<P> = ({ T, t, d }) => {
  const z = W('L02', 'zero'), g = W('L02', 'genesis');
  return <>
    <Studio dark cam={[0, 2.6, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .45, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.25 + t * .06, 0]} scale={.5}><GenesisCube size={1} glow={T >= z ? 1 : 0} progress={eo(seg(T, W('L02', 'launched'), z + .2))} slip={0} tint="#9fd9ff" /></group>
      <Shadow y={.1} w={1.3} d={1.3} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['launched', 'Bitcoin', 'with']} at={ws('L02', ['launched', 'bitcoin', 'with'])} y={1230} size={52} fill={SUB_DARK} />
      <Say T={T} words={['block', 'zero,']} at={[W('L02', 'block'), z]} y={1340} size={92} fill={PAPER} />
      <Say T={T} words={['the', 'genesis', 'block']} at={[W('L02', 'the'), g, W('L02', 'block', 1)]} y={1440} size={60} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 04 light: a quill writes one line on a slip, the slip slides into the glass block
const S04: React.FC<P> = ({ T, t, d }) => {
  const l = W('L03', 'line');
  return <>
    <Studio cam={[0, 2.8, lerp(9.0, 8.6, eio(seg(t, 0, d)))]} target={[.5, .25, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.15, 0]} scale={.5}><NoteSlip size={1} glow={T >= l ? 1 : 0} progress={seg(t, .1, d + .2)} /></group>
      <Shadow y={.1} w={2.4} d={1} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['Inside', 'it,', 'Satoshi', 'left']} at={ws('L03', ['inside', 'it', 'satoshi', 'left'])} y={1250} size={56} fill={SUB_LIGHT} />
      <Say T={T} words={['one', 'line', 'of', 'text.']} at={ws('L03', ['one', 'line', 'of', 'text'])} y={1370} size={88} fill={INK} />
    </Svg>
  </>;
};

// 05 dark: the paper unfolds on the headline
const S05: React.FC<P> = ({ T, t, d }) => {
  const c = W('L04', 'chancellor'), b = W('L04', 'banks');
  return <>
    <Studio dark cam={push(t, d, 8.8, 8.4)} target={[0, .45, 0]}>
      <group position={[0, 1.05, 0]} rotation={[-.2, .12 - t * .02, 0]} scale={.58}><Newspaper size={1} glow={T >= b ? 1 : 0} progress={eo(seg(T, W('L04', 'the') - .1, c + .2))} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['The', 'Times,']} at={ws('L04', ['the', 'times'])} y={1230} size={50} fill={SUB_DARK} />
      <Say T={T} words={['3', 'January', '2009']} at={ws('L04', ['3', 'january', '2009'])} y={1295} size={50} fill={SUB_DARK} />
      <Say T={T} words={['"Chancellor', 'on', 'brink', 'of']} at={ws('L04', ['chancellor', 'on', 'brink', 'of'])} y={1390} size={58} fill={PAPER} />
      <Say T={T} words={['second', 'bailout', 'for', 'banks"']} at={ws('L04', ['second', 'bailout', 'for', 'banks'])} y={1465} size={58} fill={PAPER} />
    </Svg>
  </>;
};

// 06 light: close on the paper: a real headline that day
const S06: React.FC<P> = ({ T, t, d }) => {
  const r = W('L05', 'real');
  return <>
    <Studio cam={[.5, 1.6, lerp(8.4, 8.0, eio(seg(t, 0, d)))]} target={[0, .75, 0]}>
      <group position={[0, 1.05, 0]} rotation={[-.15, -.3, 0]} scale={.55}><Newspaper size={1} glow={T >= r ? 1 : 0} progress={1} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['It', 'was', 'a', 'real', 'headline']} at={ws('L05', ['it', 'was', 'a', 'real', 'headline'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['from', 'that', "day's", 'British', 'newspaper.']} at={ws('L05', ['from', 'that', "day's", 'british', 'newspaper'])} y={1390} size={50} fill={SUB_LIGHT} />
    </Svg>
  </>;
};

// 07 dark: a date stamp presses the day onto a card
const S07: React.FC<P> = ({ T, t, d }) => {
  const s = W('L06', 'timestamp');
  return <>
    <Studio dark cam={[0, 3.2, lerp(8.6, 8.2, eio(seg(t, 0, d)))]} target={[0, .2, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.2, 0]} scale={.55}><DateStamp size={1} glow={T >= s + .3 ? 1 : 0} progress={seg(T, s - .4, s + .5)} /></group>
      <Shadow y={.1} w={1.5} d={1} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Many', 'read', 'it', 'as', 'a']} at={ws('L06', ['many', 'read', 'it', 'as', 'a'])} y={1220} size={52} fill={SUB_DARK} />
      <Say T={T} words={['timestamp,']} at={[s]} y={1330} size={96} fill={PAPER} />
      <Say T={T} words={['proof', 'the', 'block', 'was', 'made']} at={ws('L06', ['proof', 'the', 'block', 'was', 'made'])} y={1420} size={46} fill={SUB_DARK} />
      <Say T={T} words={['on', 'or', 'after', 'that', 'day.']} at={ws('L06', ['on', 'or', 'after', 'that', 'day'])} y={1485} size={46} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 08 light: a life ring drops onto a bank front
const S08: React.FC<P> = ({ T, t, d }) => {
  const b = W('L07', 'banks'), r = W('L07', 'rescuing');
  return <>
    <Studio cam={push(t, d, 9.4, 9.0)} target={[0, .55, 0]}>
      <group position={[0, .1, 0]} rotation={[0, .35, 0]} scale={pop(T, W('L07', 'others') - .1) * .48}><BankRing size={1} glow={T >= r ? 1 : 0} progress={eo(seg(T, b - .2, r + .1))} /></group>
      <Shadow y={.1} w={1.6} d={1} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['Others', 'read', 'it', 'as', 'a', 'jab']} at={ws('L07', ['others', 'read', 'it', 'as', 'a', 'jab'])} y={1270} size={56} fill={SUB_LIGHT} />
      <Say T={T} words={['at', 'banks', 'that']} at={ws('L07', ['at', 'banks', 'that'])} y={1370} size={72} fill={INK} />
      <Say T={T} words={['needed', 'rescuing.']} at={ws('L07', ['needed', 'rescuing'])} y={1460} size={72} fill={INK} />
    </Svg>
  </>;
};

// 09 dark: the 50 coin stands up and spins
const S09: React.FC<P> = ({ T, t, d }) => {
  const f = W('L08', '50');
  return <>
    <Studio dark cam={push(t, d, 9.0, 8.6)} target={[0, .5, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.2, 0]} scale={pop(T, W('L08', 'and') - .1) * .5}><RewardCoin size={1} glow={T >= f ? 1 : 0} progress={eo(seg(T, W('L08', 'paid') - .2, f + .3))} /></group>
      <Shadow y={.1} w={1.3} d={1.1} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['And', 'that', 'first', 'block']} at={ws('L08', ['and', 'that', 'first', 'block'])} y={1230} size={52} fill={SUB_DARK} />
      <Say T={T} words={['paid', 'a', 'reward', 'of']} at={ws('L08', ['paid', 'a', 'reward', 'of'])} y={1305} size={52} fill={SUB_DARK} />
      <Say T={T} words={['50', 'bitcoin.']} at={ws('L08', ['50', 'bitcoin'])} y={1420} size={100} fill={PAPER} />
    </Svg>
  </>;
};

// 10 light: disclaimer
const S10: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['This', 'is', 'education,']} at={ws('L19', ['this', 'is', 'education'])} y={930} size={60} fill={INK} />
  <Say T={T} words={['not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={INK} />
</Svg>;

// 11 dark: call to action over block 0
const S11: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow'), s = W('L20', 'story');
  return <>
    <Studio dark cam={[.3, 1.8, lerp(9.4, 9.1, eio(seg(t, 0, 3)))]} target={[0, .8, 0]}>
      <group position={[0, .55 + bob(t, .03), 0]} rotation={[0, .15 + t * .06, 0]} scale={bump(T, f, .05) * .42}><GenesisCube size={1} glow={1} progress={1} /></group>
      <Shadow y={.55} w={1.1} d={1.1} opacity={.4} />
    </Studio>
    <Svg>
      <Txt y={1250} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Say T={T} words={['one', 'crypto', 'story', 'a', 'day']} at={[W('L20', 'one'), W('L20', 'crypto'), s, W('L20', 'a'), W('L20', 'day')]} y={1335} size={48} fill={SUB_DARK} />
      <Pill y={1430} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L02'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02', 'launched'), dark: true, C: S03 },
  { id: 'S04', at: cut('L03'), dark: false, C: S04 },
  { id: 'S05', at: cut('L04'), dark: true, C: S05 },
  { id: 'S06', at: cut('L05'), dark: false, C: S06 },
  { id: 'S07', at: cut('L06'), dark: true, C: S07 },
  { id: 'S08', at: cut('L07'), dark: false, C: S08 },
  { id: 'S09', at: cut('L08'), dark: true, C: S09 },
  { id: 'S10', at: cut('L19'), dark: false, C: S10 },
  { id: 'S11', at: cut('L20'), dark: true, C: S11, mark: false },
];
