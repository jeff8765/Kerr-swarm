// Parts of the pattern room: the painted plates and their cloth (one rect of the sign atlas for the whole set, drawn
// with the 2D canvas from the seed), the open copy, the choosing slate (redrawn when a choice is chalked), and the
// pieces drawn in the lot's (p, q): a quad on the atlas, a frame, a picture lamp, the matching box's balance.
import { KW } from './lots_special_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

const SERIF = "'Cormorant Garamond', Georgia, serif", CAPS = "'Barlow Condensed', 'Arial Narrow', sans-serif", HAND = "'Caveat', 'Segoe Script', cursive";
// the sheet: twelve plates in a 4 x 3 grid, twelve cloth strips under them, the open copy to the right
export const CELL = [176, 224], STRIP = [56, 240], BOOK = [256, 176], SHEET = [960, 912];
export function plateCell(k) { return [(k % 4) * CELL[0], Math.floor(k / 4) * CELL[1], CELL[0], CELL[1]]; }
export function stripCell(k) { return [k * STRIP[0], 3 * CELL[1], STRIP[0], STRIP[1]]; }
export function bookCell() { return [4 * CELL[0] + 2, 0, BOOK[0] - 4, BOOK[1]]; }

// a small seeded noise for speckle and wear
function rnd(seed) { let s = (seed >>> 0) || 1; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }

