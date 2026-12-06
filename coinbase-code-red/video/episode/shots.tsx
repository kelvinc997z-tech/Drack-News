// Episode 3 shots: Coinbase's Code Red. One visual idea per shot, cut on a spoken word, light and dark studios alternating.
// Each shot gets T (film seconds), t (seconds since its own cut) and d (shot length). Beats use W(line, word), the voice's
// word times. 2D pieces come from ../src/kit, 3D models from ../src/three. The SHOTS list at the bottom drives the film.
import React from 'react';
import { Stage as Studio, Shadow, push, BitcoinCoin, Beacon, Stopwatch, Shield, Keycap, Pen, DeskCalendar, Mailbox, Safe, PieChart } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Flip, Svg, seg, lerp, eo, eio, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// 01 dark: cold open, the day and the subject
const S01: React.FC<P> = ({ T }) => <Svg>
  <Pill y={760} label="SAT DEC 5" k={seg(T, W('L01', 'saturday'), W('L01', 'saturday') + .3)} size={36} />
  <Say T={T} words={['Bitcoin']} at={[W('L01', 'bitcoin')]} y={1010} size={150} fill={PAPER} />
</Svg>;

// 02 light: the Bitcoin coin drops onto the studio floor; the low appears with its source
const S02: React.FC<P> = ({ T, t, d }) => {
  const k = seg(t, 0, .9), y = 1.6 - 1.25 * k * k + .06 * Math.sin(Math.PI * seg(t, .9, 1.2));
  const b = W('L01', 'binance');
  return <>
    <Studio cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, y, 0]}><BitcoinCoin rot={.6 + t * .35} tilt={.2} size={.36} /></group>
      <Shadow y={-.12} w={1.5 * (0.5 + .5 * k)} d={.7} opacity={.35 + .4 * k} />
    </Studio>
    <Svg>
      <Txt y={1330} f={F.sans(110, 700)} fill={INK} o={eo(seg(t, 0, .25))}>~$40,800</Txt>
      <Txt y={1400} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, b - .1, b + .2))}>Binance, BTC/USDT low</Txt>
    </Svg>
  </>;
};

// 03 dark: the flip counter turns from the low to this morning's price
const S03: React.FC<P> = ({ T }) => {
  const f = W('L02', '$43,900');
  return <Svg>
    <Txt y={760} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L02', 'this'), W('L02', 'this') + .3))}>Bitcoin price, estimate</Txt>
    <Flip y={830} from="$40,800" to={T < f ? '$40,800' : '$43,900'} t0={f} T={T} tw={116} th={164} gap={14} />
    <Txt y={1110} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, W('L02', 'morning'), W('L02', 'morning') + .3))}>Sunday morning</Txt>
  </Svg>;
};

// 04 light: type-only beat
const S04: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={INK} />
</Svg>;

// 05 dark: the date, then the company
const S05: React.FC<P> = ({ T }) => {
  const dc = W('L03', 'december');
  return <Svg>
    <Pill y={700} label="DEC 3" k={seg(T, dc, dc + .3)} size={36} />
    <Say T={T} words={['Coinbase']} at={[W('L03', 'coinbase')]} y={1010} size={120} fill={PAPER} />
  </Svg>;
};

// 06 light: who: the CEO, named
const S06: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Brian', 'Armstrong']} at={ws('L03', ['brian', 'armstrong'])} y={980} size={88} fill={INK} />
  <Txt y={1050} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L03', 'armstrong'), W('L03', 'armstrong') + .3))}>CEO, Coinbase</Txt>
</Svg>;

// 07 dark: Code Red on post-quantum security: an alarm beacon switches on, lit green (the one accent)
const S07: React.FC<P> = ({ T, t, d }) => {
  const c = W('L03', 'code'), on = seg(T, c, c + .3);
  return <>
    <Studio dark cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, .5, 0]} rotation={[0, .3, 0]}><Beacon size={.46} glow={on * (.75 + .25 * Math.sin(t * 7))} spin={on > 0 ? (T - c) * 5 : 0} /></group>
      <Shadow y={-.12} w={1.7} d={1.0} opacity={.55} />
    </Studio>
    <Svg>
      <Say T={T} words={['Code', 'Red']} at={ws('L03', ['code', 'red'])} y={1300} size={84} fill={PAPER} />
      <Say T={T} words={['post-quantum', 'security']} at={ws('L03', ['post-quantum', 'security'])} y={1380} size={52} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 08 light: a short sprint: the stopwatch hand runs a quarter turn and stops
