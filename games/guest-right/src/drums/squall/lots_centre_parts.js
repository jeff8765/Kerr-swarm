// Squall's centres: the larger parts drawn by hand (the lid wall, a pool in the floor, a robot arm, a swimmer).
import { shadeHex, mixHex } from '../../core/util.js';
import { SQ } from './lots_centre_kit.js';

// The lid wall: a disc for every resident on a band of hooks along a wall (content/drums/squall.md 5.1: "plan.info.people
// hooks, drawn as a band of small discs"). Along u from u0 to u1 on the wall at q = qw, facing -q (into the room) when
// face = -1 or +q when face = 1. out: how many lids are out at the tables just now. Six at the low-u end say GUEST.
// Returns { n, rows, cols, wave: [u, y] of the lid with no name (or null) }.
export function lidWall(C, o) {
  const g = C.g, n = Math.max(200, Math.round(o.n)), u0 = o.u0, u1 = o.u1, qw = o.q, f = o.face || -1;
  const len = u1 - u0, y0 = o.y0 || 0.62, y1 = o.y1 || 2.62, sp = 0.094;
  const rows = Math.max(6, Math.min(Math.floor((y1 - y0) / 0.105), Math.ceil(n / Math.floor(len / sp))));
  const cols = Math.ceil(n / rows), du = len / cols, dy = (y1 - y0) / rows, rr = Math.min(du, dy) * 0.42;
  const glazes = o.glazes || ['#e9e6dc', '#9fd0d6', '#c9d0cf', '#d9c7a6', '#5f8a96', '#e0b8a0', '#a7b88a', '#eef1ec'];
  const r = C.r, out = Math.min(n - 10, Math.max(0, Math.round(o.out || 0)));
  // which hooks are empty: lids out at the tables, in runs (families take theirs together)
  const empty = new Uint8Array(n); let k = 0;
  while (k < out) { const at = r.i(6, n - 1), run = r.i(1, 5); for (let j = 0; j < run && k < out; j++) { if (!empty[(at + j) % n]) { empty[(at + j) % n] = 1; k++; } } }
  // backing board and a brass rail under every row
  g.mat('wood', o.board || '#6d5a44'); C.box(u0 - 0.12, y0 - 0.12, qw + f * 0.03, u1 + 0.12, y1 + 0.06, qw, { bevel: 0.01 });
  g.mat('cast', '#a8925a', { rough: -0.2 });
  for (let rI = 0; rI < rows; rI++) { const y = y0 + rI * dy + dy * 0.12; C.box(u0, y, qw + f * 0.05, u1, y + 0.012, qw + f * 0.03); }
  C.s.flush({ tier: 's' });
  // the lids, one colour at a time (so each colour is one draw). A lid is a shallow dome toward the room, six facets.
  const qL = qw + f * 0.052;
  const lidAt = (i) => { const c = Math.floor(i / rows), rI = i % rows; return [u0 + (c + 0.5) * du, y0 + (rI + 0.55) * dy]; };
  const col = new Uint8Array(n); for (let i = 0; i < n; i++) col[i] = r.i(0, glazes.length - 1);
  // a lid seen face on: a flat hexagon (four triangles), turned to face the room
  const yawL = C.yaw(f < 0 ? Math.PI : 0), HX = [0, 1, 2, 3, 4, 5].map((j) => [Math.cos(j * Math.PI / 3), Math.sin(j * Math.PI / 3)]);
  const hexAt = (x, y, z, rad) => {
    g.push(); g.move(x, y, z); g.rotY(yawL);
    const P6 = HX.map((h) => [h[0] * rad, h[1] * rad, 0]);
    g.quad(P6[0], P6[1], P6[2], P6[3]); g.quad(P6[3], P6[4], P6[5], P6[0]);
    g.pop();
  };
  let wave = null;
  for (let cI = 0; cI < glazes.length; cI++) {
    g.mat('glaze', glazes[cI], { rough: -0.15 });
    for (let i = 6; i < n; i++) {
      if (empty[i] || col[i] !== cI) continue;
      const p = lidAt(i), c = C.xz(p[0], qL);
      hexAt(c[0], p[1], c[1], rr);
    }
    C.s.flush({ tier: 's', cast: false });
  }
  // six GUEST lids at the start, in coral, and the wave lid (if asked) in deep water with a pale wave scratched on it
  g.mat('glaze', SQ.coral, { rough: -0.2 });
  for (let i = 0; i < 6; i++) { const p = lidAt(i), c = C.xz(p[0], qL); g.push(); g.move(c[0], p[1], c[1]); g.rotY(C.yaw(f < 0 ? Math.PI : 0)); g.rotX(Math.PI / 2); g.lathe(0, 0, [[rr * 1.05, 0], [rr * 0.6, rr * 0.36], [0, rr * 0.44]], { segs: 8, capBottom: false, capTop: false }); g.pop(); }
  C.s.flush({ tier: 's', cast: false });
  if (o.wave) {
    const i = Math.min(n - 1, Math.floor(n * 0.37)), p = lidAt(i); wave = p;
    g.mat('glaze', SQ.deep); const c = C.xz(p[0], qL + f * 0.004);
    g.push(); g.move(c[0], p[1], c[1]); g.rotY(C.yaw(f < 0 ? Math.PI : 0)); g.rotX(Math.PI / 2); g.lathe(0, 0, [[rr * 1.1, 0], [rr * 0.6, rr * 0.38], [0, rr * 0.46]], { segs: 8, capBottom: false, capTop: false }); g.pop();
    g.mat('glaze', SQ.glass, { emissive: 0.4 }); C.box(p[0] - rr * 0.6, p[1] - 0.004, Math.min(qL + f * 0.03, qL + f * 0.036), p[0] + rr * 0.6, p[1] + 0.006, Math.max(qL + f * 0.03, qL + f * 0.036));
    C.s.flush({ tier: 's', cast: false });
  }
  return { n, rows, cols, wave, lidAt };
}

