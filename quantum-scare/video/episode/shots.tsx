// Episode 8 shots: why bitcoin fell to a two-year low on a cryptography warning, and why it bounced. One visual idea per shot,
// cut on a spoken word, light and dark studios alternating. Each shot gets T (film seconds), t (seconds since its own cut) and
// d (shot length). Beats use W(line, word). The metaphor: a cipher lock is encryption, a cracking pane the maths under it, a glass
// dome the post-quantum standards, a spring the rebound. Anthropic and OpenAI appear in type only, in the same terms.
import React from 'react';
import { Stage as Studio, Shadow, push, HexBitcoin, CipherLock, AgencyBuilding, Megaphone, PriceSlide, FundJar, AntiqueChest, CrackPane, LabFlask, ShieldDome, ReboundSpring, GearPair, RateGauge } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, back, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// motion helpers: pop = scale-in with a small overshoot starting at time a; bob = idle float; bump = a quick swell on a word
const pop = (T: number, a: number, d = .45) => { const x = seg(T, a, a + d); return x <= 0 ? .001 : back(x, 2.2); };
const bob = (t: number, amp = .04, f = 1.7, ph = 0) => amp * Math.sin(t * f + ph);
const bump = (T: number, a: number, k = .12) => 1 + k * Math.sin(Math.PI * seg(T, a, a + .35));

// 01 dark: the bitcoin token drops hard on "fell" and tips on "low"
const S01: React.FC<P> = ({ T, t, d }) => {
  const f = W('L01', 'fell'), l = W('L01', 'low');
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.9)} target={[0, .7, 0]}>
      <group position={[0, lerp(1.9, .78, eio(seg(T, f - .1, f + .55))) + (T > f + .55 ? bob(t, .03) : 0), 0]} rotation={[lerp(0, .32, eo(seg(T, l - .1, l + .4))), t * .3, 0]} scale={pop(T, .05)}><HexBitcoin size={.38} progress={0} /></group>
      <Shadow y={-.02} w={1.1} d={.8} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Bitcoin', 'fell', 'to', 'a']} at={ws('L01', ['bitcoin', 'fell', 'to', 'a'])} y={1290} size={64} fill={PAPER} />
      <Say T={T} words={['two-year', 'low']} at={ws('L01', ['two-year', 'low'])} y={1395} size={92} fill={PAPER} />
    </Svg>
  </>;
};

// 02 light: a megaphone sends its warning toward a cipher lock, whose rings start to turn on "math"
const S02: React.FC<P> = ({ T, t, d }) => {
  const w = W('L01', 'warning'), m = W('L01', 'math'), g = W('L01', 'guards');
  return <>
    <Studio cam={[0, 1.6, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .8, 0]}>
      <group position={[-.95, .95 + bob(t, .03), 0]} rotation={[0, .35, 0]} scale={pop(T, w - .25) * bump(T, w, .1)}><Megaphone size={.36} glow={T >= w ? 1 : 0} progress={T >= w ? ((T - w) * .8) % 1 : 0} /></group>
      <group position={[.95, 1.0 + bob(t, .04, 1.5, 1), 0]} rotation={[0, -.4, 0]} scale={pop(T, m - .3) * bump(T, g, .1)}><CipherLock size={.38} glow={T >= g ? 1 : 0} progress={0} spin={Math.max(0, T - m) * 1.2} /></group>
      <Shadow y={-.02} w={2.6} d={.8} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['a', 'warning', 'about', 'the', 'math']} at={ws('L01', ['a', 'warning', 'about', 'the', 'math'])} y={1300} size={60} fill={INK} />
      <Say T={T} words={['that', 'guards', 'the', 'internet']} at={ws('L01', ['that', 'guards', 'the', 'internet'])} y={1385} size={60} fill={INK} />
    </Svg>
  </>;
};

