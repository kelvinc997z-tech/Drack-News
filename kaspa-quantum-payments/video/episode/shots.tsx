// Episode 7 shots: Kaspa's KOC vault, a quantum-safe way to pay in KAS, and what its size costs a payments chain. One visual
// idea per shot, cut on a spoken word, light and dark studios alternating. Each shot gets T (film seconds), t (seconds since
// its own cut) and d (shot length). Beats use W(line, word). The metaphor: a round safe is the vault; a ring of keys, one
// used per payment; a crate of tiles is a block.
import React from 'react';
import { Stage as Studio, Shadow, push, KasCoin, QubitOrb, AddressTag, HashChain, KeyRing, RoundSafe, ByteStack, BlockCrate, GuideRail, PayTerminal, WalletPhone, ApprovalStamp } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// motion helpers: pop = scale-in with a small overshoot starting at time a; bob = idle float; bump = a quick swell on a word
const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));

// 01 dark: a KAS coin bounces in
const S01: React.FC<P> = ({ T, t, d }) => <>
  <Studio dark cam={push(t, d, 9.4, 8.9)} target={[0, .7, 0]}>
    <group position={[0, .75 + Math.abs(Math.sin(t * 3)) * .15, 0]} scale={pop(T, W('L01', 'kaspa') - .2) * bump(T, W('L01', 'developer'), .08)}><KasCoin size={.36} glow={T >= W('L01', 'developer') ? 1 : 0} progress={t * .35} /></group>
  </Studio>
  <Svg>
    <Say T={T} words={['A', 'Kaspa', 'core']} at={ws('L01', ['a', 'kaspa', 'core'])} y={1300} size={72} fill={PAPER} />
    <Say T={T} words={['developer']} at={[W('L01', 'developer')]} y={1385} size={72} fill={PAPER} />
  </Svg>
</>;

