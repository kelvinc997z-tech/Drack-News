// DRACK News · "Bitcoin anjlok 3 hari" (3–5 Des 2026) — Broadcast News Package, vertical 1080×1920 (Instagram Reels)
// Canvas 2D, deterministic render(t). 120 BPM grid, beat 0 = 7.0 s (end of the sting). Shot list: TREATMENT.md / STORYBOARD.md.
// Clean panel: no burned-in subtitles, no crawl. Subtitles ship as a sidecar .srt.
// IG safe area: key text inside x 60–960, y 220–1540 (top 220 / bottom 380 / right 120 px are covered by the app UI).
const W = 1080, H = 1920, DUR = 92.0;
const cv = document.getElementById('out'); const ctx = cv.getContext('2d');

// Palette: cyan accent (user's choice) + warm sand-gold secondary + paper + ink; the reserved breaking colour is not used.
const C = {
  ink: '#121417', ink2: '#1B1E23', ink3: '#22262C', line: '#454B55',
  acc: '#3EC7F0', accL: '#8ADDF7', accD: '#1C9CC9', gold: '#D9BC82',
  paper: '#F4F1E8', olive: '#685630', white: '#FFFFFF', grey: '#C9CCD2', grey2: '#7D838D',
};
const F = {
  s9: s => `900 ${s}px Sans`, s7: s => `700 ${s}px Sans`,
  b8: s => `800 ${s}px Barlow`, b6: s => `600 ${s}px Barlow`, mono: s => `500 ${s}px Plex`,
};
const SAFE = { x0: 60, x1: 960, y0: 220, y1: 1540 };

