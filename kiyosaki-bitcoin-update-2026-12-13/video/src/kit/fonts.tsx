// Loads the local fonts before the first frame (text width is measured with the real font, so this must finish first).
import React, { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';
import { FONT_FILES } from './tokens';

export function withFonts<P extends object>(C: React.FC<P>): React.FC<P> {
  return (props: P) => {
    const [ready, setReady] = useState(false); const [h] = useState(() => delayRender('fonts'));
    useEffect(() => {
      Promise.all(FONT_FILES.map(([fam, wt, st, url]) => new FontFace(fam, `url(${staticFile(url)}) format('woff2')`, { weight: wt, style: st }).load().then(f => { (document.fonts as any).add(f); })))
        .then(() => { setReady(true); continueRender(h); });
    }, [h]);
    return ready ? <C {...props} /> : null;
  };
}
