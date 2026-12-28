// 3D layer: Stage (canvas, camera, lights, shadow), materials, and one file per model.
export { Stage, Studio, Shadow, push, orbit } from './Stage';
export { chrome, gloss, glow, darkGloss, PRESETS, useMat, Environment, GREEN, MINT } from './materials';
export type { MaterialPreset } from './materials';
export * from './models';
