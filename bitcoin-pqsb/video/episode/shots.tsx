// Episode 6 shots: PQSB, a quantum-safe way to spend bitcoin under today's rules. One visual idea per shot, cut on a spoken
// word, light and dark studios alternating. Each shot gets T (film seconds), t (seconds since its own cut) and d (shot
// length). Beats use W(line, word). The metaphor: a tear-off pad is the one-time secret; a glass vault is the new address.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage as Studio, Shadow, push, QuantumChandelier, KeyCard, SkeletonKey, TearPad, PuzzlePiece, Laptop, ServerRack, BitcoinChip, ShieldVault, Magnifier, Envelope } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// motion helpers: pop = scale-in with a small overshoot starting at time a; bob = idle float; bump = a quick swell on a word
const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));

// 01 dark: a bitcoin turns under a quantum machine that lowers in on "quantum"
const S01: React.FC<P> = ({ T, t, d }) => {
  const q = W('L01', 'quantum');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9, 1.6)} target={[0, .7, 0]}>
      <group position={[0, lerp(3.6, 1.55, eo(seg(T, q - .3, q + .6))) + bob(t, .03), -.4]} rotation={[0, t * .5, 0]}><QuantumChandelier size={.36} glow={T >= q ? 1 : 0} /></group>
      <group position={[0, .45 + Math.abs(Math.sin(t * 3.2)) * .12 * (1 - seg(T, q, q + .6)), .3]} scale={pop(T, W('L01', 'bitcoin') - .3) * bump(T, q, .1)}><BitcoinChip size={.3} progress={.05 + t * .25} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Shield', 'bitcoin']} at={ws('L01', ['shield', 'bitcoin'])} y={1300} size={72} fill={PAPER} />
      <Say T={T} words={['from', 'quantum', 'computers']} at={ws('L01', ['from', 'quantum', 'computers'])} y={1385} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 02 light: type-only: no rule change
const S02: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['without', 'changing']} at={ws('L01', ['without', 'changing'])} y={900} size={80} fill={INK} />
  <Say T={T} words={["Bitcoin's", 'rules']} at={ws('L01', ["bitcoin's", 'rules'])} y={1000} size={80} fill={INK} />
  <Pill y={1140} label="NO SOFT FORK" k={seg(T, W('L01', 'rules'), W('L01', 'rules') + .3)} size={36} />
</Svg>;

// 03 dark: the date and the company
const S03: React.FC<P> = ({ T }) => <Svg>
  <Pill y={800} label="FRI DEC 4" k={seg(T, W('L02', 'december'), W('L02', 'december') + .3)} size={36} />
  <Say T={T} words={['Espresso']} at={[W('L02', 'espresso')]} y={1000} size={110} fill={PAPER} />
  <Say T={T} words={['Systems']} at={[W('L02', 'systems')]} y={1115} size={110} fill={PAPER} />
</Svg>;

// 04 light: the name: the glass vault with a bitcoin inside
const S04: React.FC<P> = ({ T, t, d }) => {
  const p = W('L02', 'pqsb');
  return <>
    <Studio cam={[1.2, 2.6, lerp(9.0, 8.6, eio(seg(t, 0, d)))]} target={[0, .55, 0]}>
      <group position={[0, .05, 0]} rotation={[0, -.5 + t * .15, 0]} scale={pop(T, p - .15)}><ShieldVault size={.4} glow={1} progress={eio(seg(T, p + .2, p + .7))}><group position={[0, 1.0 + bob(t, .12, 2.4), 0]} rotation={[0, .5, 0]}><BitcoinChip size={.42} progress={t * .3} /></group></ShieldVault></group>
      <Shadow y={-.04} w={1.6} d={1.6} opacity={.4} />
    </Studio>
    <Svg>
      <Txt y={1320} f={F.sans(110, 700)} fill={INK} o={eo(seg(T, p - .1, p + .2))}>PQSB</Txt>
      <Txt y={1390} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, p + .3, p + .6))}>Practical Quantum Safe Bitcoin</Txt>
    </Svg>
  </>;
};

// 05 dark: type-only beat
const S05: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={PAPER} />
</Svg>;

