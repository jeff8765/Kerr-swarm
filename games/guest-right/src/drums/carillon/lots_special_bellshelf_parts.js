// special.bellshelf: what is drawn. Cubby walls floor to ceiling (a bell and a card in each square), the long felt
// table along the axis, hand bells that move, the keeper's ladder on its rail, the register on its stand.
// Everything in the lot's own (p, q): p round the drum along the front, q inward along the axis.
import { shadeHex, mixHex } from '../../core/util.js';
import { CR } from './lots_special_kit.js';

// the cubbies: 0.34 wide, 0.32 high, 0.3 deep; nine rows from a plinth to a cornice under the ceiling
export const CUB = { w: 0.34, h: 0.32, d: 0.3, y0: 0.16, rows: 9 };

// A point on a wall: u along it, v up, d out from it into the room. along 'q': the wall stands at p = c facing dir in
// p; along 'p': at q = c facing dir in q.
export function wallPt(o, u, d) { return o.along === 'q' ? [o.c + o.dir * d, u] : [u, o.c + o.dir * d]; }
function wbox(L, o, u0, v0, u1, v1, d0, d1, faces) {
  const a = wallPt(o, u0, d0), b = wallPt(o, u1, d1);
  L.box(Math.min(a[0], b[0]), v0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), v1, Math.max(a[1], b[1]), faces ? { faces } : undefined);
}
// the letters for a wall's faces: front (toward the room), the two ends along u, top and bottom
function wfaces(o) {
  const front = o.along === 'q' ? (o.dir > 0 ? 'P' : 'p') : (o.dir > 0 ? 'Q' : 'q');
  const ends = o.along === 'q' ? 'qQ' : 'pP';
  return { front, ends };
}

// A wall of cubbies. o: { along, c, dir, u0, u1, wood, back, fill(col, row) -> null | { r, h, bronze, handle, card } }
// Returns the cubbies: [{ col, row, u, y, p, q, bell }] (p, q at the cubby's open face).
export function cubbyWall(L, o) {
  const s = L.s, g = L.g, { w, h, d, y0, rows } = CUB, F = wfaces(o);
  const n = Math.floor((o.u1 - o.u0) / w), u0 = o.u0 + ((o.u1 - o.u0) - n * w) / 2, top = y0 + rows * h;
  // carcase: plinth, back boards, the cornice, rows and uprights; a thicker post every sixth column
  g.mat('wood', shadeHex(o.wood, 0.7)); wbox(L, o, u0 - 0.04, 0, u0 + n * w + 0.04, y0, 0, d + 0.03, F.front + 'Y' + F.ends);
  g.mat('wood', o.back); wbox(L, o, u0, y0, u0 + n * w, top, 0.0, 0.02, F.front);
  g.mat('wood', shadeHex(o.wood, 0.85)); wbox(L, o, u0 - 0.06, top, u0 + n * w + 0.06, Math.min(3.38, top + 0.22), 0, d + 0.06, F.front + 'y' + F.ends);
  g.mat('wood', o.wood, { rough: -0.05 });
  for (let k = 1; k < rows; k++) { const y = y0 + k * h; wbox(L, o, u0, y - 0.012, u0 + n * w, y + 0.012, 0.02, d, F.front + 'yY'); }
  for (let k = 0; k <= n; k++) {
    const u = u0 + k * w, t = k % 6 === 0 ? 0.03 : 0.011;
    wbox(L, o, u - t, y0, u + t, top, 0.02, d + (k % 6 === 0 ? 0.03 : 0), F.front + F.ends);
  }
  s.flush({ tier: 's', cast: false });
  // bells and cards
  const out = [];
  for (let col = 0; col < n; col++) {
    for (let row = 0; row < rows; row++) {
      const u = u0 + (col + 0.5) * w, y = y0 + row * h + 0.012, f = o.fill ? o.fill(col, row) : null;
      const fp = wallPt(o, u, d), bp = wallPt(o, u, d * 0.5);
      const cub = { col, row, u, y, p: fp[0], q: fp[1], bp: bp[0], bq: bp[1], bell: f };
      out.push(cub);
      if (!f) continue;
      if (f.r) {
        const r = f.r, hh = f.h;
        g.mat('cast', f.bronze, { rough: -0.25 });
        L.lathe(bp[0], bp[1], [[r, y], [r * 0.82, y + hh * 0.42], [r * 0.45, y + hh * 0.86], [0, y + hh]], { segs: 5, capBottom: false });
        g.mat('weave', f.handle); wbox(L, o, u - 0.011, y + hh - 0.01, u + 0.011, y + hh + 0.06, d * 0.5 - 0.011, d * 0.5 + 0.011, F.front + 'Y' + F.ends);
      }
      if (f.card) { g.mat('paper', f.card); wbox(L, o, u - 0.07, y, u + 0.07, y + 0.05, d - 0.012, d - 0.006, F.front); }
      if (f.ribbon) { g.mat('weave', f.ribbon); wbox(L, o, u - 0.08, y + 0.2, u - 0.06, y + 0.29, d - 0.01, d - 0.004, F.front); }
    }
    if (col % 8 === 7) s.flush({ tier: 'd', cast: false });
  }
  s.flush({ tier: 'd', cast: false });
  return { cubbies: out, n, u0, top };
}

