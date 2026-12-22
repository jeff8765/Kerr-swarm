// Squall's centres: the props the Mill Room and the Long Bath stamp, each drawn at the origin with its front toward +z.
// Cheap where there are many (a lidded bowl is about forty triangles). Names are 'squall.<thing>'.
import { defineProp } from '../../world/props.js';
import { shadeHex, mixHex } from '../../core/util.js';

const ZINC = '#8f9a9c', DEEP = '#13212a', SALT = '#eef1ec';
// importing this names the props below (a module that only defines props still needs a name to import)
export const PROPS = ['squall.table', 'squall.bench', 'squall.bowl', 'squall.nine', 'squall.jug', 'squall.lids', 'squall.board', 'squall.rack', 'squall.robe', 'squall.coil', 'squall.drawers', 'squall.jar', 'squall.clock', 'squall.gong', 'squall.pram', 'squall.highchair', 'squall.float', 'squall.cress'];

// A long table for the Mill: a zinc frame on splayed legs, a scrubbed top. p: { len, top, frame, w }
defineProp('squall.table', (g, p) => {
  const L = p.len || 4, w = (p.w || 0.86) / 2, top = p.top || '#d8d2c2', fr = p.frame || ZINC;
  g.mat('wood', top, { rough: 0.1 }); g.box(-L / 2, 0.71, -w, L / 2, 0.75, w, { bevel: 0.01 });
  g.mat('brushed', fr, { rough: 0.25 });
  g.box(-L / 2 + 0.05, 0.66, -w + 0.04, L / 2 - 0.05, 0.71, -w + 0.07); g.box(-L / 2 + 0.05, 0.66, w - 0.07, L / 2 - 0.05, 0.71, w - 0.04);
  const n = Math.max(2, Math.round(L / 1.8) + 1);
  for (let i = 0; i < n; i++) { const x = -L / 2 + 0.12 + (L - 0.24) * i / (n - 1); g.box(x - 0.025, 0, -w + 0.06, x + 0.025, 0.71, -w + 0.11); g.box(x - 0.025, 0, w - 0.11, x + 0.025, 0.71, w - 0.06); g.box(x - 0.02, 0.12, -w + 0.08, x + 0.02, 0.15, w - 0.08); }
  return { solid: [[-L / 2, 0, -w, L / 2, 0.75, w]], tier: 's' };
});
// A bench: a zinc frame with a seat of rope-coloured slats or rush. p: { len, seat, frame, back, mat }. People sit facing +z.
defineProp('squall.bench', (g, p) => {
  const L = p.len || 2, seat = p.seat || '#c8a878', fr = p.frame || ZINC;
  g.mat(p.mat || 'wood', seat, { rough: 0.05 });
  for (let k = 0; k < 3; k++) g.box(-L / 2, 0.42, -0.17 + k * 0.115, L / 2, 0.45, -0.075 + k * 0.115, { bevel: 0.006 });
  if (p.back) { g.box(-L / 2, 0.66, -0.22, L / 2, 0.76, -0.19); g.box(-L / 2, 0.84, -0.225, L / 2, 0.92, -0.195); }
  g.mat('brushed', fr, { rough: 0.3 });
  for (const x of [-L / 2 + 0.1, L / 2 - 0.1]) { g.box(x - 0.022, 0, -0.16, x + 0.022, 0.42, -0.12); g.box(x - 0.022, 0, 0.12, x + 0.022, 0.42, 0.16); g.box(x - 0.02, 0.38, -0.17, x + 0.02, 0.42, 0.17); if (p.back) g.box(x - 0.02, 0.42, -0.22, x + 0.02, 0.94, -0.19); }
  if (L > 2.4) g.box(-0.02, 0, -0.14, 0.02, 0.42, 0.14);
  return { solid: [[-L / 2, 0, -0.18, L / 2, 0.45, 0.18]], tier: 's' };
});
// A lidded bowl, the Mill's: a domed lid with a ring for a finger. p: { glaze, lid, open }
defineProp('squall.bowl', (g, p) => {
  const c = p.glaze || '#e9e6dc';
  g.mat('glaze', c, { rough: -0.1 }); g.lathe(0, 0, [[0.04, 0], [0.074, 0.036], [0.078, 0.05]], { segs: 8, capTop: !!p.open });
  if (!p.open) { g.mat('glaze', p.lid || c); g.lathe(0, 0, [[0.082, 0.048], [0.06, 0.074], [0.02, 0.088], [0.016, 0.1], [0, 0.104]], { segs: 8, capBottom: false, capTop: false }); }
  else { g.mat('plain', '#7d9a5a'); g.lathe(0, 0, [[0.07, 0.042], [0, 0.046]], { segs: 8, capBottom: false, capTop: false }); }
  return { cast: false };
});
// The Nine: a small bowl with a chipped rim and a spoon in it.
defineProp('squall.nine', (g) => {
  g.mat('glaze', '#2f4f5a', { rough: -0.1 }); g.lathe(0, 0, [[0.03, 0], [0.05, 0.03], [0.052, 0.042]], { segs: 7, capTop: false });
  g.mat('plain', '#8a7a52'); g.lathe(0, 0, [[0.046, 0.03], [0, 0.032]], { segs: 7, capBottom: false, capTop: false });
  g.mat('glaze', '#e6e2d6'); g.box(0.034, 0.036, -0.012, 0.05, 0.044, 0.004);
  g.mat('brushed', '#c8ccc8'); g.tube([[0, 0.03, 0], [0.07, 0.07, 0.02]], 0.004, { segs: 4, caps: false });
  return { cast: false };
});
// An enamel jug with a lid. p: { glaze }
defineProp('squall.jug', (g, p) => {
  const c = p.glaze || SALT;
  g.mat('glaze', c, { rough: -0.15 }); g.lathe(0, 0, [[0.055, 0], [0.072, 0.08], [0.064, 0.17], [0.05, 0.215]], { segs: 8, capTop: false });
  g.mat('glaze', DEEP); g.lathe(0, 0, [[0.054, 0.212], [0.03, 0.235], [0, 0.245]], { segs: 8, capBottom: false, capTop: false });
  g.mat('glaze', c); g.tube([[-0.064, 0.18], [-0.105, 0.14], [-0.068, 0.07]].map((v) => [v[0], v[1], 0]), 0.009, { segs: 4, caps: false });
  return { cast: false };
});
// A stack of lids. p: { n, glaze }
defineProp('squall.lids', (g, p) => {
  const n = p.n || 8, prof = [[0.05, 0]];
  for (let i = 0; i < n; i++) { prof.push([0.084, i * 0.022 + 0.006]); prof.push([0.07, i * 0.022 + 0.02]); }
  prof.push([0.02, n * 0.022 + 0.01]); prof.push([0, n * 0.022 + 0.014]);
  g.mat('glaze', p.glaze || '#d9dcd2'); g.lathe(0, 0, prof, { segs: 8 });
  return { cast: false };
});
// A surfboard: a long flat ellipsoid with a stripe and a fin. p: { deck, rail, len }. Lies along z, deck up.
defineProp('squall.board', (g, p) => {
  const L = (p.len || 2.1) / 2;
  g.mat('glaze', p.deck || '#f2c21b', { rough: -0.25 }); g.ball(0, 0.04, 0, 0.27, 0.04, L, { segs: 10, rings: 6 });
  g.mat('glaze', p.rail || DEEP); g.box(-0.02, 0.079, -L * 0.7, 0.02, 0.081, L * 0.7, { faces: 'Y' });
  g.mat('glaze', shadeHex(p.deck || '#f2c21b', 0.7)); g.prism([[-0.005, -L * 0.85], [0.005, -L * 0.85], [0.005, -L * 0.62], [-0.005, -L * 0.62]], -0.11, 0.01);
  return { cast: false };
});
// A board rack against a wall: two zinc rails and boards stood on their tails, leaning back. p: { n, cols: [...] }
defineProp('squall.rack', (g, p) => {
  const n = p.n || 6, cols = p.cols || ['#f2c21b', '#d9643f', '#9fd0d6', SALT], w = n * 0.34 + 0.2;
  g.mat('brushed', ZINC, { rough: 0.2 });
  for (const y of [0.12, 1.55]) g.box(-w / 2, y, -0.3, w / 2, y + 0.05, -0.24);
  for (const x of [-w / 2, w / 2]) g.box(x - 0.025, 0, -0.32, x + 0.025, 1.7, -0.22);
  for (let i = 0; i < n; i++) {
    g.push(); g.move(-w / 2 + 0.27 + i * 0.34, 0.06, -0.12); g.rotX(-Math.PI / 2 - 0.1); g.rotZ(Math.PI / 2);
    g.mat('glaze', cols[i % cols.length], { rough: -0.25 }); g.ball(0, 0, 0.98, 0.04, 0.27, 1.0, { segs: 8, rings: 5 });
    g.pop();
  }
  return { solid: [[-w / 2, 0, -0.35, w / 2, 1.8, 0.05]], tier: 's' };
});
// A robe on a hook: a cloth hanging in folds. p: { col }
defineProp('squall.robe', (g, p) => {
  g.mat('brushed', ZINC); g.box(-0.02, 1.62, -0.06, 0.02, 1.66, 0.0);
  g.mat('weave', p.col || SALT);
  g.sheet([-0.24, 1.62, -0.02], [0.24, 1.62, -0.02], [0.3, 0.55, 0.03], [-0.3, 0.55, 0.03], { sag: 0.03, ripple: 0.025, nu: 4, nv: 3 });
  g.box(-0.05, 1.55, -0.03, 0.05, 1.66, 0.02);
  return { cast: false };
});
// A coil of cord on a peg. p: { col, r }
defineProp('squall.coil', (g, p) => {
  const r = p.r || 0.2, pts = [];
  for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2; pts.push([Math.sin(a) * r, 1.3 + Math.cos(a) * r * 1.1 - r * 1.1, 0.04]); }
  g.mat('weave', p.col || '#c8a878'); g.tube(pts, 0.035, { segs: 5, closed: true });
  g.tube(pts.map((v) => [v[0] * 0.8, v[1] + 0.03, v[2] + 0.03]), 0.03, { segs: 5, closed: true });
  g.mat('wood', '#7a6a50'); g.box(-0.02, 1.27, -0.04, 0.02, 1.31, 0.08);
  return { cast: false };
});
// The seed library: a cabinet of small drawers, a label on each, a brass pull. p: { w, h, body, front }
defineProp('squall.drawers', (g, p) => {
  const W = p.w || 3, H = p.h || 2.2, body = p.body || '#5b5a3a', front = p.front || '#d9cfae';
  g.mat('wood', body); g.box(-W / 2, 0, -0.42, W / 2, H, 0, { bevel: 0.01 });
  const cols = Math.round(W / 0.22), rows = Math.round((H - 0.2) / 0.16);
  g.mat('wood', shadeHex(body, 1.2));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = -W / 2 + 0.04 + c * (W - 0.08) / cols, y = 0.12 + r * (H - 0.2) / rows; g.box(x + 0.01, y + 0.01, 0, x + (W - 0.08) / cols - 0.01, y + (H - 0.2) / rows - 0.01, 0.012, { faces: 'Z' }); }
  g.mat('paper', front);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = -W / 2 + 0.04 + (c + 0.5) * (W - 0.08) / cols, y = 0.12 + (r + 0.62) * (H - 0.2) / rows; g.box(x - 0.05, y - 0.015, 0.012, x + 0.05, y + 0.015, 0.014, { faces: 'Z' }); }
  return { solid: [[-W / 2, 0, -0.42, W / 2, H, 0]], tier: 's' };
});
// A great glass jar with a pale marrow folded inside, on its own shelf.
defineProp('squall.jar', (g) => {
  g.mat('plain', '#b9c99a', { rough: -0.2 }); g.ball(0, 0.32, 0, 0.17, 0.26, 0.15, { segs: 10, rings: 7 });
  g.mat('diffuser', '#e3efe8', { rough: -0.4 }); g.lathe(0, 0, [[0.2, 0], [0.24, 0.08], [0.24, 0.56], [0.17, 0.64], [0.17, 0.7]], { segs: 12, capTop: false });
  g.mat('cast', '#9a8456'); g.lathe(0, 0, [[0.18, 0.69], [0.18, 0.74], [0, 0.75]], { segs: 12, capBottom: false });
  g.mat('paper', '#efe6cc'); g.box(-0.08, 0.3, 0.238, 0.08, 0.42, 0.242, { faces: 'Z' });
  return { cast: false };
});
// The sittings clock: a big pale face on the wall with two coral marks. p: { r, a, b } (the marks' hours)
defineProp('squall.clock', (g, p) => {
  const R = p.r || 0.5, mark = (h) => { const a = (h % 12) / 12 * Math.PI * 2; return [Math.sin(a), Math.cos(a)]; };
  g.push(); g.rotX(Math.PI / 2);
  g.mat('brushed', ZINC); g.lathe(0, 0, [[R + 0.06, -0.08], [R + 0.06, -0.01], [R, 0]], { segs: 24 });
  g.mat('paint', SALT); g.lathe(0, 0, [[R, -0.004], [0, -0.01]], { segs: 24, capBottom: false, capTop: false });
  g.pop();
  g.mat('paint', DEEP); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.box(Math.sin(a) * R * 0.86 - 0.012, Math.cos(a) * R * 0.86 - 0.04, 0.012, Math.sin(a) * R * 0.86 + 0.012, Math.cos(a) * R * 0.86 + 0.04, 0.016); }
  g.mat('paint', '#d9643f');
  for (const h of [p.a || 6.5, p.b || 4.5]) { const m = mark(h); g.box(m[0] * R * 0.62 - 0.05, m[1] * R * 0.62 - 0.05, 0.014, m[0] * R * 0.62 + 0.05, m[1] * R * 0.62 + 0.05, 0.02); }
  g.mat('cast', DEEP); g.box(-0.012, 0, 0.02, 0.012, R * 0.72, 0.026); g.push(); g.move(0, 0, 0.028); g.rotZ(-2.1); g.box(-0.016, 0, -0.003, 0.016, R * 0.48, 0.003); g.pop();
  return { cast: false };
});
// A gong on a frame. p: { col }
defineProp('squall.gong', (g, p) => {
  g.mat('wood', '#6d5a3e'); g.box(-0.42, 0, -0.04, -0.38, 1.6, 0.04); g.box(0.38, 0, -0.04, 0.42, 1.6, 0.04); g.box(-0.42, 1.56, -0.04, 0.42, 1.62, 0.04);
  g.push(); g.move(0, 1.05, 0); g.rotX(Math.PI / 2);
  g.mat('cast', p.col || '#b39350', { rough: -0.3 }); g.lathe(0, 0, [[0.32, -0.02], [0.33, 0.02], [0.08, 0.03], [0, 0.04]], { segs: 16 });
  g.pop();
  return { solid: [[-0.45, 0, -0.08, 0.45, 1.65, 0.08]], tier: 's' };
});
// A pram, folded hood up. p: { col }
defineProp('squall.pram', (g, p) => {
  const c = p.col || '#2d5f70';
  g.mat('weave', c); g.box(-0.28, 0.42, -0.42, 0.28, 0.72, 0.42, { bevel: 0.04 });
  g.mat('weave', shadeHex(c, 0.8)); g.ball(0, 0.72, -0.3, 0.28, 0.26, 0.2, { segs: 8, rings: 4, bottom: 0.5 });
  g.mat('brushed', '#3a4044'); for (const x of [-0.26, 0.26]) for (const z of [-0.3, 0.3]) { g.tube([[x, 0.42, z * 0.8], [x, 0.14, z]], 0.012, { segs: 4 }); g.cyl(x, 0.02, z, 0.12, 0.03, { segs: 10 }); }
  g.tube([[-0.25, 0.7, 0.42], [-0.25, 1.0, 0.6], [0.25, 1.0, 0.6], [0.25, 0.7, 0.42]], 0.014, { segs: 4 });
  return { solid: [[-0.32, 0, -0.45, 0.32, 1.0, 0.62]], tier: 's' };
});
// A high chair. p: { wood }
defineProp('squall.highchair', (g, p) => {
  const w = p.wood || '#b89868';
  g.mat('wood', w); for (const x of [-0.18, 0.18]) for (const z of [-0.16, 0.16]) g.box(x - 0.02 + (x > 0 ? 0.03 : -0.03) * 0, 0, z - 0.02, x + 0.02, 0.62, z + 0.02);
  g.box(-0.2, 0.6, -0.2, 0.2, 0.63, 0.18); g.box(-0.2, 0.63, -0.2, 0.2, 1.0, -0.17); g.box(-0.22, 0.78, 0.12, 0.22, 0.81, 0.32);
  return { solid: [[-0.22, 0, -0.22, 0.22, 1.0, 0.32]], tier: 's' };
});
// A child's float: a sea-glass board with a hand slot. p: { col }
defineProp('squall.float', (g, p) => {
  g.mat('speckle', p.col || '#9fd0d6'); g.box(-0.2, 0, -0.28, 0.2, 0.035, 0.28, { bevel: 0.015 });
  g.mat('speckle', shadeHex(p.col || '#9fd0d6', 0.7)); g.box(-0.08, 0.035, 0.16, 0.08, 0.037, 0.22, { faces: 'Y' });
  return { cast: false };
});
// A tray of cress on the table. p: { leaf }
defineProp('squall.cress', (g, p) => {
  g.mat('plain', '#d6d0c0'); g.box(-0.15, 0, -0.1, 0.15, 0.03, 0.1);
  g.mat('plain', mixHex(p.leaf || '#8cbf4a', '#ffffff', 0.05)); g.box(-0.14, 0.03, -0.09, 0.14, 0.07, 0.09, { faces: 'YxXzZ' });
  return { cast: false };
});
