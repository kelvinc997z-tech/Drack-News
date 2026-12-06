// Episode 5 shots: what Black IntelliSense does, from the company's own website. One visual idea per shot, cut on a spoken
// word, light and dark studios alternating. Each shot gets T (film seconds), t (seconds since its own cut) and d (shot
// length). Beats use W(line, word). The metaphor: a bell on a shop counter is OTC; a price tag is a quote.
import React from 'react';
import { Stage as Studio, Shadow, push, ChatBubble, DeskBell, ShopCounter, Funnel, PriceTag, BillStack, Token, Receipt, ChainLinks, BalanceScale, EmptyBox, IdBadge, Clipboard, Institution, Globe, Binoculars, LogoTile, CryptoCoin, CandleScreen, HardwareWallet } from '../src/three';
import { INK, PAPER, SUB_LIGHT, SUB_DARK, F, Txt, Say, Pill, Svg, seg, lerp, eo, eio, W, ws, cut, type Shot, type ShotProps as P } from '../src/kit';

// 01 dark: cold open: three crypto coins (Bitcoin, Ethereum, a dollar stablecoin) turn in, then the city and the market
const S01: React.FC<P> = ({ T, t, d }) => {
  const o = W('L01', 'otc');
  const coins: ['btc' | 'eth' | 'usd', number, number][] = [['btc', -.68, .15], ['usd', 0, 0], ['eth', .68, .3]];
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      {coins.map(([v, x, ph], i) => <group key={v} position={[x, 1.0 + .04 * Math.sin(t * 2 + i), -Math.abs(x) * .3]} scale={eo(seg(T, o - .3 + i * .12, o + i * .12 + .2)) + .001}>
        <CryptoCoin size={.26} variant={v} progress={-.1 + x * -.08 + Math.sin(t * .8 + ph) * .04} /></group>)}
    </Studio>
    <Svg>
      <Pill y={1120} label="JAKARTA" k={seg(T, W('L01', 'jakarta'), W('L01', 'jakarta') + .3)} size={36} />
      <Say T={T} words={['OTC', 'crypto']} at={ws('L01', ['otc', 'crypto'])} y={1270} size={100} fill={PAPER} />
      <Say T={T} words={['trading']} at={[W('L01', 'trading')]} y={1380} size={100} fill={PAPER} />
    </Svg>
  </>;
};

// 02 light: three chat bubbles, typing; they shrink away after "chats"
const S02: React.FC<P> = ({ T, t, d }) => {
  const c = W('L01', 'chats'), k = 1 - eio(seg(T, c + .3, c + 1.0));
  const B: [number, number, number][] = [[-.55, 1.05, 0], [.5, .62, .1], [-.3, .2, .2]];
  return <>
    <Studio cam={push(t, d)} target={[0, .6, 0]}>
      {B.map(([x, y, z], i) => <group key={i} position={[x, y, z]} rotation={[0, -x * .4, 0]} scale={k + .001}><ChatBubble size={.28} progress={(t * 1.2 + i * .3) % 1.3} /></group>)}
    </Studio>
    <Svg>
      <Say T={T} words={['out', 'of', 'group', 'chats']} at={ws('L01', ['out', 'of', 'group', 'chats'])} y={1340} size={72} fill={INK} />
    </Svg>
  </>;
};

// 03 dark: the company's own favicon on a tile turns in, then the name and the start date
const S03: React.FC<P> = ({ T, t, d }) => {
  const b = W('L02', 'black');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, .95, 0]} rotation={[0, lerp(-.9, -.15, eo(seg(t, 0, 1.0))) + t * .03, 0]} scale={eo(seg(T, b - .1, b + .35)) + .001}><LogoTile size={.36} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Black']} at={[b]} y={1200} size={110} fill={PAPER} />
      <Say T={T} words={['IntelliSense']} at={[W('L02', 'intellisense')]} y={1320} size={110} fill={PAPER} />
      <Pill y={1440} label="SINCE MARCH 2026" k={seg(T, W('L02', 'march'), W('L02', 'march') + .3)} size={36} />
    </Svg>
  </>;
};

