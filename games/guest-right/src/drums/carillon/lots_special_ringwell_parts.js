// special.ringwell: the parts (content/drums/carillon.md, section 5). The ring and its frame, the ropes, the well over
// the ringing floor, tiered benches, the rope room, the learners' dumb bell, peal boards, and the rows the bells ring.
// Everything in the lot's (p, q) through the quiet kit's `local`; q runs along the drum's axis, so every wheel turns
// in a (q, y) plane and every bell swings fore and aft.
import { mover, CR } from './lots_special_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

// Heights: the low rooms' ceiling, the well's ceiling, the frame's sills and top, the bells' pivots, the guide ring.
export const RW = { H: 3.4, HT: 7.0, F0: 5.2, F1: 6.8, PY: 6.0, GR: 3.7, WH: 6.5, FH: 6.0 };

// The ring: treble 0.45 m to tenor 0.8 m across the mouth, F major descending (tenor F4), weight as the cube of size.
export function ringOf(nb) {
  const notes = nb === 8 ? [77, 76, 74, 72, 70, 69, 67, 65] : [74, 72, 70, 69, 67, 65];
  return notes.map((note, i) => {
    const d = 0.45 + 0.35 * i / (nb - 1);
    return { i, note, d, h: d * 0.78, rw: 0.4 + 0.36 * d, kg: Math.round(2000 * Math.pow(d / 1.5, 3) / 5) * 5 };
  });
}
// Where each bell hangs: ropes in a circle round (pc, qc), treble toward the front; each bell outward of its wheel.
export function ringPlan(nb, pc, qc) {
  // eight: the ropes keep a 2.35 m circle but the wheels sit wider (3.1 m) so the pits clear; the upper ropes lean in
  const RR = nb === 8 ? 2.35 : 2.0, RW8 = nb === 8 ? 3.1 : RR, a0 = -Math.PI / 2 + (nb === 8 ? Math.PI / 8 : 0);
  return ringOf(nb).map((b, k) => {
    const a = a0 + k * 2 * Math.PI / nb, rp = pc + RR * Math.cos(a), rq = qc + RR * Math.sin(a), wp = pc + RW8 * Math.cos(a), wq = qc + RW8 * Math.sin(a);
    const sP = Math.abs(rp - pc) < 0.3 ? 1 : Math.sign(rp - pc), sQ = Math.abs(rq - qc) < 0.3 ? 1 : Math.sign(rq - qc);
    const R = b.d / 2;
    return Object.assign({}, b, { a, RR, rp, rq, wp, wq, sP, sQ, R, pp: wp + sP * (R + 0.16), pq: wq + sQ * b.rw,
      stand: [pc + (RR + 0.6) * Math.cos(a), qc + (RR + 0.6) * Math.sin(a)] });
  });
}