// 03 dark: two lab flasks light on "AI labs"; between them the token springs up on "bounce"
const S03: React.FC<P> = ({ T, t, d }) => {
  const a = W('L02', 'ai'), b = W('L02', 'bounce');
  return <>
    <Studio dark cam={push(t, d, 9.4, 9.0)} target={[0, .8, 0]}>
      {[-1, 1].map(s => <group key={s} position={[s * 1.25, 0, -.2]} scale={pop(T, a - .3 + (s > 0 ? .12 : 0)) * bump(T, a, .08)}><LabFlask size={.42} glow={T >= a ? 1 : 0} progress={t * .7 + (s > 0 ? .3 : 0)} /></group>)}
      <group position={[0, 0, .2]} scale={pop(T, b - .5)}><ReboundSpring size={.48} glow={T >= b ? 1 : 0} progress={eo(seg(T, b - .35, b + 1.2))}>
        <group position={[0, .55, 0]} rotation={[0, t * .4, 0]}><HexBitcoin size={.45} progress={0} /></group></ReboundSpring></group>
      <Shadow y={-.02} w={3} d={1} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['a', 'statement', 'from']} at={ws('L02', ['a', 'statement', 'from'])} y={1300} size={60} fill={PAPER} />
      <Say T={T} words={['two', 'AI', 'labs', 'helped', 'it', 'bounce']} at={ws('L02', ['two', 'ai', 'labs', 'helped', 'it', 'bounce'])} y={1385} size={60} fill={PAPER} />
    </Svg>
  </>;
};

// 04 light: signpost
const S04: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={INK} />
</Svg>;

// 05 dark: the agency building; its flag rises on "NSA"
const S05: React.FC<P> = ({ T, t, d }) => {
  const dc = W('L03', 'december'), n = W('L03', 'nsa'), r = W('L03', 'reported');
  return <>
    <Studio dark cam={[.6, 1.9, lerp(9.4, 9.0, eio(seg(t, 0, d)))]} target={[0, .95, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.3 + t * .03, 0]} scale={pop(T, dc - .2) * bump(T, n, .06)}><AgencyBuilding size={.5} glow={T >= n ? 1 : 0} progress={eo(seg(T, n - .2, n + .6))} /></group>
      <Shadow y={-.02} w={1.8} d={1.1} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={330} label="DEC 2" k={seg(T, dc - .1, dc + .25)} size={36} />
      <Say T={T} words={['The', 'NSA', 'said']} at={ws('L03', ['the', 'nsa', 'said'])} y={1260} size={72} fill={PAPER} />
      <Say T={T} words={['AI', 'companies', 'had', 'reported']} at={ws('L03', ['ai', 'companies', 'had', 'reported'])} y={1350} size={52} fill={PAPER} />
      <Say T={T} words={['discoveries', 'that', 'affect', 'some']} at={ws('L03', ['discoveries', 'that', 'affect', 'some'])} y={1420} size={52} fill={PAPER} />
      <Txt y={1485} f={F.sans(40, 600)} fill={SUB_DARK} o={eo(seg(T, W('L03', 'cryptography') - .1, W('L03', 'cryptography') + .2))}>of today's cryptography</Txt>
    </Svg>
  </>;
};

// 06 light: the cipher lock slides shut on "switch" and its middle ring lights on "post-quantum"
const S06: React.FC<P> = ({ T, t, d }) => {
  const s = W('L04', 'switch'), q = W('L04', 'post-quantum');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, 1.0 + bob(t, .04), 0]} rotation={[.15, -.35 + t * .05, 0]} scale={pop(T, W('L04', 'it') - .1) * bump(T, q, .08)}><CipherLock size={.5} glow={T >= q ? 1 : 0} progress={1 - eio(seg(T, s - .1, s + .5))} spin={t * .8} /></group>
      <Shadow y={-.02} w={1.6} d={.7} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['national', 'security', 'systems']} at={ws('L04', ['national', 'security', 'systems'])} y={1230} size={44} fill={SUB_LIGHT} />
      <Say T={T} words={['switch', 'to', 'post-quantum']} at={ws('L04', ['switch', 'to', 'post-quantum'])} y={1310} size={64} fill={INK} />
      <Say T={T} words={['encryption', 'now']} at={ws('L04', ['encryption', 'now'])} y={1395} size={64} fill={INK} />
    </Svg>
  </>;
};

// 07 dark: type only, the calmer half of the same release
const S07: React.FC<P> = ({ T }) => {
  const i = W('L04', 'immediate');
  return <Svg>
    <Say T={T} words={['but', 'said', 'there', 'was']} at={ws('L04', ['but', 'said', 'there', 'was'])} y={880} size={56} fill={SUB_DARK} />
    <g transform={`translate(540 990) scale(${bump(T, i, .06)}) translate(-540 -990)`}>
      <Say T={T} words={['no', 'immediate,']} at={ws('L04', ['no', 'immediate'])} y={1000} size={84} fill={PAPER} />
      <Say T={T} words={['widespread', 'threat']} at={ws('L04', ['widespread', 'threat'])} y={1100} size={84} fill={PAPER} />
    </g>
  </Svg>;
};

