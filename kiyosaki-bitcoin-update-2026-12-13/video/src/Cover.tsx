// Cover still (1080x1920): light studio, kicker, bold headline with one Playfair italic word (*word* in meta.json),
// a live render of one model, the green pill and the DRACK logo. Text comes from episode/meta.json "cover".
// node tools/cover.js   (or: npx remotion still Cover out/cover.png)
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { F, INK, SUB_LIGHT, PILL } from './kit';
import META from '../episode/meta.json';

const BG = 'radial-gradient(ellipse 70% 55% at 50% 48%, #EFEFEF 0%, #E6E6E4 55%, #D0D0CD 100%)';
// "quantum *scare*" -> quantum + italic scare
const rich = (s: string) => s.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*')
  ? <span key={i} style={{ ...F.serif(1), fontSize: 'inherit', letterSpacing: 0 }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>);

export const Cover: React.FC = () => {
  const c = META.cover;
  return <AbsoluteFill style={{ background: BG }}>
    <Img src={staticFile('brand/robert-kiyosaki-gage-skidmore.jpg')} style={{ position: 'absolute', top: 650, left: 318, width: 444, height: 571, borderRadius: 27, objectFit: 'contain' }} />
    <div style={{ position: 'absolute', top: 1244, width: '100%', textAlign: 'center', ...F.sans(29, 500), color: SUB_LIGHT }}>File photo · Gage Skidmore / CC BY-SA 3.0</div>
    <div style={{ position: 'absolute', top: 330, width: '100%', textAlign: 'center', ...F.sans(40, 500), letterSpacing: 10, color: SUB_LIGHT }}>{c.kicker}</div>
    <div style={{ position: 'absolute', top: 400, width: '100%', textAlign: 'center', ...F.sans(c.headlineSize ?? 104, 700), lineHeight: 1.02, letterSpacing: -1, color: INK }}>
      {c.headline.map((l: string, i: number) => <div key={i}>{rich(l)}</div>)}
    </div>
    <div style={{ position: 'absolute', top: 1450, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', padding: '22px 46px', borderRadius: 999,
      color: '#fff', ...F.sans(46, 700), letterSpacing: 1, background: `linear-gradient(${PILL.hi} 0%, ${PILL.body} 45%, ${PILL.low} 100%)`, boxShadow: '0 10px 24px rgba(0,0,0,.18)' }}>{c.pill}</div>
    <Img src={staticFile('brand/drack-news-horizontal-light.svg')} style={{ position: 'absolute', top: 1570, left: 390, width: 300 }} />
  </AbsoluteFill>;
};
