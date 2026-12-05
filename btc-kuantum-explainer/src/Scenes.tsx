// The 16 scenes (one per voice line). t = seconds since the scene started; beats come from the voice's word times (wt()).
// 3D objects: @remotion/three (src/three/kit.tsx). Type, pills, rings and counters: SVG (src/ui.tsx). All text stays in x 60–960, y 220–1540.
import React from 'react';
import { Studio, Coin, Shadow, Padlock, Key, Chip, Domino, Slab, Block, gloss, glow } from './three/kit';
import { CYAN, INK, LIGHT_TXT, DARK_TXT, GREY, F, Txt, Rise, Pill, Flip, Ring, DrackMark, seg, lerp, eo, eio, clamp, wt, scene } from './ui';

type SC = React.FC<{ t: number }>;
const M_DOCLINE = gloss('#c9ccd1', .5), M_DOCTAB = glow(CYAN, 1.2);
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>{children}</svg>;
const push = (id: string, t: number, z0 = 9.6, z1 = 8.6): [number, number, number] => { const S = scene(id); return [0, 1.2, lerp(z0, z1, eio(seg(t, 0, S.B - S.A)))]; };

// L01 · dark · cold open as a typographic fact card
const L01: SC = ({ t }) => {
  const a = wt('L01', 'tiga'), b = wt('L01', 'bitcoin'), c = wt('L01', 'agustus');
  const out = 1 - seg(t, b - .25, b);
  return <Svg>
    {out > 0 && <g opacity={out}><Rise t={t} a={a} y={0}><Txt y={1010} f={F.num(300)} fill={DARK_TXT}>3 hari</Txt></Rise></g>}
    <Rise t={t} a={b} y={0}>
      <Txt y={700} f={F.mono(26)} fill={GREY} ls={4}>BTC · 3–5 DES 2026</Txt>
      <Txt y={880} f={F.sans(96, 900)} fill={DARK_TXT}>“Terendah</Txt>
      <Txt y={990} f={F.sans(96, 900)} fill={DARK_TXT}>sejak</Txt>
    </Rise>
    <Rise t={t} a={c - .1} y={0}><Txt y={1100} f={F.sans(96, 900)} fill={CYAN}>Agustus 2024.”</Txt></Rise>
  </Svg>;
};

// L02 · light · the big number on a chrome ₿ coin
const L02: SC = ({ t }) => {
  const f1 = wt('L02', '41.400');
  return <>
    <Studio cam={push('L02', t)} target={[0, .35, 0]}>
      <group position={[0, .9 - .25 * eio(seg(t, f1, f1 + 1.2)), 0]}><Coin rot={t * .55} tilt={.18} scale={.62} /></group>
      <Shadow y={-.3} w={2.2} d={1.0} opacity={.7} />
    </Studio>
    <Svg>
      <Rise t={t} a={wt('L02', 'dari')} y={0}><Txt y={1180} f={F.mono(24)} fill={GREY} ls={4}>BTC · SEKITAR · PERKIRAAN</Txt></Rise>
      {t >= wt('L02', 'dari') && <Flip y={1220} from="$50.700" to={t < f1 ? '$50.700' : '$41.400'} t0={f1} t={t} dark={false} tw={92} th={136} />}
      <Rise t={t} a={f1 + .5} y={0}><Txt y={1440} f={F.sans(30, 700)} fill={LIGHT_TXT}>Kamis → Sabtu</Txt></Rise>
    </Svg>
  </>;
};

// L03 · dark · "let us explain": not a hack, one word
const L03: SC = ({ t }) => {
  const a = wt('L03', 'pemicunya'), b = wt('L03', 'bukan'), q = wt('L03', 'kuantum');
  const strike = eo(seg(t, b + .7, b + 1.0));
  return <Svg>
    <Rise t={t} a={a} y={0}><Txt y={760} f={F.sans(64, 700)} fill={DARK_TXT}>Pemicunya?</Txt></Rise>
    <Rise t={t} a={b} y={0}>
      <Txt y={880} f={F.sans(44, 700)} fill={GREY}>peretasan</Txt>
      <line x1={420} x2={lerp(420, 660, strike)} y1={866} y2={866} stroke={GREY} strokeWidth={4} />
    </Rise>
    <Rise t={t} a={q - .05} y={0} dur={.5}><Txt y={1120} f={F.serif(150)} fill={CYAN}>kuantum.</Txt></Rise>
  </Svg>;
};

