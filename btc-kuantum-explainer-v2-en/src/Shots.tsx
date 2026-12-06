// The shot list: one visual idea per shot, cut on a spoken word, light and dark studios alternating (DESIGN.md, Motion).
// Each shot gets T (film seconds) and t (seconds since its own cut). Beats use W(line, word), the voice's word times.
import React from 'react';
import { Studio, Coin, Shadow, Padlock, Key, Chip, Domino, Slab, Block, gloss, GREEN } from './three/kit';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Flip, Ring, Svg, seg, lerp, eo, eio, clamp, W, line } from './ui';

type P = { T: number; t: number; d: number };     // d = shot length in seconds
export type Shot = { id: string; at: number; dark: boolean; C: React.FC<P> };

const M_LINE = gloss('#9EA2A8', .5);
const push = (t: number, d: number, z0 = 9.4, z1 = 8.8, y = 1.2): [number, number, number] => [0, y, lerp(z0, z1, eio(seg(t, 0, d)))];
const ws = (id: string, list: string[]) => list.map(w => W(id, w));

// 01 dark: cold open as a fact card
const S01: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['3', 'days']} at={ws('L01', ['three', 'days'])} y={1010} size={200} fill={PAPER} />
  <Txt y={1120} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L01', 'days'), W('L01', 'days') + .3))}>Bitcoin, December 3 to 5, 2026</Txt>
</Svg>;

// 02 light: the coin drops onto the studio floor; the phrase states the low
const S02: React.FC<P> = ({ T, t, d }) => {
  const k = seg(t, 0, .9), y = 1.6 - 1.25 * k * k + .06 * Math.sin(Math.PI * seg(t, .9, 1.2));   // fall, then one small bounce
  return <>
    <Studio cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, y, 0]}><Coin rot={.6 + t * .35} tilt={.2} scale={.36} /></group>
      <Shadow y={-.12} w={1.5 * (0.5 + .5 * k)} d={.7} opacity={.35 + .4 * k} />
    </Studio>
    <Svg><Say T={T} words={['Lowest', 'since', 'August', '2024']} at={ws('L01', ['lowest', 'since', 'august', '2024'])} y={1360} size={68} fill={INK} /></Svg>
  </>;
};

// 03 dark: the big number on a flip counter
const S03: React.FC<P> = ({ T }) => {
  const f = W('L02', '$41,400');
  return <Svg>
    <Txt y={760} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L02', 'from'), W('L02', 'from') + .3))}>Bitcoin price, estimate</Txt>
    <g opacity={eo(seg(T, W('L02', '$50,700') - .2, W('L02', '$50,700') + .1))}>
      <Flip y={830} from="$50,700" to={T < f ? '$50,700' : '$41,400'} t0={f} T={T} tw={116} th={164} gap={14} />
    </g>
    <Txt y={1110} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, f + .3, f + .6))}>Thursday to Saturday</Txt>
  </Svg>;
};

// 04 light: type-only beat
const S04: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={INK} />
</Svg>;

// 05 dark: the quantum chip assembles, its core lights on "quantum"
const S05: React.FC<P> = ({ T, t, d }) => {
  const q = W('L03', 'quantum');
  return <>
    <Studio dark cam={[Math.sin(t * .2) * 1.2, 3.4, lerp(8.6, 8.0, eio(seg(t, 0, d)))]} target={[0, .1, 0]}>
      <group position={[0, .2, 0]} rotation={[0, .4 + t * .1, 0]}><Chip build={seg(t, 0, 1.4)} pulse={.3 + .7 * seg(T, q - .1, q + .3)} off={T < q - .1} scale={.62} /></group>
    </Studio>
    <Svg><Say T={T} words={['Fear', 'of', 'quantum', 'computers']} at={ws('L03', ['fear', 'of', 'quantum', 'computers'])} y={1400} size={64} fill={PAPER} /></Svg>
  </>;
};

// 06 light: the date, on a flip calendar tile and a pill
const S06: React.FC<P> = ({ T }) => {
  const r = W('L04', 'wednesday'), d2 = W('L04', '2');
  return <Svg>
    <Pill y={640} label="WED" k={seg(T, r, r + .3)} size={36} />
    <g opacity={eo(seg(T, r, r + .25))}>
      <rect x={420} y={760} width={240} height={64} rx={14} fill="#2A2A2A" />
      <Txt y={805} f={F.sans(32, 700)} fill="#F4F4F4" ls={3}>DEC</Txt>
      <Flip y={836} from="1" to={T < d2 ? '1' : '2'} t0={d2} T={T} tw={240} th={300} />
    </g>
  </Svg>;
};