// 02 light: the coin drops into a safe, the door shuts on "protect"; the qubit lights behind on "quantum"
const S02: React.FC<P> = ({ T, t, d }) => {
  const v = W('L01', 'vault'), p = W('L01', 'protect'), q = W('L01', 'quantum');
  return <>
    <Studio cam={[1.0, 2.4, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group position={[-.15, .05, 0]} rotation={[0, -.35 + t * .06, 0]} scale={pop(T, v - .25)}><RoundSafe size={.4} glow={T >= p ? 1 : 0} progress={1 - eio(seg(T, p - .1, p + .4))} spin={t * 1.5}>
        <group position={[0, lerp(1.6, 0, eio(seg(T, v + .1, p - .1))), .2]}><KasCoin size={.42} progress={t * .3} /></group></RoundSafe></group>
      <group position={[.6, lerp(2.4, 1.45, eo(seg(T, q - .3, q + .4))) + bob(t, .05), -.6]} scale={pop(T, q - .3)}><QubitOrb size={.22} glow={T >= q ? 1 : 0} progress={t * .5} /></group>
      <Shadow y={-.02} w={1.6} d={1.4} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['a', 'vault', 'to', 'protect', 'KAS']} at={ws('L01', ['a', 'vault', 'to', 'protect', 'kas'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['from', 'future', 'quantum', 'computers']} at={ws('L01', ['from', 'future', 'quantum', 'computers'])} y={1385} size={56} fill={INK} />
    </Svg>
  </>;
};

// 03 dark: who: Michael Sutton (no freely licensed photo, so a name card), this week
const S03: React.FC<P> = ({ T }) => {
  const m = W('L02', 'michael'), k = eo(seg(T, m - .3, m + .1));
  return <Svg>
    <Pill y={520} label="THIS WEEK" k={seg(T, W('L02', 'week') - .2, W('L02', 'week') + .1)} size={36} />
    <g opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
      <rect x={375} y={600} width={330} height={400} rx={28} fill="#242629" stroke="#3a3d41" strokeWidth={3} />
      <circle cx={540} cy={770} r={92} fill="#33363a" />
      <text x={540} y={798} textAnchor="middle" fill={SUB_DARK} style={F.sans(76, 700)}>MS</text>
      <text x={540} y={950} textAnchor="middle" fill={SUB_DARK} style={F.sans(24, 500)}>no licensed photo</text>
    </g>
    <Txt y={1080} f={F.sans(52, 700)} fill={PAPER} o={k}>Michael Sutton</Txt>
    <Txt y={1132} f={F.sans(28, 500)} fill={SUB_DARK} o={k}>Kaspa core developer</Txt>
    <Say T={T} words={['published']} at={[W('L02', 'published')]} y={1300} size={60} fill={PAPER} />
  </Svg>;
};

// 04 light: the name: KOC, with the ring of one-time keys turning above
const S04: React.FC<P> = ({ T, t }) => {
  const c = W('L02', 'koc');
  return <>
    <Studio cam={[0, 1.4, 9.0]} target={[0, .9, 0]}>
      <group position={[0, 1.55 + bob(t, .05), 0]} rotation={[0, Math.sin(t * 1.4) * .4, Math.sin(t * 2.1) * .05]} scale={pop(T, W('L02', 'called') - .2)}><KeyRing size={.4} glow={T >= c ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <g transform={`translate(540 1250) scale(${bump(T, c, .12)}) translate(-540 -1250)`}><Txt y={1290} f={F.sans(130, 700)} fill={INK} o={eo(seg(T, c - .1, c + .2))}>KOC</Txt></g>
      <Txt y={1370} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, c + .2, c + .5))}>Kaspa One-Time Signature Chain</Txt>
      <Say T={T} words={['the', 'code,', 'called']} at={[W('L02', 'the'), W('L02', 'code'), W('L02', 'called')]} y={1150} size={52} fill={INK} />
    </Svg>
  </>;
};

// 05 dark: type-only beat
const S05: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={PAPER} />
</Svg>;

// 06 light: the address tag swings in; its window, the public key, lights on "public"
const S06: React.FC<P> = ({ T, t, d }) => {
  const a = W('L03', 'address'), pk = W('L03', 'public');
  return <>
    <Studio cam={push(t, d, 9.2, 8.7)} target={[0, .7, 0]}>
      <group position={[0, .6, 0]} rotation={[0, .25 + Math.sin(t * .9) * .15, 0]} scale={pop(T, W('L03', 'standard') - .2) * bump(T, pk, .08)}><AddressTag size={.46} glow={T >= pk ? 1 : 0} progress={seg(T, a - .3, a + 1.2)} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['a', 'standard', 'Kaspa', 'address']} at={ws('L03', ['a', 'standard', 'kaspa', 'address'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['contains', 'its', 'public', 'key']} at={ws('L03', ['contains', 'its', 'public', 'key'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 07 dark: the quantum computer, beads speeding up on "computer"
const S07: React.FC<P> = ({ T, t, d }) => {
  const c = W('L04', 'computer');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9)} target={[0, .8, 0]}>
      <group position={[0, lerp(2.2, .85, eo(seg(t, 0, .8))) + bob(t, .04), 0]} rotation={[.2, t * .4, 0]} scale={bump(T, c, .1)}><QubitOrb size={.5} glow={T >= W('L04', 'quantum') ? 1 : 0} progress={t * .4 + Math.max(0, T - c) * .9} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['A', 'powerful']} at={ws('L04', ['a', 'powerful'])} y={1330} size={64} fill={PAPER} />
      <Say T={T} words={['quantum', 'computer']} at={ws('L04', ['quantum', 'computer'])} y={1415} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 08 light: the tag shakes on "private", then the coin slides away on "move"
const S08: React.FC<P> = ({ T, t, d }) => {
  const pr = W('L04', 'private'), mv = W('L04', 'move'), k = eio(seg(T, mv, mv + .8));
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .7, 0]}>
      <group position={[-.45 + Math.sin(t * 40) * .02 * Math.sin(Math.PI * seg(T, pr, pr + .5)), .65, 0]} rotation={[0, .3, 0]}><AddressTag size={.4} glow={T >= pr ? 1 : 0} /></group>
      <group position={[lerp(.55, 1.5, k), 1.1 + .3 * Math.sin(Math.PI * k), lerp(0, .4, k)]} scale={pop(T, W('L04', 'work') - .3)}><KasCoin size={.24} progress={t * .3 + k * 1.5} /></group>
    </Studio>
    <Svg>
      <Txt y={1260} f={F.sans(36, 600)} fill={INK} o={eo(seg(T, pr, pr + .3))}>public key → private key</Txt>
      <Say T={T} words={['and', 'move', 'the', 'coins']} at={ws('L04', ['and', 'move', 'the', 'coins'])} y={1360} size={64} fill={INK} />
    </Svg>
  </>;
};

// 09 dark: a hash chain lights link by link from the bottom on "hash chains"
const S09: React.FC<P> = ({ T, t, d }) => {
  const h = W('L05', 'hash');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .8, 0]}>
      {[-.55, 0, .55].map((x, i) => <group key={i} position={[x, 1.25 + bob(t, .03, 1.7, i), -Math.abs(x) * .4]} rotation={[0, t * .6 + i, 0]} scale={pop(T, W('L05', 'koc') + i * .1)}>
        <HashChain size={.42} glow={1} progress={seg(T, h - .2 + i * .15, h + 1.3 + i * .15)} /></group>)}
    </Studio>
    <Svg>
      <Say T={T} words={['one-time', 'hash', 'chains']} at={ws('L05', ['one-time', 'hash', 'chains'])} y={1330} size={68} fill={PAPER} />
      <Txt y={1405} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, W('L05', 'chains'), W('L05', 'chains') + .3))}>64 secret values, each hashed forward 15 times</Txt>
    </Svg>
  </>;
};

