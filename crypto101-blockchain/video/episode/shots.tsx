// Daily #10 shots, Crypto 101 #1: what is a blockchain. One visual idea per shot, cut on a spoken word, light and dark
// studios alternating. The metaphor: a record book copied on many screens, records packed into a glass block, a fingerprint
// tag that links one block to the next, a broken chain when an old record changes, a stamp that rejects the change.
// A liquid glass drop opens and closes the film.
import React from 'react';
import { Stage as Studio, Shadow, push, LedgerBook, NodeRing, GlassBlock, Stopwatch, ChainRow, FingerTag, RejectStamp, YearPlaque, LiquidOrb } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));

// 01 dark: a liquid glass drop rises out of a puddle; the core lights on "picture"
const S01: React.FC<P> = ({ T, t, d }) => {
  const b = W('L01', 'blockchain'), p = W('L01', 'picture');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.7)} target={[0, .85, 0]}>
      <group position={[0, 1.2 + bob(t, .04), 0]} scale={pop(T, .05, .6) * .52}><LiquidOrb size={1} glow={T >= p ? 1 : 0} progress={eio(seg(T, .1, b + .4))} t={t} /></group>
      <Shadow y={.3} w={1.3} d={1.3} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['What', 'is', 'a']} at={ws('L01', ['what', 'is', 'a'])} y={1250} size={60} fill={SUB_DARK} />
      <Say T={T} words={['blockchain?']} at={[b]} y={1360} size={104} fill={PAPER} />
      <Say T={T} words={['One', 'sentence,', 'one', 'picture.']} at={ws('L01', ['one', 'sentence', 'one', 'picture'])} y={1450} size={52} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 02 light: signpost
const S02: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={INK} />
</Svg>;

// 03 dark: the record book opens and rows write themselves in
const S03: React.FC<P> = ({ T, t, d }) => {
  const r = W('L02', 'record'), s = W('L02', 'shared');
  return <>
    <Studio dark cam={[0, 3.2, lerp(8.6, 8.2, eio(seg(t, 0, d)))]} target={[0, .6, 0]}>
      <group position={[0, .6, 0]} rotation={[.35, -.25 + t * .04, 0]} scale={pop(T, W('L02', 'a') - .1) * .37}><LedgerBook size={1} glow={T >= r ? 1 : 0} progress={eo(seg(T, s - .2, r + 1.2))} /></group>
      <Shadow y={.45} w={1.8} d={1.3} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['A', 'blockchain', 'is', 'a']} at={ws('L02', ['a', 'blockchain', 'is', 'a'])} y={1260} size={52} fill={SUB_DARK} />
      <Say T={T} words={['shared', 'record', 'book']} at={ws('L02', ['shared', 'record', 'book'])} y={1370} size={88} fill={PAPER} />
    </Svg>
  </>;
};

// 04 light: five screens switch on, each showing its own copy of the book
const S04: React.FC<P> = ({ T, t, d }) => {
  const m = W('L02', 'many'), c = W('L02', 'copy');
  return <>
    <Studio cam={[0, 2.6, lerp(9.4, 9.0, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group position={[0, .45, 0]} rotation={[0, .3 + t * .12, 0]} scale={pop(T, m - .3) * .5}><NodeRing size={1} glow={T >= c ? 1 : 0} progress={eo(seg(T, m, c))} /></group>
      <Shadow y={.43} w={1.9} d={1.9} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['and', 'many', 'computers']} at={ws('L02', ['and', 'many', 'computers'])} y={1290} size={64} fill={INK} />
      <Say T={T} words={['each', 'keep', 'their', 'own', 'copy']} at={ws('L02', ['each', 'keep', 'their', 'own', 'copy'])} y={1390} size={60} fill={INK} />
    </Svg>
  </>;
};

// 05 dark: record slips drop into a liquid glass block
const S05: React.FC<P> = ({ T, t, d }) => {
  const p = W('L03', 'packed'), b = W('L03', 'blocks');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .9, 0]}>
      <group position={[0, 1, 0]} rotation={[.15, -.5 + t * .15, 0]} scale={pop(T, W('L03', 'new') - .1) * .4}><GlassBlock size={1} glow={T >= b ? 1 : 0} progress={eo(seg(T, W('L03', 'records') - .1, b + .4))} /></group>
      <Shadow y={.45} w={1.3} d={1.3} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['New', 'records', 'are']} at={ws('L03', ['new', 'records', 'are'])} y={1290} size={56} fill={SUB_DARK} />
      <Say T={T} words={['packed', 'into', 'blocks']} at={[p, W('L03', 'into'), b]} y={1390} size={88} fill={PAPER} />
    </Svg>
  </>;
};

