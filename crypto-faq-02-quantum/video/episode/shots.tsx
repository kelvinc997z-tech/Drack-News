import React from 'react';
import { Stage, Shadow, push, QuantumObject, type ObjectName } from '../src/three';
import { cut, DrackMark, eio, F, INK, PAPER, seg, Svg, Txt, type Shot, type ShotProps } from '../src/kit';

function shot(kind: ObjectName, light: boolean, lines: string[], featured = false) {
  const Scene: React.FC<ShotProps> = ({ t, d }) => {
    const progress = eio(seg(t, 0, d));
    const rise = eio(seg(t, 0, .7));
    const modelScale = kind === 'prism' ? .49 + .09 * rise : .63 + .11 * rise;
    return <>
      <Stage dark={!light} cam={push(t, d, 9.5, 8.95)} target={[0, .55, 0]}>
        <group position={[0, .67 + .1 * rise + .035 * Math.sin(t * 2), 0]}
          scale={modelScale} rotation={[.12, -.32 + .74 * progress, -.06]}>
          <QuantumObject kind={kind} progress={progress} />
        </group>
        <Shadow y={.15} w={1.65} d={1.15} opacity={.34} />
      </Stage>
      <Svg>
        {lines.map((line, i) => <Txt key={line} y={1260 + 91 * i} fill={light ? INK : PAPER}
          f={F.sans(featured ? 69 : 61, featured ? 700 : 600)} o={featured ? 1 : .83 + .17 * rise}>{line}</Txt>)}
      </Svg>
    </>;
  };
  return Scene;
}

const Hook = shot('prism', false, ['Bitcoin quantum risk', 'Can it break Bitcoin?'], true);
const Signing = shot('signature', true, ['Bitcoin uses', 'digital signatures']);
const Exposed = shot('key', false, ['An exposed public key', 'could be targeted']);
const Evidence = shot('shield', true, ['Binance says there is', 'no public evidence']);
const Proposal = shot('signature', false, ['BIP-360', 'Proposed output type']);
const Questions = shot('prism', true, ['Which signature?', 'What timeline?']);
const Status = shot('key', false, ['Native post-quantum', 'output type still pending']);
const Disclaimer: React.FC = () => <Svg>
  <Txt y={1050} f={F.sans(58, 600)} fill={INK}>Education</Txt>
  <Txt y={1140} f={F.sans(50, 500)} fill={INK}>Not financial advice</Txt>
</Svg>;
const Close: React.FC = () => <Svg>
  <DrackMark x={454} y={860} s={1.15} />
  <Txt y={1110} f={F.sans(64, 700)} fill={PAPER}>Follow DRACK News</Txt>
  <Txt y={1200} f={F.sans(44, 500)} fill={PAPER}>One crypto story a day</Txt>
</Svg>;

export const SHOTS: Shot[] = [
  { id: 'S01', at: cut('L01'), dark: true, C: Hook },
  { id: 'S02', at: cut('L02'), dark: false, C: Signing },
  { id: 'S03', at: cut('L03'), dark: true, C: Exposed },
  { id: 'S04', at: cut('L04'), dark: false, C: Evidence },
  { id: 'S05', at: cut('L05'), dark: true, C: Proposal },
  { id: 'S06', at: cut('L06'), dark: false, C: Questions },
  { id: 'S07', at: cut('L07'), dark: true, C: Status },
  { id: 'S08', at: cut('L08'), dark: false, C: Disclaimer },
  { id: 'S09', at: cut('L09'), dark: true, C: Close, mark: false },
];
