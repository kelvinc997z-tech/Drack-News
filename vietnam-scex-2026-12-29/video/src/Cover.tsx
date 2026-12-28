// Cover still (1080x1920): light studio, kicker, bold headline with one Playfair italic word (*word* in meta.json),
// a live render of one model, the green pill and the DRACK logo. Text comes from episode/meta.json "cover".
// node tools/cover.js   (or: npx remotion still Cover out/cover.png)
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { Stage, Coin, Padlock, Key, Chip, Block, Scale } from './three';
import { F, INK, SUB_LIGHT, PILL } from './kit';
import { SignatureSwitch } from './three/models/SignatureSwitch';
import { TransferGate } from './three/models/TransferGate';
import { ShareConversion, PartnerMarks } from '../episode/share-conversion';
import META from '../episode/meta.json';

const BG = 'radial-gradient(ellipse 70% 55% at 50% 48%, #EFEFEF 0%, #E6E6E4 55%, #D0D0CD 100%)';
// one hero object per cover; add a case when a new model should be available as a cover
const HERO: Record<string, React.ReactNode> = {
  'share-conversion': <group position={[0,.55,0]} scale={.62}><ShareConversion progress={.5}/></group>,
  'node-patch': <group position={[0,.55,0]} scale={.57}><TransferGate travel={.62} done={1}/></group>,
  'signature-switch': <group position={[0, .55, 0]} scale={.57}><SignatureSwitch open={.75} move={.54} /></group>,
  padlock: <group position={[0, .22, 0]} rotation={[0, .25, 0]}><Padlock size={.46} /></group>,
  coin: <group position={[0, .62, 0]}><Coin size={.42} rot={.5} tilt={.15} /></group>,
  key: <group position={[-.35, .62, 0]} rotation={[0, .3, -.4]}><Key size={.5} /></group>,
  chip: <group position={[0, .45, 0]} rotation={[.5, .5, 0]}><Chip size={.62} /></group>,
  scale: <group position={[0, .3, 0]} rotation={[0, .3, 0]}><Scale size={.4} progress={.45} glow={1} /></group>,
  block: <group position={[0, .62, 0]} rotation={[.3, .6, 0]}><Block size={.7} glow={1} /></group>,
};
// "quantum *scare*" -> quantum + italic scare
const rich = (s: string) => s.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*')
  ? <span key={i} style={{ ...F.serif(1), fontSize: 'inherit', letterSpacing: 0 }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>);

export const Cover: React.FC = () => {
  const c = META.cover;
  return <AbsoluteFill style={{ background: BG }}>
    <div style={{ position: 'absolute', top: 690, left: 260, width: 560, height: 762, WebkitMaskImage: 'radial-gradient(ellipse 48% 50% at 50% 50%, #000 70%, transparent 100%)' }}>
      <div style={{ position: 'absolute', left: -260, top: -690, width: 1080, height: 1920 }}>
        <Stage cam={c.model === 'signature-switch' ? [3.4, 4.5, 7.9] : [0, 1.2, 8.6]} target={[0, .55, 0]}>{HERO[c.model] ?? HERO.padlock}</Stage>
      </div>
    </div>
    <div style={{ position: 'absolute', top: 330, width: '100%', textAlign: 'center', ...F.sans(40, 500), letterSpacing: 10, color: SUB_LIGHT }}>{c.kicker}</div>
    <div style={{ position: 'absolute', top: 400, width: '100%', textAlign: 'center', ...F.sans(c.headlineSize ?? 104, 700), lineHeight: 1.02, letterSpacing: -1, color: INK }}>
      {c.headline.map((l: string, i: number) => <div key={i}>{rich(l)}</div>)}
    </div>
    <PartnerMarks top={660} />
    <div style={{ position: 'absolute', top: 1450, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', padding: '22px 46px', borderRadius: 999,
      color: '#fff', ...F.sans(46, 700), letterSpacing: 1, background: `linear-gradient(${PILL.hi} 0%, ${PILL.body} 45%, ${PILL.low} 100%)`, boxShadow: '0 10px 24px rgba(0,0,0,.18)' }}>{c.pill}</div>
    <Img src={staticFile('brand/drack-news-horizontal-light.svg')} style={{ position: 'absolute', top: 1570, left: 390, width: 300 }} />
  </AbsoluteFill>;
};
