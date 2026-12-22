// The silent wood (lm_wood*.js): where things stand, the colours, and the pieces every part of it uses. The old yews
// with real girth, slate posts and stakes in chalk, the glade lamps, a rake, a barrow, a stack of mushroom logs, the
// zones that take the open Hollow's light and keep it silent.
//
// Frame 'hollow': x metres spinward round the floor, z the drum's own z (0 at the front wall), y up from the floor datum.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { prop, defineProp } from '../../world/props.js';
import { lamp } from '../../world/kit.js';
import { heightAt, LAND, HOLLOW } from '../../world/land.js';
import { OPEN_ZONE } from '../../places/hollow_features.js';
import { SL } from './lots_centre_props.js';
import { MIDDLE_PROPS } from './middles_props.js';
import { chalkNote } from './lm_horns_kit.js';

export const PI = Math.PI;
export const REGION = 'sloe-wood';
export const C = Object.assign({}, SL, { needle: '#4a3426', yewBark: '#6e4636', yewPeel: '#9a6450', yewLeaf: '#1f2e26', yewLeaf2: '#2a3a2e', felt: '#6f7d68', feltDk: '#3f4a3e', planks: '#6b5a4b', sloe: '#4a4f6b' });
export const PROPS_USED = MIDDLE_PROPS;          // (the grove's props: sloe.grit, sloe.stake, sloe.birch)
export const WATER = LAND.WATER;
// the glade island where the axial ride at x = 785 crosses the lake (the profile's islands), and its causeway
export const IS = { x: 785, z: 1875, r: 35, y: LAND.WATER + 0.7 };
export const CW = { x: 785, z0: 1736, z1: 2014, w: 8 };
// the lift pavilion at the island's middle, spinward of the causeway; the landmark's talk hut on its anti edge
export const PAV = { x: 801, z: 1875 };
export const HUT = { x: 763, z: 1851 };
// Aud's yews, beside the ride 300 m from the shore; the glade where the front round ride crosses, and the hedge there
export const YC = { x: 852, z: 1446 };
export const GL = { x: 785, z: 1050 };
export const HEDGE = { x: 730, z: 1072 };
export const ENV = { exposure: 1.0, autoKey: 0.19, autoMin: 0.02, autoMax: 5, bloom: 0.04, warmth: 0.02, contrast: 1.08, saturation: 0.95 };

export const gy = (x, z) => heightAt(x, z);
export const tick = () => new Promise((res) => { let done = false; const go = () => { if (!done) { done = true; res(); } }; requestAnimationFrame(go); setTimeout(go, 40); });
export const hoursOf = (game) => (game && game.clock ? game.clock.hours : 13);
export const dayOf = (game) => (game && game.clock ? game.clock.day || 1 : 1);
// a small seeded random
export function rng(seed) { let x = (Math.abs(Math.floor(seed)) * 9973 + 7) % 2147483647 || 1; return () => { x = (x * 16807) % 2147483647; return (x % 100000) / 100000; }; }

// A zone of the silent wood: the open Hollow's light and sky, its day, dusk and night beds, and no voices.
// list collects them so the build can make them follow the Hollow's own bed.
export function woodZone(game, s, list, o) {
  const hz = game.hollow && game.hollow.zone;
  const z = s.zoneBox(Object.assign({}, OPEN_ZONE, { sunPower: HOLLOW.light.power, env: hz && hz.env ? hz.env : Object.assign({}, ENV), sub: 'Sloe · the silent wood · walk it silent' },
    { sound: { babble: 0 } }, o));
  if (list) list.push(z);
  return z;
}

