// Parts of the spinball hall: a low stand of rows, a hoop on a post, scarves on a rail, a string net of balls, the kit
// room, and figures on the scoring slate. All drawn in the lot's (p, q) (q along the drum's axis, p round it).
import { KW, digitBars } from './lots_special_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

// A stand of n rows along q from q0 to q1. The front row's edge is at p = pf; the rows climb away from the pitch the
// way dir says (+1 toward +p, -1 toward -p). Each row is `rd` deep and `rh` higher than the last. Returns the seat
// line of each row: [{ p, y }], for spots. o: { tint, seat, rail, end }
export function stand(L, pf, dir, q0, q1, n, o = {}) {
  const s = L.s, g = L.g, rd = o.rd || 0.95, rh = o.rh || 0.44, rows = [];
  for (let k = 0; k < n; k++) {
    const a = pf + dir * k * rd, b = pf + dir * (k + 1) * rd, y = rh * (k + 1);
    L.block(Math.min(a, b), 0, q0, Math.max(a, b), y, q1, 'panel', shadeHex(o.tint || KW.slate, 1 - k * 0.05), { bevel: 0.01 });
    rows.push({ p: a + dir * 0.32, y });
  }
  const back = pf + dir * n * rd, top = rh * n;
  s.structure(() => {
    // seat boards on every row's nose, in ash
    g.mat('wood', o.seat || KW.ash, { rough: -0.05 });
    for (let k = 0; k < n; k++) { const a = pf + dir * k * rd, y = rh * (k + 1); L.box(Math.min(a, a + dir * 0.42), y, q0 + 0.05, Math.max(a, a + dir * 0.42), y + 0.04, q1 - 0.05, { bevel: 0.01 }); }
    // the end panels, in wingtip, and a rail along the back
    g.mat('paint', o.end || KW.wingtip);
    for (const q of [q0, q1]) L.box(Math.min(pf, back), 0, q - 0.04, Math.max(pf, back), top + 0.12, q + 0.04);
  });
  s.furniture(() => {
    g.mat('cast', o.rail || KW.wingtip, { rough: -0.2 });
    const rp = back - dir * 0.08;
    L.tube([[rp, top + 1.0, q0 + 0.05], [rp, top + 1.0, q1 - 0.05]], 0.03, { segs: 6 });
    const nPost = Math.max(2, Math.round((q1 - q0) / 2.6));
    for (let i = 0; i <= nPost; i++) { const q = q0 + 0.05 + (q1 - q0 - 0.1) * i / nPost; L.tube([[rp, top, q], [rp, top + 1.0, q]], 0.025, { segs: 6 }); }
  });
  return { rows, back, top };
}

// A hoop on a post: the ring flat at height y, centre (p, q); the post stands `off` behind it along q (sq = which way
// is behind: -1 toward -q). A net hangs from the ring. tint is the post's band.
export function hoop(L, p, q, y, sq, tint) {
  const s = L.s, g = L.g, pq = q + sq * 0.95, R = 0.3;
  s.furniture(() => {
    g.mat('cast', KW.wingtip, { rough: -0.2 });
    L.cyl(p, 0, pq, 0.07, y + 0.45, { segs: 10 });
    L.cyl(p, 0, pq, 0.26, 0.08, { segs: 12 });
    L.tube([[p, y + 0.32, pq], [p, y + 0.12, q + sq * (R + 0.04)]], 0.035, { segs: 6 });
    L.tube([[p, y - 0.25, pq], [p, y - 0.02, q + sq * (R + 0.04)]], 0.025, { segs: 6 });
    g.mat('paint', tint); L.cyl(p, 1.6, pq, 0.075, 0.5, { segs: 10 });
    // a board behind the ring, on the post's side, so the hoop reads from across the hall: white with a band
    const bq = q + sq * (R + 0.12);
    g.mat('paint', KW.under); L.box(p - 0.75, y - 0.15, bq - 0.025, p + 0.75, y + 0.85, bq + 0.025);
    g.mat('paint', tint); L.box(p - 0.76, y - 0.16, bq - 0.03, p + 0.76, y - 0.06, bq + 0.03); L.box(p - 0.76, y + 0.76, bq - 0.03, p + 0.76, y + 0.86, bq + 0.03);
    L.box(p - 0.76, y - 0.16, bq - 0.03, p - 0.66, y + 0.86, bq + 0.03); L.box(p + 0.66, y - 0.16, bq - 0.03, p + 0.76, y + 0.86, bq + 0.03);
    g.mat('paint', KW.red); L.box(p - 0.25, y + 0.05, bq - sq * 0.035, p + 0.25, y + 0.45, bq - sq * 0.03, { faces: sq < 0 ? 'Q' : 'q' });
    g.mat('paint', KW.red); const ring = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; ring.push([p + R * Math.cos(a), y, q + R * Math.sin(a)]); }
    L.tube(ring, 0.018, { segs: 5, closed: true });
  });
  s.deco(() => {
    g.mat('weave', KW.cord, { rough: 0.3 });
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, a2 = a + 0.5; L.tube([[p + R * Math.cos(a), y, q + R * Math.sin(a)], [p + 0.17 * Math.cos(a2), y - 0.42, q + 0.17 * Math.sin(a2)]], 0.006, { segs: 3 }); }
    const low = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; low.push([p + 0.17 * Math.cos(a), y - 0.42, q + 0.17 * Math.sin(a)]); }
    L.tube(low, 0.006, { segs: 3, closed: true });
  });
  return { p, q, y, R };
}