// L04 · light · 2 Dec: three documents rise, one per agency
const L04: SC = ({ t }) => {
  const ag = [wt('L04', 'nsa'), wt('L04', 'cisa'), wt('L04', 'gedung')], kr = wt('L04', 'kriptografi');
  const names = ['NSA', 'CISA', 'GEDUNG PUTIH'], xs = [-.6, 0, .6], px = [262, 540, 818];
  return <>
    <Studio cam={push('L04', t, 10.5, 9.6)} target={[0, .3, 0]}>
      {xs.map((x, i) => { const k = eo(seg(t, ag[i], ag[i] + .45)); return k > 0 &&
        <group key={i} position={[x, .55 - (1 - k) * .6, 0]} rotation={[-.12, (i - 1) * -.28, 0]} scale={.4}><Slab />
          {[.45, .2, -.05, -.3].map(y => <mesh key={y} position={[-.05, y, .05]} material={M_DOCLINE}><boxGeometry args={[i === 2 && y === -.3 ? .6 : .95, .07, .01]} /></mesh>)}
          <mesh position={[-.38, .72, .05]} material={M_DOCTAB}><boxGeometry args={[.42, .1, .01]} /></mesh>
        </group>; })}
      <Shadow y={-.1} w={3.2} d={1} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={470} label="RABU · 2 DES 2026" k={seg(t, wt('L04', 'rabu'), wt('L04', 'rabu') + .3)} />
      {names.map((n, i) => <Rise key={n} t={t} a={ag[i]} y={0}><Txt x={px[i]} y={1255} f={F.sans(n.length > 5 ? 28 : 34, 900)} fill={LIGHT_TXT} ls={1}>{n}</Txt></Rise>)}
      <Rise t={t} a={kr} y={0}><Txt y={1400} f={F.sans(40, 700)} fill={LIGHT_TXT}>→ kriptografi tahan kuantum</Txt></Rise>
    </Svg>
  </>;
};

// L05 · light · the metaphor: padlock (seen by all) + key (owner only)
const L05: SC = ({ t }) => {
  const g = wt('L05', 'gemboknya'), k = wt('L05', 'kuncinya');
  const kk = eo(seg(t, k, k + .6));
  return <>
    <Studio cam={push('L05', t)} target={[0, .35, 0]}>
      <group position={[-.4 * kk, .55, 0]} rotation={[0, .35 + t * .05, 0]}><Padlock scale={.42} /></group>
      {kk > 0 && <group position={[.12, .35 + (1 - kk) * .8, .3]} rotation={[0, 0, -.6 + t * .1]}><Key scale={.3 * kk} /></group>}
      <Shadow y={-.55} w={3.2} d={1.2} opacity={.6} />
    </Studio>
    <Svg>
      <Pill x={kk > 0 ? 395 : 540} y={1250} label="GEMBOK · TERLIHAT SEMUA" k={seg(t, g, g + .3)} size={24} />
      <Pill x={735} y={1350} label="KUNCI · HANYA PEMILIK" k={seg(t, k, k + .3)} filled size={24} />
    </Svg>
  </>;
};

// L06 · dark · a big enough quantum chip could, in theory, guess the key
const L06: SC = ({ t }) => {
  const q = wt('L06', 'komputer'), th = wt('L06', 'teori'), g = wt('L06', 'menebak');
  const scan = seg(t, g, g + 1.6);
  return <>
    <Studio dark cam={[Math.sin(t * .15) * 2.2, 3.6, 8.2 - t * .08]} target={[0, .2, 0]}>
      <group position={[0, .3, 0]} rotation={[0, t * .12, 0]}><Chip pulse={.5 + .5 * Math.sin(t * 4) * seg(t, q, q + .5)} scale={.5} /></group>
    </Studio>
    <Svg>
      {[0, 1, 2].map(i => { const p = (scan * 3 - i) % 1; return scan > 0 && scan < 1 && p > 0 ?
        <circle key={i} cx={540} cy={870} r={200 + p * 330} fill="none" stroke={CYAN} strokeOpacity={(1 - p) * .55} strokeWidth={3} /> : null; })}
      <Pill y={1250} label="SECARA TEORI" k={seg(t, th, th + .3)} dark />
      <Rise t={t} a={g} y={0}>
        <g transform="translate(470,1330)" opacity={.95}>
          <circle cx={0} cy={40} r={30} fill="none" stroke={CYAN} strokeWidth={6} strokeDasharray="10 8" />
          <line x1={30} y1={40} x2={140} y2={40} stroke={CYAN} strokeWidth={6} strokeDasharray="10 8" />
          <line x1={110} y1={40} x2={110} y2={64} stroke={CYAN} strokeWidth={6} /><line x1={132} y1={40} x2={132} y2={64} stroke={CYAN} strokeWidth={6} />
        </g>
        <Txt y={1460} f={F.mono(24)} fill={GREY} ls={3}>KUNCI DITEBAK DARI GEMBOK?</Txt>
      </Rise>
    </Svg>
  </>;
};

