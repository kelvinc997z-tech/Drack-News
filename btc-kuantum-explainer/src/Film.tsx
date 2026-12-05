// DRACK News explainer #2 — composition. Per scene: gradient background (light/dark), the scene's 3D + SVG layers,
// then global overlays: the karaoke keyword (one lowercase word, Whisper word times) and the small DRACK mark.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SCENES, F, DrackMark, LIGHT_TXT, DARK_TXT, seg, eo, eio, lerp as lerpD } from './ui';
import { SCENE_VIEW } from './Scenes';

const BG_LIGHT = 'radial-gradient(ellipse 90% 60% at 50% 42%, #fafbfc 0%, #e6e8eb 48%, #c4c8cd 100%)';
const BG_DARK = 'radial-gradient(ellipse 90% 60% at 50% 36%, #2b2e33 0%, #141518 52%, #08090a 100%)';

function Keyword({ t, dark }: { t: number; dark: boolean }) {
  const all = SCENES.flatMap(s => s.words);
  let cur = null as null | { w: string; t0: number; t1: number }, next = Infinity;
  for (let i = 0; i < all.length; i++) if (all[i].t0 <= t) { cur = all[i]; next = all[i + 1]?.t0 ?? Infinity; }
  if (!cur || t > Math.min(next, cur.t1 + .6)) return null;          // blank in the pauses between lines
  const k = eo(seg(t, cur.t0, cur.t0 + .08));
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <text x={540} y={312 + (1 - k) * 8} textAnchor="middle" opacity={k} fill={dark ? DARK_TXT : LIGHT_TXT} style={{ ...F.sans(40, 700), letterSpacing: .5 }}>{cur.w}</text>
  </svg>;
}

export const Film: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const S = SCENES.find(s => t >= s.A && t < s.B) ?? SCENES[SCENES.length - 1];
  const dark = SCENE_VIEW[S.id].dark;
  // background eases light↔dark over the first 0.4 s of a scene (no full-frame luminance jump on the cut)
  const i = SCENES.indexOf(S), prevDark = i > 0 ? SCENE_VIEW[SCENES[i - 1].id].dark : dark;
  const kd = prevDark === dark ? (dark ? 1 : 0) : lerpD(prevDark ? 1 : 0, dark ? 1 : 0, eio(seg(t, S.A, S.A + .4)));
  return <AbsoluteFill style={{ background: BG_LIGHT }}>
    <AbsoluteFill style={{ background: BG_DARK, opacity: kd }} />
    <Audio src={staticFile('audio/drack_kuantum_mix.flac')} />
    {SCENES.map(s => {
      const V = SCENE_VIEW[s.id], from = Math.round(s.A * fps), len = Math.round(s.B * fps) - from;
      return <Sequence key={s.id} from={from} durationInFrames={len} layout="none">
        <SceneLayer id={s.id} A={s.A} />
      </Sequence>;
    })}
    <Keyword t={t} dark={dark} />
    {S.id !== 'L16' && <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><DrackMark x={72} y={1480} s={.7} o={.9} /></svg>}
    {S.id === 'L16' && <AbsoluteFill style={{ background: '#08090a', opacity: seg(t, S.B - .7, S.B) }} />}
  </AbsoluteFill>;
};

function SceneLayer({ id, A }: { id: string; A: number }) {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const lt = frame / fps;                                   // Sequence-local frame → seconds into the scene
  const V = SCENE_VIEW[id], k = eo(seg(lt, 0, .22));
  return <AbsoluteFill style={{ opacity: k, transform: `scale(${1.02 - .02 * k})` }}><V.C t={lt} /></AbsoluteFill>;
}
