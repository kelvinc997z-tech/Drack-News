import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Shadow, push, Scroll } from '../src/three';
import { IssuanceTray } from '../src/three/models/IssuanceTray';
import { Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Visual = 'opening' | 'policy' | 'issuance' | 'transfer' | 'redemption';
const Card = ({t,d,dark,title,detail,visual,kicker}: ShotProps & {
  dark: boolean; title: string; detail: string; visual: Visual; kicker?: boolean;
}) => {
  const opening = eio(seg(t, 0, 1.5));
  const issuing = eio(seg(t, d * .18, d * .45));
  const redeeming = eio(seg(t, d * .62, d * .84));
  const fill = visual === 'opening' ? .72 + .28 * opening : visual === 'issuance' ? .37 + .63 * issuing - .24 * redeeming : visual === 'redemption' ? 1 - .24 * redeeming : 1;
  const flight = visual === 'transfer' ? eio(seg(t, d * .19, d * .78)) : 0;
  return <>
    <Stage dark={dark} cam={push(t,d,8.9,8.45)} target={[0,.63,0]} dpr={.76}>
      <group position={[0,.68,0]} scale={.71} rotation={[.12,-.21+opening*.16,0]}>
        {visual === 'policy' ? <Scroll size={.92} progress={.14+.60*opening} /> : <IssuanceTray fill={fill} flight={flight} />}
      </group>
      <Shadow y={-.38} w={2.65} d={1.4} opacity={.5} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33} />}
      <Txt y={1230} x={514} f={F.sans(title.length>22 ? 50 : 66,700)} fill={dark?PAPER:INK}>{title}</Txt>
      <Txt y={1320} x={514} f={F.sans(detail.length>29 ? 36 : 44,600)} fill={dark?SUB_DARK:SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01: React.FC<ShotProps> = p => <Card {...p} dark kicker title="UK stablecoin rules" detail="Final rules · £40bn per product" visual="opening" />;
const S02: React.FC<ShotProps> = p => <Card {...p} dark={false} title="Issuance cap" detail="Systemic sterling stablecoins" visual="policy" />;
const S03: React.FC<ShotProps> = p => <Card {...p} dark title="What counts?" detail="Tokens outstanding at once" visual="issuance" />;
const S04: React.FC<ShotProps> = p => <Card {...p} dark={false} title="Same token, new wallet" detail="Supply stays the same" visual="transfer" />;
const S05: React.FC<ShotProps> = p => <Card {...p} dark title="Redeeming at face value" detail="Payment normally starts within 24h" visual="redemption" />;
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
