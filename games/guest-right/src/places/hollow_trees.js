// The Hollow's trees: each kind drawn once near (a trunk, branches, a lumpy crown and leaf cards round it) and once
// simply (for far off), then instanced by src/places/hollow_land.js. Shapes: Chervil's four (apple, broad, birch,
// bamboo, drawn exactly as they always were) and conifer, poplar, palm, shrub and bare for the other drums. Colours and
// proportions come from the kind (src/world/land_kinds.js TREE_DEFAULTS, and PROFILE.hollow.trees).
import { Geo, MeshBuf } from '../world/meshbuilder.js';

const R = (s) => { let x = s * 9973; return () => { x = (x * 16807) % 2147483647; return (x % 100000) / 100000; }; };

// Chervil's four, as they were (sp: the kind's index, which seeds its shape)
function classicNear(t, sp) {
  const g = new Geo(new MeshBuf(2048, 4096)), cut = new Geo(new MeshBuf(2048, 4096)); const r = R(sp + 3);
  if (t.shape === 'bamboo') {                 // bamboo clump
    const hk = t.h || 1;
    for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * 0.5, h = (5 + r() * 3) * hk, lx = Math.cos(a) * 0.5 * r(), lz = Math.sin(a) * 0.5 * r();
      g.mat('wood', t.crown, { rough: -0.1 }); g.tube([[Math.cos(a) * d, 0, Math.sin(a) * d], [Math.cos(a) * d + lx * 0.4, h * 0.5, Math.sin(a) * d + lz * 0.4], [Math.cos(a) * d + lx * 1.6, h, Math.sin(a) * d + lz * 1.6]], [0.035, 0.03, 0.012], { segs: 5 });
      cut.mat('leafB', t.leaf, { sway: 0.9 }); for (let k = 0; k < 5; k++) { const hh = h * (0.45 + 0.11 * k); cut.card(Math.cos(a) * d + lx * (hh / h) * 1.2, hh, Math.sin(a) * d + lz * (hh / h) * 1.2, 1.5, 1.4, r() * 6.28, { tilt: 0.3 }); } }
    return { g: g.buf, cut: cut.buf, r: 0.35 };
  }
  const birch = t.shape === 'birch', apple = t.shape === 'apple'; const hk = t.h || 1, wk = t.w || 1;
  const H = (apple ? 3.6 : birch ? 9 : 7.5) * hk, tr = apple ? 0.11 : birch ? 0.1 : 0.2, crown = (apple ? 2.1 : birch ? 1.7 : 3.4) * wk, cy = (apple ? 2.6 : birch ? 6.2 : 5) * hk;
  g.mat(birch ? 'paper' : 'bark', t.bark);
  g.tube([[0, 0, 0], [0.04, H * 0.3, 0.02], [-0.03, H * 0.62, 0.05], [0.02, H * 0.88, 0]], [tr * 1.25, tr, tr * 0.7, tr * 0.3], { segs: 7 });
  const nb = apple ? 5 : birch ? 6 : 7;
  for (let i = 0; i < nb; i++) { const a = i / nb * 6.28 + r(), y0 = H * (0.32 + 0.45 * r()), len = crown * (0.6 + 0.4 * r()); g.tube([[0, y0, 0], [Math.cos(a) * len * 0.5, y0 + len * (birch ? 0.5 : 0.3), Math.sin(a) * len * 0.5], [Math.cos(a) * len, y0 + len * (birch ? 0.75 : 0.42), Math.sin(a) * len]], [tr * 0.5, tr * 0.3, tr * 0.1], { segs: 5 }); }
  // a lumpy core of a few rounded masses gives the crown its volume; many small cards give it its leafy edge
  g.mat('grass', t.crown, { rough: 0.2, shade: 'foliage' });
  const lumps = apple ? 6 : birch ? 5 : 8; const cen = [];
  for (let i = 0; i < lumps; i++) { const a = i / lumps * 6.28 + r(), rr = crown * (i === 0 ? 0 : 0.42 + 0.18 * r()), yy = cy + (r() - 0.4) * crown * (birch ? 1.1 : 0.5); const br = crown * (i === 0 ? 0.62 : 0.4 + 0.14 * r()); cen.push([Math.cos(a) * rr, yy, Math.sin(a) * rr, br]); g.ball(Math.cos(a) * rr, yy, Math.sin(a) * rr, br, br * (birch ? 1.25 : 0.82), br, { segs: 8, rings: 5 }); }
  cut.mat(birch ? 'leafB' : 'leafA', t.leaf, { sway: 0.7 });
  const nc = apple ? 70 : birch ? 64 : 96;
  for (let i = 0; i < nc; i++) { const c = cen[i % cen.length]; const a = r() * 6.28, el = (r() - 0.2) * 1.6, rr = c[3] * (0.8 + 0.3 * r()); const x = c[0] + Math.cos(a) * Math.cos(el) * rr, y = c[1] + Math.sin(el) * rr * (birch ? 1.2 : 0.8), z = c[2] + Math.sin(a) * Math.cos(el) * rr; const sz = (apple ? 0.6 : birch ? 0.7 : 0.9) * (0.75 + 0.5 * r()); cut.card(x, y - sz * 0.45, z, sz, sz, a + 1.57, { tilt: (r() - 0.5) * 1.1 }); }
  if (apple && t.fruit) { g.mat('glaze', t.fruit, { rough: -0.1 }); for (let i = 0; i < 14; i++) { const c = cen[1 + (i % (cen.length - 1))]; const a = r() * 6.28; g.ball(c[0] + Math.cos(a) * c[3] * 0.95, c[1] - c[3] * (0.3 + 0.4 * r()), c[2] + Math.sin(a) * c[3] * 0.95, 0.036, 0.034, 0.036, { segs: 5, rings: 3 }); } }
  return { g: g.buf, cut: cut.buf, r: tr * 1.4 };
}
function classicFar(t) {
  const g = new Geo(new MeshBuf(256, 512));
  if (t.shape === 'bamboo') { const hk = t.h || 1; g.mat('grass', t.far, { shade: 'foliage', rough: 0.2 }); g.ball(0, 4.2 * hk, 0, 1.3, 3.8 * hk, 1.3, { segs: 6, rings: 4 }); return g.buf; }
  const birch = t.shape === 'birch', apple = t.shape === 'apple'; const hk = t.h || 1, wk = t.w || 1;
  const H = (apple ? 3.6 : birch ? 9 : 7.5) * hk, crown = (apple ? 2.1 : birch ? 1.7 : 3.4) * wk, cy = (apple ? 2.6 : birch ? 6.2 : 5) * hk;
  g.mat(birch ? 'paper' : 'bark', t.barkFar || t.bark); g.cyl(0, 0, 0, apple ? 0.12 : 0.2, H * 0.7, { segs: 4, r1: 0.05, capBottom: false });
  g.mat('grass', t.far, { rough: 0.2, shade: 'foliage' }); g.ball(0, cy, 0, crown * 0.95, crown * (birch ? 1.25 : 0.72), crown * 0.95, { segs: 7, rings: 4 });
  return g.buf;
}