// A hand bell drawn in a mover, hanging from its handle (the pivot, at p, y, q). r: mouth radius.
export function drawHandBell(H, p, y, q, r, bronze, handle, extra) {
  const hh = r * 2.3;
  H.mat('weave', handle); H.box(p - 0.014, y - 0.02, q - 0.014, p + 0.014, y + 0.075, q + 0.014);
  H.mat('cast', shadeHex(bronze, 0.75)); H.cyl(p, y - 0.045, q, 0.012, 0.03, { segs: 6 });
  H.mat('cast', bronze, { rough: -0.3 });
  H.lathe(p, q, [[r * 1.02, y - 0.04 - hh], [r, y - 0.04 - hh * 0.92], [r * 0.82, y - 0.04 - hh * 0.45], [r * 0.45, y - 0.045], [0, y - 0.04]], { segs: 10, capBottom: false });
  H.mat('cast', shadeHex(bronze, 0.35)); H.lathe(p, q, [[0, y - 0.04 - hh * 0.5], [r * 0.6, y - 0.04 - hh * 0.6], [r * 0.96, y - 0.04 - hh * 0.98]], { segs: 10, capBottom: false, capTop: false });
  if (extra) extra(H, hh);
  return hh;
}

// The long table along the axis: trestles, a felt top, a bronze edge strip. Returns the felt's height.
export function longTable(L, pc, q0, q1, o) {
  const s = L.s, g = L.g, hw = (o.w || 1.1) / 2, ht = 0.78;
  g.mat('wood', o.wood, { rough: -0.08 }); L.box(pc - hw, ht - 0.05, q0, pc + hw, ht - 0.01, q1, { bevel: 0.01 });
  g.mat('felt', o.felt); L.box(pc - hw + 0.04, ht - 0.01, q0 + 0.04, pc + hw - 0.04, ht, q1 - 0.04, { faces: 'YpPqQ' });
  g.mat('felt', shadeHex(o.felt, 1.18)); L.box(pc - 0.18, ht, q0 + 0.3, pc + 0.18, ht + 0.002, q1 - 0.3, { faces: 'Y' });
  g.mat('cast', CR.bronze, { rough: -0.2 }); for (const sg of [-1, 1]) L.box(pc + sg * hw - 0.012, ht - 0.05, q0, pc + sg * hw + 0.012, ht - 0.02, q1);
  g.mat('wood', shadeHex(o.wood, 0.8));
  const n = Math.max(2, Math.round((q1 - q0) / 2.4));
  for (let k = 0; k <= n; k++) {
    const q = q0 + 0.35 + (q1 - q0 - 0.7) * k / n;
    L.box(pc - hw + 0.08, 0, q - 0.04, pc + hw - 0.08, 0.06, q + 0.04, { bevel: 0.008 });
    for (const sg of [-1, 1]) L.box(pc + sg * (hw - 0.16) - 0.035, 0.06, q - 0.035, pc + sg * (hw - 0.16) + 0.035, ht - 0.05, q + 0.035);
  }
  L.box(pc - 0.03, 0.3, q0 + 0.35, pc + 0.03, 0.36, q1 - 0.35);
  s.flush({ tier: 's' });
  L.solid(pc - hw, 0.25, q0, pc + hw, ht, q1);
  return ht;
}

// The register: a slanted stand with two open books chained to it, a lamp over it. Facing local (0, +1) or (0, -1).
export function registerStand(L, p, q, face, wood) {
  const s = L.s, g = L.g, f = face;
  g.mat('wood', wood, { rough: -0.05 });
  L.box(p - 0.3, 0, q - 0.22, p + 0.3, 0.05, q + 0.22, { bevel: 0.01 });
  L.box(p - 0.05, 0.05, q - 0.05, p + 0.05, 1.0, q + 0.05);
  // the slanted desk, drawn as steps so it reads as a slope from both sides
  for (let k = 0; k < 4; k++) L.box(p - 0.36, 0.98 + k * 0.035, q - f * (0.24 - k * 0.12) - 0.06, p + 0.36, 1.02 + k * 0.035, q - f * (0.24 - k * 0.12) + 0.06);
  g.mat('paper', '#efe6cf'); for (const sg of [-1, 1]) for (let k = 0; k < 4; k++) L.box(p + sg * 0.17 - 0.15, 1.02 + k * 0.035, q - f * (0.22 - k * 0.12) - 0.055, p + sg * 0.17 + 0.15, 1.035 + k * 0.035, q - f * (0.22 - k * 0.12) + 0.055, { faces: 'Y' });
  g.mat('plain', '#3a3330'); for (const sg of [-1, 1]) for (let k = 0; k < 4; k++) for (let m = 0; m < 2; m++) L.box(p + sg * 0.17 - 0.12, 1.036 + k * 0.035, q - f * (0.22 - k * 0.12) - 0.03 + m * 0.03, p + sg * 0.17 + 0.08 - m * 0.04, 1.037 + k * 0.035, q - f * (0.22 - k * 0.12) - 0.022 + m * 0.03, { faces: 'Y' });
  g.mat('cast', CR.bronze); L.tube([[p - 0.33, 1.0, q + f * 0.1], [p - 0.36, 0.7, q + f * 0.12], [p - 0.3, 0.5, q + f * 0.05]], 0.006, { segs: 4 });
  s.flush({ tier: 'd' });
  L.solid(p - 0.36, 0, q - 0.3, p + 0.36, 1.15, q + 0.3);
}