// 04 light: type-only beat
const S04: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Let', 'us', 'explain.']} at={ws('L02b', ['let', 'us', 'explain'])} y={980} size={72} fill={INK} />
</Svg>;

// 05 dark: over the counter: the bell on the counter rings on "counter"
const S05: React.FC<P> = ({ T, t, d }) => {
  const o = W('L03', 'otc'), c = W('L03', 'counter'), ring = Math.sin(Math.PI * seg(T, c - .1, c + .3));
  return <>
    <Studio dark cam={push(t, d, 9.4, 8.8, 2.6)} target={[0, .7, 0]}>
      <group position={[0, .5, 0]} rotation={[0, -.25, 0]}><ShopCounter size={.38} glow={T >= c ? 1 : 0} />
        <group position={[.1, .53, .1]}><DeskBell size={.27} progress={ring} /></group></group>
      <Shadow y={.48} w={2.2} d={1.1} opacity={.5} />
    </Studio>
    <Svg>
      <Txt y={1310} f={F.sans(110, 700)} fill={PAPER} o={eo(seg(T, o - .1, o + .2))}>OTC</Txt>
      <Say T={T} words={['over', 'the', 'counter']} at={ws('L03', ['over', 'the', 'counter'])} y={1400} size={56} fill={PAPER} />
    </Svg>
  </>;
};

// 06 light: type-only: the definition
const S06: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['A', 'large', 'trade']} at={ws('L03', ['a', 'large', 'trade'])} y={900} size={76} fill={INK} />
  <Say T={T} words={['directly', 'between']} at={ws('L03', ['directly', 'between'])} y={1000} size={76} fill={INK} />
  <Say T={T} words={['two', 'firms']} at={ws('L03', ['two', 'firms'])} y={1100} size={76} fill={INK} />
</Svg>;

// 07 dark: deals still done by hand: one big chat bubble, typing
const S07: React.FC<P> = ({ T, t, d }) => {
  const h = W('L04', 'hand');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .95, 0]} rotation={[0, .25 - t * .06, 0]}><ChatBubble size={.36} progress={(t * 1.1) % 1.3} /></group>
      <group position={[-.74, .5, .2]} scale={eo(seg(T, W('L04', 'crypto-to-fiat') - .1, W('L04', 'crypto-to-fiat') + .3)) + .001}><CryptoCoin size={.2} variant="btc" progress={.06 + t * .03} /></group>
      <group position={[.6, .2, .2]} rotation={[0, -.4, 0]} scale={eo(seg(T, W('L04', 'crypto-to-fiat') + .2, W('L04', 'crypto-to-fiat') + .6)) + .001}><BillStack size={.26} /></group>
      <Shadow y={-.02} w={2.4} d={1.0} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['still', 'deal', 'by', 'hand']} at={ws('L04', ['still', 'deal', 'by', 'hand'])} y={1300} size={72} fill={PAPER} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L04', 'desks'), W('L04', 'desks') + .3))}>crypto-to-fiat desks, over chat</Txt>
      <Txt y={1420} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, h + .1, h + .4))}>as the company describes them</Txt>
    </Svg>
  </>;
};

// 08 light: product one, type-only
const S08: React.FC<P> = ({ T }) => <Svg>
  <Pill y={800} label="PRODUCT ONE" k={seg(T, W('L06', 'first'), W('L06', 'first') + .3)} size={36} />
  <Say T={T} words={['Sense50']} at={[W('L06', 'sense50')]} y={1010} size={130} fill={INK} />
</Svg>;

