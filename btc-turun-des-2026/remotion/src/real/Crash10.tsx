// 10 · "Lalu dilaporkan flash crash: dari 48.100 ke 42.000 dolar dalam 35 menit."
// The real chart zooms from Friday afternoon into 21:45–23:45 UTC and turns into 15-minute candles. The three crash bars
// (22:30, 22:45, 23:00) get their real lows on the beats; the reported figures stay on the flap boards, labelled DILAPORKAN.
import React from 'react';
import { BARS, idx, usd, seg, lerp, eo, eio } from './btc';
import { C, FONT, Txt, Eyebrow, Board } from './ui';
import { beat } from './beats';

const X0 = 170, X1 = 930, Y0 = 400, Y1 = 800;
const K0 = idx(4, '22:30'), K1 = idx(4, '22:45'), K2 = idx(4, '23:00');
const CTX = { a: -.5, b: idx(4, '23:45') + .5, p0: 41500, p1: 51800 };            // context: 15:15 → midnight
const ZOOM = { a: idx(4, '21:45') - .5, b: idx(4, '23:45') + .5, p0: 41500, p1: 49000 };

export const Crash10: React.FC<{ t: number }> = ({ t }) => {
  const F1 = beat('10', 'flap', 0), F2 = beat('10', 'flap', 1), CK = beat('10', 'clock');
  const z = eio(seg(t, .2, 1.6));
  const D = { a: lerp(CTX.a, ZOOM.a, z), b: lerp(CTX.b, ZOOM.b, z), p0: lerp(CTX.p0, ZOOM.p0, z), p1: lerp(CTX.p1, ZOOM.p1, z) };
  const x = (i: number) => X0 + (X1 - X0) * (i - D.a) / (D.b - D.a);
  const y = (p: number) => Y1 - (Y1 - Y0) * (p - D.p0) / (D.p1 - D.p0);
  const sp = (X1 - X0) / (D.b - D.a), cw = Math.max(2, sp * .58);
  const lineA = 1 - seg(t, .9, 1.5), candA = seg(t, .9, 1.5);
  const vis = BARS.filter(b => b.i >= Math.floor(D.a) && b.i <= Math.ceil(D.b));
  const lows = [[K0, F1 + .8], [K1, F1 + 2.0], [K2, F2]] as const;               // 47.000 · 44.800 · 42.000 (last on the flap)
  const hl = eo(seg(t, F1, F1 + .3));
  const ck = seg(t, CK, CK + 2.2), mins = Math.floor(ck * 35);
  const tl = eo(seg(t, .05, .3));
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <defs><clipPath id="c10"><rect x={X0 - 4} y={Y0 - 50} width={X1 - X0 + 24} height={Y1 - Y0 + 100} /></clipPath></defs>
    <Eyebrow s="BTC/USDT · JUMAT 4 DES · UTC" t={t} a={.05} />
    {[42000, 44000, 46000, 48000, 50000].map(p => y(p) > Y0 - 5 && y(p) < Y1 + 5 ? <g key={p} opacity={tl}>
      <line x1={X0} x2={X1} y1={y(p)} y2={y(p)} stroke="rgba(244,241,232,.08)" strokeWidth={1} />
      <Txt x={X0 - 14} y={y(p) + 6} f={FONT.mono(18)} fill={C.grey2} anchor="end">{usd(p).slice(1)}</Txt>
    </g> : null)}
    {BARS.filter(b => b.hhmm.endsWith(':00') && x(b.i) > X0 - 10 && x(b.i) < X1 + 10).map(b =>
      <Txt key={b.i} x={x(b.i)} y={Y1 + 40} f={FONT.mono(20)} fill={C.grey2} anchor="middle" opacity={tl * (z > .5 || +b.hhmm.slice(0, 2) % 2 === 0 ? 1 : .0)}>{b.hhmm}</Txt>)}
    <g clipPath="url(#c10)">
      {/* crash window highlight */}
      <rect x={x(K0) - sp / 2} y={Y0 - 20} width={sp * 3} height={Y1 - Y0 + 40} fill="rgba(62,199,240,.10)" opacity={hl} />
      {lineA > 0 && <path opacity={lineA} fill="none" stroke={C.paper} strokeWidth={5} strokeLinejoin="round"
        d={vis.map((b, j) => `${j ? 'L' : 'M'}${x(b.i).toFixed(1)},${y(b.c).toFixed(1)}`).join('')} />}
      {candA > 0 && vis.map(b => {
        const down = b.c < b.o, crash = b.i >= K0 && b.i <= K2;
        const col = crash && hl > 0 ? C.acc : down ? C.accD : C.paper;
        const top = y(Math.max(b.o, b.c)), bot = y(Math.min(b.o, b.c));
        return <g key={b.i} opacity={candA}>
          <line x1={x(b.i)} x2={x(b.i)} y1={y(b.h)} y2={y(b.l)} stroke={col} strokeWidth={3} />
          <rect x={x(b.i) - cw / 2} y={top} width={cw} height={Math.max(2, bot - top)} fill={down ? col : C.ink} stroke={col} strokeWidth={3} />
        </g>;
      })}
      {/* the real lows of the three crash bars, one per beat */}
      {lows.map(([k, a], j) => {
        const kk = eo(seg(t, a, a + .25)); if (kk <= 0) return null; const b = BARS[k];
        return <g key={k} opacity={kk}>
          <circle cx={x(k)} cy={y(b.l)} r={9} fill={j === 2 ? C.acc : C.gold} />
          <Txt x={x(k)} y={y(b.l) + (j === 2 ? 44 : 38)} f={FONT.b8(j === 2 ? 40 : 32)} fill={j === 2 ? C.acc : C.gold} anchor="middle" ls={1}>{usd(b.l)}</Txt>
        </g>;
      })}
      {/* open of the 22:30 bar: where the slide starts */}
      <g opacity={hl}>
        <line x1={x(K0)} x2={x(K0)} y1={y(BARS[K0].h) - 8} y2={y(BARS[K0].h) - 22} stroke={C.paper} strokeWidth={2} />
        <Txt x={x(K0)} y={y(BARS[K0].h) - 30} f={FONT.mono(22)} fill={C.paper} anchor="middle">OPEN {BARS[K0].hhmm} · {usd(BARS[K0].o)}</Txt>
      </g>
    </g>
    <Txt x={60} y={380} f={FONT.mono(20)} fill={C.acc} ls={2} opacity={hl}>DATA 15 MENIT · {BARS[K0].hhmm}–{BARS[K2 + 1].hhmm} UTC</Txt>
    {/* reported figures: flap boards (DILAPORKAN) */}
    <Txt x={60} y={872} f={FONT.mono(22)} fill={C.grey} ls={3} opacity={eo(seg(t, F1 - .3, F1 - .1))}>DILAPORKAN · DARI</Txt>
    <Board x={60} y={884} from={null} to="$48.100" t0={F1} t={t} tw={92} th={112} />
    <Txt x={60} y={1030} f={FONT.mono(22)} fill={C.grey} ls={3} opacity={eo(seg(t, F2 - .4, F2 - .2))}>KE</Txt>
    {t < F2 ? <Board x={60} y={1042} from={null} to="$48.100" t0={F2 - .35} t={t} tw={92} th={112} />
      : <Board x={60} y={1042} from="$48.100" to="$42.000" t0={F2} t={t} tw={92} th={112} />}
    {t >= CK - .3 && <g opacity={eo(seg(t, CK - .3, CK))}>
      <rect x={60} y={1172} width={900} height={100} fill={C.ink2} /><rect x={60} y={1172} width={8} height={100} fill={C.acc} />
      <circle cx={124} cy={1222} r={30} fill="none" stroke={C.paper} strokeWidth={4} />
      <line x1={124} y1={1222} x2={124 + Math.cos(-Math.PI / 2 + ck * Math.PI * 2 * 35 / 60) * 22} y2={1222 + Math.sin(-Math.PI / 2 + ck * Math.PI * 2 * 35 / 60) * 22} stroke={C.paper} strokeWidth={4} strokeLinecap="round" />
      <Txt x={176} y={1212} f={FONT.mono(20)} fill={C.grey} ls={3}>DALAM</Txt>
      <Txt x={176} y={1256} f={FONT.b8(48)} fill={C.white} ls={2}>{String(mins).padStart(2, '0')}:00</Txt>
      {ck >= 1 && <Txt x={940} y={1240} f={FONT.b8(58)} fill={C.acc} anchor="end" ls={3}>35 MENIT</Txt>}
    </g>}
  </svg>;
};
