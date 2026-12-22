// The machines of special.feltmill, drawn in the lot's (p, q): bales, the carding machine, the needle loom, the
// press and wash trough, a drying sheet and its tray, roll racks, the cutting table, the tea trolley and the yardage
// counter. Every roller lies with its axle along q, the drum's axis (content/drums/sloe.md, section 5).
import { SL, mover, rollQ, arcQ, digitBars } from './lots_special_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

// Fibre bales in stacks of one to three, two straps each, in the fibre colours.
export function bales(L, p0, q0, p1, q1, cols, r) {
  const g = L.g;
  L.s.furniture(() => {
    for (let p = p0; p + 1.15 <= p1; p += 1.3) for (let q = q0; q + 0.88 <= q1; q += 1.02) {
      const n = r.i(1, 3);
      for (let k = 0; k < n; k++) {
        const y0 = k * 0.81, jp = r.f(-0.07, 0.07), jq = r.f(-0.05, 0.05), c = cols[r.i(0, cols.length - 1)];
        g.mat('weave', c); L.box(p + jp, y0, q + jq, p + 1.15 + jp, y0 + 0.8, q + 0.88 + jq, { bevel: 0.05 });
        g.mat('brushed', '#8e9294'); for (const sp of [0.3, 0.85]) L.box(p + jp + sp - 0.02, y0 - 0.004, q + jq - 0.008, p + jp + sp + 0.02, y0 + 0.804, q + 0.888 + jq);
      }
    }
  });
  L.solid(p0, 0, q0, p1, 2.4, q1);
}