// A bell drawn mouth down about its pivot (pp, py, pq), its wheel in the (q, y) plane at p = pp - sP (R + 0.16).
// Inside a mover's draw (H: lot points). o: { bronze, wood, felt }
export function drawBell(H, b, py, o) {
  const R = b.R, h = b.h, y1 = py - 0.1, y0 = y1 - h, pp = b.pp, pq = b.pq;
  H.mat('cast', o.bronze || CR.bronze, { rough: -0.25 });
  H.lathe(pp, pq, [[R * 0.97, y0], [R, y0 + 0.03 * h], [R * 0.95, y0 + 0.1 * h], [R * 0.78, y0 + 0.35 * h], [R * 0.64, y0 + 0.65 * h], [R * 0.6, y0 + 0.88 * h], [R * 0.48, y0 + 0.97 * h], [R * 0.28, y0 + h], [0, y0 + h]], { segs: 14, capBottom: false });
  H.mat('cast', shadeHex(o.bronze || CR.bronze, 0.45));
  H.lathe(pp, pq, [[0, y0 + 0.86 * h], [R * 0.5, y0 + 0.82 * h], [R * 0.58, y0 + 0.6 * h], [R * 0.72, y0 + 0.3 * h], [R * 0.88, y0 + 0.05 * h], [R * 0.94, y0]], { segs: 14, capBottom: false, capTop: false });
  // the clapper, felt on its ball (half-muffled: the backstroke lands on felt)
  H.mat('cast', '#3a3530'); H.box(pp - 0.014, y0 + 0.16 * h, pq - 0.014, pp + 0.014, y1 - 0.04, pq + 0.014);
  H.mat('felt', o.felt || CR.oatmeal); H.ball(pp, y0 + 0.13 * h, pq, R * 0.2, R * 0.24, { segs: 8, rings: 5 });
  // the headstock, the gudgeons, the stay
  H.mat('wood', o.wood || '#5a3d28', { rough: -0.1 });
  H.box(pp - R - 0.12, y1 - 0.03, pq - 0.09, pp + R + 0.12, py + 0.07, pq + 0.09, { bevel: 0.01 });
  H.box(pp - 0.03, py + 0.07, pq - 0.03, pp + 0.03, py + 0.32 + 0.4 * b.d, pq + 0.03);
  H.mat('cast', '#2e2a26'); H.box(pp - R - 0.33, py - 0.025, pq - 0.025, pp + R + 0.33, py + 0.025, pq + 0.025);
  // the wheel: rim, spokes, hub, and the arm to the headstock
  const pw = pp - b.sP * (R + 0.16), rw = b.rw, ring = (r) => { const pts = []; for (let k = 0; k < 18; k++) { const t = k / 18 * Math.PI * 2; pts.push([pw, py + r * Math.sin(t), pq + r * Math.cos(t)]); } return pts; };
  H.mat('wood', o.wheel || '#7a5534');
  H.tube(ring(rw), 0.028, { segs: 4, closed: true });
  H.tube(ring(rw - 0.07), 0.014, { segs: 4, closed: true });
  for (let k = 0; k < 3; k++) { const t = k / 3 * Math.PI; H.tube([[pw, py - rw * Math.sin(t), pq - rw * Math.cos(t)], [pw, py + rw * Math.sin(t), pq + rw * Math.cos(t)]], 0.014, { segs: 4 }); }
  H.box(pw - 0.04, py - 0.07, pq - 0.07, pw + 0.04, py + 0.07, pq + 0.07);
  H.box(Math.min(pw, pp - b.sP * (R + 0.12)) - 0.02, py - 0.05, pq - 0.04, Math.max(pw, pp - b.sP * (R + 0.12)) + 0.02, py + 0.05, pq + 0.04);
}
// The moving part of a rope: the tail end, the rope up to `top`, and the striped sally (bands of two or three colours).
export function drawRope(H, rp, rq, top, bands, sallyY) {
  const s0 = sallyY || 1.05;
  H.mat('weave', '#cdbf9e');
  H.tube([[rp, 0.45, rq], [rp, top, rq]], 0.0155, { segs: 5 });
  H.tube([[rp, 0.45, rq], [rp + 0.05, 0.32, rq], [rp, 0.22, rq], [rp - 0.05, 0.32, rq], [rp, 0.45, rq]], 0.012, { segs: 4 });
  const n = 7, len = 0.7;
  for (let k = 0; k < n; k++) { H.mat('weave', bands[k % bands.length]); H.cyl(rp, s0 + k * len / n, rq, 0.042, len / n + 0.002, { segs: 8 }); }
  H.mat('weave', bands[0]); H.cyl(rp, s0 - 0.03, rq, 0.03, 0.03, { segs: 8 }); H.cyl(rp, s0 + len, rq, 0.03, 0.03, { segs: 8 });
}

