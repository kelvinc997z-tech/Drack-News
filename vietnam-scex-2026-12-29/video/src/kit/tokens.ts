// Design tokens: the ONE place for colours, type and frame geometry. Values are measured from the reference (DESIGN.md).
export const FRAME = { w: 1080, h: 1920, fps: 30 };
// Instagram Reels safe area: no text outside x 60-960, y 220-1540 (UI covers the rest). Phrases auto-shrink to SAFE_W.
export const SAFE = { x0: 60, y0: 220, x1: 960, y1: 1540 };
export const SAFE_W = 860;   // widest line allowed: the safe area is 900 px wide, less a margin

// one green accent (measured), everything else neutral
export const GREEN = '#4CD359', MINT = '#7FE9B2', RING = '#4F8A6A';
export const PILL = { hi: '#4ED958', body: '#2F7237', mid: '#24502B', low: '#1C3020', side: '#2D3730' };
export const INK = '#111111', PAPER = '#EEEFEF', SUB_LIGHT = '#54575B', SUB_DARK = '#A3A6AA';
export const TILE = { top: '#2A2A2A', bottom: '#202020', digit: '#F4F4F4', dot: '#9A9A9A' };
// the two studios (CSS backgrounds behind the transparent 3D canvas) and the end fade colour
export const BG_LIGHT = 'radial-gradient(ellipse 85% 55% at 50% 42%, #F4F4F1 0%, #EFEFEF 45%, #D0D0CD 100%)';
export const BG_DARK = 'radial-gradient(ellipse 85% 55% at 50% 40%, #242424 0%, #161616 50%, #0C0C0C 100%)';
export const END_FADE = '#0C0C0C';

// type: Montserrat (500/600/700) for everything, Playfair Display Italic for one accent word per film
export const F = {
  sans: (s: number, w = 600) => ({ fontFamily: 'Montserrat', fontWeight: w, fontSize: s }),
  serif: (s: number) => ({ fontFamily: 'PlayfairItalic', fontStyle: 'italic' as const, fontWeight: 400, fontSize: s }),
};
export const FONT_FILES: [family: string, weight: string, style: string, file: string][] = [
  ['Montserrat', '500', 'normal', 'fonts/montserrat-latin-500-normal.woff2'],
  ['Montserrat', '600', 'normal', 'fonts/montserrat-latin-600-normal.woff2'],
  ['Montserrat', '700', 'normal', 'fonts/montserrat-latin-700-normal.woff2'],
  ['PlayfairItalic', '400', 'italic', 'fonts/playfair-italic.woff2'],
];
// the top keyword (reference: small medium-weight word near the top, scaled x1.5) and the DRACK mark position
export const KEYWORD = { y: 266, size: 52, weight: 500, holdAfter: .5 };
export const MARK = { x: 78, y: 1478, s: .7 };
