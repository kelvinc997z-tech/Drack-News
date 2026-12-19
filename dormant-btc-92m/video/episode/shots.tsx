// Daily Dec 19 shots: old bitcoin wakes up. One visual idea per shot, cut on a spoken word, light and dark studios
// alternating. Metaphor: a dusty safe that opens, four boxes, an hourglass, a calendar page, a value tower, a fee slip,
// a coin stack that slides to a new tray, a glass question mark, a moving dolly, and a quantum chip.
import React from 'react';
import { Stage as Studio, Shadow, push, OldVault, WalletBoxes, Hourglass, FlipCalendar, ValueTower, FeeTicket, CoinStacks, QuestionGlass, MovingDolly, QubitCore } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));

// 01 dark: a dusty old safe; the door swings open on "moved" and the gold inside lights on "$92"
const S01: React.FC<P> = ({ T, t, d }) => {
  const m = W('L01', 'moved'), n = W('L01', '$92');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.8)} target={[0, .85, 0]}>
      <group position={[0, .75, 0]} rotation={[0, -.55 + t * .03, 0]} scale={pop(T, .05, .6) * .42}><OldVault size={1} glow={T >= n ? 1 : 0} progress={eio(seg(T, m - .3, m + 1.2))} /></group>
      <Shadow y={.74} w={1.2} d={1} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['Bitcoin', 'untouched', 'for']} at={ws('L01', ['bitcoin', 'untouched', 'for'])} y={1210} size={50} fill={SUB_DARK} />
      <Say T={T} words={['more', 'than', 'a', 'decade']} at={ws('L01', ['more', 'than', 'a', 'decade'])} y={1280} size={50} fill={SUB_DARK} />
      <Say T={T} words={['just', 'moved.']} at={ws('L01', ['just', 'moved'])} y={1380} size={84} fill={PAPER} />
      <Pill y={1480} label="ABOUT $92 MILLION" k={seg(T, n - .1, n + .25)} size={40} />
    </Svg>
  </>;
};

// 02 light: four boxes open one after another; "2,037 bitcoin" lands
const S02: React.FC<P> = ({ T, t, d }) => {
  const f = W('L02', 'four'), b = W('L02', 'bitcoin');
  return <>
    <Studio cam={[0, 2.6, lerp(9.6, 9.2, eio(seg(t, 0, d)))]} target={[0, -0.05, 0]}>
      <group position={[0, .3, 0]} rotation={[.05, .25, 0]} scale={pop(T, f - .2) * 0.41}><WalletBoxes size={1} glow={T >= b ? 1 : 0} progress={eo(seg(T, f, b + .3))} /></group>
      <Shadow y={.3} w={2.9} d={.9} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['Four', 'old', 'addresses', 'moved']} at={ws('L02', ['four', 'old', 'addresses', 'moved'])} y={1260} size={60} fill={INK} />
      <Txt y={1390} f={F.sans(104, 700)} fill={INK} o={eo(seg(T, W('L02', '2') - .05, W('L02', '2') + .25))}>2,037 BTC</Txt>
    </Svg>
  </>;
};

// 03 dark: the hourglass runs; "eight hours"
const S03: React.FC<P> = ({ T, t, d }) => {
  const e = W('L02', 'eight');
  return <>
    <Studio dark cam={push(t, d, 9.0, 8.6)} target={[0, 0.40, 0]}>
      <group position={[0, .12, 0]} rotation={[0, t * .15, 0]} scale={pop(T, W('L02', 'in') - .1) * 0.45}><Hourglass size={1} glow={T >= e ? 1 : 0} progress={seg(t, 0, d + .3)} /></group>
      <Shadow y={.1} w={1} d={1} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['in', 'just', 'over']} at={ws('L02', ['in', 'just', 'over'])} y={1290} size={56} fill={SUB_DARK} />
      <Say T={T} words={['eight', 'hours']} at={ws('L02', ['eight', 'hours'])} y={1400} size={96} fill={PAPER} />
    </Svg>
  </>;
};

// 04 light: calendar pages flip back to May 2011; "500 bitcoin"
const S04: React.FC<P> = ({ T, t, d }) => {
  const o = W('L03', '500'), y = W('L03', '2011');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, 0.40, 0]}>
      <group position={[0, .25, 0]} rotation={[0, -.25 + t * .04, 0]} scale={pop(T, W('L03', 'the') - .1) * 0.45}><FlipCalendar size={1} glow={T >= y ? 1 : 0} progress={eo(seg(T, o - .2, y + .2))} /></group>
      <Shadow y={.24} w={1.4} d={.8} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['The', 'oldest', 'received']} at={ws('L03', ['the', 'oldest', 'received'])} y={1260} size={56} fill={SUB_LIGHT} />
      <Say T={T} words={['500', 'bitcoin']} at={ws('L03', ['500', 'bitcoin'])} y={1370} size={96} fill={INK} />
      <Say T={T} words={['in', 'May', '2011']} at={ws('L03', ['in', 'may', '2011'])} y={1460} size={56} fill={SUB_LIGHT} />
    </Svg>
  </>;
};

