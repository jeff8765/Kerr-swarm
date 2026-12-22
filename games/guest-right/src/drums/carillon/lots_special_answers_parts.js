// special.answers: drawing in the room's own long-and-cross coordinates. The answer room is drawn in (a, c): a runs
// down the long room from the front end to the far end, c across it, with the booths at high c and the written wall
// at low c. Layouts 0 and 2 run the room along q (a = q, c = p); layout 1 runs it along p (a = p, c = q).
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { CR } from './lots_special_kit.js';

export function frameAC(L, lay) {
  const Q = lay !== 1;
  const pq = (a, c) => (Q ? [c, a] : [a, c]);
  const FX = Q ? { a: 'q', A: 'Q', c: 'p', C: 'P' } : { a: 'p', A: 'P', c: 'q', C: 'Q' };
  const fx = (o) => (o && o.faces ? Object.assign({}, o, { faces: o.faces.replace(/[aAcC]/g, (ch) => FX[ch]) }) : o);
  const pt3 = (v) => { const r = pq(v[0], v[2]); return [r[0], v[1], r[1]]; };
  const dir = (da, dc) => (Q ? [dc, da] : [da, dc]);
  const M = {
    Q, pq, dir, L,
    box(a0, y0, c0, a1, y1, c1, o) { const u = pq(a0, c0), v = pq(a1, c1); L.box(u[0], y0, u[1], v[0], y1, v[1], fx(o)); },
    solid(a0, y0, c0, a1, y1, c1, o) { const u = pq(a0, c0), v = pq(a1, c1); return L.solid(u[0], y0, u[1], v[0], y1, v[1], o); },
    block(a0, y0, c0, a1, y1, c1, mat, tint, o) { const u = pq(a0, c0), v = pq(a1, c1); L.block(u[0], y0, u[1], v[0], y1, v[1], mat, tint, fx(o || {})); },
    yaw(da, dc) { const d = dir(da, dc); return L.yaw(d[0], d[1]); },
    look(da, dc) { const d = dir(da, dc); return L.look(d[0], d[1]); },
    P(a, c) { const r = pq(a, c); return L.P(r[0], r[1]); },
    prop(name, a, y, c, yaw, params, opts) { const r = pq(a, c); return L.prop(name, r[0], y, r[1], yaw, params, opts); },
    spot(type, a, y, c, yaw, opts) { const r = pq(a, c); return L.spot(type, r[0], y, r[1], yaw, opts); },
    act(a, y, c, radius, prompt, onUse, extra) { const r = pq(a, c); return L.act(r[0], y, r[1], radius, prompt, onUse, extra); },
    lamp(kind, a, y, c, o = {}) {
      const r = pq(a, c), op = Object.assign({}, o);
      if (op.toAC) { const t = pq(op.toAC[0], op.toAC[2]); op.toPQ = [t[0], op.toAC[1], t[1]]; delete op.toAC; }
      if (op.faceAC) { op.faceL = dir(op.faceAC[0], op.faceAC[1]); delete op.faceAC; }
      return L.lamp(kind, r[0], y, r[1], op);
    },
    light(o) { const at = pt3(o.at); return L.light(Object.assign({}, o, { at, to: o.to ? pt3(o.to) : undefined })); },
    sheet(A, B, C2, D2, o) { L.sheet(pt3(A), pt3(B), pt3(C2), pt3(D2), o); },
    tube(pts, r, o) { L.tube(pts.map(pt3), r, o); },
    lathe(a, c, prof, o) { const r = pq(a, c); L.lathe(r[0], r[1], prof, o); },
    cyl(a, y, c, rad, h, o) { const r = pq(a, c); L.cyl(r[0], y, r[1], rad, h, o); },
    ball(a, y, c, rad, ry, o) { const r = pq(a, c); L.ball(r[0], y, r[1], rad, ry, o); },
    floor(a0, c0, a1, c1, y, mat, tint, o) { const u = pq(a0, c0), v = pq(a1, c1); L.floor(u[0], u[1], v[0], v[1], y, mat, tint, o); },
    clip(a0, c0, a1, c1, y0, y1, pad) { const u = pq(a0, c0), v = pq(a1, c1); return L.clip(u[0], u[1], v[0], v[1], y0, y1, pad); },
    sign(spec, a, y, c, dAC, o) { const r = pq(a, c); return L.sign(spec, r[0], y, r[1], dir(dAC[0], dAC[1]), o); },
    loop(name, a, y, c, o) { const r = pq(a, c); return L.loop(name, r[0], y, r[1], o); },
    sfx(game, name, a, y, c, o) { const r = pq(a, c); L.sfx(game, name, r[0], y, r[1], o); },
    path(pts, o) { L.path(pts.map((v) => pq(v[0], v[1])), o); },
    // a wall running along a at c (from a0 to a1), and one running along c at a
    wallA(c, a0, a1, y0, h, o) { if (Q) L.wallQ(c, a0, a1, y0, h, o); else L.wallP(c, a0, a1, y0, h, o); },
    wallC(a, c0, c1, y0, h, o) { if (Q) L.wallP(a, c0, c1, y0, h, o); else L.wallQ(a, c0, c1, y0, h, o); },
  };
  return M;
}