// 08 light: the token stands before a glass pane; cracks spread on "elliptic", the token tips on "sold"
const S08: React.FC<P> = ({ T, t, d }) => {
  const e = W('L05', 'elliptic'), s = W('L05', 'sold');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[.25, 1.05, -.8]} rotation={[0, -.25, 0]} scale={pop(T, e - .4)}><CrackPane size={.62} glow={0} progress={eo(seg(T, e - .05, e + 1.2))} /></group>
      <group position={[-.35, lerp(.85, .55, eio(seg(T, s, s + .5))) + bob(t, .03), .5]} rotation={[0, .4 + t * .2, lerp(0, -.5, eio(seg(T, s, s + .5)))]} scale={pop(T, W('L05', 'bitcoin') - .1)}><HexBitcoin size={.3} glow={0} progress={0} /></group>
      <Shadow y={-.02} w={1.8} d={1} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['elliptic', 'curves']} at={ws('L05', ['elliptic', 'curves'])} y={1300} size={76} fill={INK} />
      <Say T={T} words={['so', 'traders', 'sold']} at={ws('L05', ['so', 'traders', 'sold'])} y={1395} size={60} fill={INK} />
    </Svg>
  </>;
};

// 09 dark: the price line draws down to its low while $50,000 lands on "below"
const S09: React.FC<P> = ({ T, t, d }) => {
  const b = W('L06', 'below'), fr = W('L06', 'friday'), s = W('L06', 'since');
  return <>
    <Studio dark cam={[0, 1.5, lerp(9.0, 8.7, eio(seg(t, 0, d)))]} target={[0, .85, 0]}>
      <group position={[0, .1, 0]} rotation={[.05, -.12, 0]} scale={pop(T, W('L06', 'bitcoin') - .1)}><PriceSlide size={.62} glow={0} progress={lerp(.05, .6, eio(seg(T, W('L06', 'fell'), s + .3)))} /></group>
      <Shadow y={-.02} w={2.2} d={.7} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={330} label="FRIDAY" k={seg(T, fr - .1, fr + .25)} size={36} />
      <Txt y={1280} f={F.sans(44, 600)} fill={SUB_DARK} o={eo(seg(T, b - .2, b + .1))}>below</Txt>
      <g transform={`translate(540 1360) scale(${bump(T, W('L06', '50,000'), .1)}) translate(-540 -1360)`}><Txt y={1390} f={F.sans(120, 700)} fill={PAPER} o={eo(seg(T, W('L06', '50,000') - .1, W('L06', '50,000') + .2))}>$50,000</Txt></g>
      <Txt y={1470} f={F.sans(40, 600)} fill={SUB_DARK} o={eo(seg(T, W('L06', 'first') - .1, W('L06', 'first') + .2))}>first time since 2024</Txt>
    </Svg>
  </>;
};