// 07 dark: three documents rise, one per agency
const S07: React.FC<P> = ({ T, t, d }) => {
  const ag = ws('L04', ['nsa', 'cisa', 'white']), names = ['NSA', 'CISA', 'White House'], xs = [-.62, 0, .62], px = [255, 540, 825];
  return <>
    <Studio dark cam={push(t, d, 10, 9.3)} target={[0, .35, 0]}>
      {xs.map((x, i) => { const k = eo(seg(T, ag[i] - .1, ag[i] + .35)); return k > 0 &&
        <group key={i} position={[x, .5 - (1 - k) * .7, 0]} rotation={[-.1, (1 - i) * .25, 0]} scale={.4}><Slab />
          {[.55, .3, .05, -.2, -.45].map(y => <mesh key={y} position={[-.05, y, .05]} material={M_LINE}><boxGeometry args={[y === -.45 ? .55 : .95, .06, .01]} /></mesh>)}
        </group>; })}
      <Shadow y={-.05} w={3} d={.9} opacity={.6} />
    </Studio>
    <Svg>{names.map((n, i) => <Txt key={n} x={px[i]} y={1250} f={F.sans(n.length > 5 ? 32 : 38, 600)} fill={PAPER} o={eo(seg(T, ag[i], ag[i] + .3))}>{n}</Txt>)}</Svg>
  </>;
};

// 08 light: one document turns to face us; it concerns national security systems
const S08: React.FC<P> = ({ T, t, d }) => <>
  <Studio cam={push(t, d)} target={[0, .45, 0]}>
    <group position={[0, .55, 0]} rotation={[-.08, lerp(.9, .15, eio(seg(t, 0, 1.2))), 0]} scale={.62}><Slab />
      {[.55, .3, .05, -.2, -.45].map(y => <mesh key={y} position={[-.05, y, .05]} material={M_LINE}><boxGeometry args={[y === -.45 ? .55 : .95, .06, .01]} /></mesh>)}
    </group>
    <Shadow y={-.12} w={1.6} d={.6} opacity={.5} />
  </Studio>
  <Svg>
    <Say T={T} words={['US', 'national']} at={ws('L04', ['us', 'national'])} y={1300} size={64} fill={INK} />
    <Say T={T} words={['security', 'systems']} at={ws('L04', ['security', 'systems'])} y={1385} size={64} fill={INK} />
  </Svg>
</>;

// 09 dark: type-only beat for the ask itself
const S09: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Quantum-resistant']} at={[W('L04', 'quantum-resistant')]} y={930} size={76} fill={PAPER} />
  <Say T={T} words={['cryptography']} at={[W('L04', 'cryptography')]} y={1030} size={76} fill={PAPER} />
</Svg>;

// 10 light: the metaphor, part one: the padlock everyone can see
const S10: React.FC<P> = ({ T, t, d }) => <>
  <Studio cam={push(t, d)} target={[0, .45, 0]}>
    <group position={[0, .62 + .4 * (1 - eo(seg(t, 0, .6))), 0]} rotation={[0, .5 - t * .12, 0]}><Padlock scale={.44} /></group>
    <Shadow y={-.12} w={1.6} d={.8} opacity={.55} />
  </Studio>
  <Svg>
    <Say T={T} words={['Padlock:']} at={[W('L05', 'padlock')]} y={1300} size={64} fill={INK} />
    <Say T={T} words={['everyone', 'can', 'see', 'it']} at={[...ws('L05', ['everyone', 'can', 'see']), W('L05', 'lock')]} y={1385} size={64} fill={INK} />
  </Svg>
</>;

// 11 dark: part two: the key only its owner holds
const S11: React.FC<P> = ({ T, t, d }) => <>
  <Studio dark cam={push(t, d, 9, 8.4)} target={[0, .45, 0]}>
    <group position={[-.3, .6, 0]} rotation={[0, 0, -.5 + .15 * eo(seg(t, 0, 1.2))]}><Key scale={.42} /></group>
  </Studio>
  <Svg>
    <Say T={T} words={['Key:']} at={[W('L05', 'only')]} y={1300} size={64} fill={PAPER} />
    <Say T={T} words={['owner', 'only']} at={ws('L05', ['owner', 'key'])} y={1385} size={64} fill={PAPER} />
  </Svg>
