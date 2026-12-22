// special.copyhouse: the parts (content/drums/carillon.md, section 5). A copy desk with a slanted top and its own lamp,
// the marks a copyist makes on a sheet (staves, notes, breath ticks), the drawers (piece, then voice), the stacks, the
// return counter and its basket, the lending board that is read on both sides, the pulp crate, the binding bench.
// Everything in the lot's (p, q) through the quiet kit's `local`, or at a prop's origin (front toward +z).
import { defineProp } from '../../world/props.js';
import { Rng, shadeHex, mixHex, hashStr } from '../../core/util.js';
import { CR, mover } from './lots_special_kit.js';

// The desk: 1.2 wide, 0.72 deep, its slope hinged at the front edge (y 0.74) and rising 12.6 degrees to the back.
// The sheet lies on the slope: SW across, SH down, its top edge SZ along the slope from the hinge, SX off centre.
export const DK = { HW: 0.6, HD: 0.36, Y0: 0.74, D: 0.72, SL: 0.22, SW: 0.26, SH: 0.35, SZ: -0.64, SX: 0.05, PITCH: 1.5 };
DK.BY = DK.Y0 + DK.D * Math.sin(DK.SL); DK.BZ = DK.HD - DK.D * Math.cos(DK.SL);
// The lamp's head over the sheet, in prop coordinates (the light itself is a tube along the row).
export const LAMP_AT = [-0.12, 1.3, -0.16];

// Into the slope's frame: x across (right for the copyist), y off the slope, z from the hinge toward the back (negative).
export function slopeFrame(g) { g.move(0, DK.Y0, DK.HD); g.rotX(DK.SL); }
// Into the sheet's frame on the slope: x from the sheet's left edge, z down from its top edge (toward the copyist).
export function sheetFrame(g) { slopeFrame(g); g.move(DK.SX - DK.SW / 2, 0, DK.SZ); }

// A stroke on a sheet (x, z in the sheet's frame, y just above it): one quad facing up.
function stroke(g, xa, za, xb, zb, w, y) {
  const ux = xb - xa, uz = zb - za, l = Math.hypot(ux, uz) || 1, nx = uz / l * w / 2, nz = -ux / l * w / 2;
  g.quad([xa - nx, y, za - nz], [xb - nx, y, zb - nz], [xb + nx, y, zb + nz], [xa + nx, y, za + nz]);
}

// MIDI to a place on a treble stave in F major: 0 is the bottom line (E4), each step a line or a space.
const DIA = [0, 0, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6];
export function staffPos(m) { return (Math.floor(m / 12) - 5) * 7 + DIA[m % 12] - 2; }

// The marks of a part on a sheet, drawn in the order a copyist makes them (title, the four staves ruled, clefs, notes
// bar by bar, words, breath ticks, the copyist's initials). Each mark is one quad, so a mover can show the first k.
// o: { r (Rng), melody: [[midi, beats]...] (32 beats; random if absent), bass, breaths: [beat...], sign, faint, y }
// Returns { marks: [[x, z]...] (where each mark is, for the pen), stages: { rule, clef, notes, words, ticks, sign } (mark counts at each stage's end) }.
export function scoreMarks(g, o) {
  const r = o.r, y = o.y || 0.0009, SW = DK.SW, sp = 0.0075, ink = o.ink || CR.ink, pen = o.pencil || '#8b8790';
  const marks = [], stages = {};
  const mk = (xa, za, xb, zb, w, col) => { g.mat('plain', col, { rough: 0.3 }); stroke(g, xa, za, xb, zb, w, y); marks.push([(xa + xb) / 2, (za + zb) / 2]); };
  const top = (k) => 0.062 + k * 0.074, bot = (k) => top(k) + 4 * sp;
  const X0 = 0.03, X1 = SW - 0.012, BW = (X1 - X0) / 8;
  // the title and the voice, at the head of the sheet
  mk(SW / 2 - 0.05, 0.022, SW / 2 + 0.05, 0.022, 0.006, ink); mk(SW - 0.07, 0.036, SW - 0.02, 0.036, 0.003, ink);
  // ruled: four staves of five lines
  for (let k = 0; k < 4; k++) for (let l = 0; l < 5; l++) mk(0.012, top(k) + l * sp, SW - 0.012, top(k) + l * sp, 0.0016, ink);
  stages.rule = marks.length;
  // clefs (a curl for treble, a dot pair for bass) and the key's one flat
  for (let k = 0; k < 4; k++) {
    if (o.bass) { mk(0.016, top(k) + sp, 0.021, top(k) + 2.4 * sp, 0.004, ink); mk(0.024, top(k) + 0.6 * sp, 0.025, top(k) + 0.8 * sp, 0.002, ink); }
    else { mk(0.017, top(k) - 0.006, 0.017, bot(k) + 0.006, 0.0022, ink); mk(0.014, top(k) + 2 * sp, 0.021, top(k) + 3.2 * sp, 0.004, ink); }
    mk(0.026, top(k) + 1.6 * sp, 0.026, top(k) + 2.4 * sp, 0.0015, ink);
  }
  stages.clef = marks.length;
  // the notes: two bars a stave, a barline after each bar
  let mel = o.melody;
  if (!mel) { mel = []; let pos = r.i(2, 6); for (let b = 0; b < 32;) { const d = b % 4 === 3 ? 1 : r.pick([1, 1, 1, 2]); const dd = Math.min(d, 4 - (b % 4)); mel.push([null, dd, pos]); pos = Math.max(-1, Math.min(9, pos + r.pick([-2, -1, -1, 0, 1, 1, 2]))); b += dd; } }
  let beat = 0; const heads = [], staves = []; stages.staves = staves;
  for (const nt of mel) {
    const k = Math.floor(beat / 8), bi = beat % 8; if (k > 3) break;
    const pos = nt[2] !== undefined ? nt[2] : staffPos(nt[0]) + (o.bass ? -1 : 0);
    const x = X0 + bi * BW + BW * 0.45, z = bot(k) - pos * sp / 2;
    mk(x - 0.0042, z + 0.0016, x + 0.0042, z - 0.0016, 0.0062, ink);
    if (o.lite) { heads.push([x, k]); beat += nt[1]; if (beat % 8 === 0) staves.push(marks.length); continue; }
    if (nt[1] >= 2) mk(x - 0.0024, z + 0.0008, x + 0.0024, z - 0.0008, 0.0022, '#efe8d6');           // hollow
    if (nt[1] < 4) { const up = pos < 4; mk(x + (up ? 0.0038 : -0.0038), z, x + (up ? 0.0038 : -0.0038), z + (up ? -0.023 : 0.023), 0.0012, ink); }
    if (pos < -1 || pos > 9) mk(x - 0.007, z, x + 0.007, z, 0.0014, ink);                          // a ledger line
    heads.push([x, k]);
    beat += nt[1];
    if (beat % 8 === 0) staves.push(marks.length);
    if (beat % 4 === 0) { const kk = Math.floor((beat - 1) / 8), bx = X0 + ((beat - 1) % 8 + 1) * BW - 0.002; mk(bx, top(kk), bx, bot(kk), 0.0014, ink); }
  }
  stages.notes = marks.length;
  // the words under each stave, one dash a note
  if (!o.lite) for (const h of heads) mk(h[0] - 0.006, bot(h[1]) + 0.01, h[0] + 0.006, bot(h[1]) + 0.01, 0.0026, o.faint ? '#9a948a' : '#5a5060');
  stages.words = marks.length;
  // breath ticks in pencil over the stave (Hollis: a flat hand down the chest, marked as a tick)
  for (const bt of (o.lite ? [] : o.breaths || [8, 16, 24])) {
    const k = Math.floor((bt - 0.01) / 8), bx = X0 + ((bt - 0.01) % 8) * BW + BW * 0.7, bz = top(k) - 0.007;
    mk(bx - 0.003, bz - 0.001, bx - 0.0005, bz + 0.003, 0.0018, o.tick || pen); mk(bx - 0.0005, bz + 0.003, bx + 0.005, bz - 0.005, 0.0018, o.tick || pen);
  }
  stages.ticks = marks.length;
  if (o.sign !== false) { const sx = SW - 0.05, sz = DK.SH - 0.02; mk(sx, sz, sx + 0.012, sz - 0.004, 0.0018, ink); mk(sx + 0.012, sz - 0.004, sx + 0.026, sz + 0.001, 0.0018, ink); mk(sx + 0.026, sz + 0.001, sx + 0.036, sz - 0.003, 0.0018, ink); }
  stages.sign = marks.length;
  return { marks, stages };
}