// The bird, drawn facing left in a 100-unit box centred on (cx, cy), scaled by s/100.
export function drawBird(ctx, cx, cy, s, pl) {
  const c = pl[3], shape = pl[2], name = pl[1];
  const ink = 'rgba(52,38,28,0.55)';
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s / 100, s / 100); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const ell = (x, y, rx, ry, rot, fill, stroke) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); if (stroke !== false) { ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.stroke(); } };
  const poly = (pts, fill) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 1.1; ctx.stroke(); };
  const line = (pts, col, w) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  const wader = shape === 'wader', gull = shape === 'gull';
  // what it stands on: a branch, or a line of shore
  if (wader || gull) { for (let k = 0; k < 3; k++) line([[-62 + k * 9, 50 + k * 3], [58 - k * 12, 50 + k * 3]], 'rgba(90,110,130,' + (0.35 - k * 0.08) + ')', 1.6); }
  else { line([[-58, 40], [-10, 36], [60, 30]], '#6a5038', 5); line([[20, 33], [44, 18]], '#6a5038', 3); }
  // legs
  const legY = wader ? 50 : gull ? 49 : 36, legC = name === 'HOBBY' ? '#c8a03a' : gull ? '#2b3138' : '#5a4a3a';
  line([[-4, 20], [-7, legY]], legC, wader ? 1.8 : 2.4); line([[6, 20], [7, legY]], legC, wader ? 1.8 : 2.4);
  if (wader) { line([[-7, legY], [-14, legY]], legC, 1.6); line([[7, legY], [0, legY]], legC, 1.6); }
  // the tail
  if (shape === 'fork') { poly([[18, 2], [62, 34], [44, 14], [64, 22], [24, 10]], c.wing); }
  else if (gull) poly([[20, 0], [52, 6], [50, 12], [18, 9]], c.belly);
  else poly([[18, 4], [54, 24], [48, 31], [14, 14]], shadeHex(c.wing, 0.9));
  // the body, back to belly; shot plates go from one colour into another
  const by = wader ? -2 : gull ? 0 : 4, rot = wader ? -0.15 : gull ? -0.08 : -0.45;
  const gr = ctx.createLinearGradient(-20, by - 22, 20, by + 22);
  gr.addColorStop(0, c.back); if (c.back2) gr.addColorStop(0.45, c.back2); gr.addColorStop(0.55, mixHex(c.back2 || c.back, c.belly, 0.4)); gr.addColorStop(1, c.belly);
  ell(0, by, gull ? 34 : 30, gull ? 17 : 20, rot, gr);
  ell(-8, by + 9, gull ? 24 : 19, gull ? 10 : 12, rot, c.belly, false);
  if (name === 'REDWING' || name === 'CURLEW' || name === 'BUNTING' || name === 'TWITE' || name === 'HOBBY') { const R = rnd(pl[0]); ctx.fillStyle = 'rgba(80,58,40,0.55)'; for (let k = 0; k < 16; k++) { ctx.beginPath(); ctx.ellipse(-20 + R() * 26, by + 2 + R() * 16, 1.6, 2.6, 0.3, 0, 7); ctx.fill(); } }
  if (name === 'STARLING') { const R = rnd(pl[0]); ctx.fillStyle = 'rgba(230,224,200,0.9)'; for (let k = 0; k < 40; k++) { ctx.beginPath(); ctx.arc(-26 + R() * 50, by - 14 + R() * 30, 1.1, 0, 7); ctx.fill(); } }
  // the wing, and its tip
  ell(gull ? 14 : 8, by - 1, gull ? 34 : 24, gull ? 10 : 12, gull ? -0.02 : 0.2, c.wing);
  if (gull) poly([[34, -6], [66, 2], [60, 8], [36, 6]], c.tip); else ell(26, by + 6, 10, 6, 0.35, c.tip);
  if (name === 'JAY') { for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? '#fbfdff' : '#1e2328'; ctx.fillRect(-4 + k * 4, by - 8, 2.2, 9); } }
  if (name === 'GOLDFINCH' || name === 'HOOPOE' || name === 'GOLDENEYE') { ctx.fillStyle = name === 'GOLDFINCH' ? c.tip : '#fbfdff'; for (let k = 0; k < (name === 'GOLDFINCH' ? 1 : 3); k++) { ctx.beginPath(); ctx.ellipse(6 + k * 7, by - 2 + k, 12 - k * 2, 2.6, 0.2, 0, 7); ctx.fill(); } }
  // the head, the crest or ruff, the bill, the eye
  const hx = wader ? -30 : gull ? -32 : -26, hy = wader ? -26 : gull ? -14 : -16;
  if (wader && name !== 'CURLEW') ell(hx + 8, hy + 12, 11, 15, -0.5, name === 'RUFF' ? c.head : c.back);
  if (shape === 'crest') poly([[hx - 2, hy - 10], [hx + 16, hy - 26], [hx + 10, hy - 8]], name === 'HOOPOE' ? c.back : c.head);
  if (name === 'HOOPOE') poly([[hx + 13, hy - 22], [hx + 18, hy - 28], [hx + 16, hy - 20]], c.wing);
  ell(hx, hy, gull ? 12 : 13, gull ? 11 : 12, 0, c.head);
  if (name === 'GOLDFINCH') ell(hx - 5, hy + 1, 7, 7, 0, '#c8352e', false);
  if (name === 'BULLFINCH') ell(hx + 1, hy - 5, 11, 6, 0, '#1e2328', false);
  const bl = wader ? (name === 'CURLEW' ? 46 : 26) : gull ? 15 : name === 'KINGFISHER' ? 22 : 12;
  if (name === 'CURLEW') { ctx.beginPath(); ctx.moveTo(hx - 9, hy - 2); ctx.quadraticCurveTo(hx - 30, hy, hx - bl, hy + 18); ctx.strokeStyle = c.beak; ctx.lineWidth = 3; ctx.stroke(); }
  else poly([[hx - 10, hy - 3], [hx - 10 - bl, hy + 1], [hx - 10, hy + 4]], c.beak);
  if (name === 'SHRIKE' || name === 'OSPREY') line([[hx - 10, hy - 1], [hx + 12, hy - 1]], '#1e2328', 4);
  ctx.fillStyle = name === 'GOLDENEYE' ? '#e3c02e' : '#14100c'; ctx.beginPath(); ctx.arc(hx - 3, hy - 2, name === 'GOLDENEYE' ? 3 : 2.2, 0, 7); ctx.fill();
  ctx.fillStyle = name === 'GOLDENEYE' ? '#14100c' : 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(hx - 3.6, hy - 2.6, 0.9, 0, 7); ctx.fill();
  ctx.restore();
}

