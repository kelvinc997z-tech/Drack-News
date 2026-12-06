// Episode 4 shots: Hyperliquid plans post-quantum signatures. One visual idea per shot, cut on a spoken word, light and dark
// studios alternating. Each shot gets T (film seconds), t (seconds since its own cut) and d (shot length). Beats use W(line,
// word). The metaphor is a seal stamp: the stamp is the signature scheme, a new head with a green edge is the new scheme.
import React from 'react';
import { Stage as Studio, Shadow, push, SealStamp, SealDisc, QuarterDial, Smartphone, Megaphone, NodeTower, Staircase, PlugSocket, Wallet, FishHook, Gauge, Telescope } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// 01 dark: cold open, the date and the name
const S01: React.FC<P> = ({ T }) => <Svg>
  <Pill y={760} label="FRI DEC 4" k={seg(T, W('L01', 'december'), W('L01', 'december') + .3)} size={36} />
  <Say T={T} words={['Hyperliquid']} at={[W('L01', 'hyperliquid')]} y={1010} size={130} fill={PAPER} />
</Svg>;

// 02 light: the stamp presses a seal; the mark lights green on "top priority"
const S02: React.FC<P> = ({ T, t, d }) => {
  const tp = W('L01', 'top'), press = Math.sin(Math.PI * seg(T, tp - .45, tp + .25));
  return <>
    <Studio cam={push(t, d, 9.2, 8.6, 2.4)} target={[0, .35, 0]}>
      <group position={[0, .48, 0]}><SealStamp size={.36} progress={press} glow={T >= tp ? 1 : 0} /></group>
      <group position={[0, .02, 0]}><SealDisc size={.42} progress={T >= tp - .1 ? 1 : 0} glow={T >= tp ? 1 : 0} /></group>
      <Shadow y={-.1} w={1.4} d={1.4} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['Post-quantum', 'signatures']} at={ws('L01', ['post-quantum', 'signatures'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['top', 'priority']} at={ws('L01', ['top', 'priority'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 03 dark: the first quarter of 2027 lifts out of the year dial
const S03: React.FC<P> = ({ T, t, d }) => {
  const f = W('L02', 'first'), y = W('L02', '2027');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .5, 0]}>
      <group position={[0, .62, 0]} rotation={[.1, .25 - t * .08, 0]}><QuarterDial size={.46} lit={0} glow={T >= f ? 1 : 0} progress={eio(seg(T, f, f + .5))} /></group>
    </Studio>
    <Svg>
      <Txt y={1300} f={F.sans(100, 700)} fill={PAPER} o={eo(seg(T, y - .1, y + .2))}>Q1 2027</Txt>
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L02', 'proposal'), W('L02', 'proposal') + .3))}>a technical proposal, not a launch</Txt>
    </Svg>
  </>;
};

// 04 light: type-only beat
const S04: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={INK} />
</Svg>;

// 05 dark: the official post: a phone, the post card slides up, outlined green on "official"
const S05: React.FC<P> = ({ T, t, d }) => {
  const po = W('L03', 'posted'), of = W('L03', 'official');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, .62, 0]} rotation={[0, .3 - t * .08, 0]}><Smartphone size={.46} progress={eo(seg(T, po, po + .5))} glow={T >= of ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['@HyperliquidX']} at={[of]} y={1320} size={60} fill={PAPER} />
      <Txt y={1385} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, of + .2, of + .5))}>official X account, post summarised</Txt>
    </Svg>
  </>;
};