// Where a point of a desk's sheet is in the frame: sheet coordinates (x from its left edge, z down from its top), lift
// off the paper. d: { p, q, yaw }.
export function sheetPoint(L, d, sx, sz, lift) {
  const X = DK.SX - DK.SW / 2 + sx, Z = DK.SZ + sz, Y = lift || 0, a = DK.SL;
  const px = X, py = DK.Y0 + Y * Math.cos(a) - Z * Math.sin(a), pz = DK.HD + Y * Math.sin(a) + Z * Math.cos(a);
  const c = L.P(d.p, d.q), cs = Math.cos(d.yaw), sn = Math.sin(d.yaw);
  return [c[0] + cs * px + sn * pz, py, c[1] - sn * px + cs * pz];
}
// A sheet of marks as a mover on a desk (its first k marks shown at a time), and the pen that follows the last.
export function sheetMover(L, d, o) {
  let res = null;
  const m = mover(L, [d.p, 0, d.q], (H) => { H.G.push(); const a = H.at(d.p, 0, d.q); H.G.move(a[0], a[1], a[2]); H.G.rotY(d.yaw); sheetFrame(H.G); if (o.paper) { H.G.mat('paper', '#efe8d6'); H.G.box(0, 0.0016, 0, DK.SW, 0.0019, DK.SH, { faces: 'Y' }); } res = scoreMarks(H.G, Object.assign({ y: 0.0024 }, o)); H.G.pop(); }, { radius: 0.6, far: 30 });
  if (!m) return null;
  const geo = m.mesh.geometry, per = 6, base = o.paper ? 1 : 0;
  const out = { m, marks: res.marks, stages: res.stages, n: res.marks.length, shown: 0 };
  out.show = (k) => { out.shown = Math.max(0, Math.min(res.marks.length, Math.round(k))); geo.setDrawRange(0, (base + out.shown) * per); };
  return out;
}
export function penMover(L, d) {
  const m = mover(L, [d.p, 0, d.q], (H) => {
    H.mat('wood', '#2a2420', { rough: -0.2 }); H.G.tube([[0, 0.006, 0], [0.035, 0.07, 0.03], [0.07, 0.15, 0.06]], [0.0035, 0.005, 0.005], { segs: 5 });
    H.mat('cast', CR.bronze, { rough: -0.3 }); H.G.tube([[0, 0.0, 0], [0.008, 0.012, 0.007]], 0.0025, { segs: 4 });
  }, { radius: 0.3, far: 25 });
  return m;
}

// The round, as Carillon's music has it (sound.js): four lines of eight beats; breaths after each line.
export function roundMelody(theme) { return theme.map((t) => [t[0], t[1]]); }