// A carding machine running along p from p0 (the feed) to p1 (the delivery), centred on qc, 2 m wide.
// flip: feed at p1 instead. Returns { cyl, doff } (movers) and where its delivery end and its frame stand.
export function carding(L, p0, p1, qc, o) {
  const g = L.g, flip = !!o.flip, hw = 0.95, R = 0.62, Rd = 0.36, cy = 1.15, dy = 0.84;
  const at = (u) => (flip ? p1 - u : p0 + u), len = p1 - p0;
  const pc = at(len * 0.45), pd = at(len * 0.45 + R + Rd + 0.06), pf = at(0.25), pe = at(len - 0.35);
  const lo = Math.min, hi = Math.max;
  L.s.furniture(() => {
    g.mat('paint', o.frame, { rough: -0.1 });
    for (const sg of [-1, 1]) {
      const q = qc + sg * hw;
      L.box(p0, 0, q - 0.07, p1, 0.32, q + 0.07, { bevel: 0.01 });
      L.box(pc - 0.95, 0.32, q - 0.05, pc + 0.95, cy - 0.12, q + 0.05, { bevel: 0.01 });
      L.box(pc - 0.08, cy - 0.12, q + sg * 0.05, pc + 0.08, cy + 0.08, q + sg * 0.16);
      L.box(pd - Rd - 0.16, 0.32, q - 0.05, pd + Rd + 0.16, 1.24, q + 0.05, { bevel: 0.01 });
      L.box(pf - 0.06, 0.32, q - 0.05, pf + 0.06, 1.0, q + 0.05);
      L.box(pe - 0.06, 0.32, q - 0.05, pe + 0.06, 0.96, q + 0.05);
    }
    // the hood over the cylinder and the cheek plates' brass oilers
    g.mat('paint', shadeHex(o.frame, 1.3)); arcQ(L, pc, cy, R + 0.16, Math.PI * 0.3, Math.PI * 0.7, qc - hw + 0.04, qc + hw - 0.04, 5);
    g.mat('cast', SL.brass, { rough: -0.2 }); for (const sg of [-1, 1]) L.box(pc - 0.05, cy - 0.05, qc + sg * (hw + 0.05) - 0.03, pc + 0.05, cy + 0.05, qc + sg * (hw + 0.05) + 0.03);
    // three small workers riding on the cylinder, still
    g.mat('brushed', '#9a9c98');
    for (const a of [0.32, 0.5, 0.68]) rollQ(L, pc + Math.cos(Math.PI * a) * (R + 0.02), cy + Math.sin(Math.PI * a) * (R + 0.02), qc - hw + 0.1, qc + hw - 0.1, 0.07, 8);
    // the feed: a sloping apron with the fibre lap on it, and the lap roll
    const pin = flip ? pc + R + 0.04 : pc - R - 0.04; g.mat('felt', o.fibre); L.box(lo(pf, pin), 0.94, qc - 0.82, hi(pf, pin), 1.0, qc + 0.82);
    rollQ(L, at(0.55), 1.22, qc - 0.8, qc + 0.8, 0.24, 12);
    g.mat('wood', SL.bark); L.box(lo(at(0.1), at(1.0)), 0.82, qc - 0.9, hi(at(0.1), at(1.0)), 0.9, qc + 0.9);
    // the web off the doffer to the condenser, and the sliver into its can
    g.mat('felt', mixHex(o.fibre, '#f2f0e8', 0.75)); L.box(lo(pd, pe), dy - 0.02, qc - 0.86, hi(pd, pe), dy - 0.005, qc + 0.86, { faces: 'yY' });
    g.mat('brushed', '#9a9c98'); rollQ(L, pe, 0.86, qc - 0.9, qc + 0.9, 0.09, 10);
    g.mat('paint', SL.bloom); L.cyl(at(len + 0.0) + (flip ? 0.25 : -0.25), 0, qc + 1.25, 0.28, 0.9, { segs: 12 });
    g.mat('felt', mixHex(o.fibre, '#f2f0e8', 0.6)); L.cyl(at(len) + (flip ? 0.25 : -0.25), 0.9, qc + 1.25, 0.22, 0.05, { segs: 12 });
  });
  L.solid(p0, 0, qc - hw - 0.1, p1, 1.8, qc + hw + 0.1);
  const spokes = (H, p, y, r, q0, q1, mat, tint, accent) => {
    H.G.mat(mat, tint, { rough: -0.15 }); H.roller(p, y, q0, q1, r, 18);
    // the drive wheels outside the cheeks: a rim, six spokes, one spoke painted so the turning reads from the side
    const qa = q0 - 0.2, qb = q1 + 0.2;
    H.G.mat('paint', SL.black);
    H.tube([[p, y, qa - 0.03], [p, y, qb + 0.03]], 0.035, { segs: 6 });
    for (const q of [qa, qb]) {
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; H.tube([[p, y, q], [p + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86, q]], Math.max(0.018, r * 0.05), { segs: 5 }); }
      const rim = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2; rim.push([p + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, q]); }
      H.tube(rim, Math.max(0.02, r * 0.06), { segs: 5 });
    }
    H.G.mat('paint', accent); for (const q of [qa, qb]) H.tube([[p, y, q + (q < q0 ? -0.012 : 0.012)], [p + r * 0.86, y, q + (q < q0 ? -0.012 : 0.012)]], Math.max(0.024, r * 0.07), { segs: 5 });
  };
  const cyl = mover(L, [pc, cy, qc], (H) => {
    spokes(H, pc, cy, R, qc - hw + 0.1, qc + hw - 0.1, 'brushed', '#b4b6b0', SL.red);
    H.G.mat('cast', '#6a6e6c'); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, x = pc + Math.cos(a) * (R + 0.005), yy = cy + Math.sin(a) * (R + 0.005); H.box(x - 0.012, yy - 0.012, qc - hw + 0.12, x + 0.012, yy + 0.012, qc + hw - 0.12); }
  }, { radius: 1.2, far: 45 });
  const doff = mover(L, [pd, dy, qc], (H) => { spokes(H, pd, dy, Rd, qc - hw + 0.12, qc + hw - 0.12, 'brushed', '#a8aaa4', SL.brass); }, { radius: 1.0, far: 40 });
  return { cyl, doff, pc, pd, pe, pf, hw };
}