// A pool sunk in the floor: tiled walls and bottom (o.below under the water line, o.above over it), a coping round the
// edge, lane lines on the bottom, and the water as panes no longer than eight metres (so they bend with the drum).
// Box in (u, q); water at y = o.water (a little under 0), bottom at o.bottom.
export function pool(C, u0, q0, u1, q1, o) {
  const g = C.g, s = C.s, wy = o.water, by = o.bottom, below = o.below || SQ.glass, above = o.above || SQ.fog;
  s.structure(() => {
    g.mat('tile', below);
    C.box(u0, by, q0 - 0.06, u1, wy, q0, { faces: 'qQ' }); C.box(u0, by, q1, u1, wy, q1 + 0.06, { faces: 'qQ' });
    C.box(u0 - 0.06, by, q0, u0, wy, q1, { faces: 'pP' }); C.box(u1, by, q0, u1 + 0.06, wy, q1, { faces: 'pP' });
    g.mat('tile', above);
    C.box(u0, wy, q0 - 0.06, u1, 0, q0, { faces: 'qQ' }); C.box(u0, wy, q1, u1, 0, q1 + 0.06, { faces: 'qQ' });
    C.box(u0 - 0.06, wy, q0, u0, 0, q1, { faces: 'pP' }); C.box(u1, wy, q0, u1 + 0.06, 0, q1, { faces: 'pP' });
    g.mat('tile', shadeHex(below, 0.82)); C.box(u0, by - 0.02, q0, u1, by, q1, { faces: 'Y' });
  });
  if (o.lanes) {
    g.mat('tile', o.line || SQ.harbour);
    for (const lq of o.lanes) { C.box(u0 + 2, by, lq - 0.12, u1 - 2, by + 0.004, lq + 0.12, { faces: 'Y' }); for (const ue of [u0 + 2, u1 - 2]) C.box(ue - 0.5, by, lq - 0.4, ue + 0.5, by + 0.005, lq + 0.4, { faces: 'Y' }); }
    for (const lq of o.lanes) { C.box(u0, wy - 0.5, lq - 0.2, u0 + 0.008, wy - 0.25, lq + 0.2); C.box(u1 - 0.008, wy - 0.5, lq - 0.2, u1, wy - 0.25, lq + 0.2); }
    s.flush({ tier: 's' });
  }
  // coping: slate, with a sea-glass edge tile at the lip
  g.mat(o.copeMat || 'stone', o.cope || SQ.slate);
  const c = 0.3, l = 0.04;
  C.box(u0 - c, -0.05, q0 - c, u1 + c, 0.02, q0 + l, { bevel: 0.015 }); C.box(u0 - c, -0.05, q1 - l, u1 + c, 0.02, q1 + c, { bevel: 0.015 });
  C.box(u0 - c, -0.05, q0 + l, u0 + l, 0.02, q1 - l, { bevel: 0.015 }); C.box(u1 - l, -0.05, q0 + l, u1 + c, 0.02, q1 - l, { bevel: 0.015 });
  s.flush({ tier: 's' });
  // the water: glazed quads no longer than four metres, so the drum can bend them (as the Chervil baths draw theirs)
  g.mat('glaze', o.tint || '#3f8f9a', { rough: -0.4 });
  const nu = Math.max(1, Math.ceil((u1 - u0) / 4)), nq = Math.max(1, Math.ceil((q1 - q0) / 4));
  for (let i = 0; i < nu; i++) for (let j = 0; j < nq; j++) {
    const a = u0 + (u1 - u0) * i / nu, b = u0 + (u1 - u0) * (i + 1) / nu, qa = q0 + (q1 - q0) * j / nq, qb = q0 + (q1 - q0) * (j + 1) / nq;
    const A = C.pt(a, wy, qa), B = C.pt(b, wy, qa), Cc = C.pt(b, wy, qb), Dd = C.pt(a, wy, qb);
    g.quad(A, B, Cc, Dd); g.quad(A, Dd, Cc, B);
  }
  s.flush({ tier: 's', cast: false });
  // collision: the bottom is walkable (as water), the walls keep you in
  C.solid(u0, by - 0.5, q0, u1, by, q1, { surf: 'water' });
  C.solid(u0 - 0.1, by - 0.5, q0 - 0.1, u1 + 0.1, -0.5, q0); C.solid(u0 - 0.1, by - 0.5, q1, u1 + 0.1, -0.5, q1 + 0.1);
  C.solid(u0 - 0.1, by - 0.5, q0, u0, -0.5, q1); C.solid(u1, by - 0.5, q0, u1 + 0.1, -0.5, q1);
}