</>;

// 12 light: a big enough quantum computer, in theory
const S12: React.FC<P> = ({ T, t, d }) => <>
  <Studio cam={[Math.sin(t * .25) * 1.4, 3.2, lerp(8.8, 8.2, eio(seg(t, 0, d)))]} target={[0, .2, 0]}>
    <group position={[0, .3, 0]} rotation={[0, t * .15, 0]}><Chip pulse={.5 + .5 * Math.sin(t * 3)} scale={lerp(.4, .56, eo(seg(T, W('L06', 'big'), W('L06', 'enough') + .3)))} /></group>
    <Shadow y={.05} w={2} d={2} opacity={.45} />
  </Studio>
  <Svg><Say T={T} words={['In', 'theory']} at={ws('L06', ['in', 'theory'])} y={1400} size={68} fill={INK} /></Svg>
</>;

// 13 dark: the key is worked out from the padlock: a key builds itself next to the lock, slice by slice
const S13: React.FC<P> = ({ T, t, d }) => {
  const g = W('L06', 'work'), k = eo(seg(T, g, g + 1.4));
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.6)} target={[0, .45, 0]}>
      <group position={[-.42, .6, 0]} rotation={[0, .35, 0]}><Padlock scale={.36} /></group>
      <group position={[.18, .55, .2]} rotation={[0, 0, -.35]} scale={[k, 1, 1]}><Key scale={.3} accent /></group>
    </Studio>
    <Svg><Say T={T} words={['Key', 'from', 'the', 'lock']} at={[W('L06', 'key'), W('L06', 'from'), W('L06', 'the', 1), W('L06', 'lock')]} y={1400} size={64} fill={PAPER} /></Svg>
  </>;
};

// 14 light: reality check: the chip goes dark
const S14: React.FC<P> = ({ T, t, d }) => <>
  <Studio cam={push(t, d, 9, 8.5, 3.0)} target={[0, .3, 0]}>
    <group position={[0, .35, 0]} rotation={[0, .5 + t * .05, 0]}><Chip off pulse={0} scale={.5} /></group>
    <Shadow y={.1} w={2} d={2} opacity={.4} />
  </Studio>
  <Svg><Say T={T} words={["Doesn't", 'exist', 'yet.']} at={ws('L07', ["doesn't", 'exist', 'yet'])} y={1390} size={84} fill={INK} /></Svg>
</>;

// 15 dark / 16 light: the two statements, one per shot, each named
const Statement: React.FC<P & { who: string; what: string[]; at: number[]; dark: boolean }> = ({ T, who, what, at, dark }) => <Svg>
  <Txt y={820} f={F.sans(44, 700)} fill={dark ? PAPER : INK} o={eo(seg(T, at[0] - .1, at[0] + .2))}>{who}</Txt>
  <Txt y={872} f={F.sans(28, 500)} fill={dark ? SUB_DARK : SUB_LIGHT} o={eo(seg(T, at[0], at[0] + .3))}>statement summary, reported</Txt>
  <Say T={T} words={what} at={at.slice(1)} y={1010} size={72} fill={dark ? PAPER : INK} />
</Svg>;
const S15: React.FC<P> = (p) => <Statement {...p} dark who="Anthropic" what={['No', 'practical', 'impact']} at={[W('L07', 'anthropic'), W('L07', 'no'), W('L07', 'practical'), W('L07', 'impact')]} />;
const S16: React.FC<P> = (p) => <Statement {...p} dark={false} who="NSA" what={['No', 'immediate', 'threat']}
  at={[W('L07', 'NSA'), W('L07', 'no', 1), W('L07', 'immediate'), W('L07', 'threat')]} />;