// ---------------------------------------------------------------------------------------------------------------
// The copy desk. p: { wood, shade, lit, lampHex, v: 0 blank sheet | 1 half copied | 2 copied | 3 copied and a pile |
// 4 covered for the night, paper, seed, bass }
// ---------------------------------------------------------------------------------------------------------------
defineProp('carillon.copydesk', (g, p) => {
  const { HW, HD, Y0, D, BY, BZ } = DK, wood = p.wood || '#6a4a32', dark = shadeHex(wood, 0.72), v = p.v || 0;
  const r = new Rng(hashStr('cdesk' + (p.seed || 0) + v));
  g.mat('wood', wood, { rough: -0.05 });
  // the two sides, rising with the slope; a back panel; a shelf for blank sheets; a foot rail
  for (const sx of [-1, 1]) {
    const x0 = sx < 0 ? -HW : HW - 0.035, x1 = x0 + 0.035;
    g.box(x0, 0, BZ + 0.02, x1, Y0 - 0.02, HD - 0.03, { bevel: 0.006, aoBottom: 0.7 });
    g.quad([x1, Y0 - 0.02, BZ + 0.02], [x1, Y0 - 0.02, HD - 0.03], [x1, BY - 0.03 - (BY - Y0) * (HD - 0.03 - BZ) / D, HD - 0.03], [x1, BY - 0.03, BZ + 0.02], { double: true });
  }
  g.mat('wood', dark); g.box(-HW + 0.03, 0.12, BZ, HW - 0.03, BY - 0.04, BZ + 0.022, { faces: 'zZ' });
  g.box(-HW + 0.03, 0.34, BZ + 0.03, HW - 0.03, 0.36, HD - 0.12, { faces: 'yY' }); g.box(-HW + 0.03, 0.06, HD - 0.18, HW - 0.03, 0.1, HD - 0.14, { bevel: 0.008 });
  g.mat('paper', '#e9e1cc'); g.box(-0.3, 0.36, BZ + 0.06, 0.1, 0.39, BZ + 0.38, { faces: 'yYxXzZ' });
  // the slope: the top board, a lip for the pens, a clip at the head of the sheet, the master sheet to the left
  g.push(); slopeFrame(g);
  g.mat('wood', shadeHex(wood, 1.08), { rough: -0.12 }); g.box(-HW - 0.015, -0.03, -D, HW + 0.015, 0, 0, { bevel: 0.006 });
  g.mat('wood', dark); g.box(-HW, 0, -0.03, HW, 0.02, 0, { faces: 'yYzZ' });
  if (v === 4) { g.mat('felt', p.cloth || '#5a5550', { sway: 0.05 }); g.box(-0.45, 0.0, -0.66, 0.36, 0.014, -0.06, { bevel: 0.006 }); }
  else {
    g.mat('paper', p.paper || '#efe8d6'); g.box(DK.SX - DK.SW / 2, 0, DK.SZ, DK.SX + DK.SW / 2, 0.0012, DK.SZ + DK.SH, { faces: 'Y' });
    // the master, propped at the left and a little askew, copied from
    g.push(); g.move(-0.53, 0, -0.66); g.rotY(0.05);
    g.mat('paper', '#e2d6b8'); g.box(0, 0, 0, DK.SW, 0.0012, DK.SH, { faces: 'Y' });
    scoreMarks(g, { r, y: 0.0016, faint: true, sign: false, bass: p.bass, lite: true }); g.pop();
    if (v >= 1 && v <= 3) {
      // a full part copied, or (v 1) the staves ruled and half the notes in: drawn whole, then the paper's lower half laid over clean
      g.push(); g.move(DK.SX - DK.SW / 2, 0, DK.SZ); scoreMarks(g, { r, y: 0.0018, bass: p.bass, sign: v >= 2 });
      if (v === 1) { g.mat('paper', p.paper || '#efe8d6'); g.box(0.004, 0.0024, DK.SH * 0.52, DK.SW - 0.004, 0.0026, DK.SH - 0.004, { faces: 'Y' }); }
      g.pop();
    }
    g.mat('cast', CR.bronze, { rough: -0.25 }); g.box(DK.SX - 0.04, 0.0, DK.SZ - 0.012, DK.SX + 0.04, 0.008, DK.SZ + 0.012, { bevel: 0.003 });
  }
  // a pen in the lip, a rule along it
  g.mat('wood', '#2a2420'); g.box(0.2, 0.012, -0.022, 0.34, 0.02, -0.014);
  g.mat('wood', '#c9b48a'); g.box(-0.5, 0.004, -0.06, -0.1, 0.009, -0.035);
  g.pop();
  // the flat strip at the back: an ink pot, a jar of pens, a pumice; a pile of finished sheets on some desks
  g.mat('wood', shadeHex(wood, 1.08)); g.box(-HW, BY - 0.03, BZ - 0.13, HW, BY, BZ + 0.01, { bevel: 0.005 });
  g.mat('glaze', '#1d1a24', { rough: -0.3 }); g.cyl(0.32, BY, BZ - 0.06, 0.024, 0.045, { segs: 8 });
  g.mat('glaze', '#8a7a68'); g.cyl(0.42, BY, BZ - 0.07, 0.03, 0.09, { segs: 8 });
  g.mat('wood', '#3a2e26'); for (let k = 0; k < 2; k++) g.tube([[0.42 + (k - 1) * 0.012, BY + 0.05, BZ - 0.07], [0.42 + (k - 1) * 0.02, BY + 0.17, BZ - 0.07 + (k - 1) * 0.01]], 0.004, { segs: 4 });
  if (v === 3) { g.mat('paper', '#ece4cf'); for (let k = 0; k < 4; k++) g.box(0.0 + r.f(-0.01, 0.01), BY + k * 0.004, BZ - 0.12, 0.22 + r.f(-0.01, 0.01), BY + k * 0.004 + 0.003, BZ - 0.005, { faces: 'yYxXzZ' }); }
  // the lamp: a post at the back corner, an arm, a pewter shade over the sheet, the bulb lit or not
  const L0 = [-0.5, BY, BZ - 0.07], H = LAMP_AT;
  g.mat('cast', '#3a3530'); g.cyl(L0[0], L0[1], L0[2], 0.045, 0.02, { segs: 10 });
  g.mat('brushed', CR.pewter, { rough: -0.1 }); g.tube([[L0[0], L0[1], L0[2]], [L0[0], 1.36, L0[2]], [-0.32, 1.4, -0.26], [H[0], H[1] + 0.06, H[2]]], 0.009, { segs: 5 });
  g.mat('brushed', p.shade || CR.pewter, { rough: -0.05 }); g.lathe(H[0], H[2], [[0.022, H[1] + 0.07], [0.03, H[1] + 0.055], [0.06, H[1] + 0.02], [0.088, H[1] - 0.045], [0.09, H[1] - 0.05]], { segs: 12, capTop: true, capBottom: false });
  if (p.lit) g.mat('diffuser', p.lampHex || '#ffe2b0', { emissive: 4.5, lamp: true }); else g.mat('brushed', '#5c5a56');
  g.cyl(H[0], H[1] - 0.045, H[2], 0.082, 0.008, { segs: 12 });
  g.ball(H[0], H[1] - 0.025, H[2], 0.03, 0.03, 0.03, { segs: 6, rings: 4 });
  return { tier: 's', cast: true, solid: [[-HW, 0, BZ - 0.13, HW, BY, HD]] };
});
void mixHex;

