import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Block, Slab, Shadow, push } from '../src/three';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Visual = 'comparison' | 'market' | 'mint' | 'rights';

const LinkRail = ({ x, z, span }: { x: number; z: number; span: number }) => (
  <mesh position={[x, -.16, z]}>
    <boxGeometry args={[span, .035, .042]} />
    <meshStandardMaterial color="#87ba9a" roughness={.5} />
  </mesh>
);

const ShotCard = ({ t, d, dark, title, detail, visual, kicker }: ShotProps & {
  dark: boolean; title: string; detail: string; visual: Visual; kicker?: string;
}) => {
  const travel = eio(seg(t, .10, Math.min(d, 2.6)));
  const fg = dark ? PAPER : INK;
  const sub = dark ? SUB_DARK : SUB_LIGHT;
  return <>
    <Stage dark={dark} cam={push(t, d, 9.3, 8.7)} target={[0, .55, 0]} dpr={.8}>
      <group position={[0, .73, 0]} scale={.54} rotation={[.03, -.32 + travel * .18, -.09]}>
        {(visual === 'comparison' || visual === 'rights') && <>
          <group position={[lerp(-.62, -.94, travel), 0, -.17]}><Slab size={.9} lines /></group>
          <group position={[lerp(.6, 1.02, travel), -.20, .10]}><Block size={.72} glow={1} /></group>
          <group position={[lerp(.26, .94, travel), .45, .20]}><Block size={.38} glow={.5} /></group>
        </>}
        {visual === 'market' && <>
          <LinkRail x={0} z={0} span={2.5} />
          {[-.88, 0, .88].map((x, i) => (
            <group key={x} position={[x, lerp(.45, -.08, eio(seg(t, .12 + i * .26, 1.0 + i * .26))), 0]}>
              <Block size={.61} glow={1} />
            </group>
          ))}
        </>}
        {visual === 'mint' && <>
          <LinkRail x={.06} z={.22} span={2.32} />
          <group position={[-1.03, -.02, .14]}><Slab size={.79} lines /></group>
          <group position={[1.05, -.14, .22]}><Block size={.72} glow={1} /></group>
          <group position={[lerp(-.9, .91, travel), .55 + Math.sin(travel * Math.PI) * .32, .40]} rotation={[.14, travel * 1.6, .07]}>
            <Block size={.39} glow={1} />
          </group>
        </>}
      </group>
      <Shadow y={-.36} w={2.55} d={1.3} opacity={.55} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label={kicker} k={1} size={33} />}
      <Txt y={1236} x={514} f={F.sans(title.length > 21 ? 56 : 70, 700)} fill={fg}>{title}</Txt>
      <Txt y={1326} x={514} f={F.sans(detail.length > 27 ? 37 : 45, 600)} fill={sub}>{detail}</Txt>
    </Svg>
  </>;
};

const S01: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="Tokenized stocks" detail="Same look. Different rights." visual="comparison" kicker="DRACK CRYPTO NEWS" />;
const S02: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="$3.53 billion" detail="Stocks and ETFs · RWA.xyz · Dec. 13" visual="market" />;
const S03: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="Asset → digital record" detail="A blockchain can record the claim" visual="mint" />;
const S04: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="Share interest or price?" detail="Read what your token represents" visual="comparison" />;
const S05: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="Check the rights" detail="Backing · custody · voting · dividends" visual="rights" />;
const S07: React.FC<ShotProps> = ({ t }) => {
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
  { id: 'S07', at: cut('L06'), dark: true, C: S07, mark: false },
];