// One plate: the founders' engraving, hand coloured, on cream paper with its number and name.
export function drawPlate(ctx, x, y, w, h, pl, away) {
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, w * 0.8);
  g.addColorStop(0, '#f4ecd9'); g.addColorStop(1, '#dccfb2'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#6a5a44'; ctx.lineWidth = 1.6; ctx.strokeRect(x + 8, y + 8, w - 16, h - 16); ctx.lineWidth = 0.7; ctx.strokeRect(x + 12, y + 12, w - 24, h - 24);
  ctx.fillStyle = '#4a3c2e'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'italic 600 15px ' + SERIF; ctx.fillText('Plate ' + pl[0], x + w / 2, y + 26);
  if (away) {
    ctx.fillStyle = '#e9e4d8'; ctx.fillRect(x + 34, y + 70, w - 68, 70); ctx.strokeStyle = '#8a7a64'; ctx.strokeRect(x + 34, y + 70, w - 68, 70);
    ctx.fillStyle = '#3f6fc0'; ctx.font = '600 20px ' + HAND; ctx.fillText('away being', x + w / 2, y + 95); ctx.fillText('copied', x + w / 2, y + 118);
  } else drawBird(ctx, x + w / 2 + 4, y + h / 2 + 4, w * 0.62, pl);
  ctx.fillStyle = '#3a2e24'; ctx.font = '600 17px ' + CAPS; ctx.fillText(pl[1].split('').join(String.fromCharCode(8202)), x + w / 2, y + h - 28);
  // foxing: a few pale brown spots, more on the old copies
  const R = rnd(pl[0] * 31 + 7); ctx.fillStyle = 'rgba(150,110,60,0.12)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(x + 14 + R() * (w - 28), y + 14 + R() * (h - 28), 2 + R() * 4, 0, 7); ctx.fill(); }
}

// The two colours of a plate's cloth: the one it is known by first.
const CLOTH_COLS = { 7: ['#e3b52e', '#1e2328'], 63: ['#c65a32', '#6e5a40'], 88: ['#b49283', '#3f6fc0'], 150: ['#c47a8a', '#2b3138'], 166: ['#e0c040', '#8a6a3e'], 301: ['#fbfdff', '#1e2328'], 342: ['#c8702e', '#5e5a54'], 376: ['#c8702e', '#3a2c20'], 317: ['#d29a6a', '#1e2328'], 179: ['#a8b0b8', '#1e2328'], 359: ['#fbfdff', '#5a4a3a'], 233: ['#c09a84', '#e3c02e'], 246: ['#7a6a52', '#b8452e'] };
export function clothCols(pl) { const c = pl[3]; return CLOTH_COLS[pl[0]] || (pl[5] === 'shot' ? [c.back, c.back2 || c.wing] : [c.back, c.tip]); }

// A full length of the matching cloth, woven: the weave decides the drawing.
export function drawCloth(ctx, x, y, w, h, pl) {
  const [a, b] = clothCols(pl), wv = pl[5], R = rnd(pl[0] * 13 + 3);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = a; ctx.fillRect(x, y, w, h);
  if (wv === 'shot') { for (let i = 0; i < w; i += 2) { ctx.fillStyle = (i / 2) % 2 ? b : a; ctx.globalAlpha = 0.55; ctx.fillRect(x + i, y, 1, h); } ctx.globalAlpha = 1; const gr = ctx.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, 'rgba(255,255,255,0.14)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.18)'); ctx.fillStyle = gr; ctx.fillRect(x, y, w, h); }
  else if (wv === 'bar') { for (let v = 14; v < h; v += 30) { ctx.fillStyle = b; ctx.fillRect(x, y + v, w, 8); if (pl[0] === 88) { ctx.fillStyle = '#fbfdff'; ctx.fillRect(x, y + v + 8, w, 2); ctx.fillStyle = '#1e2328'; ctx.fillRect(x, y + v + 10, w, 3); } } }
  else if (wv === 'chevron') { ctx.strokeStyle = b; ctx.lineWidth = 5; for (let v = -10; v < h + 20; v += 22) { ctx.beginPath(); ctx.moveTo(x - 2, y + v); ctx.lineTo(x + w / 2, y + v + 14); ctx.lineTo(x + w + 2, y + v); ctx.stroke(); } }
  else if (wv === 'graded') { const gr = ctx.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, a); gr.addColorStop(1, b); ctx.fillStyle = gr; ctx.fillRect(x, y, w, h); }
  else if (wv === 'speck') { ctx.fillStyle = b; for (let k = 0; k < 220; k++) ctx.fillRect(x + R() * w, y + R() * h, 1.6, 2.4); }
  else if (wv === 'tip') { ctx.fillStyle = b; ctx.fillRect(x, y + h * 0.84, w, h * 0.16); ctx.fillRect(x, y, w, 6); }
  else if (wv === 'twill') { ctx.strokeStyle = shadeHex(a, 0.8); ctx.lineWidth = 1.4; for (let v = -w; v < h; v += 5) { ctx.beginPath(); ctx.moveTo(x, y + v); ctx.lineTo(x + w, y + v + w); ctx.stroke(); } ctx.fillStyle = b; ctx.fillRect(x + w - 5, y, 5, h); }
  // the weave itself, and the light down one edge where the length folds
  ctx.fillStyle = 'rgba(0,0,0,0.05)'; for (let v = 0; v < h; v += 3) ctx.fillRect(x, y + v, w, 1);
  const fold = ctx.createLinearGradient(x, 0, x + w, 0); fold.addColorStop(0, 'rgba(0,0,0,0.16)'); fold.addColorStop(0.3, 'rgba(255,255,255,0.08)'); fold.addColorStop(0.7, 'rgba(0,0,0,0)'); fold.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = fold; ctx.fillRect(x, y, w, h);
  // a hem at the top and a fringe at the foot
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x, y + 4, w, 2);
  ctx.fillStyle = shadeHex(b, 0.9); for (let i = 1; i < w; i += 3) ctx.fillRect(x + i, y + h - 7, 1.2, 7);
  ctx.restore();
}