// A slate on a yew post, chalked, at (x, z) facing `face` ('x' | 'X' | 'z' | 'Z'). Lines starting with '*' are in red.
export function slatePost(s, game, key, x, z, face, title, lines, o = {}) {
  const g = s.g, y = o.y === undefined ? gy(x, z) : o.y, h = o.h || 1.25, w = o.w || 0.62, sh = o.sh || 0.46;
  const fx = face === 'X' ? 1 : face === 'x' ? -1 : 0, fz = face === 'Z' ? 1 : face === 'z' ? -1 : 0, along = fx ? 'z' : 'x';
  s.furniture(() => {
    g.mat('wood', C.yew); g.box(x - 0.045, y - 0.3, z - 0.045, x + 0.045, y + h + sh / 2 + 0.06, z + 0.045, { bevel: 0.01 });
    g.mat('wood', C.frame);
    if (along === 'x') g.box(x - w / 2 - 0.03, y + h - sh / 2 - 0.03, z - 0.035, x + w / 2 + 0.03, y + h + sh / 2 + 0.03, z + 0.035, { bevel: 0.008 });
    else g.box(x - 0.035, y + h - sh / 2 - 0.03, z - w / 2 - 0.03, x + 0.035, y + h + sh / 2 + 0.03, z + w / 2 + 0.03, { bevel: 0.008 });
    g.mat('slate', C.slate);
    if (along === 'x') g.box(x - w / 2, y + h - sh / 2, z - 0.04, x + w / 2, y + h + sh / 2, z + 0.04);
    else g.box(x - 0.04, y + h - sh / 2, z - w / 2, x + 0.04, y + h + sh / 2, z + w / 2);
  });
  s.post(x, z, 0.06, y, y + h + 0.3);
  chalkNote(s, game, key, title, lines, x + fx * 0.042, y + h, z + fz * 0.042, w - 0.04, sh - 0.04, face, { frame: false, max: sh * 300 * 0.26 });
  return y + h;
}

// A pole lamp of the glades: warm, low, lit from dusk.
export function gladeLamp(s, x, z, o = {}) { lamp(s, 'pole', x, gy(x, z), z, { K: o.K || 2700, power: o.power || 0.6, night: true }); }