// 17 dark: selling: a row of dominoes falls; the liquidation estimate
const S17: React.FC<P> = ({ T, t, d }) => {
  const f = W('L08', 'selling'), li = W('L08', 'liquidations'), n = W('L08', '$3.8'), N = 7;
  return <>
    <Studio dark cam={[2.6, 2.6, lerp(9.4, 8.8, eio(seg(t, 0, d)))]} target={[.2, -.1, 0]}>
      <group scale={.22} position={[-.1, .5, 0]}>
        {Array.from({ length: N }, (_, i) => <Domino key={i} x={-3.0 + i * .95} tip={eio(seg(T, f + i * .15, f + i * .15 + .3)) * (i === N - 1 ? 1.08 : .62)} />)}
        <Shadow y={-1.01} w={8} d={2.2} opacity={.8} />
      </group>
    </Studio>
    <Svg>
      <Txt y={1150} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, li - .1, li + .2))}>Liquidations in 24 hours</Txt>
      <Txt y={1290} f={F.sans(110, 700)} fill={PAPER} o={eo(seg(T, n - .1, n + .2))}>~$3.8 billion</Txt>
      <Txt y={1355} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, n, n + .3))}>reported, estimate</Txt>
    </Svg>
  </>;
};

// 18 light: ETF outflow: cubes slide out of frame one after another from the number on; the last one stays
const S18: React.FC<P> = ({ T, t, d }) => {
  const a = W('L08', 'and'), n = W('L08', '$715');
  return <>
    <Studio cam={[0, 2.4, lerp(9.2, 8.7, eio(seg(t, 0, d)))]} target={[0, .4, 0]}>
      {[4, 3, 2, 1, 0].map((i, o) => { const k = o === 4 ? 0 : eio(seg(T, n + .1 + o * .3, n + .1 + o * .3 + .6)); return <group key={i} position={[-.9 + i * .45 + k * 2.4, .55, 0]} rotation={[0, .6, 0]} scale={1 - k}><Block size={.3} /></group>; })}
      <Shadow y={.38} w={2.6} d={.8} opacity={.25} />
    </Studio>
    <Svg>
      <Txt y={1150} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, a - .1, a + .2))}>ETF outflows</Txt>
      <Txt y={1290} f={F.sans(110, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>−$715 million</Txt>
          </Svg>
  </>;
};

// 18b dark: who the outflows came from, and over what time
const S18b: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['US', 'spot', 'Bitcoin', 'ETFs']} at={ws('L08', ['us', 'spot', 'bitcoin', 'etfs'])} y={980} size={72} fill={PAPER} />
  <Txt y={1060} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L08', 'single'), W('L08', 'single') + .3))}>in a single day</Txt>
</Svg>;

// 19 light: type-only turn
const S19: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={["We've", 'seen', 'this', 'before.']} at={ws('L09', ["we've", 'seen', 'this', 'before'])} y={1000} size={68} fill={INK} />
</Svg>;

// 20 light: Bitcoin changed its signature scheme before
const S20: React.FC<P> = ({ T, t, d }) => <>
  <Studio cam={push(t, d)} target={[0, .45, 0]}>
    <group position={[0, .62, 0]}><Coin rot={t * .7} tilt={.15} scale={.36} /></group>
    <Shadow y={-.12} w={1.4} d={.6} opacity={.45} />
  </Studio>
  <Svg>
    <Say T={T} words={['How', 'it', 'signs']} at={ws('L10', ['how', 'it', 'signs'])} y={1300} size={64} fill={INK} />
    <Txt y={1370} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L10', 'taproot'), W('L10', 'taproot') + .3))}>Taproot brought Schnorr signatures</Txt>
  </Svg>
</>;

// 21 light: June 2021, miner signalling reaches 90% on the ring
const S21: React.FC<P> = ({ T, t, d }) => {
  const j = W('L10', 'june'), s = W('L10', 'miner'), n = W('L10', '90'), p = .9 * eio(seg(T, s, n + .2));
  return <>
    <Studio cam={[0, 1.2, 9]} target={[0, .45, 0]}>
      <group position={[0, .92, 0]}><Coin rot={t * .5} tilt={.12} scale={.3} /></group>
    </Studio>
    <Svg>
      <Pill y={480} label="JUN 2021" k={seg(T, j, j + .3)} size={36} />
      <Ring cy={830} r={290} p={p} />
      <Txt y={1260} f={F.sans(92, 700)} fill={INK} o={seg(T, s, s + .2)}>{Math.round(p * 100)}%</Txt>
      <Txt y={1320} f={F.sans(30, 500)} fill={SUB_LIGHT} o={seg(T, s, s + .3)}>miner signalling</Txt>
    </Svg>
  </>;
};