// The open copy on the slope: a page of the founders' notes on the left, a plate on the right.
export function drawBook(ctx, x, y, w, h, pl, made) {
  ctx.fillStyle = '#5a4030'; ctx.fillRect(x, y, w, h);
  const pg = (px, pw) => { const g = ctx.createLinearGradient(px, 0, px + pw, 0); g.addColorStop(0, '#efe5cf'); g.addColorStop(1, '#e2d5b8'); ctx.fillStyle = g; ctx.fillRect(px, y + 6, pw, h - 12); };
  pg(x + 6, w / 2 - 8); pg(x + w / 2 + 2, w / 2 - 8);
  const gut = ctx.createLinearGradient(x + w / 2 - 14, 0, x + w / 2 + 14, 0); gut.addColorStop(0, 'rgba(0,0,0,0)'); gut.addColorStop(0.5, 'rgba(60,40,20,0.35)'); gut.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gut; ctx.fillRect(x + w / 2 - 14, y + 6, 28, h - 12);
  ctx.fillStyle = '#3a2e24'; ctx.textAlign = 'center'; ctx.font = 'italic 600 13px ' + SERIF; ctx.fillText('Plate ' + pl[0] + '. ' + pl[1].charAt(0) + pl[1].slice(1).toLowerCase(), x + w / 4 + 2, y + 24);
  ctx.fillStyle = 'rgba(60,46,34,0.45)'; const R = rnd(pl[0] + made);
  for (let k = 0; k < 11; k++) { const lw = (w / 2 - 34) * (k === 10 ? 0.5 : 0.8 + R() * 0.2); ctx.fillRect(x + 20, y + 40 + k * 11, lw, 2.2); }
  drawPlate(ctx, x + w / 2 + 14, y + 12, w / 2 - 28, h - 24, pl, false);
}

// The whole sheet: plates (an index into PLATES, or -1 for plate 41 away) and the open copy.
export function paintSheet(ctx, plates, PLATES, open, made, away) {
  ctx.clearRect(0, 0, SHEET[0], SHEET[1]);
  plates.forEach((pi, k) => { const c = plateCell(k), s = stripCell(k); drawPlate(ctx, c[0], c[1], c[2], c[3], PLATES[pi], away && pi === 0); drawCloth(ctx, s[0], s[1], s[2], s[3], PLATES[pi]); });
  const b = bookCell(); drawBook(ctx, b[0], b[1], b[2], b[3], PLATES[open], made);
}

