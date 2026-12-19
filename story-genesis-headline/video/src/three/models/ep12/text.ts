// Shared 3D text helper for evening story Dec 19 models: centred helvetiker bold extrusions, cached by string.
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import helvBold from 'three/examples/fonts/helvetiker_bold.typeface.json';

const font = new FontLoader().parse(helvBold as any);
const cache = new Map<string, TextGeometry>();
export function textGeo(s: string, size = .4, depth = .06) {
  const k = `${s}|${size}|${depth}`;
  if (!cache.has(k)) { const g = new TextGeometry(s, { font, size, depth, curveSegments: 8, bevelEnabled: true, bevelThickness: .008, bevelSize: .006, bevelSegments: 2 }); g.center(); cache.set(k, g); }
  return cache.get(k)!;
}