// —— helpers ——
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = (x, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

function text(s, x, y, font, color, align = 'left', ls = 0) {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = ls + 'px'; ctx.fillText(s, x, y);
  const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w;
}
function tw(s, font, ls = 0) { ctx.font = font; ctx.letterSpacing = ls + 'px'; const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w; }
// largest size ≤ size (≥ min) whose width fits maxW
function fit(s, fontFn, size, maxW, min = 18, ls = 0) { let z = size; while (z > min && tw(s, fontFn(z), ls) > maxW) z -= 1; return z; }
// mask push: text rises from below a clip line
function push(s, x, y, font, color, k, h, align = 'left', ls = 0) {
  if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(0, y - h, W, h + 14); ctx.clip();
  text(s, x, y + (1 - eo(k)) * (h + 14), font, color, align, ls); ctx.restore();
}
function tri(x, y, s, up, col) { ctx.fillStyle = col; ctx.beginPath(); if (up) { ctx.moveTo(x, y - s); ctx.lineTo(x + s, y + s * .7); ctx.lineTo(x - s, y + s * .7); } else { ctx.moveTo(x - s, y - s * .7); ctx.lineTo(x + s, y - s * .7); ctx.lineTo(x, y + s); } ctx.fill(); }
function tick(cx, cy, r, k, fill = C.acc, ink = C.ink) {
  if (k <= 0) return; const s = back(k, 2.6); ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = r * .24; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-r * .43, r * .03); ctx.lineTo(-r * .1, r * .37); ctx.lineTo(r * .5, -r * .33); ctx.stroke(); ctx.restore();
}
function card(x, y, w, h, fill = C.ink2) {
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + 10, y + 12, w, h);
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.fillStyle = C.acc; ctx.fillRect(x, y, w, 6);
}
function eyebrow(s, t, a, y = 350) { ctx.globalAlpha = eo(seg(t, a, a + .2)); text(s, SAFE.x0, y, F.mono(22), C.gold, 'left', 3); ctx.globalAlpha = 1; }
function stamp(cx, cy, s1, k, rot = -.12, size = 46) {
  if (k <= 0) return; const s = 1 + .9 * (1 - eo(k));
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 3);
  const w = tw(s1, F.s9(size)) + 70, h = size * 2.1;
  ctx.fillStyle = C.acc; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20);
  text(s1, 0, size * .36, F.s9(size), C.ink, 'center'); ctx.restore();
  const r = seg(k, .2, 1); if (r > 0 && r < 1 && k < 1) { ctx.strokeStyle = `rgba(62,199,240,${1 - r})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(cx, cy, 200 + r * 300, 70 + r * 120, rot, 0, Math.PI * 2); ctx.stroke(); }
}

// —— background (code-drawn: no plates, so no ILUSTRASI tag) ——
let TR = null;   // real (film) time, for the background drift while a shot holds its last state
function bg(t0, glowY = 700) {
  const t = TR ?? t0;
  ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
  const rg = ctx.createRadialGradient(760, glowY, 40, 760, glowY, 1100); rg.addColorStop(0, 'rgba(62,199,240,.14)'); rg.addColorStop(1, 'rgba(62,199,240,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) {
    const x = ((i * 300 + t * (24 + i * 5)) % 1900) - 500, w = 40 + hash(i) * 110;
    ctx.fillStyle = `rgba(62,199,240,${.022 + hash(i + 9) * .03})`;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w - 700, H); ctx.lineTo(x - 700, H); ctx.fill();
  }
  ctx.fillStyle = 'rgba(244,241,232,.05)';
  for (let x = 30 - (t * 12) % 48; x < W; x += 48) for (let y = 24; y < H; y += 48) ctx.fillRect(x, y, 2, 2);
}

// —— brand plate: DRACK News (fictional channel; plate/bug text DRACK) ——
function plate(cx, cy, s, glint = -1, drop = 1) {
  const w = 520 * s, h = 180 * s, k = h * .28;
  ctx.save(); ctx.translate(cx, cy);
  const path = new Path2D(); path.moveTo(-w / 2 + k, -h / 2); path.lineTo(w / 2 + k, -h / 2); path.lineTo(w / 2 - k, h / 2); path.lineTo(-w / 2 - k, h / 2); path.closePath();
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, C.accL); g.addColorStop(1, C.accD);
  ctx.fillStyle = g; ctx.fill(path); ctx.save(); ctx.clip(path);
  const gx = -w / 2 - k;
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(gx + 2 * k, -h / 2); ctx.lineTo(gx + 2 * k + w * .085, -h / 2); ctx.lineTo(gx + w * .085, h / 2); ctx.lineTo(gx, h / 2); ctx.fill();
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(gx + 2 * k + w * .085, -h / 2); ctx.lineTo(gx + 2 * k + w * .11, -h / 2); ctx.lineTo(gx + w * .11, h / 2); ctx.lineTo(gx + w * .085, h / 2); ctx.fill();
  const L = ['D', 'R', 'A', 'C', 'K']; ctx.font = F.b8(h * .78); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const tot = L.reduce((a, c) => a + ctx.measureText(c).width, 0); let x = -tot / 2 + w * .06;
  L.forEach((c, i) => {
    const d = clamp(drop * 5 - i); const yy = h * .28 + (1 - eo(d)) * -h * 1.1;
    ctx.save(); ctx.globalAlpha *= clamp(d * 3); ctx.fillStyle = C.ink; ctx.fillText(c, x, yy); ctx.restore();
    x += ctx.measureText(c).width;
  });
  if (glint >= 0 && glint <= 1) {
    const gx2 = lerp(-w, w, glint); const gg = ctx.createLinearGradient(gx2 - 80 * s, 0, gx2 + 80 * s, 0);
    gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,255,.6)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gg; ctx.fillRect(-w, -h, w * 2, h * 2);
  }
  ctx.restore(); ctx.restore();
}
const BUG = { x: 856, y: 264, s: .34 };
let BUG_ON = 7.0, BUG_OFF = 87.5;
function bug(t) { if (t < BUG_ON || t >= BUG_OFF) return; ctx.globalAlpha = .95; plate(BUG.x, BUG.y, BUG.s); ctx.globalAlpha = 1; }

// —— package layer (drawn per shot, inside the wipe's clip) ——
function strap(S, flash = 0) {
  if (!S) return;
  const x0 = 60, ty = 1296, by = 1344, bh = 112, bw = 800, ew = 100;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x0 + 8, by + 8, bw + ew, bh);
  ctx.fillStyle = C.paper; ctx.fillRect(x0, by, bw, bh);
  ctx.fillStyle = C.acc; ctx.fillRect(x0, by, 14, bh);
  ctx.fillStyle = C.ink; ctx.fillRect(x0 + bw, by, ew, bh); ctx.fillStyle = C.acc; ctx.fillRect(x0 + bw, by, ew, 6);
  text('DRACK', x0 + bw + ew / 2, by + 70, F.b8(30), C.acc, 'center', 1);
  const z = fit(S[1], F.s9, 46, bw - 70, 32);
  ctx.save(); ctx.beginPath(); ctx.rect(x0 + 14, by, bw - 14, bh); ctx.clip();
  text(S[1], x0 + 40, by + bh / 2 + z * .36, F.s9(z), C.ink); ctx.restore();
  const tabW = 40 + tw(S[0], F.s9(26), 2);
  ctx.fillStyle = flash > 0 ? `rgb(${62 + 193 * flash},${199 + 56 * flash},${240 + 15 * flash})` : C.acc; ctx.fillRect(x0, ty, tabW, by - ty);
  text(S[0], x0 + 20, ty + 34, F.s9(26), C.ink, 'left', 2);
}
function source(s) { if (!s) return; ctx.save(); ctx.globalAlpha = .75; text(s, 960, 1500, F.mono(20), C.paper, 'right', .5); ctx.restore(); }
function cornerTag(s) {
  if (!s) return; const x = 60, y = 236, h = 56, w = 300;
  ctx.fillStyle = 'rgba(18,20,23,.85)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = C.gold; ctx.fillRect(x, y, 8, h);
  text(s, x + 26, y + 37, F.mono(22), C.gold, 'left', 3);
}

// —— split-flap tile ——
function flipTile(x, y, w, h, from, to, t0, t, font, col) {
  const p = from === null ? (t >= t0 ? 1 : -1) : seg(t, t0, t0 + .26);
  const half = (s, top, sc = 1) => {
    ctx.save(); ctx.beginPath(); ctx.rect(x, top ? y : y + h / 2, w, h / 2); ctx.clip();
    ctx.translate(0, y + h / 2); ctx.scale(1, sc); ctx.translate(0, -(y + h / 2));
    ctx.fillStyle = top ? '#2B3038' : '#262A31'; ctx.fillRect(x, y, w, h);
    if (s) text(s, x + w / 2, y + h * .77, font, col, 'center');
    ctx.restore();
  };
  if (p < 0) { half('', true); half('', false); }
  else if (p >= 1) { half(to, true); half(to, false); }
  else if (p <= 0) { half(from, true); half(from, false); }
  else { half(to, true); half(from, false); if (p < .5) half(from, true, 1 - p * 2); else half(to, false, (p - .5) * 2); }
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x, y + h / 2 - 1.5, w, 3);
}
function board(x, y, from, to, t0, t, tw_ = 116, th = 176, gap = 8, col = C.acc, stagger = .07) {
  const n = Math.max((from || '').length, to.length);
  for (let i = 0; i < n; i++) {
    const a = from ? from[i] || ' ' : null, b = to[i] || ' ';
    const narrow = b === '.' || b === ' ';
    flipTile(x + i * (tw_ + gap), y, tw_, th, a, b, t0 + i * stagger, t, F.b8(th * .82), col);
  }
  return x + n * (tw_ + gap) - gap;
}

// ================= shots =================
// 01 cold open: the biggest graphic first
function sCold(t) {
  bg(t, 800); ctx.save(); ctx.translate(0, 120);
  const zs = lerp(1, 1.04, seg(t, 0, 5.5)); ctx.save(); ctx.translate(540, 800); ctx.scale(zs, zs); ctx.translate(-540, -800);
  eyebrow('BTC/USD · 3–5 DES 2026', t, 0);
  push('Harga Bitcoin', 60, 450, F.s9(64), C.white, seg(t, .05, .3), 80);
  const lab = t < 1.6 ? 'KAMIS 3 DES · SEKITAR' : 'SABTU 5 DES · SEKITAR';
  ctx.globalAlpha = eo(seg(t, .1, .3)); text(lab, 60, 540, F.mono(24), C.grey, 'left', 3); ctx.globalAlpha = 1;
  if (t < 1.6) board(60, 570, null, '$50.700', 0, t); else board(60, 570, '$50.700', '$41.400', 1.6, t);
  ctx.globalAlpha = eo(seg(t, 2.4, 2.7)); text('Kisaran Sabtu: $41.400–$44.000', 60, 820, F.s7(32), C.grey); ctx.globalAlpha = 1;
  const k = seg(t, 2.6, 2.85);
  if (k > 0) {
    const s = back(k, 2.2); ctx.save(); ctx.translate(60, 900); ctx.scale(s, s);
    const label = 'TERENDAH SEJAK AGUSTUS 2024', w = tw(label, F.s9(40)) + 110;
    ctx.fillStyle = C.acc; ctx.fillRect(0, 0, w, 84); tri(46, 42, 20, false, C.ink); text(label, 84, 57, F.s9(40), C.ink);
    ctx.restore();
  }
  ctx.restore(); ctx.restore();
}

// 02 sting: plate slams in, flies to the top right and becomes the bug
function sSting(T) {
  const t = T - 5.5; bg(T, 820);
  [[.04, .3, 22, -60], [.1, .36, 8, 40]].forEach(([a, b, h, dy]) => {
    const k = seg(t, a, b); if (k <= 0 || k >= 1) return;
    ctx.save(); ctx.translate(540, 820 + dy); ctx.rotate(-.5); const x = lerp(-1900, 1900, eio(k)); ctx.fillStyle = C.acc; ctx.fillRect(x - 700, -h / 2, 1400, h); ctx.restore();
  });
  const k = seg(t, .16, .42), fly = eio(seg(t, 1.12, 1.45));
  const shake = t > .42 && t < .7 ? Math.sin(t * 90) * 14 * (1 - seg(t, .42, .7)) : 0;
  const cx = lerp(520, BUG.x, fly) + shake, cy = lerp(800, BUG.y, fly), s = lerp(back(k, 2.2) * 1.3, BUG.s, fly);
  if (k > 0) plate(cx, cy, s, seg(t, .85, 1.12) || -1, seg(t, .3, .7));
  const r = seg(t, .42, .8); if (r > 0 && r < 1) { ctx.strokeStyle = `rgba(62,199,240,${1 - r})`; ctx.lineWidth = 6 * (1 - r) + 1; ctx.beginPath(); ctx.ellipse(540, 800, 340 + r * 500, 130 + r * 260, 0, 0, Math.PI * 2); ctx.stroke(); }
  const wa = seg(t, .5, .8), wo = 1 - seg(t, 1.05, 1.18);
  if (wa > 0 && wo > 0) {
    ctx.save(); ctx.globalAlpha = wo; ctx.beginPath(); ctx.rect(540 - 460 * eo(wa), 960, 920 * eo(wa), 180); ctx.clip();
    const a = tw('DRACK ', F.b8(84), 8), b = tw('News', F.b8(84), 4); let x = 540 - (a + b) / 2;
    x += text('DRACK ', x, 1050, F.b8(84), C.white, 'left', 8); text('News', x, 1050, F.b8(84), C.acc, 'left', 4);
    text('LAPORAN PASAR · 5 DES 2026', 540, 1104, F.mono(24), C.gold, 'center', 3);
    ctx.restore();
  }
}

// 03 / 15 rundown (same object opens and closes)
const ROWS = [
  ['01', 'Peringatan kuantum dari AS', 'PEMICU · RAB 2 DES'],
  ['02', 'Bitcoin jebol di bawah $50.000', 'PASAR · KAM–SAB 3–5 DES'],
  ['03', 'Sekitar 67% di bawah rekor', 'GAMBARAN BESAR · 2026'],
];
function rundown(t, close) {
  bg(t, 900);
  const A0 = close ? 80.0 : 7.0; const m = (a, b) => close ? 1 : eo(seg(t, a, b));
  const x = 60;
  const tab = close ? 'RANGKUMAN' : 'HARI INI', ta = m(A0, A0 + .25), tabW = 40 + tw(tab, F.s9(30), 2);
  ctx.fillStyle = C.acc; ctx.fillRect(x, 330, tabW * ta, 52); if (ta > .9) text(tab, x + 20, 369, F.s9(30), C.ink, 'left', 2);
  push('2–5', x - 4, 600, F.b8(230), C.white, m(A0 + .3, A0 + .6), 200, 'left', 2);
  const dw = tw('2–5', F.b8(230), 2) + 24;
  push('DES 2026', x + dw, 520, F.b8(96), C.acc, m(A0 + .45, A0 + .75), 90, 'left', 4);
  ctx.globalAlpha = m(A0 + .6, A0 + .9); text('RABU–SABTU', x + dw + 4, 590, F.mono(26), C.gold, 'left', 3); ctx.globalAlpha = 1;
  push('3 cerita hari ini', x, 690, F.s9(50), C.white, m(A0 + .7, A0 + 1.0), 60);
  const RW = 900, RH = 140;
  ROWS.forEach(([n, head, sub], i) => {
    const a = A0 + 1.0 + i * .5, y = 760 + i * 160;   // rows land on beats 2, 3, 4
    const k = close ? 1 : seg(t, a, a + .3); if (k <= 0) return;
    const sy = close ? 1 : back(k, 2.0);
    ctx.save(); ctx.translate(0, y); ctx.scale(1, Math.max(.02, sy)); ctx.translate(0, -y);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + 10, y + 10, RW, RH);
    ctx.fillStyle = C.ink2; ctx.fillRect(x, y, RW, RH); ctx.fillStyle = C.acc; ctx.fillRect(x, y, 120, RH);
    text(n, x + 60, y + 98, F.b8(84), C.ink, 'center');
    const z = fit(head, F.s9, 38, close ? 620 : 740, 28);
    text(head, x + 150, y + 66, F.s9(z), C.white);
    text(sub, x + 152, y + 110, F.mono(22), C.gold, 'left', 2);
    const sw = close ? 0 : seg(t, a + .05, a + .45);
    if (sw > 0 && sw < 1) { const gx = x + 120 + (RW - 120) * eio(sw); const g = ctx.createLinearGradient(gx - 160, 0, gx, 0); g.addColorStop(0, 'rgba(62,199,240,0)'); g.addColorStop(1, 'rgba(62,199,240,.28)'); ctx.fillStyle = g; ctx.fillRect(Math.max(x + 120, gx - 160), y, Math.min(160, gx - x - 120), RH); }
    if (close) tick(x + RW - 60, y + RH / 2, 34, seg(t, 80.5 + i * .5, 80.72 + i * .5));
    ctx.restore();
  });
  if (!close) { const hl = seg(t, 9.6, 9.85); if (hl > 0) { ctx.strokeStyle = C.acc; ctx.lineWidth = 5; ctx.globalAlpha = .6 + .4 * Math.cos((t - 9.6) * Math.PI * 4); ctx.strokeRect(x - 4, 756, RW * eo(hl) + 8, RH + 8); ctx.globalAlpha = 1; } }
}

// 04 map long take: Washington sends three documents
let USA = null;
function sMap(t) {
  bg(t, 600);
  eyebrow('NSA · CISA · ONCD · RABU 2 DES 2026', t, 10.85);
  // camera: start wide on the US, push towards Washington, then pan down to make room for the documents
  const push_ = eio(seg(t, 11.2, 13.0)), pan = eio(seg(t, 14.0, 15.2));
  const S0 = 1020, S1 = 1500, sc = lerp(S0, S1, push_);
  const fx = lerp(0, USA.dc[0] * .6, push_), fy = lerp(0, USA.dc[1] * .6, push_);
  const cy = lerp(660, 560, pan);
  const P = ([x, y]) => [540 + (x - fx) * sc, cy + (y - fy) * sc];
  ctx.save(); ctx.beginPath(); ctx.rect(0, 380, W, 760); ctx.clip();
  for (const r of USA.rings) {
    ctx.beginPath(); r.p.forEach((q, i) => { const [x, y] = P(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
    ctx.fillStyle = r.c === 'us' ? C.ink3 : C.ink2; ctx.fill(); ctx.strokeStyle = r.c === 'us' ? 'rgba(217,188,130,.55)' : 'rgba(69,75,85,.7)'; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // edge fade
  const fg = ctx.createLinearGradient(0, 380, 0, 1140); fg.addColorStop(0, 'rgba(18,20,23,1)'); fg.addColorStop(.12, 'rgba(18,20,23,0)'); fg.addColorStop(.88, 'rgba(18,20,23,0)'); fg.addColorStop(1, 'rgba(18,20,23,1)');
  ctx.fillStyle = fg; ctx.fillRect(0, 380, W, 760);
  ctx.restore();
  const [dx, dy] = P(USA.dc);
  const pk = seg(t, 12.0, 12.25);
  if (pk > 0) {
    ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(dx, dy, 12 * back(pk, 2), 0, Math.PI * 2); ctx.fill();
    for (let j = 0; j < 2; j++) { const r = ((t - 12.0 - j * .5) % 1.5) / 1.5; if (t - 12.0 - j * .5 < 0) continue; ctx.strokeStyle = `rgba(62,199,240,${(1 - r) * .8})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(dx, dy, 14 + r * 90, 0, Math.PI * 2); ctx.stroke(); }
    const lk = eo(seg(t, 12.2, 12.5));
    ctx.strokeStyle = C.paper; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - 40 * lk, dy - 70 * lk); ctx.lineTo(dx - 40 * lk - 200 * lk, dy - 70 * lk); ctx.stroke();
    ctx.globalAlpha = lk; text('WASHINGTON, D.C.', dx - 250, dy - 84, F.b8(36), C.white, 'left', 2); ctx.globalAlpha = 1;
  }
  // three documents fly out of the city dot on an arc
  const DOCS = [['NSA', 'BADAN KEAMANAN NASIONAL'], ['CISA', 'BADAN KEAMANAN SIBER'], ['ONCD', 'KANTOR DIREKTUR SIBER NAS. · GEDUNG PUTIH']];
  DOCS.forEach(([h, sub], i) => {
    const a = 13.0 + i * .5, k = seg(t, a, a + .5); if (k <= 0) return;
    const e = eo(k), tx = 70 + i * 290, ty = 880 + (i % 2) * 18, rot = (i - 1) * .05;
    const x = lerp(dx, tx + 135, e), y = lerp(dy, ty + 160, e) - Math.sin(e * Math.PI) * 160, s = lerp(.08, 1, e);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot * e + (1 - e) * .6); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-135 + 8, -160 + 10, 270, 320);
    ctx.fillStyle = C.paper; ctx.fillRect(-135, -160, 270, 320); ctx.fillStyle = C.ink; ctx.fillRect(-135, -160, 270, 70);
    text(h, -115, -110, F.b8(44), C.acc, 'left', 2);
    const sz = fit(sub, F.mono, 13, 230, 9); text(sub, -115, -66, F.mono(sz), C.olive, 'left', .5);
    text('Percepat migrasi ke', -115, -24, F.s7(19), C.ink); text('kriptografi tahan', -115, 2, F.s7(19), C.ink); text('kuantum', -115, 28, F.s7(19), C.ink);
    ctx.fillStyle = '#CFC9B8'; for (let j = 0; j < 4; j++) ctx.fillRect(-115, 52 + j * 18, 200 - (j % 2) * 50, 6);
    const ck = seg(t, 15.4 + i * .35, 15.6 + i * .35);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(-115, 122, 22, 22);
    if (ck > 0) { ctx.strokeStyle = C.olive; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-111, 133); ctx.lineTo(-104, 141 * 1); ctx.lineTo(-90 + 4 * ck, 120); ctx.stroke(); }
    text('MENDESAK', -84, 141, F.mono(16), C.ink, 'left', 2);
    ctx.restore();
  });
  // addressee
  const ak = seg(t, 16.6, 16.9);
  if (ak > 0) {
    const w = tw('KEPADA: SISTEM KEAMANAN NASIONAL AS', F.s9(28), 1) + 60;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 1222, w * eo(ak), 50); ctx.clip();
    ctx.fillStyle = C.acc; ctx.fillRect(60, 1222, w, 50); text('KEPADA: SISTEM KEAMANAN NASIONAL AS', 90, 1258, F.s9(28), C.ink, 'left', 1); ctx.restore();
  }
}