// 06 light: the proposer is known only by a handle
const S06: React.FC<P> = ({ T }) => <Svg>
  <Txt y={860} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L03', 'researcher'), W('L03', 'researcher') + .3))}>a researcher known as</Txt>
  <Say T={T} words={['“gets”']} at={[W('L03', 'gets')]} y={1010} size={130} fill={INK} />
  <Say T={T} words={['proposed', 'it']} at={ws('L03', ['proposed', 'it'])} y={1120} size={60} fill={INK} />
</Svg>;

// 07 dark: the two academics: a name card for Ben Fisch (no free photo exists) and Benedikt Bünz's CC0 photo
const S07: React.FC<P> = ({ T }) => {
  const f = W('L03b', 'fisch'), b = W('L03b', 'benedikt'), kf = eo(seg(T, f - .3, f + .1)), kb = eo(seg(T, b - .2, b + .2));
  return <>
    <div style={{ position: 'absolute', left: 588, top: 560, width: 330, height: 440, borderRadius: 28, overflow: 'hidden', opacity: kb,
      transform: `translateY(${(1 - kb) * 30}px)`, boxShadow: '0 18px 40px rgba(0,0,0,.45)', border: '3px solid #3a3d41' }}>
      <Img src={staticFile('people/benedikt-bunz-cc0.png')} style={{ width: 330, position: 'absolute', top: -60, left: 0, filter: 'saturate(.85)' }} />
    </div>
    <Svg>
      <g opacity={kf} transform={`translate(0 ${(1 - kf) * 30})`}>
        <rect x={162} y={560} width={330} height={440} rx={28} fill="#242629" stroke="#3a3d41" strokeWidth={3} />
        <circle cx={327} cy={740} r={92} fill="#33363a" />
        <text x={327} y={768} textAnchor="middle" fill={SUB_DARK} style={F.sans(76, 700)}>BF</text>
        <text x={327} y={950} textAnchor="middle" fill={SUB_DARK} style={F.sans(24, 500)}>no licensed photo</text>
      </g>
      <Txt x={327} y={1080} f={F.sans(44, 700)} fill={PAPER} o={kf}>Ben Fisch</Txt>
      <Txt x={327} y={1130} f={F.sans(28, 500)} fill={SUB_DARK} o={kf}>Yale · Espresso CEO</Txt>
      <Txt x={753} y={1080} f={F.sans(44, 700)} fill={PAPER} o={kb}>Benedikt Bünz</Txt>
      <Txt x={753} y={1130} f={F.sans(28, 500)} fill={SUB_DARK} o={kb}>NYU</Txt>
      <Txt x={753} y={1032} f={F.sans(20, 500)} fill={SUB_DARK} o={kb}>Photo: Scaling Bitcoin 2018, CC0</Txt>
      <Say T={T} words={['helped', 'develop', 'it']} at={ws('L03b', ['helped', 'develop', 'it'])} y={1300} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 08 light: today's lock: an elliptic-curve signature, a public key card beside the coin
const S08: React.FC<P> = ({ T, t, d }) => {
  const e = W('L04', 'elliptic-curve');
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .6, 0]}>
      <group position={[-.5, .62 + bob(t, .05), 0]} scale={pop(T, W('L04', 'bitcoin') - .1)}><BitcoinChip size={.28} progress={.08 + t * .12} /></group>
      <group position={[.52, .66 + bob(t, .05, 1.7, 2), 0]} rotation={[0, -.3 + Math.PI * 2 * eio(seg(T, W('L04', 'signature') - .1, W('L04', 'signature') + .6)), 0]} scale={pop(T, e - .1)}><KeyCard size={.3} glow={T >= W('L04', 'signature') ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Txt y={1230} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L04', 'spent'), W('L04', 'spent') + .3))}>bitcoin today is spent with an</Txt>
      <Say T={T} words={['elliptic-curve']} at={[e]} y={1320} size={72} fill={INK} />
      <Say T={T} words={['signature']} at={[W('L04', 'signature')]} y={1405} size={72} fill={INK} />
    </Svg>
  </>;
};

// 09 dark: the quantum machine
const S09: React.FC<P> = ({ T, t, d }) => {
  const q = W('L05', 'quantum');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9, 1.8)} target={[0, .8, 0]}>
      <group position={[0, lerp(2.2, .75, eo(seg(t, 0, .9))) + bob(t, .04), 0]} rotation={[0, t * .7, Math.sin(t * 1.3) * .04]} scale={bump(T, W('L05', 'computer'), .08)}><QuantumChandelier size={.46} glow={T >= W('L05', 'computer') ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['A', 'powerful']} at={ws('L05', ['a', 'powerful'])} y={1330} size={64} fill={PAPER} />
      <Say T={T} words={['quantum', 'computer']} at={[q, W('L05', 'computer')]} y={1415} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 10 light: from the public key card, the private key slides out on "private"
