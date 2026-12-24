import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import {Box, CX, CY, Cam, Coin, DARK, Flat, Head, Kick, LIGHT, Lab, Mark, P, Shell, Tag, Th, back, cl, ez, io, mix} from './kit';
type S = {t: number; th: Th};
const cam = (t: number, a = .6, oy = CY, k = 1, ox = CX) => new Cam(a + .13 * Math.sin(t * .62), ox, oy, k);
const Person: React.FC<{f: string}> = ({f}) => <g fill={f}><circle cx={0} cy={-15} r={15} /><path d="M-28 30 A28 26 0 0 1 28 30 Z" /></g>;
const Check: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#fff'}) => <path d={`M${-13 * s} 0 L${-3 * s} ${11 * s} L${15 * s} ${-11 * s}`} fill="none" stroke={c} strokeWidth={7 * s} strokeLinecap="round" strokeLinejoin="round" />;
const Pulse: React.FC<{x: number; y: number; t: number; c: string; r?: number}> = ({x, y, t, c, r = 230}) => t <= 0 || t > .9 ? null : <ellipse cx={x} cy={y} rx={r * ez(t / .9)} ry={r * .46 * ez(t / .9)} fill="none" stroke={c} strokeWidth={7 * (1 - t / .9)} />;

// 1. Dua perusahaan merapat dan terkunci
const S1: React.FC<S & {still?: boolean}> = ({t, th, still}) => {
  const c = cam(t, .56, CY + 95), k = still ? 1 : back(t / 1.5), dock = still ? 1 : ez((t - 1.95) / .35), gap = mix(205, 158, dock) + 120 * (1 - Math.min(1, k)), f = still ? 0 : 6 * Math.sin(t * 2.2) * (1 - dock);
  const T = (x: number, n: string, s: string, pal: any, sz: number) => { const [a, b] = c.p([x, 262 + f, 0]); return <><Box c={c} x={x} y={f} w={216} h={216} d={54} pal={pal} front={<Mark src={s} s={sz} />} /><Tag x={a} y={b - 34} s={n} size={48} fill={th.ink} /></>; };
  const [px, py] = c.p([0, 0, 0]);
  return <><Box c={c} y={-46} w={690} h={26} d={300} pal={P.slate} /><Box c={c} y={-20} w={mix(0, 640, dock)} h={6} d={250} pal={P.green} o={dock} /><Pulse x={px} y={py} t={still ? 0 : t - 2.15} c={th.green} r={430} />
    {T(-gap, 'Circle', 'circle.svg', P.paper, 158)}{dock > 0 && <Box c={c} y={78} w={2 * gap - 216} h={56} d={34} pal={P.green} o={dock} />}{T(gap, 'Variational', 'variational.png', P.ink, 176)}</>;
};
// 2. Omni pindah lewat jembatan ke Arc
const S2: React.FC<S> = ({t, th}) => {
  const c = cam(t, .5, CY + 120), h = io((t - 7.62) / .95), x = mix(-232, 232, h), y = 96 + 190 * Math.sin(Math.PI * h), on = ez((t - 8.55) / .4), by = back((t - 10.15) / .5), br = ez((t - 6.9) / .7);
  const [lx, ly] = c.p([-232, 0, 140]), [rx, ry] = c.p([232, 0, 140]), [qx, qy] = c.p([232, 332, 0]);
  return <><Box c={c} y={-26} w={760} h={26} d={290} pal={P.paper} />
    <Box c={c} x={-232} w={230} h={96} d={210} pal={P.grey} />{br > 0 && <Box c={c} x={-117 + 117 * br} y={62} w={234 * br} h={22} d={92} pal={P.green} />}
    <Box c={c} x={232} w={230} h={96} d={210} pal={on > .5 ? P.navy : P.navy} front={<Mark src="arc-white.svg" s={66} />} />
    <Pulse x={c.p([232, 96, 0])[0]} y={c.p([232, 96, 0])[1]} t={t - 8.55} c={th.green} r={250} />
    <Box c={c} x={x} y={y + 26 * (1 - ez((t - 4.5) / .5))} w={176} h={176} d={46} pal={P.ink} front={<Mark src="variational.png" s={146} />} o={ez((t - 4.4) / .3)} />
    <Tag x={lx - 6} y={ly + 78} s="NOW" size={44} fill={th.mut} o={1 - .55 * on} /><Tag x={rx + 14} y={ry + 78} s="ARC" size={44} fill={th.green} />
    {t > 10.15 && <g transform={`translate(${qx},${qy - 60}) scale(${by})`}><circle r={74} fill="#fff" stroke="#B4BBB4" strokeWidth={2} /><Mark src="circle.svg" s={96} /></g>}</>;
};
const Col: React.FC<{c: Cam; x: number; z?: number; k: number; pal: any; y?: number; n?: number; w?: number}> = ({c, x, z = 0, k, pal, y = 0, n = 6, w = 134}) => <>{Array.from({length: n}, (_, i) => { const q = back((k * n - i) / 1.6); return k * n > i ? <Box key={i} c={c} x={x} z={z} y={y + i * 44 + (1 - Math.min(1, q)) * 60} w={w} h={39} d={w} pal={pal} o={cl((k * n - i) * 2)} /> : null; })}</>;
// 3. Komitmen 300 juta: tiga menara tumbuh
const S3: React.FC<S> = ({t, th}) => {
  const c = cam(t, .62, CY + 170), [px, py] = c.p([0, 0, 0]);
  return <><Box c={c} y={-28} w={640} h={28} d={270} pal={P.slate} />{[-1, 0, 1].map((i, j) => <React.Fragment key={i}><Box c={c} x={i * 196} w={158} h={10} d={158} pal={P.dim} /><Col c={c} x={i * 196} y={10} k={cl((t - 13.85 - j * .27) / .85)} pal={P.green} /></React.Fragment>)}<Pulse x={px} y={py} t={t - 15.1} c={th.green} r={440} /></>;
};
// 4. 100 juta di antaranya pindah ke Variational
const S4: React.FC<S> = ({t, th}) => {
  const c = cam(t, .46, CY + 165), up = io((t - 18.45) / .5), go = io((t - 19.35) / 1.25), dn = io((t - 20.6) / .4), x = mix(-88, 262, go), y = 120 * up * (1 - dn) + 34 * dn, land = t - 20.95; const [tx, ty] = c.p([x, y + 6 * 44 + 40, 0]), [vx, vy] = c.p([262, 34, 0]);
  return <><Box c={c} x={-196} y={-24} w={390} h={24} d={250} pal={P.paper} /><Box c={c} x={262} y={-24} w={250} h={58} d={250} pal={P.ink} front={<g transform="translate(0,1)"><Tag x={0} y={13} s="VARIATIONAL" size={34} fill="#F8F6EF" /></g>} />
    <Col c={c} x={-304} k={1} pal={P.grey} w={122} />{go < .02 && <Col c={c} x={-196} k={1} pal={P.grey} w={0} />}<Pulse x={vx} y={vy} t={land} c={th.green} r={270} />
    <Col c={c} x={-196 + 18} z={0} k={1} pal={P.grey} w={122} /><Col c={c} x={x + (1 - go) * 36} y={y} k={1} pal={up > .05 ? P.green : P.grey} w={122} />
    {up > .3 && <Tag x={tx} y={ty} s="$100M" size={64} fill={th.green} o={cl((up - .3) * 2)} />}</>;
};
// 5. Lebih dari 200 juta USDC mengalir ke Arc
const S5: React.FC<S> = ({t, th}) => {
  const c = cam(t, .7, CY + 135, 1.02), piles: [number, number][] = [[-86, -86], [86, -86], [-86, 86], [86, 86]], n = 24, [px, py] = c.p([0, 0, 0]);
  const coins = Array.from({length: n}, (_, i) => { const p = i % 4, l = Math.floor(i / 4), at = 24.45 + i * .185, k = cl((t - at) / .42); return {p, l, k, z: c.d([piles[p][0], 0, piles[p][1]])}; }).filter(q => q.k > 0).sort((a, b) => a.z - b.z || a.l - b.l);
  return <><Box c={c} y={-150} w={520} h={26} d={520} pal={P.slate} /><Box c={c} y={-124} w={380} h={124} d={380} pal={P.navy} front={<Mark src="arc-white.svg" s={92} />} /><Pulse x={px} y={py} t={t - 29.05} c={th.green} r={400} />
    {coins.map((q, i) => <Flat key={i} c={c} x={piles[q.p][0]} z={piles[q.p][1]} y={q.l * 25 + 300 * (1 - q.k * q.k)} r={72} h={23} o={cl(q.k * 3)} />)}</>;
};
// 6. Transaksi Omni sudah memakai USDC
const S6: React.FC<S> = ({t}) => <>{[0, 1, 2].map(i => { const k = back((t - 30.7 - i * .22) / .5), ck = back((t - 32.2 - i * .52) / .3), y = 760 + i * 206 + (1 - Math.min(1, k)) * 120, x = CX - 330; return <g key={i} opacity={cl(k * 2)}>
    {[3, 2, 1].map(q => <rect key={q} x={x + q * 5} y={y - 82 + q * 7} width={660} height={164} rx={24} fill={['#D4E9DC', '#5FAE88', '#0E4A38'][q - 1]} />)}<rect x={x} y={y - 82} width={660} height={164} rx={24} fill="#FBFBF8" stroke="#C9CFC9" strokeWidth={2} />
    <circle cx={x + 86} cy={y} r={40} fill="#E1E6E1" />{ck > 0 && <g transform={`translate(${x + 86},${y}) scale(${ck})`}><circle r={40} fill="#0A7350" /><Check s={1.3} /></g>}
    <rect x={x + 164} y={y - 29} width={250 * ez((t - 31 - i * .22) / .6)} height={16} rx={8} fill="#101413" /><rect x={x + 164} y={y + 13} width={(170 + i * 26) * ez((t - 31.15 - i * .22) / .6)} height={16} rx={8} fill="#8F9A94" />
    <Coin x={x + 556} y={y} r={52} spin={ck > 0 ? Math.PI * 2 * (1 - ez((t - 32.2 - i * .52) / .9)) : 0} /></g>; })}</>;
