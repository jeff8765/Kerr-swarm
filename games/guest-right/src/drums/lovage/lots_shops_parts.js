// Pieces shared by Lovage's shop and block room (shop.hours, room.meter): a wall frame that knows which way a reader's
// right hand runs, a slate on any wall with chalk strokes laid over its lines, the Hollow map under glass with pins,
// and a rack of ribboned gift slips. All in the lot's (p, q) through the market kit's `local`.
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { LV, RIBBONS } from './lots_shops_kit.js';

// A wall to hang things on: 'back' (q = D), 'lo' (p = 0) or 'hi' (p = W); u runs along it to the reader's right, n is
// the depth out from the wall's face. pt(u, n) -> [p, q]; face: the [dp, dq] the face looks out along.
export function wallFrame(L, wall, inset) {
  const W = L.W, D = L.D, e = inset === undefined ? 0.19 : inset;      // the rooms kit's walls are 0.16 thick, a dado a hand more
  const out = wall === 'back' ? [0, -1] : wall === 'lo' ? [1, 0] : [-1, 0];
  const base = wall === 'back' ? [W / 2, D - e] : wall === 'lo' ? [e, D / 2] : [W - e, D / 2];
  // the reader looks into the wall (-out); their right hand in world terms, matched to one of the wall's two directions
  const f = L.dirOf(-out[0], -out[1]), rt = [-f[1], f[0]], cand = [-out[1], out[0]], cw = L.dirOf(cand[0], cand[1]);
  const along = cw[0] * rt[0] + cw[1] * rt[1] > 0 ? cand : [-cand[0], -cand[1]];
  const pt = (u, n) => [base[0] + along[0] * u + out[0] * (n || 0), base[1] + along[1] * u + out[1] * (n || 0)];
  const len = wall === 'back' ? W : D;
  // a box in wall terms: u0..u1 along, y0..y1, n0..n1 out from the wall
  const box = (u0, y0, n0, u1, y1, n1, opt) => { const a = pt(u0, n0), b = pt(u1, n1); L.box(Math.min(a[0], b[0]), y0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y1, Math.max(a[1], b[1]), opt); };
  return { wall, out, along, base, pt, len, box };
}

// A slate on a wall: a framed board, the chalked lines as a 'board' sign over it. Returns where each line sits (for
// strokes laid over a line later). lines: up to 8, drawn with no title, so line i sits at h (0.15 + 0.1 i) from the top.
export function wallSlate(L, F, uc, yc, w, h, lines, o = {}) {
  const s = L.s, g = L.g;
  s.structure(() => {
    g.mat('slate', o.slate || LV.slate); F.box(uc - w / 2, yc - h / 2, 0, uc + w / 2, yc + h / 2, 0.03);
    g.mat('wood', o.frame || LV.ink); F.box(uc - w / 2 - 0.05, yc - h / 2 - 0.05, 0, uc + w / 2 + 0.05, yc - h / 2, 0.05); F.box(uc - w / 2 - 0.05, yc + h / 2, 0, uc + w / 2 + 0.05, yc + h / 2 + 0.05, 0.05);
    F.box(uc - w / 2 - 0.05, yc - h / 2, 0, uc - w / 2, yc + h / 2, 0.05); F.box(uc + w / 2, yc - h / 2, 0, uc + w / 2 + 0.05, yc + h / 2, 0.05);
    g.mat('wood', shadeHex(o.frame || LV.ink, 1.3)); F.box(uc - w / 2, yc - h / 2 - 0.06, 0, uc + w / 2, yc - h / 2 - 0.03, 0.09);
  });
  const c = F.pt(uc, 0.032);
  L.sign({ kind: 'board', lines, palette: o.palette || [LV.slate, LV.chalk, LV.gilt] }, c[0], yc, c[1], F.out, { w: w - 0.04, h: h - 0.04, board: false, glow: o.glow === undefined ? 0.15 : o.glow });
  const top = yc + (h - 0.04) / 2;
  return { lineY: (i) => top - (h - 0.04) * (0.15 + 0.1 * i), u0: uc - w / 2 + 0.08, u1: uc + w / 2 - 0.08, uc, w };
}
// A chalk stroke through a slate line (a mover's draw function: H draws in lot points)
export function strike(F, S, i) {
  return (H) => { H.mat('plain', LV.chalk, { rough: 0.4, emissive: 0.05 }); const y = S.lineY(i) - 0.006, a = F.pt(S.u0, 0.036), b = F.pt(S.u1, 0.04); H.box(Math.min(a[0], b[0]), y, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y + 0.014, Math.max(a[1], b[1])); };
}