// 05 dark: the small gold bar alone; "$4,111"
const S05: React.FC<P> = ({ T, t, d }) => {
  const w = W('L03', '$4');
  return <>
    <Studio dark cam={push(t, d, 8.6, 8.2)} target={[-.5, .3, 0]}>
      <group position={[0, .2, 0]} rotation={[0, .2, 0]} scale={.5}><ValueTower solo size={1} glow={0} progress={0} low={eo(seg(T, w - .3, w + .3))} /></group>
      <Shadow y={.2} w={1.6} d={.8} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Back', 'then,', 'that', 'was', 'worth', 'about']} at={ws('L03', ['back', 'then', 'that', 'was', 'worth', 'about'])} y={1260} size={50} fill={SUB_DARK} />
      <Txt y={1380} f={F.sans(110, 700)} fill={PAPER} o={eo(seg(T, w - .05, w + .25))}>$4,111</Txt>
    </Svg>
  </>;
};

// 06 light: the tall tower shoots up; "$23 million"
const S06: React.FC<P> = ({ T, t, d }) => {
  const m = W('L04', '$23');
  return <>
    <Studio cam={[.2, 2.2, lerp(10.4, 10.0, eio(seg(t, 0, d)))]} target={[0, 0.50, 0]}>
      <group position={[0, .1, 0]} rotation={[0, .2 + t * .03, 0]} scale={0.45}><ValueTower size={1} glow={T >= m ? 1 : 0} progress={eo(seg(T, W('L04', 'worth') - .2, m + .5))} low={1} /></group>
      <Shadow y={.1} w={1.8} d={.8} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['On', 'Thursday,', 'the', 'same', 'coins']} at={ws('L04', ['on', 'thursday', 'the', 'same', 'coins'])} y={1270} size={52} fill={SUB_LIGHT} />
      <Say T={T} words={['were', 'worth', 'nearly']} at={ws('L04', ['were', 'worth', 'nearly'])} y={1345} size={48} fill={SUB_LIGHT} />
      <Txt y={1460} f={F.sans(104, 700)} fill={INK} o={eo(seg(T, m - .05, m + .25))}>$23 million</Txt>
    </Svg>
  </>;
};

// 07 dark: a receipt prints the fee
const S07: React.FC<P> = ({ T, t, d }) => {
  const f = W('L05', 'fee'), a = W('L05', '$11');
  return <>
    <Studio dark cam={push(t, d, 8.8, 8.4)} target={[0, 0.50, 0]}>
      <group position={[0, .25, 0]} rotation={[0, -.3 + t * .04, 0]} scale={pop(T, W('L05', 'moving') - .1) * 0.51}><FeeTicket size={1} glow={T >= a ? 1 : 0} progress={eo(seg(T, W('L05', 'cost'), a + .3))} /></group>
      <Shadow y={.24} w={1.3} d={.9} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Moving', 'them', 'cost', 'a']} at={ws('L05', ['moving', 'them', 'cost', 'a'])} y={1260} size={52} fill={SUB_DARK} />
      <Say T={T} words={['network', 'fee', 'of', 'about']} at={[W('L05', 'network'), f, W('L05', 'of'), W('L05', 'about')]} y={1340} size={52} fill={SUB_DARK} />
      <Txt y={1460} f={F.sans(110, 700)} fill={PAPER} o={eo(seg(T, a - .05, a + .25))}>$11.54</Txt>
    </Svg>
  </>;
};

// 08 light: a small stack slides from the big pile to a new tray; "exactly 100 bitcoin"
const S08: React.FC<P> = ({ T, t, d }) => {
  const h = W('L06', '100'), n = W('L06', 'new');
  return <>
    <Studio cam={[0, 2.4, lerp(9.4, 9.0, eio(seg(t, 0, d)))]} target={[0, 0.25, 0]}>
      <group position={[0, .2, 0]} rotation={[.05, -.15, 0]} scale={pop(T, W('L06', 'two') - .1) * 0.49}><CoinStacks size={1} glow={T >= n ? 1 : 0} progress={eio(seg(T, h - .2, n + .4))} /></group>
      <Shadow y={.2} w={2.2} d={.8} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['Two', 'other', 'addresses']} at={ws('L06', ['two', 'other', 'addresses'])} y={1210} size={50} fill={SUB_LIGHT} />
      <Say T={T} words={['each', 'sent', 'exactly']} at={ws('L06', ['each', 'sent', 'exactly'])} y={1280} size={50} fill={SUB_LIGHT} />
      <Say T={T} words={['100', 'bitcoin']} at={ws('L06', ['100', 'bitcoin'])} y={1385} size={92} fill={INK} />
      <Pill y={1480} label="TO A NEW ADDRESS" k={seg(T, n - .1, n + .25)} size={36} />
    </Svg>
  </>;
};