const Ring: React.FC<{x: number; y: number; r: number; t: number; on: number; c1: string; c2: string; dir: number}> = ({x, y, r, t, on, c1, c2, dir}) => { const pt = Array.from({length: 9}, (_, i) => { const a = i / 9 * Math.PI * 2 + t * .22 * dir; return [x + Math.cos(a) * r, y + Math.sin(a) * r * .94]; });
  return <g opacity={mix(.5, 1, on)}>{pt.map((p, i) => { const q = pt[(i + 1) % 9]; return <g key={i}><line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={on > .5 ? c1 : c2} strokeWidth={3} /><line x1={p[0]} y1={p[1]} x2={x} y2={y} stroke={on > .5 ? c1 : c2} strokeWidth={1.4} opacity={.5} /></g>; })}{pt.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={17} fill={on > .5 ? c1 : c2} /><circle cx={p[0] - 5} cy={p[1] - 6} r={5} fill="#fff" opacity={.45} /></g>)}</g>; };
// 7. Aset sama, jaringan penyelesaiannya pindah
const S7: React.FC<S> = ({t, th}) => { const k = io((t - 35.95) / 1.05), on = ez((t - 37) / .3), x1 = 282, x2 = 752, y = CY + 20; return <>
    <Ring x={x1} y={y} r={186} t={t} on={1 - on} c1="#8B9A94" c2="#4B5B55" dir={1} /><Ring x={x2} y={y} r={186} t={t} on={on} c1="#3FC47F" c2="#4B5B55" dir={-1} />
    <g transform={`translate(${x2},${y})`} opacity={1 - k * .98}><rect x={-66} y={-66} width={132} height={132} rx={26} fill="#142C4E" stroke="#5C86BE" strokeWidth={2} /><Mark src="arc-white.svg" s={78} /></g>
    <Coin x={mix(x1, x2, k)} y={y - 190 * Math.sin(Math.PI * k)} r={92} spin={k * Math.PI * 2} />{on > 0 && <circle cx={x2} cy={y} r={92 + 110 * on} fill="none" stroke={th.green} strokeWidth={8 * (1 - on)} />}
    <Tag x={x1} y={y + 282} s="NOW" fill={th.mut} size={50} /><g opacity={1}><image href={staticFile('arc-white.svg')} x={x2 - 78} y={y + 241} width={44} height={46} /><Tag x={x2 + 24} y={y + 282} s="ARC" fill={th.green} size={50} /></g></>; };