// The static part of the ring: each bell's pit (sills, two trusses up to its bearings, hangers to the ceiling), the
// fixed upper ropes, the guide ring on its four ties. o: { pc, qc, frame, ring }
export function drawFrame(L, plan, o) {
  const s = L.s, g = L.g, { F0, PY, HT, GR, WH } = RW, ft = o.frame || '#5a4636';
  s.structure(() => {
    for (const b of plan) {
      const e = [b.pp - (b.R + 0.32), b.pp + (b.R + 0.32)], q0 = b.pq - 1.0, q1 = b.pq + 1.0;
      g.mat('wood', ft, { rough: -0.05 });
      for (const ep of e) L.box(ep - 0.07, F0, q0 - 0.07, ep + 0.07, F0 + 0.24, q1 + 0.07, { bevel: 0.01 });
      for (const qq of [q0, q1]) L.box(e[0], F0, qq - 0.07, e[1], F0 + 0.24, qq + 0.07, { bevel: 0.01 });
      for (const ep of e) { L.tube([[ep, F0 + 0.24, q0 + 0.08], [ep, PY - 0.09, b.pq]], 0.045, { segs: 5 }); L.tube([[ep, F0 + 0.24, q1 - 0.08], [ep, PY - 0.09, b.pq]], 0.045, { segs: 5 }); L.box(ep - 0.06, F0 + 0.24, b.pq - 0.05, ep + 0.06, PY - 0.08, b.pq + 0.05); }
      g.mat('cast', '#2e2a26'); for (const ep of e) L.box(ep - 0.08, PY - 0.11, b.pq - 0.1, ep + 0.08, PY - 0.03, b.pq + 0.1);
      g.mat('cast', '#3a3530'); for (const ep of e) for (const qq of [q0, q1]) L.box(ep - 0.012, F0 + 0.24, qq - 0.012, ep + 0.012, HT, qq + 0.012);
    }
  });
  s.detail(() => {
    // the upper ropes, fixed: from just under the guide ring to the wheel's rim
    g.mat('weave', '#c2b391'); for (const b of plan) L.tube([[b.rp, GR - 0.2, b.rq], [b.rp, GR + 0.1, b.rq], [b.wp, PY, b.wq]], 0.017, { segs: 5 });
    // the guide ring and its eyes
    const RR = plan[0].RR, pts = []; for (let k = 0; k < 32; k++) { const t = k / 32 * Math.PI * 2; pts.push([o.pc + RR * Math.cos(t), GR, o.qc + RR * Math.sin(t)]); }
    g.mat('cast', o.ring || CR.bronze, { rough: -0.2 }); L.tube(pts, 0.03, { segs: 5, closed: true });
    for (const b of plan) { const c = [b.rp, b.rq]; L.tube([[c[0] - 0.06, GR, c[1]], [c[0], GR + 0.05, c[1]], [c[0] + 0.06, GR, c[1]], [c[0], GR - 0.05, c[1]], [c[0] - 0.06, GR, c[1]]], 0.012, { segs: 4 }); }
    // four ties out to the well's corners
    g.mat('cast', '#3a3530');
    for (const a of [0.25, 0.75, 1.25, 1.75]) { const t = a * Math.PI, c = [o.pc + RR * Math.cos(t), o.qc + RR * Math.sin(t)]; L.tube([[c[0], GR, c[1]], [o.pc + Math.sign(Math.cos(t)) * (WH - 0.3), RW.H - 0.15, o.qc + Math.sign(Math.sin(t)) * (WH - 0.3)]], 0.012, { segs: 4 }); }
  });
}

// The well over the ringing floor: upper walls from the low ceiling to the high one, the high ceiling, the low
// ceilings round it, a deep beam round the opening and a column at each corner. o: { pc, qc, wall, ceil, beam, col }
export function drawWell(L, o) {
  const s = L.s, g = L.g, { H, HT, WH } = RW, W = L.W, D = L.D, pc = o.pc, qc = o.qc;
  const p0 = pc - WH, p1 = pc + WH, q0 = qc - WH, q1 = qc + WH;
  const wo = { tint: o.wall, mat: 'plaster', skirt: false, t: 0.16 };
  L.wallP(q0, p0, p1, H, HT - H, wo); L.wallP(q1, p0, p1, H, HT - H, wo);
  L.wallQ(p0, q0, q1, H, HT - H, wo); L.wallQ(p1, q0, q1, H, HT - H, wo);
  L.ceil(p0, q0, p1, q1, HT, 'felt', o.ceil);
  // the low ceilings round the well
  const cm = o.lowCeil || ['felt', CR.oatmeal];
  L.ceil(0, 0.3, W, q0, H, cm[0], cm[1]); L.ceil(0, q1, W, D, H, cm[0], cm[1]);
  if (p0 > 0.05) L.ceil(0, q0, p0, q1, H, cm[0], cm[1]);
  if (p1 < W - 0.05) L.ceil(p1, q0, W, q1, H, cm[0], cm[1]);
  s.structure(() => {
    // a deep beam round the opening, a moulding along the top of the upper walls, a bronze band at the low ceiling's line
    g.mat('wood', o.beam, { rough: -0.1 });
    L.box(p0 - 0.15, H - 0.42, q0 - 0.15, p1 + 0.15, H, q0 + 0.12); L.box(p0 - 0.15, H - 0.42, q1 - 0.12, p1 + 0.15, H, q1 + 0.15);
    L.box(p0 - 0.15, H - 0.42, q0, p0 + 0.12, H, q1); L.box(p1 - 0.12, H - 0.42, q0, p1 + 0.15, H, q1);
    g.mat('wood', shadeHex(o.beam, 0.85));
    L.box(p0 + 0.08, HT - 0.22, q0 + 0.08, p1 - 0.08, HT, q0 + 0.22); L.box(p0 + 0.08, HT - 0.22, q1 - 0.22, p1 - 0.08, HT, q1 - 0.08);
    L.box(p0 + 0.08, HT - 0.22, q0 + 0.08, p0 + 0.22, HT, q1 - 0.08); L.box(p1 - 0.22, HT - 0.22, q0 + 0.08, p1 - 0.08, HT, q1 - 0.08);
    g.mat('cast', CR.bronze, { rough: -0.2 });
    L.box(p0 + 0.08, H + 0.02, q0 + 0.08, p1 - 0.08, H + 0.08, q0 + 0.11); L.box(p0 + 0.08, H + 0.02, q1 - 0.11, p1 - 0.08, H + 0.08, q1 - 0.08);
    L.box(p0 + 0.08, H + 0.02, q0 + 0.08, p0 + 0.11, H + 0.08, q1 - 0.08); L.box(p1 - 0.11, H + 0.02, q0 + 0.08, p1 - 0.08, H + 0.08, q1 - 0.08);
  });
  for (const c of [[p0, q0], [p1, q0], [p0, q1], [p1, q1]]) L.block(c[0] - 0.2, 0, c[1] - 0.2, c[0] + 0.2, H - 0.42, c[1] + 0.2, 'stone', o.col, { bevel: 0.02 });
  return { p0, p1, q0, q1 };
}

