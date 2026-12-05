// 12 · "Sabtu ini, Bitcoin di kisaran 41 sampai 44 ribu dolar."
// All 96 real 15-minute candles draw in, with the 24-hour high, low and change computed from the data. The narrated range
// is shown as a band labelled KISARAN LAPORAN MEDIA; the real Binance low (≈ $40.833) dips below it and says so.
import React from 'react';
import { BARS, HIGH, LOW, LAST, CHANGE_PCT, MIDNIGHT, usd, pct, dayName, seg, eo } from './btc';
import { C, FONT, Txt, Eyebrow, Board, Chip } from './ui';
import { beat } from './beats';

const N = BARS.length;
const X0 = 170, X1 = 920, Y0 = 540, Y1 = 900, P0 = 40000, P1 = 52000;
const x = (i: number) => X0 + (X1 - X0) * i / (N - 1);
const y = (p: number) => Y1 - (Y1 - Y0) * (p - P0) / (P1 - P0);
const MEDIA = [41400, 44000];                     // reported Saturday range (narration / FACTS.md)

export const Sat12: React.FC<{ t: number }> = ({ t }) => {
  const F1 = beat('12', 'flap', 0), F2 = beat('12', 'flap', 1);
  const u = (N - 1) * seg(t, .1, 1.6);            // bars drawn so far
  const shown = BARS[Math.floor(u)];
  const tl = eo(seg(t, .05, .3));
  const band = eo(seg(t, F1, F1 + .3));
  const cw = (X1 - X0) / (N - 1) * .62;
  const hk = eo(seg(t, .1 + 1.5 * HIGH.i / (N - 1), .35 + 1.5 * HIGH.i / (N - 1)));
  const lk = eo(seg(t, .1 + 1.5 * LOW.i / (N - 1), .35 + 1.5 * LOW.i / (N - 1)));
  const done = u >= N - 1;
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <Eyebrow s="BTC/USDT · 24 JAM · 4–5 DES 2026 · UTC" t={t} a={.05} />
    <g opacity={eo(seg(t, .1, .3))}>
      <Txt x={60} y={414} f={FONT.mono(20)} fill={C.grey} ls={3}>{done ? `TERAKHIR · ${LAST.hhmm} UTC` : `CLOSE · ${dayName(shown)} ${shown.hhmm} UTC`}</Txt>
      <Txt x={60} y={496} f={FONT.b8(84)} fill={C.white} ls={2}>{usd(shown.c)}</Txt>
    </g>
    <Chip x={680} y={442} label={`${pct(CHANGE_PCT)} · 24 JAM`} k={seg(t, 1.6, 1.85)} size={24} />
    {/* Saturday (UTC) shading and the midnight separator */}
    <g opacity={tl}>
      <rect x={x(MIDNIGHT - .5)} y={Y0 - 10} width={X1 - x(MIDNIGHT - .5) + 10} height={Y1 - Y0 + 20} fill="rgba(244,241,232,.035)" />
      <line x1={x(MIDNIGHT - .5)} x2={x(MIDNIGHT - .5)} y1={Y0 - 10} y2={Y1 + 10} stroke={C.line} strokeWidth={2} strokeDasharray="6 8" />
      <Txt x={X1} y={Y0 + 14} f={FONT.mono(18)} fill={C.grey2} anchor="end" ls={2}>SABTU 5 DES (UTC)</Txt>
      {[42000, 46000, 50000].map(p => <g key={p}>
        <line x1={X0} x2={X1} y1={y(p)} y2={y(p)} stroke="rgba(244,241,232,.08)" strokeWidth={1} />
        <Txt x={X0 - 14} y={y(p) + 6} f={FONT.mono(18)} fill={C.grey2} anchor="end">{usd(p).slice(1)}</Txt>
      </g>)}
      {BARS.filter(b => ['18:00', '00:00', '06:00', '12:00'].includes(b.hhmm)).map(b =>
        <Txt key={b.i} x={x(b.i)} y={Y1 + 40} f={FONT.mono(20)} fill={C.grey2} anchor="middle">{b.hhmm}</Txt>)}
    </g>
    {/* reported range band (Saturday only) */}
    <g opacity={band}>
      <rect x={x(MIDNIGHT - .5)} y={y(MEDIA[1])} width={X1 - x(MIDNIGHT - .5) + 10} height={y(MEDIA[0]) - y(MEDIA[1])} fill="rgba(217,188,130,.16)" stroke={C.gold} strokeWidth={2} strokeDasharray="10 6" />
      <Txt x={x(MIDNIGHT - .5) + 12} y={y(MEDIA[0]) + 26} f={FONT.mono(18)} fill={C.gold} ls={2}>KISARAN LAPORAN MEDIA</Txt>
    </g>
    {BARS.map(b => {
      if (b.i > u) return null;
      const down = b.c < b.o, col = down ? C.acc : C.paper, top = y(Math.max(b.o, b.c)), bot = y(Math.min(b.o, b.c));
      return <g key={b.i}>
        <line x1={x(b.i)} x2={x(b.i)} y1={y(b.h)} y2={y(b.l)} stroke={col} strokeWidth={2} />
        <rect x={x(b.i) - cw / 2} y={top} width={cw} height={Math.max(1.5, bot - top)} fill={down ? col : C.ink} stroke={col} strokeWidth={1.5} />
      </g>;
    })}
    <g opacity={hk}>
      <circle cx={x(HIGH.i)} cy={y(HIGH.h)} r={8} fill={C.paper} />
      <Txt x={x(HIGH.i) + 14} y={y(HIGH.h) - 18} f={FONT.mono(22)} fill={C.paper} ls={1}>TERTINGGI {usd(HIGH.h)} · {dayName(HIGH)} {HIGH.hhmm}</Txt>
    </g>
    <g opacity={lk}>
      <circle cx={x(LOW.i)} cy={y(LOW.l)} r={9} fill={C.acc} />
      <Txt x={x(LOW.i) + 20} y={y(LOW.l) + 40} f={FONT.mono(22)} fill={C.acc} anchor="end" ls={1}>TERENDAH {usd(LOW.l)} · {dayName(LOW)} {LOW.hhmm}</Txt>
    </g>
    {/* the narrated range on the boards, labelled as reported */}
    <Txt x={60} y={990} f={FONT.mono(20)} fill={C.gold} ls={3} opacity={band}>LAPORAN MEDIA · BAWAH</Txt>
    <Board x={60} y={1004} from={null} to="$41.400" t0={F1} t={t} tw={54} th={84} gap={6} col={C.acc} stagger={.05} />
    <Txt x={540} y={990} f={FONT.mono(20)} fill={C.gold} ls={3} opacity={eo(seg(t, F2 - .2, F2))}>ATAS</Txt>
    <Board x={540} y={1004} from={null} to="$44.000" t0={F2} t={t} tw={54} th={84} gap={6} col={C.white} stagger={.05} />
    <g opacity={eo(seg(t, F2 + .5, F2 + .8))}>
      <Txt x={60} y={1150} f={FONT.s7(28)} fill={C.grey}>Low Binance {usd(LOW.l)} sempat di bawah kisaran laporan.</Txt>
      <Txt x={60} y={1192} f={FONT.s7(28)} fill={C.grey2}>Harga berbeda antarsumber dan bursa.</Txt>
    </g>
  </svg>;
};