const S08: React.FC<P> = ({ T, t, d }) => {
  const s0 = W('L04', 'short'), p = .25 * eio(seg(T, s0, s0 + .9));
  return <>
    <Studio cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, .6, 0]} rotation={[0, .25 - t * .08, 0]}><Stopwatch size={.44} progress={p} glow={T >= s0 ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Short', 'sprint']} at={ws('L04', ['short', 'sprint'])} y={1300} size={84} fill={INK} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, s0 + .3, s0 + .6))}>staff pulled in from across the company</Txt>
    </Svg>
  </>;
};

// 09 dark / 10 light: the two statements, one per shot, each named
const Statement: React.FC<P & { who: string; what: string[]; at: number[]; dark: boolean }> = ({ T, who, what, at, dark }) => <Svg>
  <Txt y={820} f={F.sans(44, 700)} fill={dark ? PAPER : INK} o={eo(seg(T, at[0] - .1, at[0] + .2))}>{who}</Txt>
  <Txt y={872} f={F.sans(28, 500)} fill={dark ? SUB_DARK : SUB_LIGHT} o={eo(seg(T, at[0], at[0] + .3))}>statement summary, reported</Txt>
  <Say T={T} words={what} at={at.slice(1)} y={1010} size={72} fill={dark ? PAPER : INK} />
</Svg>;
const S09: React.FC<P> = (p) => <Statement {...p} dark who="Armstrong" what={['No', 'immediate', 'threat']}
  at={[W('L04', 'wrote'), W('L04', 'no'), W('L04', 'immediate'), W('L04', 'threat')]} />;
const S10: React.FC<P> = (p) => <Statement {...p} dark={false} who="Binance" what={['No', 'public', 'evidence']}
  at={[W('L05', 'binance'), W('L05', 'no'), W('L05', 'public'), W('L05', 'evidence')]} />;

// 11 dark: the cryptography itself: a shield turns slowly, its rim drawing closed
const S11: React.FC<P> = ({ T, t, d }) => {
  const b = W('L05', 'broken');
  return <>
    <Studio dark cam={push(t, d, 9, 8.4)} target={[0, .45, 0]}>
      <group position={[0, .62, 0]} rotation={[0, .6 - t * .15, 0]}><Shield size={.48} progress={eio(seg(t, 0, 1.6))} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={["Bitcoin's", 'cryptography']} at={ws('L05', ["bitcoin's", 'cryptography'])} y={1300} size={64} fill={PAPER} />
      <Txt y={1370} f={F.sans(32, 500)} fill={SUB_DARK} o={eo(seg(T, b - .1, b + .2))}>no public evidence of a break</Txt>
    </Svg>
  </>;
};

// 12 light: type-only beat for the advice to customers
const S12: React.FC<P> = ({ T }) => <Svg>
  <Txt y={860} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L06', 'customers'), W('L06', 'customers') + .3))}>Binance, to customers</Txt>
  <Say T={T} words={['No', 'action', 'needed', 'now']} at={ws('L06', ["don't", 'need', 'act', 'now'])} y={990} size={76} fill={INK} />
</Svg>;

// 13 dark: the same day, nine developers: a 3 by 3 keypad, its nine keys rising one after another on "nine"
const S13: React.FC<P> = ({ T, t, d }) => {
  const n = W('L07', 'nine'), dv = W('L07', 'developers');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.6, 3.6)} target={[0, .25, 0]}>
      <group rotation={[0, .45 + t * .06, 0]}>
        {Array.from({ length: 9 }, (_, i) => { const k = eo(seg(T, n + i * .08, n + i * .08 + .35));
          return <group key={i} position={[(i % 3 - 1) * .5, .3 + (k - 1) * .5, (Math.floor(i / 3) - 1) * .5]} scale={Math.max(k, .001)}><Keycap size={.2} progress={Math.sin(Math.PI * seg(T, n + .6 + i * .08, n + .8 + i * .08))} /></group>; })}
      </group>
      <Shadow y={.15} w={2.2} d={2.2} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={560} label="DEC 3" k={seg(T, W('L07', 'same'), W('L07', 'same') + .3)} size={36} />
      <Say T={T} words={['9', 'Bitcoin', 'developers']} at={[n, W('L07', 'bitcoin'), dv]} y={1320} size={72} fill={PAPER} />
      <Txt y={1390} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, dv, dv + .3))}>signing as individuals</Txt>
    </Svg>
  </>;
};

