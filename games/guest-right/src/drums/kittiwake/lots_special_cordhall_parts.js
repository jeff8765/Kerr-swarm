// Parts of the cord hall: a flyer lying face down in a harness (child or big aunt), an empty harness, the net tied off
// under a lane, the teacher's box, the warm-up mats, a pair of shoes. All drawn in the lot's (p, q).
import { KW } from './lots_special_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

// Map a body's own axes (a along the body, head first; b across, arms; y up) to the lot: along 'q' or 'p'.
function bodyMap(along, sgn) {
  return along === 'q' ? (p, q, a, b) => [p + b, q + a * sgn] : (p, q, a, b) => [p + a * sgn, q + b];
}

// A flyer prone in a harness at (p, yb, q), drawn into a mover's helper H (lot points). Cords run up to the hook at
// (p, hookY, q). o: { along: 'q' | 'p', sgn: +1 | -1 (which way the head points), k (size: 1 a child, 1.3 a big aunt),
// lining, top, skin, hair, legs, empty }
export function harnessFlyer(H, p, yb, q, hookY, o) {
  const G = H.G, k = o.k || 1, M = bodyMap(o.along || 'q', o.sgn || 1);
  const P = (a, y, b) => { const v = M(p, q, a * k, b * k); return [v[0], yb + y * k, v[1]]; };
  const at = (a, y, b) => { const v = P(a, y, b); return H.at(v[0], v[1], v[2]); };
  // the cords: from the hook to the harness at the chest and the hips, a spreader ring where they meet
  G.mat('weave', KW.cord, { rough: 0.2 });
  const top = P(0, 0.12, 0);
  const ring = [top[0], yb + 0.62 * k, top[2]];
  G.tube([H.at(p, hookY, q), H.at(ring[0], ring[1], ring[2])], 0.02, { segs: 5, caps: false });
  G.tube([H.at(ring[0], ring[1], ring[2]), at(0.16, 0.1, 0)], 0.01, { segs: 4, caps: false });
  G.tube([H.at(ring[0], ring[1], ring[2]), at(-0.2, 0.1, 0)], 0.01, { segs: 4, caps: false });
  G.mat('cast', '#9aa6b2', { rough: -0.3 }); { const r = H.at(ring[0], ring[1], ring[2]); G.ball(r[0], r[1], r[2], 0.03, 0.03, 0.03, { segs: 8, rings: 5 }); }
  { const hk = H.at(p, hookY, q); G.mat('cast', KW.wingtip); G.box(hk[0] - 0.04, hk[1] - 0.08, hk[2] - 0.04, hk[0] + 0.04, hk[1] + 0.02, hk[2] + 0.04); }
  // the harness: two bands round the body and a seat strap, in webbing
  G.mat('weave', o.empty ? KW.cord : mixHex(KW.cord, KW.red, 0.25));
  const band = (a, w, hh) => { const c0 = at(a - 0.03, -hh, -w), c1 = at(a + 0.03, hh, w); G.box(Math.min(c0[0], c1[0]), Math.min(c0[1], c1[1]), Math.min(c0[2], c1[2]), Math.max(c0[0], c1[0]), Math.max(c0[1], c1[1]), Math.max(c0[2], c1[2])); };
  if (o.empty) { band(0.12, 0.17, 0.12); band(-0.2, 0.17, 0.12); G.mat('weave', KW.red); band(-0.04, 0.05, 0.13); return; }
  band(0.1, 0.165, 0.125); band(-0.18, 0.165, 0.125);
  // the body: a torso, a head, legs; sleeves spread from wrist to hip, grey on top and the lining under
  const ball = (a, y, b, ra, ry, rb, tint, mat) => { const c = at(a, y, b), alongQ = (o.along || 'q') === 'q'; G.mat(mat || 'knit', tint); G.ball(c[0], c[1], c[2], (alongQ ? rb : ra) * k, ry * k, (alongQ ? ra : rb) * k, { segs: 10, rings: 7 }); };
  ball(0, 0, 0, 0.29, 0.11, 0.15, o.top || KW.slate);
  ball(0.43, 0.03, 0, 0.1, 0.1, 0.09, o.skin || '#a8754f', 'plain');
  ball(0.46, 0.08, 0, 0.09, 0.07, 0.085, o.hair || '#2a1c14', 'plain');
  G.mat('weave', o.legs || KW.charcoal);
  for (const b of [-0.07, 0.07]) G.tube([at(-0.22, -0.01, b), at(-0.55, -0.03, b * 1.25), at(-0.82, -0.02, b * 1.3)], [0.06 * k, 0.05 * k, 0.045 * k], { segs: 6 });
  G.mat('plain', '#3a3330'); for (const b of [-0.09, 0.09]) { const c = at(-0.86, -0.02, b); G.ball(c[0], c[1], c[2], 0.05 * k, 0.04 * k, 0.05 * k, { segs: 6, rings: 4 }); }
  for (const sg of [-1, 1]) {
    G.mat('weave', KW.slate, { rough: 0.1 });
    G.tube([at(0.17, 0.03, sg * 0.13), at(0.2, 0.04, sg * 0.45), at(0.19, 0.03, sg * 0.72)], 0.04 * k, { segs: 6 });
    const q4 = [at(0.19, 0.035, sg * 0.14), at(0.2, 0.04, sg * 0.72), at(0.02, 0.035, sg * 0.74), at(-0.27, 0.03, sg * 0.16)];
    G.quad(q4[0], q4[1], q4[2], q4[3], { double: true });
    G.mat('weave', o.lining || KW.kingfisher, { rough: 0.05 });
    const u4 = [at(0.19, 0.022, sg * 0.14), at(0.2, 0.027, sg * 0.72), at(0.02, 0.022, sg * 0.74), at(-0.27, 0.018, sg * 0.16)];
    G.quad(u4[0], u4[1], u4[2], u4[3], { double: true });
    G.mat('plain', o.skin || '#a8754f'); { const c = at(0.2, 0.03, sg * 0.78); G.ball(c[0], c[1], c[2], 0.045 * k, 0.035 * k, 0.045 * k, { segs: 6, rings: 4 }); }
  }
}