// ---------------------------------------------------------------------------------------------------------------
// Drawers: a face of shallow drawers on a plane. along 'p': the face runs along p at q = c, facing dir in q; along
// 'q': it runs along q at p = c, facing dir in p. Rows are grouped by voice (treble at the top), columns by piece.
// o: { along, c, dir, a0, a1, y0, y1, colW, rowH, wood, cards: [4 tints], per (columns a piece) }
// ---------------------------------------------------------------------------------------------------------------
export function faceBox(L, o, a0, y0, d0, a1, y1, d1, faces) {
  const c = o.c, k = o.dir;
  const opt = faces ? { faces: faces } : undefined;
  if (o.along === 'p') L.box(a0, y0, c + k * d0, a1, y1, c + k * d1, opt); else L.box(c + k * d0, y0, a0, c + k * d1, y1, a1, opt);
}
export function frontFaces(o, extra) { return (o.along === 'p' ? (o.dir > 0 ? 'Q' : 'q') : (o.dir > 0 ? 'P' : 'p')) + (extra || ''); }
export function drawerFace(L, o) {
  const g = L.g, s = L.s, F = frontFaces(o);
  const len = o.a1 - o.a0, nc = Math.max(1, Math.round(len / (o.colW || 0.6))), cw = len / nc;
  const nr = Math.max(4, Math.round((o.y1 - o.y0) / (o.rowH || 0.09))), rh = (o.y1 - o.y0) / nr, per = o.per || 4;
  const cards = o.cards || [CR.cream, CR.primrose, '#cfd6dc', '#e2c4bc'], wood = o.wood || '#6a4a32', dk = shadeHex(wood, 0.55);
  // the grooves between drawers, darker between pieces
  g.mat('wood', dk);
  for (let i = 1; i < nr; i++) { const y = o.y0 + i * rh; faceBox(L, o, o.a0, y - 0.0035, 0, o.a1, y + 0.0035, 0.003, F); }
  for (let j = 0; j <= nc; j++) { const a = o.a0 + j * cw, w = j % per === 0 ? 0.012 : 0.004; faceBox(L, o, a - w, o.y0, 0, a + w, o.y1, 0.004, F); }
  s.flush({ tier: 's' });
  // a card and a pull on every drawer; the cards' colour says the voice
  for (let i = 0; i < nr; i++) {
    const v = Math.min(3, Math.floor((nr - 1 - i) / (nr / 4))), yb = o.y0 + i * rh;
    g.mat('paper', cards[v]);
    for (let j = 0; j < nc; j++) { const a = o.a0 + (j + 0.5) * cw; faceBox(L, o, a - Math.min(0.07, cw * 0.18), yb + rh * 0.55, 0.003, a + Math.min(0.07, cw * 0.18), yb + rh * 0.85, 0.005, F); }
    g.mat('cast', CR.bronze, { rough: -0.2 });
    for (let j = 0; j < nc; j++) { const a = o.a0 + (j + 0.5) * cw; faceBox(L, o, a - 0.03, yb + rh * 0.24, 0.003, a + 0.03, yb + rh * 0.42, 0.016, F); }
    if (i % 6 === 5) s.flush({ tier: 'd', cast: false });
  }
  s.flush({ tier: 'd', cast: false });
  return { nc, nr, cw, rh };
}
// How large to make drawers so a room of them stays within a budget of about n drawers.
export function drawerSize(area, n) { const rh = Math.max(0.085, Math.min(0.15, Math.sqrt(area / (n * 6.5)))); return { rowH: rh, colW: rh * 6.5 }; }

// A double-sided stack of drawers: along 'q' at p = c (or 'p' at q = c), from a0 to a1; a plinth, a cornice, an end
// panel at each end with the piece's plate. Returns the faces.
export function stack(L, o) {
  const g = L.g, s = L.s, h = o.h || 2.1, hd = 0.42, wood = o.wood || '#6a4a32', c = o.c;
  const B = (u0, y0, v0, u1, y1, v1, faces) => (o.along === 'q' ? L.box(c + v0, y0, u0, c + v1, y1, u1, faces ? { faces } : undefined) : L.box(u0, y0, c + v0, u1, y1, c + v1, faces ? { faces } : undefined));
  g.mat('wood', wood, { rough: -0.05 }); B(o.a0, 0.1, -hd, o.a1, h, hd);
  g.mat('wood', shadeHex(wood, 0.6)); B(o.a0 + 0.02, 0, -hd + 0.03, o.a1 - 0.02, 0.1, hd - 0.03);
  g.mat('wood', shadeHex(wood, 1.12)); B(o.a0 - 0.03, h, -hd - 0.04, o.a1 + 0.03, h + 0.06, hd + 0.04);
  g.mat('wood', shadeHex(wood, 0.85)); for (const a of [o.a0, o.a1]) B(a - 0.025, 0, -hd - 0.02, a + 0.025, h, hd + 0.02);
  s.flush({ tier: 's', cast: true });
  if (o.along === 'q') L.solid(c - hd - 0.03, 0, o.a0 - 0.03, c + hd + 0.03, h + 0.06, o.a1 + 0.03); else L.solid(o.a0 - 0.03, 0, c - hd - 0.03, o.a1 + 0.03, h + 0.06, c + hd + 0.03);
  const fA = { along: o.along, c: c + hd, dir: 1, a0: o.a0 + 0.05, a1: o.a1 - 0.05, y0: 0.14, y1: h - 0.05, colW: o.colW, rowH: o.rowH, wood, per: o.per };
  const fB = Object.assign({}, fA, { c: c - hd, dir: -1 });
  drawerFace(L, fA); drawerFace(L, fB);
  // the end plates: a dark board with the piece's name as a cream bar, at the end toward the room (a0)
  for (const [a, sg] of [[o.a0, -1], [o.a1, 1]]) {
    g.mat('paint', CR.ink); B(a + sg * 0.03, 1.45, -0.2, a + sg * 0.045, 1.75, 0.2);
    g.mat('paper', CR.cream); B(a + sg * 0.045, 1.62, -0.15, a + sg * 0.05, 1.67, 0.15); B(a + sg * 0.045, 1.53, -0.1, a + sg * 0.05, 1.56, 0.1);
  }
  s.flush({ tier: 'd', cast: false });
  return { fA, fB };
}