// 09 dark: many feeds into one funnel, one drop out, lit on "one"
const S09: React.FC<P> = ({ T, t, d }) => {
  const o = W('L06', 'one');
  return <>
    <Studio dark cam={push(t, d, 9.2, 8.6, 1.8)} target={[0, .6, 0]}>
      <group position={[0, .75, 0]}><Funnel size={.4} progress={t * .55 + .01} glow={T >= o ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['several', 'feeds']} at={ws('L06', ['several', 'feeds'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['one', 'reference', 'price']} at={ws('L06', ['one', 'reference', 'price'])} y={1385} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 10 light: the price tag: the margin is added, the outline lights on "firm"
const S10: React.FC<P> = ({ T, t, d }) => {
  const f = W('L07', 'firm');
  return <>
    <Studio cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .72, 0]} rotation={[0, .2 - t * .05, 0]}><PriceTag size={.5} glow={T >= f ? 1 : 0} progress={T < f ? Math.sin(t * 2.4) * .5 * (1 - seg(T, f - .6, f)) : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['+', 'margin']} at={[W('L07', 'adds'), W('L07', 'margin')]} y={1300} size={64} fill={INK} />
      <Say T={T} words={['firm', 'quote']} at={ws('L07', ['firm', 'quote'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 11 dark: fiat arrives: the stack of notes builds up
const S11: React.FC<P> = ({ T, t, d }) => {
  const f = W('L08', 'fiat'), m = W('L08', 'matches');
  return <>
    <Studio dark cam={push(t, d, 9, 8.5, 3.0)} target={[0, .25, 0]}>
      <group position={[0, .05, 0]} rotation={[0, .4 + t * .05, 0]}><BillStack size={.55} progress={eo(seg(T, f, W('L08', 'arrives') + .6))} glow={T >= m ? 1 : 0} /></group>
      <Shadow y={-.02} w={1.8} d={1.4} opacity={.55} />
    </Studio>
    <Svg>
      <Say T={T} words={['Fiat', 'arrives']} at={ws('L08', ['fiat', 'arrives'])} y={1300} size={72} fill={PAPER} />
      <Say T={T} words={['matched', 'to', 'the', 'ticket']} at={[m, W('L08', 'the'), W('L08', 'payment'), W('L08', 'payment') + .2]} y={1385} size={56} fill={PAPER} />
    </Svg>
  </>;
};

// 12 light: a dollar stablecoin rises out of the desk's hardware wallet on "releases", its rim lit
const S12: React.FC<P> = ({ T, t, d }) => {
  const r = W('L08', 'releases');
  return <>
    <Studio cam={push(t, d, 9, 8.5, 2.6)} target={[0, .5, 0]}>
      <group position={[0, lerp(.25, .95, eo(seg(T, r, r + .7))), 0]} scale={eo(seg(T, r - .1, r + .3)) + .001}><CryptoCoin size={.34} variant="usd" glow={1} progress={.1 + t * .1} /></group>
      <group position={[0, .05, .1]} rotation={[0, .35, 0]}><HardwareWallet size={.38} glow={T >= r ? 1 : 0} /></group>
      <Shadow y={-.01} w={1.6} d={1.0} opacity={.45} />
    </Studio>
    <Svg>
      <Say T={T} words={['Stablecoins']} at={[W('L08', 'stablecoins')]} y={1300} size={72} fill={INK} />
      <Txt y={1375} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L08', 'wallet'), W('L08', 'wallet') + .3))}>released from the desk's own wallet</Txt>
    </Svg>
  </>;
};

// 13 dark: product two: the trading screen
const S13: React.FC<P> = ({ T, t, d }) => {
  const i = W('L09', 'intellitrade');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, -.05, 0]} rotation={[0, .3 - t * .07, 0]}><CandleScreen size={.45} progress={eio(seg(T, W('L09', 'trading') - .2, W('L09', 'screen') + .8))} glow={T >= W('L09', 'brokers') ? 1 : 0} /></group>
      <Shadow y={-.04} w={1.4} d={1.0} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={560} label="PRODUCT TWO" k={seg(T, W('L09', 'second'), W('L09', 'second') + .3)} size={36} />
      <Say T={T} words={['IntelliTrade']} at={[i]} y={1300} size={84} fill={PAPER} />
      <Txt y={1370} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L09', 'desks'), W('L09', 'desks') + .3))}>a trading screen for desks and brokers</Txt>
    </Svg>
  </>;
};

// 14 light: four quotes side by side, as four price tags; the best one lights on "side"
const S14: React.FC<P> = ({ T, t, d }) => {
  const q = W('L10', 'quotes'), s = W('L10', 'side');
  return <>
    <Studio cam={push(t, d, 9.6, 9.1)} target={[0, .6, 0]}>
      {[0, 1, 2, 3].map(i => <group key={i} position={[(i - 1.5) * .56, .72, 0]} scale={eo(seg(T, q + i * .12, q + i * .12 + .35)) + .001}>
        <group rotation={[0, 0, -Math.PI / 2]}><PriceTag size={.29} glow={T >= s && i === 2 ? 1 : 0} progress={Math.sin(t * 2 + i) * .2} /></group></group>)}
    </Studio>
    <Svg>
      <Txt y={1230} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L10', 'provider'), W('L10', 'provider') + .3))}>every provider, the same ticket</Txt>
      <Say T={T} words={['side', 'by', 'side']} at={ws('L10', ['side', 'by', 'side'])} y={1330} size={80} fill={INK} />
    </Svg>
  </>;
};

// 15 dark: type-only: the money goes straight to the provider
const S15: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['The', 'buyer', 'pays']} at={ws('L11', ['the', 'buyer', 'pays'])} y={900} size={76} fill={PAPER} />
  <Say T={T} words={['the', 'provider']} at={[W('L11', 'pays') + .3, W('L11', 'provider')]} y={1000} size={76} fill={PAPER} />
  <Say T={T} words={['directly']} at={[W('L11', 'directly')]} y={1100} size={76} fill={PAPER} />
</Svg>;

// 16 light: the receipt feeds up; the check lights on "asset"
const S16: React.FC<P> = ({ T, t, d }) => {
  const u = W('L11', 'uploads'), a = W('L11', 'asset');
  return <>
    <Studio cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[-.3, -.05, 0]} rotation={[0, .3 - t * .06, 0]}><Receipt size={.44} progress={eo(seg(T, u, W('L11', 'receipt') + .4))} glow={T >= a ? 1 : 0} /></group>
      <group position={[.62, .02, .35]} rotation={[0, -.5, 0]} scale={eo(seg(T, W('L11', 'gets') - .1, W('L11', 'gets') + .3)) + .001}><HardwareWallet size={.2} glow={T >= a ? 1 : 0} /></group>
      <Shadow y={-.04} w={1.2} d={.9} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Uploads', 'the', 'receipt']} at={[W('L11', 'uploads'), W('L11', 'the', 2), W('L11', 'receipt')]} y={1300} size={64} fill={INK} />
      <Say T={T} words={['gets', 'the', 'asset']} at={[W('L11', 'gets'), W('L11', 'the', 3), W('L11', 'asset')]} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 17 dark: the chained log: links light one by one
const S17: React.FC<P> = ({ T, t, d }) => {
  const s = W('L12', 'timestamped');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, .62, 0]} rotation={[.15, .3 - t * .08, 0]}><ChainLinks size={.4} progress={seg(T, s - .2, W('L12', 'logged') + .4)} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Timestamped']} at={[s]} y={1300} size={72} fill={PAPER} />
      <Say T={T} words={['and', 'logged']} at={ws('L12', ['and', 'logged'])} y={1385} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 18 light: the listed price: a small coin against a big block on the balance
const S18: React.FC<P> = ({ T, t, d }) => {
  const c = W('L13', '79'), k = W('L13', '10,000');
  return <>
    <Studio cam={push(t, d, 9.4, 8.9, 2.0)} target={[0, .6, 0]}>
      <group position={[0, .25, 0]} rotation={[0, t * .05, 0]}><BalanceScale size={.38} glow={T >= c ? 1 : 0} progress={eio(seg(T, k, k + .8))} /></group>
      <Shadow y={.27} w={1.3} d={.9} opacity={.4} />
    </Studio>
    <Svg>
      <Pill y={560} label="LISTED PRICE" k={seg(T, W('L13', 'listed'), W('L13', 'listed') + .3)} size={36} />
      <Txt y={1310} f={F.sans(100, 700)} fill={INK} o={eo(seg(T, c - .1, c + .2))}>79¢</Txt>
      <Txt y={1385} f={F.sans(40, 600)} fill={INK} o={eo(seg(T, k - .1, k + .2))}>per $10,000 traded</Txt>
    </Svg>
  </>;
};

// 19 dark: holds no client funds: the box opens and it is empty
const S19: React.FC<P> = ({ T, t, d }) => {
  const h = W('L14', 'holds');
  return <>
    <Studio dark cam={push(t, d, 9, 8.5, 3.2)} target={[0, .3, 0]}>
      <group position={[0, .05, 0]} rotation={[0, .5 + t * .05, 0]}><EmptyBox size={.5} progress={eio(seg(T, h - .3, h + .7))} /></group>
      <Shadow y={-.02} w={1.8} d={1.8} opacity={.55} />
    </Studio>
    <Svg>
      <Say T={T} words={['Never', 'holds']} at={ws('L14', ['never', 'holds'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['client', 'funds']} at={ws('L14', ['client', 'funds'])} y={1385} size={64} fill={PAPER} />
      <Txt y={1450} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, W('L14', 'funds'), W('L14', 'funds') + .3))}>company statement</Txt>
    </Svg>
  </>;
};

