// Story still (1080x1920): DRACK News light studio design for an Instagram Story. Fed day, Dec 9, 2026.
// Photo: Kevin Warsh delivering remarks at his swearing-in, White House, May 22, 2026; public domain (Wikimedia Commons).
// Facts: federalreserve.gov (Oct 28, 2026 FOMC statement; FOMC calendar), see STORY_FACTS.md.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { F, INK, SUB_LIGHT, PILL } from './kit';

const BG = 'radial-gradient(ellipse 70% 55% at 50% 40%, #F4F4F1 0%, #E9E9E6 55%, #CFCFCC 100%)';
const Row = ({ k, v, top }: { k: string; v: string; top: number }) =>
  <div style={{ position: 'absolute', top, left: 100, right: 100, display: 'flex', alignItems: 'baseline', gap: 24, borderTop: '2px solid rgba(17,17,17,.12)', paddingTop: 18 }}>
    <div style={{ ...F.sans(30, 600), color: SUB_LIGHT, letterSpacing: 3, width: 270, textTransform: 'uppercase' }}>{k}</div>
    <div style={{ ...F.sans(40, 700), color: INK, whiteSpace: 'nowrap' }}>{v}</div>
  </div>;

export const Story: React.FC = () => <AbsoluteFill style={{ background: BG }}>
  <div style={{ position: 'absolute', top: 250, width: '100%', textAlign: 'center', ...F.sans(36, 500), letterSpacing: 9, color: SUB_LIGHT }}>DRACK NEWS · FED DAY</div>
  <div style={{ position: 'absolute', top: 310, width: '100%', textAlign: 'center', ...F.sans(100, 700), lineHeight: 1.02, letterSpacing: -1, color: INK }}>
    <div>The Fed decides</div><div><span style={{ ...F.serif(1), fontSize: 'inherit' }}>rates today</span></div>
  </div>
  <div style={{ position: 'absolute', top: 580, left: 300, width: 480, height: 600, borderRadius: 36, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,.25)', border: `6px solid #fff` }}>
    <Img src={staticFile('story/warsh.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 0 22px', textAlign: 'center', background: 'linear-gradient(transparent, rgba(0,0,0,.72))', color: '#fff', ...F.sans(34, 700) }}>
      Kevin Warsh<div style={{ ...F.sans(24, 500), letterSpacing: 2, opacity: .85, marginTop: 4 }}>FED CHAIR</div>
    </div>
  </div>
  <Row top={1225} k="Decision" v="2:00 PM ET · 02:00 WIB" />
  <Row top={1300} k="Rate now" v="3.75% to 4.00%" />
  <Row top={1375} k="Oct meeting" v="Held, vote 10 to 2" />
  <Row top={1450} k="Press talk" v="2:30 PM ET · 02:30 WIB" />
  <div style={{ position: 'absolute', top: 1545, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', padding: '18px 40px', borderRadius: 999, color: '#fff', ...F.sans(38, 700),
    background: `linear-gradient(${PILL.hi} 0%, ${PILL.body} 45%, ${PILL.low} 100%)`, boxShadow: '0 10px 24px rgba(0,0,0,.18)' }}>Dec 9, 2026</div>
  <Img src={staticFile('brand/drack-news-horizontal-light.svg')} style={{ position: 'absolute', top: 1650, left: 410, width: 260 }} />
  <div style={{ position: 'absolute', top: 1745, width: '100%', textAlign: 'center', ...F.sans(18, 500), color: SUB_LIGHT }}>Photo: The White House, May 22, 2026 (public domain). Source: federalreserve.gov. Not financial advice.</div>
</AbsoluteFill>;
