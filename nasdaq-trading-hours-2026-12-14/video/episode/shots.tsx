import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Block, Slab, Shadow, push } from '../src/three';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Visual = 'week' | 'latitude' | 'parallel';
const Logo: React.FC = () => <Img src={staticFile('brand/nasdaq-press-logo.jpg')} style={{
  position: 'absolute', left: 394, top: 414, width: 240, height: 'auto', display: 'block',
}} />;

const Card = ({ t, d, dark, title, detail, visual, opening }: ShotProps & {
  dark: boolean; title: string; detail: string; visual: Visual; opening?: boolean;
}) => {
  const progress = eio(seg(t, 0, Math.min(d, 2.2)));
  return <>
    <Stage dark={dark} cam={push(t, d, 9.7, 9.15)} target={[0, .55, 0]} dpr={.76}>
      <group position={[0, .68, 0]} scale={.55} rotation={[.04, -.39 + progress * .16, -.08]}>
        {visual !== 'latitude' && Array.from({length: 7}, (_, i) => {
          const travel = eio(seg(t, i * .09, .84 + i * .11));
          return <group key={i} position={[(i - 3) * .44, lerp(.55, 0, travel), visual === 'parallel' ? -.56 : .12]}>
            <Block size={.35} glow={i < 5 ? .96 : .18} />
          </group>;
        })}
        {visual !== 'week' && <>
          <mesh position={[0, -.24, .59]}><boxGeometry args={[2.75, .04, .06]} /><meshStandardMaterial color="#8ec4a2" /></mesh>
          <group position={[-.87, .13, .13]}><Slab size={.76} lines /></group>
          <group position={[lerp(-1.0, .80, progress), .23 + Math.sin(progress * Math.PI) * .24, .58]}><Block size={.46} glow={1} /></group>
        </>}
      </group>
      <Shadow y={-.36} w={2.6} d={1.46} opacity={.47} />
    </Stage>
    <Svg>
      {opening && <Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33} />}
      <Txt y={1235} x={514} f={F.sans(title.length > 21 ? 53 : 67, 700)} fill={dark ? PAPER : INK}>{title}</Txt>
      <Txt y={1324} x={514} f={F.sans(detail.length > 29 ? 37 : 44, 600)} fill={dark ? SUB_DARK : SUB_LIGHT}>{detail}</Txt>
    </Svg>
    {opening && <Logo />}
  </>;
};
const S01: React.FC<ShotProps> = p => <Card {...p} dark opening title="Nasdaq trading hours" detail="23 hours a day · 5 days a week" visual="week" />;
const S02: React.FC<ShotProps> = p => <Card {...p} dark={false} title="23 hours × 5 days" detail="Nasdaq's regular stock market" visual="week" />;
const S03: React.FC<ShotProps> = p => <Card {...p} dark title="Latitude ATS" detail="A separate venue for stock tokens" visual="latitude" />;
const S04: React.FC<ShotProps> = p => <Card {...p} dark={false} title="Two trading venues" detail="Stock market and proposed Latitude" visual="parallel" />;
const S05: React.FC<ShotProps> = p => <Card {...p} dark title="Q2 2027 target" detail="Subject to regulatory approval" visual="latitude" />;
const S06: React.FC<ShotProps> = p => <Card {...p} dark={false} title="Weekend access?" detail="Watch for Latitude's final hours" visual="parallel" />;
const S07: React.FC<ShotProps> = ({t}) => {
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
  { id: 'S07', at: cut('L07'), dark: true, C: S07, mark: false },
];
