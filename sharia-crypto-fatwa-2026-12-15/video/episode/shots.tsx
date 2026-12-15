import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push, Coin, Slab, Scale, Scroll } from '../src/three';
import { Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Visual = 'scale' | 'scroll' | 'backing';
const Card = ({t,d,dark,title,detail,visual,kicker}: ShotProps & {
  dark: boolean; title: string; detail: string; visual: Visual; kicker?: boolean;
}) => {
  const move=eio(seg(t,0,2.3));
  return <>
    <Stage dark={dark} cam={push(t,d,9.5,9.05)} target={[0,.63,0]} dpr={.76}>
      <group position={[0,.64,0]} scale={.60} rotation={[.02,-.31+move*.19,-.04]}>
        {visual==='scale' && <Scale material="white" size={.86} progress={move} glow={move} />}
        {visual==='scroll' && <Scroll size={.78} progress={.14+.60*move} />}
        {visual==='backing' && <>
          <group position={[-.15,-.12,0]}><Slab size={.78} lines /></group>
          <group position={[lerp(.96,.50,move),lerp(.80,.23,move),.25]}>
            <Coin size={.42} tilt={.16} rot={t*.43} glow={1} />
          </group>
        </>}
      </group>
      <Shadow y={-.38} w={2.6} d={1.4} opacity={.5} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33} />}
      <Txt y={1230} x={514} f={F.sans(title.length>22 ? 50 : 66,700)} fill={dark?PAPER:INK}>{title}</Txt>
      <Txt y={1320} x={514} f={F.sans(detail.length>29 ? 36 : 44,600)} fill={dark?SUB_DARK:SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01: React.FC<ShotProps> = p => <Card {...p} dark kicker title="Sharia crypto fatwa" detail="Guidance covers backed assets" visual="scale" />;
const S02: React.FC<ShotProps> = p => <Card {...p} dark={false} title="DSN-MUI approval" detail="MUI Digital · December 15" visual="scroll" />;
const S03: React.FC<ShotProps> = p => <Card {...p} dark title="What counts as backing?" detail="Commodities or sharia securities" visual="scale" />;
const S04: React.FC<ShotProps> = p => <Card {...p} dark={false} title="Look at the underlying asset" detail="An illustration of a backed token" visual="backing" />;
const S05: React.FC<ShotProps> = p => <Card {...p} dark title="Check the backing" detail="Guidance is a reference for OJK" visual="scroll" />;
const S06: React.FC<ShotProps> = ({t}) => {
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
  { id: 'S05', at: cut('L05'), dark: true, C: S05 },
  { id: 'S06', at: cut('L06'), dark: true, C: S06, mark: false },
];