// ---------------------------------------------------------------------------------------------------------------
// The old yew: a fluted trunk of fused stems with a flared foot, red-brown bark peeling paler, great limbs that rise and
// then sweep down, and a dark crown down nearly to the ground. Drawn into the Geo g at (x, y, z) (no flush: the caller
// batches the whole stand); size 1 is about 13 m tall and 15 m across, with a girth of about 6 m. Returns { r, h, w, top }.
// ---------------------------------------------------------------------------------------------------------------
export function oldYew(g, x, y, z, seed, size = 1) {
  const r = rng(seed * 31 + 5), H = (11 + r() * 4) * size, W = (6.2 + r() * 2.2) * size, R0 = (0.75 + r() * 0.55) * size;
  const ny = (a, k) => [x + Math.cos(a) * k, z + Math.sin(a) * k];
  let top = 3;
  {
    // the foot: roots flaring into the needles
    g.mat('bark', C.yewBark, { rough: 0.1 });
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * PI * 2 + r() * 0.5, p0 = ny(a, R0 * 1.9), p1 = ny(a, R0 * 0.95);
      g.tube([[p0[0], y - 0.15, p0[1]], [(p0[0] + p1[0]) / 2, y + 0.18, (p0[1] + p1[1]) / 2], [p1[0], y + 0.8, p1[1]]], [0.12 * size, 0.24 * size, R0 * 0.42], { segs: 6 });
    }
    // the trunk: five to seven stems fused, twisting a little as they rise
    top = 2.4 + r() * 1.4; const ns = 5 + Math.floor(r() * 3);
    for (let i = 0; i < ns; i++) {
      const a = i / ns * PI * 2 + r() * 0.4, tw = 0.25 + r() * 0.3, rr = R0 * (0.42 + r() * 0.14);
      const pts = [], rad = [];
      for (let k = 0; k <= 4; k++) { const t = k / 4, aa = a + tw * t, d = R0 * (0.55 - 0.15 * t); pts.push([x + Math.cos(aa) * d, y + t * top * size, z + Math.sin(aa) * d]); rad.push(rr * (1.05 - 0.25 * t)); }
      g.mat('bark', i % 3 === 1 ? C.yewPeel : C.yewBark, { rough: 0.1 });
      g.tube(pts, rad, { segs: 7 });
    }
    // the great limbs: up and out, then sweeping down at the ends
    g.mat('bark', C.yewBark, { rough: 0.1 });
    const nl = 6 + Math.floor(r() * 3);
    for (let i = 0; i < nl; i++) {
      const a = i / nl * PI * 2 + r() * 0.6, y0 = y + top * size * (0.8 + r() * 0.3), reach = W * (0.55 + r() * 0.35), up = H * (0.35 + r() * 0.3);
      const b0 = ny(a, R0 * 0.4), b1 = ny(a, reach * 0.35), b2 = ny(a, reach * 0.75), b3 = ny(a, reach);
      g.tube([[b0[0], y0, b0[1]], [b1[0], y0 + up * 0.55, b1[1]], [b2[0], y0 + up * 0.8, b2[1]], [b3[0], y0 + up * 0.55, b3[1]]], [R0 * 0.32, R0 * 0.2, R0 * 0.1, 0.04], { segs: 6 });
    }
  }
  // the crown: a broad dark dome, an inner mass with a shell of small clumps over it, flatter on top, and a skirt of
  // hanging masses round the rim down to head height, so the dark under it reads from outside
  {
    const ch = y + H * 0.56, hh = H * 0.44, tones = [C.yewLeaf, C.yewLeaf2, '#24342a'];
    g.mat('grass', C.yewLeaf, { rough: 0.3, shade: 'foliage' });
    g.ball(x, ch, z, W * 0.84, hh * 0.86, W * 0.84, { segs: 12, rings: 7, bottom: -0.55 });
    for (let i = 0; i < 84; i++) {
      const e = -0.3 + 1.25 * Math.sqrt((i + 0.5) / 84), a = i * 2.39996 + r() * 0.5;
      const ce = Math.cos(Math.min(1.4, e)), se = Math.sin(Math.min(1.4, e));
      const d = W * ce * (0.9 + r() * 0.16), yy = Math.max(y + 1.6 * size, ch + hh * se * (0.92 + r() * 0.12));
      const br = (1.0 + r() * 0.9) * size * (1.05 - 0.25 * se);
      g.mat('grass', tones[i % 3], { rough: 0.3, shade: 'foliage' });
      g.ball(x + Math.cos(a) * d, yy, z + Math.sin(a) * d, br * 1.2, br * 0.72, br * 1.2, { segs: 10, rings: 6 });
    }
    g.mat('grass', C.yewLeaf, { rough: 0.3, shade: 'foliage' });
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * PI * 2 + r() * 0.25, d = W * (0.86 + r() * 0.12), br = (0.9 + r() * 0.5) * size, yy = y + (1.7 + r() * 1.4) * size + br;
      g.ball(x + Math.cos(a) * d, yy, z + Math.sin(a) * d, br * 1.1, br * 1.5, br * 1.1, { segs: 7, rings: 5 });
    }
  }
  return { r: R0, h: H, w: W, top: top * size };
}

// A batch of our own, seen from far (a scope's furniture goes at 75 m, its structure casts no shadow): the old yews
// draw to `far` metres and still cast the overhead shadow that makes the dark under them. draw(g) in coordinates
// relative to `at` ([x, y, z] in the frame). One draw call.
export function bigBatch(s, at, draw, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(8192, 16384));
  draw(G);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
  W.addRenderable(mesh, { frame: s.frame, origin: at.slice(), center: o.center || [0, 8, 0], radius: o.radius || 60, far: o.far || 700, caster: o.caster !== false, scope: s });
  s.meshes.push(mesh);
  return mesh;
}

// A yew island's far silhouette: a low dome of dark crowns, cheap (seen from 700 m and more).
export function farYew(g, x, y, z, r, h) {
  g.ball(x, y + h * 0.45, z, r, h * 0.55, r, { segs: 8, rings: 4, bottom: false });
}

// The needle bed under a yew: a dark disc of fallen needles lying a metre anti of the trunk (needles fall 1.0 m anti
// from 12 m at half a g), thickest where they land.
export function needleBed(s, x, z, rad, yGround) {
  const g = s.g, cx = x - 1.0;
  s.deco(() => {
    g.mat('soil', C.needle, { rough: 0.4 });
    const pr = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pr.push([rad * (1 - t), 0.02 + 0.03 * Math.sin(t * PI * 0.5)]); }
    g.lathe(cx, z, pr.map((p) => [p[0], yGround + p[1]]), { segs: 20 });
  });
}