// 06 light: the stopwatch hand sweeps; "10 minutes" lands on the word
const S06: React.FC<P> = ({ T, t, d }) => {
  const ten = W('L03', '10'), bt = W('L03', 'bitcoin');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .95, 0]}>
      <group position={[0, 1.05 + bob(t, .03), 0]} rotation={[0, -.25, 0]} scale={pop(T, bt - .2) * bump(T, ten, .06) * .55}><Stopwatch size={1} glow={T >= ten ? 1 : 0} progress={t * .35} /></group>
      <Shadow y={.35} w={1} d={.5} opacity={.3} />
    </Studio>
    <Svg>
      <Pill y={330} label="BITCOIN" k={seg(T, bt - .1, bt + .25)} size={36} />
      <Say T={T} words={['a', 'new', 'block', 'arrives']} at={ws('L03', ['a', 'new', 'block', 'arrives'])} y={1270} size={56} fill={INK} />
      <Say T={T} words={['about', 'every']} at={ws('L03', ['about', 'every'])} y={1350} size={48} fill={SUB_LIGHT} />
      <Txt y={1460} f={F.sans(112, 700)} fill={INK} o={eo(seg(T, ten - .1, ten + .2))}>10 minutes</Txt>
    </Svg>
  </>;
};

// 07 dark: a fingerprint tag draws itself: each block carries one of the block before it
const S07: React.FC<P> = ({ T, t, d }) => {
  const f = W('L04', 'fingerprint'), bf = W('L04', 'before');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .95, 0]}>
      <group position={[0, 1.05 + bob(t, .03), 0]} rotation={[0, -.3 + t * .1, 0]} scale={pop(T, f - .4) * .55}><FingerTag size={1} glow={T >= bf ? 1 : 0} progress={eo(seg(T, f - .2, f + 1))} /></group>
      <Shadow y={.3} w={1.1} d={.5} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Each', 'block', 'carries', 'a']} at={ws('L04', ['each', 'block', 'carries', 'a'])} y={1250} size={52} fill={SUB_DARK} />
      <Say T={T} words={['fingerprint']} at={[f]} y={1355} size={96} fill={PAPER} />
      <Say T={T} words={['of', 'the', 'block', 'before', 'it']} at={[W('L04', 'of'), W('L04', 'the'), W('L04', 'block', 1), bf, W('L04', 'it')]} y={1445} size={52} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 08 light: the chain builds block by block
const S08: React.FC<P> = ({ T, t, d }) => {
  const l = W('L04', 'link'), c = W('L04', 'chain');
  return <>
    <Studio cam={push(t, d, 9.4, 9.0)} target={[0, .8, 0]}>
      <group position={[0, .85, 0]} rotation={[0, -.25, 0]} scale={.32}><ChainRow size={1} glow={T >= c ? 1 : 0} progress={eio(seg(T, W('L04', 'so') - .2, c + .2))} /></group>
      <Shadow y={.55} w={3} d={.8} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['so', 'the', 'blocks']} at={ws('L04', ['so', 'the', 'blocks'])} y={1290} size={56} fill={SUB_LIGHT} />
      <Say T={T} words={['link', 'into', 'a', 'chain']} at={[l, W('L04', 'into'), W('L04', 'a', 1), c]} y={1395} size={88} fill={INK} />
    </Svg>
  </>;
};