// 10 light: the fund jar drains while $9 billion counts in
const S10: React.FC<P> = ({ T, t, d }) => {
  const n = W('L07', '9'), r = W('L07', 'record');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, .05, 0]} rotation={[0, -.3 + t * .06, 0]} scale={pop(T, W('L07', 'holders') - .1) * bump(T, r, .06)}><FundJar size={.5} glow={T >= r ? 1 : 0} progress={eio(seg(T, W('L07', 'locked'), W('L07', 'days') + .3))} /></group>
      <Shadow y={-.02} w={1.3} d={1.1} opacity={.3} />
    </Studio>
    <Svg>
      <Txt y={1300} f={F.sans(104, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>{`$${Math.max(1, Math.round(lerp(1, 9, eo(seg(T, n - .1, W('L07', 'losses'))))))} billion`}</Txt>
      <Txt y={1380} f={F.sans(44, 600)} fill={INK} o={eo(seg(T, W('L07', 'two') - .1, W('L07', 'two') + .2))}>in losses in two days, a record</Txt>
      <Txt y={1440} f={F.sans(28, 500)} fill={SUB_LIGHT} o={eo(seg(T, r - .1, r + .2))}>realized losses, per Glassnode</Txt>
    </Svg>
  </>;
};

// 11 dark: an old chest opens on "moved"; the counts land on their words
const S11: React.FC<P> = ({ T, t, d }) => {
  const f = W('L08', 'four'), y = W('L08', '17'), m = W('L08', 'moved'), n = W('L08', '50');
  const row = (x: number, a: number, big: string, small: string) => <g opacity={eo(seg(T, a - .1, a + .2))} transform={`translate(0 ${(1 - eo(seg(T, a - .1, a + .25))) * 20})`}>
    <text x={x} y={1330} textAnchor="middle" fill={PAPER} style={F.sans(84, 700)}>{big}</text>
    <text x={x} y={1385} textAnchor="middle" fill={SUB_DARK} style={F.sans(32, 600)}>{small}</text></g>;
  return <>
    <Studio dark cam={[.8, 2.2, lerp(9.2, 8.8, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.35 + t * .04, 0]} scale={pop(T, f - .2) * bump(T, m, .06)}><AntiqueChest size={.55} glow={T >= m ? 1 : 0} progress={eio(seg(T, m - .1, m + .7))} /></group>
      <Shadow y={-.02} w={1.6} d={1.1} opacity={.4} />
    </Studio>
    <Svg>
      {row(250, f, '4', 'wallets')}
      {row(540, y, '17', 'years untouched')}
      {row(830, n, '50', 'BTC each')}
      <Txt y={1470} f={F.sans(40, 600)} fill={PAPER} o={eo(seg(T, W('L08', 'newer') - .1, W('L08', 'newer') + .2))}>to newer address formats</Txt>
    </Svg>
  </>;
};

// 12 light: type only
const S12: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['That', 'proves', 'no', 'attack,']} at={ws('L09', ['that', 'proves', 'no', 'attack'])} y={930} size={68} fill={INK} />
  <Say T={T} words={['but', 'it', 'added', 'to', 'the', 'fear.']} at={ws('L09', ['but', 'it', 'added', 'to', 'the', 'fear'])} y={1030} size={60} fill={SUB_LIGHT} />
</Svg>;

// 13 dark: two flasks, one per lab, light up as each name is spoken; names in type only
const S13: React.FC<P> = ({ T, t, d }) => {
  const s = W('L10', 'saturday'), a = W('L10', 'anthropic'), o = W('L10', 'openai'), u = W('L10', 'testing');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .9, 0]}>
      <group position={[-1.05, .05, 0]} scale={pop(T, a - .25) * bump(T, a, .08)}><LabFlask size={.46} glow={T >= a ? 1 : 0} progress={t * .7} /></group>
      <group position={[1.05, .05, 0]} scale={pop(T, o - .25) * bump(T, o, .08)}><LabFlask size={.46} glow={T >= o ? 1 : 0} progress={t * .7 + .4} /></group>
      <Shadow y={-.02} w={3} d={.9} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={330} label="SATURDAY" k={seg(T, s - .1, s + .25)} size={36} />
      <Txt x={300} y={1290} f={F.sans(56, 700)} fill={PAPER} o={eo(seg(T, a - .1, a + .2))}>Anthropic</Txt>
      <Txt x={780} y={1290} f={F.sans(56, 700)} fill={PAPER} o={eo(seg(T, o - .1, o + .2))}>OpenAI</Txt>
      <Say T={T} words={['found', 'the', 'weaknesses']} at={ws('L10', ['found', 'the', 'weaknesses'])} y={1385} size={56} fill={PAPER} />
      <Say T={T} words={['while', 'testing', 'unreleased', 'models']} at={ws('L10', ['while', 'testing', 'unreleased', 'models'])} y={1455} size={44} fill={SUB_DARK} />
    </Svg>
  </>;
};

