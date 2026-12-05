// DRACK News · "Bitcoin anjlok 3 hari" — Remotion composition.
// Layers per frame: package 'under' canvas (backgrounds + canvas-drawn shots) → React/SVG real-data shots (09, 10, 12),
// clipped exactly like the canvas during wipes → package 'over' canvas (strap, source line, corner tag, bug, wipe band, end fade).
// Audio: the mastered mix (score + foley + ElevenLabs "Liam" narration), timed to the same events as the picture.
import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { renderLayer, visibleShots, SHOTS, W, H } from './package/drack.js';
import { Break09 } from './real/Break09';
import { Crash10 } from './real/Crash10';
import { Sat12 } from './real/Sat12';

const REAL: Record<string, React.FC<{ t: number }>> = { '09': Break09, '10': Crash10, '12': Sat12 };

const PackageLayer: React.FC<{ t: number; layer: 'under' | 'over' }> = ({ t, layer }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d')!; renderLayer(c, t, layer); }, [t, layer]);
  return <canvas ref={ref} width={W} height={H} style={{ position: 'absolute', inset: 0, width: W, height: H }} />;
};

export const Film: React.FC = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const t = frame / fps;
  const v = visibleShots(t);
  return <AbsoluteFill style={{ backgroundColor: '#121417' }}>
    <Audio src={staticFile('audio/drack_mix.flac')} />
    <PackageLayer t={t} layer="under" />
    {v.shots.map(s => {
      const S = (SHOTS as any[])[s.i], Comp = REAL[S.id];
      if (!Comp) return null;
      return <div key={S.id} style={{ position: 'absolute', inset: 0, clipPath: `inset(0px ${W - s.x1}px 0px ${s.x0}px)` }}>
        <Comp t={s.tn - S.A} />
      </div>;
    })}
    <PackageLayer t={t} layer="over" />
  </AbsoluteFill>;
};
