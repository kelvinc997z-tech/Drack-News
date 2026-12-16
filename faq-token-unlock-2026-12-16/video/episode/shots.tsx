import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push, Scroll } from '../src/three';
import { VestingVault } from '../src/three/models/VestingVault';
import { Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, W, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Scene = 'hook' | 'schedule' | 'example' | 'check';
const Card = ({T,t,d,dark,scene}: ShotProps & {dark:boolean; scene:Scene}) => {
  const opening=eio(seg(t,0,1.45));
  const claim=scene==='example' ? W('L03','claim') : 0;
  const transfer=scene==='example' ? eio(seg(T,claim-.18,claim+2.1)) : 0;
  const title={hook:'Token unlocks free',schedule:'Vesting schedule',example:'20 of 100 unlock',check:'Check the schedule'}[scene];
  const exampleDetail=transfer>.99 ? '80 stay locked' : 'Illustrative example';
  const detail={hook:'locked tokens',schedule:'Tokens become transferable',example:exampleDetail,check:'Date  ·  Amount  ·  Recipient'}[scene];
  return <>
    <Stage dark={dark} cam={push(t,d,9.8,9.25)} target={[0,.62,0]} dpr={.76}>
      <group position={[scene==='hook'||scene === 'example' ? .10 : 0,.74,0]} scale={scene==='hook'||scene === 'example' ? .44 : .56} rotation={[.19,-.29+opening*.15,0]}>
        {scene==='schedule'||scene==='check' ? <Scroll size={.75} progress={.16+.60*opening} />
          : <VestingVault open={scene==='hook' ? opening : 1} transfer={transfer} />}
      </group>
      <Shadow y={-.38} w={2.35} d={1.25} opacity={.42} />
    </Stage>
    <Svg>
      {scene==='hook'&&<Pill y={334} label="DRACK CRYPTO FAQ" k={1} size={33} />}
      <Txt y={1230} x={514} f={F.sans(60,700)} fill={dark?PAPER:INK}>{title}</Txt>
      <Txt y={1320} x={514} f={F.sans(scene==='hook'?60:40,scene==='hook'?700:600)} fill={scene==='hook'?PAPER:dark?SUB_DARK:SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01: React.FC<ShotProps> = p => <Card {...p} dark scene="hook" />;
const S02: React.FC<ShotProps> = p => <Card {...p} dark={false} scene="schedule" />;
const S03: React.FC<ShotProps> = p => <Card {...p} dark scene="example" />;
const S04: React.FC<ShotProps> = p => <Card {...p} dark={false} scene="check" />;
const S05: React.FC<ShotProps> = ({t}) => {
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
  { id: 'S05', at: cut('L05'), dark: true, C: S05, mark: false },
];