// A needle loom along p from p0 to p1 at qc: posts, a crank housing, the bed, the batt going through. Returns the
// needle board's mover (it goes up and down 0.05 m some five times a second while the loom runs).
export function needleLoom(L, p0, p1, qc, o) {
  const g = L.g, hw = 0.95, pm = (p0 + p1) / 2;
  L.s.furniture(() => {
    g.mat('paint', o.frame, { rough: -0.1 });
    for (const p of [p0 + 0.12, p1 - 0.24]) for (const sg of [-1, 1]) L.box(p, 0, qc + sg * hw - 0.08, p + 0.12, 2.5, qc + sg * hw + 0.08, { bevel: 0.01 });
    L.box(p0 + 0.05, 2.25, qc - hw - 0.12, p1 - 0.05, 2.55, qc + hw + 0.12, { bevel: 0.02 });
    g.mat('paint', shadeHex(o.frame, 1.3)); L.box(pm - 0.7, 2.55, qc - 0.55, pm + 0.7, 3.05, qc + 0.55, { bevel: 0.04 });
    g.mat('cast', SL.brass, { rough: -0.2 }); rollQ(L, pm, 2.8, qc - 0.62, qc + 0.62, 0.16, 12);
    g.mat('brushed', '#9ea09c'); L.box(p0 + 0.3, 0.84, qc - 0.88, p1 - 0.3, 0.9, qc + 0.88, { bevel: 0.01 });
    g.mat('grille', '#8a8e90'); L.box(p0 + 0.35, 1.06, qc - 0.86, p1 - 0.35, 1.075, qc + 0.86);
    // the batt: thick coming in, needled thin going out
    g.mat('felt', o.fibre); L.box(o.flip ? pm : p0 + 0.05, 0.9, qc - 0.8, o.flip ? p1 - 0.05 : pm, 0.99, qc + 0.8);
    g.mat('felt', shadeHex(o.fibre, 0.85)); L.box(o.flip ? p0 + 0.05 : pm, 0.9, qc - 0.8, o.flip ? pm : p1 - 0.05, 0.94, qc + 0.8);
    g.mat('brushed', '#9a9c98'); for (const p of [p0 + 0.2, p1 - 0.2]) rollQ(L, p, 0.97, qc - 0.9, qc + 0.9, 0.08, 10);
    g.mat('paint', SL.black); L.box(p0 + 0.3, 0, qc - 0.7, p1 - 0.3, 0.84, qc + 0.7);
  });
  L.solid(p0, 0, qc - hw - 0.12, p1, 2.6, qc + hw + 0.12);
  return mover(L, [pm, 1.4, qc], (H) => {
    H.G.mat('paint', o.board || SL.bloom, { rough: -0.1 }); H.box(p0 + 0.35, 1.32, qc - 0.86, p1 - 0.35, 1.55, qc + 0.86, { bevel: 0.01 });
    H.G.mat('grille', '#c8ccd0'); H.box(p0 + 0.4, 1.1, qc - 0.82, p1 - 0.4, 1.32, qc - 0.8); H.box(p0 + 0.4, 1.1, qc + 0.8, p1 - 0.4, 1.32, qc + 0.82); H.box(p0 + 0.4, 1.1, qc - 0.01, p1 - 0.4, 1.32, qc + 0.01);
    H.G.mat('brushed', '#a8aaa4'); for (const p of [p0 + 0.5, pm, p1 - 0.5]) H.box(p - 0.04, 1.55, qc - 0.05, p + 0.04, 2.3, qc + 0.05);
  }, { radius: 2.4, far: 45 });
}