// The net under a lane: posts along both sides, a top rope, and the mesh tied off at y. Box [p0, q0, p1, q1].
export function laneNet(L, p0, q0, p1, q1, y, o = {}) {
  const s = L.s, g = L.g, step = o.step || 0.22, cord = o.cord || KW.cord;
  s.furniture(() => {
    g.mat('cast', o.post || KW.wingtip, { rough: -0.1 });
    const nq = Math.max(2, Math.round((q1 - q0) / 3.6)), np = Math.max(1, Math.round((p1 - p0) / 3.6));
    for (let i = 0; i <= nq; i++) for (const p of [p0, p1]) { const q = q0 + (q1 - q0) * i / nq; L.box(p - 0.04, 0, q - 0.04, p + 0.04, y + 0.25, q + 0.04, { bevel: 0.01 }); }
    for (let i = 1; i < np; i++) for (const q of [q0, q1]) { const p = p0 + (p1 - p0) * i / np; L.box(p - 0.04, 0, q - 0.04, p + 0.04, y + 0.25, q + 0.04, { bevel: 0.01 }); }
    g.mat('weave', cord); L.box(p0 - 0.03, y + 0.2, q0 - 0.03, p1 + 0.03, y + 0.24, q0 + 0.03); L.box(p0 - 0.03, y + 0.2, q1 - 0.03, p1 + 0.03, y + 0.24, q1 + 0.03);
    L.box(p0 - 0.03, y + 0.2, q0, p0 + 0.03, y + 0.24, q1); L.box(p1 - 0.03, y + 0.2, q0, p1 + 0.03, y + 0.24, q1);
  });
  s.deco(() => {
    // the mesh sags a little toward the middle: lines both ways, each a flat strip seen from above and below
    g.mat('weave', cord, { rough: 0.3 });
    const sag = (p, q) => { const u = (p - p0) / (p1 - p0), v = (q - q0) / (q1 - q0); return y - 0.18 * Math.sin(Math.PI * u) * Math.min(1, Math.sin(Math.PI * v) * 3); };
    for (let p = p0; p <= p1 + 1e-6; p += step) { const pts = []; for (let q = q0; q <= q1 + 1e-6; q += 1.2) pts.push([p, sag(p, q), q]); pts.push([p, sag(p, q1), q1]); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; L.quad([a[0] - 0.014, a[1], a[2]], [a[0] + 0.014, a[1], a[2]], [b[0] + 0.014, b[1], b[2]], [b[0] - 0.014, b[1], b[2]], { double: true }); } }
    for (let q = q0; q <= q1 + 1e-6; q += step) { const pts = []; for (let p = p0; p <= p1 + 1e-6; p += 0.6) pts.push([p, sag(p, q), q]); pts.push([p1, sag(p1, q), q]); for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; L.quad([a[0], a[1], a[2] - 0.014], [b[0], b[1], b[2] - 0.014], [b[0], b[1], b[2] + 0.014], [a[0], a[1], a[2] + 0.014], { double: true }); } }
  });
}