const S10: React.FC<P> = ({ T, t, d }) => {
  const pr = W('L05', 'private'), sp = W('L05', 'spend'), k = eo(seg(T, pr - .1, pr + .7));
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .6, 0]}>
      <group position={[Math.sin(t * 40) * .015 * Math.sin(Math.PI * seg(T, pr - .1, pr + .4)), .95 + bob(t, .03), -.1]} rotation={[0, Math.sin(t * 1.2) * .15, 0]} scale={pop(T, W('L05', 'work') - .4)}><KeyCard size={.32} glow={T >= W('L05', 'public') ? 1 : 0} /></group>
      <group position={[lerp(0, -.05, k), lerp(.95, .25, k), .2]} rotation={[0, 0, lerp(0, .1, k)]} scale={k + .001}><SkeletonKey size={.32} glow={T >= sp ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Txt x={540} y={1260} f={F.sans(36, 600)} fill={INK} o={eo(seg(T, W('L05', 'public'), W('L05', 'public') + .3))}>public key → private key</Txt>
      <Say T={T} words={['and', 'spend', 'the', 'coins']} at={ws('L05', ['and', 'spend', 'the', 'coins'])} y={1360} size={64} fill={INK} />
    </Svg>
  </>;
};

// 11 dark: one-time secrets: the top sheet tears off on "one-time"
const S11: React.FC<P> = ({ T, t, d }) => {
  const o = W('L06', 'one-time');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .7 + bob(t, .03), 0]} rotation={[0, .3 - t * .12, 0]} scale={pop(T, W('L06', 'pqsb') - .1)}><TearPad size={.42} glow={1} progress={seg(T, o + .5, o + 1.5)} flutter={t} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['one-time', 'secrets']} at={ws('L06', ['one-time', 'secrets'])} y={1300} size={72} fill={PAPER} />
      <Txt y={1375} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L06', 'hashes'), W('L06', 'hashes') + .3))}>checked with hashes, not elliptic curves</Txt>
    </Svg>
  </>;
};

// 12 light: the puzzle piece lights on "recipient"
const S12: React.FC<P> = ({ T, t, d }) => {
  const r = W('L07', 'recipient');
  return <>
    <Studio cam={push(t, d)} target={[0, .6, 0]}>
      <group rotation={[0, .15 - t * .04, 0]}>
        <group position={[-.42, .72 + bob(t, .03), 0]} scale={pop(T, W('L07', 'puzzle') - .2)}><PuzzlePiece size={.3} glow={T >= r + .3 ? 1 : 0} /></group>
        <group position={[lerp(1.6, .18, eio(seg(T, W('L07', 'tied'), r + .3))), .72 + bob(t, .03) + .3 * (1 - eio(seg(T, W('L07', 'tied'), r + .3))), 0]} rotation={[0, 0, (1 - eio(seg(T, W('L07', 'tied'), r + .3))) * -.6]}><PuzzlePiece size={.3} glow={T >= r + .3 ? 1 : 0} /></group>
      </group>
    </Studio>
    <Svg>
      <Say T={T} words={['a', 'puzzle']} at={ws('L07', ['a', 'puzzle'])} y={1300} size={72} fill={INK} />
      <Say T={T} words={['tied', 'to', 'its', 'recipient']} at={ws('L07', ['tied', 'to', 'its', 'recipient'])} y={1385} size={60} fill={INK} />
    </Svg>
  </>;
};