// Felt lining in panels on a wall along a at c, facing dc (+1 or -1).
export function feltA(M, c, a0, a1, y0, y1, dc, tint, step) {
  const g = M.L.g, n = Math.max(1, Math.round((a1 - a0) / (step || 1.2)));
  g.mat('felt', shadeHex(tint, 0.6)); M.box(a0, y0 - 0.03, c, a1, y1 + 0.03, c + dc * 0.02);
  for (let i = 0; i < n; i++) {
    const u0 = a0 + (a1 - a0) * i / n + 0.025, u1 = a0 + (a1 - a0) * (i + 1) / n - 0.025;
    g.mat('felt', i % 2 ? tint : shadeHex(tint, 0.9)); M.box(u0, y0, c, u1, y1, c + dc * 0.06, { bevel: 0.02 });
  }
  M.L.s.flush({ tier: 's' });
}
// and on a wall along c at a, facing da
export function feltC(M, a, c0, c1, y0, y1, da, tint, step) {
  const g = M.L.g, n = Math.max(1, Math.round((c1 - c0) / (step || 1.2)));
  g.mat('felt', shadeHex(tint, 0.6)); M.box(a, y0 - 0.03, c0, a + da * 0.02, y1 + 0.03, c1);
  for (let i = 0; i < n; i++) {
    const u0 = c0 + (c1 - c0) * i / n + 0.025, u1 = c0 + (c1 - c0) * (i + 1) / n - 0.025;
    g.mat('felt', i % 2 ? tint : shadeHex(tint, 0.9)); M.box(a, y0, u0, a + da * 0.06, y1, u1, { bevel: 0.02 });
  }
  M.L.s.flush({ tier: 's' });
}