// L07 · light · reality check: the machine doesn't exist; two statements (summaries)
const L07: SC = ({ t }) => {
  const b = wt('L07', 'belum'), an = wt('L07', 'anthropic'), ns = wt('L07', 'nsa');
  return <>
    <Studio cam={[0, 3.4, 9.2 - t * .05]} target={[0, .5, 0]}>
      <group position={[0, 1.05, 0]} rotation={[0, .5 + t * .04, 0]}><Chip pulse={0} scale={.42} /></group>
      <Shadow y={.7} w={2.6} d={2.6} opacity={.5} />
    </Studio>
    <Svg>
      <Pill y={940} label="BELUM ADA" k={seg(t, b, b + .3)} filled size={34} />
      {[[an, 'ANTHROPIC', 'tak berdampak praktis', 1120], [ns, 'NSA', 'tak ada ancaman langsung', 1290]].map(([a, who, what, y]: any) =>
        <Rise key={who} t={t} a={a} y={0}>
          <rect x={150} y={y} width={780} height={130} rx={22} fill="rgba(255,255,255,.82)" stroke="rgba(0,0,0,.06)" />
          <rect x={150} y={y} width={8} height={130} rx={4} fill={CYAN} />
          <Txt x={190} y={y + 48} anchor="start" f={F.mono(22)} fill={GREY} ls={3}>{who} · RINGKASAN</Txt>
          <Txt x={190} y={y + 100} anchor="start" f={F.sans(40, 700)} fill={LIGHT_TXT}>{what}</Txt>
        </Rise>)}
    </Svg>
  </>;
};

// L08 · dark · fear moves: dominoes fall; liquidations and ETF outflow (reported)
const L08: SC = ({ t }) => {
  const f = wt('L08', 'rasa'), li = wt('L08', 'likuidasi'), et = wt('L08', 'arus');
  const N = 7;
  return <>
    <Studio dark cam={[2.6, 2.6, 9.4 - t * .06]} target={[.2, -.1, 0]}>
      <group scale={.2} position={[-.1, .5, 0]}>{Array.from({ length: N }, (_, i) => <Domino key={i} x={-3.0 + i * .95} tip={eio(seg(t, f + i * .17, f + i * .17 + .32)) * (i === N - 1 ? 1.08 : .62)} />)}
      <Shadow y={-1.01} w={8} d={2.2} opacity={.8} /></group>
    </Studio>
    <Svg>
      <Txt y={1100} f={F.mono(22)} fill={GREY} ls={4} o={eo(seg(t, li - .3, li))}>DILAPORKAN · PERKIRAAN</Txt>
      <Rise t={t} a={li} y={0}>
        <Txt y={1240} f={F.num(120)} fill={DARK_TXT}>≈ $3,8 M</Txt>
        <Txt y={1290} f={F.sans(30, 700)} fill={GREY}>likuidasi · 24 jam</Txt>
      </Rise>
      <Rise t={t} a={et} y={0}>
        <Txt y={1420} f={F.num(96)} fill={CYAN}>−$715,6 jt</Txt>
        <Txt y={1468} f={F.sans(30, 700)} fill={GREY}>arus keluar ETF Bitcoin spot AS · sehari</Txt>
      </Rise>
    </Svg>
  </>;
};

// L09 · light · "we've seen this before"
const L09: SC = ({ t }) => <Svg>
  <Rise t={t} a={wt('L09', 'tapi')} y={0} dur={.5}><Txt y={960} f={F.sans(62, 700)} fill={LIGHT_TXT}>Kita pernah melihat ini.</Txt></Rise>
</Svg>;