// 06 light: two days earlier, US agencies: a megaphone sends rings out on "asked"
const S06: React.FC<P> = ({ T, t, d }) => {
  const tw = W('L04', 'two'), ag = W('L04', 'agencies'), as = W('L04', 'asked');
  return <>
    <Studio cam={push(t, d)} target={[.2, .5, 0]}>
      <group position={[-.35, .62, 0]} rotation={[0, .45, .08]}><Megaphone size={.4} progress={seg(T, as, as + 1.6)} /></group>
      <Shadow y={-.12} x={-.4} w={1.4} d={.8} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={560} label="WED DEC 2" k={seg(T, tw, tw + .3)} size={36} />
      <Say T={T} words={['US', 'security', 'agencies']} at={ws('L04', ['us', 'security', 'agencies'])} y={1300} size={64} fill={INK} />
      <Txt y={1370} f={F.sans(28, 500)} fill={SUB_LIGHT} o={eo(seg(T, ag, ag + .3))}>NSA, CISA, White House</Txt>
    </Svg>
  </>;
};

// 07 dark: type-only beat for the ask
const S07: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Quantum-resistant']} at={[W('L04', 'quantum-resistant')]} y={930} size={76} fill={PAPER} />
  <Say T={T} words={['cryptography']} at={[W('L04', 'cryptography')]} y={1030} size={76} fill={PAPER} />
</Svg>;

// 08 light: today's stamp, plain chrome: the scheme Hyperliquid signs with now
const S08: React.FC<P> = ({ T, t, d }) => {
  const e = W('L05', 'ecdsa');
  return <>
    <Studio cam={push(t, d)} target={[0, .5, 0]}>
      <group position={[0, .2, 0]} rotation={[0, t * .2, 0]}><SealStamp size={.42} /></group>
      <Shadow y={-.12} w={1.4} d={1.4} opacity={.45} />
    </Studio>
    <Svg>
      <Txt y={560} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L05', 'today'), W('L05', 'today') + .3))}>Hyperliquid signs with</Txt>
      <Txt y={1330} f={F.sans(110, 700)} fill={INK} o={eo(seg(T, e - .1, e + .2))}>ECDSA</Txt>
    </Svg>
  </>;
};

// 09 dark: the curve: the stamp tips up to show its engraved face
const S09: React.FC<P> = ({ T, t, d }) => {
  const s = W('L05', 'secp256k1');
  return <>
    <Studio dark cam={push(t, d, 9, 8.4)} target={[0, .55, 0]}>
      <group position={[0, .45, 0]} rotation={[lerp(.3, 1.15, eio(seg(t, 0, 1.2))), 0, t * .05]}><SealStamp size={.42} /></group>
    </Studio>
    <Svg>
      <Txt y={1320} f={F.sans(96, 700)} fill={PAPER} o={eo(seg(T, s - .1, s + .2))}>secp256k1</Txt>
      <Txt y={1390} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L05', 'curve'), W('L05', 'curve') + .3))}>the elliptic curve behind the keys</Txt>
    </Svg>
  </>;
};

// 10 light: the same stamp twice, one for each network
const S10: React.FC<P> = ({ T, t, d }) => {
  const sm = W('L06', 'same'), e = W('L06', 'ethereum');
  return <>
    <Studio cam={push(t, d, 9.6, 9.1)} target={[0, .5, 0]}>
      <group position={[-.62, .2, 0]} rotation={[0, t * .2, 0]}><SealStamp size={.32} /></group>
      <group position={[.62, .2, 0]} rotation={[0, t * .2 + .4, 0]} scale={eo(seg(T, e - .1, e + .3)) + .001}><SealStamp size={.32} /></group>
      <Shadow y={-.12} w={2.8} d={1.2} opacity={.4} />
    </Studio>
    <Svg>
      <Txt x={300} y={1250} f={F.sans(36, 600)} fill={INK}>Hyperliquid</Txt>
      <Txt x={780} y={1250} f={F.sans(36, 600)} fill={INK} o={eo(seg(T, e, e + .3))}>Ethereum</Txt>
      <Pill y={1380} label="SAME SCHEME" k={seg(T, sm, sm + .3)} size={36} />
    </Svg>
  </>;
};