// 05 statement card (summary, not a quotation)
function sAnthropic(t) {
  bg(t, 700);
  eyebrow('RISET & TANGGAPAN · DES 2026', t, 19.1);
  const k = eo(seg(t, 19.1, 19.4)); ctx.save(); ctx.translate(0, (1 - k) * 60); ctx.globalAlpha = k;
  card(60, 400, 900, 820);
  text('DIKAITKAN OLEH SATU SUMBER', 100, 470, F.mono(22), C.gold, 'left', 3);
  push('Riset Anthropic tentang', 100, 540, F.s7(40), C.white, seg(t, 19.5, 19.8), 50);
  push('kelemahan sebagian metode', 100, 594, F.s7(40), C.white, seg(t, 19.68, 19.98), 50);
  push('kriptografi tahan kuantum', 100, 648, F.s7(40), C.white, seg(t, 19.86, 20.16), 50);
  const gr = eo(seg(t, 21.6, 22.0)); ctx.fillStyle = C.gold; ctx.fillRect(100, 712, 820 * gr, 3);
  ctx.globalAlpha = k * eo(seg(t, 21.8, 22.0)); text('TANGGAPAN ANTHROPIC', 100, 786, F.mono(22), C.gold, 'left', 3); ctx.globalAlpha = k;
  push('Tidak berdampak praktis', 100, 870, F.s9(58), C.acc, seg(t, 22.0, 22.3), 70);
  push('pada sistem yang', 100, 940, F.s9(58), C.white, seg(t, 22.18, 22.48), 70);
  push('dipakai saat ini.', 100, 1010, F.s9(58), C.white, seg(t, 22.36, 22.66), 70);
  const ul = eio(seg(t, 23.0, 23.6)); ctx.fillStyle = C.acc; ctx.fillRect(100, 886, tw('Tidak berdampak praktis', F.s9(58)) * ul, 6);
  ctx.globalAlpha = k * eo(seg(t, 23.4, 23.7)); text('RINGKASAN PERNYATAAN, BUKAN KUTIPAN', 100, 1170, F.mono(18), C.grey2, 'left', 2);
  ctx.restore(); ctx.globalAlpha = 1;
}