// Scarves knotted on a rail at height y along q from q0 to q1, at p, hanging toward the pitch side `dir`. Two colours
// in bands, a fringe; `every` metres apart on average, with gaps.
export function scarves(L, p, y, q0, q1, cols, every, dir, seed) {
  const g = L.g; let k = 0;
  for (let q = q0 + 0.3; q < q1 - 0.2; q += every * (0.7 + ((k * 37 + seed) % 7) / 10), k++) {
    if ((k * 13 + seed) % 5 === 0) continue;
    const len = 0.6 + ((k * 7 + seed) % 4) * 0.08, pp = p + dir * 0.04, nb = 5;
    for (let b = 0; b < nb; b++) { g.mat('knit', cols[b % 2]); L.box(pp - 0.012, y - len * (b + 1) / nb, q - 0.09, pp + 0.012, y - len * b / nb, q + 0.09); }
    g.mat('knit', cols[0]); L.box(pp - 0.03, y - 0.05, q - 0.1, pp + 0.03, y + 0.05, q + 0.1);
  }
}

// A string net of balls hanging from a peg at (p, y, q): n balls in the eleven's colours.
export function ballNet(L, p, y, q, n, cols) {
  const g = L.g;
  g.mat('weave', KW.cord); L.tube([[p, y, q], [p, y - 0.25, q]], 0.008, { segs: 3 });
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 3), a = (i % 3) * 2.1 + row, r = row ? 0.1 : 0.06;
    g.mat('cane', cols[i % cols.length], { rough: -0.1 });
    L.ball(p + r * Math.cos(a), y - 0.36 - row * 0.2, q + r * Math.sin(a), 0.105, 0.105, 0.105, { segs: 8, rings: 6 });
  }
  g.mat('weave', KW.cord); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; L.tube([[p, y - 0.24, q], [p + 0.19 * Math.cos(a), y - 0.5, q + 0.19 * Math.sin(a)], [p + 0.12 * Math.cos(a), y - 0.36 - Math.ceil(n / 3) * 0.2, q + 0.12 * Math.sin(a)]], 0.005, { segs: 3 }); }
}