// 09 dark: change one old record and the print no longer matches
const S09: React.FC<P> = ({ T, t, d }) => {
  const c = W('L05', 'change'), n = W('L05', 'no');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .95, 0]}>
      <group position={[0, 1.05, 0]} rotation={[0, .25 - t * .08, 0]} scale={pop(T, c - .2) * bump(T, n, .08) * .55}><FingerTag size={1} glow={1} progress={1} mismatch={eio(seg(T, n - .2, n + .5))} /></group>
      <Shadow y={.3} w={1.1} d={.5} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Change', 'one', 'old', 'record']} at={ws('L05', ['change', 'one', 'old', 'record'])} y={1270} size={60} fill={PAPER} />
      <Say T={T} words={['its', 'fingerprint']} at={ws('L05', ['its', 'fingerprint'])} y={1355} size={48} fill={SUB_DARK} />
      <Say T={T} words={['no', 'longer', 'matches']} at={ws('L05', ['no', 'longer', 'matches'])} y={1450} size={80} fill={PAPER} />
    </Svg>
  </>;
};

// 10 light: every block after the changed one falls out of line
const S10: React.FC<P> = ({ T, t, d }) => {
  const b = W('L05', 'breaking'), a = W('L05', 'after');
  return <>
    <Studio cam={push(t, d, 9.4, 9.0)} target={[0, .8, 0]}>
      <group position={[0, .85, 0]} rotation={[0, .2, 0]} scale={.32}><ChainRow size={1} glow={1} progress={1} breakAt={1} broken={eo(seg(T, b - .1, a + .3))} /></group>
      <Shadow y={.45} w={3} d={.8} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['breaking', 'every', 'block']} at={ws('L05', ['breaking', 'every', 'block'])} y={1300} size={72} fill={INK} />
      <Say T={T} words={['after', 'it']} at={ws('L05', ['after', 'it'])} y={1400} size={72} fill={INK} />
    </Svg>
  </>;
};

// 11 dark: the screens compare copies; one turns red
const S11: React.FC<P> = ({ T, t, d }) => {
  const ch = W('L06', 'check'), m = W('L06', 'mismatch');
  return <>
    <Studio dark cam={[0, 2.6, lerp(9.4, 9.0, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group position={[0, .45, 0]} rotation={[0, -.2 + t * .1, 0]} scale={.5}><NodeRing size={1} glow={0} progress={1} bad={T >= m ? 0 : -1} /></group>
      <Shadow y={.43} w={1.9} d={1.9} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['The', 'other', 'computers']} at={ws('L06', ['the', 'other', 'computers'])} y={1250} size={52} fill={SUB_DARK} />
      <Say T={T} words={['check', 'their', 'copies']} at={[ch, W('L06', 'their'), W('L06', 'copies')]} y={1345} size={64} fill={PAPER} />
      <Say T={T} words={['spot', 'the', 'mismatch']} at={ws('L06', ['spot', 'the', 'mismatch'])} y={1440} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 12 light: the stamp comes down and crosses the change out
const S12: React.FC<P> = ({ T, t, d }) => {
  const r = W('L06', 'reject');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .8, 0]}>
      <group position={[0, .45, 0]} rotation={[.25, -.3, 0]} scale={.55}><RejectStamp size={1} glow={0} progress={seg(T, r - .45, r + .6)} /></group>
      <Shadow y={.43} w={1.6} d={1.1} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['and', 'reject']} at={ws('L06', ['and', 'reject'])} y={1300} size={88} fill={INK} />
      <Say T={T} words={['the', 'change']} at={[W('L06', 'the', 1), W('L06', 'change')]} y={1400} size={64} fill={INK} />
    </Svg>
  </>;
};