// 06 NSA statement + verdict stamp
function sNSA(t) {
  bg(t, 700);
  eyebrow('NSA · RINGKASAN PERNYATAAN', t, 25.6);
  const k = seg(t, 25.6, 26.1), e = eo(k);
  ctx.save(); ctx.translate(lerp(540, 0, e), 0); ctx.globalAlpha = clamp(k * 3);
  ctx.save(); ctx.translate(540, 650); ctx.rotate(-.02 * e); ctx.translate(-540, -650);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(70, 410, 900, 460);
  ctx.fillStyle = C.paper; ctx.fillRect(60, 400, 900, 460); ctx.fillStyle = C.ink; ctx.fillRect(60, 400, 900, 96);
  text('NSA', 100, 466, F.b8(60), C.acc, 'left', 3); text('PENILAIAN ANCAMAN', 960 - 40, 462, F.mono(22), C.paper, 'right', 3);
  text('Ancaman langsung', 150, 586, F.s7(40), C.ink); text('yang meluas:', 150, 636, F.s7(40), C.ink);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(100, 556, 30, 30);
  const c1 = seg(t, 27.0, 27.2); if (c1 > 0) { ctx.strokeStyle = C.olive; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(105, 572); ctx.lineTo(114, 582); ctx.lineTo(114 + 22 * c1, 556 - 4 * c1); ctx.stroke(); }
  push('TIDAK ADA', 150, 730, F.s9(72), C.ink, seg(t, 27.1, 27.4), 80);
  ctx.fillStyle = '#CFC9B8'; for (let j = 0; j < 3; j++) ctx.fillRect(100, 770 + j * 24, 760 - j * 120, 8);
  ctx.restore();
  ctx.restore(); ctx.globalAlpha = 1;
  const f = eo(seg(t, 28.0, 28.3));
  if (f > 0) {
    ctx.save(); ctx.globalAlpha = f; ctx.translate(0, (1 - f) * 40);
    card(60, 910, 900, 250);
    text('FAKTA', 100, 970, F.mono(22), C.gold, 'left', 3);
    text('Serangan praktis ke kriptografi', 100, 1030, F.s7(38), C.white);
    text('Bitcoin: belum pernah ditunjukkan', 100, 1084, F.s7(38), C.white);
    ctx.restore();
  }
  stamp(560, 820, 'BELUM ADA SERANGAN NYATA', seg(t, 30.0, 30.16), -.13, 44);
}

// 07 Thursday price
function sThu(t) {
  bg(t, 760); ctx.save(); ctx.translate(0, 120);
  eyebrow('BTC/USD · KAMIS 3 DES 2026', t, 32.35);
  push('Harga Bitcoin', 60, 470, F.s9(64), C.white, seg(t, 32.35, 32.6), 80);
  ctx.globalAlpha = eo(seg(t, 32.35, 32.55)); text('SEKITAR', 60, 556, F.mono(24), C.grey, 'left', 3); ctx.globalAlpha = 1;
  board(60, 590, null, '$50.700', 32.4, t);
  const k = seg(t, 34.0, 34.25);
  if (k > 0) {
    const s = back(k, 2.2); ctx.save(); ctx.translate(60, 860); ctx.scale(s, s);
    const label = 'TERENDAH SEJAK AGUSTUS 2024', w = tw(label, F.s9(40)) + 110;
    ctx.fillStyle = C.acc; ctx.fillRect(0, 0, w, 84); tri(46, 42, 20, false, C.ink); text(label, 84, 57, F.s9(40), C.ink); ctx.restore();
  }
  ctx.globalAlpha = eo(seg(t, 34.6, 34.9)); text('Harga berbeda antarsumber dan bursa.', 60, 1040, F.s7(30), C.grey2); ctx.globalAlpha = 1; ctx.restore();
}