// A library ladder leaning on a rail: foot at (p, q), leaning toward local (dp, dq) to height h.
export function ladder(L, p, q, dp, dq, h, wood) {
  const g = L.g, lean = 0.55, w = 0.2, ex = dq !== 0 ? 1 : 0, ez = dp !== 0 ? 1 : 0;
  const top = [p + dp * lean, h, q + dq * lean];
  g.mat('wood', wood || '#7a5a3e', { rough: -0.1 });
  for (const sg of [-1, 1]) L.tube([[p + ex * sg * w, 0, q + ez * sg * w], [top[0] + ex * sg * w, h, top[2] + ez * sg * w]], 0.02, { segs: 5 });
  for (let k = 1; k < Math.round(h / 0.3); k++) { const t = k * 0.3 / h; L.tube([[p + dp * lean * t - ex * w, h * t, q + dq * lean * t - ez * w], [p + dp * lean * t + ex * w, h * t, q + dq * lean * t + ez * w]], 0.012, { segs: 4 }); }
  g.mat('cast', CR.bronze); for (const sg of [-1, 1]) L.ball(top[0] + ex * sg * w, h, top[2] + ez * sg * w, 0.03, 0.03, { segs: 6, rings: 4 });
  L.s.flush({ tier: 'd', cast: true });
}

// Sheets drying on a line between two lot points at height y: a cord and pegged cards.
export function dryingLine(L, a, b, y, n, r) {
  const g = L.g; g.mat('weave', '#cdbf9e'); L.tube([[a[0], y, a[1]], [(a[0] + b[0]) / 2, y - 0.08, (a[1] + b[1]) / 2], [b[0], y, b[1]]], 0.005, { segs: 4 });
  const ln = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / ln * 0.13, uz = (b[1] - a[1]) / ln * 0.13;
  for (let k = 0; k < n; k++) {
    const t = (k + 0.7) / (n + 0.4), sag = 0.08 * 4 * t * (1 - t), pp = a[0] + (b[0] - a[0]) * t, qq = a[1] + (b[1] - a[1]) * t, yt = y - sag - 0.01;
    g.mat('paper', r.pick(['#efe8d6', '#ece2c8', '#f2ead8'])); L.sheet([pp - ux, yt, qq - uz], [pp + ux, yt, qq + uz], [pp + ux, yt - 0.35, qq + uz], [pp - ux, yt - 0.35, qq - uz], { nu: 1, nv: 1, ripple: 0.01 });
    g.mat('wood', '#b98a5a'); L.box(pp - 0.01, y - sag - 0.03, qq - 0.01, pp + 0.01, y - sag + 0.02, qq + 0.01);
  }
  L.s.flush({ tier: 'd', cast: false });
}

// ---------------------------------------------------------------------------------------------------------------
// Furniture in a frame of its own: centre (cp, cq), facing (fp, fq) (one of the four local axes); u runs to the right
// of the facing, v toward it.
// ---------------------------------------------------------------------------------------------------------------
export function frameAt(L, cp, cq, fp, fq) {
  const lp = -fq, lq = fp;
  const pt = (u, v) => [cp + u * lp + v * fp, cq + u * lq + v * fq];
  const box = (u0, y0, v0, u1, y1, v1, opts) => { const a = pt(u0, v0), b = pt(u1, v1); L.box(Math.min(a[0], b[0]), y0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y1, Math.max(a[1], b[1]), opts); };
  const solid = (u0, y0, v0, u1, y1, v1) => { const a = pt(u0, v0), b = pt(u1, v1); L.solid(Math.min(a[0], b[0]), y0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y1, Math.max(a[1], b[1])); };
  const dir = (du, dv) => [du * lp + dv * fp, du * lq + dv * fq];
  const face = (dv) => (Math.abs(fp) > 0 ? (fp * dv > 0 ? 'P' : 'p') : (fq * dv > 0 ? 'Q' : 'q'));
  return { pt, box, solid, dir, face, yaw: (du, dv) => { const d = dir(du, dv); return L.yaw(d[0], d[1]); }, look: (du, dv) => { const d = dir(du, dv); return L.look(d[0], d[1]); } };
}