// The press: two rollers one over the other on a frame, the felt through them. Returns [lower, upper] movers.
export function press(L, pc, qc, hw, o) {
  const g = L.g, R = 0.4;
  L.s.furniture(() => {
    g.mat('paint', o.frame, { rough: -0.1 });
    for (const sg of [-1, 1]) { const q = qc + sg * (hw + 0.16); L.box(pc - 0.55, 0, q - 0.09, pc + 0.55, 2.5, q + 0.09, { bevel: 0.02 }); }
    L.box(pc - 0.6, 2.5, qc - hw - 0.3, pc + 0.6, 2.8, qc + hw + 0.3, { bevel: 0.02 });
    g.mat('cast', SL.brass, { rough: -0.2 }); for (const sg of [-1, 1]) rollQ(L, pc, 2.62, qc + sg * (hw + 0.3), qc + sg * (hw + 0.42), 0.18, 12);
    g.mat('felt', o.felt); L.box(pc - 2.6, 1.3, qc - hw + 0.1, pc - 0.35, 1.36, qc + hw - 0.1); L.box(pc + 0.35, 1.32, qc - hw + 0.1, pc + 2.2, 1.355, qc + hw - 0.1);
    g.mat('wood', SL.bark); L.box(pc - 2.6, 0, qc - hw, pc - 2.4, 1.3, qc + hw); L.box(pc + 2.0, 0, qc - hw, pc + 2.2, 1.32, qc + hw);
  });
  L.solid(pc - 2.6, 0, qc - hw - 0.3, pc + 2.2, 2.8, qc + hw + 0.3);
  const one = (y, t, acc) => mover(L, [pc, y, qc], (H) => {
    H.G.mat('brushed', t, { rough: -0.25 }); H.roller(pc, y, qc - hw, qc + hw, R, 20);
    H.G.mat('paint', acc); for (const q of [qc - hw - 0.02, qc + hw + 0.02]) { H.tube([[pc, y, q], [pc + R * 0.9, y, q]], 0.04, { segs: 5 }); H.tube([[pc, y, q], [pc - R * 0.9, y, q]], 0.04, { segs: 5 }); }
  }, { radius: 1.4, far: 45 });
  return [one(1.33 - R - 0.02, '#a8aaa4', SL.red), one(1.33 + R + 0.02, '#b8bab4', SL.brass)];
}

// The wash trough: a steel tank of grey water with a felt sheet folded over its lip.
export function trough(L, p0, p1, qc, o) {
  const g = L.g, hw = 0.9;
  L.s.furniture(() => {
    g.mat('brushed', '#8e9294', { rough: -0.2 }); L.box(p0, 0, qc - hw, p1, 0.85, qc + hw, { bevel: 0.03 });
    g.mat('plain', '#4e5c60', { rough: -0.45 }); L.box(p0 + 0.08, 0.78, qc - hw + 0.08, p1 - 0.08, 0.8, qc + hw - 0.08, { faces: 'Y' });
    g.mat('felt', o.felt, { sway: 0.1 }); L.sheet([p0 + 0.4, 0.86, qc - hw + 0.1], [p0 + 0.4, 0.86, qc + hw - 0.1], [p0 + 0.9, 0.3, qc + hw - 0.1], [p0 + 0.9, 0.3, qc - hw + 0.1], { nu: 2, nv: 2 });
    g.mat('brushed', '#7a7e80'); L.tube([[p1 - 0.2, 0.85, qc], [p1 - 0.2, 1.7, qc], [p1 - 0.7, 1.7, qc], [p1 - 0.7, 1.4, qc]], 0.03, { segs: 6 });
  });
  L.solid(p0, 0, qc - hw, p1, 0.9, qc + hw);
}

// One drying sheet: hung from a clamp bar on a rail along q at plane p, from yTop down 6 m; its drip tray on the
// floor set `off` metres along p (the anti side).
export function loftSheet(L, p, q0, q1, col, yTop, off) {
  const g = L.g, yBot = yTop - 6.0;
  g.mat('felt', col, { sway: 0.12 }); L.sheet([p, yTop - 0.04, q0], [p, yTop - 0.04, q1], [p, yBot, q1], [p, yBot, q0], { nu: 3, nv: 4, ripple: 0.015 });
  g.mat('cast', SL.black); L.box(p - 0.035, yTop - 0.08, q0 - 0.05, p + 0.035, yTop + 0.02, q1 + 0.05);
  g.mat('brushed', '#9a9c98'); L.box(p + off - 0.18, 0, q0 + 0.05, p + off + 0.18, 0.09, q1 - 0.05, { bevel: 0.01 });
  g.mat('plain', '#5a686a', { rough: -0.4 }); L.box(p + off - 0.15, 0.07, q0 + 0.08, p + off + 0.15, 0.072, q1 - 0.08, { faces: 'Y' });
}

