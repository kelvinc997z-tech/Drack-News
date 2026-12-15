import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push } from '../src/three';
import { LiquidityPool } from '../src/three/models/LiquidityPool';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

const PoolCard = ({t,d,dark,title,detail,kicker,depleted,exchanging}: ShotProps & {
  dark: boolean; title: string; detail: string; kicker?: boolean; depleted?: boolean; exchanging?: boolean;
}) => {
  const move=eio(seg(t,0,2.1));
  return <>
    <Stage dark={dark} cam={push(t,d,9.55,9.11)} target={[0,.64,0]} dpr={.76}>
      <group position={[0,.50,0]} scale={.67} rotation={[.03,-.43+.20*move,-.08]}>
        <LiquidityPool elapsed={t} depleted={depleted} exchanging={exchanging} />
      </group>
      <Shadow y={-.38} w={2.6} d={1.4} opacity={.51} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label="DRACK CRYPTO FAQ" k={1} size={33} />}
      <Txt y={1245} x={514} f={F.sans(title.length>23 ? 44 : 68,700)} fill={dark ? PAPER : INK}>{title}</Txt>
      <Txt y={1332} x={514} f={F.sans(detail.length>30 ? 36 : 44,600)} fill={dark ? SUB_DARK : SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01: React.FC<ShotProps> = p => <PoolCard {...p} dark kicker title="Why did my swap price change?" detail="Swap slippage" exchanging />;
const S02: React.FC<ShotProps> = p => <PoolCard {...p} dark={false} title="Swap slippage" detail="Quoted price vs. executed price" exchanging />;
const S03: React.FC<ShotProps> = p => <PoolCard {...p} dark title="Quote: 10 tokens" detail="Another trade moves the pool first" exchanging />;
const S04: React.FC<ShotProps> = p => <PoolCard {...p} dark={false} title="Received: 9 tokens" detail="Your swap reaches the pool later" depleted />;
const S05: React.FC<ShotProps> = p => <PoolCard {...p} dark title="Check minimum received" detail="Your minimum sets the floor" depleted />;
const S06: React.FC<ShotProps> = ({t}) => {
  const enter=eio(seg(t,0,.5));
  return <>
    <Img src={staticFile('brand/drack-news-icon.png')} style={{
      position:'absolute',left:394,top:644,width:240,height:240,borderRadius:'50%',
      opacity:enter,transform:`scale(${lerp(.89,1,enter)})`,
    }} />
    <Svg>
      <Txt y={1002} x={514} f={F.sans(62,700)} fill={PAPER}>@drack.news</Txt>
      <Txt y={1100} x={514} f={F.sans(43,600)} fill={SUB_DARK}>Follow for simple crypto answers</Txt>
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
