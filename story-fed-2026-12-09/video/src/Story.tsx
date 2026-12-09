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
  {/* US flag panel (drawn in code: 13 stripes, 50 stars), Warsh cut out in front of it */}
  <div style={{ position: 'absolute', top: 600, left: 150, width: 780, height: 560, borderRadius: 36, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,.25)', border: '6px solid #fff' }}>
    <svg width={780} height={560} viewBox="0 0 780 560" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={0} y={i * 560 / 13} width={780} height={560 / 13 + .5} fill={i % 2 ? '#FFFFFF' : '#B22234'} />)}
      <rect x={0} y={0} width={330} height={560 * 7 / 13} fill="#3C3B6E" />
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: r % 2 ? 5 : 6 }, (_, c) => {
        const x = 27 + c * 55 + (r % 2 ? 27.5 : 0), y = 18 + r * 30;
        const pts = Array.from({ length: 10 }, (_, k) => { const ang = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 4.2 : 10.5; return `${x + rr * Math.cos(ang)},${y + rr * Math.sin(ang)}`; }).join(' ');
        return <polygon key={r + '-' + c} points={pts} fill="#FFFFFF" />; }))}
      <defs><linearGradient id="wave" x1="0" x2="1" y1="0" y2="0">
        {[0, .18, .36, .54, .72, .9, 1].map((o, i) => <stop key={i} offset={o} stopColor="#000" stopOpacity={i % 2 ? .02 : .16} />)}
      </linearGradient></defs>
      <rect x={0} y={0} width={780} height={560} fill="url(#wave)" />
      <rect x={0} y={0} width={780} height={560} fill="#000" opacity={.12} />
    </svg>
  </div>
  <div style={{ position: 'absolute', top: 480, left: 150, width: 780, height: 680, overflow: 'hidden', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}>
    <Img src={staticFile('story/warsh_cut.png')} style={{ position: 'absolute', top: 30, left: 150, width: 480, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.35))' }} />
  </div>
  <div style={{ position: 'absolute', top: 1085, left: 150, width: 780, textAlign: 'center' }}>
    <span style={{ display: 'inline-block', padding: '10px 28px', borderRadius: 14, background: 'rgba(17,17,17,.82)', color: '#fff', ...F.sans(32, 700) }}>Kevin Warsh <span style={{ ...F.sans(22, 500), letterSpacing: 2, opacity: .85 }}>· FED CHAIR</span></span>
  </div>
  <Row top={1225} k="Decision" v="2:00 PM ET · 02:00 WIB" />
  <Row top={1300} k="Rate now" v="3.75% to 4.00%" />
  <Row top={1375} k="Oct meeting" v="Held, vote 10 to 2" />
  <Row top={1450} k="Press talk" v="2:30 PM ET · 02:30 WIB" />
  <div style={{ position: 'absolute', top: 1545, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', padding: '18px 40px', borderRadius: 999, color: '#fff', ...F.sans(38, 700),
    background: `linear-gradient(${PILL.hi} 0%, ${PILL.body} 45%, ${PILL.low} 100%)`, boxShadow: '0 10px 24px rgba(0,0,0,.18)' }}>Dec 9, 2026</div>
  <Img src={staticFile('brand/drack-news-horizontal-light.svg')} style={{ position: 'absolute', top: 1650, left: 410, width: 260 }} />
  <div style={{ position: 'absolute', top: 1745, width: '100%', textAlign: 'center', ...F.sans(18, 500), color: SUB_LIGHT }}>Photo: The White House, May 22, 2026 (public domain, background removed). Source: federalreserve.gov. Not financial advice.</div>
</AbsoluteFill>;