// 22 light: November 2021, Taproot active: the timeline reaches its second date and one block lights
const S22: React.FC<P> = ({ T, t, d }) => {
  const no = W('L10', 'november'), ta = W('L10', 'taproot', 1), ak = W('L10', 'live');
  const draw = eio(seg(t, 0, 1.0));
  return <>
    <Studio cam={push(t, d, 9.2, 8.7)} target={[0, .45, 0]}>
      <group position={[0, .62, 0]} rotation={[0, .6 + t * .1, 0]}><Block size={.5} lit={T >= ak ? 1 : 0} /></group>
      <Shadow y={.3} w={1.3} d={1.3} opacity={.45} />
    </Studio>
    <Svg>
      <Pill y={480} label="NOV 14 2021" k={seg(T, no, no + .3)} size={36} />
      <line x1={170} x2={170 + 740 * draw} y1={1210} y2={1210} stroke="rgba(0,0,0,.28)" strokeWidth={3} />
      {Array.from({ length: 11 }, (_, i) => 170 + i * 74).filter(x => x <= 170 + 740 * draw).map(x => <line key={x} x1={x} x2={x} y1={1200} y2={1220} stroke="rgba(0,0,0,.28)" strokeWidth={2} />)}
      <circle cx={260} cy={1210} r={11} fill={INK} />
      <Txt x={260} y={1268} f={F.sans(28, 600)} fill={SUB_LIGHT}>Jun</Txt>
      {draw >= 1 && <><circle cx={820} cy={1210} r={11} fill={INK} /><Txt x={820} y={1268} f={F.sans(28, 600)} fill={SUB_LIGHT}>Nov</Txt></>}
      <Say T={T} words={['Taproot', 'went', 'live']} at={[ta, W('L10', 'went'), ak]} y={1390} size={64} fill={INK} />
      <Txt y={1450} f={F.sans(28, 500)} fill={SUB_LIGHT} o={eo(seg(T, ak, ak + .3))}>block 709,632</Txt>
    </Svg>
  </>;
};

// 23 dark: August 2024, the recipe: a new padlock closes, its shackle lit
const S23: React.FC<P> = ({ T, t, d }) => {
  const ag = W('L11', 'august'), close = eio(seg(T, W('L11', '2024'), W('L11', '2024') + .5));
  return <>
    <Studio dark cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, .55, 0]} rotation={[0, -.4 + t * .1, 0]}><Padlock scale={.44} accent={1} open={1 - close} /></group>
    </Studio>
    <Svg><Pill y={480} label="AUG 2024" k={seg(T, ag, ag + .3)} size={36} /></Svg>
  </>;
};

// 24 light: NIST, the first three post-quantum standards
const S24: React.FC<P> = ({ T, t, d }) => {
  const st = W('L11', 'standards'), xs = [-.62, 0, .62], px = [255, 540, 825], at = [st, st + .25, st + .5];
  return <>
    <Studio cam={push(t, d, 10, 9.3)} target={[0, .35, 0]}>
      {xs.map((x, i) => { const k = eo(seg(T, at[i] - .1, at[i] + .35)); return k > 0 &&
        <group key={i} position={[x, .5 - (1 - k) * .7, 0]} rotation={[-.1, (1 - i) * .25, 0]} scale={.4}><Slab />
          {[.55, .3, .05, -.2, -.45].map(y => <mesh key={y} position={[-.05, y, .05]} material={M_LINE}><boxGeometry args={[y === -.45 ? .55 : .95, .06, .01]} /></mesh>)}
        </group>; })}
      <Shadow y={-.05} w={3} d={.9} opacity={.5} />
    </Studio>
    <Svg>
      <Txt y={560} f={F.sans(64, 700)} fill={INK} o={eo(seg(T, W('L11', 'NIST') - .1, W('L11', 'NIST') + .2))}>NIST</Txt>
      {['FIPS 203', 'FIPS 204', 'FIPS 205'].map((n, i) => <Txt key={n} x={px[i]} y={1250} f={F.sans(32, 600)} fill={INK} o={eo(seg(T, at[i], at[i] + .3))}>{n}</Txt>)}
      <Say T={T} words={['First', 'post-quantum', 'standards']} at={ws('L11', ['first', 'post-quantum', 'standards'])} y={1390} size={54} fill={INK} />
    </Svg>
  </>;
};

