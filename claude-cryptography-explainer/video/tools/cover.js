// Cover generator: renders the Cover still (src/Cover.tsx) to the path in episode/meta.json output.cover.
// The design is fixed (light studio, kicker, headline with one Playfair italic word, a live model render, green pill, logo);
// the words and the hero model come from meta.json "cover": { kicker, headline: [line, line with *italic*], headlineSize, pill, model }.
// Usage: node tools/cover.js [out.png]
const { execFileSync } = require('child_process');
const path = require('path');
const root = path.join(__dirname, '..');
const meta = require(path.join(root, 'episode', 'meta.json'));
const out = process.argv[2] || meta.output.cover || 'out/cover.png';
execFileSync('npx', ['remotion', 'still', 'Cover', out, '--log=error'], { cwd: root, stdio: 'inherit' });
console.log('cover:', out);
