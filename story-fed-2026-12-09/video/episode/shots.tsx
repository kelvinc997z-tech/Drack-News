// Crypto Fact #1 shots: the bitcoin pizza. Short format (about 26 s), one object per line, light and dark alternating.
import React from 'react';
import { Stage as Studio, Shadow, push, PizzaBox, CoinHeap, PriceTag, PartySlice } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));
const num = (n: number) => Math.round(n).toLocaleString('en-US');

// 01 dark: the pizza box opens on "pizzas"
const S01: React.FC<P> = ({ T, t, d }) => {
  const f = W('L01', 'first'), p = W('L01', 'pizzas');
  return <>
    <Studio dark cam={[0, 3.4, lerp(8.8, 8.4, eio(seg(t, 0, d)))]} target={[0, .55, 0]}>
      <group position={[0, .45, 0]} rotation={[0, -.35 + t * .05, 0]} scale={pop(T, .1) * .5}><PizzaBox size={1} glow={T >= p ? 1 : 0} progress={eio(seg(T, p - .6, p + .5))} /></group>
      <Shadow y={.44} w={1.6} d={1.6} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={330} label="CRYPTO FACT #1" k={seg(T, .05, .4)} size={36} />
      <Say T={T} words={['the', 'first', 'famous']} at={[W('L01', 'the'), f, W('L01', 'famous')]} y={1260} size={52} fill={SUB_DARK} />
      <Say T={T} words={['bitcoin', 'purchase', 'was']} at={ws('L01', ['bitcoin', 'purchase', 'was'])} y={1345} size={60} fill={PAPER} />
      <Say T={T} words={['two', 'pizzas']} at={ws('L01', ['two', 'pizzas'])} y={1450} size={104} fill={PAPER} />
    </Svg>
  </>;
};

// 02 light: coin stacks grow while 10,000 counts up
const S02: React.FC<P> = ({ T, t, d }) => {
  const n = W('L02', '10,000'), m = W('L02', 'may');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .75, 0]}>
      <group position={[0, .45, 0]} rotation={[0, -.3 + t * .06, 0]} scale={pop(T, W('L02', 'programmer') - .2) * .55}><CoinHeap size={1} glow={T >= n + .8 ? 1 : 0} progress={eo(seg(T, n - .3, n + 1))} /></group>
      <Shadow y={.44} w={1.6} d={.9} opacity={.3} />
    </Studio>
    <Svg>
      <Pill y={330} label="MAY 22, 2010" k={seg(T, m - .1, m + .25)} size={36} />
      <Say T={T} words={['a', 'programmer', 'in', 'Florida', 'paid']} at={ws('L02', ['a', 'programmer', 'in', 'florida', 'paid'])} y={1260} size={48} fill={SUB_LIGHT} />
      <Txt y={1370} f={F.sans(112, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>{num(lerp(0, 10000, eo(seg(T, n - .1, n + .9))))}</Txt>
      <Say T={T} words={['bitcoin', 'for', 'them']} at={ws('L02', ['bitcoin', 'for', 'them'])} y={1455} size={56} fill={INK} />
    </Svg>
  </>;
};

// 03 dark: the $41 price tag swings in and settles
const S03: React.FC<P> = ({ T, t, d }) => {
  const a = W('L03', 'about'), v = W('L03', '41');
  return <>
    <Studio dark cam={push(t, d, 9.0, 8.6)} target={[0, .95, 0]}>
      <group position={[.25, 1.05 + bob(t, .03), 0]} rotation={[0, -.2, 0]} scale={pop(T, W('L03', 'those') - .2) * bump(T, v, .06) * .5}><PriceTag size={1} glow={T >= v ? 1 : 0} progress={eo(seg(T, W('L03', 'those') - .2, v + .3))} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['At', 'the', 'time,']} at={ws('L03', ['at', 'the', 'time'])} y={1260} size={52} fill={SUB_DARK} />
      <Say T={T} words={['those', 'coins', 'were', 'worth']} at={ws('L03', ['those', 'coins', 'were', 'worth'])} y={1345} size={60} fill={PAPER} />
      <Say T={T} words={['about', '41', 'dollars']} at={[a, v, W('L03', 'dollars')]} y={1450} size={88} fill={PAPER} />
    </Svg>
  </>;
};

// 04 light: a slice with a candle: Bitcoin Pizza Day
const S04: React.FC<P> = ({ T, t, d }) => {
  const pd = W('L04', 'pizza');
  return <>
    <Studio cam={[0, 3.0, lerp(8.8, 8.4, eio(seg(t, 0, d)))]} target={[0, .6, 0]}>
      <group position={[0, .45, 0]} rotation={[0, -.4 + t * .1, 0]} scale={pop(T, W('L04', 'day') - .1) * .8}><PartySlice size={1} glow={T >= pd ? 1 : 0} progress={eo(seg(T, W('L04', 'every') - .2, W('L04', 'year') + .3))} t={t} /></group>
      <Shadow y={.44} w={1.4} d={1.4} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['The', 'day', 'is', 'now', 'marked']} at={ws('L04', ['the', 'day', 'is', 'now', 'marked'])} y={1260} size={48} fill={SUB_LIGHT} />
      <Say T={T} words={['every', 'year', 'as']} at={ws('L04', ['every', 'year', 'as'])} y={1340} size={48} fill={SUB_LIGHT} />
      <Say T={T} words={['Bitcoin', 'Pizza', 'Day']} at={ws('L04', ['bitcoin', 'pizza', 'day'])} y={1450} size={96} fill={INK} />
    </Svg>
  </>;
};

// 05 dark: disclaimer
const S05: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={980} size={60} fill={PAPER} />
</Svg>;

// 06 light: call to action over the open box
const S06: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow'), s = W('L20', 'story');
  return <>
    <Studio cam={[0, 3.2, lerp(8.8, 8.5, eio(seg(t, 0, 3)))]} target={[0, .6, 0]}>
      <group position={[0, .55, 0]} rotation={[0, t * .25, 0]} scale={bump(T, f, .05) * .4}><PizzaBox size={1} glow={T >= f ? 1 : 0} progress={1} /></group>
      <Shadow y={.54} w={1.3} d={1.3} opacity={.3} />
    </Studio>
    <Svg>
      <Txt y={1250} f={F.sans(72, 700)} fill={INK} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Say T={T} words={['one', 'crypto', 'story', 'a', 'day']} at={[W('L20', 'one'), W('L20', 'crypto'), s, W('L20', 'a'), W('L20', 'day')]} y={1335} size={48} fill={SUB_LIGHT} />
      <Pill y={1430} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L02'), dark: false, C: S02 },
  { id: 'S03', at: cut('L03'), dark: true, C: S03 },
  { id: 'S04', at: cut('L04'), dark: false, C: S04 },
  { id: 'S05', at: cut('L19'), dark: true, C: S05 },
  { id: 'S06', at: cut('L20'), dark: false, C: S06, mark: false },
];