// A box on a wall: u along the wall, v up, d out from it. along 'p': the wall runs along p at q = c, boards face dir
// in q; along 'q': it runs along q at p = c, facing dir in p.
function wb(L, along, c, dir, u0, v0, u1, v1, d0, d1) {
  if (along === 'p') L.box(u0, v0, c + dir * d0, u1, v1, c + dir * d1);
  else L.box(c + dir * d0, v0, u0, c + dir * d1, v1, u1);
}
// Peal boards in a row on a wall, between a0 and a1, from y0 up: dark boards in frames, a gilt heading and gilt lines.
export function pealBoards(L, along, c, dir, a0, a1, y0, y1, r, tints) {
  const g = L.g, out = [];
  let u = a0 + r.f(0.1, 0.4);
  while (u < a1 - 0.8) {
    const w = Math.min(a1 - u - 0.1, r.f(0.8, 1.5)), h = Math.min(y1 - y0, r.f(0.6, 1.05)), v = y0 + r.f(0, Math.max(0, y1 - y0 - h));
    if (w < 0.6) break;
    out.push([u, v, w, h]); u += w + r.f(0.18, 0.5);
  }
  for (const [u0, v0, w, h] of out) {
    const t = tints[(Math.round(u0 * 7) >>> 0) % tints.length];
    g.mat('wood', '#3a2a20'); wb(L, along, c, dir, u0, v0, u0 + w, v0 + h, 0, 0.035);
    g.mat('paint', t, { rough: -0.1 }); wb(L, along, c, dir, u0 + 0.05, v0 + 0.05, u0 + w - 0.05, v0 + h - 0.05, 0.035, 0.042);
    g.mat('paint', CR.gold, { rough: -0.3 });
    wb(L, along, c, dir, u0 + w * 0.2, v0 + h - 0.16, u0 + w * 0.8, v0 + h - 0.1, 0.042, 0.046);
    const nl = Math.max(2, Math.floor((h - 0.3) / 0.075));
    for (let k = 0; k < nl; k++) { const lw = (w - 0.24) * (k === nl - 1 ? 0.45 : r.f(0.6, 0.95)), cu = u0 + w / 2; wb(L, along, c, dir, cu - lw / 2, v0 + h - 0.26 - k * 0.075, cu + lw / 2, v0 + h - 0.245 - k * 0.075, 0.042, 0.045); }
  }
  L.s.flush({ tier: 'd', cast: false });
  return out.length;
}
// Felt panels on a wall (either way), panels about `step` wide.
export function feltRun(L, along, c, dir, a0, a1, y0, y1, tints, step) {
  const g = L.g, n = Math.max(1, Math.round((a1 - a0) / (step || 1.3)));
  for (let i = 0; i < n; i++) { const u0 = a0 + (a1 - a0) * i / n + 0.03, u1 = a0 + (a1 - a0) * (i + 1) / n - 0.03; g.mat('felt', tints[i % tints.length]); wb(L, along, c, dir, u0, y0, u1, y1, 0, 0.06); }
  L.s.flush({ tier: 's', cast: false });
}