// A robot arm turret for the Mill's kitchen, drawn for a mover: the turret at the origin, the arm reaching toward +z,
// a lid in its gripper. o: { body, joint, reach, lid }
export function drawArm(G, o) {
  const body = o.body || '#e4e6e0', joint = o.joint || SQ.slate, reach = o.reach || 0.85;
  G.mat('paint', body, { rough: -0.1 }); G.cyl(0, 0, 0, 0.13, 0.16, { segs: 10 });
  G.mat('brushed', joint); G.cyl(0, 0.16, 0, 0.08, 0.06, { segs: 8 });
  G.mat('paint', body, { rough: -0.1 });
  G.tube([[0, 0.2, 0], [0, 0.62, reach * 0.35]], 0.055, { segs: 8 });
  G.mat('brushed', joint); G.ball(0, 0.62, reach * 0.35, 0.07, 0.07, 0.07, { segs: 8, rings: 5 });
  G.mat('paint', body, { rough: -0.1 }); G.tube([[0, 0.62, reach * 0.35], [0, 0.42, reach]], 0.042, { segs: 8 });
  G.mat('brushed', joint); G.cyl(0, 0.3, reach, 0.03, 0.12, { segs: 6 });
  if (o.lid) { G.mat('glaze', o.lid, { rough: -0.15 }); G.lathe(0, reach, [[0.085, 0.24], [0.06, 0.27], [0.02, 0.285], [0, 0.3]], { segs: 8, capBottom: false }); }
  G.mat('diffuser', '#9fffe0', { emissive: 3, lamp: true }); G.box(-0.02, 0.12, 0.125, 0.02, 0.14, 0.13);
}