// L10 · light · Taproot: signalling ring fills to 90%, then active (Nov 2021)
const L10: SC = ({ t }) => {
  const tt = wt('L10', 'tanda'), ju = wt('L10', 'juni'), nn = wt('L10', '90'), no = wt('L10', 'november'), ta = wt('L10', 'taproot');
  const p = .9 * eio(seg(t, ju + .3, nn + .25));
  return <>
    <Studio cam={[0, 1.2, 9.4 - t * .03]} target={[0, .45, 0]}>
      <group position={[0, .94, 0]}><Coin rot={t * .5} tilt={.12} scale={.38} glowRim={t >= ta ? 1 : 0} /></group>
    </Studio>
    <Svg>
      <Pill y={420} label="TANDA TANGAN SCHNORR" k={seg(t, tt, tt + .3)} size={24} />
      <Ring cy={760} r={260} p={p} w={12} />
      <Txt y={1130} f={F.num(100)} fill={p > 0 ? LIGHT_TXT : 'transparent'} o={seg(t, ju + .3, ju + .5)}>{Math.round(p * 100)}%</Txt>
      <Txt y={1176} f={F.mono(22)} fill={GREY} ls={3} o={seg(t, ju + .3, ju + .5)}>SINYAL PENAMBANG · AMBANG</Txt>
      {/* timeline */}
      <g opacity={eo(seg(t, ju, ju + .3))}>
        <line x1={170} x2={910} y1={1330} y2={1330} stroke="rgba(0,0,0,.18)" strokeWidth={3} />
        <circle cx={300} cy={1330} r={9} fill={LIGHT_TXT} /><circle cx={780} cy={1330} r={9} fill={t >= no ? CYAN : 'rgba(0,0,0,.25)'} />
      </g>
      <Pill x={300} y={1260} label="JUN 2021" k={seg(t, ju, ju + .3)} size={24} />
      <Pill x={780} y={1260} label="14 NOV 2021" k={seg(t, no, no + .3)} size={24} filled />
      <Rise t={t} a={ta} y={0}><Txt x={780} y={1410} f={F.sans(34, 900)} fill={LIGHT_TXT}>Taproot aktif</Txt></Rise>
    </Svg>
  </>;
};

// L11 · light · the recipe exists: NIST post-quantum standards (Aug 2024), a new padlock closes
const L11: SC = ({ t }) => {
  const ag = wt('L11', 'agustus'), ni = wt('L11', 'nist'), st = wt('L11', 'standar');
  return <>
    <Studio cam={push('L11', t)} target={[0, .35, 0]}>
      <group position={[0, .75, 0]} rotation={[0, -.4 + t * .06, 0]}><Padlock scale={.6} accent={1} open={1 - eio(seg(t, st, st + .6))} /></group>
      <Shadow y={-.4} w={3} d={1.1} opacity={.6} />
    </Studio>
    <Svg>
      <Pill y={470} label="AGUSTUS 2024" k={seg(t, ag, ag + .3)} filled />
      <Rise t={t} a={ni} y={0}>
        <Txt y={1270} f={F.sans(54, 900)} fill={LIGHT_TXT}>NIST</Txt>
        <Txt y={1330} f={F.sans(32, 700)} fill={LIGHT_TXT}>standar kriptografi pasca-kuantum</Txt>
        <Txt y={1390} f={F.mono(24)} fill={GREY} ls={3}>FIPS 203 · 204 · 205</Txt>
      </Rise>
    </Svg>
  </>;
};

// L12 · dark · "it's 2021 again." — flip counter + italic serif
const L12: SC = ({ t }) => {
  const y = wt('L12', '2021'), l = wt('L12', 'lagi');
  return <Svg>
    <Rise t={t} a={wt('L12', 'jadi')} y={0}><Txt y={760} f={F.sans(44, 700)} fill={DARK_TXT}>Ini</Txt></Rise>
    {t >= wt('L12', 'jadi') && <Flip y={820} from="2026" to={t < y ? '2026' : '2021'} t0={y} t={t} tw={150} th={210} gap={14} />}
    <Rise t={t} a={l} y={0} dur={.5}><Txt y={1200} f={F.serif(120)} fill={DARK_TXT}>lagi.</Txt></Rise>
  </Svg>;
};

// L13 · dark · the real question: who migrates, and when — a grid of blocks turning cyan
const L13: SC = ({ t }) => {
  const si = wt('L13', 'siapa'), mg = wt('L13', 'bermigrasi'), ka = wt('L13', 'kapan');
  const lit = (i: number, j: number) => seg(t, mg + ((i * 7 + j * 3) % 11) * .12, mg + ((i * 7 + j * 3) % 11) * .12 + .05);
  return <>
    <Studio dark cam={[18 + Math.sin(t * .2) * 1.6, 17.2, 18]} target={[0, -.3, 0]} fov={30}>
      {Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => {
        const h = ((i * 3 + j * 5) % 4 === 0) ? 1 : 0;
        return <group key={`${i}${j}`} position={[(i - 2) * 1.05, h * .62 + .4 * Math.sin(t * .8 + i + j) * .1, (j - 2) * 1.05]}><Block size={.62} lit={(i + j) % 3 === 0 ? lit(i, j) : 0} /></group>;
      }))}
    </Studio>
    <Svg>
      <Rise t={t} a={wt('L13', 'pertanyaannya')} y={0}><Txt y={520} f={F.sans(40, 700)} fill={DARK_TXT}>Bukan “apakah bisa berubah”.</Txt></Rise>
      <Pill x={380} y={1360} label="SIAPA?" k={seg(t, si, si + .3)} dark size={34} />
      <Pill x={700} y={1360} label="KAPAN?" k={seg(t, ka, ka + .3)} filled size={34} />
    </Svg>
  </>;
};

