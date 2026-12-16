import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push, Scroll } from '../src/three';
import { RedemptionGate } from '../src/three/models/RedemptionGate';
import { Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, W, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Scene = 'hook' | 'scope' | 'net' | 'trade' | 'result';
const Card = ({T,t,d,dark,scene}: ShotProps & {dark:boolean;scene:Scene}) => {
  const opening = eio(seg(t,0,1.7));
  const beat = (line: string, word: string, duration: number) => {
    const start=W(line,word);
    return eio(seg(T,start-.2,start+duration));
  };
  const issued = scene==='net' ? beat('L03','create',1.7) : 0;
  const withdrawn = scene==='net' ? beat('L03','redeem',1.7) : 0;
  const motion = scene==='hook' ? opening : scene==='net' ? 1-issued+withdrawn
    : scene==='trade' ? beat('L04','sliding',1.9) : opening;
  const title={hook:'About $251M flowed out',scope:'US spot Bitcoin ETFs',net:'ETF net flows',trade:'Shares change hands',result:'Redemptions outweighed creations'}[scene];
  const detail={hook:'Bitcoin ETF outflows',scope:'December 15 · US session',
    net:withdrawn>.45?'Redemptions move shares out':'Creations add fund shares',
    trade:'Secondary trading volume',result:'Track net flow across sessions'}[scene];
  return <>
    <Stage dark={dark} cam={push(t,d,9.6,9.08)} target={[0,.63,0]} dpr={.76}>
      <group position={[0,.73,0]} scale={.53} rotation={[.25,-.25+opening*.14,0]}>
        {scene==='scope' ? <Scroll size={.78} progress={.15+.55*opening} />
          : <RedemptionGate motion={motion} exchange={scene==='trade'} />}
      </group>
      <Shadow y={-.38} w={2.5} d={1.3} opacity={.46} />
    </Stage>
    <Svg>
      {scene==='hook' && <Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33} />}
      <Txt y={1230} x={514} f={F.sans(title.length>26?40:60,700)} fill={dark?PAPER:INK}>{title}</Txt>
      <Txt y={1320} x={514} f={F.sans(40,600)} fill={dark?SUB_DARK:SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01: React.FC<ShotProps> = p => <Card {...p} dark scene="hook" />;
const S02: React.FC<ShotProps> = p => <Card {...p} dark={false} scene="scope" />;
const S03: React.FC<ShotProps> = p => <Card {...p} dark scene="net" />;
const S04: React.FC<ShotProps> = p => <Card {...p} dark={false} scene="trade" />;
const S05: React.FC<ShotProps> = p => <Card {...p} dark scene="result" />;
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