// The keeper's ladder, drawn in a mover about its foot (p, 0, q): it leans on the shelves of a wall along q at pw.
export function drawLadder(H, p, q, pw, wood) {
  const lean = pw > p ? 1 : -1, top = 3.12, w = 0.24;
  H.mat('wood', wood, { rough: -0.05 });
  for (const sg of [-1, 1]) H.tube([[p, 0, q + sg * w], [pw - lean * 0.08, top, q + sg * w]], 0.022, { segs: 5 });
  for (let k = 1; k < 10; k++) { const t = k / 10, pp = p + (pw - lean * 0.08 - p) * t; H.tube([[pp, top * t, q - w], [pp, top * t, q + w]], 0.014, { segs: 4 }); }
  H.mat('cast', CR.bronze, { rough: -0.2 }); for (const sg of [-1, 1]) H.tube([[pw - lean * 0.08, top, q + sg * w], [pw - lean * 0.02, top + 0.06, q + sg * w]], 0.012, { segs: 4 });
  H.mat('weave', '#2a2622'); for (const sg of [-1, 1]) H.box(p - 0.03, 0, q + sg * w - 0.03, p + 0.03, 0.03, q + sg * w + 0.03);
}

// Children's drawings pinned up: paper sheets in a ragged row on a board along a wall (lending).
export function drawings(L, o, u0, u1, y, r) {
  const g = L.g, F = wfaces(o);
  g.mat('wood', '#7a5a3e'); wbox(L, o, u0 - 0.05, y - 0.05, u1 + 0.05, y + 0.62, 0.0, 0.025, F.front);
  const cols = ['#f4efe2', '#f1e3b0', '#e8eef0', '#f3d9cf', '#e9e4c4'];
  for (let u = u0 + 0.06; u < u1 - 0.3; u += r.f(0.34, 0.44)) {
    const ww = r.f(0.24, 0.32), hh = r.f(0.3, 0.42), v = y + r.f(0.02, 0.56 - hh);
    g.mat('paper', r.pick(cols)); wbox(L, o, u, v, u + ww, v + hh, 0.025, 0.03, F.front);
    // the bell in the drawing, very large, in crayon
    g.mat('plain', r.pick([CR.primrose, '#c9552e', CR.slate, CR.violet, '#b07a3e'])); wbox(L, o, u + ww * 0.25, v + hh * 0.25, u + ww * 0.75, v + hh * 0.75, 0.03, 0.032, F.front);
    g.mat('plain', '#2a2622'); wbox(L, o, u + ww * 0.15, v + 0.03, u + ww * 0.85, v + 0.045, 0.03, 0.033, F.front);
  }
  L.s.flush({ tier: 'd', cast: false });
}

// A low felt-topped bench along u at (p, q), length len, along 'p' or 'q'.
export function feltBench(L, p, q, along, len, wood, felt) {
  const g = L.g, hl = len / 2, a = along === 'q';
  const B = (u0, y0, v0, u1, y1, v1, op) => (a ? L.box(p + v0, y0, q + u0, p + v1, y1, q + u1, op) : L.box(p + u0, y0, q + v0, p + u1, y1, q + v1, op));
  g.mat('wood', wood, { rough: -0.05 }); B(-hl, 0.38, -0.2, hl, 0.42, 0.2, { bevel: 0.01 });
  for (const sg of [-1, 1]) B(sg * (hl - 0.15) - 0.04, 0, -0.17, sg * (hl - 0.15) + 0.04, 0.38, 0.17);
  g.mat('felt', felt); B(-hl + 0.03, 0.42, -0.19, hl - 0.03, 0.46, 0.19, { bevel: 0.015 });
  L.s.flush({ tier: 's' });
  if (a) L.solid(p - 0.2, 0, q - hl, p + 0.2, 0.46, q + hl); else L.solid(p - hl, 0, q - 0.2, p + hl, 0.46, q + 0.2);
}
void mixHex;