// A swimmer at the surface, for a mover: head at the origin at water level, travelling toward +z. o: { cap, skin, stroke
// (0 or 1: which arm is out of the water) }
export function drawSwimmer(G, o) {
  const cap = o.cap || SQ.yellow, skin = o.skin || '#a8754f';
  if (o.k) { G.push(); G.scale(o.k, o.k, o.k); }
  if (o.back) {
    // floating on the back, ears under: face up, arms out, toes showing
    G.mat('plain', skin); G.ball(0, 0.0, 0, 0.1, 0.06, 0.11, { segs: 8, rings: 4, top: 0.6 });
    G.mat('glaze', cap, { rough: -0.2 }); G.ball(0, -0.01, 0.07, 0.1, 0.05, 0.08, { segs: 8, rings: 3, top: 0.5 });
    G.mat('plain', o.suit || SQ.harbour); G.ball(0, -0.04, -0.4, 0.2, 0.05, 0.3, { segs: 8, rings: 3, top: 0.5 });
    G.mat('plain', skin); G.tube([[-0.18, -0.03, -0.25], [-0.62, -0.03, -0.1]], 0.035, { segs: 4 }); G.tube([[0.18, -0.03, -0.25], [0.62, -0.03, -0.1]], 0.035, { segs: 4 });
    G.ball(-0.1, -0.02, -1.25, 0.05, 0.03, 0.06, { segs: 5, rings: 3, top: 0.5 }); G.ball(0.1, -0.02, -1.25, 0.05, 0.03, 0.06, { segs: 5, rings: 3, top: 0.5 });
    if (o.k) G.pop();
    return;
  }
  if (o.float) { G.mat('speckle', SQ.glass); G.box(-0.2, -0.02, 0.18, 0.2, 0.02, 0.62, { bevel: 0.015 }); }
  G.mat('glaze', cap, { rough: -0.2 }); G.ball(0, 0.03, 0, 0.115, 0.11, 0.13, { segs: 10, rings: 5, bottom: 0 });
  G.mat('plain', skin); G.ball(0, 0.0, 0.03, 0.09, 0.07, 0.1, { segs: 8, rings: 4, top: 0.55 });
  G.ball(0, -0.03, -0.32, 0.22, 0.06, 0.26, { segs: 8, rings: 4, bottom: 0.5 });
  const sd = o.stroke ? 1 : -1;
  G.tube([[sd * 0.2, 0.0, -0.22], [sd * 0.3, 0.32, -0.02], [sd * 0.22, 0.12, 0.32]], 0.04, { segs: 5 });
  G.tube([[-sd * 0.2, -0.04, -0.22], [-sd * 0.25, -0.06, -0.55]], 0.04, { segs: 5 });
  G.mat('glaze', '#e8f6f6', { rough: -0.4, emissive: 0.45 }); G.ball(0, -0.02, -0.95, 0.32, 0.04, 0.6, { segs: 8, rings: 3, bottom: 0.4 }); G.ball(0, -0.02, 0.18, 0.2, 0.03, 0.12, { segs: 7, rings: 3, bottom: 0.4 });
  G.ball(sd * 0.22, -0.02, 0.34, 0.12, 0.02, 0.12, { segs: 6, rings: 3, bottom: 0.5 });
  if (o.k) G.pop();
}

// One crest of a ripple, for a mover: an arc of radius rad about (0, 0), running toward +x, clipped to a circle of radius R about (cx, cz),
// drawn as a low glossy band at y = 0. Returns false if nothing of it is inside.
export function drawArc(G, rad, cx, cz, R, o) {
  const pts = [], N = 72;
  for (let i = 0; i <= N; i++) { const a = -Math.PI + 2 * Math.PI * i / N, x = Math.cos(a) * rad, z = Math.sin(a) * rad; if ((x - cx) * (x - cx) + (z - cz) * (z - cz) < (R - 0.08) * (R - 0.08)) pts.push([x, 0, z]); else if (pts.length) break; }
  if (pts.length < 3) return false;
  G.mat('glaze', o && o.tint || '#e8fbfb', { rough: -0.45, emissive: o && o.glow || 0.25 });
  // a ribbon, a little raised in the middle (two quads across, both windings: it is seen from above and from low down)
  const w = 0.045;
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], la = Math.hypot(a[0], a[2]) || 1, lb = Math.hypot(b[0], b[2]) || 1;
    const ai = [a[0] * (1 - w / la), 0, a[2] * (1 - w / la)], ao = [a[0] * (1 + w / la), 0, a[2] * (1 + w / la)], bi = [b[0] * (1 - w / lb), 0, b[2] * (1 - w / lb)], bo = [b[0] * (1 + w / lb), 0, b[2] * (1 + w / lb)];
    const am = [a[0], 0.03, a[2]], bm = [b[0], 0.03, b[2]];
    G.quad(ai, bi, bm, am); G.quad(am, bm, bi, ai); G.quad(am, bm, bo, ao); G.quad(ao, bo, bm, am);
  }
  return true;
}
void mixHex;
