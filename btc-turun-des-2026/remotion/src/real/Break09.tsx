// 09 · "Jumat, Bitcoin jebol di bawah 50 ribu dolar, ditekan juga aksi jual saham AI."
// Real 15-minute closes from 15:15 to 20:00 UTC draw in; the line crosses the dashed $50.000 level exactly where the data
// does (between the 17:45 and 18:00 bars), on the break hit. A live readout ticks through the real closes.
import React from 'react';
import { BARS, firstCloseBelow, usd, seg, lerp, eo, eio, clamp } from './btc';
import { C, FONT, Txt, Eyebrow, Push, Card, Chip } from './ui';
import { beat } from './beats';

const N = 20;                                  // bars 0..19 = 15:15 … 20:00
const X0 = 170, X1 = 930, Y0 = 560, Y1 = 900, P0 = 48000, P1 = 51600;
const x = (u: number) => X0 + (X1 - X0) * u / (N - 1);
const y = (p: number) => Y1 - (Y1 - Y0) * (p - P0) / (P1 - P0);
const CROSS = firstCloseBelow(50000);          // k = 18:00 bar, frac between the 17:45 and 18:00 closes
const UC = CROSS.k - 1 + CROSS.frac;

export const Break09: React.FC<{ t: number }> = ({ t }) => {
  const TB = beat('09', 'break'), TS = beat('09', 'slide'), TP = beat('09', 'pop');
  // head position along the bars: fast to the crossing (lands on the break hit), then slower to 20:00
  const u = t < TB ? lerp(0, UC, seg(t, .15, TB)) : lerp(UC, N - 1, eo(seg(t, TB, TB + 2.0)));
  const crossed = t >= TB;
  const pts: [number, number][] = [];
  for (let i = 0; i <= Math.floor(u); i++) pts.push([x(i), y(BARS[i].c)]);
  const fi = Math.floor(u), fr = u - fi;
  if (fi + 1 < N && fr > 0) pts.push([x(u), y(lerp(BARS[fi].c, BARS[fi + 1].c, fr))]);
  const head = pts[pts.length - 1];
  const crossPt: [number, number] = [x(UC), y(50000)];
  const shake = t > TB && t < TB + .4 ? 1 - seg(t, TB, TB + .4) : 0;
  const flash = t > TB && t < TB + .6 ? .5 + .5 * Math.cos((t - TB) * 30) : 0;
  const ring = seg(t, TB + .05, TB + .6);
  const shown = BARS[Math.max(0, fi)];         // readout: close of the latest completed bar (a real value, never interpolated)
  const tl = eio(seg(t, .05, .45));
  const pa = eo(seg(t, TS, TS + .3)), cx = 60 + (1 - pa) * 960;
  const before = pts.filter(p => p[0] <= crossPt[0]), after = crossed ? [crossPt, ...pts.filter(p => p[0] > crossPt[0])] : [];
  const line = (ps: [number, number][]) => ps.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <Eyebrow s="BTC/USDT · JUMAT 4 DES 2026 · UTC" t={t} a={.1} />
    <g opacity={eo(seg(t, .1, .3))}>
      <Txt x={60} y={414} f={FONT.mono(20)} fill={C.grey} ls={3}>HARGA · CLOSE 15 MENIT</Txt>
      <Txt x={60} y={500} f={FONT.b8(88)} fill={crossed ? C.acc : C.white} ls={2}>{usd(shown.c)}</Txt>
      <Txt x={960} y={500} f={FONT.mono(28)} fill={C.gold} anchor="end" ls={2}>{shown.hhmm} UTC</Txt>
    </g>
    <g transform={`translate(${Math.sin(t * 83) * 14 * shake},${Math.cos(t * 71) * 10 * shake})`}>
      {[48000, 49000, 50000, 51000].map(p => <g key={p} opacity={tl}>
        <line x1={X0} x2={X1} y1={y(p)} y2={y(p)} stroke="rgba(244,241,232,.08)" strokeWidth={1} />
        {p !== 50000 && <Txt x={X0 - 14} y={y(p) + 6} f={FONT.mono(18)} fill={C.grey2} anchor="end">{usd(p).slice(1)}</Txt>}
      </g>)}
      {[3, 7, 11, 15, 19].map(i => <Txt key={i} x={x(i)} y={Y1 + 40} f={FONT.mono(20)} fill={C.grey2} anchor="middle" opacity={tl}>{BARS[i].hhmm}</Txt>)}
      {/* faint real high–low wicks behind the line */}
      {BARS.slice(0, N).map((b, i) => i <= u ? <line key={i} x1={x(i)} x2={x(i)} y1={y(b.h)} y2={y(b.l)} stroke="rgba(244,241,232,.22)" strokeWidth={3} /> : null)}
      <line x1={60} x2={lerp(60, X1 + 30, tl)} y1={y(50000)} y2={y(50000)} stroke={flash > 0 ? '#FFFFFF' : C.gold} strokeWidth={4} strokeDasharray="18 12" />
      <Txt x={60} y={y(50000) + 46} f={FONT.b8(44)} fill={C.gold} ls={2} opacity={eo(seg(t, .3, .5))}>$50.000</Txt>
      {before.length > 1 && <path d={line(before)} fill="none" stroke={C.paper} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />}
      {after.length > 1 && <path d={line(after)} fill="none" stroke={C.acc} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />}
      {head && <circle cx={head[0]} cy={head[1]} r={12} fill={crossed ? C.acc : C.paper} />}
      {ring > 0 && ring < 1 && <circle cx={crossPt[0]} cy={crossPt[1]} r={20 + ring * 260} fill="none" stroke={`rgba(62,199,240,${1 - ring})`} strokeWidth={8 * (1 - ring) + 1} />}
      {crossed && <g opacity={eo(seg(t, TB + .1, TB + .4))}>
        <line x1={x(CROSS.k)} x2={x(CROSS.k)} y1={y(BARS[CROSS.k].c) - 14} y2={y(50000) - 46} stroke={C.acc} strokeWidth={2} />
        <Txt x={x(CROSS.k) - 6} y={y(50000) - 56} f={FONT.mono(22)} fill={C.acc} ls={1}>{BARS[CROSS.k].hhmm} · {usd(BARS[CROSS.k].c)}</Txt>
      </g>}
    </g>
    {pa > 0 && <g>
      <Card x={cx} y={970} w={900} h={290} fill="rgba(27,30,35,.97)" />
      <Txt x={cx + 40} y={1030} f={FONT.mono(22)} fill={C.gold} ls={3}>JUMAT 4 DES · BAR {BARS[CROSS.k].hhmm} UTC</Txt>
      <Push x={cx + 36} y={1116} h={84} k={seg(t, TS + .2, TS + .5)} f={FONT.s9(70)} fill={C.acc}>Di bawah $50.000</Push>
      <Txt x={cx + 40} y={1170} f={FONT.s7(32)} fill={C.white} opacity={eo(seg(t, TS + .6, TS + .9))}>Close 15 menit {usd(BARS[CROSS.k].c)} · low {usd(BARS[CROSS.k].l)}</Txt>
      <Chip x={cx + 40} y={1192} label="+ AKSI JUAL SAHAM AI" k={clamp(seg(t, TP, TP + .25))} />
    </g>}
  </svg>;
};