// A long-handled wooden rake leaning at (x, y, z) toward yaw.
defineProp('sloe.wood.rake', (g, p) => {
  g.mat('wood', p.wood || '#b89a6e'); g.tube([[0, 0, 0], [0, 1.65, 0.62]], 0.017, { segs: 5 });
  g.mat('wood', '#7a5a3a'); g.box(-0.24, 1.62, 0.6, 0.24, 1.7, 0.68, { bevel: 0.01 });
  for (let i = 0; i < 9; i++) { const x = -0.21 + i * 0.0525; g.tube([[x, 1.64, 0.66], [x, 1.55, 0.72]], 0.006, { segs: 3 }); }
  return { cast: true };
});
// A warden's barrow with a load of raked needles.
defineProp('sloe.wood.barrow', (g) => {
  g.mat('wood', '#6b5a4b'); g.box(-0.42, 0.42, -0.6, 0.42, 0.48, 0.5, { bevel: 0.01 });
  for (const sx of [-1, 1]) g.box(sx * 0.42 - 0.03, 0.48, -0.6, sx * 0.42 + 0.03, 0.78, 0.5, { bevel: 0.008 });
  g.box(-0.42, 0.48, 0.47, 0.42, 0.78, 0.53, { bevel: 0.008 });
  g.mat('soil', C.needle); g.ball(0, 0.76, -0.05, 0.38, 0.14, 0.5, { segs: 9, rings: 4, bottom: false });
  g.mat('cast', '#2a2622'); for (const sx of [-1, 1]) g.tube([[sx * 0.28, 0.45, -0.55], [sx * 0.3, 0.6, -1.25]], 0.02, { segs: 5 });
  g.push(); g.move(0, 0.2, 0.62); g.rotZ(PI / 2); g.lathe(0, 0, [[0.2, -0.05], [0.21, -0.04], [0.21, 0.04], [0.2, 0.05]], { segs: 14 }); g.pop();
  for (const sx of [-1, 1]) g.tube([[sx * 0.3, 0.42, 0.3], [sx * 0.05, 0.2, 0.62]], 0.018, { segs: 4 });
  return { solid: [[-0.45, 0, -0.65, 0.45, 0.8, 0.7]], tier: 's' };
});
// A stack of birch prunings for mushrooms: three courses of logs, ends pale, a few caps on them.
defineProp('sloe.wood.logs', (g, p) => {
  const n = p.n || 4, L = p.len || 1.6;
  for (let row = 0; row < 3; row++) for (let i = 0; i < n - row; i++) {
    const x = -((n - row - 1) * 0.2) / 2 + i * 0.2, y = 0.1 + row * 0.18, rr = 0.085 + ((i * 7 + row * 3) % 4) * 0.008;
    g.push(); g.move(x, y, 0); g.rotX(PI / 2);
    g.mat('paper', '#dfdbcf'); g.cyl(0, -L / 2, 0, rr, L, { segs: 8 });
    g.mat('wood', '#c9b48a'); g.cyl(0, L / 2, 0, rr * 0.92, 0.005, { segs: 8 }); g.cyl(0, -L / 2 - 0.005, 0, rr * 0.92, 0.005, { segs: 8 });
    g.pop();
  }
  g.mat('glaze', '#b89c74', { rough: 0.2 });
  for (let k = 0; k < 7; k++) { const x = -0.3 + (k * 37 % 60) / 100, zz = -L / 2 + 0.2 + (k * 53 % 120) / 100, yy = 0.2 + (k % 3) * 0.18; g.ball(x, yy + 0.06, zz, 0.035, 0.014, 0.035, { segs: 7, rings: 3, bottom: false }); }
  return { solid: [[-0.45, 0, -L / 2, 0.45, 0.6, L / 2]], tier: 's' };
});
// A low bench of birch slabs.
export function woodBench(s, x, z, yaw, o = {}) { return prop(s, 'bench', x, o.y === undefined ? gy(x, z) : o.y, z, yaw, { w: o.w || 1.8, back: o.back !== false, wood: o.wood || '#8a7458' }); }
