import React from 'react';
import { Img, staticFile } from 'remotion';
import { Stage, Block, Shadow, push } from '../src/three';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, Pill, Svg, Txt, cut, eio, lerp, seg, type Shot, type ShotProps } from '../src/kit';

type Beat = 'arrival' | 'included' | 'next' | 'settled';

const ConfirmationCard = ({ t, d, dark, beat, title, detail, kicker }: ShotProps & {
  dark: boolean; beat: Beat; title: string; detail: string; kicker?: boolean;
}) => {
  const glide = eio(seg(t, 0, 1.68));
  const included = beat !== 'arrival';
  const next = beat === 'next' || beat === 'settled';
  const span = beat === 'settled' ? 1 : glide;
  const fg = dark ? PAPER : INK;
  const sub = dark ? SUB_DARK : SUB_LIGHT;
  return <>
    <Stage dark={dark} cam={push(t, d, 9.32, 8.96)} target={[0, .55, 0]} dpr={.78}>
      <group position={[0, .69, 0]} scale={.66} rotation={[.03, -.39 + .13 * glide, -.08]}>
        <mesh position={[.03, -.49, .12]}>
          <boxGeometry args={[2.27, .035, .055]} />
          <meshStandardMaterial color="#80b998" roughness={.53} />
        </mesh>
        <group position={[-.68, -.11, 0]}><Block size={.71} glow={.37} /></group>
        {included && <group position={[.08, -.09, 0]}><Block size={.75} glow={.71} /></group>}
        <group position={[
          included ? .11 : lerp(-.65, .11, glide),
          included ? .33 : lerp(.70, .33, glide),
          .29,
        ]}><Block size={.30} glow={1} /></group>
        {next && <group position={[lerp(1.37, .84, span), lerp(.61, -.09, span), 0]}>
          <Block size={.69} glow={.53} />
        </group>}
      </group>
      <Shadow y={-.39} w={2.6} d={1.38} opacity={.52} />
    </Stage>
    <Svg>
      {kicker && <Pill y={334} label="DRACK CRYPTO FAQ" k={1} size={33} />}
      <Txt y={1245} x={514} f={F.sans(title.length > 20 ? 55 : 69, 700)} fill={fg}>{title}</Txt>
      <Txt y={1332} x={514} f={F.sans(detail.length > 28 ? 37 : 43, 600)} fill={sub}>{detail}</Txt>
    </Svg>
  </>;
};

const S01: React.FC<ShotProps> = p => <ConfirmationCard {...p} beat="arrival" dark title="Bitcoin confirmations" detail="Confirmations count blocks" kicker />;
const S02: React.FC<ShotProps> = p => <ConfirmationCard {...p} beat="included" dark={false} title="First confirmation" detail="A block includes the payment" />;
const S03: React.FC<ShotProps> = p => <ConfirmationCard {...p} beat="included" dark title="1 confirmation" detail="Your payment is in this block" />;
const S04: React.FC<ShotProps> = p => <ConfirmationCard {...p} beat="next" dark={false} title={p.t < 1.55 ? "A new block arrives" : "2 confirmations"} detail="A new block adds one confirmation" />;
const S05: React.FC<ShotProps> = p => <ConfirmationCard {...p} beat="settled" dark title="Check the recipient" detail="How many confirmations do they need?" />;
const S06: React.FC<ShotProps> = ({ t }) => {
  const enter = eio(seg(t, 0, .5));
  return <>
    <Img src={staticFile('brand/drack-news-icon.png')} style={{
      position: 'absolute', left: 394, top: 644, width: 240, height: 240, borderRadius: '50%',
      opacity: enter, transform: `scale(${lerp(.89, 1, enter)})`,
    }} />
    <Svg>
      <Txt y={1002} x={514} f={F.sans(62, 700)} fill={PAPER}>@drack.news</Txt>
      <Txt y={1100} x={514} f={F.sans(43, 600)} fill={SUB_DARK}>Follow for simple crypto answers</Txt>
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
