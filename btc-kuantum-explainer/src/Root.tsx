import React, { useEffect, useState } from 'react';
import { Composition, continueRender, delayRender, staticFile } from 'remotion';
import { Film } from './Film';
import { TOTAL } from './ui';

const FACES: [string, string, string, string][] = [
  ['Sans', '900', 'normal', 'fonts/sans900.woff2'], ['Sans', '700', 'normal', 'fonts/sans700.woff2'],
  ['Barlow', '800', 'normal', 'fonts/barlow800.woff2'], ['Plex', '500', 'normal', 'fonts/plexmono500.woff2'],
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
  <Composition id="DrackKuantum" component={WithFonts} durationInFrames={Math.round(TOTAL * 30)} fps={30} width={1080} height={1920} />;