// Racks of finished rolls, two tiers, each roll on the rack with its core showing.
export function rollRack(L, p0, p1, q0, q1, cols, r) {
  const g = L.g, n = Math.max(2, Math.floor((p1 - p0) / 0.7));
  L.s.furniture(() => {
    g.mat('paint', SL.black); for (const p of [p0, p1]) for (const q of [q0, q1]) L.box(p - 0.04, 0, q - 0.04, p + 0.04, 1.75, q + 0.04);
    for (const y of [0.25, 1.05]) for (const q of [q0, q1]) L.box(p0, y - 0.04, q - 0.04, p1, y, q + 0.04);
    for (let t = 0; t < 2; t++) for (let k = 0; k < n; k++) {
      if (r.chance(0.12)) continue;
      const p = p0 + (p1 - p0) * (k + 0.5) / n, rr = r.f(0.24, 0.31), y = (t ? 1.05 : 0.25) + rr;
      g.mat('felt', cols[r.i(0, cols.length - 1)]); rollQ(L, p, y, q0 - 0.08, q1 + 0.08, rr, 12);
      g.mat('wood', '#b8a07a'); rollQ(L, p, y, q0 - 0.12, q1 + 0.12, 0.05, 6);
    }
  });
  L.solid(p0 - 0.1, 0, q0 - 0.15, p1 + 0.1, 1.8, q1 + 0.15);
}

// The cutting table along p: a felt sheet unrolled on it, a brass rule let into the edge, shears.
export function cuttingTable(L, p0, p1, qc, col) {
  const g = L.g;
  L.s.furniture(() => {
    g.mat('wood', SL.bark, { rough: -0.05 }); L.box(p0, 0.86, qc - 0.75, p1, 0.92, qc + 0.75, { bevel: 0.01 });
    for (const p of [p0 + 0.1, p1 - 0.18]) for (const sg of [-1, 1]) L.box(p, 0, qc + sg * 0.65 - 0.04, p + 0.08, 0.86, qc + sg * 0.65 + 0.04);
    g.mat('cast', SL.brass, { rough: -0.25 }); L.box(p0 + 0.05, 0.92, qc - 0.76, p1 - 0.05, 0.925, qc - 0.7);
    g.mat('felt', col); L.box(p0 + 0.3, 0.92, qc - 0.6, p1 - 1.0, 0.94, qc + 0.6); rollQ(L, p1 - 0.75, 1.15, qc - 0.62, qc + 0.62, 0.22, 12);
    g.mat('brushed', '#c8ccd0'); L.box(p0 + 1.2, 0.94, qc + 0.1, p0 + 1.6, 0.955, qc + 0.16); L.box(p0 + 1.2, 0.94, qc + 0.2, p0 + 1.6, 0.955, qc + 0.26);
  });
  L.solid(p0, 0, qc - 0.78, p1, 0.95, qc + 0.78);
}

