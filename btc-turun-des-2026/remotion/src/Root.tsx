import React, { useEffect, useState } from 'react';
import { Composition, continueRender, delayRender, staticFile } from 'remotion';
import { Film } from './Film';
import { FILM_DUR, FONTS_TO_LOAD } from './package/drack.js';

const FACES: [string, string, string][] = [
  ['Sans', '900', 'fonts/sans900.woff2'], ['Sans', '700', 'fonts/sans700.woff2'],
  ['Barlow', '800', 'fonts/barlow800.woff2'], ['Barlow', '600', 'fonts/barlow600.woff2'],
  ['Plex', '500', 'fonts/plexmono500.woff2'],
];
// local fonts only (no Google Fonts at render time); the canvas needs them loaded before it draws
const FilmWithFonts: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('loading fonts'));
  useEffect(() => {
    Promise.all(FACES.map(([fam, wt, url]) => new FontFace(fam, `url(${staticFile(url)}) format('woff2')`, { weight: wt }).load().then(f => { (document.fonts as any).add(f); })))
      .then(() => Promise.all(FONTS_TO_LOAD.map((f: string) => document.fonts.load(f))))
      .then(() => { setReady(true); continueRender(handle); });
  }, [handle]);
  return ready ? <Film /> : null;
};

export const RemotionRoot: React.FC = () => (
  <Composition id="DrackBTC" component={FilmWithFonts} durationInFrames={Math.round(FILM_DUR * 30)} fps={30} width={1080} height={1920} />
);