// 14 light: the glass dome lowers over the cipher lock on "do not affect": the post-quantum standards hold
const S14: React.FC<P> = ({ T, t, d }) => {
  const n = W('L11', 'not'), s = W('L11', 'standards');
  return <>
    <Studio cam={[.6, 2.0, lerp(9.0, 8.6, eio(seg(t, 0, d)))]} target={[0, .7, 0]}>
      <group position={[0, .05, 0]} rotation={[0, -.3 + t * .05, 0]} scale={pop(T, W('L11', 'flaws') - .2) * bump(T, s, .05)}><ShieldDome size={.55} glow={T >= s ? 1 : 0} progress={eio(seg(T, n, n + .7))}>
        <group position={[0, .55, 0]}><CipherLock size={.3} progress={0} spin={t * .6} /></group></ShieldDome></group>
      <Shadow y={-.02} w={1.6} d={1.6} opacity={.3} />
    </Studio>
    <Svg>
      <Say T={T} words={['do', 'not', 'affect']} at={ws('L11', ['do', 'not', 'affect'])} y={1280} size={64} fill={INK} />
      <Say T={T} words={["NIST's", 'post-quantum', 'standards']} at={ws('L11', ["nist's", 'post-quantum', 'standards'])} y={1365} size={56} fill={INK} />
      <Txt y={1440} f={F.sans(38, 600)} fill={SUB_LIGHT} o={eo(seg(T, W('L11', 'immediate') - .1, W('L11', 'immediate') + .2))}>not an immediate threat to the public</Txt>
    </Svg>
  </>;
};

// 15 dark: type only, the open question
const S15: React.FC<P> = ({ T }) => {
  const w = W('L12', 'which');
  return <Svg>
    <Say T={T} words={['They', 'did', 'not', 'say']} at={ws('L12', ['they', 'did', 'not', 'say'])} y={900} size={60} fill={SUB_DARK} />
    <g transform={`translate(540 1000) scale(${bump(T, w, .06)}) translate(-540 -1000)`}>
      <Say T={T} words={['which', 'systems']} at={ws('L12', ['which', 'systems'])} y={1010} size={88} fill={PAPER} />
      <Say T={T} words={['are', 'affected.']} at={ws('L12', ['are', 'affected'])} y={1110} size={88} fill={PAPER} />
    </g>
  </Svg>;
};

// 16 light: the spring rebounds the token on "climbed"; it settles lower than its old height
const S16: React.FC<P> = ({ T, t, d }) => {
  const c = W('L13', 'climbed'), n = W('L13', '45,000'), w = W('L13', 'down');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .9, 0]}>
      <group position={[0, 0, 0]} rotation={[0, -.3 + t * .05, 0]} scale={pop(T, W('L13', 'bitcoin') - .1)}><ReboundSpring size={.55} glow={T >= n ? 1 : 0} progress={eo(seg(T, c - .4, c + 1.4))}>
        <group position={[0, .55, 0]} rotation={[0, t * .4, 0]}><HexBitcoin size={.42} progress={0} /></group></ReboundSpring></group>
      <Shadow y={-.02} w={1.2} d={1} opacity={.3} />
    </Studio>
    <Svg>
      <Txt y={1260} f={F.sans(44, 600)} fill={SUB_LIGHT} o={eo(seg(T, W('L13', 'back') - .1, W('L13', 'back') + .2))}>back above</Txt>
      <g transform={`translate(540 1330) scale(${bump(T, n, .1)}) translate(-540 -1330)`}><Txt y={1360} f={F.sans(112, 700)} fill={INK} o={eo(seg(T, n - .1, n + .2))}>$45,000</Txt></g>
      <Txt y={1445} f={F.sans(44, 600)} fill={INK} o={eo(seg(T, w - .1, w + .2))}>still down 23% on the week</Txt>
    </Svg>
  </>;
};

// 17 dark: two gears slide together on "moving"
const S17: React.FC<P> = ({ T, t, d }) => {
  const m = W('L14', 'moving'), b = W('L14', 'backed'), q = W('L14', 'post-quantum');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.8)} target={[0, .95, 0]}>
      <group position={[-.1, .05, 0]} rotation={[0, -.2 + t * .03, 0]} scale={pop(T, W('L14', 'crypto') - .1) * bump(T, q, .05)}><GearPair size={.55} glow={T >= q ? 1 : 0} progress={eio(seg(T, m - .2, m + .6))} spin={Math.max(0, T - m) * 1.1} /></group>
      <Shadow y={-.02} w={1.8} d={.7} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={["Ethereum's", 'client', 'teams']} at={ws('L14', ["ethereum's", 'client', 'teams'])} y={1270} size={60} fill={PAPER} />
      <Say T={T} words={['backed', 'dropping', 'a', 'planned', 'feature']} at={ws('L14', ['backed', 'dropping', 'a', 'planned', 'feature'])} y={1350} size={52} fill={PAPER} />
      <Say T={T} words={['to', 'focus', 'on', 'post-quantum', 'work']} at={ws('L14', ['to', 'focus', 'on', 'post-quantum', 'work'])} y={1425} size={52} fill={PAPER} />
      <Txt y={1490} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, b - .1, b + .2))}>FOCIL, backed by all 6 execution-client teams</Txt>
    </Svg>
  </>;
};

