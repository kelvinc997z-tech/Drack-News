// Composition: one shot at a time with hard cuts, the studio background of that shot, then the global overlays
// (the top keyword on the voice's word times, and the DRACK mark).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { LINES, TOTAL, F, DrackMark, INK, PAPER, BG_LIGHT, BG_DARK, seg, eo, Word } from './ui';
import { SHOTS } from './Shots';

const ALL: Word[] = LINES.flatMap((s: any) => s.words);

// One word at a time; blank in the pauses between lines (the reference keeps the last word up only briefly).
// A word that finished before the current shot's cut does not carry over into the new shot.
function Keyword({ T, dark, cutAt }: { T: number; dark: boolean; cutAt: number }) {
  let cur: Word | null = null, next = Infinity;
  for (let i = 0; i < ALL.length; i++) if (ALL[i].t0 <= T) { cur = ALL[i]; next = ALL[i + 1]?.t0 ?? Infinity; }
  if (!cur || T > Math.min(next, cur.t1 + .5) || cur.t1 <= cutAt) return null;
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <text x={540} y={266} textAnchor="middle" fill={dark ? PAPER : INK} style={F.sans(52, 500)}>{cur.w}</text>
  </svg>;
}

export const Film: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const T = frame / fps;
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1].at <= T) i++;
  const S = SHOTS[i];
  return <AbsoluteFill style={{ background: S.dark ? BG_DARK : BG_LIGHT }}>
    <Audio src={staticFile('audio/drack_quantum_en_90s_mix.flac')} />
    {SHOTS.map((s, j) => {
      const from = Math.round(s.at * fps), to = Math.round((SHOTS[j + 1]?.at ?? TOTAL) * fps);
      return <Sequence key={s.id} from={from} durationInFrames={to - from} layout="none"><ShotLayer k={j} /></Sequence>;
    })}
    <Keyword T={T} dark={S.dark} cutAt={S.at} />
    {S.id !== 'S33' && <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><DrackMark x={78} y={1478} s={.7} /></svg>}
    {T > TOTAL - .6 && <AbsoluteFill style={{ background: '#0C0C0C', opacity: eo(seg(T, TOTAL - .6, TOTAL)) }} />}
  </AbsoluteFill>;
};

function ShotLayer({ k }: { k: number }) {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = SHOTS[k], t = frame / fps, d = (SHOTS[k + 1]?.at ?? TOTAL) - s.at;
  return <AbsoluteFill><s.C T={s.at + t} t={t} d={d} /></AbsoluteFill>;
}
