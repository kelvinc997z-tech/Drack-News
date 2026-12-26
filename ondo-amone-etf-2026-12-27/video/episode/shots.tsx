import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push } from '../src/three';
import { ShareConversion, PartnerMarks } from './share-conversion';
import { Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Scene='hook'|'scope'|'routes'|'signatures'|'users';
const Card=({t,d,dark,scene}:ShotProps&{dark:boolean;scene:Scene})=>{
 const enter=eio(seg(t,0,1.4));
 const progress=scene==='routes'?eio(seg(t,.3,d-.25)):scene==='signatures'?1:enter*.38;
 const title={hook:'Japanese ETFs could move on-chain',scope:'Two companies sign a memorandum',routes:'Still at the exploration stage',signatures:'Product terms will matter',users:'Watch for a formal launch'}[scene];
 const detail={hook:'Ondo and Asset Management One',scope:'Exploring Japanese ETF tokenization',routes:'No product launch date announced',signatures:'Check access and redemption terms',users:'Look for product details and dates'}[scene];
 return <>
  <Stage dark={dark} cam={push(t,d,9.7,9.13)} target={[0,.62,0]} dpr={.76}>
   <group position={[0,.68,0]} scale={.62} rotation={[.22,-.23+.14*enter,0]}>
    <ShareConversion progress={progress}/>
   </group>
   <Shadow y={-.38} w={2.38} d={1.34} opacity={.44}/>
  </Stage>
  {(scene==='hook'||scene==='scope'||scene==='users')&&<PartnerMarks top={480}/>}
  <Svg>
   {scene==='hook'&&<Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33}/>}
   <Txt y={1230} x={514} f={F.sans(title.length>23?49:61,700)} fill={dark?PAPER:INK}>{title}</Txt>
   <Txt y={1320} x={514} f={F.sans(39,600)} fill={dark?SUB_DARK:SUB_LIGHT}>{detail}</Txt>
  </Svg>
 </>;
};
const S01:React.FC<ShotProps>=p=><Card {...p} dark scene="hook"/>;
const S02:React.FC<ShotProps>=p=><Card {...p} dark={false} scene="scope"/>;
const S03:React.FC<ShotProps>=p=><Card {...p} dark scene="routes"/>;
const S04:React.FC<ShotProps>=p=><Card {...p} dark={false} scene="signatures"/>;
const S05:React.FC<ShotProps>=p=><Card {...p} dark scene="users"/>;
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
