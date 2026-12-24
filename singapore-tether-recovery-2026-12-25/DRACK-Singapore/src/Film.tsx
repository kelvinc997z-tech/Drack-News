import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import {Box, CX, CY, Cam, Coin, DARK, Flat, Head, Kick, LIGHT, Lab, Mark, Open, P, Shell, Tag, Th, back, cl, ez, io, mix} from './kit';
type S = {t: number; th: Th; still?: boolean};
const RED = '#D6402F';
const cam = (t: number, a = .6, oy = CY, k = 1, ox = CX) => new Cam(a + .12 * Math.sin(t * .6), ox, oy, k);
const Pulse: React.FC<{x: number; y: number; t: number; c: string; r?: number}> = ({x, y, t, c, r = 230}) => t <= 0 || t > .9 ? null : <ellipse cx={x} cy={y} rx={r * ez(t / .9)} ry={r * .46 * ez(t / .9)} fill="none" stroke={c} strokeWidth={7 * (1 - t / .9)} />;
const Cursor: React.FC<{x: number; y: number; press?: number; o?: number}> = ({x, y, press = 0, o = 1}) => <g transform={`translate(${x},${y}) scale(${1 - .14 * press})`} opacity={o}><path d="M0 0 L0 92 L24 71 L41 108 L62 99 L45 63 L77 60 Z" fill="#fff" stroke="#101413" strokeWidth={7} strokeLinejoin="round" /></g>;
const Alert: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${k * s})`}><path d="M0 -62 L70 58 H-70 Z" fill={RED} stroke="#FFC9C0" strokeWidth={6} strokeLinejoin="round" /><rect x={-7} y={-24} width={14} height={42} rx={7} fill="#fff" /><circle cy={36} r={9} fill="#fff" /></g>;
const Clasp: React.FC<{c?: string}> = ({c = '#F2BE4A'}) => <g><rect x={-200} y={-4} width={400} height={3} fill="#000" opacity={0} /><rect x={-20} y={-20} width={40} height={40} rx={10} fill={c} /><circle r={7} fill="#3E2413" /></g>;

// 1. Koin kembali ke baki selagi jarum jam berjalan sampai jam ke-6
const S1: React.FC<S> = ({t, th, still}) => {
  const c = cam(still ? 1 : t, .58, CY + 235), n = 24, T = still ? 9 : t;
  const coins = Array.from({length: n}, (_, i) => { const p = i % 6, l = Math.floor(i / 6), at = -1.1 + i * .2, k = cl((T - at) / .6), x = [-165, 0, 165][p % 3], z = p < 3 ? -82 : 82, d = i % 2 ? 1 : -1; return {k, l, z0: c.d([x, 0, z]), x: x + d * 430 * (1 - io(k)), y: l * 27 + 330 * Math.pow(1 - k, 1.4), z}; }).filter(q => q.k > 0).sort((a, b) => a.l - b.l || a.z0 - b.z0);
  const h = still ? 1 : io((t - .35) / 4.85), A = Math.PI * h, r = 128, x = CX, y = 800, done = still ? 1 : back((t - 5.2) / .4), [px, py] = c.p([0, 0, 0]);
  return <><Open c={c} y={0} w={560} h={62} d={360} pal={P.slate}>{coins.map((q, i) => <Flat key={i} c={c} x={q.x} y={q.y} z={q.z} r={74} h={25} o={cl(q.k * 4)} />)}</Open><Pulse x={px} y={py} t={still ? 0 : t - 5.2} c={th.green} r={430} />
    <circle cx={x} cy={y} r={r + 20} fill="#0B1211" stroke="#3F6A5D" strokeWidth={5} /><path d={`M${x} ${y} L${x} ${y - r} A${r} ${r} 0 0 1 ${x + r * Math.sin(A)} ${y - r * Math.cos(A)} Z`} fill={th.green} opacity={.3 + .25 * cl(done)} />
    {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6, on = a <= A + .02 && i <= 6; return <line key={i} x1={x + Math.sin(a) * (r - 20)} y1={y - Math.cos(a) * (r - 20)} x2={x + Math.sin(a) * r} y2={y - Math.cos(a) * r} stroke={on ? th.green : '#55706A'} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />; })}
    <line x1={x} y1={y} x2={x + Math.sin(A) * 92} y2={y - Math.cos(A) * 92} stroke={th.ink} strokeWidth={11} strokeLinecap="round" /><circle cx={x} cy={y} r={12} fill={th.ink} /></>;
};
// 2. Sistem pengelola kripto dibuka tanpa izin: gembok lepas, lampu berubah merah
const S2: React.FC<S> = ({t}) => {
  const c = cam(t, .5, CY + 215), op = back((t - 10.55) / .45), k = back((t - 7.0) / .5), cx = mix(980, 0, io((t - 9.7) / .8)); const lk = {x: 30, y: -6, z: 205}; const [lx, ly] = c.p([lk.x, 60, lk.z]), [ax, ay] = c.p([40, 372, 0]);
  const cal = back((t - 7.45) / .45);
  return <><Box c={c} y={-34} w={620} h={28} d={470} pal={P.paper} />{[0, 1, 2].map(i => { const bad = ez((t - 10.95 - i * .4) / .2), y = i * 104 + (1 - Math.min(1, k)) * 90 * (i + 1); return <Box key={i} c={c} y={y} x={-10} w={390} h={94} d={230} pal={P.ink} o={cl(k * 2)} front={<g><rect x={-172} y={-28} width={56} height={56} rx={12} fill={bad > .5 ? '#5A1D17' : '#123F33'} /><circle cx={-144} r={15} fill={bad > .5 ? '#FF6B59' : '#58E08E'} />{[0, 1].map(j => <rect key={j} x={-92} y={-20 + j * 24} width={(j ? 150 : 210) * (bad > .5 ? .6 + .4 * Math.abs(Math.sin(t * 9 + i + j)) : 1)} height={13} rx={6} fill={bad > .5 ? '#C93F31' : '#55625D'} />)}</g>} />; })}
    <g transform={c.m([lk.x, lk.y + 124, lk.z], [1, 0, 0], [0, -1, 0])}><g transform={`translate(0,${-34 * cl(op, 0, 1.2)}) rotate(${-24 * cl(op, 0, 1.2)},-48,0)`}><path d="M-48 14 V-44 A48 48 0 0 1 48 -44 V14" fill="none" stroke="#5B6661" strokeWidth={30} /><path d="M-48 14 V-44 A48 48 0 0 1 48 -44 V14" fill="none" stroke="#DDE2DE" strokeWidth={18} /></g></g>
    <Box c={c} x={lk.x} y={lk.y} z={lk.z} w={168} h={126} d={58} pal={op > .4 ? P.red : P.amber} front={<g><circle cy={-8} r={17} fill="#2A1608" /><path d="M-8 0 H8 L12 34 H-12 Z" fill="#2A1608" /></g>} />
    <Cursor x={lx + 20 + cx} y={ly + 10 + cx * .3} press={cl(1 - Math.abs(t - 10.55) * 6)} o={ez((t - 9.7) / .2)} /><Alert x={ax} y={ay} k={back((t - 12.5) / .4)} />
    {cal > 0 && <g transform={`translate(196,770) scale(${cal})`}><rect x={-92} y={-88} width={192} height={190} rx={22} fill="#A9AEA8" /><rect x={-98} y={-96} width={192} height={190} rx={22} fill="#fff" stroke="#B4BBB4" strokeWidth={2} /><path d="M-98 -44 V-74 A22 22 0 0 1 -76 -96 H72 A22 22 0 0 1 94 -74 V-44 Z" fill="#0A7350" /><Tag x={-2} y={-56} s="NOV" size={36} fill="#fff" /><Tag x={-2} y={66} s="25" size={104} fill="#101413" /></g>}</>;
};
// 3. Sekitar 4 juta dolar keluar dari dompet korban
const S3: React.FC<S> = ({t}) => {
  const c = cam(t, .48, CY + 185), wx = [-250, -250, -250], wz = [-170, 0, 170], n = 15;
  const items = Array.from({length: n}, (_, i) => { const w = i % 3, at = 14.55 + i * .17, k = cl((t - at) / .85), l = Math.floor(i / 3), q = io(k); return {w, k, x: mix(wx[w], 235, q), z: mix(wz[w], [-62, 0, 62][w] * 1.15, q), y: 60 + mix(0, l * 24 - 56, q) + 250 * Math.sin(Math.PI * q), l}; });
  const left = (w: number) => 1 - items.filter(q => q.w === w && q.k > 0).length / 5;
  return <><Box c={c} x={235} y={-30} w={270} h={30} d={330} pal={P.dim} front={<Tag x={0} y={11} s="?" size={28} fill="#F8F6EF" o={0} />} />
    {[0, 1, 2].map(w => <React.Fragment key={w}><Box c={c} x={wx[w]} z={wz[w]} y={-30} w={210} h={12} d={140} pal={P.slate} /><Box c={c} x={wx[w]} z={wz[w]} y={-18} w={176} h={96} d={86} pal={left(w) > .1 ? P.hide : P.dim} front={<g transform="translate(46,0)"><Clasp c={left(w) > .1 ? '#F2BE4A' : '#4B5B55'} /></g>} /></React.Fragment>)}
    {items.filter(q => q.k > 0).sort((a, b) => a.l - b.l || a.w - b.w).map((q, i) => <Flat key={i} c={c} plain x={q.x} y={q.y - 4} z={q.z} r={52} h={21} />)}
    {(() => { const [x, y] = c.p([235, 262, 0]); return <g transform={`translate(${x},${y - 30}) scale(${back((t - 16.35) / .4)})`}><circle r={62} fill={RED} /><Tag x={0} y={30} s="?" size={84} fill="#fff" /></g>; })()}</>;
};
// 4. Pelacakan: jejak menyala simpul demi simpul di tiga jaringan
const S4: React.FC<S> = ({t, th}) => {
  const c = cam(t, .5, CY + 130), pl: [number, number, number, any][] = [[-262, 0, 30, P.grey], [0, 92, -70, P.paper], [262, 0, 30, P.navy]]; const nd: [number, number, number][] = [[-318, 0, 82], [-222, 0, -24], [-48, 92, -118], [50, 92, -22], [216, 0, -24], [312, 0, 84]]; const at = [19.95, 20.65, 21.3, 21.95, 22.5, 23.05];
  const f = t <= at[0] ? 0 : t >= at[5] ? 5 : (() => { const i = at.findIndex((a, j) => t >= a && t < at[j + 1]); return i + io((t - at[i]) / (at[i + 1] - at[i])); })(); const top = nd.map(p => c.p([p[0], p[1] + 70, p[2]])); const i = Math.min(4, Math.floor(f)), hx = mix(top[i][0], top[i + 1][0], f - i), hy = mix(top[i][1], top[i + 1][1], f - i);
  const path = [...top.slice(0, i + 1).map(p => p.join(',')), `${hx},${hy}`].join(' '); const k = ez((t - 19.4) / .4);
  return <><Box c={c} y={-60} w={800} h={24} d={330} pal={P.paper} />{[1, 0, 2].map(j => { const [x, y, z, pal] = pl[j], up = back((t - 18.5 - j * .14) / .45); return <Box key={j} c={c} x={x} y={y - 36 - (1 - Math.min(1, up)) * 60} z={z} w={228} h={28} d={236} pal={pal} o={cl(up * 2)} />; })}
    {[2, 3, 1, 0, 4, 5].map(j => <Box key={j} c={c} x={nd[j][0]} y={nd[j][1] - 8} z={nd[j][2]} w={66} h={66} d={56} pal={t >= at[j] ? P.green : P.hide} front={<g transform="scale(.55)"><Clasp c={t >= at[j] ? '#06271A' : '#F2BE4A'} /></g>} />)}
    <polyline points={path} fill="none" stroke="#fff" strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" opacity={k} /><polyline points={path} fill="none" stroke={th.green} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" opacity={k} />{at.map((a, j) => <Pulse key={j} x={top[j][0]} y={top[j][1]} t={t - a} c={th.green} r={110} />)}
    <g transform={`translate(${hx},${hy})`} opacity={k}><line x1={44} y1={44} x2={104} y2={104} stroke="#101413" strokeWidth={24} strokeLinecap="round" /><circle r={62} fill="#fff" fillOpacity={.24} stroke="#101413" strokeWidth={13} /></g></>;
};
// 5. Token masuk mesin, keluar sebagai USDT, terkumpul di satu dompet
const S5: React.FC<S> = ({t, th}) => {
  const c = cam(t, .44, CY + 120), n = 10, V = 262, xs = Array.from({length: n}, (_, i) => -395 + (t - 23.85 - i * .32) * V), M = -60, W = 268; const belt = xs.filter(x => x > -395 && x < W - 22), got = Math.min(8, xs.filter(x => x >= W - 22).length), glow = xs.some(x => Math.abs(x - M) < 62) ? 1 : 0; const [px, py] = c.p([W, -20, 0]);
  return <><Box c={c} x={-140} y={-30} w={530} h={30} d={150} pal={P.dim} />{Array.from({length: 9}, (_, i) => { const x = -400 + ((i * 60 + (t * V) % 60)); return x < 118 ? <line key={i} x1={c.p([x, 0, -75])[0]} y1={c.p([x, 0, -75])[1]} x2={c.p([x, 0, 75])[0]} y2={c.p([x, 0, 75])[1]} stroke="#4B5B55" strokeWidth={3} /> : null; })}
    {belt.filter(x => x < M).sort((a, b) => a - b).map((x, i) => <Flat key={i} c={c} plain x={x} y={0} z={0} r={56} h={24} o={cl((x + 395) / 40)} />)}
    <Box c={c} x={M} y={0} w={170} h={228} d={196} pal={glow ? P.green : P.slate} front={<g><circle r={62} fill="#07090B" /><Mark src="usdt.svg" s={108} /></g>} />
    <Open c={c} x={W} y={-150} w={236} h={104} d={250} pal={P.hide} front={<Clasp />}>{Array.from({length: got}, (_, i) => <Flat key={i} c={c} x={W + (i % 2 ? 48 : -48)} y={-150 + Math.floor(i / 2) * 30} z={i % 2 ? 24 : -24} r={64} h={26} />)}</Open>
    {belt.filter(x => x >= M + 85).sort((a, b) => a - b).map((x, i) => { const over = cl((x - 122) / (W - 22 - 122)); return <Flat key={i} c={c} x={x} y={150 * 0 + 60 * Math.sin(Math.PI * over) - 40 * over * over} z={0} r={58} h={24} />; })}<Pulse x={px} y={py} t={t - 27.7} c={th.green} r={290} /></>;
};
const Ice: React.FC<{c: Cam; x: number; y: number; w: number; h: number; k: number}> = ({c, x, y, w, h, k}) => k <= 0 ? null : <><Box c={c} x={x} y={y} w={w} h={h * k} d={w} pal={P.ice} o={.58} sw={3} />{k > .9 && [[-.28, .72, 70], [.1, .3, 44]].map(([u, v, s], i) => <g key={i} transform={c.m([x + u * w, y + v * h, w / 2], [1, 0, 0], [0, -1, 0])} stroke="#fff" strokeWidth={7} strokeLinecap="round">{[0, 60, 120].map(a => <line key={a} x1={-s / 2} x2={s / 2} transform={`rotate(${a})`} />)}</g>)}</>;
// 6. Tether menerbitkan USDT dan bisa membekukannya
const S6: React.FC<S> = ({t, th}) => {
  const c = cam(t, .5, CY + 145), k = back((t - 29.1) / .5), X = 215, ice = ez((t - 32.65) / .75), ln = ez((t - 32.05) / .5); const [a, b] = c.p([-120, 120, 40]), [d, e] = c.p([X - 90, 120, 40]), [px, py] = c.p([X, 0, 0]);
  return <><Box c={c} y={-28} w={790} h={28} d={310} pal={P.paper} /><Box c={c} x={-235} y={(1 - Math.min(1, k)) * 90} w={236} h={236} d={70} pal={P.paper} o={cl(k * 2)} front={<Mark src="tether.svg" s={164} />} />
    <Box c={c} x={X} y={0} w={216} h={22} d={216} pal={P.hide} />{Array.from({length: 6}, (_, i) => { const q = io((t - 29.5 - i * .26) / .7); return q > 0 ? <Flat key={i} c={c} x={mix(-120, X, q)} y={mix(120, 22 + i * 29, q) + 130 * Math.sin(Math.PI * q)} z={0} r={82} h={26} o={cl(q * 5)} /> : null; })}
    {ln > 0 && <line x1={a} y1={b} x2={mix(a, d, ln)} y2={mix(b, e, ln)} stroke={ice > .1 ? '#5FB4DB' : th.green} strokeWidth={12} strokeDasharray="26 18" strokeDashoffset={-t * 110} strokeLinecap="round" />}<Ice c={c} x={X} y={2} w={246} h={250} k={ice} /><Pulse x={px} y={py} t={t - 33.35} c="#3C9CC8" r={330} /></>;
};
// 7. Perbandingan: USDT punya penerbit dengan sakelar, Bitcoin tidak
const S7: React.FC<S> = ({t, th}) => {
  const c = cam(t, .5, CY + 215), on = ez((t - 35.25) / .35), no = back((t - 36.1) / .4), X = 212; const [lx, ly] = c.p([-X, 90, 0]), [rx, ry] = c.p([X, 90, 0]), [tl, tm] = c.p([-X, -26, 130]), [tr, ts] = c.p([X, -26, 130]);
  return <><Box c={c} x={-X} y={0} w={280} h={90} d={250} pal={P.slate} front={<g><rect x={-74} y={-27} width={148} height={54} rx={27} fill={on > .5 ? '#5FB4DB' : '#33403C'} /><circle cx={mix(-47, 47, on)} r={21} fill="#fff" /></g>} />
    <Coin x={lx} y={ly - 122} r={104} spin={.35 * Math.sin(t * 1.4) * (1 - on)} /><Ice c={c} x={-X} y={90} w={214} h={236} k={on} />
    <Box c={c} x={X} y={0} w={280} h={90} d={250} pal={P.slate} front={<g><rect x={-74} y={-27} width={148} height={54} rx={27} fill="none" stroke="#93A39C" strokeWidth={5} strokeDasharray="15 11" />{no > 0 && <g transform={`scale(${no})`} stroke="#FF8E7D" strokeWidth={11} strokeLinecap="round"><line x1={-15} y1={-15} x2={15} y2={15} /><line x1={15} y1={-15} x2={-15} y2={15} /></g>}</g>} />
    <Coin x={rx} y={ry - 122 + 8 * Math.sin(t * 2.4)} r={104} spin={(t - 35) * 1.5} src="btc.svg" edge="#A85C0A" />
    <Tag x={tl - 6} y={tm + 92} s="ISSUER: TETHER" size={42} fill="#8FD3EF" /><Tag x={tr + 4} y={ts + 92} s="NO ISSUER" size={42} fill="#FFB38A" o={ez((t - 36.0) / .3)} /></>;
};
// 8. Setiap ubin bernilai 4%: 24 dari 25 kembali
const S8: React.FC<S> = ({t, th}) => {
  const c = cam(t, .74, CY + 125, 1.04), g = 98, wall = ez((t - 43.55) / .7), [px, py] = c.p([0, 0, 0]); const cells = Array.from({length: 25}, (_, i) => ({r: Math.floor(i / 5), q: i % 5, i}));
  return <><Box c={c} y={-30} w={550} h={30} d={550} pal={P.paper} /><Box c={c} y={0} z={-263} w={550} h={128 * wall} d={18} pal={P.ice} o={.8} /><Box c={c} y={0} x={-263} w={18} h={128 * wall} d={550} pal={P.ice} o={.8} />
    {cells.map(({r, q, i}) => { const last = i === 24, up = back((t - 40.4 - i * .07) / .35), h = last ? 16 : mix(16, 78, cl(up, 0, 1.15)); return <Box key={i} c={c} x={(q - 2) * g} z={(r - 2) * g} w={84} h={h * ez((t - 38.45 - (r + q) * .05) / .3)} d={84} pal={!last && up > .3 ? P.green : P.grey} />; })}
    <Box c={c} y={0} x={263} w={18} h={128 * wall} d={550} pal={P.ice} o={.5} /><Box c={c} y={0} z={263} w={550} h={128 * wall} d={18} pal={P.ice} o={.5} /><Pulse x={px} y={py} t={t - 44.25} c={th.green} r={450} /></>;
};
// 9. Dompet bermasalah: tekan tombol lapor, sinyal menyebar
const S9: React.FC<S> = ({t, th}) => {
  const c = cam(t, .5, CY + 130), sh = t > 47.5 && t < 48.2 ? 5 * Math.sin(t * 70) : 0, bad = ez((t - 47.5) / .25), pr = cl(1 - Math.abs(t - 48.75) * 4.5), sent = t - 48.8, X = 205; const [ax, ay] = c.p([-205, 262, 0]), [bx, by] = c.p([X, 52, 0]), h = 46 * (1 - .62 * pr); const cur = 1 - io((t - 48.05) / .65), [ux, uy] = c.p([X, 34 + h, 0]);
  return <><Box c={c} y={-28} w={800} h={28} d={330} pal={P.slate} /><Box c={c} x={-205 + sh} y={0} w={290} h={168} d={130} pal={bad > .5 ? P.red : P.hide} front={<g transform="translate(86,0) scale(1.35)"><Clasp c={bad > .5 ? '#FFC9C0' : '#F2BE4A'} /></g>} /><Alert x={ax} y={ay} k={back((t - 47.5) / .4)} s={1.1} />
    {sent > 0 && [0, 1, 2].map(i => { const q = ((sent - i * .35) % 1.05) / 1.05; return sent > i * .35 ? <ellipse key={i} cx={bx} cy={by} rx={120 + 210 * q} ry={(120 + 210 * q) * .46} fill="none" stroke={th.green} strokeWidth={8 * (1 - q)} /> : null; })}
    <Box c={c} x={X} y={0} w={250} h={34} d={250} pal={P.paper} />{(() => { const r = 92, [x, y0] = c.p([X, 34, 0]), y1 = uy, g = sent > 0; return <><path d={`M${x - r},${y1} L${x - r},${y0} A${r},${r * .46} 0 0 0 ${x + r},${y0} L${x + r},${y1} Z`} fill={g ? '#0C6B45' : '#8A2219'} /><ellipse cx={x} cy={y1} rx={r} ry={r * .46} fill={g ? '#58E08E' : '#E9584A'} stroke={g ? '#A9FFCC' : '#FFC9C0'} strokeWidth={3} /><g transform={`translate(${x},${y1 + 13}) scale(1,.62)`}><Tag x={0} y={6} s="REPORT" size={48} fill={g ? '#06271A' : '#fff'} /></g></>; })()}
    <Cursor x={ux + 34 + 330 * cur} y={uy + 20 + 170 * cur} press={pr} o={ez((t - 48.0) / .2)} /></>;
};
// 10. Catatan transaksi dan bukti digital masuk kotak, lalu ditutup
const S10: React.FC<S> = ({t, th}) => {
  const c = cam(t, .5, CY + 215), lid = io((t - 53.85) / .55), it: [number, number, number, number][] = [[51.55, -78, -62, 0], [52.05, 52, -14, 1], [52.95, -14, 48, 2]]; const [px, py] = c.p([0, 0, 0]);
  const face = (k: number) => k < 2 ? <g><rect x={-84} y={-112} width={168} height={224} fill="#FBFBF8" />{[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={-64} y={-86 + i * 34} width={i % 2 ? 62 : 80} height={11} rx={5} fill={i ? '#8F9A94' : '#101413'} /><rect x={34} y={-86 + i * 34} width={30} height={11} rx={5} fill="#0A7350" /></g>)}</g> : <g><rect x={-60} y={-52} width={120} height={104} rx={14} fill="#0E1B19" /><rect x={-36} y={-30} width={72} height={60} rx={8} fill="#58E08E" />{[-22, 0, 22].map(q => <React.Fragment key={q}><rect x={q - 4} y={-74} width={8} height={22} fill="#93A39C" /><rect x={q - 4} y={52} width={8} height={22} fill="#93A39C" /></React.Fragment>)}</g>;
  return <><Box c={c} y={-50} w={620} h={26} d={430} pal={P.paper} /><Open c={c} y={-12} w={430} h={206} d={290} pal={P.card} front={<g><rect x={-112} y={-36} width={224} height={72} rx={10} fill="#FBFBF8" /><Tag x={0} y={19} s="EVIDENCE" size={52} fill="#101413" /></g>}>
    {it.map(([at, x, z, k], i) => { const q = cl((t - at) / .5), y = mix(470, 78, q * q) + 16 * Math.sin(Math.PI * cl((t - at - .5) / .22)) - 96 * io((t - 53.6) / .3); return q > 0 ? <Box key={i} c={c} x={x} z={z} y={y} w={k < 2 ? 168 : 132} h={k < 2 ? 224 : 150} d={k < 2 ? 7 : 20} pal={k < 2 ? P.paper : P.slate} o={cl(q * 4)} front={face(k)} /> : null; })}</Open>
    {lid > 0 && <Box c={c} y={mix(430, 194, lid)} w={456} h={44} d={316} pal={P.green} o={cl(lid * 4)} />}<Pulse x={px} y={py} t={t - 54.4} c={th.green} r={420} /></>;
};
const End: React.FC<S> = ({t, th}) => { const k = back((t - 55) / .5); return <>{[0, 1, 2, 3, 4].map(i => { const r = 182 + i * 44 + 7 * Math.sin(3 * t - i); return <circle key={i} cx={CX} cy={850} r={r * Math.min(1, ez((t - 55 - i * .07) / .5))} fill={i ? 'none' : '#0E1513'} stroke={i ? '#3E8267' : th.green} strokeWidth={i ? 2 : 4} opacity={1 - i * .17} />; })}
  <g transform={`translate(${CX},850) scale(${k})`}><clipPath id="rb"><circle r={166} /></clipPath><image href={staticFile('icon.png')} x={-168} y={-168} width={336} height={336} clipPath="url(#rb)" /></g><Head t={t} at={55.12} s="Follow *@drack.news*" th={th} y={1330} max={112} /><text x={CX} y={1428} textAnchor="middle" fontFamily="Mono" fontSize={39} fill={th.mut} opacity={ez((t - 56.3) / .4)}>One crypto story a day.</text></>; };
type Sc = {a: number; b: number; th: Th; C: React.FC<S>; lab: string; heads: [number, string][]; kick?: [number, string]};
export const SC: Sc[] = [
  {a: 0, b: 6.8, th: DARK, C: S1, kick: [-1, 'Singapore police'], heads: [[-.6, '*$3.8M* recovered'], [4.45, 'Within *6 hours*']], lab: 'SINGAPORE POLICE FORCE  /  24 DEC 2026'},
  {a: 6.8, b: 14.2, th: LIGHT, C: S2, heads: [[7.45, 'Reported *25 Nov*'], [9.95, 'Someone *got in*'], [12.4, 'Without *permission*']], lab: 'CRYPTO MANAGEMENT SYSTEM'},
  {a: 14.2, b: 18.4, th: DARK, C: S3, heads: [[14.45, 'About *$4 million*'], [16.05, 'Left the *wallets*']], lab: "VICTIM'S WALLETS  /  REPORTED LOSS"},
  {a: 18.4, b: 23.95, th: LIGHT, C: S4, heads: [[18.75, 'Cyber *Command*'], [19.95, 'Traced the *money*'], [21.2, 'Across *wallets*'], [22.4, 'And *blockchains*']], lab: 'POLICE INVESTIGATION  /  FUND TRACING'},
  {a: 23.95, b: 28.95, th: DARK, C: S5, heads: [[24.3, 'Converted to *USDT*'], [26.55, 'In *one* wallet']], lab: 'USDT  /  US DOLLAR STABLECOIN'},
  {a: 28.95, b: 35, th: LIGHT, C: S6, heads: [[29.4, '*USDT* is issued'], [30.85, 'By *Tether*'], [32.0, 'Tether can *freeze*'], [33.3, 'Tokens tied to *crime*']], lab: 'TETHER  /  COMPANY STATEMENT'},
  {a: 35, b: 38.4, th: DARK, C: S7, heads: [[35.3, 'Bitcoin has *no issuer*'], [36.75, 'No *freeze* switch']], lab: 'USDT  /  BITCOIN'},
  {a: 38.4, b: 46.15, th: LIGHT, C: S8, heads: [[38.85, 'Police with *Tether*'], [40.35, '96'], [43.45, 'Before it *moved again*']], lab: '3,837,149 USDT  /  POLICE STATEMENT'},
  {a: 46.15, b: 50.45, th: DARK, C: S9, heads: [[46.7, 'Wallet *compromised?*'], [48.4, 'Report it *quickly*']], lab: 'POLICE ADVICE'},
  {a: 50.45, b: 55, th: LIGHT, C: S10, heads: [[50.75, 'Keep your *records*'], [52.9, 'And digital *evidence*']], lab: 'POLICE ADVICE'},
  {a: 55, b: 61, th: DARK, C: End, heads: [], lab: ''},
];
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30, s = SC.find(q => t >= q.a && t < q.b)!, h = s.heads.filter(q => q[0] <= t).pop(), n = Math.round(96 * io((t - 40.4) / 1.75));
  return <><Audio src={staticFile('audio.wav')} /><Shell t={t} th={s.th}><s.C t={t} th={s.th} />{s.kick && <Kick t={t} at={s.kick[0]} s={s.kick[1]} th={s.th} />}{h && <Head t={t} at={h[0]} s={h[1] === '96' ? `*${n}%* recovered` : h[1]} th={s.th} y={s.kick ? 566 : 545} max={s.kick ? 142 : 168} />}{s.lab && <Lab s={s.lab} th={s.th} />}</Shell></>;
};
export const Cover: React.FC = () => <Shell t={0} th={DARK} bar={false} hy={92}><g transform="translate(0,70)"><S1 t={1} th={DARK} still /></g><Kick t={9} at={0} s="Singapore police" th={DARK} y={490} /><Head t={9} at={0} s="*$3.8M* recovered" th={DARK} y={640} max={142} still /><Lab s="WITHIN 6 HOURS OF THE REPORT" th={DARK} /></Shell>;