// 13 dark: all screens agree and turn green: no one company in charge
const S13: React.FC<P> = ({ T, t, d }) => {
  const h = W('L07', 'honest'), c = W('L07', 'company');
  return <>
    <Studio dark cam={[0, 2.6, lerp(9.4, 9.0, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group position={[0, .45, 0]} rotation={[0, t * .2, 0]} scale={.5 * bump(T, h, .05)}><NodeRing size={1} glow={T >= h ? 1 : 0} progress={1} /></group>
      <Shadow y={.43} w={1.9} d={1.9} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['That', 'is', 'how', 'the', 'record']} at={ws('L07', ['that', 'is', 'how', 'the', 'record'])} y={1260} size={48} fill={SUB_DARK} />
      <Say T={T} words={['stays', 'honest']} at={ws('L07', ['stays', 'honest'])} y={1360} size={88} fill={PAPER} />
      <Say T={T} words={['without', 'one', 'company', 'in', 'charge']} at={[W('L07', 'without'), W('L07', 'one'), c, W('L07', 'in'), W('L07', 'charge')]} y={1450} size={48} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 14 light: the 2009 plaque, the year rising out of the stone
const S14: React.FC<P> = ({ T, t, d }) => {
  const j = W('L08', 'january'), y = W('L08', '2009');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, .4, 0]} rotation={[0, -.2 + t * .04, 0]} scale={pop(T, W('L08', 'chain') - .3) * .55}><YearPlaque size={1} glow={T >= y ? 1 : 0} progress={eo(seg(T, j - .2, y + .4))} /></group>
      <Shadow y={.38} w={1.6} d={.6} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={["Bitcoin's", 'chain', 'has', 'grown']} at={ws('L08', ["bitcoin's", 'chain', 'has', 'grown'])} y={1260} size={52} fill={SUB_LIGHT} />
      <Say T={T} words={['block', 'by', 'block']} at={[W('L08', 'block'), W('L08', 'by'), W('L08', 'block', 1)]} y={1355} size={64} fill={INK} />
      <Say T={T} words={['since', 'January', '2009']} at={ws('L08', ['since', 'january', '2009'])} y={1450} size={72} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: disclaimer
const S15: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['This', 'is', 'education,']} at={ws('L19', ['this', 'is', 'education'])} y={930} size={60} fill={PAPER} />
  <Say T={T} words={['not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={PAPER} />
</Svg>;

// 16 light: call to action: the liquid glass drop over a short chain
const S16: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow'), s = W('L20', 'story');
  return <>
    <Studio cam={[.3, 1.8, lerp(9.0, 8.7, eio(seg(t, 0, 3)))]} target={[0, .95, 0]}>
      <group position={[0, 1.75 + bob(t, .04), 0]} scale={bump(T, f, .05) * .32}><LiquidOrb size={1} glow={T >= f ? 1 : 0} progress={1} t={t} amp={.07} tint="#4f9fe0" depth={.6} /></group>
      <group position={[0, .95, 0]} rotation={[0, -.3, 0]} scale={.26}><ChainRow size={1} glow={1} progress={1} n={3} /></group>
      <Shadow y={.78} w={1.4} d={.5} opacity={.3} />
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
  { id: 'S02', at: cut('L02b') - .1, dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02', 'and'), dark: false, C: S04 },
  { id: 'S05', at: cut('L03'), dark: true, C: S05 },
  { id: 'S06', at: cut('L03', 'on'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04'), dark: true, C: S07 },
  { id: 'S08', at: cut('L04', 'so'), dark: false, C: S08 },
  { id: 'S09', at: cut('L05'), dark: true, C: S09 },
  { id: 'S10', at: cut('L05', 'breaking'), dark: false, C: S10 },
  { id: 'S11', at: cut('L06'), dark: true, C: S11 },
  { id: 'S12', at: cut('L06', 'and'), dark: false, C: S12 },
  { id: 'S13', at: cut('L07'), dark: true, C: S13 },
  { id: 'S14', at: cut('L08'), dark: false, C: S14 },
  { id: 'S15', at: cut('L19'), dark: true, C: S15 },
  { id: 'S16', at: cut('L20'), dark: false, C: S16, mark: false },
];