// Tiered benches for watchers: a front bench on the floor and a back one on a step, running along `along` from a0 to
// a1, the front bench's line at c, the sitters facing `face` (+1 / -1) across it. Returns the seats.
export function stands(L, o) {
  const { along, c, a0, a1, face } = o, seats = [], depth = 1.15, n = Math.max(1, Math.floor((a1 - a0) / 2.5));
  const yaw = along === 'q' ? L.yaw(face, 0) : L.yaw(0, face), back = c - face * depth;
  const box = (d0, d1, y0, y1) => (along === 'q' ? L.block(Math.min(d0, d1), y0, a0 - 0.1, Math.max(d0, d1), y1, a1 + 0.1, 'wood', o.wood, { bevel: 0.02 }) : L.block(a0 - 0.1, y0, Math.min(d0, d1), a1 + 0.1, y1, Math.max(d0, d1), 'wood', o.wood, { bevel: 0.02 }));
  box(back - face * 0.62, back + face * 0.55, 0, 0.45);
  for (let k = 0; k < n; k++) {
    const m = a0 + (a1 - a0) * (k + 0.5) / n;
    for (const [d, y] of [[c, 0], [back, 0.45]]) {
      const pq = along === 'q' ? [d, m] : [m, d];
      L.prop('bench', pq[0], y, pq[1], yaw, { w: 2.3, back: true, wood: o.bench, metal: CR.bronze }, { noSpots: true });
      for (const du of [-0.75, 0, 0.75]) { const sp = along === 'q' ? [d + face * 0.04, m + du] : [m + du, d + face * 0.04]; seats.push({ p: sp[0], q: sp[1], y: y + 0.46, yaw }); }
    }
  }
  // cushions in the drum's felt on the back bench, a rail behind it
  const g = L.g;
  g.mat('cast', CR.bronze, { rough: -0.2 });
  const rl = back - face * 0.6;
  if (along === 'q') L.tube([[rl, 1.35, a0], [rl, 1.35, a1]], 0.02, { segs: 5 }); else L.tube([[a0, 1.35, rl], [a1, 1.35, rl]], 0.02, { segs: 5 });
  for (let u = a0 + 0.2; u <= a1; u += 1.6) { if (along === 'q') L.box(rl - 0.012, 0.45, u - 0.012, rl + 0.012, 1.35, u + 0.012); else L.box(u - 0.012, 0.45, rl - 0.012, u + 0.012, 1.35, rl + 0.012); }
  L.s.flush({ tier: 'd', cast: false });
  return seats;
}