const Acct: React.FC<{c: Cam; x: number; z: number; on: boolean; o?: number; y?: number; dark?: boolean}> = ({c, x, z, on, o = 1, y = 0, dark}) => <Box c={c} x={x} z={z} y={y} w={104} h={116} d={44} pal={on ? P.green : dark ? P.dim : P.grey} o={o} front={<Person f={on ? '#06271A' : dark ? '#93A39C' : '#3A4441'} />} />;
// 8. Akun baru melewati gerbang ke Arc lebih dulu
const S8: React.FC<S> = ({t, th}) => { const c = cam(t, .5, CY + 130), xs = Array.from({length: 7}, (_, i) => -330 - i * 158 + Math.max(0, t - 39.0) * 205), G = 30, vis = (x: number) => cl((x + 372) / 40) * cl((292 - x) / 50); const pass = xs.filter(x => x > G).length; const [gx, gy] = c.p([G, 282, 0]);
  return <><Box c={c} y={-28} w={770} h={28} d={230} pal={P.paper} /><Box c={c} x={G} z={-86} w={34} h={226} d={34} pal={P.green} />{xs.filter(x => vis(x) > 0).sort((a, b) => a - b).map((x, i) => <Acct key={i} c={c} x={x} z={0} on={x > G} o={vis(x)} />)}
    <Box c={c} x={G} z={86} w={34} h={226} d={34} pal={P.green} /><Box c={c} x={G} y={226} w={34} h={32} d={206} pal={P.green} /><g transform={`translate(${gx},${gy - 62})`}><rect x={-62} y={-62} width={124} height={124} rx={26} fill="#142C4E" /><Mark src="arc-white.svg" s={72} /></g>{pass > 0 && null}</>; };