// 25 dark: the turn: flip counter 2026 to 2021, then the serif accent word
const S25: React.FC<P> = ({ T }) => {
  const i = W('L12', 'this'), y = W('L12', '2021'), l = W('L12', 'again');
  return <Svg>
    <Txt y={800} f={F.sans(56, 600)} fill={PAPER} o={eo(seg(T, i - .1, i + .2))}>This is</Txt>
    <g opacity={eo(seg(T, i - .1, i + .2))}><Flip y={850} from="2026" to={T < y ? '2026' : '2021'} t0={y} T={T} tw={150} th={210} gap={26} /></g>
    <Txt y={1200} f={F.serif(110)} fill={PAPER} o={eo(seg(T, l - .1, l + .3))}>again.</Txt>
  </Svg>;
};

// 26 dark: who migrates, and when: a grid of cubes, some lighting up
const S26: React.FC<P> = ({ T, t }) => {
  const mg = W('L13', 'migrate');
  const lit = (i: number, j: number) => ((i * 3 + j * 2) % 5 === 0) && T >= mg + ((i * 7 + j * 3) % 9) * .12;
  return <>
    <Studio dark cam={[18 + Math.sin(t * .2) * 1.6, 17.2, 18]} target={[0, -.3, 0]} fov={30}>
      {Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => {
        const rise = eo(seg(t, ((i + j) % 5) * .08, ((i + j) % 5) * .08 + .5));
        return <group key={`${i}${j}`} position={[(i - 2) * 1.05, -1.2 + rise * 1.2 + (((i * 3 + j * 5) % 4 === 0) ? .62 : 0), (j - 2) * 1.05]}><Block size={.62} lit={lit(i, j) ? 1 : 0} /></group>;
      }))}
    </Studio>
    <Svg>
      <Say T={T} words={['Who', 'needs', 'to', 'migrate?']} at={ws('L13', ['who', 'needs', 'to', 'migrate'])} y={1330} size={60} fill={PAPER} />
      <Say T={T} words={['When?']} at={[W('L13', 'when')]} y={1420} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 27 light: type-only beat
const S27: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['What', 'to', 'watch']} at={ws('L14', ['what', 'to', 'watch'])} y={1000} size={68} fill={INK} />
</Svg>;

// 28 dark: the FOMC meeting on a flip calendar tile
const S28: React.FC<P> = ({ T }) => {
  const r = W('L14', "fed's"), dd = W('L14', '8');
  return <Svg>
    <g opacity={eo(seg(T, r - .1, r + .2))}>
      <rect x={390} y={680} width={300} height={64} rx={14} fill="#2A2A2A" />
      <Txt y={725} f={F.sans(32, 700)} fill="#F4F4F4" ls={3}>DEC</Txt>
      <Flip y={756} from="  " to={T < dd ? '  ' : '8–9'} t0={dd} T={T} tw={150} th={240} gap={0} />
    </g>
    <Say T={T} words={["Fed's", 'FOMC', 'meeting']} at={ws('L14', ["fed's", 'fomc', 'meeting'])} y={1180} size={64} fill={PAPER} />
  </Svg>;
};

// 29 light: ETF flows
const S29: React.FC<P> = ({ T, t }) => <>
  <Studio cam={[0, 2.4, 9]} target={[0, .4, 0]}>
    {[0, 1, 2, 3, 4].map(i => { const u = (t * .45 + i * .2) % 1, x = -.9 + u * 1.8, sc = Math.min(1, u * 6, (1 - u) * 6); return <group key={i} position={[x, .55, 0]} rotation={[0, .6, 0]} scale={sc}><Block size={.3} /></group>; })}
    <Shadow y={.38} w={2.6} d={.8} opacity={.25} />
  </Studio>
  <Svg><Say T={T} words={['ETF', 'flows']} at={ws('L14', ['etf', 'flows'])} y={1300} size={72} fill={INK} /></Svg>
</>;

// 30 dark: the quantum story itself
const S30: React.FC<P> = ({ T, t }) => <>
  <Studio dark cam={[Math.sin(t * .3) * 1.2, 3.3, 8.4]} target={[0, .2, 0]}>
    <group position={[0, .3, 0]} rotation={[0, .3 + t * .2, 0]}><Chip pulse={.5 + .5 * Math.sin(t * 4)} scale={.55} /></group>
  </Studio>
  <Svg>
    <Say T={T} words={['Further', 'news']} at={ws('L14', ['further', 'news'])} y={1380} size={58} fill={PAPER} />
    <Say T={T} words={['on', 'the', 'quantum', 'question']} at={[W('L14', 'on', 1), W('L14', 'the', 1), W('L14', 'quantum'), W('L14', 'question')]} y={1460} size={58} fill={PAPER} />
  </Svg>