// 10 light: each key signs once: the front key drops on "once" and the ring moves on to the next on "next"
const S10: React.FC<P> = ({ T, t, d }) => {
  const o = W('L06', 'once'), n = W('L06', 'next');
  return <>
    <Studio cam={push(t, d, 9.2, 8.8)} target={[0, .8, 0]}>
      <group position={[0, 2.0 + bob(t, .04), 0]} rotation={[0, .2 + Math.sin(t) * .15, 0]} scale={bump(T, n, .08)}><KeyRing size={.5} glow={1} progress={eio(seg(T, o, n + .2))} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['each', 'key', 'signs', 'once']} at={ws('L06', ['each', 'key', 'signs', 'once'])} y={1300} size={68} fill={INK} />
      <Say T={T} words={['then', 'the', 'next', 'key']} at={[W('L06', 'then'), W('L06', 'the', 1), n, W('L06', 'key', 1)]} y={1385} size={60} fill={INK} />
    </Svg>
  </>;
};

// 11 dark: type-only: forging means breaking BLAKE3 (the code's claim)
const S11: React.FC<P> = ({ T }) => {
  const b = W('L07', 'blake3');
  return <Svg>
    <Say T={T} words={['forging', 'a', 'payment']} at={ws('L07', ['forging', 'a', 'payment'])} y={860} size={64} fill={PAPER} />
    <Say T={T} words={['would', 'require', 'breaking']} at={ws('L07', ['would', 'require', 'breaking'])} y={950} size={64} fill={PAPER} />
    <g transform={`translate(540 1060) scale(${bump(T, b, .12)}) translate(-540 -1060)`}><Txt y={1100} f={F.sans(120, 700)} fill={PAPER} o={eo(seg(T, b - .1, b + .2))}>BLAKE3</Txt></g>
    <Txt y={1170} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, W('L07', 'hash'), W('L07', 'hash') + .3))}>the code's own claim, not yet audited</Txt>
  </Svg>;
};