// L14 · light · what to watch
const L14: SC = ({ t }) => {
  const rows: [number, string, string, string][] = [[wt('L14', 'fomc'), '8–9', 'DES', 'Rapat FOMC The Fed'], [wt('L14', 'arus'), 'ETF', 'ARUS', 'Arus ETF Bitcoin'], [wt('L14', 'kabar'), 'Q', 'ISU', 'Kabar lanjutan isu kuantum']];
  return <Svg>
    <Rise t={t} a={wt('L14', 'yang')} y={0}><Txt y={560} f={F.sans(56, 900)} fill={LIGHT_TXT}>Yang perlu dipantau</Txt></Rise>
    {rows.map(([a, big, small, label], i) => { const y = 660 + i * 230; return <Rise key={i} t={t} a={a} y={0}>
      <rect x={90} y={y} width={840} height={190} rx={28} fill="rgba(255,255,255,.85)" stroke="rgba(0,0,0,.05)" />
      <rect x={120} y={y + 25} width={140} height={140} rx={20} fill={i === 0 ? CYAN : INK} />
      <Txt x={190} y={y + 70} f={F.mono(20)} fill={i === 0 ? INK : '#9aa0a8'} ls={3}>{small}</Txt>
      <Txt x={190} y={y + 138} f={F.num(big.length > 2 ? 54 : 62)} fill={i === 0 ? INK : '#f2f3f5'}>{big}</Txt>
      <Txt x={300} y={y + 110} anchor="start" f={F.sans(38, 700)} fill={LIGHT_TXT}>{label}</Txt>
    </Rise>; })}
  </Svg>;
};

// L15 · dark · the line + disclaimer
const L15: SC = ({ t }) => <Svg>
  <Rise t={t} a={wt('L15', 'ancamannya')} y={0}><Txt y={820} f={F.sans(54, 900)} fill={DARK_TXT}>Ancamannya belum nyata.</Txt></Rise>
  <Rise t={t} a={wt('L15', 'kepanikannya')} y={0}><Txt y={930} f={F.sans(54, 900)} fill={CYAN}>Kepanikannya nyata.</Txt></Rise>
  <Rise t={t} a={wt('L15', 'angka')} y={0}><Txt y={1160} f={F.mono(24)} fill={GREY} ls={3}>ANGKA PERKIRAAN · BUKAN SARAN KEUANGAN</Txt></Rise>
</Svg>;

// L16 · dark · CTA
const L16: SC = ({ t }) => {
  const f = wt('L16', 'follow');
  return <>
    <Studio dark cam={[0, 1.2, 9]} target={[0, .4, 0]}>
      <group position={[0, 1.15, 0]}><Coin rot={t * .6} tilt={.15} scale={.4} glowRim={1} /></group>
    </Studio>
    <Svg>
      <Rise t={t} a={.05} y={0}><DrackMark x={540 - 165} y={980} s={2.2} /></Rise>
      <Rise t={t} a={.2} y={0}><Txt y={1180} f={F.num(64)} fill={DARK_TXT} ls={2}>DRACK News</Txt></Rise>
      <Pill y={1330} label="FOLLOW DRACK NEWS" k={seg(t, f, f + .3)} filled size={34} />
    </Svg>
  </>;
};

export const SCENE_VIEW: Record<string, { C: SC; dark: boolean }> = {
  L01: { C: L01, dark: true }, L02: { C: L02, dark: false }, L03: { C: L03, dark: true }, L04: { C: L04, dark: false },
  L05: { C: L05, dark: false }, L06: { C: L06, dark: true }, L07: { C: L07, dark: false }, L08: { C: L08, dark: true },
  L09: { C: L09, dark: false }, L10: { C: L10, dark: false }, L11: { C: L11, dark: false }, L12: { C: L12, dark: true },
  L13: { C: L13, dark: true }, L14: { C: L14, dark: false }, L15: { C: L15, dark: true }, L16: { C: L16, dark: true },
};
