// Type: full-frame SVG layer, plain text, and the word-by-word phrase that follows the voice.
import React from 'react';
import { F, SAFE_W } from './tokens';
import { seg, eo } from './timing';

export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>{children}</svg>;

type TxtP = { x?: number; y: number; f: React.CSSProperties; fill: string; anchor?: 'start' | 'middle' | 'end'; ls?: number; o?: number; children: React.ReactNode };
export const Txt = ({ x = 540, y, f, fill, anchor = 'middle', ls = 0, o = 1, children }: TxtP) =>
  <text x={x} y={y} textAnchor={anchor} fill={fill} opacity={o} style={{ ...f, letterSpacing: ls }}>{children}</text>;

// A phrase revealed word by word on the voice: each word enters at 35% opacity, 10 px low, and settles in 0.25 s.
// `at` holds each word's film time; the phrase is laid out once, centred, so words never shift while it builds.
// Width of a string in Montserrat, measured with the loaded font (Root.tsx waits for the fonts before the first frame).
let ctx: CanvasRenderingContext2D | null = null;
export function textWidth(s: string, size: number, weight = 600) {
  ctx = ctx ?? document.createElement('canvas').getContext('2d');
  ctx!.font = `${weight} ${size}px Montserrat`; return ctx!.measureText(s).width;
}

export function Say({ T, words, at, y, size = 72, fill, weight = 600, x = 540 }: { T: number; words: string[]; at: number[]; y: number; size?: number; fill: string; weight?: number; x?: number }) {
  const w = textWidth(words.join(' '), size, weight); if (w > SAFE_W) size = Math.floor(size * SAFE_W / w);
  return <text x={x} y={y} textAnchor="middle" fill={fill} style={F.sans(size, weight)}>
    {(() => {
      let prev = 0;
      return words.map((w, i) => {
        const k = eo(seg(T, at[i] - .05, at[i] + .2)), sh = (1 - k) * 10, dy = sh - prev; prev = sh;   // dy is relative, so undo the last shift
        return <tspan key={i} opacity={k <= 0 ? 0 : .35 + .65 * k} dy={dy}>{(i ? ' ' : '') + w}</tspan>;
      });
    })()}
  </text>;
}