// ---------------------------------------------------------------------------------------------------------------
// The eight booths down the high-c side: edges e[0..8] along a, back face at c1, depth BD. o: { felt: [two tints],
// wood, lamp ('violet' for hands), lit: [booth indexes whose lamps are lit], trumpets, play (the booth the keeper
// uses: its lamp is drawn dull, the caller adds a glow) }. Returns { mids, cBench, cFront, speakers: [[a, y, c]] }.
// ---------------------------------------------------------------------------------------------------------------
export function drawBooths(M, e, c1, BD, o) {
  const L = M.L, s = L.s, g = L.g, n = e.length - 1, c0 = c1 - BD, cB = c1 - 1.15, wood = o.wood || '#5a3d28';
  const mids = [], speakers = [];
  for (let k = 0; k < n; k++) mids.push((e[k] + e[k + 1]) / 2);
  // the felt floor of the booths, the felt back, the partitions with their posts and caps, the lintel
  M.floor(e[0], c0, e[n], c1, 0.012, 'felt', shadeHex(o.felt[0], 0.75), { noCollide: true });
  s.structure(() => {
    for (let k = 0; k <= n; k++) {
      const a = e[k];
      g.mat('felt', k % 2 ? o.felt[0] : o.felt[1]); M.box(a - 0.03, 0.02, c0 + 0.08, a + 0.03, 2.2, c1 - 0.02, { faces: 'aAy' });
      g.mat('wood', wood, { rough: -0.05 }); M.box(a - 0.05, 0, c0 - 0.02, a + 0.05, 2.45, c0 + 0.08, { bevel: 0.01 });
      M.box(a - 0.045, 2.2, c0 + 0.08, a + 0.045, 2.25, c1 - 0.02, { faces: 'yaAc' });
    }
    g.mat('wood', wood); M.box(e[0] - 0.06, 2.25, c0 - 0.03, e[n] + 0.06, 2.45, c0 + 0.08, { bevel: 0.01 });
    g.mat('paint', shadeHex(wood, 0.7)); M.box(e[0] - 0.06, 2.45, c0 - 0.03, e[n] + 0.06, 2.48, c0 + 0.12, { faces: 'yYc' });
  });
  for (let k = 0; k <= n; k++) M.solid(e[k] - 0.05, 0, c0 - 0.02, e[k] + 0.05, 2.45, c1);
  feltA(M, c1 - 0.02, e[0] + 0.03, e[n] - 0.03, 0.15, 2.2, -1, o.felt[1], (e[1] - e[0]) / 2);
  // in each booth: the speaker on the back wall, the bench facing it, the lamp over the speaker, a curtain drawn back
  s.detail(() => {
    for (let k = 0; k < n; k++) {
      const m = mids[k], w = e[k + 1] - e[k];
      g.mat('wood', shadeHex(wood, 1.15), { rough: -0.1 }); M.box(m - 0.27, 0.98, c1 - 0.32, m + 0.27, 1.62, c1 - 0.06, { bevel: 0.015 });
      g.mat('felt', '#2a2624'); M.box(m - 0.21, 1.05, c1 - 0.33, m + 0.21, 1.47, c1 - 0.32, { faces: 'c' });
      g.mat('cast', CR.bronze, { rough: -0.2 }); M.box(m + 0.12, 1.51, c1 - 0.34, m + 0.18, 1.57, c1 - 0.32);
      M.box(m - 0.18, 1.51, c1 - 0.34, m - 0.06, 1.55, c1 - 0.32);
      speakers.push([m, 1.3, c1 - 0.4]);
      // the bench: a seat, two ends, a felt cushion
      g.mat('wood', wood); M.box(e[k] + 0.12, 0.4, cB - 0.2, e[k + 1] - 0.12, 0.45, cB + 0.2, { bevel: 0.01 });
      for (const sg of [0, 1]) { const ae = sg ? e[k + 1] - 0.2 : e[k] + 0.12; M.box(ae, 0, cB - 0.18, ae + 0.08, 0.4, cB + 0.18, { bevel: 0.006 }); }
      g.mat('felt', o.felt[k % 2]); M.box(e[k] + 0.16, 0.45, cB - 0.18, e[k + 1] - 0.16, 0.5, cB + 0.16, { bevel: 0.02 });
      // the lamp's bracket and its glass (lit glass for a booth in use)
      g.mat('cast', CR.bronze); M.tube([[m, 1.62, c1 - 0.16], [m, 1.86, c1 - 0.16], [m, 1.86, c1 - 0.26]], 0.008, { segs: 4 });
      const lit = o.lit && o.lit.indexOf(k) >= 0, lampT = o.lamp === 'violet' ? CR.violet : '#f2d6a0';
      if (lit && k !== o.play) g.mat('diffuser', lampT, { emissive: 3.2, lamp: false });
      else g.mat('glaze', mixHex(lampT, '#3a3530', 0.55), { rough: -0.2 });
      M.ball(m, 1.8, c1 - 0.3, 0.07, 0.08, { segs: 10, rings: 7 });
      // the number plate on the lintel
      g.mat('cast', CR.gold, { rough: -0.3 }); M.box(m - 0.09, 2.31, c0 - 0.04, m + 0.09, 2.39, c0 - 0.03);
      if (o.trumpets) {
        g.mat('cast', shadeHex(CR.bronze, 0.9), { rough: -0.15 });
        const ta = e[k] + 0.12, tc = c0 + 0.5;
        M.lathe(ta, tc, [[0.012, 1.62], [0.016, 1.55], [0.03, 1.42], [0.06, 1.3], [0.068, 1.28], [0.062, 1.28]], { segs: 10, capTop: false, capBottom: false });
        g.mat('felt', CR.plum); M.lathe(ta, tc, [[0.017, 1.66], [0.017, 1.62]], { segs: 8 });
      }
      void w;
    }
  });
  // the curtains, drawn back to the near post of each booth
  g.mat('felt', o.felt[1], { sway: 0.08 });
  for (let k = 0; k < n; k++) { const a0 = e[k] + 0.07, a1 = e[k] + 0.07 + Math.min(0.5, (e[k + 1] - e[k]) * 0.3); M.sheet([a0, 2.22, c0 + 0.12], [a1, 2.22, c0 + 0.12], [a1, 0.05, c0 + 0.16], [a0, 0.05, c0 + 0.16], { sag: 0.02, ripple: 0.06, nu: 3, nv: 4 }); }
  g.mat('cast', CR.bronze); M.tube([[e[0], 2.23, c0 + 0.12], [e[n], 2.23, c0 + 0.12]], 0.01, { segs: 4 });
  s.flush({ tier: 'd', cast: false });
  for (let k = 0; k < n; k++) M.solid(e[k] + 0.12, 0, cB - 0.2, e[k + 1] - 0.12, 0.47, cB + 0.2);
  return { mids, cBench: cB, cFront: c0, speakers };
}