// 9. Akun lama menunggu di jalur terpisah
const S9: React.FC<S> = ({t, th}) => { const c = cam(t, .55, CY + 90), B = 70, arm = 1 - ez((t - 44.9) / .5), adv = ez((t - 44.2) / 1.2), dash = cl((t - 46.9) / 1.1); const ps: [number, number, number][] = [[150, 4, 150], [240, 4, 150], [330, 4, 150]]; const pts = ps.map(p => c.p(p).join(',')).join(' ');
  return <><Box c={c} z={-140} y={-24} w={760} h={24} d={170} pal={P.slate} />{Array.from({length: 6}, (_, i) => -360 - i * 170 + (t - 43.2) * 170).filter(x => x > -340 && x < 330).map((x, i) => <Acct key={i} c={c} x={x} z={-140} on o={cl((x + 340) / 40) * cl((330 - x) / 40)} />)}
    <Box c={c} z={150} y={-24} w={760} h={24} d={170} pal={P.dim} /><Box c={c} x={B} z={78} w={26} h={150} d={26} pal={P.amber} />{[0, 1, 2].map(i => <Acct key={i} c={c} dark x={mix(-420, -10, adv) - 150 * (2 - i) + (i === 2 ? 4 : 0)} z={150} on={false} o={cl((mix(-420, -10, adv) - 150 * (2 - i) + 372) / 40)} />)}
    <g>{(() => { const [ax, ay] = c.p([B, 128, 78]), [bx, by] = c.p([B, 128 + 150 * arm, 78 + 150 * (1 - arm * .7)]); return <><line x1={ax} y1={ay} x2={bx} y2={by} stroke="#A8660F" strokeWidth={24} strokeLinecap="round" /><line x1={ax} y1={ay - 3} x2={bx} y2={by - 3} stroke="#FFCF66" strokeWidth={14} strokeLinecap="round" /></>; })()}</g>
    <polyline points={pts} fill="none" stroke={th.green} strokeWidth={9} strokeDasharray="22 18" strokeLinecap="round" opacity={dash} strokeDashoffset={-t * 60} />{dash > 0 && (() => { const [x, y] = c.p([330, 74, 150]); return <g transform={`translate(${x},${y}) scale(${back((t - 47.2) / .4)})`}><circle r={54} fill="#FFCF66" /><path d="M0 -26 V2 L18 14" fill="none" stroke="#3A2503" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>; })()}</>; };
