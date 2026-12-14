import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Block, Slab, Shadow, push } from '../src/three';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Visual = 'queues' | 'gate' | 'withdrawal';

const Rail = ({ z }: { z: number }) => (
  <mesh position={[0, -.16, z]}>
    <boxGeometry args={[2.58, .035, .042]} />
    <meshStandardMaterial color="#87ba9a" roughness={.5} />
  </mesh>
);

const ShotCard = ({ t, d, dark, title, detail, visual, kicker }: ShotProps & {
  dark: boolean; title: string; detail: string; visual: Visual; kicker?: string;
}) => {
  const travel = eio(seg(t, .08, Math.min(d, 2.6)));
  const fg = dark ? PAPER : INK;
  const sub = dark ? SUB_DARK : SUB_LIGHT;
  return <>
    <Stage dark={dark} cam={push(t, d, 9.45, 9.02)} target={[0, .55, 0]} dpr={.78}>
      <group position={[0, .71, 0]} scale={.54} rotation={[.04, -.37 + travel * .24, -.09]}>
        {visual === 'queues' && <>
          <Rail z={-.54} /><Rail z={.54} />
          {[-.96, -.32, .32, .96].map((x, i) => (
            <group key={x} position={[x, lerp(.48, 0, eio(seg(t, .06 + i * .19, .96 + i * .19))), .54]}>
              <Block size={.43} glow={1} />
            </group>
          ))}
          <group position={[.93, lerp(.38, 0, travel), -.54]}><Block size={.43} glow={.45} /></group>
        </>}
        {visual === 'gate' && <>
          <Rail z={.24} />
          <group position={[.53, .16, -.27]}><Slab size={.69} lines /></group>
          {[-.98, -.48, .02].map((x, i) => (
            <group key={x} position={[x + travel * (i === 2 ? .95 : .18), .03, .24]}>
              <Block size={.39} glow={1} />
            </group>
          ))}
        </>}
        {visual === 'withdrawal' && <>
          <Rail z={.24} />
          <group position={[-.91, 0, 0]}><Slab size={.71} lines /></group>
          <group position={[.90, -.04, .23]}><Block size={.64} glow={.65} /></group>
          <group position={[lerp(-.88, .90, travel), .41 + Math.sin(travel * Math.PI) * .20, .23]}>
            <Block size={.39} glow={1} />
          </group>
        </>}
      </group>
      <Shadow y={-.36} w={2.5} d={1.3} opacity={.52} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label={kicker} k={1} size={33} />}
      <Txt y={1235} x={514} f={F.sans(title.length > 21 ? 53 : 68, 700)} fill={fg}>{title}</Txt>
      <Txt y={1324} x={514} f={F.sans(detail.length > 27 ? 37 : 44, 600)} fill={sub}>{detail}</Txt>
    </Svg>
  </>;
};

const S01: React.FC<ShotProps> = p => <>
  <ShotCard {...p} dark={true} title="Ethereum staking exit queue" detail="Bigger than the entry queue" visual="queues" kicker="DRACK CRYPTO NEWS" />
  <Img src={staticFile('brand/eth-diamond-purple.svg')} style={{
    position: 'absolute', left: 430, top: 412, width: 168, height: 168, objectFit: 'contain',
  }} />
</>;
const S02: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="1.47M ETH vs. 400K+" detail="Waiting to exit vs. enter · Dec. 13" visual="queues" />;
const S03: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="About 25 days" detail="Estimated exit wait on Dec. 13" visual="gate" />;
const S04: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="The queue moves in steps" detail="Ethereum limits how much exits" visual="gate" />;
const S05: React.FC<ShotProps> = p => <ShotCard {...p} dark={true} title="Exit → withdrawal" detail="A separate step follows the exit" visual="withdrawal" />;
const S05B: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="Staking through a service?" detail="Check its withdrawal process" visual="withdrawal" />;
const S06: React.FC<ShotProps> = p => <ShotCard {...p} dark={false} title="A queue measures waiting" detail="It cannot tell you who will sell" visual="queues" />;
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
  { id: 'S05B', at: cut('L05B'), dark: false, C: S05B },
  { id: 'S06', at: cut('L06'), dark: false, C: S06 },
  { id: 'S07', at: cut('L07'), dark: true, C: S07, mark: false },
];
