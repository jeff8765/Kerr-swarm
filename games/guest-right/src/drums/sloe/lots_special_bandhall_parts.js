// The band hall's horns (content/drums/sloe.md, section 5, `bandhall`): every tube 1.8 times its old length. Each
// drawer takes X, which is either the lot's L or a mover's H: both draw quads and tubes at lot points (p, y, q), and
// X.m(mat, tint) sets the material. Trombones 4.9 m (slide 1.35 m out in first position, 2.4 m in seventh), tubas
// 9.9 m coiled twice round the chair, long horns 6.6 m folded once.
import { SL, mover } from './lots_special_kit.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// Wrap the lot's L or a mover's H so both draw alike.
export function drawer(L, H) {
  if (H) return { quad: (a, b, c, d, o) => H.quad(a, b, c, d, o), tube: (p, r, o) => H.tube(p, r, o), box: (...a) => H.box(...a), m: (n, t, o) => H.G.mat(n, t, o) };
  return { quad: (a, b, c, d, o) => L.quad(a, b, c, d, o), tube: (p, r, o) => L.tube(p, r, o), box: (...a) => L.box(...a), m: (n, t, o) => L.g.mat(n, t, o) };
}

// A truncated cone from lot point a to b, radii r0 to r1, both faces (a bell is seen from inside).
export function cone(X, a, b, r0, r1, n) {
  const d = nrm(sub(b, a)), u = nrm(Math.abs(d[1]) < 0.9 ? crs(d, [0, 1, 0]) : crs(d, [1, 0, 0])), v = crs(d, u), k = n || 10;
  const ring = (c, r, t) => [c[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]), c[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * v[1]), c[2] + r * (Math.cos(t) * u[2] + Math.sin(t) * v[2])];
  for (let i = 0; i < k; i++) {
    const t0 = i / k * Math.PI * 2, t1 = (i + 1) / k * Math.PI * 2;
    X.quad(ring(a, r0, t0), ring(a, r0, t1), ring(b, r1, t1), ring(b, r1, t0), { double: true });
  }
}
// A bell: from its throat at a, along unit direction d (lot), length len, flaring to rB.
export function bell(X, a, d, len, rB, n) {
  const at = (t) => [a[0] + d[0] * len * t, a[1] + d[1] * len * t, a[2] + d[2] * len * t];
  const r = [0.03, rB * 0.28, rB * 0.55, rB];
  const t = [0, 0.55, 0.85, 1];
  for (let i = 0; i < 3; i++) cone(X, at(t[i]), at(t[i + 1]), r[i], r[i + 1], n || 10);
}

// A trombone lying on pegs against a wall, in the plane p = const: mouthpiece at (p, y, q), slide toward q + dq.
// ext: how far the slide stands past first position (0 .. 1.05). Returns nothing; the slide is part of the drawing.
export function trombone(X, p, y, q, dq, o = {}) {
  const ext = o.ext || 0, ls = 1.35 + ext, br = o.brass || SL.brass;
  X.m('brushed', br, { rough: -0.25 });
  // the slide: two tubes and the crook, a brace near the mouth
  if (!o.noSlide) {
    X.tube([[p, y, q], [p, y, q + dq * ls]], 0.016, { segs: 6 });
    X.tube([[p, y - 0.11, q + dq * 0.12], [p, y - 0.11, q + dq * ls]], 0.016, { segs: 6 });
    const crook = []; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI; crook.push([p, y - 0.055 + Math.cos(a) * 0.055, q + dq * (ls + Math.sin(a) * 0.05)]); }
    X.tube(crook, 0.017, { segs: 6 });
  }
  // the bell section: back over the shoulder to the tuning crook, forward to the bell
  const yb = y + 0.2;
  X.tube([[p, y + 0.02, q + dq * 0.05], [p, y + 0.06, q - dq * 0.35], [p, yb - 0.02, q - dq * 0.5], [p, yb, q - dq * 0.35], [p, yb, q + dq * 0.45]], 0.018, { segs: 6 });
  bell(X, [p, yb, q + dq * 0.45], [0, 0, dq], 0.75, o.bellR || 0.15, 10);
  X.tube([[p, y, q + dq * 0.3], [p, yb, q + dq * 0.3]], 0.008, { segs: 4 });
  X.m('brushed', '#d8d4c8'); X.tube([[p, y, q - dq * 0.02], [p, y, q - dq * 0.1]], 0.02, { segs: 6 });
}