</>;

// 31 light: the plain fact, said once more
const S31: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['A', 'quantum', 'computer']} at={ws('L15', ['a', 'quantum', 'computer'])} y={840} size={64} fill={INK} />
  <Say T={T} words={['that', 'can', 'work', 'out']} at={ws('L15', ['that', 'can', 'work', 'out'])} y={930} size={64} fill={INK} />
  <Say T={T} words={['Bitcoin', 'keys']} at={ws('L15', ['bitcoin', 'keys'])} y={1020} size={64} fill={INK} />
  <Say T={T} words={["doesn't", 'exist', 'yet.']} at={ws('L15', ["doesn't", 'exist', 'yet'])} y={1110} size={64} fill={INK} />
</Svg>;

// 32 dark: disclaimer
const S32: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L15', ['figures', 'are', 'estimates'])} y={930} size={60} fill={PAPER} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L15', ['not', 'financial', 'advice'])} y={1020} size={60} fill={PAPER} />
</Svg>;

// 33 dark: call to action
const S33: React.FC<P> = ({ T, t }) => {
  const f = W('L16', 'follow');
  return <>
    <Studio dark cam={[0, 1.2, lerp(9.2, 8.8, eio(seg(t, 0, 4)))]} target={[0, .45, 0]}>
      <group position={[0, 1.0, 0]}><Coin rot={t * .6} tilt={.15} scale={.36} glowRim={1} /></group>
    </Studio>
    <Svg>
      <Txt y={1150} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1290} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

const cut = (id: string, w?: string, n = 0) => (w ? W(id, w, n) - .1 : line(id).A);
export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'Bitcoin'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02b'), dark: false, C: S04 },
  { id: 'S05', at: cut('L03'), dark: true, C: S05 },
  { id: 'S06', at: cut('L04'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04', 'NSA'), dark: true, C: S07 },
  { id: 'S08', at: cut('L04', 'asked'), dark: false, C: S08 },
  { id: 'S09', at: cut('L04', 'quantum-resistant'), dark: true, C: S09 },
  { id: 'S10', at: cut('L05'), dark: false, C: S10 },
  { id: 'S11', at: cut('L05', 'but'), dark: true, C: S11 },
  { id: 'S12', at: cut('L06'), dark: false, C: S12 },
  { id: 'S13', at: cut('L06', 'could'), dark: true, C: S13 },
  { id: 'S14', at: cut('L07'), dark: false, C: S14 },
  { id: 'S15', at: cut('L07', 'Anthropic'), dark: true, C: S15 },
  { id: 'S16', at: cut('L07', 'and'), dark: false, C: S16 },
  { id: 'S17', at: cut('L08'), dark: true, C: S17 },
  { id: 'S18', at: cut('L08', 'and'), dark: false, C: S18 },
  { id: 'S18b', at: cut('L08', 'from'), dark: true, C: S18b },
  { id: 'S19', at: cut('L09'), dark: false, C: S19 },
  { id: 'S20', at: cut('L10'), dark: false, C: S20 },
  { id: 'S21', at: cut('L10', 'June'), dark: false, C: S21 },
  { id: 'S22', at: cut('L10', 'November'), dark: false, C: S22 },
  { id: 'S23', at: cut('L11'), dark: true, C: S23 },
  { id: 'S24', at: cut('L11', 'NIST'), dark: false, C: S24 },
  { id: 'S25', at: cut('L12'), dark: true, C: S25 },
  { id: 'S26', at: cut('L13'), dark: true, C: S26 },
  { id: 'S27', at: cut('L14'), dark: false, C: S27 },
  { id: 'S28', at: cut('L14', 'the'), dark: true, C: S28 },
  { id: 'S29', at: cut('L14', 'ETF'), dark: false, C: S29 },
  { id: 'S30', at: cut('L14', 'further'), dark: true, C: S30 },
  { id: 'S31', at: cut('L15'), dark: false, C: S31 },
  { id: 'S32', at: cut('L15', 'the'), dark: true, C: S32 },
  { id: 'S33', at: cut('L16'), dark: true, C: S33 },
];