// 18 light: the rate gauge's needle swings on "decision"
const S18: React.FC<P> = ({ T, t, d }) => {
  const dc = W('L15', 'decision'), dm = W('L15', 'december'), s = W('L15', 'systems');
  return <>
    <Studio cam={push(t, d, 9.0, 8.6)} target={[0, .8, 0]}>
      <group position={[0, .05, 0]} rotation={[0, -.15 + bob(t, .03, 1), 0]} scale={pop(T, W('L15', 'watch') - .1)}><RateGauge size={.6} glow={T >= dc ? 1 : 0} progress={lerp(.2, .5, eio(seg(T, dc - .1, dc + .6))) + bob(t, .03, 2.5)} /></group>
      <Shadow y={-.02} w={1.6} d={.6} opacity={.3} />
    </Studio>
    <Svg>
      <Pill y={330} label="DEC 9" k={seg(T, dm - .1, dm + .25)} size={36} />
      <Say T={T} words={['Watch', 'the', "Fed's"]} at={ws('L15', ['watch', 'the', "fed's"])} y={1270} size={60} fill={INK} />
      <Say T={T} words={['rate', 'decision']} at={ws('L15', ['rate', 'decision'])} y={1355} size={76} fill={INK} />
      <Txt y={1440} f={F.sans(40, 600)} fill={SUB_LIGHT} o={eo(seg(T, s - .3, s))}>and which systems are affected</Txt>
    </Svg>
  </>;
};

// 19 dark: disclaimer
const S19: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Figures', 'are', 'estimates.']} at={ws('L19', ['figures', 'are', 'estimates'])} y={930} size={60} fill={PAPER} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L19', ['not', 'financial', 'advice'])} y={1020} size={60} fill={PAPER} />
</Svg>;

// 20 light: call to action: the token under the dome, ring lit
const S20: React.FC<P> = ({ T, t }) => {
  const f = W('L20', 'follow');
  return <>
    <Studio cam={[.6, 2.0, lerp(9.0, 8.7, eio(seg(t, 0, 3)))]} target={[0, .75, 0]}>
      <group position={[0, .1, 0]} rotation={[0, -.3 + t * .1, 0]} scale={bump(T, f, .05)}><ShieldDome size={.5} glow={T >= f ? 1 : 0} progress={1}>
        <group position={[0, .55, 0]} rotation={[0, t * .3, 0]}><HexBitcoin size={.35} glow={T >= f ? 1 : 0} progress={0} /></group></ShieldDome></group>
      <Shadow y={-.02} w={1.5} d={1.5} opacity={.3} />
    </Studio>
    <Svg>
      <Txt y={1240} f={F.sans(72, 700)} fill={INK} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1340} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'warning') - .3, dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02b') - .1, dark: false, C: S04 },
  { id: 'S05', at: cut('L03'), dark: true, C: S05 },
  { id: 'S06', at: cut('L04'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04', 'but'), dark: true, C: S07 },
  { id: 'S08', at: cut('L05'), dark: false, C: S08 },
  { id: 'S09', at: cut('L06'), dark: true, C: S09 },
  { id: 'S10', at: cut('L07'), dark: false, C: S10 },
  { id: 'S11', at: cut('L08'), dark: true, C: S11 },
  { id: 'S12', at: cut('L09'), dark: false, C: S12 },
  { id: 'S13', at: cut('L10'), dark: true, C: S13 },
  { id: 'S14', at: cut('L11'), dark: false, C: S14 },
  { id: 'S15', at: cut('L12'), dark: true, C: S15 },
  { id: 'S16', at: cut('L13'), dark: false, C: S16 },
  { id: 'S17', at: cut('L14'), dark: true, C: S17 },
  { id: 'S18', at: cut('L15'), dark: false, C: S18 },
  { id: 'S19', at: cut('L19'), dark: true, C: S19 },
  { id: 'S20', at: cut('L20'), dark: false, C: S20, mark: false },
];