// A tuba of 9.9 m coiled twice round a chair at (pc, qc): the coil at waist height, the bell up over the shoulder.
// a0: the angle (in the p, q plane) the bell stands at.
export function tuba(X, pc, qc, y0, R, a0, o = {}) {
  X.m('brushed', o.brass || SL.brass, { rough: -0.25 });
  const pts = [], n = 28;
  for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI * 4; pts.push([pc + Math.cos(a) * R, y0 + 0.24 * i / n, qc + Math.sin(a) * R]); }
  X.tube(pts, 0.04, { segs: 6 });
  const e = pts[pts.length - 1], bp = [pc + Math.cos(a0) * R * 1.05, y0 + 0.42, qc + Math.sin(a0) * R * 1.05];
  X.tube([e, bp], 0.05, { segs: 6 });
  bell(X, bp, [0, 1, 0], 1.0, 0.3, 12);
  // the valves, a cluster at the front of the coil
  const vp = [pc + Math.cos(a0 + Math.PI * 0.5) * R, y0 + 0.12, qc + Math.sin(a0 + Math.PI * 0.5) * R];
  X.m('brushed', '#cfc8b4');
  for (let k = 0; k < 4; k++) X.tube([[vp[0] + (k - 1.5) * 0.045, vp[1], vp[2]], [vp[0] + (k - 1.5) * 0.045, vp[1] + 0.22, vp[2]]], 0.018, { segs: 6 });
}

// A long horn of 6.6 m folded once, lying in the plane p = const: the mouthpiece at (p, y, q), legs toward q + dq.
export function longHorn(X, p, y, q, dq, len, o = {}) {
  const leg = Math.max(1.0, (len - 0.8) / 2);
  X.m('brushed', o.brass || '#c9a24a', { rough: -0.25 });
  X.tube([[p, y, q], [p, y, q + dq * leg]], 0.017, { segs: 6 });
  const crook = []; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI; crook.push([p, y - 0.08 + Math.cos(a) * 0.08, q + dq * (leg + Math.sin(a) * 0.07)]); }
  X.tube(crook, 0.02, { segs: 6 });
  X.tube([[p, y - 0.16, q + dq * leg], [p, y - 0.16, q + dq * 0.1]], 0.022, { segs: 6 });
  bell(X, [p, y - 0.16, q + dq * 0.1], [0, 0, -dq], 0.7, o.bellR || 0.2, 10);
}