// The choosing slate: a title, five rows of tallies (the month's in white, this visit's in blue), the last choice.
// rows: [[name, month, visit]], last: name or ''
export function paintSlate(ctx, w, h, title, rows, last, hint) {
  ctx.fillStyle = '#2a3036'; ctx.fillRect(0, 0, w, h);
  const R = rnd(rows.length * 97 + title.length);
  for (let k = 0; k < 14; k++) { ctx.fillStyle = 'rgba(238,240,238,' + (0.02 + R() * 0.03) + ')'; ctx.beginPath(); ctx.ellipse(R() * w, R() * h, 30 + R() * 60, 10 + R() * 20, R() * 3, 0, 7); ctx.fill(); }
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = '#eef0ee'; ctx.font = '600 26px ' + CAPS; ctx.fillText(title, 22, 30);
  const chalk = (x, y, n, col) => { ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; for (let k = 0; k < n; k++) { const gx = x + Math.floor(k / 5) * 46, i = k % 5; ctx.beginPath(); if (i < 4) { ctx.moveTo(gx + i * 9, y - 13); ctx.lineTo(gx + i * 9 + 1, y + 13); } else { ctx.moveTo(gx - 5, y + 10); ctx.lineTo(gx + 33, y - 10); } ctx.stroke(); } return x + Math.ceil(n / 5) * 46; };
  const top = 72, step = Math.min(46, (h - top - 50) / rows.length);
  rows.forEach((rw, i) => {
    const y = top + i * step;
    ctx.fillStyle = '#eef0ee'; ctx.font = '600 30px ' + HAND; ctx.fillText(rw[0], 24, y);
    let x = chalk(200, y, Math.min(rw[1], 25), 'rgba(238,240,238,0.9)');
    if (rw[2]) x = chalk(x + (rw[1] % 5 ? 0 : 0), y, Math.min(rw[2], 10), '#8fb0f0');
    ctx.fillStyle = 'rgba(238,240,238,0.8)'; ctx.font = '600 26px ' + HAND; ctx.fillText(String(rw[1] + rw[2]), Math.max(x + 12, w - 60), y);
  });
  ctx.font = '600 24px ' + HAND; ctx.fillStyle = last ? '#8fb0f0' : 'rgba(238,240,238,0.55)';
  ctx.fillText(last ? 'a guest: ' + last + ', held to it for a year' : hint, 24, h - 26);
}