// 08 ETF outflow bar
function sETF(t) {
  bg(t, 760);
  eyebrow('ETF BITCOIN SPOT AS · KAMIS 3 DES', t, 36.6);
  push('Arus bersih harian', 60, 460, F.s9(60), C.white, seg(t, 36.6, 36.85), 76);
  const Z = 580, zl = eio(seg(t, 36.6, 36.9));
  ctx.fillStyle = C.paper; ctx.fillRect(60, Z - 1.5, 900 * zl, 3); text('0', 60, Z - 14, F.mono(22), C.grey);
  const g = eio(seg(t, 37.1, 38.1)), bh = 520 * g;
  ctx.fillStyle = C.acc; ctx.fillRect(120, Z + 2, 300, bh);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(120, Z + 2, 300, 10);
  if (g > 0) {
    const v = (Math.round(g * 7156) / 10).toFixed(1).replace('.', ',');
    text('−$' + v, 470, Z + 140, F.b8(130), C.acc);
    text('JUTA', 476, Z + 200, F.b8(52), C.white, 'left', 4);
    ctx.globalAlpha = eo(seg(t, 38.0, 38.3)); text('arus keluar bersih, sehari', 476, Z + 250, F.s7(30), C.grey); ctx.globalAlpha = 1;
  }
  const bk = seg(t, 38.8, 39.0);
  if (bk > 0) { const s = back(bk, 2.4); ctx.save(); ctx.translate(470, Z + 330); ctx.scale(s, s);
    const l = 'TERBESAR SEJAK AKHIR MEI', w = tw(l, F.s9(30), 1) + 48; ctx.fillStyle = C.ink2; ctx.fillRect(0, 0, w, 64); ctx.strokeStyle = C.gold; ctx.lineWidth = 3; ctx.strokeRect(0, 0, w, 64);
    text(l, 24, 43, F.s9(30), C.gold, 'left', 1); ctx.restore(); }
}