// 10. Petunjuk resmi: dokumen terisi, lalu dua butir dicentang
const S10: React.FC<S> = ({t}) => { const k = back((t - 48.85) / .55), x = CX - 270, y = 690 + (1 - Math.min(1, k)) * 90; const row = (i: number, at: number, s: string) => { const q = back((t - at) / .3); return <g key={i} transform={`translate(${x + 62},${y + 356 + i * 118})`}><rect x={0} y={-36} width={72} height={72} rx={18} fill="#E1E6E1" />{q > 0 && <g transform={`translate(36,0) scale(${q})`}><rect x={-36} y={-36} width={72} height={72} rx={18} fill="#0A7350" /><Check s={1.25} /></g>}<text x={100} y={17} fontFamily="Anton" fontSize={48} fill="#101413" opacity={mix(.32, 1, cl(q))}>{s}</text></g>; };
  return <g opacity={cl(k * 2)}><ellipse cx={CX + 10} cy={1420} rx={260} ry={26} fill="#101413" opacity={.13} />{[3, 2, 1].map(q => <rect key={q} x={x + q * 13} y={y - q * 15} width={540} height={680} rx={26} fill={['#B5EBC9', '#3E8267', '#123F33'][q - 1]} />)}<rect x={x} y={y} width={540} height={680} rx={26} fill="#FBFBF8" stroke="#C9CFC9" strokeWidth={2} />
    <image href={staticFile('variational.png')} x={x + 58} y={y + 56} width={108} height={108} /><text x={x + 192} y={y + 134} fontFamily="Anton" fontSize={66} fill="#101413">Omni</text>
    {[410, 330].map((w, i) => <rect key={i} x={x + 62} y={y + 214 + i * 38} width={w * ez((t - 49.4 - i * .25) / .6)} height={15} rx={7.5} fill={i ? '#8F9A94' : '#101413'} />)}{row(0, 51.9, 'Instructions')}{row(1, 52.9, 'Timing')}
    {t > 50.95 && <g transform={`translate(${x + 520},${y + 610}) scale(${back((t - 50.95) / .4)}) rotate(${10 * Math.sin((t - 50.95) * 14) * Math.exp(-(t - 50.95) * 1.6)})`}><circle r={88} fill="#0A7350" stroke="#FBFBF8" strokeWidth={8} /><path d="M-34 24 H34 C24 12 24 0 24 -10 A24 24 0 0 0 -24 -10 C-24 0 -24 12 -34 24 Z" fill="#fff" /><circle cy={36} r={9} fill="#fff" /></g>}</g>; };
const End: React.FC<S> = ({t, th}) => { const k = back((t - 55) / .5); return <>{[0, 1, 2, 3, 4].map(i => { const r = 182 + i * 44 + 7 * Math.sin(3 * t - i); return <circle key={i} cx={CX} cy={850} r={r * Math.min(1, ez((t - 55 - i * .07) / .5))} fill={i ? 'none' : '#0E1513'} stroke={i ? '#3E8267' : th.green} strokeWidth={i ? 2 : 4} opacity={1 - i * .17} />; })}
  <g transform={`translate(${CX},850) scale(${k})`}><clipPath id="rb"><circle r={166} /></clipPath><image href={staticFile('icon.png')} x={-168} y={-168} width={336} height={336} clipPath="url(#rb)" /></g><Head t={t} at={55.12} s="Follow *@drack.news*" th={th} y={1330} max={112} /><text x={CX} y={1428} textAnchor="middle" fontFamily="Mono" fontSize={39} fill={th.mut} opacity={ez((t - 56.3) / .4)}>One crypto story a day.</text></>; };