// 14 light: post-quantum signatures: a pen writes a signature stroke, green from "signatures" on
const S14: React.FC<P> = ({ T, t, d }) => {
  const sg = W('L07', 'signatures');
  return <>
    <Studio cam={push(t, d, 9.2, 8.7)} target={[0, .55, 0]}>
      <group position={[-.25, .4, 0]} rotation={[-.35, 0, 0]}><Pen size={.42} glow={T >= sg ? 1 : 0} progress={eio(seg(t, .1, d - .3))} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Post-quantum', 'signatures']} at={ws('L07', ['post-quantum', 'signatures'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['top', 'priority']} at={ws('L07', ['top', 'priority'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: draft proposals: the desk calendar's page flips over on "January"
const S15: React.FC<P> = ({ T, t, d }) => {
  const j = W('L08', 'january');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.8)} target={[0, .45, 0]}>
      <group position={[0, .3, 0]} rotation={[0, .45 - t * .1, 0]}><DeskCalendar size={.42} glow={T >= j ? 1 : 0} progress={eio(seg(T, j - .3, j + .3))} /></group>
      <Shadow y={-.12} w={1.8} d={1.1} opacity={.55} />
    </Studio>
    <Svg>
      <Say T={T} words={['Draft', 'proposals']} at={ws('L08', ['draft', 'proposals'])} y={1290} size={64} fill={PAPER} />
      <Pill y={1380} label="BY END OF JANUARY" k={seg(T, j, j + .3)} size={36} />
    </Svg>
  </>;
};

// 16 light: type-only beat: the proposal's name
const S16: React.FC<P> = ({ T }) => {
  const b = W('L09', 'bip-360');
  return <Svg>
    <Say T={T} words={['One', 'proposal']} at={ws('L09', ['one', 'proposal'])} y={850} size={52} fill={SUB_LIGHT} weight={500} />
    <Txt y={1010} f={F.sans(150, 700)} fill={INK} o={eo(seg(T, b - .1, b + .2))}>BIP-360</Txt>
    <Txt y={1080} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, b + .4, b + .7))}>draft in the Bitcoin proposals repository</Txt>
  </Svg>;
};

// 17 dark: a new type of address: a post box, its flag going up green
const S17: React.FC<P> = ({ T, t, d }) => {
  const a = W('L09', 'address');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.7)} target={[0, .45, 0]}>
      <group position={[0, .75, 0]} rotation={[0, .75 - t * .12, 0]}><Mailbox size={.42} glow={T >= a - .05 ? 1 : 0} progress={eio(seg(T, a - .1, a + .4))} /></group>
      <Shadow y={-.04} w={1.0} d={1.0} opacity={.5} />
    </Studio>
    <Svg><Say T={T} words={['New', 'type', 'of', 'address']} at={ws('L09', ['new', 'type', 'of', 'address'])} y={1360} size={64} fill={PAPER} /></Svg>
  </>;
};