// The Hollow at small scale under the glass of a case: grass, the lake with its rotunda a gilt dot, three rows of
// squares, the Plot Lawn; pins in sold plots. (pc, qc) the middle, w along p, d along q, y the paper's height.
// Returns pin spots in (p, q) for the slips sold here (so one can be gilded later).
export function hollowMap(L, pc, qc, w, d, y, seed, pins) {
  const s = L.s, g = L.g, R = new Rng(seed ^ 0x4d4d), free = [];
  s.detail(() => {
    g.mat('paper', mixHex(LV.celadon, LV.ivory, 0.35)); L.box(pc - w / 2, y, qc - d / 2, pc + w / 2, y + 0.004, qc + d / 2, { faces: 'Y' });
    g.mat('paint', mixHex(LV.green, LV.celadon, 0.35)); L.box(pc - w * 0.48, y + 0.004, qc - d * 0.42, pc - w * 0.3, y + 0.006, qc + d * 0.42, { faces: 'Y' });
    g.mat('glaze', LV.cobalt, { rough: -0.4 });
    for (let k = 0; k < 5; k++) L.cyl(pc - w * 0.14 + (k - 2) * w * 0.04, y + 0.004, qc, d * 0.2 - Math.abs(k - 2) * d * 0.035, 0.003, { segs: 14 });
    g.mat('cast', LV.gilt, { rough: -0.4, emissive: 0.3 }); L.cyl(pc - w * 0.14, y + 0.007, qc, 0.012, 0.004, { segs: 8 });
    g.mat('paint', mixHex(LV.umber, LV.ivory, 0.55));
    for (let row = 0; row < 3; row++) for (let k = 0; k < 7; k++) {
      const u = pc + w * 0.08 + k * w * 0.055, v = qc + (row - 1) * d * 0.28;
      L.box(u - w * 0.02, y + 0.004, v - d * 0.07, u + w * 0.02, y + 0.006, v + d * 0.07, { faces: 'Y' }); free.push([u, v]);
    }
    for (let k = 0; k < 6; k++) free.push([pc - w * 0.44 + (k % 2) * w * 0.08, qc + (Math.floor(k / 2) - 1) * d * 0.28]);
    // pins in sold plots
    const n = Math.min(free.length - 3, pins);
    for (let k = 0; k < n; k++) {
      const f = free.splice(R.i(0, free.length - 1), 1)[0], hd = R.f(0, 1) < 0.15 ? LV.gilt : R.f(0, 1) < 0.5 ? LV.vermilion : LV.ivory;
      g.mat('cast', '#c8c8c0', { rough: -0.3 }); L.cyl(f[0], y + 0.004, f[1], 0.0025, 0.026, { segs: 4 });
      g.mat('glaze', hd, { rough: -0.4 }); L.ball(f[0], y + 0.032, f[1], 0.007, 0.007, 0.007, { segs: 6 });
    }
  });
  return free;
}

// A glass-topped case on legs or a plinth: body, rim, glass. Returns the paper height.
export function mapCase(L, pc, qc, w, d, o = {}) {
  const s = L.s, g = L.g, h = o.h || 0.92;
  L.solid(pc - w / 2 - 0.08, 0, qc - d / 2 - 0.08, pc + w / 2 + 0.08, h, qc + d / 2 + 0.08);
  s.furniture(() => {
    g.mat(o.mat || 'wood', o.body || LV.umber); L.box(pc - w / 2 - 0.08, 0.06, qc - d / 2 - 0.08, pc + w / 2 + 0.08, h - 0.12, qc + d / 2 + 0.08, { bevel: 0.02 });
    g.mat('felt', o.felt || LV.green); L.box(pc - w / 2 - 0.06, h - 0.12, qc - d / 2 - 0.06, pc + w / 2 + 0.06, h - 0.075, qc + d / 2 + 0.06);
    g.mat(o.mat || 'wood', o.body || LV.umber); L.box(pc - w / 2 - 0.08, h - 0.12, qc - d / 2 - 0.08, pc + w / 2 + 0.08, h - 0.06, qc - d / 2 - 0.05); L.box(pc - w / 2 - 0.08, h - 0.12, qc + d / 2 + 0.05, pc + w / 2 + 0.08, h - 0.06, qc + d / 2 + 0.08); L.box(pc - w / 2 - 0.08, h - 0.12, qc - d / 2 - 0.05, pc - w / 2 - 0.05, h - 0.06, qc + d / 2 + 0.05); L.box(pc + w / 2 + 0.05, h - 0.12, qc - d / 2 - 0.05, pc + w / 2 + 0.08, h - 0.06, qc + d / 2 + 0.05);
    g.mat('paint', o.plinth || LV.ink); L.box(pc - w / 2 - 0.05, 0, qc - d / 2 - 0.05, pc + w / 2 + 0.05, 0.06, qc + d / 2 + 0.05);
    g.mat('cast', LV.brass, { rough: -0.3 });
    L.box(pc - w / 2 - 0.09, h - 0.06, qc - d / 2 - 0.09, pc + w / 2 + 0.09, h, qc - d / 2 - 0.05); L.box(pc - w / 2 - 0.09, h - 0.06, qc + d / 2 + 0.05, pc + w / 2 + 0.09, h, qc + d / 2 + 0.09);
    L.box(pc - w / 2 - 0.09, h - 0.06, qc - d / 2 - 0.05, pc - w / 2 - 0.05, h, qc + d / 2 + 0.05); L.box(pc + w / 2 + 0.05, h - 0.06, qc - d / 2 - 0.05, pc + w / 2 + 0.09, h, qc + d / 2 + 0.05);
  });
  L.glass(pc - w / 2 - 0.05, h - 0.012, qc - d / 2 - 0.05, pc + w / 2 + 0.05, h - 0.006, qc + d / 2 + 0.05, { opacity: 0.1 });
  return h - 0.074;
}