// 20 light: type-only: not a counterparty
const S20: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Not', 'a', 'party']} at={ws('L14', ['not', 'a', 'party'])} y={940} size={80} fill={INK} />
  <Say T={T} words={['to', 'trades']} at={ws('L14', ['to', 'trades'])} y={1040} size={80} fill={INK} />
</Svg>;

// 21 dark: no licence: one plain badge, stripe unlit
const S21: React.FC<P> = ({ T, t, d }) => {
  const l = W('L15', 'licence');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .7, 0]} rotation={[0, -.3 + t * .08, 0]}><IdBadge size={.46} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['No', 'financial']} at={ws('L15', ['no', 'financial'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['services', 'licence']} at={ws('L15', ['services', 'licence'])} y={1385} size={64} fill={PAPER} />
      <Txt y={1450} f={F.sans(28, 500)} fill={SUB_DARK} o={eo(seg(T, l + .2, l + .5))}>stated in its terms</Txt>
    </Svg>
  </>;
};

// 22 light: licensed liquidity providers: three badges, stripes lit
const S22: React.FC<P> = ({ T, t, d }) => {
  const l = W('L15', 'licensed');
  return <>
    <Studio cam={push(t, d, 9.6, 9.1)} target={[0, .6, 0]}>
      {[-1, 0, 1].map(i => <group key={i} position={[i * .7, .72, -Math.abs(i) * .15]} rotation={[0, -i * .25, 0]} scale={eo(seg(T, l + (i + 1) * .12, l + (i + 1) * .12 + .35)) + .001}>
        <IdBadge size={.37} glow={T >= W('L15', 'providers') ? 1 : 0} /></group>)}
    </Studio>
    <Svg>
      <Say T={T} words={['Licensed', 'liquidity', 'providers']} at={ws('L15', ['licensed', 'liquidity', 'providers'])} y={1300} size={60} fill={INK} />
      <Txt y={1375} f={F.sans(30, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L15', 'regulated'), W('L15', 'regulated') + .3))}>handle the regulated activity</Txt>
    </Svg>
  </>;
};

// 23 dark: audits in progress: two of four rows ticked
const S23: React.FC<P> = ({ T, t, d }) => {
  const p = W('L16', 'progress');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .7, 0]} rotation={[0, .3 - t * .06, 0]}><Clipboard size={.42} glow={1} progress={.5 * eo(seg(T, W('L16', 'iso'), W('L16', 'soc') + .4))} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['ISO 27001']} at={[W('L16', 'iso')]} y={1290} size={64} fill={PAPER} />
      <Say T={T} words={['SOC 2']} at={[W('L16', 'soc')]} y={1370} size={64} fill={PAPER} />
      <Pill y={1460} label="AUDITS IN PROGRESS" k={seg(T, p - .1, p + .25)} size={34} />
    </Svg>
  </>;
};

