import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push } from '../src/three';
import { LedgerStack } from '../src/three/models/LedgerStack';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Side = 'both' | 'shares' | 'bitcoin';
const LedgerCard = ({ t, d, dark, title, detail, side, opening }: ShotProps & {
  dark: boolean; title: string; detail: string; side: Side; opening?: boolean;
}) => {
  const rotate=eio(seg(t,0,2.6));
  return <>
    <Stage dark={dark} cam={push(t,d,9.6,9.14)} target={[0,.61,0]} dpr={.76}>
      <group position={[0,.55,0]} scale={.66} rotation={[.04,-.32+.20*rotate,-.045]}>
        {side!=='bitcoin' && <group position={[side==='both' ? -.72 : 0,0,0]}>
          <LedgerStack count={13} time={t} color="#88cfaa" />
        </group>}
        {side!=='shares' && <group position={[side==='both' ? .72 : 0,0,0]}>
          <LedgerStack count={1} time={t} color="#d18a45" />
        </group>}
      </group>
      <Shadow y={-.36} w={2.5} d={1.45} opacity={.47} />
    </Stage>
    <Svg>
      {opening && <Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33} />}
      <Txt y={1235} x={514} f={F.sans(title.length>22 ? 52 : 67,700)} fill={dark ? PAPER : INK}>{title}</Txt>
      <Txt y={1324} x={514} f={F.sans(detail.length>30 ? 37 : 44,600)} fill={dark ? SUB_DARK : SUB_LIGHT}>{detail}</Txt>
    </Svg>
    {opening && <Img src={staticFile('brand/bitcoin-project-icon.png')} style={{
      position:'absolute',left:456,top:398,width:116,height:116,objectFit:'contain',
    }} />}
  </>;
};
const S01: React.FC<ShotProps> = p => <LedgerCard {...p} dark opening title="$307.2M vs. $23.8M" detail="Stock buybacks vs. Bitcoin buys" side="both" />;
const S02: React.FC<ShotProps> = p => <LedgerCard {...p} dark={false} title="Two uses of cash" detail="Strategy’s December 14 filing" side="both" />;
const S03: React.FC<ShotProps> = p => <LedgerCard {...p} dark title="Preferred buybacks" detail="Funded by common stock sales" side="shares" />;
const S04: React.FC<ShotProps> = p => <LedgerCard {...p} dark={false} title="500 BTC added" detail="Also funded by common stock sales" side="bitcoin" />;
const S04B: React.FC<ShotProps> = p => <LedgerCard {...p} dark={false} title="853,500 BTC held" detail="Reported holdings on December 13" side="bitcoin" />;
const S05: React.FC<ShotProps> = p => <LedgerCard {...p} dark title="Nearly 13× as much" detail="Preferred buybacks vs. Bitcoin buys" side="both" />;
const S06: React.FC<ShotProps> = p => <LedgerCard {...p} dark={false} title="Track where cash goes" detail="Check the next filing" side="both" />;
const S07: React.FC<ShotProps> = ({t}) => {
  const enter=eio(seg(t,0,.5));
  return <>
    <Img src={staticFile('brand/drack-news-icon.png')} style={{
      position:'absolute',left:394,top:644,width:240,height:240,borderRadius:'50%',
      opacity:enter,transform:`scale(${lerp(.89,1,enter)})`,
    }} />
    <Svg>
      <Txt y={1002} x={514} f={F.sans(62,700)} fill={PAPER}>@drack.news</Txt>
      <Txt y={1100} x={514} f={F.sans(43,600)} fill={SUB_DARK}>Follow for one crypto story a day</Txt>
    </Svg>
  </>;
};
export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: S01 },
  { id: 'S02', at: cut('L02'), dark: false, C: S02 },
  { id: 'S03', at: cut('L03'), dark: true, C: S03 },
  { id: 'S04', at: cut('L04'), dark: false, C: S04 },
  { id: 'S04B', at: cut('L04B'), dark: false, C: S04B },
  { id: 'S05', at: cut('L05'), dark: true, C: S05 },
  { id: 'S06', at: cut('L06'), dark: false, C: S06 },
  { id: 'S07', at: cut('L07'), dark: true, C: S07, mark: false },
];