// 09 breaking the threshold (schematic line)
const TH = { x0: 100, x1: 900, y50: 700 };
const LP = [[100, 470], [260, 520], [400, 500], [540, 600], [660, 640], [780, 672], [900, 790]];   // schematic; only the $50.000 line and the Thursday point are labelled
const LT = [41.6, 41.75, 41.9, 42.05, 42.2, 42.35, 43.0];
function sBreak(t) {
  bg(t, 700);
  const sh = t > 43.0 && t < 43.4 ? 1 - seg(t, 43.0, 43.4) : 0;
  ctx.save(); ctx.translate(Math.sin(t * 83) * 14 * sh, Math.cos(t * 71) * 10 * sh);
  eyebrow('BTC/USD · JUMAT 4 DES 2026', t, 41.6);
  ctx.strokeStyle = 'rgba(244,241,232,.08)'; ctx.lineWidth = 1;
  for (let y = 440; y <= 880; y += 88) { ctx.beginPath(); ctx.moveTo(TH.x0, y); ctx.lineTo(TH.x1, y); ctx.stroke(); }
  const bl = eio(seg(t, 41.6, 42.0)), bf = t > 43.0 && t < 43.6 ? .5 + .5 * Math.cos((t - 43.0) * 30) : 0;
  ctx.strokeStyle = bf > 0 ? '#FFFFFF' : C.gold; ctx.lineWidth = 4; ctx.setLineDash([18, 12]);
  ctx.beginPath(); ctx.moveTo(TH.x0 - 40, TH.y50); ctx.lineTo(lerp(TH.x0 - 40, TH.x1 + 40, bl), TH.y50); ctx.stroke(); ctx.setLineDash([]);
  ctx.globalAlpha = eo(seg(t, 41.9, 42.1)); text('$50.000', TH.x0 - 40, TH.y50 + 46, F.b8(44), C.gold, 'left', 2); ctx.globalAlpha = 1;
  const pts = [];
  for (let i = 0; i < LP.length; i++) {
    if (i === 0) { if (t >= LT[0]) pts.push(LP[0]); continue; }
    const k = seg(t, LT[i], LT[i] + (i === LP.length - 1 ? .14 : .12)); if (k <= 0) break;
    pts.push([lerp(LP[i - 1][0], LP[i][0], k), lerp(LP[i - 1][1], LP[i][1], k)]);
  }
  if (pts.length > 1) {
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = C.paper; ctx.lineWidth = 6;
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    if (t >= 43.0) { const a = LP[LP.length - 2], p = pts[pts.length - 1]; ctx.strokeStyle = C.acc; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
    const last = pts[pts.length - 1], blink = t > 42.5 && t < 43.0 ? (Math.floor(t * 8) % 2 ? 1 : .3) : 1;
    ctx.globalAlpha = blink; ctx.fillStyle = t >= 43.0 ? C.acc : C.paper; ctx.beginPath(); ctx.arc(last[0], last[1], 12, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  }
  if (t >= LT[5] + .12) { const p = LP[5]; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p[0], p[1] - 12); ctx.lineTo(p[0], p[1] - 80); ctx.stroke(); text('KAM ≈ $50.700', p[0], p[1] - 92, F.mono(24), C.gold, 'center', 1); }
  const rb = seg(t, 43.05, 43.6); if (rb > 0 && rb < 1) { const p = LP[LP.length - 1]; ctx.strokeStyle = `rgba(62,199,240,${1 - rb})`; ctx.lineWidth = 8 * (1 - rb) + 1; ctx.beginPath(); ctx.arc(p[0], p[1], 20 + rb * 260, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
  const pa = eo(seg(t, 43.4, 43.7));
  if (pa > 0) {
    const X = 60 + (1 - pa) * 960, Y = 930;
    card(X, Y, 900, 310, 'rgba(27,30,35,.97)');
    text('JUMAT 4 DES', X + 40, Y + 60, F.mono(22), C.gold, 'left', 3);
    push('Di bawah $50.000', X + 36, Y + 150, F.s9(70), C.acc, seg(t, 43.6, 43.9), 84);
    ctx.globalAlpha = eo(seg(t, 44.0, 44.3)); text('Pertama kali sejak Agustus 2024', X + 40, Y + 208, F.s7(34), C.white); ctx.globalAlpha = 1;
    const ck = seg(t, 44.6, 44.85);
    if (ck > 0) { const s = back(ck, 2.2); ctx.save(); ctx.translate(X + 40, Y + 236); ctx.scale(s, s); const l = '+ AKSI JUAL SAHAM AI', w = tw(l, F.s9(26), 1) + 40; ctx.fillStyle = C.ink3; ctx.fillRect(0, 0, w, 50); ctx.strokeStyle = C.acc; ctx.lineWidth = 2; ctx.strokeRect(0, 0, w, 50); text(l, 20, 35, F.s9(26), C.acc, 'left', 1); ctx.restore(); }
  }
}

// 10 flash crash: old and new value on one board, 35-minute clock
function sCrash(t) {
  bg(t, 760);
  eyebrow('JUMAT 4 DES · DILAPORKAN', t, 47.1);
  push('Flash crash', 60, 470, F.s9(70), C.white, seg(t, 47.1, 47.35), 86);
  ctx.globalAlpha = eo(seg(t, 47.1, 47.3)); text('DARI', 60, 556, F.mono(24), C.grey, 'left', 3); ctx.globalAlpha = 1;
  board(60, 590, null, '$48.100', 47.3, t);
  ctx.globalAlpha = eo(seg(t, 48.6, 48.8)); text('KE', 60, 826, F.mono(24), C.grey, 'left', 3); ctx.globalAlpha = 1;
  if (t < 49.0) board(60, 860, null, '$48.100', 48.7, t); else board(60, 860, '$48.100', '$42.000', 49.0, t);
  const ck = seg(t, 49.0, 51.2), mins = Math.floor(ck * 35);
  const cw = 900, cy = 1110;
  ctx.fillStyle = C.ink2; ctx.fillRect(60, cy, cw, 120); ctx.fillStyle = C.acc; ctx.fillRect(60, cy, 8, 120);
  ctx.strokeStyle = C.paper; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(130, cy + 60, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(130, cy + 60); const ang = -Math.PI / 2 + ck * Math.PI * 2 * 35 / 60; ctx.lineTo(130 + Math.cos(ang) * 26, cy + 60 + Math.sin(ang) * 26); ctx.stroke();
  text('DALAM', 190, cy + 50, F.mono(22), C.grey, 'left', 3);
  text(`${String(mins).padStart(2, '0')}:00`, 190, cy + 100, F.b8(56), C.white, 'left', 2);
  if (ck >= 1) text('35 MENIT', 920, cy + 82, F.b8(64), C.acc, 'right', 3);
}

// 11 liquidation cascade: package cards tip in a chain
function sLiq(t) {
  bg(t, 700);
  eyebrow('LIKUIDASI KRIPTO · 24 JAM', t, 53.6);
  push('Efek domino', 60, 470, F.s9(70), C.white, seg(t, 53.6, 53.85), 86);
  const N = 5, cw = 104, chh = 300, gap = 60, x0 = 100, base = 900;
  for (let i = N - 1; i >= 0; i--) {
    const a = 55.2 + i * .25, k = seg(t, a, a + .35), ang = eio(k) * (i === N - 1 ? .9 : .62);
    const x = x0 + i * (cw + gap);
    ctx.save(); ctx.translate(x + cw, base); ctx.rotate(ang); ctx.translate(-(x + cw), -base);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + 6, base - chh + 8, cw, chh);
    ctx.fillStyle = C.ink2; ctx.fillRect(x, base - chh, cw, chh); ctx.fillStyle = C.acc; ctx.fillRect(x, base - chh, cw, 6);
    ctx.save(); ctx.translate(x + cw / 2 + 12, base - chh / 2); ctx.rotate(-Math.PI / 2); text('POSISI LONG', 0, 0, F.b8(34), C.paper, 'center', 3); ctx.restore();
    ctx.save(); ctx.translate(x + cw / 2 - 26, base - chh / 2); ctx.rotate(-Math.PI / 2); text('LEVERAGE', 0, 0, F.mono(16), C.gold, 'center', 2); ctx.restore();
    ctx.restore();
  }
  ctx.fillStyle = C.line; ctx.fillRect(60, base, 900, 3);
  const pk = eo(seg(t, 57.0, 57.3));
  if (pk > 0) {
    ctx.save(); ctx.globalAlpha = pk; card(60, 960, 900, 280, 'rgba(27,30,35,.97)'); ctx.restore();
    text('DILIKUIDASI DALAM 24 JAM · SEKITAR', 100, 1020, F.mono(22), C.gold, 'left', 2);
    push('$3,8–3,9 MILIAR', 96, 1140, F.b8(118), C.acc, seg(t, 57.3, 57.6), 120, 'left', 2);
    ctx.globalAlpha = eo(seg(t, 58.0, 58.3)); text('posisi leverage terjual paksa, berantai', 100, 1200, F.s7(30), C.grey); ctx.globalAlpha = 1;
  }
}

// 12 Saturday range
function sSat(t) {
  bg(t, 760); ctx.save(); ctx.translate(0, 60);
  eyebrow('BTC/USD · SABTU 5 DES 2026', t, 60.6);
  push('Kisaran hari ini', 60, 470, F.s9(64), C.white, seg(t, 60.6, 60.85), 80);
  ctx.globalAlpha = eo(seg(t, 60.6, 60.8)); text('BAWAH · SEKITAR', 60, 556, F.mono(24), C.grey, 'left', 3); ctx.globalAlpha = 1;
  board(60, 590, null, '$41.400', 60.8, t);
  ctx.globalAlpha = eo(seg(t, 61.5, 61.7)); text('ATAS · SEKITAR', 60, 826, F.mono(24), C.grey, 'left', 3); ctx.globalAlpha = 1;
  board(60, 860, null, '$44.000', 61.7, t, 116, 176, 8, C.white);
  ctx.globalAlpha = eo(seg(t, 62.4, 62.7)); text('Harga berbeda antarsumber dan bursa.', 60, 1110, F.s7(30), C.grey2); ctx.globalAlpha = 1; ctx.restore();
}

// 13 other pressures: 2×2 cards
const PRESS = [
  ['STRATEGY · DILAPORKAN', '≈ $3 M', 'beli kembali saham', 'preferen, bukan BTC', 63.85],
  ['OBLIGASI AS', 'YIELD', 'imbal hasil Treasury', 'naik', 66.5, 'up'],
  ['DOLAR AS', 'MENGUAT', 'dolar lebih kuat', '', 68.5, 'up'],
  ['STANDARD CHARTERED', '$60.000', 'target akhir 2026', 'dipangkas', 70.0],
];
function sPress(t) {
  bg(t, 700);
  eyebrow('TEKANAN TAMBAHAN · PEKAN INI', t, 63.85);
  PRESS.forEach(([eb, big, l1, l2, a, up], i) => {
    const k = seg(t, a, a + .3); if (k <= 0) return;
    const x = 60 + (i % 2) * 465, y = 400 + Math.floor(i / 2) * 420, w = 435, h = 390;
    const sy = back(k, 1.8); ctx.save(); ctx.translate(0, y); ctx.scale(1, Math.max(.02, sy)); ctx.translate(0, -y);
    card(x, y, w, h);
    const ez = fit(eb, F.mono, 20, w - 60, 14); text(eb, x + 30, y + 60, F.mono(ez), C.gold, 'left', 2);
    let bx = x + 30; if (up) { tri(x + 58, y + 172, 26, true, C.acc); bx = x + 100; }
    // card 1 is on screen alone while the voice explains it: its number and lines arrive on the words (≈ 3 miliar / beli kembali / bukan Bitcoin)
    const kb = i === 0 ? seg(t, 65.15, 65.4) : 1, k1 = i === 0 ? seg(t, 65.5, 65.75) : 1, k2 = i === 0 ? seg(t, 66.0, 66.25) : 1;
    const bz = fit(big, F.b8, 104, x + w - 30 - bx, 50); push(big, bx, y + 205, F.b8(bz), C.acc, kb, 110, 'left', 1);
    push(l1, x + 30, y + 290, F.s7(30), C.white, k1, 38); if (l2) push(l2, x + 30, y + 334, F.s7(30), C.white, k2, 38);
    ctx.restore();
  });
}

// 14 loss bars on one scale
function sLoss(t) {
  bg(t, 760);
  eyebrow('BTC · GAMBARAN BESAR', t, 73.1);
  push('Jarak dari puncak', 60, 460, F.s9(60), C.white, seg(t, 73.1, 73.35), 76);
  const Z = 560, PX = 9.0;   // 9 px per percentage point: 67% → 603 px
  ctx.fillStyle = C.paper; ctx.fillRect(60, Z - 1.5, 900 * eio(seg(t, 73.1, 73.4)), 3); text('0%', 60, Z - 14, F.mono(22), C.grey);
  const B = [[110, 50, '> −50%', 'SEJAK AWAL 2026', '', 73.6], [560, 67, '≈ −67%', 'DARI REKOR', 'OKT 2025 · > $126.000', 75.8]];
  B.forEach(([x, v, lab, l1, l2, a]) => {
    const g = eio(seg(t, a, a + 1.0)); if (g <= 0) return;
    ctx.fillStyle = C.acc; ctx.fillRect(x, Z + 2, 340, v * PX * g);
    ctx.globalAlpha = eo(seg(t, a, a + .3)); text(l1, x, Z + 50, F.mono(22), C.ink, 'left', 2); if (l2) text(l2, x, Z + 80, F.mono(18), C.ink, 'left', 1); ctx.globalAlpha = 1;
    ctx.globalAlpha = eo(seg(t, a + .9, a + 1.1)); text(lab, x, Z + v * PX + 90, F.b8(84), C.acc, 'left', 1); ctx.globalAlpha = 1;
  });
  ctx.strokeStyle = C.gold; ctx.setLineDash([12, 10]); ctx.lineWidth = 3; const rl = eio(seg(t, 76.8, 77.2));
  ctx.beginPath(); ctx.moveTo(60, Z + 50 * PX); ctx.lineTo(60 + 900 * rl, Z + 50 * PX); ctx.stroke(); ctx.setLineDash([]);
}

// 16 teaser: what to watch next week
const WATCH = [['FOMC The Fed', 'RAPAT · 8–9 DES', 'cal'], ['Arus ETF Bitcoin spot', 'HARIAN', ''], ['Kabar lanjutan isu kuantum', 'NSA · CISA · RISET', '']];
function sWatch(t) {
  bg(t, 900);
  const tab = 'PANTAU PEKAN DEPAN', ta = eo(seg(t, 82.1, 82.35)), w = 40 + tw(tab, F.s9(30), 2);
  ctx.fillStyle = C.acc; ctx.fillRect(60, 330, w * ta, 52); if (ta > .9) text(tab, 80, 369, F.s9(30), C.ink, 'left', 2);
  push('Yang perlu dipantau', 60, 500, F.s9(64), C.white, seg(t, 82.3, 82.6), 80);
  WATCH.forEach(([h, sub, ic], i) => {
    const a = 82.6 + i * .9, y = 600 + i * 190, k = seg(t, a, a + .3); if (k <= 0) return;
    const sy = back(k, 2.0); ctx.save(); ctx.translate(0, y); ctx.scale(1, Math.max(.02, sy)); ctx.translate(0, -y);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(70, y + 10, 900, 160);
    ctx.fillStyle = C.ink2; ctx.fillRect(60, y, 900, 160); ctx.fillStyle = C.acc; ctx.fillRect(60, y, 120, 160);
    if (ic === 'cal') { ctx.fillStyle = C.ink; ctx.fillRect(88, y + 44, 64, 72); ctx.fillStyle = C.acc; ctx.fillRect(94, y + 64, 52, 46); text('8', 120, y + 104, F.b8(40), C.ink, 'center'); }
    else text(String(i + 1), 120, y + 112, F.b8(90), C.ink, 'center');
    const z = fit(h, F.s9, 44, 720, 30); text(h, 210, y + 78, F.s9(z), C.white);
    text(sub, 212, y + 126, F.mono(24), C.gold, 'left', 2);
    ctx.restore();
  });
}

// 17 end card
function sEnd(t) {
  bg(t, 760);
  const k = seg(t, 87.5, 87.9);
  plate(540, 600, back(k, 1.8) * 1.0, seg(t, 88.0, 88.4) || -1, seg(t, 87.6, 88.0));
  const a = tw('DRACK ', F.b8(60), 6), b = tw('News', F.b8(60), 3); let x = 540 - (a + b) / 2;
  ctx.globalAlpha = eo(seg(t, 87.9, 88.2)); x += text('DRACK ', x, 790, F.b8(60), C.white, 'left', 6); text('News', x, 790, F.b8(60), C.acc, 'left', 3); ctx.globalAlpha = 1;
  push('Ancamannya belum nyata.', 540, 980, F.s9(60), C.white, seg(t, 88.1, 88.4), 76, 'center');
  push('Kepanikannya nyata.', 540, 1060, F.s9(60), C.acc, seg(t, 89.6, 89.9), 76, 'center');
  ctx.globalAlpha = eo(seg(t, 90.4, 90.7)); ctx.fillStyle = C.gold; ctx.fillRect(340, 1120, 400, 3);
  text('ANGKA PERKIRAAN · BUKAN SARAN KEUANGAN', 540, 1180, F.mono(24), C.gold, 'center', 2); ctx.globalAlpha = 1;
}

// ================= timeline =================
// strap: [tab, headline]; src: source line (≤ 36 chars); tag: corner tag
const SH = [
  { id: '01', a: 0.0, b: 5.5, fn: sCold, src: 'DATA PASAR · HARGA BERVARIASI' },
  { id: '02', a: 5.5, b: 7.0, fn: sSting },
  { id: '03', a: 7.0, b: 11.0, fn: t => rundown(t, false) },
  { id: '04', a: 11.0, b: 19.0, fn: sMap, strap: ['KEAMANAN SIBER', 'AS minta kripto tahan kuantum'], src: 'NSA · CISA · ONCD · PETA NAT. EARTH' },
  { id: '05', a: 19.0, b: 25.5, fn: sAnthropic, strap: ['KEAMANAN SIBER', 'Anthropic: tak berdampak praktis'], src: 'SUMBER: ANTHROPIC (RINGKASAN)' },
  { id: '06', a: 25.5, b: 32.5, fn: sNSA, strap: ['KEAMANAN SIBER', 'NSA: tak ada ancaman langsung'], src: 'SUMBER: NSA (RINGKASAN)' },
  { id: '07', a: 32.5, b: 36.5, fn: sThu, strap: ['PASAR', 'Bitcoin ke sekitar $50.700'], src: 'DATA PASAR · HARGA BERVARIASI' },
  { id: '08', a: 36.5, b: 41.5, fn: sETF, strap: ['PASAR', 'ETF spot AS: −$715,6 juta'], src: 'DATA ARUS ETF SPOT AS' },
  { id: '09', a: 41.5, b: 47.0, fn: sBreak, strap: ['PASAR', 'Jebol di bawah $50.000'], src: 'DATA PASAR · GARIS SKEMATIS', tag: 'SKEMATIS' },
  { id: '10', a: 47.0, b: 53.5, fn: sCrash, strap: ['PASAR', 'Flash crash 35 menit'], src: 'DILAPORKAN · DATA PASAR' },
  { id: '11', a: 53.5, b: 60.5, fn: sLiq, strap: ['PASAR', 'Likuidasi berantai'], src: 'DATA LIKUIDASI · PERKIRAAN' },
  { id: '12', a: 60.5, b: 64.0, fn: sSat, strap: ['PASAR', 'Sabtu: $41.400–44.000'], src: 'DATA PASAR · HARGA BERVARIASI' },
  { id: '13', a: 64.0, b: 73.0, fn: sPress, strap: ['GAMBARAN BESAR', 'Tekanan lain menumpuk'], src: 'LAPORAN MEDIA · STANDARD CHARTERED' },
  { id: '14', a: 73.0, b: 80.0, fn: sLoss, strap: ['GAMBARAN BESAR', 'Sekitar 67% di bawah rekor'], src: 'DATA PASAR · ANGKA PERKIRAAN' },
  { id: '15', a: 80.0, b: 82.0, fn: t => rundown(t, true) },
  { id: '16', a: 82.0, b: 87.5, fn: sWatch },
  { id: '17', a: 87.5, b: 92.0, fn: sEnd },
];
// —— production timeline: shot lengths from the measured voice (vo/dur.json, edge-tts id-ID-ArdiNeural +10%) ——
// Each shot keeps its storyboard animation (old local time) and is warped to the voice with anchors [newLocal, oldLocal]
// taken from the word timestamps (vo/words.json): the graphic beat lands on the word that names it. Past the last anchor the
// shot runs 1:1 and then holds its last state (the background keeps drifting in real time).
const NEW = {
  '01': [7.0, [[0, 0], [2.5, 2.6]]],
  '02': [1.5, [[0, 0]]],
  '03': [4.0, [[0, 0]]],
  '04': [9.5, [[0, 0], [2.4, 2.0], [3.5, 2.5], [4.5, 3.0], [6.0, 5.6]]],
  '05': [7.0, [[0, 0], [3.0, 2.7], [4.4, 4.0]]],
  '06': [8.0, [[0, 0], [1.2, 1.5], [2.9, 2.5], [4.9, 4.5]]],
  '07': [4.0, [[0, 0], [2.4, 1.5]]],
  '08': [6.0, [[0, 0], [1.4, .6], [2.9, 1.6], [4.3, 2.3]]],
  '09': [5.5, [[0, 0], [1.25, 1.5], [1.9, 2.1], [3.6, 3.1]]],
  '10': [6.5, [[0, 0], [1.4, .3], [2.9, 1.7], [3.4, 2.0], [5.3, 4.2]]],
  '11': [8.5, [[0, 0], [2.2, 1.7], [4.3, 3.2], [5.1, 3.6]]],
  '12': [4.5, [[0, 0], [1.6, .3], [2.3, 1.2]]],
  '13': [14.5, [[0, 0], [7.6, 2.5], [9.4, 4.5], [10.6, 6.0]]],
  '14': [10.0, [[0, 0], [1.3, .6], [4.5, 2.8], [6.0, 4.0]]],
  '15': [2.0, [[0, 0]]],
  '16': [7.0, [[0, 0], [1.4, .6], [3.9, 1.5], [5.0, 2.4]]],
  '17': [7.5, [[0, 0], [1.5, 2.1], [3.8, 2.9]]],
};
{ let A = 0; for (const S of SH) { const [d, an] = NEW[S.id]; S.A = A; S.B = A + d; S.an = an; A += d; } }
const DUR_N = SH[SH.length - 1].B;
function toOld(S, tn) {   // film time → the shot's storyboard time
  const l = tn - S.A, an = S.an; let o;
  if (l <= an[0][0]) o = an[0][1] + (l - an[0][0]);
  else { o = null; for (let k = 1; k < an.length; k++) if (l <= an[k][0]) { const [x0, y0] = an[k - 1], [x1, y1] = an[k]; o = y0 + (y1 - y0) * (l - x0) / (x1 - x0); break; }
    if (o === null) { const [x0, y0] = an[an.length - 1]; o = y0 + (l - x0); } }
  return S.a + Math.min(o, S.b - S.a - .001);
}
function toNew(S, to) {   // storyboard time inside shot S → film time (for sound events)
  const o = to - S.a, an = S.an;
  if (o <= an[0][1]) return S.A + an[0][0] + (o - an[0][1]);
  for (let k = 1; k < an.length; k++) if (o <= an[k][1]) { const [x0, y0] = an[k - 1], [x1, y1] = an[k]; return S.A + x0 + (x1 - x0) * (o - y0) / (y1 - y0); }
  const [x0, y0] = an[an.length - 1]; return S.A + x0 + (o - y0);
}
const byId = id => SH.find(S => S.id === id);
const WIPES = ['03', '04', '07', '13', '15', '16'].map(id => byId(id).A);   // vertical band wipes between programme parts; hard cuts inside a story
const SLANT = byId('17').A;
BUG_ON = byId('03').A; BUG_OFF = SLANT;
function drawShot(i, tn) {
  const S = SH[i], t = toOld(S, tn); S.fn(t);
  const prev = SH[i - 1], flash = prev && prev.strap && S.strap && prev.strap[0] !== S.strap[0] ? 1 - seg(tn, S.A, S.A + .25) : 0;
  strap(S.strap, flash); source(S.src); cornerTag(S.tag);
}
function shotAt(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1].A) i++; return i; }
function band(x) { ctx.fillStyle = C.gold; ctx.fillRect(x - 56, 0, 14, H); ctx.fillStyle = C.ink; ctx.fillRect(x - 42, 0, 5, H); ctx.fillStyle = C.acc; ctx.fillRect(x - 37, 0, 84, H); }
window.render = (t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; TR = t;
  const i = shotAt(t), w = WIPES.find(c => t >= c - .15 && t < c + .15);
  if (w !== undefined && i > 0) {
    const bx = lerp(-80, W + 80, eio(seg(t, w - .15, w + .15))), iNew = shotAt(w), iOld = iNew - 1;
    ctx.save(); ctx.beginPath(); ctx.rect(bx, 0, W - bx, H); ctx.clip(); drawShot(iOld, Math.min(t, SH[iNew].A - .001)); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, bx, H); ctx.clip(); drawShot(iNew, t); ctx.restore();
    band(bx);
  } else if (t >= SLANT && t < SLANT + .3) {
    const k = eio(seg(t, SLANT, SLANT + .3)), x = lerp(-700, W + 300, k);
    const P = () => { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 500, H); ctx.lineTo(-600, H); ctx.lineTo(-600, 0); ctx.closePath(); };
    drawShot(i - 1, SLANT - .001); ctx.save(); P(); ctx.clip(); drawShot(i, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 70, 0); ctx.lineTo(x - 430, H); ctx.lineTo(x - 500, H); ctx.fill();
  } else drawShot(i, t);
  bug(t);
  // last 0.6 s: fade to ink
  const f = seg(t, DUR_N - .6, DUR_N); if (f > 0) { ctx.fillStyle = `rgba(18,20,23,${f})`; ctx.fillRect(0, 0, W, H); }
};
window.DUR = DUR_N;
window.SHOTS = SH.map(s => ({ id: s.id, A: s.A, B: s.B }));

