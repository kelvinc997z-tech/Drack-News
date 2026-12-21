import React from 'react';
import {Img, staticFile} from 'remotion';
import {Stage, Shadow, push} from '../src/three';
import {WithdrawalGate} from '../src/three/models/WithdrawalGate';
import {Svg, Pill, F, Txt, INK, PAPER, SUB_DARK, SUB_LIGHT, cut, W, eio, lerp, seg, type Shot, type ShotProps} from '../src/kit';

type Scene = 'hook' | 'scope' | 'route' | 'controls' | 'limit';
const Card = ({T, t, d, dark, scene}: ShotProps & {dark: boolean; scene: Scene}) => {
  const enter = eio(seg(t, 0, 1.65));
  const routeStart = scene === 'route' ? W('L03', 'request') : 0;
  const scanAt = scene === 'route' ? W('L03', 'scanner') : 0;
  const threatAt = scene === 'route' ? W('L03', 'threat') : 0;
  const travel = scene === 'route' ? eio(seg(T, routeStart - .2, scanAt + 1.4)) * .72 : scene === 'hook' ? enter * .65 : scene === 'scope' ? enter * .62 : .72;
  const scan = scene === 'route' ? eio(seg(T, scanAt - .3, scanAt + .7)) : enter;
  const halt = scene === 'route' ? eio(seg(T, threatAt - .2, threatAt + 1.0)) : scene === 'limit' ? 1 : 0;
  const title = {hook: 'Crypto withdrawal safeguards', scope: 'Safeguards before funds leave', route: 'Scan · limit · stop', controls: 'Licensed firms must protect clients', limit: 'Unsafe service should pause'}[scene];
  const detail = {hook: 'Hong Kong SFC tightens rules', scope: 'Detect unauthorized transfers', route: halt > .5 ? 'Threat flagged · gate closed' : 'Request moves through checks', controls: 'Brokers and virtual asset providers', limit: 'Not a blanket withdrawal ban'}[scene];
  return <>
    <Stage dark={dark} cam={push(t, d, 9.7, 9.1)} target={[0, .65, 0]} dpr={.76}>
      <group position={[0, .68, 0]} scale={.56} rotation={[.24, -.19 + .12 * enter, 0]}>
        <WithdrawalGate travel={travel} scan={scan} halt={halt}/>
      </group>
      <Shadow y={-.38} w={2.4} d={1.33} opacity={.43}/>
    </Stage>
    <Svg>
      {scene === 'hook' && <Pill y={334} label="DRACK CRYPTO NEWS" k={1} size={33}/>}
      <Txt y={1230} x={514} f={F.sans(title.length > 27 ? 48 : 58, 700)} fill={dark ? PAPER : INK}>{title}</Txt>
      <Txt y={1320} x={514} f={F.sans(38, 600)} fill={dark ? SUB_DARK : SUB_LIGHT}>{detail}</Txt>
    </Svg>
  </>;
};
const S01: React.FC<ShotProps> = p => <Card {...p} dark scene="hook"/>;
const S02: React.FC<ShotProps> = p => <Card {...p} dark={false} scene="scope"/>;
const S03: React.FC<ShotProps> = p => <Card {...p} dark scene="route"/>;
const S04: React.FC<ShotProps> = p => <Card {...p} dark={false} scene="controls"/>;
const S05: React.FC<ShotProps> = p => <Card {...p} dark scene="limit"/>;
const S06: React.FC<ShotProps> = ({t}) => {
  const enter = eio(seg(t, 0, .5));
  return <>
    <Img src={staticFile('brand/drack-news-icon.png')} style={{position:'absolute', left:394, top:644, width:240, height:240, borderRadius:'50%', opacity:enter, transform:`scale(${lerp(.89, 1, enter)})`}}/>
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
  { id: 'S06', at: cut('L06'), dark: true, C: S06, mark: false },
];
