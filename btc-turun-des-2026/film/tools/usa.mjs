// Contiguous-US outline from Natural Earth 50m (world-atlas, public domain), Albers equal-area (USA), unit coordinates -> ../assets/usa.json
import fs from 'fs'; import { feature } from 'topojson-client';
const topo = JSON.parse(fs.readFileSync(new URL('./node_modules/world-atlas/countries-50m.json', import.meta.url)));
const fc = feature(topo, topo.objects.countries);
const R = Math.PI / 180, p1 = 29.5 * R, p2 = 45.5 * R, l0 = -96 * R, f0 = 37.5 * R;
const n = (Math.sin(p1) + Math.sin(p2)) / 2, Cc = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1), r0 = Math.sqrt(Cc - 2 * n * Math.sin(f0)) / n;
const proj = ([lon, lat]) => { const r = Math.sqrt(Cc - 2 * n * Math.sin(lat * R)) / n, th = n * (lon * R - l0); return [r * Math.sin(th), -(r0 - r * Math.cos(th))]; };
const pick = id => fc.features.find(f => +f.id === id);
const rings = [];
for (const [id, keep] of [[840, ([lon, lat]) => lon > -126 && lat > 24 && lat < 50], [124, null], [484, null]]) {
  const g = pick(id).geometry; const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const poly of polys) { const ring = poly[0]; if (keep && !ring.every(keep)) continue;
    const pr = ring.map(proj); if (!keep) { if (!pr.some(([x, y]) => x > -.45 && x < .45 && y > -.5 && y < .45)) continue; }
    rings.push({ c: id === 840 ? 'us' : 'nb', p: pr.map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]) }); }
}
const dc = proj([-77.04, 38.91]);
fs.writeFileSync(new URL('../assets/usa.json', import.meta.url), JSON.stringify({ rings, dc }));
console.log(rings.length, 'rings, dc', dc);