// ---------------------------------------------------------------------------------------------------------------
// The written wall down the low-c side (its face at c0, facing +c): a panel of print for every answer, a picture lamp
// over each. o: { a0, a1, y0, y1, pw, big (hands: bigger print), lit (panel lamps glowing softly), skip: [indexes drawn
// blank, for a real notice laid over them], r }. Returns { panels: [[aMid, aw]] }.
// ---------------------------------------------------------------------------------------------------------------
export function drawWall(M, c0, o) {
  const L = M.L, s = L.s, g = L.g, r = o.r, gap = 0.12;
  const n = Math.max(1, Math.floor((o.a1 - o.a0 + gap) / (o.pw + gap))), pw = (o.a1 - o.a0 - (n - 1) * gap) / n;
  const panels = [];
  s.structure(() => {
    g.mat('wood', '#3e2c22', { rough: -0.05 }); M.box(o.a0 - 0.08, o.y0 - 0.1, c0, o.a1 + 0.08, o.y1 + 0.1, c0 + 0.03, { faces: 'Cyaa' });
    g.mat('wood', '#6a4a32', { rough: -0.1 }); M.box(o.a0 - 0.08, 0.88, c0, o.a1 + 0.08, 0.92, c0 + 0.24, { bevel: 0.008 });
  });
  for (let i = 0; i < n; i++) {
    const a0 = o.a0 + i * (pw + gap), a1 = a0 + pw, am = (a0 + a1) / 2;
    panels.push([am, pw]);
    g.mat('paper', i % 5 === 4 ? '#e4d9c0' : '#efe8d6'); M.box(a0, o.y0, c0 + 0.03, a1, o.y1, c0 + 0.045, { faces: 'C' });
    if (o.skip && o.skip.indexOf(i) >= 0) continue;
    g.mat('plain', '#2b1838'); M.box(a0 + 0.07, o.y1 - 0.16, c0 + 0.045, a1 - 0.07 - r.f(0, 0.25), o.y1 - 0.08, c0 + 0.047, { faces: 'C' });
    g.mat('plain', '#3a3330');
    const lh = o.big ? 0.075 : 0.05, th = o.big ? 0.013 : 0.007, nl = Math.floor((o.y1 - o.y0 - 0.3) / lh);
    for (let k = 0; k < nl; k++) {
      if (r.chance(0.12)) continue;
      const ly = o.y1 - 0.26 - k * lh, lw = (pw - 0.14) * (k % 6 === 5 ? r.f(0.2, 0.5) : r.f(0.7, 1.0));
      M.box(a0 + 0.07, ly - th, c0 + 0.045, a0 + 0.07 + lw, ly + th, c0 + 0.047, { faces: 'C' });
    }
  }
  s.flush({ tier: 'd', cast: false });
  // the picture lamps: a bronze arm and a tube over every panel, glowing softly while the room is open
  for (const [am, aw] of panels) {
    g.mat('cast', CR.bronze, { rough: -0.2 }); M.tube([[am, o.y1 + 0.04, c0 + 0.03], [am, o.y1 + 0.14, c0 + 0.14]], 0.008, { segs: 4 });
    if (o.lit) g.mat('diffuser', '#f6e6c4', { emissive: o.big ? 1.2 : 0.65, lamp: false }); else g.mat('glaze', '#8a8070', { rough: -0.2 });
    M.box(am - aw * 0.38, o.y1 + 0.12, c0 + 0.12, am + aw * 0.38, o.y1 + 0.16, c0 + 0.17, { bevel: 0.01 });
  }
  s.flush({ tier: 'd', cast: false });
  return { panels, pw };
}