// 09 dark: a glass question mark rises
const S09: React.FC<P> = ({ T, t, d }) => {
  const w = W('L07', 'why'), k = W('L07', 'nobody');
  return <>
    <Studio dark cam={push(t, d, 9.0, 8.6)} target={[0, 0.55, 0]}>
      <group position={[0, .2, 0]} rotation={[0, .2 + t * .1, 0]} scale={0.49}><QuestionGlass size={1} glow={T >= k ? 1 : 0} progress={eo(seg(T, W('L07', 'who') - .1, w + .5))} /></group>
      <Shadow y={.2} w={1.4} d={1.4} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Who', 'moved', 'them?']} at={ws('L07', ['who', 'moved', 'them'])} y={1260} size={64} fill={PAPER} />
      <Say T={T} words={['And', 'why?']} at={ws('L07', ['and', 'why'])} y={1350} size={64} fill={PAPER} />
      <Say T={T} words={['Nobody', 'knows', 'yet.']} at={ws('L07', ['nobody', 'knows', 'yet'])} y={1450} size={52} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 10 light: a crate rolls by on a dolly: moving is not selling
const S10: React.FC<P> = ({ T, t, d }) => {
  const s = W('L07', 'selling');
  return <>
    <Studio cam={push(t, d, 9.4, 9.0)} target={[0, 0.40, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.45, 0]} scale={0.45}><MovingDolly size={1} glow={T >= s ? 1 : 0} progress={eio(seg(t, 0, d))} /></group>
      <Shadow y={.1} w={2} d={1} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['Moving']} at={[W('L07', 'moving')]} y={1300} size={96} fill={INK} />
      <Say T={T} words={['is', 'not', 'selling.']} at={ws('L07', ['is', 'not', 'selling'])} y={1410} size={72} fill={INK} />
    </Svg>
  </>;
};

// 11 dark: a quantum chip; the rings rise on "quantum"
const S11: React.FC<P> = ({ T, t, d }) => {
  const q = W('L08', 'quantum');
  return <>
    <Studio dark cam={[0, 3.4, lerp(8.8, 8.4, eio(seg(t, 0, d)))]} target={[0, 0.05, 0]}>
      <group position={[0, .2, 0]} rotation={[0, t * .15, 0]} scale={pop(T, W('L08', 'other') - .1) * 0.51}><QubitCore size={1} glow={T >= q ? 1 : 0} progress={eo(seg(T, W('L08', 'worries') - .2, q + .4))} t={t} /></group>
      <Shadow y={.2} w={1.4} d={1.4} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Other', 'early', 'holders']} at={ws('L08', ['other', 'early', 'holders'])} y={1230} size={52} fill={SUB_DARK} />
      <Say T={T} words={['moved', 'coins', 'this', 'month', 'too,']} at={ws('L08', ['moved', 'coins', 'this', 'month', 'too'])} y={1305} size={52} fill={SUB_DARK} />
      <Say T={T} words={['amid', 'fresh', 'worries']} at={ws('L08', ['amid', 'fresh', 'worries'])} y={1385} size={52} fill={SUB_DARK} />
      <Say T={T} words={['quantum', 'computers']} at={ws('L08', ['quantum', 'computers'])} y={1470} size={66} fill={PAPER} />
    </Svg>
  </>;
};

// 12 light: disclaimer
const S12: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['This', 'is', 'education,']} at={ws('L19', ['this', 'is', 'education'])} y={930} size={60} fill={INK} />
  <Say T={T} words={['not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={INK} />
</Svg>;

// 13 dark: call to action: the open safe
const S13: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow'), s = W('L20', 'story');
  return <>
    <Studio dark cam={[.3, 1.8, lerp(9.4, 9.1, eio(seg(t, 0, 3)))]} target={[0, .85, 0]}>
      <group position={[0, .8, 0]} rotation={[0, -.55, 0]} scale={bump(T, f, .05) * .4}><OldVault size={1} glow={1} progress={.75} /></group>
      <Shadow y={.8} w={1.2} d={1} opacity={.4} />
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
  { id: 'S03', at: cut('L02', 'in'), dark: true, C: S03 },
  { id: 'S04', at: cut('L03'), dark: false, C: S04 },
  { id: 'S05', at: cut('L03', 'back'), dark: true, C: S05 },
  { id: 'S06', at: cut('L04'), dark: false, C: S06 },
  { id: 'S07', at: cut('L05'), dark: true, C: S07 },
  { id: 'S08', at: cut('L06'), dark: false, C: S08 },
  { id: 'S09', at: cut('L07'), dark: true, C: S09 },
  { id: 'S10', at: cut('L07', 'moving'), dark: false, C: S10 },
  { id: 'S11', at: cut('L08'), dark: true, C: S11 },
  { id: 'S12', at: cut('L19'), dark: false, C: S12 },
  { id: 'S13', at: cut('L20'), dark: true, C: S13, mark: false },
];