// 13 dark: the laptop opens and the signing bar fills; about 17 seconds
const S13: React.FC<P> = ({ T, t, d }) => {
  const s = W('L08', '17');
  return <>
    <Studio dark cam={[.4, 2.4, lerp(8.8, 8.4, eio(seg(t, 0, d)))]} target={[0, .45, 0]}>
      <group position={[0, .05, 0]} rotation={[0, -.25, 0]}><Laptop size={.52} progress={eio(seg(t, 0, .9))} bar={seg(T, W('L08', 'faster'), W('L08', 'sign') + .3)} glow={1} /></group>
      <Shadow y={-.02} w={1.6} d={1.2} opacity={.5} />
    </Studio>
    <Svg>
      <Txt y={560} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L08', 'apple'), W('L08', 'apple') + .3))}>Apple M3 laptop · faster version</Txt>
      <g transform={`translate(540 1290) scale(${bump(T, s, .15)}) translate(-540 -1290)`}><Txt y={1320} f={F.sans(100, 700)} fill={PAPER} o={eo(seg(T, s - .1, s + .2))}>~17 s</Txt></g>
      <Txt y={1390} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L08', 'sign'), W('L08', 'sign') + .3))}>to sign · 124-bit forgery security</Txt>
    </Svg>
  </>;
};

// 14 light: nonstandard: the envelope flies straight into the pool's rack
const S14: React.FC<P> = ({ T, t, d }) => {
  const g = W('L09', 'straight'), k = eio(seg(T, g - .2, W('L09', 'pool') + .2));
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .6, 0]}>
      <group position={[lerp(-.8, .25, k), .9 + .25 * Math.sin(Math.PI * k), .3]} rotation={[Math.sin(t * 2) * .1, .3 + k * Math.PI * 2, lerp(.1, -.1, k)]} scale={(1 - .6 * seg(k, .8, 1)) * pop(T, W('L09', 'transactions') - .2) + .001}><Envelope size={.2} glow={1} /></group>
      <group position={[.62, 0, -.1]} rotation={[0, -.5, 0]} scale={bump(T, W('L09', 'pool') + .1, .08)}><ServerRack size={.42} glow={1} progress={seg(T, W('L09', 'pool'), W('L09', 'pool') + .5)} blink={t} /></group>
      <Shadow y={-.02} x={.6} w={1.0} d={1.0} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Nonstandard']} at={[W('L09', 'nonstandard')]} y={1300} size={72} fill={INK} />
      <Say T={T} words={['straight', 'to', 'a', 'mining', 'pool']} at={ws('L09', ['straight', 'to', 'a', 'mining', 'pool'])} y={1385} size={56} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: SegWit relays normally: the envelope hops across three nodes
const S15: React.FC<P> = ({ T, t, d }) => {
  const r = W('L10', 'relays'), k = seg(T, r, r + 1.6), hop = Math.min(2, Math.floor(k * 3)), f = k * 3 - hop;
  const X = [-.7, 0, .7], x = lerp(X[hop], X[Math.min(2, hop + 1)], eio(Math.min(1, f)));
  return <>
    <Studio dark cam={push(t, d, 9.6, 9.1)} target={[0, .6, 0]}>
      {X.map((xx, i) => <group key={i} position={[xx, 0, -.1]} rotation={[0, -xx * .4, 0]} scale={pop(T, W('L10', 'segwit') + i * .12) * bump(T, r + i * .53, .1)}><ServerRack size={.26} glow={k * 3 >= i ? 1 : 0} blink={t + i} /></group>)}
      <group position={[x, .78 + .15 * Math.sin(Math.PI * f), .3]}><Envelope size={.14} /></group>
      <Shadow y={-.02} w={2.4} d={.9} opacity={.5} />
    </Studio>
    <Svg>
      <Say T={T} words={['SegWit:', 'relays', 'normally']} at={[W('L10', 'segwit'), r, W('L10', 'normally')]} y={1300} size={64} fill={PAPER} />
      <Txt y={1375} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L10', 'weaker'), W('L10', 'weaker') + .3))}>starts at 80-bit forgery security</Txt>
    </Svg>
  </>;
};