// 11 dark: one scheme signs for users and for validators: the stamp presses a seal, then the node's seal
const S11: React.FC<P> = ({ T, t, d }) => {
  const u = W('L07', 'user'), v = W('L07', 'validator');
  const x = lerp(-.6, .3, eio(seg(T, u + .4, v - .1)));
  const press = Math.max(Math.sin(Math.PI * seg(T, u - .2, u + .4)), Math.sin(Math.PI * seg(T, v - .2, v + .4)));
  return <>
    <Studio dark cam={push(t, d, 10.2, 9.7, 2.2)} target={[0, .4, 0]}>
      <group position={[x, .55, 0]}><SealStamp size={.26} progress={press} /></group>
      <group position={[-.6, .02, 0]}><SealDisc size={.28} progress={T >= u ? 1 : 0} /></group>
      <group position={[.3, .02, 0]}><SealDisc size={.28} progress={T >= v ? 1 : 0} /></group>
      <group position={[.85, .25, -.35]} rotation={[0, -.4, 0]}><NodeTower size={.24} /></group>
      <Shadow y={-.08} w={3} d={1.2} opacity={.5} />
    </Studio>
    <Svg>
      <Txt x={340} y={1250} f={F.sans(34, 600)} fill={PAPER} o={eo(seg(T, u, u + .3))}>users</Txt>
      <Txt x={640} y={1250} f={F.sans(34, 600)} fill={PAPER} o={eo(seg(T, v, v + .3))}>validators</Txt>
      <Say T={T} words={['One', 'scheme']} at={ws('L07', ['one', 'scheme'])} y={1370} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 12 light: HyperBFT: a ring of validator nodes, each with its own seal in front; nothing merges them
const S12: React.FC<P> = ({ T, t, d }) => {
  const h = W('L08', 'hyperbft'), m = W('L08', 'merge');
  return <>
    <Studio cam={[Math.sin(t * .2) * 1.2, 3.6, lerp(9.0, 8.4, eio(seg(t, 0, d)))]} target={[0, .2, 0]}>
      <group rotation={[0, t * .15, 0]}>
        {Array.from({ length: 5 }, (_, i) => { const a = i * Math.PI * 2 / 5, k = eo(seg(T, h + i * .1, h + i * .1 + .4));
          return <group key={i} position={[Math.sin(a) * .78, 0, Math.cos(a) * .78]} rotation={[0, -t * .15, 0]}>
            <group position={[0, .22, 0]} scale={k + .001}><NodeTower size={.2} glow={T >= m ? 1 : 0} /></group>
            <group position={[0, -.06, .3]} scale={k + .001}><SealDisc size={.11} /></group>
          </group>; })}
      </group>
      <Shadow y={-.1} w={2.4} d={2.4} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['HyperBFT']} at={[h]} y={1300} size={84} fill={INK} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, m, m + .3))}>signatures are not merged</Txt>
    </Svg>
  </>;
};

// 13 dark: type-only beat
const S13: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Less', 'to', 'replace']} at={ws('L08', ['less', 'to', 'replace'])} y={990} size={80} fill={PAPER} />
</Svg>;