// A run of drawer cabinets along a (centred on c, drawers on both faces): the answers kept, every Passing. Returns the
// cabinets' a-starts. o: { wood, card, pull }
export function drawCabinets(M, a0, a1, c, o) {
  const L = M.L, s = L.s, g = L.g, uw = 0.92, n = Math.max(1, Math.floor((a1 - a0) / uw)), w = (a1 - a0) / n, hd = 0.3, h = 1.22, wood = o.wood || '#5a3d28';
  s.structure(() => {
    g.mat('wood', wood, { rough: -0.05 }); M.box(a0, 0.06, c - hd, a1, h, c + hd, { aoBottom: 0.6 });
    g.mat('wood', shadeHex(wood, 0.7)); M.box(a0 + 0.03, 0, c - hd + 0.04, a1 - 0.03, 0.06, c + hd - 0.04, { faces: 'aAcC' });
    g.mat('wood', shadeHex(wood, 1.25), { rough: -0.15 }); M.box(a0 - 0.02, h, c - hd - 0.02, a1 + 0.02, h + 0.035, c + hd + 0.02, { bevel: 0.01 });
  });
  M.solid(a0, 0, c - hd, a1, h + 0.04, c + hd);
  s.detail(() => {
    for (let i = 0; i < n; i++) {
      const u0 = a0 + i * w;
      for (const side of [-1, 1]) {
        const cf = c + side * hd, f = side > 0 ? 'C' : 'c';
        for (let row = 0; row < 5; row++) for (let col = 0; col < 3; col++) {
          const da0 = u0 + 0.04 + col * (w - 0.08) / 3 + 0.012, da1 = u0 + 0.04 + (col + 1) * (w - 0.08) / 3 - 0.012;
          const y0 = 0.12 + row * 0.215 + 0.012, y1 = y0 + 0.19;
          g.mat('wood', shadeHex(wood, 1.08 + ((i + row + col) % 3) * 0.04)); M.box(da0, y0, cf, da1, y1, cf + side * 0.012, { faces: f });
          g.mat('paper', o.card || '#efe6d2'); M.box((da0 + da1) / 2 - 0.05, y1 - 0.07, cf + side * 0.012, (da0 + da1) / 2 + 0.05, y1 - 0.025, cf + side * 0.014, { faces: f });
          g.mat('cast', o.pull || CR.bronze, { rough: -0.2 }); M.box((da0 + da1) / 2 - 0.035, y0 + 0.06, cf + side * 0.012, (da0 + da1) / 2 + 0.035, y0 + 0.085, cf + side * 0.03, { faces: f + 'yY' });
        }
      }
    }
  });
  return { n, w, h, hd };
}