// The return counter: a panelled body in the region's colour, a pewter top, the basket, the stamp, the day book, the
// out-spike; behind it the librarian's stool and the returns pigeonholes. Returns its points.
export function counter(L, cp, cq, fp, fq, o) {
  const g = L.g, s = L.s, A = frameAt(L, cp, cq, fp, fq), w = o.w || 4.2, body = o.body || CR.slate;
  g.mat('paint', body, { rough: -0.05 }); A.box(-w / 2, 0.08, -0.32, w / 2, 0.94, 0.3, { aoBottom: 0.6 });
  g.mat('paint', shadeHex(body, 0.6)); A.box(-w / 2 + 0.04, 0, -0.28, w / 2 - 0.04, 0.08, 0.26);
  g.mat('paint', shadeHex(body, 1.2)); const n = Math.round(w / 0.7); for (let i = 0; i < n; i++) { const u0 = -w / 2 + 0.06 + i * (w - 0.12) / n + 0.03, u1 = u0 + (w - 0.12) / n - 0.06; A.box(u0, 0.18, 0.3, u1, 0.82, 0.315); }
  g.mat('brushed', CR.pewter, { rough: 0.25 }); A.box(-w / 2 - 0.04, 0.94, -0.36, w / 2 + 0.04, 0.98, 0.34, { bevel: 0.008 });
  s.flush({ tier: 's', cast: true }); A.solid(-w / 2, 0, -0.36, w / 2, 0.98, 0.34);
  // on top: the stamp and its pad, a box of cards, the day book open, the out-spike with its cards
  g.mat('wood', CR.umber); A.box(-1.2, 0.98, -0.12, -0.9, 1.0, 0.1); g.mat('felt', CR.indigo); A.box(-1.18, 1.0, -0.1, -0.92, 1.008, 0.08);
  g.mat('wood', '#3a2e26'); { const c = A.pt(-0.7, 0); L.cyl(c[0], 0.98, c[1], 0.035, 0.05, { segs: 8 }); L.cyl(c[0], 1.03, c[1], 0.014, 0.08, { segs: 6 }); L.ball(c[0], 1.12, c[1], 0.024, 0.02, { segs: 8, rings: 5 }); }
  g.mat('wood', shadeHex(CR.umber, 1.2)); A.box(-0.3, 0.98, -0.18, 0.05, 1.08, 0.02);
  g.mat('paper', CR.cream); for (let k = 0; k < 6; k++) A.box(-0.28 + k * 0.055, 1.0, -0.16, -0.25 + k * 0.055, 1.1, 0.0);
  g.mat('leather', CR.plum); A.box(0.25, 0.98, -0.2, 0.85, 0.995, 0.15); g.mat('paper', '#efe6d0'); A.box(0.27, 0.995, -0.18, 0.83, 1.004, 0.13, { faces: 'Y' });
  g.mat('plain', '#5a5060'); for (let k = 0; k < 6; k++) { A.box(0.3, 1.0045, -0.14 + k * 0.04, 0.52, 1.0055, -0.135 + k * 0.04, { faces: 'Y' }); A.box(0.58, 1.0045, -0.14 + k * 0.04, 0.78, 1.0055, -0.135 + k * 0.04, { faces: 'Y' }); }
  g.mat('cast', CR.bronze, { rough: -0.2 }); { const c = A.pt(1.05, -0.05); L.cyl(c[0], 0.98, c[1], 0.04, 0.012, { segs: 8 }); L.cyl(c[0], 0.99, c[1], 0.004, 0.16, { segs: 4 }); }
  g.mat('paper', CR.primrose); for (let k = 0; k < 5; k++) A.box(1.0, 1.0 + k * 0.006, -0.09, 1.1, 1.004 + k * 0.006, -0.01);
  s.flush({ tier: 'd', cast: false });
  // the basket at the customer's end: woven, round, a few sheets in it
  const bu = w / 2 - 0.5, bc = A.pt(bu, 0.02);
  g.mat('cane', '#b8955a'); L.lathe(bc[0], bc[1], [[0.0, 0.98], [0.2, 0.98], [0.24, 1.0], [0.27, 1.2], [0.285, 1.21], [0.26, 1.21], [0.23, 1.02], [0.0, 1.0]], { segs: 14 });
  g.mat('paper', '#ece4cf'); for (let k = 0; k < (o.basket || 5); k++) A.box(bu - 0.15 + (k % 2) * 0.02, 1.01 + k * 0.012, -0.12, bu + 0.11 + (k % 2) * 0.02, 1.014 + k * 0.012, 0.15);
  s.flush({ tier: 'd', cast: true });
  // behind: the stool and the pigeonholes where returns wait to be sorted
  L.prop('stool', A.pt(-0.4, -0.75)[0], 0, A.pt(-0.4, -0.75)[1], 0, { h: 0.66, wood: CR.umber }, { noSpots: true });
  g.mat('wood', shadeHex(CR.umber, 1.1)); A.box(-w / 2 + 0.3, 0, -1.75, w / 2 - 0.3, 1.9, -1.4);
  g.mat('wood', shadeHex(CR.umber, 0.6)); const nb = Math.round((w - 0.6) / 0.38);
  for (let i = 0; i < nb; i++) for (let j = 0; j < 4; j++) { const u0 = -w / 2 + 0.34 + i * (w - 0.68) / nb, u1 = u0 + (w - 0.68) / nb - 0.04; A.box(u0, 0.12 + j * 0.44, -1.4, u1, 0.5 + j * 0.44, -1.39, { faces: A.face(1) }); }
  g.mat('paper', '#ece4cf'); for (let i = 0; i < nb; i += 2) A.box(-w / 2 + 0.38 + i * (w - 0.68) / nb, 0.56 + (i % 3) * 0.44, -1.6, -w / 2 + 0.6 + i * (w - 0.68) / nb, 0.62 + (i % 3) * 0.44, -1.38);
  s.flush({ tier: 's', cast: true }); A.solid(-w / 2 + 0.3, 0, -1.75, w / 2 - 0.3, 1.9, -1.4);
  return { A, keeper: A.pt(0, -0.72), cust: A.pt(0.3, 0.75), basket: bc, basketU: bu, stamp: A.pt(-1.05, 0), spike: A.pt(1.05, 0), yawIn: A.yaw(0, 1), yawOut: A.yaw(0, -1) };
}