// 18 light: migrating: the Bitcoin coin travels across into the post box
const S18: React.FC<P> = ({ T, t, d }) => {
  const m = W('L10', 'moving'), k = eio(seg(T, m, W('L10', 'address') + .2));
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .45, 0]}>
      <group position={[lerp(-.6, .38, k), .62 + .3 * Math.sin(Math.PI * k), lerp(0, .25, k)]} scale={1 - .7 * seg(k, .8, 1)}><BitcoinCoin rot={t * .6} tilt={.2} size={.2} /></group>
      <group position={[.42, .55, 0]} rotation={[0, -.5, 0]}><Mailbox size={.34} glow={1} progress={1} /></group>
      <Shadow y={-.1} x={.42} w={.9} d={.9} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['Migrating:']} at={[W('L10', 'migrating')]} y={1300} size={64} fill={INK} />
      <Say T={T} words={['move', 'coins', 'there']} at={ws('L10', ['moving', 'coins', 'address'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 19 dark: most locks stay hidden: the safe door swings shut over the lit keyhole on "hidden"
const S19: React.FC<P> = ({ T, t, d }) => {
  const h = W('L11', 'hidden');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, .6, 0]} rotation={[0, .35 - t * .08, 0]}><Safe size={.4} progress={1 - eio(seg(T, h - .1, h + .5))} /></group>
      <Shadow y={-.12} w={1.7} d={1.4} opacity={.55} />
    </Studio>
    <Svg>
      <Say T={T} words={['Most', 'locks', 'hidden']} at={ws('L11', ['most', 'lock', 'hidden'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['until', 'spent']} at={ws('L11', ['until', 'spent'])} y={1385} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 20 light: the number of coins in the oldest format
const S20: React.FC<P> = ({ T }) => {
  const n = W('L12', '1.7');
  return <Svg>
    <Txt y={1000} f={F.sans(112, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>~1.7 million</Txt>
    <Txt y={1080} f={F.sans(44, 600)} fill={INK} o={eo(seg(T, W('L12', 'bitcoin'), W('L12', 'bitcoin') + .3))}>bitcoin</Txt>
    <Txt y={1140} f={F.sans(28, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L12', 'bitcoin'), W('L12', 'bitcoin') + .3))}>estimate</Txt>
  </Svg>;
};

// 21 dark: the oldest format shows its lock: the safe door swings open on "show"
const S21: React.FC<P> = ({ T, t, d }) => {
  const s0 = W('L12', 'show');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .45, 0]}>
      <group position={[0, .6, 0]} rotation={[0, -.3 + t * .08, 0]}><Safe size={.4} progress={eio(seg(T, s0 - .1, s0 + .5))} /></group>
      <Shadow y={-.12} w={1.7} d={1.4} opacity={.55} />
    </Studio>
    <Svg>
      <Say T={T} words={['Oldest', 'format']} at={ws('L12', ['oldest', 'format'])} y={1300} size={64} fill={PAPER} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, s0, s0 + .3))}>P2PK: the lock is on show</Txt>
    </Svg>
  </>;
};

// 22 light: spent-from addresses show it too: a Bitcoin coin beside a second safe that opens on "show"
const S22: React.FC<P> = ({ T, t, d }) => {
  const s0 = W('L13', 'show');
  return <>
    <Studio cam={push(t, d, 9.4, 8.9)} target={[0, .45, 0]}>
      <group position={[-.55, .6, 0]}><BitcoinCoin rot={t * .5} tilt={.2} size={.24} /></group>
      <group position={[.45, .55, 0]} rotation={[0, -.35, 0]}><Safe size={.32} progress={eio(seg(T, s0 - .1, s0 + .5))} /></group>
      <Shadow y={-.12} w={2.6} d={.9} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['Spent-from', 'addresses']} at={ws('L13', ['spent', 'from'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['show', 'it', 'too']} at={ws('L13', ['show', 'it', 'too'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 23 dark: roughly a third: one slice of the pie lifts out, green
const S23: React.FC<P> = ({ T, t }) => {
  const th = W('L14', 'third');
  return <>
    <Studio dark cam={[Math.sin(t * .2) * 1.0, 4.2, lerp(8.6, 8.1, eio(seg(t, 0, 3.4)))]} target={[0, .35, 0]}>
      <group position={[0, .45, 0]} rotation={[0, -.6 + t * .12, 0]}><PieChart size={.62} glow={T >= th - .1 ? 1 : 0} progress={eio(seg(T, th - .1, th + .5))} /></group>
      <Shadow y={.2} w={2.6} d={2.6} opacity={.5} />
    </Studio>
    <Svg>
      <Txt y={1290} f={F.sans(84, 700)} fill={PAPER} o={eo(seg(T, th - .1, th + .2))}>About a third</Txt>
      <Txt y={1360} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L14', 'glassnode'), W('L14', 'glassnode') + .3))}>of all bitcoin, Glassnode estimate</Txt>
    </Svg>
  </>;
};

// 24 light: type-only: the open questions
const S24: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Which', 'signature', 'scheme?']} at={ws('L15', ['which', 'signature', 'scheme'])} y={950} size={72} fill={INK} />
  <Say T={T} words={['When?']} at={[W('L15', 'when')]} y={1050} size={72} fill={INK} />
</Svg>;

// 25 dark: coins nobody moves: an untouched stack of Bitcoin coins
const S25: React.FC<P> = ({ T, t, d }) => <>
  <Studio dark cam={push(t, d, 9, 8.5, 2.6)} target={[0, .2, 0]}>
    <group position={[0, -.05, 0]} rotation={[0, .3 + t * .03, 0]}>
      {Array.from({ length: 7 }, (_, i) => <group key={i} position={[Math.sin(i * 2.3) * .025, i * .088, Math.cos(i * 1.7) * .025]} rotation={[0, i * .5, 0]}><BitcoinCoin size={.42} tilt={Math.PI / 2} /></group>)}
    </group>
    <Shadow y={-.14} w={1.6} d={1.6} opacity={.55} />
  </Studio>
  <Svg>
    <Say T={T} words={['Coins', 'never', 'moved?']} at={ws('L16', ['coins', 'never', 'move'])} y={1300} size={72} fill={PAPER} />
  </Svg>
</>;

// 26 light: what to watch, one: the developers' drafts in January
const S26: React.FC<P> = ({ T }) => {
  const j = W('L17', 'january');
  return <Svg>
    <Txt y={820} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L17', 'watch'), W('L17', 'watch') + .3))}>What to watch</Txt>
    <Say T={T} words={['Developer', 'drafts']} at={ws('L17', ["developers'", 'drafts'])} y={960} size={84} fill={INK} />
    <Pill y={1060} label="JANUARY 2027" k={seg(T, j, j + .3)} size={36} />
  </Svg>;
};

// 27 dark: what to watch, two: exchange migration dates, none set yet
const S27: React.FC<P> = ({ T }) => {
  const m = W('L18', 'migration');
  return <Svg>
    <Say T={T} words={['Exchange', 'migration', 'dates']} at={ws('L18', ['exchanges', 'migration', 'dates'])} y={960} size={62} fill={PAPER} />
    <Txt y={1040} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, m, m + .3))}>no dates announced yet</Txt>
  </Svg>;
};

// 28 light: disclaimer
const S28: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L19', ['figures', 'are', 'estimates'])} y={930} size={60} fill={INK} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={INK} />
</Svg>;

// 29 dark: call to action
const S29: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow');
  return <>
    <Studio dark cam={[0, 1.2, lerp(9.2, 8.8, eio(seg(t, 0, 4)))]} target={[0, .45, 0]}>
      <group position={[0, 1.0, 0]}><BitcoinCoin rot={t * .6} tilt={.15} size={.36} /></group>
    </Studio>
    <Svg>
      <Txt y={1150} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1290} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', '$40,800'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02b') - .1, dark: false, C: S04 },   // 0.1 s early keeps S04 over 1.26 s long
  { id: 'S05', at: cut('L03'), dark: true, C: S05 },
  { id: 'S06', at: cut('L03', 'Brian'), dark: false, C: S06 },
  { id: 'S07', at: cut('L03', 'Code'), dark: true, C: S07 },
  { id: 'S08', at: cut('L04'), dark: false, C: S08 },
  { id: 'S09', at: cut('L04', 'wrote'), dark: true, C: S09 },
  { id: 'S10', at: cut('L05'), dark: false, C: S10 },
  { id: 'S11', at: cut('L05', "Bitcoin's"), dark: true, C: S11 },
  { id: 'S12', at: cut('L06'), dark: false, C: S12 },
  { id: 'S13', at: cut('L07'), dark: true, C: S13 },
  { id: 'S14', at: cut('L07', 'post-quantum'), dark: false, C: S14 },
  { id: 'S15', at: cut('L08'), dark: true, C: S15 },
  { id: 'S16', at: cut('L09'), dark: false, C: S16 },
  { id: 'S17', at: cut('L09', 'new'), dark: true, C: S17 },
  { id: 'S18', at: cut('L10'), dark: false, C: S18 },
  { id: 'S19', at: cut('L11'), dark: true, C: S19 },
  { id: 'S20', at: cut('L12'), dark: false, C: S20 },
  { id: 'S21', at: cut('L12', 'oldest'), dark: true, C: S21 },
  { id: 'S22', at: cut('L13'), dark: false, C: S22 },
  { id: 'S23', at: cut('L14'), dark: true, C: S23 },
  { id: 'S24', at: cut('L15'), dark: false, C: S24 },
  { id: 'S25', at: cut('L16'), dark: true, C: S25 },
  { id: 'S26', at: cut('L17'), dark: false, C: S26 },
  { id: 'S27', at: cut('L18'), dark: true, C: S27 },
  { id: 'S28', at: cut('L19'), dark: false, C: S28 },
  { id: 'S29', at: cut('L20'), dark: true, C: S29, mark: false },
];