// A long reading table with chairs both sides, bound books of the answers on it. Returns seats [[a, c, yawDir(dc)]].
export function drawTable(M, a0, a1, c, o) {
  const L = M.L, s = L.s, g = L.g, r = o.r, seats = [];
  const len = a1 - a0, n = Math.max(1, Math.round(len / 2.6)), tw = len / n;
  for (let i = 0; i < n; i++) {
    const am = a0 + tw * (i + 0.5);
    M.prop('table', am, 0, c, M.yaw(0, 1), { w: Math.min(2.4, tw - 0.2), d: 0.9, h: 0.74, wood: o.wood || '#6a4a32' });
    for (const sd of [-1, 1]) for (const da of [-0.5, 0.5]) {
      if (r.chance(0.2)) continue;
      M.prop('chair', am + da + r.f(-0.08, 0.08), 0, c + sd * 0.72, M.yaw(0, -sd) + r.f(-0.2, 0.2), { wood: o.wood || '#6a4a32', seat: o.seat });
      seats.push([am + da, c + sd * 0.7, -sd]);
    }
  }
  // bound books, closed and open, along the tables
  s.detail(() => {
    for (let a = a0 + 0.3; a < a1 - 0.3; a += r.f(0.35, 0.8)) {
      const cc = c + r.f(-0.25, 0.25), bw = r.f(0.18, 0.26), bd = bw * 1.35;
      if (r.chance(0.12)) { g.mat('paper', '#e8e0cc', { rough: 0.3 }); M.box(a - bw, 0.74, cc - bd / 2, a + bw, 0.755, cc + bd / 2, { faces: 'Y' }); }
      else { g.mat('weave', [CR.plum, CR.indigo, CR.umber, CR.slate][r.i(0, 3)]); M.box(a - bw / 2, 0.74, cc - bd / 2, a + bw / 2, 0.74 + r.f(0.03, 0.07), cc + bd / 2, { bevel: 0.006 }); }
    }
  });
  return seats;
}

// The group end: a long bench (two rows) facing the end wall at aEnd, big speakers either side of a felt panel, a low
// lamp over it. cm: the middle of the end's c range. Returns { benches: [[a, c]], spk: [a, y, c] }.
export function drawGroupEnd(M, aEnd, c0, c1, o) {
  const L = M.L, s = L.s, g = L.g, cm = (c0 + c1) / 2, span = Math.min(7.2, c1 - c0 - 1.6), wood = o.wood || '#5a3d28';
  // the end wall's felt and the two cabinets
  s.structure(() => {
    g.mat('felt', o.felt, { rough: 0.1 }); M.box(aEnd - 0.08, 0.3, cm - span / 2, aEnd - 0.02, 2.9, cm + span / 2, { bevel: 0.03 });
    g.mat('wood', shadeHex(wood, 1.1), { rough: -0.1 });
    for (const sg of [-1, 1]) M.box(aEnd - 0.55, 0, cm + sg * (span / 2 - 0.1) - 0.45, aEnd - 0.03, 1.75, cm + sg * (span / 2 - 0.1) + 0.45, { bevel: 0.02 });
    g.mat('felt', '#2a2624');
    for (const sg of [-1, 1]) for (const y of [0.45, 1.2]) M.box(aEnd - 0.56, y - 0.28, cm + sg * (span / 2 - 0.1) - 0.32, aEnd - 0.55, y + 0.28, cm + sg * (span / 2 - 0.1) + 0.32, { faces: 'a' });
    g.mat('wood', wood); M.box(aEnd - 1.6, 0, cm - span / 2 + 0.6, aEnd - 0.6, 0.18, cm + span / 2 - 0.6, { bevel: 0.015 });
  });
  for (const sg of [-1, 1]) M.solid(aEnd - 0.55, 0, cm + sg * (span / 2 - 0.1) - 0.45, aEnd - 0.03, 1.75, cm + sg * (span / 2 - 0.1) + 0.45);
  const benches = [];
  for (const da of [2.5, 3.7]) {
    const bl = Math.min(3.4, (span - 0.6) / 2);
    for (const sg of [-1, 1]) {
      const bc = cm + sg * (bl / 2 + 0.25);
      M.prop('bench', aEnd - da, 0, bc, M.yaw(1, 0), { w: bl, back: true, wood, metal: '#3a3530' });
      benches.push([aEnd - da, bc, bl]);
    }
  }
  return { benches, spk: [aEnd - 0.7, 1.3, cm], cm, span };
}