// 14 light: the new head (green edge) lands on the testnet step, then hops to mainnet
const S14: React.FC<P> = ({ T, t, d }) => {
  const tn = W('L09', 'testnet'), mn = W('L09', 'mainnet');
  const drop = eo(seg(T, tn - .3, tn + .2)), hop = eio(seg(T, mn - .45, mn + .05));
  const x = lerp(-.44, .44, hop), y = lerp(.23, .41, hop) + .3 * Math.sin(Math.PI * hop) + (1 - drop) * .5;
  return <>
    <Studio cam={[.6, 2.6, lerp(9.2, 8.7, eio(seg(t, 0, d)))]} target={[0, .35, 0]}>
      <group position={[0, -.05, 0]}><Staircase size={.37} glow={1} lit={T >= mn ? 1 : 0} /></group>
      <group position={[x, y, .05]} scale={drop + .001}><SealStamp size={.2} glow={1} /></group>
      <Shadow y={-.08} w={2.6} d={1.2} opacity={.4} />
    </Studio>
    <Svg>
      <Txt x={360} y={1180} f={F.sans(32, 700)} fill={INK} ls={2} o={eo(seg(T, tn, tn + .3))}>TESTNET</Txt>
      <Txt x={720} y={1180} f={F.sans(32, 700)} fill={INK} ls={2} o={eo(seg(T, mn, mn + .3))}>MAINNET</Txt>
      <Say T={T} words={['New', 'signatures']} at={ws('L09', ['new', 'signatures'])} y={1340} size={64} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: type-only: following Ethereum's standards
const S15: React.FC<P> = ({ T }) => <Svg>
  <Txt y={860} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L10', 'hyperliquid'), W('L10', 'hyperliquid') + .3))}>Hyperliquid's plan</Txt>
  <Say T={T} words={['Follow', 'Ethereum']} at={ws('L10', ['follow', 'ethereum'])} y={990} size={84} fill={PAPER} />
</Svg>;

// 16 light: EVM wallets keep working: the plug seats in the socket and the ring lights
const S16: React.FC<P> = ({ T, t, d }) => {
  const w = W('L10', 'wallets'), k = eio(seg(T, w - .5, w + .1));
  return <>
    <Studio cam={push(t, d)} target={[0, .5, 0]}>
      <group position={[.15, .6, 0]} rotation={[0, -.35, 0]}><PlugSocket size={.36} progress={k} glow={k >= 1 ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['EVM', 'wallets']} at={ws('L10', ['evm', 'wallets'])} y={1300} size={72} fill={INK} />
      <Say T={T} words={['keep', 'working']} at={ws('L10', ['keep', 'working'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 17 dark: no action needed now: the wallet rests, untouched
const S17: React.FC<P> = ({ T, t, d }) => {
  const n = W('L11', 'no');
  return <>
    <Studio dark cam={push(t, d, 9, 8.5, 2.8)} target={[0, .2, 0]}>
      <group position={[0, .1, 0]} rotation={[0, .45 + t * .04, 0]}><Wallet size={.5} /></group>
      <Shadow y={-.06} w={2.0} d={1.6} opacity={.55} />
    </Studio>
    <Svg>
      <Txt y={1200} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L11', 'holders'), W('L11', 'holders') + .3))}>holders and traders</Txt>
      <Pill y={1300} label="NO ACTION NEEDED NOW" k={seg(T, n, n + .35)} size={36} />
      <Txt y={1390} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, n + .2, n + .5))}>Hyperliquid, statement summary</Txt>
    </Svg>
  </>;
};

// 18 light: safe against known attacks: the wallet with an upright seal beside it
const S18: React.FC<P> = ({ T, t, d }) => {
  const s = W('L12', 'safe');
  return <>
    <Studio cam={push(t, d, 9, 8.5, 2.6)} target={[0, .3, 0]}>
      <group position={[-.35, .1, 0]} rotation={[0, .5, 0]}><Wallet size={.42} /></group>
      <group position={[.55, .4, 0]} rotation={[Math.PI / 2, 0, -.3]} scale={eo(seg(T, s - .1, s + .4)) + .001}><SealDisc size={.36} glow={0} /></group>
      <Shadow y={-.06} w={2.6} d={1.4} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['Safe', 'against']} at={ws('L12', ['safe', 'against'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['known', 'attacks']} at={ws('L12', ['known', 'attacks'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 19 dark: steps will come through official channels: the phone returns, outlined green
const S19: React.FC<P> = ({ T, t, d }) => {
  const o = W('L13', 'official');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, .62, 0]} rotation={[0, -.3 + t * .08, 0]}><Smartphone size={.46} glow={T >= o ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Official', 'channels']} at={ws('L13', ['official', 'channels'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['and', 'docs']} at={ws('L13', ['and', 'docs'])} y={1385} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 20 light: the scam warning: a hook drops toward the wallet, then is pulled away on "seed phrase"
const S20: React.FC<P> = ({ T, t, d }) => {
  const m = W('L14', 'messages'), sd = W('L14', 'seed');
  const k = eo(seg(T, m, m + 1.0)) * (1 - eio(seg(T, sd + .3, sd + 1.0)));
  return <>
    <Studio cam={push(t, d, 9, 8.6, 2.4)} target={[0, .45, 0]}>
      <group position={[0, .2, 0]} rotation={[0, .45, 0]}><Wallet size={.42} /></group>
      <group position={[.1, 1.2, 0]}><FishHook size={.4} progress={k} /></group>
      <Shadow y={-.04} w={1.8} d={1.4} opacity={.45} />
    </Studio>
    <Svg>
      <Txt y={1230} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L14', 'warns'), W('L14', 'warns') + .3))}>Hyperliquid warns about requests to</Txt>
      <Say T={T} words={['move', 'funds']} at={ws('L14', ['move', 'funds'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['share', 'a', 'seed', 'phrase']} at={ws('L14', ['share', 'a', 'seed', 'phrase'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 21 dark: HYPE: the gauge needle ticks up a little and settles back; no figure shown
const S21: React.FC<P> = ({ T, t, d }) => {
  const h = W('L15', 'hype'), b = W('L15', 'brief');
  const p = .45 + .08 * Math.sin(Math.PI * seg(T, b, b + 1.6));
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, .62, 0]} rotation={[0, .25 - t * .06, 0]}><Gauge size={.46} progress={p} glow={T >= h ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Txt y={1310} f={F.sans(100, 700)} fill={PAPER} o={eo(seg(T, h - .1, h + .2))}>HYPE</Txt>
      <Txt y={1380} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L15', 'reported'), W('L15', 'reported') + .3))}>a brief move, reported; sources differ</Txt>
    </Svg>
  </>;
};

// 22 light: the new scheme is not named yet: the stamp handle turns with no head fitted
const S22: React.FC<P> = ({ T, t, d }) => {
  const s = W('L16', 'signature');
  return <>
    <Studio cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .1, 0]} rotation={[0, t * .3, 0]}><SealStamp size={.42} head={false} /></group>
      <Shadow y={-.0} w={1.0} d={1.0} opacity={.35} />
    </Studio>
    <Svg>
      <Say T={T} words={['Not', 'named', 'yet']} at={ws('L16', ['not', 'named', 'yet'])} y={1300} size={72} fill={INK} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, s, s + .3))}>the new signature scheme</Txt>
    </Svg>
  </>;
};

// 23 dark: no dates: the staircase again, both steps unlabelled
const S23: React.FC<P> = ({ T, t, d }) => {
  const tn = W('L17', 'testnet'), mn = W('L17', 'mainnet');
  return <>
    <Studio dark cam={[.6, 2.6, lerp(9.2, 8.7, eio(seg(t, 0, d)))]} target={[0, .35, 0]}>
      <group position={[0, -.05, 0]}><Staircase size={.36} /></group>
      <Shadow y={-.08} w={2.6} d={1.2} opacity={.5} />
    </Studio>
    <Svg>
      <Txt y={1280} f={F.sans(48, 600)} fill={PAPER} o={eo(seg(T, tn - .1, tn + .2))}>Testnet: no date</Txt>
      <Txt y={1360} f={F.sans(48, 600)} fill={PAPER} o={eo(seg(T, mn - .1, mn + .2))}>Mainnet: no date</Txt>
    </Svg>
  </>;
};

// 24 light: what to watch, one: the telescope turns toward the year dial, Q1 lit
const S24: React.FC<P> = ({ T, t, d }) => {
  const e = W('L18', 'early');
  return <>
    <Studio cam={push(t, d, 9.6, 9.1)} target={[0, .5, 0]}>
      <group position={[-.7, .45, 0]}><Telescope size={.36} aim={lerp(1.2, .1, eio(seg(t, 0, 1.4)))} /></group>
      <group position={[.75, .75, -.2]} rotation={[.1, -.4, 0]}><QuarterDial size={.3} lit={0} glow={T >= e ? 1 : 0} progress={eio(seg(T, e, e + .5))} /></group>
      <Shadow y={-.12} x={-.7} w={1.2} d={1.2} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Watch:', 'the', 'proposal']} at={ws('L18', ['watch', 'the', 'proposal'])} y={1300} size={64} fill={INK} />
      <Pill y={1390} label="Q1 2027" k={seg(T, e, e + .3)} size={36} />
    </Svg>
  </>;
};

// 25 dark: and Ethereum's pick: the plug waits, unplugged
const S25: React.FC<P> = ({ T, t, d }) => {
  const f = W('L19', 'follow');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .5, 0]}>
      <group position={[.3, .6, 0]} rotation={[0, -.35 + t * .05, 0]}><PlugSocket size={.34} progress={0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={["Ethereum's", 'standard']} at={ws('L19', ['ethereum', 'standard'])} y={1300} size={64} fill={PAPER} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, f - .1, f + .2))}>Hyperliquid plans to follow it</Txt>
    </Svg>
  </>;
};

// 26 light: disclaimer
const S26: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L20', ['figures', 'are', 'estimates'])} y={930} size={60} fill={INK} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L20', ['not', 'financial', 'advice'])} y={1020} size={60} fill={INK} />
</Svg>;

// 27 dark: call to action: the stamp presses a seal, its mark lit
const S27: React.FC<P> = ({ T, t }) => {
  const f = W('L21', 'follow'), press = Math.sin(Math.PI * seg(T, f - .2, f + .5));
  return <>
    <Studio dark cam={[0, 2.0, lerp(9.2, 8.8, eio(seg(t, 0, 4)))]} target={[0, .6, 0]}>
      <group position={[0, .95, 0]}><SealStamp size={.3} progress={press} glow={1} /></group>
      <group position={[0, .58, 0]}><SealDisc size={.34} progress={T >= f + .1 ? 1 : 0} glow={1} /></group>
    </Studio>
    <Svg>
      <Txt y={1150} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1290} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'post-quantum'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02b') - .1, dark: false, C: S04 },   // 0.1 s early keeps S04 over 1.26 s long
  { id: 'S05', at: cut('L03'), dark: true, C: S05 },
  { id: 'S06', at: cut('L04'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04', 'quantum-resistant'), dark: true, C: S07 },
  { id: 'S08', at: cut('L05'), dark: false, C: S08 },
  { id: 'S09', at: cut('L05', 'secp256k1'), dark: true, C: S09 },
  { id: 'S10', at: cut('L06'), dark: false, C: S10 },
  { id: 'S11', at: cut('L07'), dark: true, C: S11 },
  { id: 'S12', at: cut('L08'), dark: false, C: S12 },
  { id: 'S13', at: cut('L08', 'so'), dark: true, C: S13 },
  { id: 'S14', at: cut('L09'), dark: false, C: S14 },
  { id: 'S15', at: cut('L10'), dark: true, C: S15 },
  { id: 'S16', at: cut('L10', 'EVM'), dark: false, C: S16 },
  { id: 'S17', at: cut('L11'), dark: true, C: S17 },
  { id: 'S18', at: cut('L12'), dark: false, C: S18 },
  { id: 'S19', at: cut('L13'), dark: true, C: S19 },
  { id: 'S20', at: cut('L14'), dark: false, C: S20 },
  { id: 'S21', at: cut('L15'), dark: true, C: S21 },
  { id: 'S22', at: cut('L16'), dark: false, C: S22 },
  { id: 'S23', at: cut('L17'), dark: true, C: S23 },
  { id: 'S24', at: cut('L18'), dark: false, C: S24 },
  { id: 'S25', at: cut('L19'), dark: true, C: S25 },
  { id: 'S26', at: cut('L20'), dark: false, C: S26 },
  { id: 'S27', at: cut('L21'), dark: true, C: S27, mark: false },
];