type Sc = {a: number; b: number; th: Th; C: React.FC<S>; lab: [number, string][]; heads: [number, string][]; kick?: [number, string]};
export const SC: Sc[] = [
  {a: 0, b: 4.35, th: DARK, C: S1, kick: [-1, 'Circle + Variational'], heads: [[-.3, 'New *partnership*']], lab: [[0, 'SOURCE  /  CIRCLE, 22 DEC 2026']]},
  {a: 4.35, b: 11.95, th: LIGHT, C: S2, heads: [[4.5, "Variational's *Omni*"], [6.75, 'Trading *platform*'], [7.65, 'Will move to *Arc*'], [9.15, 'Developed by *Circle*']], lab: [[0, 'OMNI  /  ON-CHAIN TRADING'], [9.15, 'ARC  /  BLOCKCHAIN BY CIRCLE']]},
  {a: 11.95, b: 17, th: DARK, C: S3, kick: [12.1, 'Total partnership commitment'], heads: [[13.9, '*$300* million']], lab: [[0, 'SOURCES  /  CIRCLE, THE BLOCK']]},
  {a: 17, b: 22.35, th: LIGHT, C: S4, heads: [[17.4, 'That *includes*'], [18.55, '*$100M* investment'], [20.75, 'In *Variational*']], lab: [[0, 'VARIATIONAL RESEARCH  /  SERIES B']]},
  {a: 22.35, b: 30.55, th: DARK, C: S5, heads: [[22.75, 'Circle also *expects*'], [24.4, '*$200M+* in USDC'], [26.95, 'Deposits and *liquidity*'], [28.5, 'Moving to *Arc*']], lab: [[0, 'EXPECTED  /  COMPANY STATEMENT']]},
  {a: 30.55, b: 34.85, th: LIGHT, C: S6, heads: [[31.35, 'Omni *already*'], [32.1, 'Settles in *USDC*']], lab: [[0, 'OMNI  /  SETTLEMENT ASSET']]},
  {a: 34.85, b: 38.75, th: DARK, C: S7, heads: [[35.35, 'The move *changes*'], [36.05, '*Where* it settles']], lab: [[0, 'SAME ASSET  /  NEW NETWORK']]},
  {a: 38.75, b: 44, th: LIGHT, C: S8, heads: [[39.35, '*New* accounts first'], [40.9, 'Settling on *Arc*'], [42.05, 'In the *coming weeks*']], lab: [[0, 'EXPECTED  /  COMING WEEKS']]},
  {a: 44, b: 48.75, th: DARK, C: S9, heads: [[44.75, '*Existing* users'], [45.85, 'Will move *later*'], [46.9, '*Separate* process']], lab: [[0, 'EXISTING USERS  /  LATER MIGRATION']]},
  {a: 48.75, b: 55, th: LIGHT, C: S10, heads: [[49.4, 'Using *Omni*?'], [50.5, 'Watch for *official*'], [51.4, '*Migration* instructions'], [52.5, 'And *timing*']], lab: [[0, 'WATCH  /  OFFICIAL OMNI UPDATES']]},
  {a: 55, b: 61, th: DARK, C: End, heads: [], lab: []},
];
const last = <T,>(l: [number, T][], t: number) => l.filter(q => q[0] <= t).pop();
export const Film: React.FC = () => {
  const t = useCurrentFrame() / 30, s = SC.find(q => t >= q.a && t < q.b)!, h = last(s.heads, t), l = last(s.lab.map(q => [q[0], q[1]] as [number, string]), t); const cnt = s.a === 11.95 && h; const n = Math.round(300 * io((t - 13.95) / .95));
  return <><Audio src={staticFile('audio.wav')} /><Shell t={t} th={s.th}><s.C t={t} th={s.th} />{s.kick && <Kick t={t} at={s.kick[0]} s={s.kick[1]} th={s.th} />}{h && <Head t={t} at={h[0]} s={cnt ? `*$${n}* million` : h[1]} th={s.th} y={s.kick ? 566 : 545} max={s.kick ? 142 : 168} />}{l && <Lab s={l[1]} th={s.th} />}</Shell></>;
};
export const Cover: React.FC = () => <Shell t={0} th={DARK} bar={false} hy={92}><g transform="translate(0,60)"><S1 t={2} th={DARK} still /></g><Kick t={9} at={0} s="Circle + Variational" th={DARK} y={490} /><Head t={9} at={0} s="*$300M* partnership" th={DARK} y={660} still /><Lab s="OMNI IS MOVING TO ARC" th={DARK} /></Shell>;