// The tea trolley: two shelves, an urn, cups in felt sleeves, the tally slate on its end.
export function teaTrolley(L, p, q, a) {
  const g = L.g;
  L.s.furniture(() => L.at(p, 0, q, a, () => {
    g.mat('paint', SL.bloom); g.box(-0.45, 0.25, -0.3, 0.45, 0.28, 0.3); g.box(-0.45, 0.82, -0.3, 0.45, 0.85, 0.3);
    g.mat('cast', SL.black); for (const x of [-0.42, 0.42]) for (const z of [-0.27, 0.27]) g.box(x - 0.015, 0.06, z - 0.015, x + 0.015, 0.85, z + 0.015);
    for (const x of [-0.38, 0.38]) for (const z of [-0.24, 0.24]) g.cyl(x, 0, z, 0.06, 0.03, { segs: 8 });
    g.mat('brushed', '#b8bab4', { rough: -0.25 }); g.cyl(-0.18, 0.85, 0, 0.16, 0.42, { segs: 12 }); g.cyl(-0.18, 1.27, 0, 0.08, 0.05, { segs: 10 });
    g.mat('felt', SL.moss); for (let k = 0; k < 4; k++) g.cyl(0.12 + (k % 2) * 0.14, 0.85, -0.1 + Math.floor(k / 2) * 0.18, 0.04, 0.09, { segs: 8 });
    g.mat('slate', SL.slate); g.box(0.46, 0.35, -0.22, 0.48, 0.75, 0.22);
  }));
  L.solid(p - 0.5, 0, q - 0.5, p + 0.5, 1.0, q + 0.5);
}

// The yardage counter: three wheels of ten faces on an axle along q, read from the side the normal `face` points
// (+1: +p, -1: -p). Returns set(n): turns the wheels to show n (000 to 999).
export function yardCounter(L, p, y, q, face, rq, o) {
  const g = L.g, R = 0.2, w = 0.15, gap = 0.03, phr = face > 0 ? 0 : Math.PI;
  L.s.furniture(() => {
    g.mat('paint', o.frame || SL.black); L.box(p - face * 0.06 - 0.06, y - R - 0.08, q - 1.5 * (w + gap) - 0.06, p - face * 0.06 + 0.06, y + R + 0.08, q + 1.5 * (w + gap) + 0.06, { bevel: 0.01 });
    g.mat('cast', SL.brass, { rough: -0.2 }); L.box(p + face * (R * 0.98) - 0.01, y + R * 0.36, q - 1.5 * (w + gap) - 0.04, p + face * (R * 0.98) + 0.01, y + R * 0.4, q + 1.5 * (w + gap) + 0.04);
    L.box(p + face * (R * 0.98) - 0.01, y - R * 0.4, q - 1.5 * (w + gap) - 0.04, p + face * (R * 0.98) + 0.01, y - R * 0.36, q + 1.5 * (w + gap) + 0.04);
  });
  const wheels = [];
  for (let k = 0; k < 3; k++) {
    // digit k=0 is the hundreds; for a reader, left to right is the way rq says (+1: +q is to the right)
    const qc = q + rq * (k - 1) * (w + gap);
    wheels.push(mover(L, [p, y, qc], (H) => {
      H.G.mat('paint', '#e8e4d6'); H.roller(p, y, qc - w / 2, qc + w / 2, R, 10);
      H.G.mat('paint', SL.black);
      for (let d = 0; d < 10; d++) {
        const ph = phr - d * Math.PI / 5, n = [Math.cos(ph), Math.sin(ph)], up = [-Math.sin(ph - phr), Math.cos(ph - phr)];
        const rf = R * Math.cos(Math.PI / 10) + 0.004, sz = 0.06;
        const pt = (u, v) => { const du = (u - 0.5) * sz * 0.9, dv = (v - 1) * sz; return [p + n[0] * rf + up[0] * dv, y + n[1] * rf + up[1] * dv, qc + rq * du]; };
        for (const b of digitBars(d, 0.24)) H.quad(pt(b[0], b[1]), pt(b[2], b[1]), pt(b[2], b[3]), pt(b[0], b[3]), { double: true });
      }
    }, { radius: 0.4, far: 25 }));
  }
  const cur = [0, 0, 0];
  return {
    set(n, k) {
      const v = Math.max(0, Math.floor(n)), ds = [Math.floor(v / 100), Math.floor(v / 10), v];
      for (let i = 0; i < 3; i++) { const t = ds[i] + (i === 2 && k ? k : 0); cur[i] += (t - cur[i]) * 0.25; if (Math.abs(t - cur[i]) < 0.01) cur[i] = t; if (wheels[i]) wheels[i].roll(cur[i] * Math.PI / 5); }
    },
  };
}