// One of the rank: a herald of len m standing on the floor, folded twice into three legs, the bell up and tilted
// toward the player (face: -1 toward -q). Drawn into a mover at its foot, so it can lift as it speaks.
export function rankHorn(L, p, q, len, face, o = {}) {
  const h = Math.max(0.8, (len - 0.7) / 3), y0 = 0.32, dx = 0.085;
  return mover(L, [p, 0, q], (H) => {
    const X = drawer(L, H);
    X.m('brushed', o.brass || SL.brass, { rough: -0.3 });
    // leg one is the lead pipe, up to the mouthpiece at 1.45 and a little toward the player
    X.tube([[p - dx, y0, q], [p - dx, 1.38, q], [p - dx, 1.45, q + face * 0.14]], 0.015, { segs: 6 });
    X.tube([[p, y0, q], [p, y0 + h, q]], 0.018, { segs: 6 });
    X.tube([[p + dx, y0, q], [p + dx, y0 + h, q]], 0.021, { segs: 6 });
    const cr = (pa, pb, y, dn) => { const pts = []; for (let i = 0; i <= 5; i++) { const a = i / 5 * Math.PI; pts.push([pa + (pb - pa) * (1 - Math.cos(a)) / 2, y + dn * Math.sin(a) * 0.05, q]); } X.tube(pts, 0.018, { segs: 6 }); };
    cr(p - dx, p, y0, -1); cr(p, p + dx, y0 + h, 1);
    const d = [0, 0.94, face * 0.34], l = Math.hypot(d[1], d[2]);
    bell(X, [p + dx, y0 + h, q], [0, d[1] / l, d[2] / l], 0.6, o.bellR || 0.22, 12);
    X.m('brushed', '#e0dccf'); X.tube([[p - dx, 1.45, q + face * 0.14], [p - dx, 1.45, q + face * 0.22]], 0.02, { segs: 6 });
    // a brace at the waist
    X.m('cast', SL.black); X.box(p - dx - 0.02, 0.9, q - 0.012, p + dx + 0.02, 0.93, q + 0.012);
  }, { radius: 1.6 + h / 2, center: [0, 1, 0] });
}

// The practice trombone at the rail: the bell section on a stand (fixed), the slide and its rod (a mover that runs
// along q). Mouthpiece at (p, y, q), slide toward +dq. side: which way the rod leans (toward the runner, in p).
export function railTrombone(L, p, y, q, dq, side) {
  const X = drawer(L);
  L.s.furniture(() => {
    trombone(X, p, y, q, dq, { noSlide: true });
    X.m('cast', SL.black);
    X.tube([[p, 0.02, q + dq * 0.2], [p, y - 0.14, q + dq * 0.2]], 0.02, { segs: 6 });
    X.tube([[p - 0.25, 0.02, q + dq * 0.2], [p, 0.12, q + dq * 0.2], [p + 0.25, 0.02, q + dq * 0.2]], 0.014, { segs: 5 });
    X.box(p - 0.05, y - 0.16, q + dq * 0.15, p + 0.05, y - 0.13, q + dq * 0.25);
    // the inner slide: two stockings that stay put
    L.g.mat('brushed', '#cfc8b4'); X.tube([[p, y, q], [p, y, q + dq * 1.2]], 0.012, { segs: 5 }); X.tube([[p, y - 0.11, q + dq * 0.12], [p, y - 0.11, q + dq * 1.2]], 0.012, { segs: 5 });
  });
  const slide = mover(L, [p, y, q], (H) => {
    const Y = drawer(L, H);
    Y.m('brushed', SL.brass, { rough: -0.25 });
    Y.tube([[p, y, q + dq * 0.3], [p, y, q + dq * 1.35]], 0.017, { segs: 6 });
    Y.tube([[p, y - 0.11, q + dq * 0.3], [p, y - 0.11, q + dq * 1.35]], 0.017, { segs: 6 });
    const crook = []; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI; crook.push([p, y - 0.055 + Math.cos(a) * 0.055, q + dq * (1.35 + Math.sin(a) * 0.05)]); }
    Y.tube(crook, 0.018, { segs: 6 });
    Y.tube([[p, y, q + dq * 0.45], [p, y - 0.11, q + dq * 0.45]], 0.01, { segs: 4 });
    // the rod: from a clip at the crook down and out to the runner's hand
    Y.m('wood', SL.bark); Y.tube([[p, y - 0.06, q + dq * 1.38], [p + side * 0.55, 0.95, q + dq * 1.5]], 0.014, { segs: 5 });
    Y.m('paint', SL.vermilion); Y.tube([[p + side * 0.5, 0.99, q + dq * 1.49], [p + side * 0.55, 0.95, q + dq * 1.5]], 0.02, { segs: 5 });
  }, { radius: 2.4, center: [0, 0, 0] });
  return slide;
}