// 12 light: the cost is size: bricks stack up to 2,080 bytes
const S12: React.FC<P> = ({ T, t, d }) => {
  const s = W('L08', 'signature'), n = W('L08', '2,080');
  return <>
    <Studio cam={[0, 2.4, lerp(9.0, 8.6, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group rotation={[0, .4 + t * .1, 0]}><ByteStack size={.4} count={9} glow={T >= n ? 1 : 0} progress={seg(T, W('L08', 'size') - .1, n + .2)} /></group>
      <Shadow y={-.02} w={1.2} d={1.2} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['The', 'cost', 'is', 'size']} at={ws('L08', ['the', 'cost', 'is', 'size'])} y={560} size={56} fill={INK} />
      <g transform={`translate(540 1290) scale(${bump(T, n, .12)}) translate(-540 -1290)`}><Txt y={1320} f={F.sans(100, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>2,080 bytes</Txt></g>
      <Txt y={1390} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, s, s + .3))}>per signature</Txt>
    </Svg>
  </>;
};

// 13 dark: KOC's whole input next to the older Lamport design, about a quarter the height
const S13: React.FC<P> = ({ T, t, d }) => {
  const q = W('L09', 'quarter'), l = W('L09', 'lamport');
  return <>
    <Studio dark cam={[0, 2.6, lerp(9.6, 9.2, eio(seg(t, 0, d)))]} target={[0, .9, 0]}>
      <group position={[-.6, .35, 0]} rotation={[0, .3, 0]} scale={bump(T, q, .1)}><ByteStack size={.36} count={3} glow={1} progress={seg(T, W('L09', 'input') - .1, q)} /></group>
      <group position={[.6, .35, 0]} rotation={[0, -.3, 0]}><ByteStack size={.36} count={12} progress={seg(T, W('L09', 'older') - .3, l + .4)} /></group>
      <Shadow y={.33} w={2.4} d={1.2} opacity={.5} />
    </Studio>
    <Svg>
      <Txt x={400} y={1300} f={F.sans(34, 700)} fill={PAPER} o={eo(seg(T, q - .2, q + .1))}>KOC</Txt>
      <Txt x={400} y={1340} f={F.sans(26, 500)} fill={SUB_DARK} o={eo(seg(T, q - .2, q + .1))}>8,711 B</Txt>
      <Txt x={680} y={1300} f={F.sans(34, 700)} fill={PAPER} o={eo(seg(T, l, l + .3))}>Lamport</Txt>
      <Txt x={680} y={1340} f={F.sans(26, 500)} fill={SUB_DARK} o={eo(seg(T, l, l + .3))}>35,842 B</Txt>
      <Say T={T} words={['about', 'a', 'quarter', 'the', 'size']} at={[W('L09', 'about'), W('L09', 'a'), q, W('L09', 'the', 1), W('L09', 'size')]} y={1450} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 14 light: Kaspa is built for fast payments: a block fills with tiles
const S14: React.FC<P> = ({ T, t, d }) => {
  const b = W('L10', 'block');
  return <>
    <Studio cam={[0, 2.8, lerp(9.0, 8.6, eio(seg(t, 0, d)))]} target={[0, .5, 0]}>
      <group rotation={[0, .3 - t * .06, 0]} scale={pop(T, W('L10', 'kaspa') - .2) * bump(T, b, .06)}><BlockCrate size={.48} count={18} glow={T >= b ? 1 : 0} progress={seg(T, W('L10', 'fast'), W('L10', 'fit') + .3)} /></group>
      <Shadow y={-.02} w={1.6} d={1.1} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['built', 'for', 'fast', 'payments']} at={ws('L10', ['built', 'for', 'fast', 'payments'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['how', 'many', 'fit', 'in', 'a', 'block']} at={ws('L10', ['how', 'many', 'fit', 'in', 'a', 'block'])} y={1385} size={56} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: 26 vault payments fill an otherwise empty block; the counter runs up to 26
const S15: React.FC<P> = ({ T, t, d }) => {
  const e = W('L11', 'empty'), n = W('L11', '26'), k = seg(T, e, n);
  return <>
    <Studio dark cam={[0, 2.8, lerp(9.0, 8.6, eio(seg(t, 0, d)))]} target={[0, .5, 0]}>
      <group rotation={[0, -.25 + t * .06, 0]} scale={bump(T, n, .06)}><BlockCrate size={.48} count={26} glow={T >= n ? 1 : 0} progress={k} /></group>
      <Shadow y={-.02} w={1.6} d={1.1} opacity={.5} />
    </Studio>
    <Svg>
      <Txt y={560} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L11', 'otherwise'), W('L11', 'otherwise') + .3))}>in an otherwise empty block</Txt>
      <g transform={`translate(540 1270) scale(${bump(T, n, .15)}) translate(-540 -1270)`}><Txt y={1310} f={F.sans(120, 700)} fill={PAPER} o={eo(seg(T, e, e + .3))}>{Math.round(26 * k)}</Txt></g>
      <Txt y={1380} f={F.sans(44, 600)} fill={PAPER} o={eo(seg(T, W('L11', 'payments'), W('L11', 'payments') + .3))}>vault payments</Txt>
      <Txt y={1435} f={F.sans(26, 500)} fill={SUB_DARK} o={eo(seg(T, W('L11', 'vaults'), W('L11', 'vaults') + .3))}>or 32 inbox sweeps, or 14 vault-to-vault credits</Txt>
    </Svg>
  </>;
};

// 16 light: covenants: a coin that can only follow its rail
const S16: React.FC<P> = ({ T, t, d }) => {
  const c = W('L12', 'covenants'), r = W('L12', 'rules');
  return <>
    <Studio cam={[0, 3.4, lerp(8.8, 8.4, eio(seg(t, 0, d)))]} target={[0, .3, 0]}>
      <group rotation={[0, .15 - t * .04, 0]} scale={pop(T, c - .3)}><GuideRail size={.6} glow={T >= r ? 1 : 0} progress={eio(seg(T, W('L12', 'coin'), W('L12', 'next') + .2))} /></group>
      <Shadow y={-.02} w={2.4} d={1.2} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['covenants']} at={[c]} y={1300} size={80} fill={INK} />
      <Say T={T} words={['rules', 'for', 'how', 'it', 'is', 'spent', 'next']} at={ws('L12', ['rules', 'for', 'how', 'it', 'is', 'spent', 'next'])} y={1385} size={52} fill={INK} />
    </Svg>
  </>;
};

// 17 dark: type-only: Toccata, this year
const S17: React.FC<P> = ({ T }) => {
  const tc = W('L13', 'toccata');
  return <Svg>
    <Say T={T} words={['Kaspa', 'added', 'them', 'this', 'year']} at={ws('L13', ['kaspa', 'added', 'them', 'this', 'year'])} y={880} size={60} fill={PAPER} />
    <Pill y={980} label="HARD FORK" k={seg(T, W('L13', 'hard'), W('L13', 'hard') + .3)} size={36} />
    <g transform={`translate(540 1100) scale(${bump(T, tc, .12)}) translate(-540 -1100)`}><Txt y={1140} f={F.serif(140)} fill={PAPER} o={eo(seg(T, tc - .1, tc + .2))}>Toccata</Txt></g>
  </Svg>;
};

// 18 light: type-only: payments are moving too
const S18: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Payments', 'are']} at={ws('L14', ['payments', 'are'])} y={930} size={84} fill={INK} />
  <Say T={T} words={['moving', 'too']} at={ws('L14', ['moving', 'too'])} y={1040} size={84} fill={INK} />
</Svg>;

// 19 dark: KasperoPay: the terminal screen goes green on "accepts" and a slip feeds out; BETA on "beta"
const S19: React.FC<P> = ({ T, t, d }) => {
  const a = W('L14', 'accepts'), u = W('L14', 'kusdt'), b = W('L14', 'beta');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .9, 0]}>
      <group position={[0, .45 + bob(t, .03), 0]} rotation={[0, .35 - t * .08, 0]} scale={pop(T, W('L14', 'kasperopay') - .1) * bump(T, a, .08)}><PayTerminal size={.42} glow={T >= a ? 1 : 0} progress={seg(T, u, u + 1)} /></group>
      <group position={[.7, 1.3 + bob(t, .06, 2.2), .2]} scale={pop(T, u - .1)}><KasCoin size={.16} glow={1} progress={t * .5} /></group>
      <Shadow y={.43} w={1.2} d={1} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={560} label="BETA" k={seg(T, b, b + .3)} size={36} />
      <Say T={T} words={['KasperoPay', 'accepts', 'kUSDT']} at={ws('L14', ['kasperopay', 'accepts', 'kusdt'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['a', 'bridged', 'dollar', 'token']} at={[W('L14', 'a'), W('L14', 'bridged'), W('L14', 'dollar'), W('L14', 'token')]} y={1385} size={52} fill={PAPER} />
      <Txt y={1450} f={F.sans(26, 500)} fill={SUB_DARK} o={eo(seg(T, W('L14', 'token'), W('L14', 'token') + .3))}>at checkout or by invoice</Txt>
    </Svg>
  </>;
};

// 20 light: four wallets pop in one after another
const S20: React.FC<P> = ({ T, t, d }) => {
  const f = W('L15', 'four');
  return <>
    <Studio cam={push(t, d, 9.4, 9.0)} target={[0, .8, 0]}>
      {[0, 1, 2, 3].map(i => <group key={i} position={[(i - 1.5) * .48, .85 + bob(t, .04, 2, i), -Math.abs(i - 1.5) * .2]} rotation={[0, -(i - 1.5) * .2, 0]} scale={pop(T, f - .2 + i * .14)}>
        <WalletPhone size={.21} glow={T >= W('L15', 'wallets') + i * .1 ? 1 : 0} progress={seg(T, f + i * .14, f + .6 + i * .14)} /></group>)}
    </Studio>
    <Svg>
      <Say T={T} words={['four', 'wallets']} at={ws('L15', ['four', 'wallets'])} y={1300} size={80} fill={INK} />
      <Txt y={1375} f={F.sans(28, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L15', 'wallets'), W('L15', 'wallets') + .3))}>Kasware · Kaspire · Kasla · Trestly</Txt>
    </Svg>
  </>;
};

// 21 dark: experimental and opt-in: the safe door stands ajar
const S21: React.FC<P> = ({ T, t, d }) => {
  const x = W('L16', 'experimental');
  return <>
    <Studio dark cam={[1.0, 2.4, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .6, 0]}>
      <group position={[0, .05, 0]} rotation={[0, -.4 + t * .08, 0]} scale={bump(T, x, .06)}><RoundSafe size={.42} progress={.45 + .08 * Math.sin(t * 2)} spin={t * 2.5}><group position={[0, 0, .1]}><KasCoin size={.4} progress={t * .2} /></group></RoundSafe></group>
      <Shadow y={-.02} w={1.6} d={1.4} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={560} label="EXPERIMENTAL" k={seg(T, x, x + .3)} size={36} />
      <Say T={T} words={['opt-in']} at={[W('L16', 'opt-in')]} y={1300} size={72} fill={PAPER} />
      <Say T={T} words={['only', 'run', 'locally']} at={ws('L16', ['only', 'run', 'locally'])} y={1385} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 22 light: the audit stamp hovers, not yet pressed
const S22: React.FC<P> = ({ T, t, d }) => {
  const a = W('L17', 'audit');
  return <>
    <Studio cam={push(t, d, 9.2, 8.8)} target={[0, .7, 0]}>
      <group position={[0, .45, 0]} rotation={[0, .4 - t * .1, 0]} scale={pop(T, W('L17', 'it') - .2)}><ApprovalStamp size={.5} progress={.35 + .1 * Math.sin(t * 3)} /></group>
      <Shadow y={.43} w={1.4} d={1} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['still', 'needs']} at={ws('L17', ['still', 'needs'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['an', 'independent', 'audit']} at={ws('L17', ['an', 'independent', 'audit'])} y={1385} size={64} fill={INK} />
      <Txt y={1450} f={F.sans(26, 500)} fill={SUB_LIGHT} o={eo(seg(T, a, a + .3))}>of the covenant scripts and the wallet's one-time rule</Txt>
    </Svg>
  </>;
};

// 23 dark: what to watch: the stamp and a phone whose pay button lights on "support"
const S23: React.FC<P> = ({ T, t, d }) => {
  const s = W('L18', 'support');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9)} target={[0, .7, 0]}>
      <group position={[-.5, .45, 0]} rotation={[0, .4, 0]} scale={pop(T, W('L18', 'audit') - .2)}><ApprovalStamp size={.42} glow={T >= W('L18', 'audit') ? 1 : 0} progress={.3 + .1 * Math.sin(t * 3)} /></group>
      <group position={[.35, 1.0 + bob(t, .05), 0]} rotation={[0, -.3, 0]} scale={pop(T, W('L18', 'wallets') - .2) * bump(T, s, .1)}><WalletPhone size={.32} glow={T >= s ? 1 : 0} progress={seg(T, s, s + .6)} /></group>
      <Shadow y={.43} w={2.2} d={1} opacity={.5} />
    </Studio>
    <Svg>
      <Say T={T} words={['Watch:', 'that', 'audit']} at={ws('L18', ['watch', 'that', 'audit'])} y={1300} size={60} fill={PAPER} />
      <Say T={T} words={['and', 'wallets', 'that', 'support', 'the', 'vault']} at={[W('L18', 'and'), W('L18', 'wallets'), W('L18', 'that', 1), s, W('L18', 'the'), W('L18', 'vault')]} y={1385} size={46} fill={PAPER} />
    </Svg>
  </>;
};

// 24 light: disclaimer
const S24: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L19', ['figures', 'are', 'estimates'])} y={930} size={60} fill={INK} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={INK} />
</Svg>;

// 25 dark: call to action: the KAS coin in the safe, rim lit
const S25: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow');
  return <>
    <Studio dark cam={[.8, 2.4, lerp(9.4, 9.0, eio(seg(t, 0, 3)))]} target={[0, .7, 0]}>
      <group position={[0, .9, 0]} rotation={[0, -.45 + t * .15, 0]} scale={bump(T, f, .06)}><RoundSafe size={.32} glow={T >= f ? 1 : 0} progress={.7} spin={t * 2}><group position={[0, 0, .25]}><KasCoin size={.4} glow={T >= f ? 1 : 0} progress={t * .25} /></group></RoundSafe></group>
    </Studio>
    <Svg>
      <Txt y={1200} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1320} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'vault') - .3, dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02', 'code'), dark: false, C: S04 },
  { id: 'S05', at: cut('L02b') - .1, dark: true, C: S05 },
  { id: 'S06', at: cut('L03'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04'), dark: true, C: S07 },
  { id: 'S08', at: cut('L04', 'private') - .2, dark: false, C: S08 },
  { id: 'S09', at: cut('L05'), dark: true, C: S09 },
  { id: 'S10', at: cut('L06'), dark: false, C: S10 },
  { id: 'S11', at: cut('L07'), dark: true, C: S11 },
  { id: 'S12', at: cut('L08'), dark: false, C: S12 },
  { id: 'S13', at: cut('L09'), dark: true, C: S13 },
  { id: 'S14', at: cut('L10'), dark: false, C: S14 },
  { id: 'S15', at: cut('L11'), dark: true, C: S15 },
  { id: 'S16', at: cut('L12'), dark: false, C: S16 },
  { id: 'S17', at: cut('L13'), dark: true, C: S17 },
  { id: 'S18', at: cut('L14'), dark: false, C: S18 },
  { id: 'S19', at: cut('L14', 'KasperoPay') - .1, dark: true, C: S19 },
  { id: 'S20', at: cut('L15'), dark: false, C: S20 },
  { id: 'S21', at: cut('L16'), dark: true, C: S21 },
  { id: 'S22', at: cut('L17'), dark: false, C: S22 },
  { id: 'S23', at: cut('L18'), dark: true, C: S23 },
  { id: 'S24', at: cut('L19'), dark: false, C: S24 },
  { id: 'S25', at: cut('L20'), dark: true, C: S25, mark: false },
];