// the other shapes
function cards(cut, r, n, at, size, tilt) { for (let i = 0; i < n; i++) { const p = at(i); const sz = size * (0.75 + 0.5 * r()); cut.card(p[0], p[1] - sz * 0.45, p[2], sz, sz, p[3] + 1.57, { tilt: (r() - 0.5) * tilt }); } }
function otherNear(t, sp) {
  const g = new Geo(new MeshBuf(2048, 4096)), cut = new Geo(new MeshBuf(2048, 4096)); const r = R(sp + 3);
  const hk = t.h || 1, wk = t.w || 1; let rad = 0.2, hasCut = true;
  if (t.shape === 'conifer') {
    const H = 11 * hk, W = 2.4 * wk, tr = 0.2 * Math.sqrt(wk); rad = tr * 1.4;
    g.mat('bark', t.bark); g.tube([[0, 0, 0], [0.03, H * 0.5, 0.02], [0, H * 0.97, 0]], [tr * 1.3, tr * 0.75, tr * 0.15], { segs: 7 });
    g.mat('grass', t.crown, { rough: 0.25, shade: 'foliage' });
    const tiers = 5, tl = [];
    for (let i = 0; i < tiers; i++) { const f = i / tiers, y0 = H * (0.16 + 0.66 * f), rr = W * (1 - f * 0.72) * (0.9 + 0.2 * r()), hh = H * 0.3 * (1 - f * 0.35); tl.push([y0, rr, hh]); g.cyl(0, y0, 0, rr, hh, { r1: rr * 0.16, segs: 9 }); }
    cut.mat('leafB', t.leaf, { sway: 0.35 });
    cards(cut, r, 90, () => { const q = tl[(r() * tiers) | 0], u = r(), a = r() * 6.28, rr = q[1] + (q[1] * 0.16 - q[1]) * u; return [Math.cos(a) * rr * 1.02, q[0] + u * q[2] * 0.9, Math.sin(a) * rr * 1.02, a]; }, 0.8, 1.2);
  } else if (t.shape === 'poplar') {
    const H = 14 * hk, W = 1.35 * wk, tr = 0.17; rad = tr * 1.4;
    g.mat('bark', t.bark); g.tube([[0, 0, 0], [0.02, H * 0.5, 0.01], [0, H * 0.92, 0]], [tr * 1.25, tr * 0.8, tr * 0.2], { segs: 7 });
    g.mat('grass', t.crown, { rough: 0.2, shade: 'foliage' }); const cen = [];
    for (let i = 0; i < 6; i++) { const y = H * (0.3 + 0.11 * i), rx = W * (1 - Math.abs(i - 2.2) * 0.13) * (0.9 + 0.2 * r()), ry = H * 0.12, ox = (r() - 0.5) * 0.4, oz = (r() - 0.5) * 0.4; cen.push([ox, y, oz, rx, ry]); g.ball(ox, y, oz, rx, ry, rx, { segs: 8, rings: 5 }); }
    cut.mat('leafA', t.leaf, { sway: 0.8 });
    cards(cut, r, 84, (i) => { const c = cen[i % cen.length], a = r() * 6.28, el = (r() - 0.5) * 1.8; return [c[0] + Math.cos(a) * Math.cos(el) * c[3] * 1.02, c[1] + Math.sin(el) * c[4], c[2] + Math.sin(a) * Math.cos(el) * c[3] * 1.02, a]; }, 0.55, 1.0);
  } else if (t.shape === 'palm') {
    const fan = !!t.fan, H = 9 * hk, lean = fan ? 0.2 : 1.2; rad = 0.3;
    g.mat('bark', t.bark); g.tube([[0, 0, 0], [lean * 0.2, H * 0.35, 0], [lean * 0.6, H * 0.7, lean * 0.1], [lean, H, lean * 0.2]], [0.3, 0.23, 0.2, 0.18], { segs: 7 });
    const top = [lean, H, lean * 0.2];
    g.mat('grass', t.crown, { rough: 0.2, shade: 'foliage' }); g.ball(top[0], top[1], top[2], 0.55, 0.5, 0.55, { segs: 8, rings: 5 });
    cut.mat(fan ? 'fern' : 'leafB', t.leaf, { sway: 0.6 });
    const nf = fan ? 14 : 11, len = (fan ? 2.4 : 3.4) * wk;
    for (let f = 0; f < nf; f++) {
      const a = f / nf * 6.28 + r() * 0.3, up = fan ? 0.6 + r() * 0.5 : 0.25 + r() * 0.3;
      for (let k = 1; k <= 6; k++) { const s = k / 6, d = s * len, y = top[1] + up * d - (fan ? 0.25 : 0.55) * d * d / len; cut.card(top[0] + Math.cos(a) * d, y - 0.35, top[2] + Math.sin(a) * d, fan ? 0.9 : 1.1, 0.8, a, { tilt: 1.15 }); }
    }
  } else if (t.shape === 'shrub') {
    const W = 1.0 * wk, Hs = 1.0 * hk; rad = 0.5 * wk;
    g.mat('grass', t.crown, { rough: 0.2, shade: 'foliage' }); const cen = [[0, Hs * 0.62, 0, W * 0.85]];
    for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28 + r(), d = W * (0.45 + 0.2 * r()), br = W * (0.5 + 0.2 * r()); cen.push([Math.cos(a) * d, Hs * (0.42 + 0.2 * r()), Math.sin(a) * d, br]); }
    for (const c of cen) g.ball(c[0], c[1], c[2], c[3], c[3] * 0.8 * Hs, c[3], { segs: 8, rings: 5 });
    cut.mat('leafA', t.leaf, { sway: 0.5 });
    cards(cut, r, 44, (i) => { const c = cen[i % cen.length], a = r() * 6.28, el = (r() - 0.1) * 1.4; return [c[0] + Math.cos(a) * Math.cos(el) * c[3], c[1] + Math.sin(el) * c[3] * 0.7, c[2] + Math.sin(a) * Math.cos(el) * c[3], a]; }, 0.42, 1.1);
  } else {                                    // bare: a winter tree, all branches
    const H = 8.5 * hk, W = 3.2 * wk, tr = 0.2; rad = tr * 1.4; hasCut = false;
    g.mat('bark', t.bark);
    g.tube([[0, 0, 0], [0.05, H * 0.35, 0.02], [-0.04, H * 0.7, 0.05], [0.02, H, 0]], [tr * 1.3, tr, tr * 0.6, tr * 0.15], { segs: 7 });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.28 + r(), y0 = H * (0.3 + 0.5 * r()), len = W * (0.55 + 0.45 * r()), up = 0.5 + 0.4 * r();
      const p1 = [Math.cos(a) * len * 0.5, y0 + len * up * 0.5, Math.sin(a) * len * 0.5], p2 = [Math.cos(a) * len, y0 + len * up, Math.sin(a) * len];
      g.tube([[0, y0, 0], p1, p2], [tr * 0.45, tr * 0.28, tr * 0.06], { segs: 5 });
      for (let k = 0; k < 3; k++) { const b = a + (r() - 0.5) * 1.6, s = 0.35 + 0.5 * r(), q = [p1[0] + (p2[0] - p1[0]) * s, p1[1] + (p2[1] - p1[1]) * s, p1[2] + (p2[2] - p1[2]) * s], l2 = len * (0.3 + 0.25 * r()); g.tube([q, [q[0] + Math.cos(b) * l2, q[1] + l2 * (0.4 + 0.5 * r()), q[2] + Math.sin(b) * l2]], [tr * 0.12, tr * 0.03], { segs: 3 }); }
    }
  }
  return { g: g.buf, cut: hasCut ? cut.buf : null, r: rad };
}
function otherFar(t) {
  const g = new Geo(new MeshBuf(256, 512)); const hk = t.h || 1, wk = t.w || 1;
  if (t.shape === 'conifer') { const H = 11 * hk, W = 2.4 * wk; g.mat('bark', t.bark); g.cyl(0, 0, 0, 0.2, H * 0.3, { segs: 4, r1: 0.12, capBottom: false }); g.mat('grass', t.far, { rough: 0.2, shade: 'foliage' }); g.cyl(0, H * 0.14, 0, W, H * 0.86, { r1: 0.1, segs: 7 }); }
  else if (t.shape === 'poplar') { const H = 14 * hk, W = 1.35 * wk; g.mat('bark', t.bark); g.cyl(0, 0, 0, 0.17, H * 0.4, { segs: 4, r1: 0.08, capBottom: false }); g.mat('grass', t.far, { rough: 0.2, shade: 'foliage' }); g.ball(0, H * 0.58, 0, W, H * 0.37, W, { segs: 7, rings: 5 }); }
  else if (t.shape === 'palm') {
    const H = 9 * hk, lean = t.fan ? 0.2 : 1.2, len = (t.fan ? 2.4 : 3.4) * wk, top = [lean, H, 0.2 * lean];
    g.mat('bark', t.bark); g.tube([[0, 0, 0], [lean * 0.6, H * 0.7, 0], top], [0.28, 0.22, 0.18], { segs: 4 });
    g.mat('grass', t.far, { rough: 0.2, shade: 'foliage' }); g.ball(top[0], top[1], top[2], 0.6, 0.5, 0.6, { segs: 5, rings: 3 });
    for (let f = 0; f < 7; f++) { const a = f / 7 * 6.28, up = t.fan ? 0.7 : 0.3, c = Math.cos(a), s = Math.sin(a); g.tube([top, [top[0] + c * len * 0.5, top[1] + up * len * 0.5 - (t.fan ? 0.1 : 0.2) * len, top[2] + s * len * 0.5], [top[0] + c * len, top[1] + up * len - (t.fan ? 0.3 : 0.6) * len, top[2] + s * len]], [0.32, 0.26, 0.06], { segs: 3 }); }
  }
  else if (t.shape === 'shrub') { g.mat('grass', t.far, { rough: 0.2, shade: 'foliage' }); g.ball(0, 0.65 * hk, 0, 1.2 * wk, 0.8 * hk, 1.2 * wk, { segs: 7, rings: 4 }); }
  else { const H = 8.5 * hk, W = 3.2 * wk; g.mat('bark', t.bark); g.cyl(0, 0, 0, 0.22, H, { segs: 4, r1: 0.04, capBottom: false }); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28, y0 = H * (0.35 + 0.08 * i); g.tube([[0, y0, 0], [Math.cos(a) * W * 0.8, y0 + W * 0.7, Math.sin(a) * W * 0.8]], [0.09, 0.02], { segs: 3 }); } }
  return g.buf;
}

const CLASSIC = { apple: 1, broad: 1, birch: 1, bamboo: 1 };
// one { near: { g, cut (or null), r }, far } per kind of tree, in the order given
export function treeModels(species) {
  return species.map((t, sp) => CLASSIC[t.shape] ? { near: classicNear(t, sp), far: classicFar(t) } : { near: otherNear(t, sp), far: otherFar(t) });
}