// ---------------------------------------------------------------------------------------------------------------
// In the lot's (p, q)
// ---------------------------------------------------------------------------------------------------------------
// For somebody facing local (dp, dq): their right hand as a local [p, q] (lots are mirrored block to block).
export function rightOf(L, dp, dq) {
  const f = L.dirOf(dp, dq), rt = [-f[1], f[0]], a = L.dirOf(1, 0), b = L.dirOf(0, 1);
  return [rt[0] * a[0] + rt[1] * a[1], rt[0] * b[0] + rt[1] * b[1]];
}
// A quad of the atlas rect r (sub: [x, y, w, h] pixels of a sheet of size sheet[]), centred on c = [p, y, q], facing
// the local direction n = [dp, dq], w by h metres. Call inside a draw block (s.structure / s.deco).
export function atlasQuad(L, r, sub, sheet, c, n, w, h, o = {}) {
  if (!r) return;
  const du = r.u1 - r.u0, dv = r.v1 - r.v0;
  const u0 = r.u0 + du * sub[0] / sheet[0], u1 = r.u0 + du * (sub[0] + sub[2]) / sheet[0], v0 = r.v0 + dv * sub[1] / sheet[1], v1 = r.v0 + dv * (sub[1] + sub[3]) / sheet[1];
  const rt = rightOf(L, -n[0], -n[1]), off = o.off || 0.004;
  const cp = c[0] + n[0] * off, cq = c[2] + n[1] * off;
  const tl = o.tilt || 0, up = Math.cos(tl), out = Math.sin(tl);      // tilt: the top leans back from the viewer by tl
  const P = (u, v) => [cp + rt[0] * u - n[0] * out * v, c[1] + up * v, cq + rt[1] * u - n[1] * out * v];
  L.g.atlas(r.page, { emissive: o.glow || 0, lamp: !!o.glow, rough: o.rough === undefined ? 0.7 : o.rough });
  L.quad(P(-w / 2, -h / 2), P(w / 2, -h / 2), P(w / 2, h / 2), P(-w / 2, h / 2), { uv: [u0, v1, u1, v0] });
}
// A box given by its centre on a wall: c = [p, y, q] on the wall face, n the way it faces, w along the wall, h tall,
// d out from the wall.
export function wallBox(L, c, n, w, h, d, o) {
  const a = n[0] !== 0, p0 = a ? c[0] : c[0] - w / 2, p1 = a ? c[0] + n[0] * d : c[0] + w / 2;
  const q0 = a ? c[2] - w / 2 : c[2], q1 = a ? c[2] + w / 2 : c[2] + n[1] * d;
  L.box(Math.min(p0, p1), c[1] - h / 2, Math.min(q0, q1), Math.max(p0, p1), c[1] + h / 2, Math.max(q0, q1), o);
}
// A picture frame round a plate: a moulding 5 cm wide, a cream mount behind; then the brass picture lamp over it.
export function plateFrame(L, c, n, w, h, frameCol) {
  const g = L.g, a = n[0] !== 0, t = 0.05;
  const along = (u0, u1, y0, y1, d0, d1) => { const pp = (u) => (a ? c[2] + u : c[0] + u); const dd = (d) => (a ? c[0] + n[0] * d : c[2] + n[1] * d); if (a) L.box(Math.min(dd(d0), dd(d1)), y0, Math.min(pp(u0), pp(u1)), Math.max(dd(d0), dd(d1)), y1, Math.max(pp(u0), pp(u1)), { bevel: 0.006 }); else L.box(Math.min(pp(u0), pp(u1)), y0, Math.min(dd(d0), dd(d1)), Math.max(pp(u0), pp(u1)), y1, Math.max(dd(d0), dd(d1)), { bevel: 0.006 }); };
  g.mat('paper', '#e9e0cc'); along(-w / 2 - 0.06, w / 2 + 0.06, c[1] - h / 2 - 0.06, c[1] + h / 2 + 0.06, 0, 0.012);
  g.mat('wood', frameCol, { rough: 0.3 });
  along(-w / 2 - 0.06 - t, w / 2 + 0.06 + t, c[1] + h / 2 + 0.06, c[1] + h / 2 + 0.06 + t, 0, 0.04);
  along(-w / 2 - 0.06 - t, w / 2 + 0.06 + t, c[1] - h / 2 - 0.06 - t, c[1] - h / 2 - 0.06, 0, 0.04);
  along(-w / 2 - 0.06 - t, -w / 2 - 0.06, c[1] - h / 2 - 0.06, c[1] + h / 2 + 0.06, 0, 0.04);
  along(w / 2 + 0.06, w / 2 + 0.06 + t, c[1] - h / 2 - 0.06, c[1] + h / 2 + 0.06, 0, 0.04);
  // the picture lamp: an arm out from the wall and a brass hood
  const y = c[1] + h / 2 + 0.2;
  g.mat('brushed', '#a8874a', { rough: -0.2 });
  along(-0.015, 0.015, y - 0.015, y + 0.015, 0, 0.2);
  along(-w / 2 + 0.06, w / 2 - 0.06, y - 0.05, y + 0.02, 0.17, 0.25);
}
// The matching box's balance: a post, a beam along p of half-length bl, two pans hung 0.16 m under its ends, a swatch
// on each (left the plain grey, right the colour). Drawn into a mover's helper H about the beam's pivot (p, y, q).
export function balance(H, p, y, q, bl, left, right) {
  const G = H.G;
  G.mat('brushed', '#b8975a', { rough: -0.25 });
  H.box(p - bl, y - 0.008, q - 0.008, p + bl, y + 0.008, q + 0.008);
  H.box(p - 0.012, y - 0.05, q - 0.012, p + 0.012, y + 0.03, q + 0.012);
  for (const sg of [-1, 1]) {
    const e = p + sg * bl;
    G.mat('cast', '#8a8a86'); H.tube([[e, y, q], [e - 0.05, y - 0.15, q]], 0.002, { segs: 3 }); H.tube([[e, y, q], [e + 0.05, y - 0.15, q]], 0.002, { segs: 3 });
    G.mat('brushed', '#c8a868', { rough: -0.3 }); H.cyl(e, y - 0.165, q, 0.07, 0.012, { segs: 14 });
    G.mat('weave', sg < 0 ? left : right); H.box(e - 0.04, y - 0.153, q - 0.04, e + 0.04, y - 0.143, q + 0.04);
  }
}
void KW;