// A plain lectern with a book open on it (the visitors' book), at (a, c), facing da/dc.
export function drawLectern(M, a, c, da, dc, wood) {
  const L = M.L, s = L.s, g = L.g;
  s.detail(() => {
    g.mat('wood', wood || '#5a3d28', { rough: -0.05 });
    M.box(a - 0.05, 0, c - 0.05, a + 0.05, 1.0, c + 0.05, { bevel: 0.008 });
    M.box(a - 0.22, 0, c - 0.18, a + 0.22, 0.04, c + 0.18, { bevel: 0.01 });
    M.box(a - 0.3, 1.0, c - 0.22, a + 0.3, 1.05, c + 0.22, { bevel: 0.01 });
    g.mat('paper', '#f1e8d4'); M.box(a - 0.26, 1.05, c - 0.18, a + 0.26, 1.07, c + 0.18, { faces: 'Y' });
    g.mat('plain', '#3a3330'); for (let k = 0; k < 6; k++) M.box(a - 0.22, 1.071, c - 0.14 + k * 0.05, a - 0.02 - (k % 3) * 0.04, 1.072, c - 0.13 + k * 0.05, { faces: 'Y' });
    g.mat('cast', CR.bronze); M.tube([[a + 0.25, 1.07, c + 0.1], [a + 0.32, 0.9, c + 0.16], [a + 0.12, 0.8, c + 0.12]], 0.004, { segs: 3 });
  });
  M.solid(a - 0.3, 0, c - 0.22, a + 0.3, 1.05, c + 0.22);
  void da; void dc;
}

// A rail of hooks on a wall along a at c (facing dc), with what hangs on them: 'sash' (peal), 'trumpet' (listening),
// 'plugs' (ringside), 'gloves' (hands).
export function drawHooks(M, c, a0, a1, dc, kind, cols, r) {
  const L = M.L, s = L.s, g = L.g;
  s.detail(() => {
    g.mat('wood', '#5a3d28'); M.box(a0, 1.62, c, a1, 1.72, c + dc * 0.03, { bevel: 0.006 });
    for (let a = a0 + 0.15, k = 0; a < a1 - 0.1; a += 0.32, k++) {
      g.mat('cast', CR.bronze, { rough: -0.2 }); M.tube([[a, 1.67, c + dc * 0.03], [a, 1.67, c + dc * 0.09], [a, 1.71, c + dc * 0.1]], 0.007, { segs: 3 });
      if (r.chance(0.2)) continue;
      if (kind === 'sash') {
        g.mat('stripe', cols[k % cols.length]); M.box(a - 0.05, 0.95 + r.f(0, 0.15), c + dc * 0.06, a + 0.05, 1.66, c + dc * 0.075, { faces: dc > 0 ? 'Cy' : 'cy' });
      } else if (kind === 'trumpet') {
        g.mat('cast', shadeHex(CR.bronze, r.f(0.8, 1.05)), { rough: -0.15 });
        M.lathe(a, c + dc * 0.1, [[0.012, 1.64], [0.016, 1.57], [0.03, 1.45], [0.058, 1.33], [0.066, 1.31], [0.06, 1.31]], { segs: 10, capTop: false, capBottom: false });
      } else if (kind === 'plugs') {
        g.mat('weave', cols[k % cols.length]); M.tube([[a, 1.66, c + dc * 0.09], [a - 0.04, 1.4, c + dc * 0.1], [a + 0.04, 1.4, c + dc * 0.1], [a, 1.66, c + dc * 0.09]], 0.004, { segs: 3 });
      } else {
        g.mat('weave', CR.glove); M.box(a - 0.05, 1.42, c + dc * 0.05, a + 0.05, 1.64, c + dc * 0.08, { bevel: 0.02 });
      }
    }
  });
}
void Rng;