// 24 light: institutional and professional clients only
const S24: React.FC<P> = ({ T, t, d }) => {
  const i = W('L17', 'institutional');
  return <>
    <Studio cam={push(t, d, 9.2, 8.7, 2.2)} target={[0, .55, 0]}>
      <group position={[0, -.05, 0]} rotation={[0, .35 - t * .06, 0]}><Institution size={.48} glow={T >= i ? 1 : 0} /></group>
      <Shadow y={-.04} w={2.2} d={1.4} opacity={.4} />
    </Studio>
    <Svg>
      <Say T={T} words={['Institutional', 'and']} at={ws('L17', ['institutional', 'and'])} y={1300} size={64} fill={INK} />
      <Say T={T} words={['professional', 'clients']} at={ws('L17', ['professional', 'clients'])} y={1385} size={64} fill={INK} />
    </Svg>
  </>;
};

// 25 dark: 15 markets: pins land on the globe
const S25: React.FC<P> = ({ T, t, d }) => {
  const n = W('L18', '15');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .6, 0]}>
      <group position={[0, .78, 0]}><Globe size={.46} glow={1} spin={t * .35} progress={eo(seg(T, n - .1, n + .9))} /></group>
    </Studio>
    <Svg>
      <Txt y={1320} f={F.sans(96, 700)} fill={PAPER} o={eo(seg(T, n - .1, n + .2))}>15 markets</Txt>
      <Txt y={1390} f={F.sans(30, 500)} fill={SUB_DARK} o={eo(seg(T, W('L18', 'markets'), W('L18', 'markets') + .3))}>the company's own figure</Txt>
    </Svg>
  </>;
};