// 16 light: seven test spends, six pools: racks light in turn
const S16: React.FC<P> = ({ T, t, d }) => {
  const s = W('L11', 'seven'), p = W('L11', 'six');
  return <>
    <Studio cam={[0, 2.6, lerp(9.6, 9.2, eio(seg(t, 0, d)))]} target={[0, .5, 0]}>
      {[0, 1, 2, 3, 4, 5].map(i => <group key={i} position={[(i - 2.5) * .36, 0, Math.abs(i - 2.5) * -.12]} rotation={[0, -(i - 2.5) * .12, 0]} scale={pop(T, W('L11', 'test') + i * .07)}>
        <ServerRack size={.2} glow={T >= p + i * .08 ? 1 : 0} blink={t + i} /></group>)}
      {[0, 0, 1, 2, 3, 4, 5].map((r, j) => { const a = s + .15 + j * .12, k = eo(seg(T, a, a + .45)), x = (r - 2.5) * .36 + (j === 1 ? .1 : 0);
        return T >= a && <group key={j} position={[x, lerp(1.9, .5 + (j === 1 ? .07 : 0), k), .05 - Math.abs(r - 2.5) * .12]} rotation={[Math.PI / 2 * k, 0, 0]}><BitcoinChip size={.06} /></group>; })}
      <Shadow y={-.02} w={2.4} d={.9} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={560} label="BITCOIN MAINNET" k={seg(T, W('L11', 'mainnet'), W('L11', 'mainnet') + .3)} size={36} />
      <Txt y={1300} f={F.sans(80, 700)} fill={INK} o={eo(seg(T, s - .1, s + .2))}>7 test spends</Txt>
      <Txt y={1380} f={F.sans(48, 600)} fill={INK} o={eo(seg(T, p - .1, p + .2))}>mined by 6 pools</Txt>
    </Svg>
  </>;
};

// 17 dark: opt-in: the bitcoin moves into the vault and the door shuts on "address"
const S17: React.FC<P> = ({ T, t, d }) => {
  const m = W('L13', 'move'), a = W('L13', 'address'), k = eio(seg(T, m, a - .2));
  return <>
    <Studio dark cam={[1.0, 2.4, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .55, 0]}>
      <group position={[.35, .05, 0]} rotation={[0, -.55, 0]} scale={bump(T, a + .2, .06)}><ShieldVault size={.36} glow={T >= a ? 1 : 0} progress={eio(seg(T, a - .2, a + .3))} /></group>
      <group position={[lerp(-.85, .35, k), .41 + .25 * Math.sin(Math.PI * k), lerp(.4, 0, k)]}><BitcoinChip size={.2} progress={.1 + t * .3} /></group>
      <Shadow y={-.02} w={2.2} d={1.4} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={560} label="OPT-IN" k={seg(T, W('L13', 'opt-in'), W('L13', 'opt-in') + .3)} size={36} />
      <Say T={T} words={['move', 'coins']} at={ws('L13', ['move', 'coins'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['to', 'a', 'new', 'PQSB', 'address']} at={ws('L13', ['to', 'a', 'new', 'pqsb', 'address'])} y={1385} size={56} fill={PAPER} />
    </Svg>
  </>;
};

// 18 light: fresh secrets: a new sheet on the pad each spend
const S18: React.FC<P> = ({ T, t, d }) => {
  const f = W('L14', 'fresh');
  return <>
    <Studio cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .7 + bob(t, .03), 0]} rotation={[0, -.3 + t * .1, 0]}><TearPad size={.4} glow={T >= f ? 1 : 0} progress={(t * 1.4) % 1} flutter={t} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['fresh', 'secrets']} at={ws('L14', ['fresh', 'secrets'])} y={1300} size={72} fill={INK} />
      <Txt y={1375} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, f, f + .3))}>for each spend</Txt>
    </Svg>
  </>;
};

// 19 dark: not audited: the magnifier over the code, ring unlit
const S19: React.FC<P> = ({ T, t, d }) => {
  const a = W('L14', 'audited');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .62, -.3]} rotation={[0, .15, 0]}><TearPad size={.36} /></group>
      <group position={[Math.sin(t * 1.6) * .35, .8 + Math.cos(t * 3.2) * .08, .35]} rotation={[0, -.2, .1 + Math.sin(t * 1.6) * .1]} scale={pop(T, W('L14', 'code') - .2)}><Magnifier size={.34} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['not', 'audited']} at={[W('L14', 'not'), a]} y={1300} size={84} fill={PAPER} />
      <Txt y={1375} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, a + .2, a + .5))}>“Nothing here has been audited”: the code repository</Txt>
    </Svg>
  </>;
};

// 20 light: type-only: no post-quantum address type yet
const S20: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['No', 'post-quantum']} at={ws('L16', ['no', 'post-quantum'])} y={900} size={80} fill={INK} />
  <Say T={T} words={['address', 'type']} at={ws('L16', ['address', 'type'])} y={1000} size={80} fill={INK} />
  <Say T={T} words={['active', 'yet']} at={ws('L16', ['active', 'yet'])} y={1100} size={80} fill={INK} />
</Svg>;

