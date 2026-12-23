// The props every model accepts. Models add their own extras (e.g. Coin's rot/tilt) but keep these four meanings.
import type { MaterialPreset } from '../materials';

export type ModelProps = {
  size?: number;                 // overall scale (Block/CubeGrid: cube edge length in scene units)
  material?: MaterialPreset;     // 'chrome' | 'white' | 'dark' | 'glow' for the main body; undefined = the model's tuned default
  glow?: number;                 // 0..1 accent: green glow on the model's highlight part (rim, shackle, core, lit cube)
  progress?: number;             // 0..1 the model's own animation (build, close, tip, rise); 1 = finished state
};
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
