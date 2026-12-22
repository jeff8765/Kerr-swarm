// special.spinball: what is drawn, and how a ball flies. The court runs along the axis (q); round the drum (p) a ball
// is pushed off its line: a ball moving spinward at v is pushed down by 2 Omega v, anti it is lifted by as much, and a
// ball rising or falling is pushed spinward or anti by 2 Omega times its upward speed (the dropped cup that lands anti).
import { shadeHex } from '../../core/util.js';
import { CR } from './lots_special_kit.js';

export const OMEGA = 0.0572;               // the drum's spin, rad/s (the design's number; floor speed V = 0.0572 r)
export const BALL_R = 0.11;

// Fly a ball. from [p, y, q], vel [vp, vy, vq]; o: { g (m/s2), sp (+1 if +p is spinward, else -1), box: [p0, q0, p1, q1]
// (walls), hoop: { p, y, q, r } (a ring facing along q), catcher: { p, y, q, r }, T (max seconds) }.
// Returns { pts: [[t, p, y, q]...], bounces: [t...], hit: { kind: 'hoop' | 'catch', t } | null, end }.
export function fly(from, vel, o) {
  const dt = 1 / 90, pts = [], bounces = [];
  let [p, y, q] = from, [vp, vy, vq] = vel, t = 0, hit = null, rest = 0;
  const g = o.g, sp = o.sp, box = o.box, Tm = o.T || 4;
  pts.push([0, p, y, q]);
  while (t < Tm) {
    // Coriolis in the frame of the floor: spinward speed pushes down, upward speed pushes spinward
    const vs = vp * sp, ay = -g - 2 * OMEGA * vs, as = 2 * OMEGA * vy;
    vp += as * sp * dt; vy += ay * dt; const qPrev = q;
    p += vp * dt; y += vy * dt; q += vq * dt; t += dt;
    if (o.hoop && !hit) { const H = o.hoop; if ((qPrev - H.q) * (q - H.q) <= 0 && Math.hypot(p - H.p, y - H.y) < H.r - BALL_R * 0.6) hit = { kind: 'hoop', t }; }
    if (o.catcher && !hit) { const C = o.catcher; if (Math.hypot(p - C.p, y - C.y, q - C.q) < C.r) { hit = { kind: 'catch', t }; pts.push([t, p, y, q]); break; } }
    if (y < BALL_R) { y = BALL_R; if (Math.abs(vy) > 0.6) { vy = -vy * 0.55; vp *= 0.82; vq *= 0.82; bounces.push(t); } else { vy = 0; vp *= 0.96; vq *= 0.96; rest += dt; } }
    if (box) {
      if (p < box[0] + BALL_R) { p = box[0] + BALL_R; vp = Math.abs(vp) * 0.5; bounces.push(t); }
      if (p > box[2] - BALL_R) { p = box[2] - BALL_R; vp = -Math.abs(vp) * 0.5; bounces.push(t); }
      if (q < box[1] + BALL_R) { q = box[1] + BALL_R; vq = Math.abs(vq) * 0.5; bounces.push(t); }
      if (q > box[3] - BALL_R) { q = box[3] - BALL_R; vq = -Math.abs(vq) * 0.5; bounces.push(t); }
    }
    pts.push([t, p, y, q]);
    if (rest > 0.4 || (Math.hypot(vp, vq) < 0.2 && y <= BALL_R + 0.001)) break;
  }
  return { pts, bounces, hit, end: t };
}
// Where a pass aimed with gravity alone would be: the velocity that reaches `to` in time T, ignoring the spin.
export function aim(from, to, T, g) {
  return [(to[0] - from[0]) / T, (to[1] - from[1] + 0.5 * g * T * T) / T, (to[2] - from[2]) / T];
}
// The same, allowing for the spin (as the court's best players do): nudge the aim until the ball arrives.
export function aimTrue(from, to, T, o) {
  let v = aim(from, to, T, o.g);
  for (let k = 0; k < 4; k++) {
    const f = fly(from, v, { g: o.g, sp: o.sp, T: T + 0.02 }), last = sampleAt(f.pts, T);
    v = [v[0] + (to[0] - last[0]) / T, v[1] + (to[1] - last[1]) / T, v[2] + (to[2] - last[2]) / T];
  }
  return v;
}
// The ball's place at time t along a flight
export function sampleAt(pts, t) {
  if (t <= 0) return pts[0].slice(1);
  const n = pts.length; if (t >= pts[n - 1][0]) return pts[n - 1].slice(1);
  let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m][0] <= t) lo = m; else hi = m; }
  const a = pts[lo], b = pts[hi], u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]);
  return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u];
}