// The kit room: a low walled bay [p0, q0, p1, q1] with its open side facing the pitch along `open` ('p0' | 'p1' |
// 'q0' | 'q1'), shelves of boots, balls in nets on pegs, a stitching bench. Height 2.6.
export function kitRoom(L, p0, q0, p1, q1, open, cols, tint) {
  const s = L.s, g = L.g, h = 2.6, wo = { tint, mat: 'plaster', skirt: KW.wingtip, t: 0.12 };
  if (open !== 'p0') L.wallQ(p0, q0, q1, 0, h, wo);
  if (open !== 'p1') L.wallQ(p1, q0, q1, 0, h, wo);
  if (open !== 'q0') L.wallP(q0, p0, p1, 0, h, wo);
  if (open !== 'q1') L.wallP(q1, p0, p1, 0, h, wo);
  const wq = open === 'q0' || open === 'q1', mid = wq ? (p0 + p1) / 2 : (q0 + q1) / 2;
  // a lintel over the open side, with a stripe of the eleven's colour
  s.structure(() => {
    g.mat('paint', KW.wingtip);
    if (wq) { const q = open === 'q0' ? q0 : q1; L.box(p0, h - 0.4, q - 0.06, p1, h, q + 0.06); g.mat('paint', cols[0]); L.box(p0, h - 0.34, q - 0.07, p1, h - 0.22, q + 0.07); }
    else { const p = open === 'p0' ? p0 : p1; L.box(p - 0.06, h - 0.4, q0, p + 0.06, h, q1); g.mat('paint', cols[0]); L.box(p - 0.07, h - 0.34, q0, p + 0.07, h - 0.22, q1); }
    // a roof board, so it reads as a room in the hall
    g.mat('panel', KW.under); L.box(p0, h, q0, p1, h + 0.06, q1);
  });
  // the back of the bay: pegs of ball nets on one wall, boot shelves on the other, the stitching bench in the middle
  const backIsP = !wq, bp = open === 'p0' ? p1 - 0.3 : p0 + 0.3, bq = open === 'q0' ? q1 - 0.3 : q0 + 0.3;
  s.detail(() => {
    for (let i = 0; i < 5; i++) {
      const u = 0.15 + i * 0.17;
      if (backIsP) ballNet(L, bp, 2.05, q0 + (q1 - q0) * u, 3 + (i % 2) * 3, [cols[i % 2], KW.chalk]);
      else ballNet(L, p0 + (p1 - p0) * u, 2.05, bq, 3 + (i % 2) * 3, [cols[i % 2], KW.chalk]);
    }
    // boots in pairs on a low shelf along the back, with tags
    g.mat('wood', KW.ash);
    if (backIsP) L.box(bp - 0.2, 0.35, q0 + 0.3, bp + 0.2, 0.39, q1 - 0.3); else L.box(p0 + 0.3, 0.35, bq - 0.2, p1 - 0.3, 0.39, bq + 0.2);
    for (let i = 0; i < 8; i++) {
      const u = 0.12 + i * 0.1, c = i % 3 ? KW.charcoal : shadeHex(KW.fawn, 0.7);
      for (const dx of [-0.07, 0.07]) {
        g.mat('cane', c);
        if (backIsP) L.box(bp - 0.12, 0.39, q0 + (q1 - q0) * u + dx - 0.05, bp + 0.12, 0.52, q0 + (q1 - q0) * u + dx + 0.05, { bevel: 0.02 });
        else L.box(p0 + (p1 - p0) * u + dx - 0.05, 0.39, bq - 0.12, p0 + (p1 - p0) * u + dx + 0.05, 0.52, bq + 0.12, { bevel: 0.02 });
      }
      g.mat('paper', KW.red);
      if (backIsP) L.box(bp + 0.12, 0.44, q0 + (q1 - q0) * u - 0.03, bp + 0.13, 0.5, q0 + (q1 - q0) * u + 0.03);
      else L.box(p0 + (p1 - p0) * u - 0.03, 0.44, bq + 0.12, p0 + (p1 - p0) * u + 0.03, 0.5, bq + 0.13);
    }
  });
  return { mid, h };
}

// Figures on a wall facing -q at q = qw (the back wall): the number n in `nd` digits, the right-hand digit's cell
// starting at pR, bottom at y0, sz the cell's width (it is twice as tall). rs: +1 if a viewer facing +q has +p on the
// right. H is a mover's helper (lot points).
export function wallFigures(H, n, nd, pL, y0, qw, sz, rs) {
  let v = Math.max(0, Math.floor(n));
  const ds = []; for (let i = 0; i < nd; i++) { ds.unshift(v % 10); v = Math.floor(v / 10); }
  ds.forEach((d, i) => {
    for (const b of digitBars(d, 0.2)) {
      const u0 = (i * 1.45 + b[0]) * sz, u1 = (i * 1.45 + b[2]) * sz;
      const pa = pL + u0 * rs, pb = pL + u1 * rs;
      H.box(Math.min(pa, pb), y0 + b[1] * sz, qw - 0.035, Math.max(pa, pb), y0 + b[3] * sz, qw);
    }
  });
}
void mixHex;