// 26 light: type-only: nobody named
const S26: React.FC<P> = ({ T }) => <Svg>
  <Txt y={840} f={F.sans(32, 500)} fill={SUB_LIGHT} o={eo(seg(T, W('L18', 'site'), W('L18', 'site') + .3))}>on its website</Txt>
  <Say T={T} words={['No', 'providers']} at={ws('L18', ['no', 'providers'])} y={960} size={80} fill={INK} />
  <Say T={T} words={['or', 'clients', 'named']} at={[W('L18', 'or'), W('L18', 'clients'), W('L18', 'clients') + .25]} y={1060} size={80} fill={INK} />
</Svg>;

// 27 dark: what to watch: the binoculars turn to the camera, lenses lit
const S27: React.FC<P> = ({ T, t, d }) => {
  const w = W('L19', 'watch');
  return <>
    <Studio dark cam={push(t, d)} target={[0, .55, 0]}>
      <group position={[0, .65, 0]} rotation={[.1, lerp(.9, .2, eio(seg(t, 0, 1.2))), 0]}><Binoculars size={.42} glow={T >= w + .3 ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Say T={T} words={['Named', 'partners']} at={ws('L19', ['named', 'partners'])} y={1300} size={64} fill={PAPER} />
      <Say T={T} words={['finished', 'audit', 'reports']} at={ws('L19', ['finished', 'audit', 'reports'])} y={1385} size={64} fill={PAPER} />
    </Svg>
  </>;
};

// 28 light: disclaimer
const S28: React.FC<P> = ({ T }) => <Svg>
  <Say T={T} words={['Based', 'on', 'the']} at={ws('L20', ['based', 'on', 'the'])} y={890} size={60} fill={INK} />
  <Say T={T} words={["company's", 'website.']} at={ws('L20', ["company's", 'website'])} y={980} size={60} fill={INK} />
  <Say T={T} words={['Not', 'financial', 'advice.']} at={ws('L20', ['not', 'financial', 'advice'])} y={1070} size={60} fill={INK} />
</Svg>;

// 29 dark: call to action: the bell on the counter rings on "Follow"
const S29: React.FC<P> = ({ T, t }) => {
  const f = W('L21', 'follow'), ring = Math.sin(Math.PI * seg(T, f - .1, f + .3));
  return <>
    <Studio dark cam={[0, 2.2, lerp(9.4, 9.0, eio(seg(t, 0, 4)))]} target={[0, .7, 0]}>
      <group position={[0, .62, 0]} rotation={[0, -.2, 0]}><ShopCounter size={.32} glow={1} />
        <group position={[0, .45, .1]}><DeskBell size={.23} progress={ring} glow={1} /></group></group>
    </Studio>
    <Svg>
      <Txt y={1200} f={F.sans(72, 700)} fill={PAPER} o={eo(seg(T, f - .1, f + .25))}>DRACK News</Txt>
      <Pill y={1320} label="FOLLOW DRACK NEWS" k={seg(T, f, f + .35)} size={36} />
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L01', 'out'), dark: false, C: S02 },
  { id: 'S03', at: cut('L02'), dark: true, C: S03 },
  { id: 'S04', at: cut('L02b') - .1, dark: false, C: S04 },   // 0.1 s early keeps S04 over 1.26 s long
  { id: 'S05', at: cut('L03'), dark: true, C: S05 },
  { id: 'S06', at: cut('L03', 'a'), dark: false, C: S06 },
  { id: 'S07', at: cut('L04'), dark: true, C: S07 },
  { id: 'S08', at: cut('L06'), dark: false, C: S08 },
  { id: 'S09', at: cut('L06', 'turns'), dark: true, C: S09 },
  { id: 'S10', at: cut('L07'), dark: false, C: S10 },
  { id: 'S11', at: cut('L08'), dark: true, C: S11 },
  { id: 'S12', at: cut('L08', 'releases'), dark: false, C: S12 },
  { id: 'S13', at: cut('L09'), dark: true, C: S13 },
  { id: 'S14', at: cut('L10'), dark: false, C: S14 },
  { id: 'S15', at: cut('L11'), dark: true, C: S15 },
  { id: 'S16', at: cut('L11', 'uploads'), dark: false, C: S16 },
  { id: 'S17', at: cut('L12'), dark: true, C: S17 },
  { id: 'S18', at: cut('L13'), dark: false, C: S18 },
  { id: 'S19', at: cut('L14'), dark: true, C: S19 },
  { id: 'S20', at: cut('L14', 'not'), dark: false, C: S20 },
  { id: 'S21', at: cut('L15'), dark: true, C: S21 },
  { id: 'S22', at: cut('L15', 'licensed'), dark: false, C: S22 },
  { id: 'S23', at: cut('L16'), dark: true, C: S23 },
  { id: 'S24', at: cut('L17'), dark: false, C: S24 },
  { id: 'S25', at: cut('L18'), dark: true, C: S25 },
  { id: 'S26', at: cut('L18', 'but'), dark: false, C: S26 },
  { id: 'S27', at: cut('L19'), dark: true, C: S27 },
  { id: 'S28', at: cut('L20'), dark: false, C: S28 },
  { id: 'S29', at: cut('L21'), dark: true, C: S29, mark: false },
];