// A ball in a mover, about its centre: two colours in quarters, a stitched seam.
export function drawBall(H, p, y, q, c1, c2) {
  const r = BALL_R;
  H.mat('weave', c1); H.ball(p, y, q, r, r, { segs: 10, rings: 7 });
  H.mat('weave', c2); H.box(p - r * 1.01, y - 0.012, q - r * 0.3, p + r * 1.01, y + 0.012, q + r * 0.3);
  H.box(p - r * 0.3, y - 0.012, q - r * 1.01, p + r * 0.3, y + 0.012, q + r * 1.01);
}

// A terrace of standing room along q, stepping up away from the court. o: { pe (court-side edge), dir (+1: steps go
// toward +p), q0, q1, n, rise, tread, stone, rail }. Returns standing places [{ p, y, q }] and the back edge p.
export function terrace(L, o) {
  const s = L.s, g = L.g, n = o.n || 3, rise = o.rise || 0.38, tread = o.tread || 0.85, d = o.dir;
  const places = [];
  for (let k = 0; k < n; k++) {
    const a = o.pe + d * k * tread, b = o.pe + d * n * tread, y = (k + 1) * rise;
    L.block(Math.min(a, b), 0, o.q0, Math.max(a, b), y, o.q1, 'stone', shadeHex(o.stone, 1 - k * 0.04), { bevel: 0.01, faces: 'Y' + (d > 0 ? 'p' : 'P') + 'qQ' });
    g.mat('cast', CR.bronze, { rough: -0.2 }); L.box(Math.min(a, a + d * 0.05), y - 0.02, o.q0, Math.max(a, a + d * 0.05), y, o.q1, { faces: 'Y' + (d > 0 ? 'p' : 'P') });
    // a rail along the front of each step, on posts, to lean on
    const rp = a + d * 0.12;
    g.mat('cast', o.rail || CR.pewter, { rough: -0.15 }); L.tube([[rp, y + 1.0, o.q0 + 0.3], [rp, y + 1.0, o.q1 - 0.3]], 0.024, { segs: 6 });
    for (let q = o.q0 + 0.3; q <= o.q1 - 0.25; q += 2.4) L.tube([[rp, y, q], [rp, y + 1.0, q]], 0.018, { segs: 5 });
    s.flush({ tier: 's' });
    for (let q = o.q0 + 1.2; q < o.q1 - 1.0; q += 1.5) places.push({ p: a + d * tread * 0.55, y, q });
  }
  // the first rail at the court's edge, waist high, so nobody steps onto the court
  g.mat('cast', o.rail || CR.pewter, { rough: -0.15 }); L.tube([[o.pe - d * 0.05, 1.0, o.q0 + 0.3], [o.pe - d * 0.05, 1.0, o.q1 - 0.3]], 0.026, { segs: 6 });
  for (let q = o.q0 + 0.3; q <= o.q1 - 0.25; q += 2.0) L.tube([[o.pe - d * 0.05, 0, q], [o.pe - d * 0.05, 1.0, q]], 0.02, { segs: 5 });
  s.flush({ tier: 's' });
  L.solid(Math.min(o.pe - d * 0.08, o.pe - d * 0.02), 0, o.q0, Math.max(o.pe - d * 0.08, o.pe - d * 0.02), 1.0, o.q1);
  return { places, back: o.pe + d * n * tread, top: n * rise };
}

// The hoop at an end of the court: a vertical ring facing along q on a frame, a felt pad behind it, a net bag.
export function hoop(L, pc, q, face, o) {
  const s = L.s, g = L.g, y = o.y || 2.4, R = o.r || 0.45, back = q - face * 0.5;
  g.mat('cast', shadeHex(CR.slate, 0.8), { rough: -0.1 });
  for (const sg of [-1, 1]) L.tube([[pc + sg * (R + 0.35), 0, back], [pc + sg * (R + 0.35), y + R + 0.5, back]], 0.05, { segs: 8 });
  L.tube([[pc - R - 0.35, y + R + 0.5, back], [pc + R + 0.35, y + R + 0.5, back]], 0.04, { segs: 6 });
  for (const sg of [-1, 1]) L.tube([[pc + sg * (R + 0.35), y, back], [pc + sg * R * 0.98, y, q]], 0.025, { segs: 5 });
  const ring = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2; ring.push([pc + Math.cos(a) * R, y + Math.sin(a) * R, q]); }
  g.mat('paint', o.ring || CR.primrose, { rough: -0.1 }); L.tube(ring, 0.032, { segs: 6 });
  // the net bag behind the ring: a few cords gathered to a knot
  g.mat('weave', CR.cream);
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; L.tube([[pc + Math.cos(a) * R, y + Math.sin(a) * R, q], [pc + Math.cos(a) * R * 0.4, y + Math.sin(a) * R * 0.4 - 0.15, q - face * 0.35], [pc, y - 0.3, q - face * 0.45]], 0.006, { segs: 3 }); }
  s.flush({ tier: 'd' });
  L.post(pc - R - 0.35, back, 0.06, 0, y + R + 0.5); L.post(pc + R + 0.35, back, 0.06, 0, y + R + 0.5);
  return { p: pc, y, q, r: R };
}