// 21 dark: nine developers, proposals by the end of January 2027
const S21: React.FC<P> = ({ T, t, d }) => {
  const j = W('L17', 'january');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .72 + bob(t, .03), 0]} rotation={[0, .25 - t * .1, 0]} scale={pop(T, W('L17', 'nine') - .2) * bump(T, j, .08)}><TearPad size={.4} glow={T >= j ? 1 : 0} flutter={t} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['9', 'developers']} at={[W('L17', 'nine'), W('L17', 'developers')]} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['draft', 'proposals']} at={ws('L17', ['draft', 'proposals'])} y={1385} size={64} fill={PAPER} />
      <Pill y={1480} label="BY END OF JANUARY 2027" k={seg(T, j, j + .3)} size={34} />
    </Svg>
  </>;
};

// 22 light: what to watch: the magnifier lit over the pad
const S22: React.FC<P> = ({ T, t, d }) => {
  const a = W('L18', 'audit');
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .6, 0]}>
      <group position={[-.25, .65, -.2]} rotation={[0, .2, 0]}><TearPad size={.34} /></group>
      <group position={[.3 + Math.sin(t * 1.4) * .2, .85 + bob(t, .05, 2.8), .3]} rotation={[0, -.2, .15]} scale={pop(T, W('L18', 'watch') - .2) * bump(T, a, .1)}><Magnifier size={.32} glow={T >= a ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Watch:', 'an', 'independent', 'audit']} at={ws('L18', ['watch', 'an', 'independent', 'audit'])} y={1300} size={56} fill={INK} />
      <Say T={T} words={['and', 'those', 'proposals']} at={ws('L18', ['and', 'those', 'proposals'])} y={1385} size={56} fill={INK} />
    </Svg>
  </>;
};

// 23 dark: disclaimer
const S23: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L19', ['figures', 'are', 'estimates'])} y={930} size={60} fill={PAPER} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={PAPER} />
</Svg>;

// 24 light: call to action: the bitcoin in the vault, edges lit
const S24: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow');
  return <>
    <Studio cam={[.8, 2.4, lerp(9.4, 9.0, eio(seg(t, 0, 4)))]} target={[0, .7, 0]}>
      <group position={[0, .95, 0]} rotation={[0, -.5 + t * .2, 0]} scale={bump(T, f, .06)}><ShieldVault size={.32} glow={T >= f ? 1 : 0}><group position={[0, 1.0 + bob(t, .1, 2.4), 0]} rotation={[0, .5, 0]}><BitcoinChip size={.42} progress={t * .3} /></group></ShieldVault></group>
    </Studio>
    <Svg>
      <Txt y={1200} f={F.sans(72, 700)} fill={INK} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1320} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'without'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02', 'PQSB'), dark: false, C: S04 },
  { id: 'S05', at: cut('L02b') - .1, dark: true, C: S05 },   // 0.1 s early keeps S05 over 1.26 s long
  { id: 'S06', at: cut('L03'), dark: false, C: S06 },
  { id: 'S07', at: cut('L03b'), dark: true, C: S07 },
  { id: 'S08', at: cut('L04'), dark: false, C: S08 },
  { id: 'S09', at: cut('L05'), dark: true, C: S09 },
  { id: 'S10', at: cut('L05', 'private'), dark: false, C: S10 },
  { id: 'S11', at: cut('L06'), dark: true, C: S11 },
  { id: 'S12', at: cut('L07'), dark: false, C: S12 },
  { id: 'S13', at: cut('L08'), dark: true, C: S13 },
  { id: 'S14', at: cut('L09'), dark: false, C: S14 },
  { id: 'S15', at: cut('L10'), dark: true, C: S15 },
  { id: 'S16', at: cut('L11'), dark: false, C: S16 },
  { id: 'S17', at: cut('L13'), dark: true, C: S17 },
  { id: 'S18', at: cut('L14'), dark: false, C: S18 },
  { id: 'S19', at: cut('L14', 'and'), dark: true, C: S19 },
  { id: 'S20', at: cut('L16'), dark: false, C: S20 },
  { id: 'S21', at: cut('L17'), dark: true, C: S21 },
  { id: 'S22', at: cut('L18'), dark: false, C: S22 },
  { id: 'S23', at: cut('L19'), dark: true, C: S23 },
  { id: 'S24', at: cut('L20'), dark: false, C: S24, mark: false },
];