// The rope room: a corner room with a doorway in its front wall (q0), spare ropes hung in a row on the back wall
// (q1), a splicing bench against its outer side wall. o: { p0, q0, p1, q1, pIn (the side with a wall of its own, or
// null), wall, dado, bands: [[c1, c2, c3]...], wood, r }
export function ropeRoom(L, o) {
  const s = L.s, g = L.g, { H } = RW, { p0, q0, p1, q1, r } = o;
  const inLow = o.pIn === p0, doorAt = inLow ? 0.9 : (p1 - p0) - 2.2;
  const wo = { tint: o.wall, mat: 'plaster', dado: { h: 1.0, mat: 'wood', tint: o.dado }, skirt: CR.umber };
  L.wallP(q0, p0, p1, 0, H, Object.assign({ openings: [{ at: doorAt, w: 1.3, h: 2.3 }] }, wo));
  if (o.pIn !== null && o.pIn !== undefined) L.wallQ(o.pIn, q0, q1, 0, H, wo);
  // the rail and the ropes on it
  const qb = q1 - 0.22, a0 = p0 + 0.7, a1 = p1 - 0.7, ropes = [];
  s.structure(() => {
    g.mat('wood', o.wood, { rough: -0.1 }); L.box(a0 - 0.2, 2.62, qb - 0.08, a1 + 0.2, 2.72, qb + 0.1, { bevel: 0.01 });
    g.mat('cast', CR.bronze); for (let p = a0; p <= a1; p += 0.5) { L.box(p - 0.015, 2.5, qb - 0.02, p + 0.015, 2.64, qb + 0.1); ropes.push(p); }
  });
  s.detail(() => {
    ropes.forEach((p, k) => {
      const bands = o.bands[k % o.bands.length], hang = 0.7 + ((k * 7) % 3) * 0.12, sy = 1.25 + ((k * 5) % 3) * 0.08;
      g.mat('weave', '#cdbf9e'); L.tube([[p, 2.52, qb - 0.02], [p, hang, qb - 0.05]], 0.015, { segs: 4 });
      const loop = []; for (let i = 0; i < 9; i++) { const t = i / 9 * Math.PI * 2; loop.push([p + 0.11 * Math.cos(t), 2.32 + 0.17 * Math.sin(t), qb - 0.06]); }
      L.tube(loop, 0.014, { segs: 4, closed: true });
      for (let i = 0; i < 6; i++) { g.mat('weave', bands[i % bands.length]); L.cyl(p, sy + i * 0.11, qb - 0.05, 0.04, 0.112, { segs: 7 }); }
    });
  });
  // the splicing bench against the outer side, coils, a stool
  const pOut = inLow ? p1 - 0.75 : p0 + 0.75, face = inLow ? -1 : 1, qm = (q0 + q1) / 2 - 0.4;
  L.prop('table', pOut, 0, qm, L.yaw(face, 0), { w: 2.4, d: 0.7, h: 0.8, wood: o.wood, legs: 'trestle' });
  s.detail(() => {
    const coil = (p, y, q, rr, t) => { const pts = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([p + rr * Math.cos(a), y, q + rr * Math.sin(a)]); } g.mat('weave', t); L.tube(pts, 0.03, { segs: 4, closed: true }); L.tube(pts.map((v) => [v[0] + (v[0] - p) * -0.25, y + 0.05, v[2] + (v[2] - q) * -0.25]), 0.03, { segs: 4, closed: true }); };
    coil(pOut, 0.83, qm - 0.6, 0.2, '#cdbf9e'); coil(pOut + face * 1.1, 0.03, qm + 1.6, 0.32, '#b8a882'); coil(pOut + face * 1.1, 0.1, qm + 1.6, 0.26, o.bands[0][0]);
    g.mat('weave', '#cdbf9e'); L.tube([[pOut, 0.82, qm - 0.3], [pOut + face * 0.05, 0.83, qm + 0.2], [pOut, 0.82, qm + 0.9]], 0.014, { segs: 4 });
    g.mat('wood', shadeHex(o.wood, 0.7)); for (let k = 0; k < 4; k++) L.tube([[pOut - 0.15 + k * 0.08, 0.82, qm + 0.3], [pOut - 0.13 + k * 0.08, 0.82, qm + 0.5]], [0.012, 0.002], { segs: 5 });
  });
  L.prop('stool', pOut + face * 0.75, 0, qm, 0, { wood: o.wood }, { noSpots: true });
  void r;
  return { door: [p0 + doorAt + 0.65, q0], work: [pOut + face * 0.75, qm, L.yaw(-face, 0)], look: [(p0 + p1) / 2, qb - 0.8], mid: [(p0 + p1) / 2, (q0 + q1) / 2] };
}

// The learners' dumb bell: a single bell on a low frame, its clapper tied, wheel and rope like the rest. Returns the
// bell's plan entry (for drawBell and drawRope) and draws the frame, a box for a child, mats. o: { lp, lq, wood }
export const DUMB = { PY: 2.8, top: 1.9, travel: 0.9 };
export function dumbBell(L, o) {
  const s = L.s, g = L.g, d = 0.5, R = d / 2, rw = 0.56;
  const b = { i: 0, note: 70, d, h: d * 0.78, rw, R, sP: 1, sQ: 1, pp: o.lp, pq: o.lq, rp: o.lp - (R + 0.16), rq: o.lq - rw, kg: 75 };
  const e = [b.pp - (R + 0.32), b.pp + (R + 0.32)], PY = DUMB.PY;
  s.furniture(() => {
    g.mat('wood', o.wood, { rough: -0.05 });
    for (const ep of e) {
      L.tube([[ep, 0, b.pq - 1.0], [ep, PY - 0.1, b.pq]], 0.05, { segs: 5 }); L.tube([[ep, 0, b.pq + 1.0], [ep, PY - 0.1, b.pq]], 0.05, { segs: 5 });
      L.box(ep - 0.06, 0, b.pq - 1.05, ep + 0.06, 0.12, b.pq + 1.05, { bevel: 0.01 });
      L.box(ep - 0.05, 0.9, b.pq - 0.62, ep + 0.05, 1.0, b.pq + 0.62);
    }
    g.mat('cast', '#2e2a26'); for (const ep of e) L.box(ep - 0.08, PY - 0.12, b.pq - 0.1, ep + 0.08, PY - 0.04, b.pq + 0.1);
  });
  for (const ep of e) { L.post(ep, b.pq - 0.9, 0.08, 0, 1); L.post(ep, b.pq + 0.9, 0.08, 0, 1); }
  // the fixed rope above the moving one, a box to stand on, a felt mat
  s.detail(() => {
    g.mat('weave', '#c2b391'); L.tube([[b.rp, DUMB.top - 0.05, b.rq], [b.rp, PY, b.rq]], 0.017, { segs: 5 });
    g.mat('felt', CR.charcoal); L.box(b.rp - 0.6, 0, b.rq - 1.1, b.rp + 0.6, 0.02, b.rq - 0.1, { bevel: 0.01 });
  });
  L.block(b.rp - 0.25, 0, b.rq - 0.95, b.rp + 0.25, 0.28, b.rq - 0.6, 'wood', '#8a6a48', { bevel: 0.02, noCollide: true });
  return b;
}