// A score dial on a wall along p at q = c, facing dir in q: a disc with 21 marks, a coloured band under it for the team.
export function dialFace(L, p, y, c, dir, team) {
  const s = L.s, g = L.g, R = 0.55, d = (v) => c + dir * v;
  g.mat('paint', shadeHex(CR.charcoal, 0.9)); L.box(p - R - 0.08, y - R - 0.08, Math.min(d(0), d(0.04)), p + R + 0.08, y + R + 0.08, Math.max(d(0), d(0.04)), { bevel: 0.02 });
  g.mat('paint', CR.cream); L.box(p - R, y - R, Math.min(d(0.04), d(0.05)), p + R, y + R, Math.max(d(0.04), d(0.05)), { faces: dir > 0 ? 'Q' : 'q' });
  g.mat('paint', CR.ink);
  for (let k = 0; k < 21; k++) { const a = k / 21 * Math.PI * 2, rr = k % 5 === 0 ? 0.36 : 0.42, x0 = p + Math.sin(a) * rr, y0 = y + Math.cos(a) * rr, x1 = p + Math.sin(a) * 0.5, y1 = y + Math.cos(a) * 0.5; L.tube([[x0, y0, d(0.055)], [x1, y1, d(0.055)]], k % 5 === 0 ? 0.014 : 0.008, { segs: 3 }); }
  g.mat('weave', team); L.box(p - R, y - R - 0.42, Math.min(d(0), d(0.05)), p + R, y - R - 0.14, Math.max(d(0), d(0.05)), { bevel: 0.01 });
  s.flush({ tier: 'd', cast: false });
}
export function drawPointer(H, p, y, c, dir) {
  const d = (v) => c + dir * v;
  H.mat('paint', CR.ink); H.box(p - 0.025, y - 0.08, Math.min(d(0.06), d(0.075)), p + 0.025, y + 0.46, Math.max(d(0.06), d(0.075)));
  H.mat('cast', CR.bronze); H.cyl(p, y - 0.03, (d(0.06) + d(0.08)) / 2, 0.05, 0.06, { segs: 8 });
}

// Chalked lines on the court floor: the boundary, the centre line across, a throwing mark at each end, catchers' rings.
export function courtLines(L, p0, q0, p1, q1, marks, tint) {
  const s = L.s, g = L.g, w = 0.08, y = 0.014;
  g.mat('plain', tint || '#efe8d6', { rough: 0.2 });
  L.box(p0, y, q0, p1, y + 0.002, q0 + w, { faces: 'Y' }); L.box(p0, y, q1 - w, p1, y + 0.002, q1, { faces: 'Y' });
  L.box(p0, y, q0, p0 + w, y + 0.002, q1, { faces: 'Y' }); L.box(p1 - w, y, q0, p1, y + 0.002, q1, { faces: 'Y' });
  const qm = (q0 + q1) / 2; L.box(p0, y, qm - w / 2, p1, y + 0.002, qm + w / 2, { faces: 'Y' });
  for (const qe of [q0 + 7, q1 - 7]) L.box(p0, y, qe - w / 2, p1, y + 0.002, qe + w / 2, { faces: 'Y' });
  for (const m of marks) { const seg = 16; for (let k = 0; k < seg; k++) { const a = k / seg * Math.PI * 2, b = (k + 0.6) / seg * Math.PI * 2; L.tube([[m[0] + Math.cos(a) * m[2], y + 0.002, m[1] + Math.sin(a) * m[2]], [m[0] + Math.cos(b) * m[2], y + 0.002, m[1] + Math.sin(b) * m[2]]], 0.022, { segs: 3 }); } }
  s.flush({ tier: 'd', cast: false });
}