// The teacher's box: a platform at the head of a lane with a rail, steps, and a slate stand. Centre (p, q), facing +q.
export function teacherBox(L, p, q, w, d, h, tint, dir) {
  const s = L.s, g = L.g, sg = dir || 1, q0 = q - d / 2, q1 = q + d / 2;
  L.block(p - w / 2, 0, q0, p + w / 2, h, q1, 'wood', KW.ash, { bevel: 0.02 });
  s.structure(() => {
    g.mat('paint', tint); L.box(p - w / 2 - 0.01, 0, q0 - 0.01, p + w / 2 + 0.01, 0.28, q1 + 0.01);
    g.mat('rush', shadeHex(KW.ash, 0.85)); L.box(p - w / 2 + 0.1, h, q0 + 0.1, p + w / 2 - 0.1, h + 0.012, q1 - 0.1, { faces: 'Y' });
  });
  // steps up the back, a rail on three sides
  const sq = sg > 0 ? q0 : q1, nst = Math.max(3, Math.round(h / 0.2));
  for (let i = 0; i < nst; i++) { const y1 = h * (i + 1) / (nst + 1), dq = 0.28 * (nst - i); L.block(p - 0.5, 0, Math.min(sq, sq - sg * dq), p + 0.5, y1, Math.max(sq, sq - sg * dq) , 'wood', shadeHex(KW.ash, 0.92 - i * 0.02), { bevel: 0.01, cast: false }); }
  s.furniture(() => {
    g.mat('cast', KW.wingtip, { rough: -0.2 });
    const fq = sg > 0 ? q1 : q0, rh = h + 1.0;
    L.tube([[p - w / 2 + 0.05, rh, sq], [p - w / 2 + 0.05, rh, fq], [p + w / 2 - 0.05, rh, fq], [p + w / 2 - 0.05, rh, sq]], 0.025, { segs: 6 });
    for (const pp of [p - w / 2 + 0.05, p + w / 2 - 0.05]) for (const qq of [sq + sg * 0.1, fq]) L.tube([[pp, h, qq], [pp, rh, qq]], 0.022, { segs: 6 });
    g.mat('paint', KW.red); L.box(p - w / 2 + 0.05, rh - 0.32, fq - 0.012, p + w / 2 - 0.05, rh - 0.2, fq + 0.012);
  });
}

// A pair of shoes tied by their laces, on the floor under a bench. Points (p, q), facing the angle a.
export function shoePair(L, p, q, a, c1, c2) {
  const g = L.g; L.at(p, 0, q, a, (G) => {
    for (const x of [-0.06, 0.06]) { G.mat('cane', c1); G.box(x - 0.045, 0, -0.11, x + 0.045, 0.06, 0.11, { bevel: 0.025 }); G.mat('plain', c2); G.box(x - 0.046, 0, -0.112, x + 0.046, 0.018, 0.112); }
    G.mat('weave', KW.cord); G.tube([[-0.06, 0.06, 0.02], [0, 0.12, 0.03], [0.06, 0.06, 0.02]], 0.005, { segs: 3 });
  });
  void g;
}

// A coil of cord on the floor or a peg, centre (p, y, q).
export function coil(L, p, y, q, r, tint) {
  const g = L.g; g.mat('weave', tint || KW.cord);
  for (let i = 0; i < 5; i++) L.lathe(p, q, [[r - 0.012 + i * 0.004, y + i * 0.022], [r + 0.012 + i * 0.004, y + i * 0.022 + 0.02]], { segs: 18 });
}
