// The lake glade's own trees: old yews and big birches round the island's rim and at the causeway's heads, so that
// the glade reads as a clearing in the wood and the first view is water and the far bank seen between trunks. On the
// anti rim stand birches (tall clean trunks, the crowns high: you look out under them); on the sides and behind, yews
// with their skirts down to head height, dark under them. Instanced: one draw for each model.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { C, PI, IS, gy, rng, oldYew } from './lm_wood_parts.js';

// A big birch: a white trunk 0.9 m across at the foot with dark bands and a black base, branches lifting, the crown
// high and open (lowest leaves about 8 m up). About 19 m tall at size 1.
export function bigBirch(g, seed) {
  const r = rng(seed * 13 + 1), H = 18 + r() * 3;
  g.mat('bark', '#e4e2d6', { rough: 0.05 });
  const lean = [(r() - 0.5) * 0.6, (r() - 0.5) * 0.6];
  const P = (t) => [lean[0] * t * t, H * 0.8 * t, lean[1] * t * t];
  const pts = [], rad = [];
  for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push(P(t)); rad.push(0.46 * (1 - 0.72 * t) + (k === 0 ? 0.1 : 0)); }
  g.tube(pts, rad, { segs: 9 });
  g.mat('bark', '#2e2a26'); g.lathe(0, 0, [[0.6, -0.2], [0.52, 0.3], [0.47, 0.9], [0, 0.92]], { segs: 9 });
  for (let i = 0; i < 9; i++) { const y = 1.4 + i * 1.3 + r() * 0.5, a = r() * PI * 2, rr = 0.46 * (1 - 0.72 * y / (H * 0.8)) + 0.01; g.box(Math.cos(a) * rr - 0.12, y, Math.sin(a) * rr - 0.12, Math.cos(a) * rr + 0.12, y + 0.06, Math.sin(a) * rr + 0.12); }
  g.mat('bark', '#d6d3c6');
  for (let i = 0; i < 7; i++) {
    const t = 0.55 + i * 0.06, b = P(t), a = i * 2.4 + r(), L = 3 + r() * 3;
    g.tube([b, [b[0] + Math.cos(a) * L * 0.5, b[1] + L * 0.6, b[2] + Math.sin(a) * L * 0.5], [b[0] + Math.cos(a) * L, b[1] + L * 0.9, b[2] + Math.sin(a) * L]], [0.12, 0.06, 0.02], { segs: 5 });
  }
  for (let i = 0; i < 26; i++) {
    const t = i / 26, a = i * 2.39996 + r() * 0.4, d = 1.2 + 3.4 * Math.sqrt(r()), y = H * (0.52 + 0.46 * t) + (r() - 0.5);
    g.mat('grass', i % 3 ? '#8fa86c' : '#a3b97c', { rough: 0.25, shade: 'foliage' });
    const br = 1.3 + r() * 0.9;
    g.ball(Math.cos(a) * d, y, Math.sin(a) * d, br * 1.1, br * 0.85, br * 1.1, { segs: 8, rings: 5 });
  }
  return { r: 0.5, h: H };
}

// One instanced model at a list of places [{ x, z, rot, s }] (frame coordinates). One draw call.
function instanced(s, draw, list, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(8192, 16384));
  draw(G);
  const geo = G.buf.toGeometry(), n = list.length;
  const im = new THREE.InstancedMesh(geo, W.mats.inst, n);
  const tint = new Float32Array(n * 4).fill(1);
  list.forEach((p, i) => { const k = p.tint || 1; tint[i * 4] = k; tint[i * 4 + 1] = k; tint[i * 4 + 2] = k; });
  geo.setAttribute('aInst', new THREE.InstancedBufferAttribute(tint, 4));
  const at = o.at || [IS.x, 0, IS.z];
  W.addRenderable(im, { frame: s.frame, origin: at, center: o.center || [0, 10, 0], radius: o.radius || 200, far: o.far || 1400, caster: true, scope: s });
  s.meshes.push(im);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  list.forEach((p, i) => { Q.setFromAxisAngle(Y, p.rot); S.set(p.s, p.s, p.s); P.set(p.x - at[0], gy(p.x, p.z) - 0.05 - at[1], p.z - at[2]); M.compose(P, Q, S); im.setMatrixAt(i, M); });
  im.instanceMatrix.needsUpdate = true;
  return im;
}

// Where they stand: angles round the island from the anti direction (0: -x; + toward +z), at radius r
const rim = (deg, r) => ({ x: IS.x - Math.cos(deg * PI / 180) * r, z: IS.z + Math.sin(deg * PI / 180) * r });
// The anti rim is left open for 30 degrees each side of the ride: the view from the pavilion goes out between two
// birches at the window's edges, under their crowns to either side. Two more stand close by the pavilion to tower.
export const GLADE_BIRCHES = [[-30, 31], [-41, 32.5], [-53, 30], [-64, 31.5], [30, 31.5], [42, 30.5], [54, 32], [158, 30], [-160, 29]]
  .map(([a, r]) => rim(a, r)).concat([{ x: 790, z: 1857 }, { x: 791, z: 1894 }, { x: 776, z: 1716 }, { x: 795, z: 1712 }, { x: 775, z: 2036 }, { x: 796, z: 2032 }]);
export const GLADE_YEWS = [[70, 30], [106, 31], [122, 30], [138, 31], [152, 32.5], [180, 31], [-76, 30.5], [-106, 31], [-122, 30], [-138, 31.5], [-153, 30]]
  .map(([a, r]) => rim(a, r)).concat([{ x: 771, z: 1724 }, { x: 798, z: 1721 }, { x: 770, z: 2026 }, { x: 801, z: 2023 }]);

export function buildGladeTrees(ctx) {
  const { s } = ctx, r = rng(5);
  const by = GLADE_BIRCHES.map((p) => ({ x: p.x, z: p.z, rot: r() * PI * 2, s: 0.9 + r() * 0.2, tint: 0.9 + r() * 0.2 }));
  const yw = GLADE_YEWS.map((p) => ({ x: p.x, z: p.z, rot: r() * PI * 2, s: 0.9 + r() * 0.25, tint: 0.85 + r() * 0.25 }));
  let bi = null, yi = null;
  instanced(s, (G) => { bi = bigBirch(G, 3); }, by);
  // two yews, alternately, so neighbours differ
  const ya = yw.filter((_, i) => i % 2 === 0), yb = yw.filter((_, i) => i % 2 === 1);
  instanced(s, (G) => { yi = oldYew(G, 0, 0, 0, 101, 1); }, ya);
  instanced(s, (G) => { oldYew(G, 0, 0, 0, 202, 1); }, yb);
  for (const p of by) { const y = gy(p.x, p.z); s.post(p.x, p.z, bi.r * p.s + 0.05, y - 0.5, y + 4); }
  for (const p of yw) { const y = gy(p.x, p.z); s.post(p.x, p.z, yi.r * p.s * 1.05, y - 0.5, y + yi.top * p.s + 1); }
  return { birches: by, yews: yw };
}
