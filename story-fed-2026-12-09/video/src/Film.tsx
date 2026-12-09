// The episode film: one shot at a time with hard cuts, the studio background of that shot, then the global overlays
// (the top keyword on the voice's word times, the DRACK mark) and a short fade to black at the very end.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOTAL, DrackMark, BG_LIGHT, BG_DARK, END_FADE, MARK, Keyword, seg, eo } from './kit';
import { SHOTS } from '../episode/shots';
import META from '../episode/meta.json';

export const Film: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const T = frame / fps;
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1].at <= T) i++;
  const S = SHOTS[i];
  return <AbsoluteFill style={{ background: S.dark ? BG_DARK : BG_LIGHT }}>
    <Audio src={staticFile(META.output.audio)} />
    {SHOTS.map((s, j) => {
      const from = Math.round(s.at * fps), to = Math.round((SHOTS[j + 1]?.at ?? TOTAL) * fps);
      return <Sequence key={s.id} from={from} durationInFrames={to - from} layout="none"><ShotLayer k={j} /></Sequence>;
    })}
    <Keyword T={T} dark={S.dark} cutAt={S.at} />
    {S.mark !== false && <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><DrackMark x={MARK.x} y={MARK.y} s={MARK.s} /></svg>}
    {T > TOTAL - .6 && <AbsoluteFill style={{ background: END_FADE, opacity: eo(seg(T, TOTAL - .6, TOTAL)) }} />}
  </AbsoluteFill>;
};

function ShotLayer({ k }: { k: number }) {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = SHOTS[k], t = frame / fps, d = (SHOTS[k + 1]?.at ?? TOTAL) - s.at;
  return <AbsoluteFill><s.C T={s.at + t} t={t} d={d} /></AbsoluteFill>;
}
