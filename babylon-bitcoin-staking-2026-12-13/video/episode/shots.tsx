import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Block, Slab, Shadow, push } from '../src/three';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Visual = 'share' | 'token' | 'settlement' | 'stack';

const ShotCard = ({ t, d, dark, title, detail, visual, kicker }: ShotProps & {
  dark: boolean; title: string; detail: string; visual: Visual; kicker?: string;
}) => {
  const move = eio(seg(t, .12, Math.min(d, 2.25)));
  const swing = Math.sin(t * 1.15) * .045;
  const fg = dark ? PAPER : INK;
  const sub = dark ? SUB_DARK : SUB_LIGHT;
  return <>
    <Stage dark={dark} cam={push(t, d, 8.8, 8.3)} target={[0, .55, 0]} dpr={.8}>
      <group position={[0, .77 + swing, 0]} scale={.66} rotation={[.04, -.26 + t * .13, -.15]}>
        {visual !== 'token' && <group position={[visual === 'settlement' ? lerp(-.77, -.34, move) : -.10, 0, 0]}>
          <Slab size={.88} lines />
        </group>}
        {visual !== 'share' && <group position={[visual === 'token' ? 0 : lerp(1.02, .54, move), -.12, .37]} rotation={[.35, .4 + t * .18, 0]}>
          <Block size={visual === 'token' ? 1.3 : .77} glow={1} />
        </group>}
        {visual === 'stack' && <group position={[-.25, .12, -.21]}><Slab size={.88} lines /></group>}
      </group>
      <Shadow y={-.38} w={2.6} d={1.4} opacity={.55} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label={kicker} k={1} size={33} />}
      <Txt y={1245} x={514} f={F.sans(title.length > 21 ? 59 : 73, 700)} fill={fg}>{title}</Txt>
      <Txt y={1332} x={514} f={F.sans(detail.length > 27 ? 39 : 46, 600)} fill={sub}>{detail}</Txt>
    </Svg>
  </>;
};

const S01: React.FC<ShotProps> = p => <>
  <ShotCard {...p} dark={true} title="Babylon Bitcoin staking" detail="Locked dollar value down 92%" visual="settlement" kicker="DRACK CRYPTO NEWS" />
  <Img src={staticFile('brand/babylon-symbol-orange.svg')} style={{
    position: 'absolute', left: 770, top: 347, width: 96, height: 96, objectFit: 'contain',
  }} />
</>;
const S02: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="$2.48B → $194M" detail="Nov. 25 to Dec. 12 • DefiLlama" visual="stack" />;
const S03: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="Bitcoin gets locked" detail="Helps secure other networks" visual="settlement" />;
const S04: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="Why value falls" detail="Price changes and withdrawals" visual="token" />;
const S05: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="BTC balance fell too" detail="The decline went beyond price" visual="settlement" />;
const S06: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="Borrowing against BTC" detail="The co-founder’s proposed focus" visual="stack" />;
const S07: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="Still a proposal" detail="Governance approval is pending" visual="share" />;
const S09: React.FC<ShotProps> = ({ t }) => {
  const enter = eio(seg(t, 0, .5));
  return <>
    <Img src={staticFile('brand/drack-news-icon.png')} style={{
      position: 'absolute', left: 394, top: 644, width: 240, height: 240, borderRadius: '50%',
      opacity: enter, transform: `scale(${lerp(.89, 1, enter)})`,
    }} />
    <Svg>
      <Txt y={1002} x={514} f={F.sans(62, 700)} fill={PAPER}>@drack.news</Txt>
      <Txt y={1100} x={514} f={F.sans(43, 600)} fill={SUB_DARK}>Follow for one crypto story a day</Txt>
    </Svg>
  </>;
};

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L02'), dark: false, C: S02 },
  { id: 'S03', at: cut('L03'), dark: true, C: S03 },
  { id: 'S04', at: cut('L04'), dark: false, C: S04 },
  { id: 'S05', at: cut('L05'), dark: true, C: S05 },
  { id: 'S06', at: cut('L06'), dark: false, C: S06 },
  { id: 'S07', at: cut('L07'), dark: true, C: S07 },
  { id: 'S09', at: cut('L08'), dark: true, C: S09, mark: false },
];