// The lending board on two legs, read on both sides: the front is a sign (the caller's); the back a dark board of
// ruled lines, a name to each. Returns its frame.
export function boardStand(L, cp, cq, fp, fq, o) {
  const g = L.g, s = L.s, A = frameAt(L, cp, cq, fp, fq), w = 1.7, y0 = 0.95, y1 = 2.15;
  g.mat('wood', o.wood || '#5a3d28', { rough: -0.05 });
  for (const u of [-w / 2 - 0.04, w / 2 + 0.04]) { A.box(u - 0.04, 0, -0.04, u + 0.04, y1 + 0.12, 0.04, { bevel: 0.008 }); A.box(u - 0.05, 0, -0.32, u + 0.05, 0.06, 0.32, { bevel: 0.01 }); }
  A.box(-w / 2 - 0.08, y1, -0.05, w / 2 + 0.08, y1 + 0.06, 0.05, { bevel: 0.008 }); A.box(-w / 2 - 0.08, y0 - 0.06, -0.05, w / 2 + 0.08, y0, 0.05, { bevel: 0.008 });
  g.mat('paint', CR.board); A.box(-w / 2, y0, -0.03, w / 2, y1, 0.02);
  // the back: the lost, a line each, in cream; a chalk ledge
  const n = o.lost || 12;
  for (let k = 0; k < n; k++) { const v = y1 - 0.12 - k * (y1 - y0 - 0.2) / n; g.mat('paper', CR.cream); A.box(-w / 2 + 0.12, v - 0.012, -0.034, -w / 2 + 0.12 + 0.5 + ((k * 37) % 5) * 0.12, v + 0.012, -0.03, { faces: A.face(-1) }); }
  g.mat('wood', '#5a3d28'); A.box(-w / 2, y0 - 0.02, -0.12, w / 2, y0, -0.03);
  s.flush({ tier: 's', cast: true }); A.solid(-w / 2 - 0.1, 0, -0.06, w / 2 + 0.1, y1 + 0.12, 0.06);
  return { A, front: A.pt(0, 0.04), back: A.pt(0, -0.04), readF: A.pt(0, 1.1), readB: A.pt(0, -1.1), y: (y0 + y1) / 2 };
}

// The pulp crate: sheets too worn to lend, tied in bundles for the Keel.
export function pulpCrate(L, cp, cq, fp, fq, r) {
  const g = L.g, A = frameAt(L, cp, cq, fp, fq), c = A.pt(0, 0);
  L.prop('crate', c[0], 0, c[1], A.yaw(0, 1), { w: 0.9, h: 0.55, d: 0.6, wood: '#9a7a52' });
  const n = 4 + r.i(0, 3);
  for (let k = 0; k < n; k++) {
    const u = -0.3 + (k % 3) * 0.3 + r.f(-0.03, 0.03), v = -0.12 + Math.floor(k / 3) * 0.22, y = 0.3 + Math.floor(k / 3) * 0.05, hh = r.f(0.08, 0.18);
    g.mat('paper', r.pick(['#d9cfb4', '#cfc4a6', '#e0d6bc', '#c9bc9a'])); A.box(u - 0.13, y, v - 0.17, u + 0.13, y + hh, v + 0.17, { bevel: 0.01 });
    g.mat('weave', '#b04a3a'); A.box(u - 0.015, y - 0.002, v - 0.172, u + 0.015, y + hh + 0.003, v + 0.172);
  }
  L.s.flush({ tier: 'd', cast: true });
  return { A, n, plate: A.pt(0, 0.31) };
}

// The binding bench: a long table with a sewing frame, folded sheets in sixes, card covers, a press, a glue pot.
export function bindingBench(L, cp, cq, fp, fq, o) {
  const g = L.g, A = frameAt(L, cp, cq, fp, fq), c = A.pt(0, 0), covers = o.covers || [CR.plum, CR.gold];
  L.prop('table', c[0], 0, c[1], A.yaw(0, 1), { w: 2.4, d: 0.8, h: 0.86, wood: '#6a4a32', legs: 'trestle' });
  g.mat('wood', '#5a3d28'); for (const u of [-0.95, -0.35]) A.box(u - 0.025, 0.86, -0.25, u + 0.025, 1.3, -0.2); A.box(-0.97, 1.28, -0.25, -0.33, 1.32, -0.2); A.box(-1.0, 0.86, -0.3, -0.3, 0.9, 0.0);
  g.mat('weave', '#e8dcc0'); for (let k = 0; k < 5; k++) { const u = -0.85 + k * 0.1; A.box(u - 0.002, 0.9, -0.226, u + 0.002, 1.28, -0.222); }
  g.mat('paper', '#ece4cf'); for (let k = 0; k < 5; k++) A.box(-0.85, 0.9 + k * 0.012, -0.15, -0.45, 0.91 + k * 0.012, 0.15);
  for (let k = 0; k < 3; k++) { g.mat('paper', covers[k % covers.length]); A.box(0.0 + k * 0.03, 0.86 + k * 0.01, -0.2 + k * 0.02, 0.38 + k * 0.03, 0.868 + k * 0.01, 0.12 + k * 0.02); }
  g.mat('wood', '#4a3426'); A.box(0.6, 0.86, -0.2, 1.0, 0.98, 0.1); A.box(0.6, 1.08, -0.2, 1.0, 1.14, 0.1);
  g.mat('cast', '#3a3530'); for (const u of [0.64, 0.96]) { const p = A.pt(u, -0.05); L.cyl(p[0], 0.98, p[1], 0.012, 0.22, { segs: 6 }); }
  g.mat('glaze', '#6a5a48'); { const p = A.pt(0.5, 0.25); L.cyl(p[0], 0.86, p[1], 0.05, 0.08, { segs: 10 }); }
  g.mat('paper', '#ece4cf'); for (let k = 0; k < 8; k++) A.box(-0.2 + (k % 4) * 0.02, 0.86 + k * 0.025, 0.18, 0.14 + (k % 4) * 0.02, 0.882 + k * 0.025, 0.36);
  L.s.flush({ tier: 'd', cast: true });
  const st = A.pt(-0.6, 0.75); L.prop('stool', st[0], 0, st[1], 0, { h: 0.66, wood: '#6a4a32' }, { noSpots: true });
  return { A, work: A.pt(0.2, 0.62), look: A.pt(0, 0.9) };
}

