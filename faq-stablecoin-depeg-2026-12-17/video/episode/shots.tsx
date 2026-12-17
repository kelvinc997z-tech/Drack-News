import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push, Scroll } from '../src/three';
import { PegGauge } from '../src/three/models/PegGauge';
import { Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, W, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Scene='hook'|'answer'|'trade'|'check';
const Card=({T,t,d,dark,scene}:ShotProps&{dark:boolean;scene:Scene})=>{
  const camera=eio(seg(t,0,2));
  const beat=(word:string,seconds:number)=>{
    const at=W('L03',word);
    return eio(seg(T,at-.2,at+seconds));
  };
  const token=scene==='hook'?eio(seg(t,0,1.34)):scene==='trade'?beat('sellers',2.3):0;
  const drop=scene==='hook'?eio(seg(t,.38,1.75)):scene==='trade'?beat('trade',1.55):0;
  const title={hook:'Why did my stablecoin',answer:'Stablecoin depeg',trade:drop>.5?'Market price: 98¢':'Target price: $1',check:'Check before you swap'}[scene];
  const detail={hook:'fall below $1?',answer:'Market price moves off target',trade:drop>.5?'Hypothetical · target still $1':'Hypothetical market trade',check:'Market depth  ·  Redemption terms'}[scene];
  return <>
    <Stage dark={dark} cam={push(t,d,9.8,9.16)} target={[0,.61,0]} dpr={.76}>
      <group position={[0,.68,0]} scale={.50} rotation={[.23,-.25+.16*camera,0]}>
        {scene==='check'?<Scroll size={.77} progress={.15+.55*camera}/>:<PegGauge sell={token} drop={drop}/>}
      </group>
      <Shadow y={-.38} w={2.36} d={1.24} opacity={.45}/>
    </Stage>
    <Svg>
      {scene==='hook'&&<Pill y={334} label="DRACK CRYPTO FAQ" k={1} size={33}/>}
      <Txt y={1230} x={514} f={F.sans(57,700)} fill={dark?PAPER:INK}>{title}</Txt>
      <Txt y={1320} x={514} f={F.sans(scene==='hook'?57:39,scene==='hook'?700:600)} fill={scene==='hook'?PAPER:dark?SUB_DARK:SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01:React.FC<ShotProps>=p=><Card {...p} dark scene="hook"/>;
const S02:React.FC<ShotProps>=p=><Card {...p} dark={false} scene="answer"/>;
const S03:React.FC<ShotProps>=p=><Card {...p} dark scene="trade"/>;
const S04:React.FC<ShotProps>=p=><Card {...p} dark={false} scene="check"/>;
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
