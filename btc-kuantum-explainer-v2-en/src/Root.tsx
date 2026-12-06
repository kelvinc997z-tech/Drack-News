import React, { useEffect, useState } from 'react';
import { Composition, continueRender, delayRender, staticFile } from 'remotion';
import { Film } from './Film';
import { TOTAL } from './ui';

const FACES: [string, string, string, string][] = [
  ['Montserrat', '500', 'normal', 'fonts/montserrat-latin-500-normal.woff2'],
  ['Montserrat', '600', 'normal', 'fonts/montserrat-latin-600-normal.woff2'],
  ['Montserrat', '700', 'normal', 'fonts/montserrat-latin-700-normal.woff2'],
  ['PlayfairItalic', '400', 'italic', 'fonts/playfair-italic.woff2'],
];
const WithFonts: React.FC = () => {
  const [ready, setReady] = useState(false); const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FACES.map(([fam, wt, st, url]) => new FontFace(fam, `url(${staticFile(url)}) format('woff2')`, { weight: wt, style: st }).load().then(f => { (document.fonts as any).add(f); })))
      .then(() => { setReady(true); continueRender(h); });
  }, [h]);
  return ready ? <Film /> : null;
};
export const RemotionRoot: React.FC = () =>
  <Composition id="DrackQuantumV2En" component={WithFonts} durationInFrames={Math.round(TOTAL * 30)} fps={30} width={1080} height={1920} />;