// The drafting easel (peal): a peal board drafted in pencil on squared paper, to be cut in gilt by the board painter.
export function draftEasel(L, cp, cq, fp, fq, o) {
  const g = L.g, A = frameAt(L, cp, cq, fp, fq), hw = 0.65;
  g.mat('wood', '#5a3d28'); for (const u of [-hw, hw]) A.box(u - 0.03, 0, -0.32, u + 0.03, 0.9, -0.26); A.box(-hw, 0.05, -0.34, hw, 0.09, 0.3);
  const a = 0.55, y0 = 0.82, top = y0 + 1.0 * Math.sin(a), back = -1.0 * Math.cos(a) * 0.5;

  const P = (u, t, d) => { const q = A.pt(u, 0.3 - t * Math.cos(a) * 0.6); return [q[0], y0 + t * Math.sin(a) * 0.6 + (d || 0), q[1]]; };
  const quad = (u0, t0, u1, t1, d, col, mat) => { g.mat(mat || 'paint', col); const a0 = P(u0, t0, d), b0 = P(u1, t0, d), b1 = P(u1, t1, d), a1 = P(u0, t1, d); g.quad(L.pt(a0[0], a0[1], a0[2]), L.pt(b0[0], b0[1], b0[2]), L.pt(b1[0], b1[1], b1[2]), L.pt(a1[0], a1[1], a1[2]), { double: true }); };
  quad(-hw, 0, hw, 1.4, 0, '#6a4a32', 'wood'); quad(-hw + 0.06, 0.08, hw - 0.06, 1.34, 0.004, '#efe8d6', 'paper');
  for (let k = 0; k < 7; k++) { const t = 1.2 - k * 0.15, len = k === 0 ? 0.7 : 0.35 + ((k * 53) % 5) * 0.12; quad(-len / 2, t - 0.012, len / 2, t + 0.012, 0.007, k === 0 ? CR.gold : '#7a7682'); }
  L.s.flush({ tier: 'd', cast: true });
  void top; void back; void o;
  return { A, look: A.pt(0, 1.1) };
}

// The homework desks (lending): a low table, stools, satchels and lunch tins, a spinball in a net bag.
export function homework(L, cp, cq, fp, fq, r) {
  const g = L.g, A = frameAt(L, cp, cq, fp, fq), c = A.pt(0, 0);
  L.prop('table', c[0], 0, c[1], A.yaw(0, 1), { w: 2.4, d: 0.75, h: 0.62, wood: '#8a6a48' });
  const seats = [];
  for (const [u, v] of [[-0.8, 0.6], [0.0, 0.6], [0.8, 0.6], [-0.4, -0.6], [0.4, -0.6]]) { const p = A.pt(u, v); L.prop('stool', p[0], 0, p[1], 0, { h: 0.4, wood: r.pick(['#8a6a48', CR.primrose, '#7a5a3e']) }, { noSpots: true }); seats.push({ p: p[0], q: p[1], yaw: A.yaw(0, v > 0 ? -1 : 1) }); }
  g.mat('paper', '#efe8d6'); for (let k = 0; k < 5; k++) A.box(-1.0 + k * 0.45, 0.62, -0.15 + (k % 2) * 0.1, -0.78 + k * 0.45, 0.624, 0.15 + (k % 2) * 0.1);
  for (let k = 0; k < 3; k++) { g.mat('leather', r.pick([CR.primrose, CR.slate, '#8a4a3a', CR.indigo])); A.box(-1.1 + k * 0.9, 0, 1.0, -0.8 + k * 0.9, 0.3, 1.12, { bevel: 0.02 }); g.mat('leather', '#3a2e26'); A.box(-1.1 + k * 0.9, 0.22, 0.99, -0.8 + k * 0.9, 0.31, 1.13); }
  g.mat('brushed', '#9ba2a7'); for (let k = 0; k < 4; k++) A.box(-1.0 + k * 0.6, 0.62, 0.22, -0.84 + k * 0.6, 0.68, 0.33, { bevel: 0.01 });
  g.mat('glaze', CR.primrose); { const p = A.pt(1.35, 1.05); L.ball(p[0], 0.11, p[1], 0.11, 0.11, { segs: 10, rings: 7 }); }
  g.mat('weave', '#4a3a2e'); { const p = A.pt(1.35, 1.05); L.tube([[p[0], 0.22, p[1]], [p[0], 0.5, p[1]]], 0.006, { segs: 4 }); }
  L.s.flush({ tier: 'd', cast: true });
  return { A, seats, look: A.pt(0, 1.3) };
}

// A rail of pegs on a wall: centred at (cp, cq), the wall's face looking (fp, fq), len long along it; sashes in two
// colours (peal) or children's coats (lending) on some of the pegs.
export function pegRail(L, cp, cq, fp, fq, len, kind, cols, r) {
  const g = L.g, A = frameAt(L, cp, cq, fp, fq), n = Math.max(2, Math.round(len / 0.32));
  g.mat('wood', '#5a3d28'); A.box(-len / 2, 1.62, 0, len / 2, 1.7, 0.03);
  for (let k = 0; k < n; k++) {
    const u = -len / 2 + (k + 0.5) * len / n;
    g.mat('cast', CR.bronze); A.box(u - 0.012, 1.64, 0.03, u + 0.012, 1.66, 0.09);
    if (r.next() < 0.3) continue;
    if (kind === 'sash') { const a = cols[k % cols.length]; g.mat('weave', a[0]); A.box(u - 0.04, 0.95, 0.06, u, 1.65, 0.075); g.mat('weave', a[1]); A.box(u, 0.95, 0.06, u + 0.04, 1.65, 0.075); }
    else { g.mat('weave', r.pick(cols)); A.box(u - 0.13, 1.0, 0.05, u + 0.13, 1.62, 0.17, { bevel: 0.03 }); }
  }
  L.s.flush({ tier: 'd', cast: true });
}