// A rack of gift slips on a wall: pigeonholes, each with slips and a ribbon. F: a wallFrame; uc, y0 its bottom.
export function slipRack(L, F, uc, y0, w, rows, seed) {
  const s = L.s, g = L.g, cols = Math.max(4, Math.round(w / 0.2)), cw = w / cols, rh = 0.2, R = new Rng(seed ^ 0x7171);
  s.furniture(() => {
    g.mat('wood', mixHex(LV.umber, LV.ivory, 0.2));
    F.box(uc - w / 2 - 0.03, y0 - 0.03, 0, uc + w / 2 + 0.03, y0, 0.2); F.box(uc - w / 2 - 0.03, y0 + rows * rh, 0, uc + w / 2 + 0.03, y0 + rows * rh + 0.03, 0.22);
    F.box(uc - w / 2 - 0.03, y0, 0, uc + w / 2 + 0.03, y0 + rows * rh, 0.012);
    for (let k = 0; k <= cols; k++) F.box(uc - w / 2 + k * cw - 0.01, y0, 0, uc - w / 2 + k * cw + 0.01, y0 + rows * rh, 0.2);
    for (let r = 1; r < rows; r++) F.box(uc - w / 2, y0 + r * rh - 0.01, 0, uc + w / 2, y0 + r * rh + 0.01, 0.2);
  });
  s.detail(() => {
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      if (R.f(0, 1) < 0.15) continue;
      const u = uc - w / 2 + (k + 0.5) * cw, y = y0 + r * rh + 0.012, n = R.i(1, 4);
      g.mat('paper', LV.paper[(k + r) % LV.paper.length]);
      for (let j = 0; j < n; j++) F.box(u - cw * 0.36, y, 0.03 + j * 0.035, u + cw * 0.36, y + 0.12 - j * 0.01, 0.036 + j * 0.035);
      g.mat('weave', RIBBONS[(k * 3 + r + seed) % RIBBONS.length]); F.box(u - 0.008, y, 0.02, u + 0.008, y + 0.135, 0.04 + n * 0.035);
    }
  });
}

// Cards pinned to a wall in a loose block (thank-you cards, notes): F a wallFrame, uc the middle, y0..y1, n cards.
export function cardWall(L, F, uc, y0, y1, w, n, seed) {
  const s = L.s, g = L.g, R = new Rng(seed ^ 0x1e1e);
  s.detail(() => {
    g.mat('cast', LV.brass); F.box(uc - w / 2, y1 + 0.04, 0, uc + w / 2, y1 + 0.06, 0.02);
    for (let k = 0; k < n; k++) {
      const u = uc - w / 2 + R.f(0.08, w - 0.08), y = R.f(y0 + 0.08, y1 - 0.08), cw = R.f(0.09, 0.16), ch = R.f(0.07, 0.14), n0 = 0.005 + (k % 4) * 0.003;
      g.mat('paper', k % 5 === 0 ? RIBBONS[k % RIBBONS.length] : LV.paper[k % LV.paper.length]); F.box(u - cw / 2, y - ch / 2, n0, u + cw / 2, y + ch / 2, n0 + 0.004);
      g.mat('plain', LV.ink); F.box(u - cw * 0.35, y + ch * 0.1, n0 + 0.004, u + cw * 0.3, y + ch * 0.1 + 0.006, n0 + 0.005);
      g.mat('cast', LV.vermilion); F.box(u - 0.006, y + ch / 2 - 0.02, n0 + 0.004, u + 0.006, y + ch / 2 - 0.008, n0 + 0.012);
    }
  });
}