// —— sound / cue events for mix.py (storyboard times mapped onto the film) ——
const VO = ['01', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '16', '17'];
const EVO = [   // [shot, storyboard time, type]
  ['01', 0.0, 'flap'], ['01', 1.6, 'flap'], ['01', 2.6, 'pop'],
  ['03', 8.0, 'row'], ['03', 8.5, 'row'], ['03', 9.0, 'row'],
  ['04', 12.0, 'ping'], ['04', 13.0, 'paper'], ['04', 13.5, 'paper'], ['04', 14.0, 'paper'], ['04', 15.4, 'check'], ['04', 15.75, 'check'], ['04', 16.1, 'check'], ['04', 16.6, 'slide'],
  ['05', 20.6, 'type'], ['05', 22.0, 'slide'], ['05', 23.0, 'mark'],
  ['06', 27.0, 'check'], ['06', 28.0, 'slide'], ['06', 30.0, 'stamp'],
  ['07', 32.4, 'flap'], ['07', 34.0, 'pop'],
  ['08', 37.1, 'down'], ['08', 38.8, 'pop'],
  ['09', 43.0, 'break'], ['09', 43.4, 'slide'], ['09', 44.6, 'pop'],
  ['10', 47.3, 'flap'], ['10', 49.0, 'flap'], ['10', 49.0, 'clock'],
  ['11', 55.2, 'clack'], ['11', 55.45, 'clack'], ['11', 55.7, 'clack'], ['11', 55.95, 'clack'], ['11', 56.2, 'clack'], ['11', 57.0, 'slide'],
  ['12', 60.8, 'flap'], ['12', 61.7, 'flap'],
  ['13', 63.85, 'card'], ['13', 65.15, 'pop'], ['13', 65.5, 'slide'], ['13', 66.0, 'slide'], ['13', 66.5, 'card'], ['13', 68.5, 'card'], ['13', 70.0, 'card'],
  ['14', 73.6, 'down'], ['14', 75.8, 'down'],
  ['15', 80.5, 'check'], ['15', 81.0, 'check'], ['15', 81.5, 'check'],
  ['16', 82.6, 'row'], ['16', 83.5, 'row'], ['16', 84.4, 'row'],
];
window.EV = [
  ...VO.map(id => ({ t: +(byId(id).A + .1).toFixed(3), type: 'vo', id: 'v' + id })),
  ...EVO.map(([id, to, type]) => ({ t: +toNew(byId(id), to).toFixed(3), type })),
  ...WIPES.map(t => ({ t: +(t - .15).toFixed(3), type: 'wipe' })),
  ...SH.filter((S, i) => i > 1 && !WIPES.includes(S.A) && S.id !== '17').map(S => ({ t: S.A, type: 'cut' })),
  { t: SLANT, type: 'slant' },
  ...SH.map(S => ({ t: S.A, type: 'shot', id: S.id, b: S.B })),
].sort((x, y) => x.t - y.t);

// subtitles (sidecar .srt; nothing burned in): one cue per VO line, split at sentence ends by tools/subs.py
window.CUES = VO.map(id => ({ id: 'v' + id, t0: +(byId(id).A + .1).toFixed(3) }));

(async () => {
  USA = await fetch('assets/usa.json').then(r => r.json());
  await document.fonts.load(F.s9(40)); await document.fonts.load(F.s7(40)); await document.fonts.load(F.b8(40)); await document.fonts.load(F.b6(40)); await document.fonts.load(F.mono(20));
  await document.fonts.ready;
  window.render(0); window.READY = true;
})();