// ---------------------------------------------------------------------------------------------------------------
// rows: what the bells ring (bells 0 = treble .. n-1 = tenor; a row is the order they strike in)
// ---------------------------------------------------------------------------------------------------------------
const rounds = (n) => { const r = []; for (let i = 0; i < n; i++) r.push(i); return r; };
const isRounds = (r) => r.every((v, i) => v === i);
const sw = (r, i) => { const t = r[i]; r[i] = r[i + 1]; r[i + 1] = t; };
// A touch: two rows of rounds, the method until rounds come back, rounds, an even number of rows in all.
export function methodRows(n, kind) {
  const rows = [rounds(n), rounds(n)];
  if (kind === 'rounds') { for (let i = 0; i < 10; i++) rows.push(rounds(n)); }
  else {
    const bob = kind === 'plain-bob'; let row = rounds(n), k = 0;
    do {
      const nx = row.slice();
      if (k % 2 === 0) for (let i = 0; i + 1 < n; i += 2) sw(nx, i);
      else if (bob && k % (2 * n) === 2 * n - 1) for (let i = 2; i + 1 < n; i += 2) sw(nx, i);
      else for (let i = 1; i + 1 < n - 1; i += 2) sw(nx, i);
      rows.push(nx); row = nx; k++;
    } while (!isRounds(row) && k < 400);
  }
  rows.push(rounds(n));
  if (rows.length % 2) rows.push(rounds(n));
  return rows;
}
// "a to b": bell a follows bell b (numbers from 1). Returns the new order, or null if a is not just ahead of b.
export function applyCall(order, a, b) {
  const ia = order.indexOf(a - 1), ib = order.indexOf(b - 1);
  if (ia < 0 || ib !== ia + 1) return null;
  const nx = order.slice(); nx[ia] = b - 1; nx[ib] = a - 1; return nx;
}
// The calls you could make now: every bell just ahead of another (not the treble leading), as "a to b".
export function callsFrom(order) {
  const out = [];
  for (let i = 1; i + 1 < order.length; i++) out.push((order[i] + 1) + ' to ' + (order[i + 1] + 1));
  return out;
}
// The slate's sequence as a touch, called by the captain: rounds, the four calls two whole pulls apiece, rounds, stand.
export function slateTouch(n) {
  const rows = [], calls = [];
  let row = rounds(n);
  for (let i = 0; i < 4; i++) rows.push(row.slice());
  for (const c of [[2, 3], [4, 5], [3, 2], [5, 4]]) {
    calls.push({ at: rows.length - 1, text: c[0] + ' to ' + c[1] });
    row = applyCall(row, c[0], c[1]) || row;
    for (let i = 0; i < 4; i++) rows.push(row.slice());
  }
  calls.push({ at: rows.length - 1, text: 'Rounds' });
  for (let i = 0; i < 2; i++) rows.push(rounds(n));
  calls.push({ at: rows.length - 1, text: 'Stand' });
  for (let i = 0; i < 2; i++) rows.push(rounds(n));
  return { rows, calls };
}
export function rowText(row) { return row.map((b) => (b < 9 ? String(b + 1) : b === 9 ? '0' : b === 10 ? 'E' : 'T')).join(''); }
void mixHex; void mover;
