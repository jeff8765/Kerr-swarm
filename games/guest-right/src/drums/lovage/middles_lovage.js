// Lovage's court middles (content/drums/lovage.md, section 5 "Court middles"): the lit tub, the boules lane and the
// answering board. Words are in middles_words.js. Everything stands inside the inner walkway ring (c.R2); the light-well
// over the tub hangs from the court's ceiling. The court's x runs spinward: a lob along the axis (z) lands a little
// spinward (+x) of its line. Props are named lovage.mid-*.
import * as THREE from 'three';
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop, defineProp, bunting } from '../../world/props.js';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { TREES, PLATE_LINES, PLATE_MORE, SLATE_FOOT, SLATE_MORE, DRAW_PUT, DRAW_AGAIN, BOULES_MORE, LOB, LOB_SLATE } from './middles_words.js';

// The design's colours (section 2).
export const LC = { ivory: '#F6F2E6', lime: '#E4DAC2', green: '#4F6B3F', ink: '#1E2A2B', brass: '#C9A24A', gilt: '#E8C35A', enamel: '#15191C', celadon: '#9DBFA6',
  vermilion: '#D9502E', slate: '#2F3A3D', umber: '#6E5034', lamp: '#FFF6E0', chalk: '#e8e4d8', cork: '#b88a5a', paper: ['#f4eedc', '#e8f0e0', '#f6e4d4', '#e4ecf2', '#f2ecc8'] };

export const regionOf = (info) => (info && (info.regionId || (info.region && info.region.id))) || 'middling';
export const toast = (gm, t) => { if (gm.ui && gm.ui.toast) gm.ui.toast(t, { kind: 'info', dur: 6 }); };
export const find = (gm, id) => { if (gm.journal && gm.journal.find) gm.journal.find(id); };
export const custom = (gm, t) => { if (gm.journal && gm.journal.custom) gm.journal.custom(t); };
export const flag = (gm, k) => !!(gm && gm.flags && gm.flags[k]);
export const setFlag = (gm, k, v) => { if (!gm.flags) return; gm.flags[k] = v === undefined ? true : v; if (gm.story && gm.story.persist) gm.story.persist(); };
export const sfx = (gm, name, f, x, y, z) => { if (gm.sfxAt) gm.sfxAt(name, f, x, y, z); };
export const pickOf = (arr, seed, k) => arr[((seed >>> (k || 0)) % arr.length + arr.length) % arr.length];
export const n0 = (v) => Math.round(v).toLocaleString('en-GB');
export const hourOf = (gm) => (gm && gm.clock ? gm.clock.hours : 13);
// a flat ring on the floor (outer to inner faces up), and an upright band
export function ring(g, x, z, r, w, y) { g.lathe(x, z, [[r + w / 2, y], [r - w / 2, y]], { segs: 48, capTop: false, capBottom: false }); }
// The court's own round at the crossing (court.js) closes its thin brass rings into a brass disc 5.2 m across: a middle
// lays its own round over it, a band and a pale centre with fine brass lines, in the middle's own colours.
export function courtRound(s, x, z, band, field, brass) {
  const g = s.g, y = 0.0135;
  g.mat('mosaic', band); ring(g, x, z, 4.55, 1.3, y);
  g.mat('terrazzo', field); g.lathe(x, z, [[3.9, y], [0, y]], { segs: 48, capBottom: false });
  g.mat('cast', brass, { rough: -0.25 }); ring(g, x, z, 5.23, 0.06, y + 0.0015); ring(g, x, z, 3.87, 0.06, y + 0.0015);
  s.flush({ tier: 's' });
}

// A small mesh of its own that can move or hide while the scope lives (a thrown boule, a tag that appears when tied).
// draw(G) draws about (0, 0, 0); the piece stands at (x, y, z) in the court's frame.
export function piece(s, x, y, z, draw, o = {}) {
  const W = s.world, G = new Geo(new MeshBuf(256, 512));
  draw(G);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque), origin = [x, y, z];
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 1, far: o.far || 80, caster: false, scope: s, level: o.level || 0 });
  s.meshes.push(mesh);
  const P = { mesh, origin, to(a, b, c) { origin[0] = a; origin[1] = b; origin[2] = c; }, hide(h) { mesh.userData.hidden = !!h; mesh.visible = !h; } };
  if (o.hidden) P.hide(true);
  return P;
}
// Chalk writing drawn as strokes: n lines of loops and dashes on a face. Along u (x or z), up y, at depth d.
export function scrawl(g, R, axis, u0, u1, y, d, n, o = {}) {
  const lh = o.lh || 0.07;
  for (let k = 0; k < n; k++) {
    let u = u0; const yy = y - k * lh, end = u1 - R.f(0, (u1 - u0) * 0.4);
    while (u < end) {
      const len = R.f(0.02, 0.09), h = R.f(0.012, 0.03);
      if (axis === 'x') g.box(u, yy, d - 0.002, Math.min(end, u + len), yy + h, d + 0.002, o.faces ? { faces: o.faces } : undefined);
      else g.box(d - 0.002, yy, u, d + 0.002, yy + h, Math.min(end, u + len), o.faces ? { faces: o.faces } : undefined);
      u += len + R.f(0.01, 0.04);
    }
  }
}
// Tallies in groups of five (four up, one across), along u from u0, at height y.
// The middle's own cost, for the console: triangles it added to the court's scope (built meshes and batches not yet built), its
// lights and its build time. midLog(s, key) at the start returns done() for the end.
function scopeTris(s) { let n = 0; for (const m of s.meshes) { const ix = m.geometry && m.geometry.index; if (ix) n += ix.count / 3; } for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni / 3; return n; }
export function midLog(s, key, info) {
  const t0 = performance.now(), n0 = scopeTris(s), l0 = s.lights.length;
  return () => console.log('[middle] lovage ' + key + ' at ' + info.key + ' (' + (info.regionId || '') + '): ' + Math.round(scopeTris(s) - n0) + ' tris, ' + (s.lights.length - l0) + ' lights, ' + Math.round(performance.now() - t0) + ' ms');
}
export function tallies(g, axis, u0, y, d, count) {
  for (let i = 0; i < count; i++) {
    const grp = Math.floor(i / 5), k = i % 5, u = u0 + grp * 0.11 + k * 0.018;
    if (k < 4) { if (axis === 'x') g.box(u, y, d - 0.002, u + 0.005, y + 0.06, d + 0.002); else g.box(d - 0.002, y, u, d + 0.002, y + 0.06, u + 0.005); }
    else { const a = u0 + grp * 0.11 - 0.006, b = a + 0.075; if (axis === 'x') g.tube([[a, y + 0.01, d], [b, y + 0.05, d]], 0.003, { segs: 3 }); else g.tube([[d, y + 0.01, a], [d, y + 0.05, b]], 0.003, { segs: 3 }); }
  }
}

// ------------------------------------------------------------------------------------------------ props
// A string bag with three boules in it, the Dims' children's kit (section 2, Dress).
defineProp('lovage.mid-stringbag', (g, p) => {
  g.mat('cast', p.ball || '#9aa0a6', { rough: -0.3 });
  for (const b of [[-0.05, 0.045, 0], [0.05, 0.045, 0.01], [0, 0.12, 0.005]]) g.ball(b[0], b[1], b[2], 0.045, 0.045, 0.045, { segs: 10, rings: 7 });
  g.mat('weave', p.net || '#d9502e');
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.tube([[Math.cos(a) * 0.1, 0.02, Math.sin(a) * 0.06], [Math.cos(a) * 0.07, 0.15, Math.sin(a) * 0.05], [0, 0.24, 0]], 0.004, { segs: 3 }); }
  g.tube([[0, 0.24, 0], [0.04, 0.3, 0], [-0.04, 0.3, 0], [0, 0.24, 0]], 0.005, { segs: 3 });
  return { tier: 'd', cast: false };
});
// A chalk box and a rag on a ledge.
defineProp('lovage.mid-chalkbox', (g) => {
  g.mat('wood', '#8a6a44'); g.box(-0.08, 0, -0.04, 0.08, 0.05, 0.04, { bevel: 0.006 });
  g.mat('plain', LC.chalk); for (let i = 0; i < 3; i++) g.tube([[-0.05 + i * 0.03, 0.055, -0.02], [-0.05 + i * 0.03, 0.055, 0.03]], 0.006, { segs: 5 });
  g.mat('weave', '#c8c0b0'); g.box(0.1, 0, -0.04, 0.2, 0.025, 0.04);
  return { tier: 'd', cast: false };
});

// ------------------------------------------------------------------------------------------------ the lit tub
// A tree in a polished brass tub under a light-well: a sleeve hung from the ceiling, a brass ring and a diffuser disc
// 4.8 m across, a spot from it laying a disc of overcast light on the floor inside a brass ring inlaid in the floor.
// Lemon by default; olive in the Gilt, bay in the Rota, kumquat in some Middlings blocks. Lit 08:00 to 20:00.
function drawTree(s, g, R, x, z, y0, T, kind) {
  const bark = kind === 'olive' ? '#7a705a' : '#6a5a44';
  let cy, rx, ry, cards, size;
  g.mat('bark', '#ffffff');
  if (kind === 'bay') {
    // a clipped bay: a straight stem and a ball, the way the Rota likes its rules
    g.tube([[x, y0, z], [x + 0.02, y0 + 1.5, z]], [0.06, 0.045], { segs: 8 });
    cy = y0 + 2.15; rx = 0.85; ry = 0.8; cards = 170; size = [0.3, 0.45];
  } else if (kind === 'olive') {
    // an old olive: a leaning, twisting trunk that splits in three
    const a = R.f(0, 6.28), lx = Math.cos(a) * 0.25, lz = Math.sin(a) * 0.25;
    g.tube([[x, y0, z], [x + lx * 0.5, y0 + 0.6, z + lz * 0.3], [x + lx, y0 + 1.15, z + lz]], [0.16, 0.12, 0.1], { segs: 9 });
    for (let k = 0; k < 3; k++) { const b = a + k * 2.1 + R.f(-0.3, 0.3); g.tube([[x + lx, y0 + 1.1, z + lz], [x + lx + Math.cos(b) * 0.5, y0 + 1.7, z + lz + Math.sin(b) * 0.5], [x + lx + Math.cos(b) * 0.85, y0 + 2.2, z + lz + Math.sin(b) * 0.85]], [0.08, 0.05, 0.025], { segs: 6 }); }
    cy = y0 + 2.3; rx = 1.45; ry = 0.75; cards = 150; size = [0.5, 0.8];
  } else {
    // lemon or kumquat: a short trunk and four limbs to a round head
    g.tube([[x, y0, z], [x + 0.03, y0 + 0.9, z - 0.02]], [0.09, 0.07], { segs: 8 });
    for (let k = 0; k < 4; k++) { const b = k * 1.57 + R.f(-0.3, 0.3); g.tube([[x, y0 + 0.85, z], [x + Math.cos(b) * 0.45, y0 + 1.5, z + Math.sin(b) * 0.45], [x + Math.cos(b) * 0.7, y0 + 2.0, z + Math.sin(b) * 0.7]], [0.05, 0.032, 0.018], { segs: 6 }); }
    cy = y0 + 2.0; rx = kind === 'kumquat' ? 1.0 : 1.15; ry = 0.85; cards = 150; size = [0.4, 0.62];
  }
  void bark;
  s.flush({ tier: 's', cast: true });
  // the head: leaf cards in an ellipsoid shell
  for (let i = 0; i < cards; i++) {
    let u, v, w; do { u = R.f(-1, 1); v = R.f(-1, 1); w = R.f(-1, 1); } while (u * u + v * v + w * w > 1);
    const m = Math.sqrt(u * u + v * v + w * w) || 1, k = Math.pow(m, 0.3) / m, sz = R.f(size[0], size[1]);
    g.mat(T.leaf, mixHex('#ffffff', T.tint, R.f(0.3, 1)), { sway: 0.18 });
    g.card(x + u * k * rx, cy + v * k * ry - sz * 0.45, z + w * k * rx, sz, sz, R.f(0, 6.28), { tilt: R.f(-0.5, 0.5) });
    if (i % 50 === 49) s.flush({ tier: 's', cast: true });
  }
  s.flush({ tier: 's', cast: true });
  // the fruit, on the shell and a little inside it
  for (let i = 0; i < T.n; i++) {
    const a = R.f(0, 6.28), e = R.f(-0.75, 0.55), k = R.f(0.82, 1.04), cx = Math.cos(e);
    g.mat('glaze', R.chance(0.75) ? T.col : T.col2, { rough: -0.1 });
    g.ball(x + Math.cos(a) * cx * rx * k, cy + Math.sin(e) * ry * k, z + Math.sin(a) * cx * rx * k, T.fr[0], T.fr[1], T.fr[0], { segs: 7, rings: 5 });
  }
  s.flush({ tier: 'd', cast: false });
  return cy + ry;
}

registerMiddle('tubtree', async (s, c) => {
  const done = midLog(s, 'tubtree', c.info);
  const { g, info, tick, CX, CZ, TOP, D, CLIP, say } = c;
  const reg = regionOf(info), seed = info.seed >>> 0, R = new Rng(seed ^ 0x1e40a7);
  const kind = reg === 'gilt' ? 'olive' : reg === 'rota' ? 'bay' : (reg === 'middling' && (seed >>> 9) % 5 < 2) ? 'kumquat' : 'lemon';
  const T = TREES[kind], gilt = reg === 'gilt', dims = reg === 'dims';
  const brass = dims ? '#a8894c' : gilt ? '#e2bc58' : LC.brass, LVt = Math.max(0, D - 1), RD = 2.4;
  // ---- the floor: a brass ring inlaid round the disc (two in the Gilt), and a pale round of stone inside it
  courtRound(s, CX, CZ, gilt ? LC.ink : dims ? LC.umber : reg === 'rota' ? '#7a8a74' : LC.green, gilt ? '#efe8d6' : dims ? '#d8ccb4' : '#e6dfcf', brass);
  g.mat('cast', brass, { rough: -0.3 }); ring(g, CX, CZ, RD + 0.05, 0.12, 0.016); if (gilt) ring(g, CX, CZ, RD + 0.22, 0.03, 0.016);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.cyl(CX + Math.sin(a) * (RD + 0.04), 0.014, CZ + Math.cos(a) * (RD + 0.04), 0.07, 0.008, { segs: 10 }); }
  s.flush({ tier: 's' });
  // ---- the plinth and the tub: polished brass with a rolled rim (old and dulled in the Dims, gilt-banded in the Gilt)
  g.mat(dims ? 'tile' : 'stone', gilt ? LC.ink : dims ? '#8a7a62' : '#d6cdb8'); g.lathe(CX, CZ, [[1.05, 0], [1.05, 0.2], [0.98, 0.24], [0, 0.24]], { segs: 32 });
  g.mat('cast', brass, { rough: dims ? 0.1 : -0.35 }); g.lathe(CX, CZ, [[0.58, 0.24], [0.62, 0.3], [0.74, 0.86], [0.8, 0.9], [0.8, 0.96], [0.72, 0.97], [0.7, 0.9]], { segs: 32 });
  if (gilt) { g.mat('cast', LC.gilt, { rough: -0.4 }); g.lathe(CX, CZ, [[0.665, 0.56], [0.68, 0.6], [0.69, 0.64], [0.675, 0.68]], { segs: 32 }); }
  else { g.mat('cast', shadeHex(brass, 0.7)); g.lathe(CX, CZ, [[0.645, 0.46], [0.66, 0.5], [0.655, 0.52]], { segs: 32 }); }
  g.mat('soil', '#ffffff'); g.lathe(CX, CZ, [[0.71, 0.9], [0, 0.9]], { segs: 24 });
  s.flush({ tier: 's', cast: true });
  s.post(CX, CZ, 1.05, 0, 0.97);
  await tick();
  const crown = drawTree(s, g, R, CX, CZ, 0.9, T, kind);
  await tick();
  // ---- the light-well: a sleeve down from the ceiling, brass rings, spokes, and the diffuser disc (lit eight to eight)
  const Yc = TOP - 0.1, Yb = Math.max(crown + 1.4, TOP - 2.6), Yd = Yb + 0.16;
  g.mat('paint', gilt ? LC.ink : dims ? LC.umber : LC.green); g.lathe(CX, CZ, [[RD + 0.14, Yb + 0.1], [RD + 0.14, Yc]], { segs: 48, capTop: false, capBottom: false });
  g.mat('paint', LC.lamp, { emissive: 1.6, lamp: true }); g.lathe(CX, CZ, [[RD, Yc], [RD, Yd]], { segs: 48, capTop: false, capBottom: false });
  g.mat('cast', brass, { rough: -0.3 });
  g.lathe(CX, CZ, [[RD - 0.04, Yb], [RD + 0.22, Yb], [RD + 0.22, Yb + 0.18], [RD + 0.14, Yb + 0.2]], { segs: 48, capTop: false, capBottom: false });
  for (const yb of [Yb + 0.9, Yc - 0.5]) g.lathe(CX, CZ, [[RD + 0.18, yb], [RD + 0.18, yb + 0.12]], { segs: 48, capTop: false, capBottom: false });
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4, sx = Math.sin(a) * RD, sz = Math.cos(a) * RD; g.tube([[CX - sx, Yd - 0.035, CZ - sz], [CX + sx, Yd - 0.035, CZ + sz]], 0.028, { segs: 5 }); }
  ring(g, CX, CZ, RD * 0.5, 0.06, Yd - 0.012);
  s.flush({ tier: 's', level: LVt });
  const discOn = piece(s, CX, Yd, CZ, (G) => { G.mat('diffuser', LC.lamp, { emissive: 9, lamp: true }); G.lathe(0, 0, [[0, 0], [RD, 0]], { segs: 48 }); }, { radius: RD + 0.5, level: LVt });
  const discOff = piece(s, CX, Yd, CZ, (G) => { G.mat('diffuser', '#d8d2c2'); G.lathe(0, 0, [[0, 0], [RD, 0]], { segs: 48 }); }, { radius: RD + 0.5, level: LVt, hidden: true });
  const h = Yb, deg = (v) => v * 180 / Math.PI;
  const spot = s.light({ at: [CX, Yb - 0.05, CZ], type: 'spot', dir: [0, -1, 0], cone: [deg(Math.atan((RD + 0.35) / h)), deg(Math.atan((RD - 0.5) / h))], color: LC.lamp, power: Math.min(2400, 5 * h * h + 60), range: h * 2, shadow: false, radius: 0.8, clip: CLIP, lamp: true });
  let wasLit = null;
  s.every((dt, gm) => {
    const hr = hourOf(gm), lit = hr >= 8 && hr < 20;
    if (lit === wasLit) return; wasLit = lit;
    spot.scale = lit ? 1 : 0; if (discOn) discOn.hide(!lit); if (discOff) discOff.hide(lit);
  });
  await tick();
  // ---- seats round it: benches facing the tree; in the Dims, chairs brought from home, none of them alike
  if (dims) {
    const woods = ['#6E5034', '#8a6a44', '#4a3a2a', '#a07850', '#5a4632', '#7a5a3a', '#3f4f3a'];
    const n = 6 + (seed >>> 3) % 3;
    for (let k = 0; k < n; k++) {
      const a = (k + 0.5) / n * Math.PI * 2 + 0.35 + R.f(-0.12, 0.12), rr = R.f(3.0, 3.7), x = CX + Math.sin(a) * rr, z = CZ + Math.cos(a) * rr, yaw = a + Math.PI + R.f(-0.4, 0.4);
      if (Math.abs(Math.sin(a)) < 0.3 && Math.cos(a) > 0) continue;            // keep the slate's side open
      prop(s, 'chair', x, 0, z, yaw, { wood: woods[k % woods.length], back: k % 2 ? 'hoop' : 'slat' }, { noSpots: true });
      s.spot('sit', x, 0.45, z, yaw, { tags: ['court', 'tree', 'dim'] });
      if (k % 3 === 0) s.interact({ x, y: 0.7, z, radius: 1.0, prompt: 'Sit in somebody’s chair', onUse: (gm) => { if (gm.player && gm.player.sit) gm.player.sit({ x, y: 0, z, yaw: Math.PI - yaw }); } });
    }
  } else {
    const wood = gilt ? '#d8c8a8' : reg === 'rota' ? '#9a8a6a' : '#a8794f', metal = gilt ? LC.ink : reg === 'rota' ? '#5a6a58' : LC.green;
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; bench(s, CX + Math.sin(a) * 3.35, CZ + Math.cos(a) * 3.35, a + Math.PI, { tags: ['court', 'tree'], w: 1.9, wood, metal, prompt: 'Sit under the ' + T.name }); }
  }
  if (c.festive) { g.mat('stripe', LC.vermilion); g.lathe(CX, CZ, [[0.705, 0.68], [0.72, 0.74], [0.73, 0.8]], { segs: 32 }); s.flush({ tier: 'd' }); }
  await tick();
  // ---- the slate of the draw on an easel facing +z, and the plate on a brass lectern facing -z
  const names = []; while (names.length < 4) { const nm = R.pick(GIVEN); if (names.indexOf(nm) < 0) names.push(nm); }
  const week = names[0], wdeck = R.i(info.d0, info.d1), fruit = T.fruit;
  const sz = CZ + 2.0, sy0 = 0.78, sy1 = 1.92, top = 'This week’s ' + fruit;
  g.mat('wood', gilt ? '#5a4632' : '#7a5a3a');
  g.box(CX - 0.52, sy0 - 0.06, sz - 0.02, CX + 0.52, sy1 + 0.06, sz + 0.03, { bevel: 0.01 });
  for (const sx of [-0.4, 0.4]) g.tube([[CX + sx * 1.1, 0, sz + 0.28], [CX + sx, sy1, sz + 0.02]], 0.022, { segs: 6 });
  g.tube([[CX, 0, sz - 0.42], [CX, sy1 - 0.1, sz - 0.02]], 0.02, { segs: 6 });
  g.box(CX - 0.5, sy0 - 0.08, sz + 0.03, CX + 0.5, sy0 - 0.05, sz + 0.11);
  if (gilt) { g.mat('cast', LC.gilt, { rough: -0.4 }); g.box(CX - 0.54, sy1 + 0.06, sz - 0.02, CX + 0.54, sy1 + 0.1, sz + 0.04); }
  s.flush({ tier: 'd', cast: true });
  s.post(CX, sz + 0.1, 0.4, 0, sy1);
  sign(s, { kind: 'chalk', title: top, lines: [week + ', deck ' + wdeck, 'Next: ' + names[1] + ', ' + names[2] + ',', names[3], pickOf(SLATE_FOOT, seed, 5)] }, CX, (sy0 + sy1) / 2, sz + 0.034, { face: 'Z', w: 0.96, h: 1.08 });
  prop(s, 'lovage.mid-chalkbox', CX - 0.28, sy0 - 0.05, sz + 0.07, 0, {}, { noCollide: true });
  const tag = piece(s, CX + 0.5, sy1 - 0.1, sz + 0.06, (G) => {
    G.mat('weave', '#d8cdb8'); G.tube([[0, 0.1, 0], [0.03, 0, 0.01], [0.04, -0.08, 0.012]], 0.003, { segs: 3 });
    G.mat('paper', '#f4ecd4'); G.box(0.0, -0.22, 0.004, 0.09, -0.08, 0.012);
    G.mat('plain', '#2a3438'); G.box(0.015, -0.12, 0.013, 0.075, -0.11, 0.014); G.box(0.015, -0.15, 0.013, 0.06, -0.14, 0.014);
  }, { radius: 0.4, hidden: !flag(c.game, 'lovage-draw:' + info.key) });
  const pz = CZ - 1.55;
  g.mat('cast', brass, { rough: -0.3 }); g.cyl(CX, 0, pz, 0.16, 0.04, { segs: 16 }); g.tube([[CX, 0.04, pz], [CX, 0.92, pz]], 0.03, { segs: 8 });
  g.box(CX - 0.26, 0.9, pz - 0.12, CX + 0.26, 0.94, pz + 0.04, { bevel: 0.008 });
  s.flush({ tier: 'd', cast: true });
  sign(s, { kind: 'plate', text: 'LIT BY THE POOL', lines: ['8.7 kWh a day · this week’s ' + fruit + ' by draw'] }, CX, 0.98, pz - 0.125, { face: 'z', w: 0.5, h: 0.17 });
  s.post(CX, pz, 0.18, 0, 0.95);
  await tick();
  // ---- use: the slate (the lemon draw), the tag, the plate, the light
  const households = 280 + (seed >>> 4) % 520;
  s.interact({ x: CX, y: 1.3, z: sz + 0.75, radius: 1.3, prompt: 'Read the draw slate', onUse: (gm) => { custom(gm, 'The lemon draw'); return say('The draw', [top + ': ' + week + ', deck ' + wdeck + '. Next: ' + names[1] + ', ' + names[2] + ', ' + names[3] + '.', pickOf(SLATE_MORE[reg] || SLATE_MORE.middling, seed, 7)])(gm); } });
  s.interact({ x: CX + 0.75, y: 1.1, z: sz + 0.55, radius: 0.9, prompt: 'Put your name in the draw', onUse: (gm) => {
    const k = 'lovage-draw:' + info.key; custom(gm, 'The lemon draw');
    if (flag(gm, k)) return toast(gm, pickOf(DRAW_AGAIN, seed, 2));
    setFlag(gm, k); if (tag) tag.hide(false); sfx(gm, 'chalk', s.frame, CX + 0.5, 1.6, sz);
    toast(gm, pickOf(DRAW_PUT, seed, 3));
  } });
  s.interact({ x: CX, y: 1.0, z: pz - 0.6, radius: 1.1, prompt: 'Read the plate', onUse: say('The plate', PLATE_LINES.map((t) => t.replace('{fruit}', fruit)).concat([pickOf(PLATE_MORE, seed, 6).replace('{n}', n0(households))])) });
  s.interact({ x: CX + 1.35, y: 1.4, z: CZ - 0.4, radius: 1.0, prompt: 'Look up into the light-well', onUse: (gm) => {
    const hr = hourOf(gm);
    toast(gm, hr >= 8 && hr < 20 ? 'Overcast light, 10,000 lux on a disc 4.8 m across, eight to eight. It is the brightest thing in the court and it is a ' + T.name + '.' : 'The well is dark. It lights at eight, with the noon, and goes out at eight. The ' + T.name + ' is asleep, they say.');
  } });
  // ---- people: readers at the slate, a group talking under the edge of the light, children round the tub
  s.spot('stand', CX - 0.5, 0, sz + 0.9, Math.PI, { tags: ['read', 'board', 'court'] });
  s.spot('stand', CX + 0.55, 0, sz + 1.0, Math.PI + 0.3, { tags: ['read', 'board', 'court'] });
  for (let k = 0; k < 3; k++) { const t = k / 3 * Math.PI * 2, px = CX + 4.35 + Math.cos(t) * 0.55, pz2 = CZ + 0.2 + Math.sin(t) * 0.55; s.spot('chat', px, 0, pz2, Math.atan2(CX + 4.35 - px, CZ + 0.2 - pz2), { tags: ['court', 'tree'] }); }
  for (let k = 0; k < 3; k++) { const t = k / 3 * Math.PI * 2 + 0.4, px = CX - 4.3 + Math.cos(t) * 0.6, pz2 = CZ - 0.3 + Math.sin(t) * 0.6; s.spot('play', px, 0, pz2, Math.atan2(CX - 4.3 - px, CZ - 0.3 - pz2), { tags: ['kids', 'court'] }); }
  done();
  await tick();
});

// ------------------------------------------------------------------------------------------------ the boules lane
// A raked gravel lane along the axis (z), in low timber kerbs, with a string line down its middle, a jack, the boules of
// the last end, a slate of "Ends lost to" (spin crossed out, the floor beside it), watchers' seats and two lamps.
// The design asks for 15 m; between the walkways of the inner ring there is about 10.5 m along the axis, so the lane
// is 9.9 m and the lob from its circle 9 m. A lobbed boule drifts spinward by (4/3) x 0.0572 x v_up^3 / g^2.
registerMiddle('boules', async (s, c) => {
  const done = midLog(s, 'boules', c.info);
  const { g, info, tick, CX, CZ, CLIP, R2, say, plan } = c;
  const reg = regionOf(info), seed = info.seed >>> 0, R = new Rng(seed ^ 0x2b0c1e5), dims = reg !== 'middling';
  const ZA = R2[1] + 0.95, ZB = R2[3] - 0.95, LW = 1.25, X0 = CX - LW, X1 = CX + LW;
  const zS = ZA + 0.32, Lt = Math.min(9, ZB - 0.3 - zS), zJ = zS + Lt;
  // the sum, for this deck
  const gm = 9.81 * info.g, v0 = Math.sqrt(Lt * gm), vup = v0 / Math.SQRT2, TF = 2 * vup / gm, drift = (4 / 3) * 0.0572 * vup * vup * vup / (gm * gm), cm = Math.round(drift * 100), deck = info.d0;
  courtRound(s, CX, CZ, dims ? LC.umber : LC.celadon, dims ? '#d8ccb4' : '#e6dfcf', dims ? '#a8894c' : LC.brass);
  // ---- the lane: gravel, rake lines, kerbs, the string line, the circle
  g.mat('gravel', dims ? '#d8cbb0' : '#e6dcc4'); g.box(X0, 0, ZA, X1, 0.045, ZB, { faces: 'Y' }); s.flush({ tier: 's' });
  g.mat('gravel', dims ? '#b8a888' : '#c8bca0');
  for (let x = X0 + 0.14; x < X1 - 0.1; x += 0.15) g.box(x - 0.015, 0.045, ZA + 0.15, x + 0.015, 0.047, ZB - 0.15, { faces: 'Y' });
  s.flush({ tier: 's' });
  const kerb = dims ? '#6E5034' : LC.green;
  g.mat(dims ? 'planks' : 'paint', kerb);
  g.box(X0 - 0.1, 0, ZA - 0.1, X0, 0.16, ZB + 0.1, { bevel: 0.01 }); g.box(X1, 0, ZA - 0.1, X1 + 0.1, 0.16, ZB + 0.1, { bevel: 0.01 });
  g.box(X0, 0, ZB, X1, 0.16, ZB + 0.1, { bevel: 0.01 }); g.box(X0, 0, ZA - 0.1, X1, 0.1, ZA, { bevel: 0.01 });
  g.mat('cast', LC.brass); for (const x of [X0 - 0.05, X1 + 0.05]) for (let z = ZA + 1; z < ZB; z += 2) g.cyl(x, 0.16, z, 0.018, 0.006, { segs: 8 });
  s.flush({ tier: 's', cast: true });
  g.mat('weave', '#f0ece0'); g.tube([[CX, 0.06, ZA + 0.05], [CX, 0.055, ZB - 0.05]], 0.004, { segs: 3 });
  g.mat('wood', '#8a6a44'); for (const z of [ZA + 0.05, ZB - 0.05]) g.box(CX - 0.015, 0, z - 0.015, CX + 0.015, 0.1, z + 0.015);
  g.mat('paint', LC.vermilion); g.lathe(CX, zS, [[0.27, 0.05], [0.27, 0.07], [0.24, 0.07], [0.24, 0.05]], { segs: 24 });
  s.flush({ tier: 'd' });
  // the jack on the line, and the last end's boules, most of them spinward of it
  g.mat('paint', LC.vermilion); g.ball(CX, 0.07, zJ, 0.022, 0.022, 0.022, { segs: 10, rings: 7 });
  for (let k = 0; k < 6; k++) { g.mat('cast', k % 2 ? '#9aa0a6' : '#b08a45', { rough: -0.35 }); g.ball(CX + R.f(-0.08, 0.5), 0.085, zJ + R.f(-0.7, 0.25), 0.038, 0.038, 0.038, { segs: 10, rings: 7 }); }
  s.flush({ tier: 'd', cast: true });
  await tick();
  // ---- two lamps over the lane on swan-necks from the anti side, bunting between them
  const lampK = dims ? '#ffd6a0' : '#fff0d8', lz = [ZA + 2.3, ZB - 2.3], lx = X0 - 0.45;
  for (const z of lz) {
    g.mat('cast', LC.ink); g.cyl(lx, 0, z, 0.1, 0.12, { segs: 10 }); g.tube([[lx, 0, z], [lx, 3.3, z], [lx + 0.4, 3.55, z], [CX - 0.3, 3.4, z]], 0.04, { segs: 8 });
    g.mat('glaze', LC.enamel); g.lathe(CX - 0.3, z, [[0.24, 3.0], [0.2, 3.08], [0.08, 3.3], [0.02, 3.36]], { segs: 16 });
    g.mat('glaze', LC.ivory); g.lathe(CX - 0.3, z, [[0.02, 3.34], [0.08, 3.28], [0.2, 3.06], [0.235, 2.995]], { segs: 16 });
    g.mat('diffuser', lampK, { emissive: 6, lamp: true }); g.ball(CX - 0.3, 3.08, z, 0.07, 0.07, 0.07, { segs: 10, rings: 6 });
    s.flush({ tier: 's', cast: true }); s.post(lx, z, 0.1, 0, 3.3);
    s.light({ at: [CX - 0.3, 2.95, z], color: lampK, power: dims ? 5 : 7, range: 8, clip: CLIP, lamp: true, radius: 0.15 });
  }
  bunting(s, [lx + 0.15, 3.35, lz[0]], [lx + 0.15, 3.35, lz[1]], { colors: [LC.celadon, LC.ivory, LC.vermilion, LC.gilt], sag: 0.35 });
  await tick();
  // ---- the slate on two posts under a small roof, facing the lane from the anti side
  const sx = X0 - 1.3, zSl = (ZA + ZB) / 2 + 0.4, sw = 0.7;
  const nb = (k) => (plan && plan.exits && plan.exits[k] && plan.exits[k].name) || null;
  const teamA = dims ? (info.street || info.name) : info.name, teamB = nb('spin') || nb('anti') || (R.pick(FAMILY) + '’s lot');
  const ta = 3 + (seed >>> 3) % 9, tb = 3 + (seed >>> 7) % 9, la = 1 + (seed >>> 11) % 6, lb = 1 + (seed >>> 13) % 6;
  const short = (t) => (t.length > 14 ? t.split(' ').sort((x, y) => y.length - x.length)[0].slice(0, 14) : t);
  g.mat('wood', dims ? '#5a4632' : '#3a4a3a');
  for (const dz of [-sw - 0.05, sw + 0.05]) g.box(sx - 0.05, 0, zSl + dz - 0.05, sx + 0.05, 2.45, zSl + dz + 0.05, { bevel: 0.01 });
  g.box(sx - 0.03, 1.0, zSl - sw - 0.02, sx + 0.02, 2.32, zSl + sw + 0.02);
  g.mat('slate', LC.slate); g.box(sx + 0.02, 1.05, zSl - sw, sx + 0.035, 2.27, zSl + sw);
  g.mat(dims ? 'planks' : 'paint', dims ? '#6E5034' : LC.green); g.box(sx - 0.25, 2.45, zSl - sw - 0.2, sx + 0.35, 2.5, zSl + sw + 0.2, { bevel: 0.01 });
  g.box(sx + 0.035, 1.02, zSl - sw, sx + 0.12, 1.05, zSl + sw);
  s.flush({ tier: 's', cast: true });
  s.solid(sx - 0.06, 0, zSl - sw - 0.1, sx + 0.06, 2.4, zSl + sw + 0.1);
  sign(s, { kind: 'chalk', title: 'This week', lines: [short(teamA) + ' ' + ta, short(teamB) + ' ' + tb, 'Last week ' + la + ' · ' + lb, 'Deck ' + deck + ': ' + cm + ' cm'] }, sx + 0.04, 1.5, zSl, { face: 'X', w: sw * 2 - 0.1, h: 0.85 });
  // a sign facing +x reads from +z to -z: "SPIN" is the -z end of the label, struck through, "THE FLOOR" beside it
  sign(s, { kind: 'label', text: 'ENDS LOST TO  SPIN', ink: LC.chalk }, sx + 0.04, 2.13, zSl + 0.18, { face: 'X', w: 0.95, h: 0.13 });
  sign(s, { kind: 'label', text: 'THE FLOOR', ink: '#f2d23c' }, sx + 0.04, 1.99, zSl - 0.4, { face: 'X', w: 0.48, h: 0.12 });
  g.mat('plain', LC.chalk); g.tube([[sx + 0.05, 2.1, zSl - 0.02], [sx + 0.05, 2.17, zSl - 0.29]], 0.008, { segs: 3 }); g.tube([[sx + 0.05, 2.17, zSl - 0.03], [sx + 0.05, 2.1, zSl - 0.28]], 0.006, { segs: 3 });
  tallies(g, 'z', zSl - sw + 0.08, 1.12, sx + 0.04, ta + tb);
  s.flush({ tier: 'd' });
  prop(s, 'lovage.mid-chalkbox', sx + 0.08, 1.05, zSl + 0.4, Math.PI / 2, {}, { noCollide: true });
  await tick();
  // ---- watchers: two benches on the spinward side; in the Dims chairs from home as well, and the children's string bags
  const bw = dims ? '#7a5a3a' : '#a8794f';
  for (const z of [ZA + 2.6, ZB - 2.9]) bench(s, X1 + 1.35, z, -Math.PI / 2, { tags: ['court', 'watch', 'boules'], w: 1.8, wood: bw, metal: dims ? '#3a3026' : LC.green, prompt: 'Sit and watch the boules' });
  if (dims) {
    const woods = ['#6E5034', '#8a6a44', '#4a3a2a', '#a07850'];
    for (let k = 0; k < 3; k++) { const z = zSl - 2.4 - k * 0.75, x = sx + 0.55 + R.f(-0.1, 0.15), yaw = Math.PI / 2 + R.f(-0.3, 0.3); prop(s, 'chair', x, 0, z, yaw, { wood: woods[k], back: k % 2 ? 'hoop' : 'slat' }, { noSpots: true }); s.spot('sit', x, 0.45, z, yaw, { tags: ['court', 'watch', 'boules', 'dim'] }); }
  }
  for (let k = 0; k < (dims ? 3 : 1); k++) prop(s, 'lovage.mid-stringbag', sx + 0.4 + k * 0.25, 0, zSl + 1.3 + k * 0.3, R.f(0, 6), { net: [LC.vermilion, '#3c8fd6', LC.green][k], ball: k % 2 ? '#b08a45' : '#9aa0a6' }, { noCollide: true });
  // players at the circle, a watcher at the jack, children with a ball by the slate
  s.spot('stand', CX - 0.55, 0.045, zS - 0.05, 0, { tags: ['court', 'game', 'boules'] });
  s.spot('stand', CX + 0.75, 0.045, zS + 0.35, -0.3, { tags: ['court', 'game', 'boules'] });
  s.spot('stand', X1 + 0.5, 0, zJ - 0.3, -Math.PI / 2, { tags: ['court', 'watch', 'boules'] });
  for (let k = 0; k < 3; k++) { const t = k / 3 * Math.PI * 2, px = sx + 0.9 + Math.cos(t) * 0.55, pz2 = zSl + 1.9 + Math.sin(t) * 0.55; s.spot('play', px, 0, pz2, Math.atan2(sx + 0.9 - px, zSl + 1.9 - pz2), { tags: ['kids', 'court'] }); }
  s.spot('stand', sx + 0.85, 0, zSl - 0.2, -Math.PI / 2, { tags: ['read', 'board', 'court'] });
  // ---- use: the slate (the floor takes more), lob a boule, look along the string
  const tally = short(teamA) + ' ' + ta + ', ' + short(teamB) + ' ' + tb + ' this week; ' + la + ' and ' + lb + ' the week before.';
  s.interact({ x: sx + 0.8, y: 1.5, z: zSl, radius: 1.3, prompt: 'Read the boules slate', onUse: (gm) => {
    find(gm, 'floor-takes-more'); custom(gm, 'Lost to the floor');
    return say('The boules slate', ['"Ends lost to": "spin" is crossed out, and "the floor" written beside it in yellow chalk. ' + tally, LOB_SLATE + ' On deck ' + deck + ' a nine metre lob along the axis lands ' + cm + ' cm spinward of its line.', pickOf(BOULES_MORE[dims ? 'dims' : 'middling'], seed, 4)])(gm);
  } });
  const ball = piece(s, CX, 1.0, zS, (G) => { G.mat('cast', '#b8bec4', { rough: -0.4 }); G.ball(0, 0, 0, 0.04, 0.04, 0.04, { segs: 12, rings: 8 }); G.mat('plain', '#5a6066'); G.lathe(0, 0, [[0.0405, -0.004], [0.0405, 0.004]], { segs: 12 }); }, { radius: 0.3, hidden: true });
  let fly = null, nThrow = (seed >>> 2) % 4;
  s.interact({ x: CX, y: 1.0, z: zS - 0.15, radius: 1.2, prompt: 'Lob a boule', onUse: (gm) => {
    if (!ball || fly) return;
    fly = { t: 0, land: false, rolled: false }; ball.hide(false); ball.to(CX, 1.0, zS);
    sfx(gm, 'clunk', s.frame, CX, 1.0, zS);
  } });
  s.every((dt, gm) => {
    if (!fly || !ball) return;
    fly.t += Math.min(dt, 0.05);
    const u = Math.min(1, fly.t / TF);
    if (!fly.land) {
      ball.to(CX + drift * u * u, 1.0 + (0.085 - 1.0) * u + Lt * u * (1 - u), zS + Lt * u);
      if (u >= 1) { fly.land = true; fly.t2 = 0; sfx(gm, 'ball-bounce', s.frame, CX + drift, 0.1, zJ); }
    } else {
      fly.t2 += Math.min(dt, 0.05); const w = Math.min(1, fly.t2 / 0.6), roll = 0.22 * (1 - (1 - w) * (1 - w));
      ball.to(CX + drift * (1 + roll * 0.3), 0.085, zJ + roll);
      if (w >= 1) {
        find(gm, 'floor-takes-more'); custom(gm, 'Lost to the floor');
        toast(gm, LOB[nThrow++ % LOB.length].replace('{cm}', cm).replace('{deck}', deck));
        fly = null;
      }
    }
  });
  s.interact({ x: X1 + 0.45, y: 0.8, z: zJ, radius: 1.1, prompt: 'Look along the string', onUse: (gm) => toast(gm, 'The string runs true from the circle to the jack. The boules lie spinward of it, all but one, about a hand’s width. On deck ' + deck + ' the floor takes ' + cm + ' cm of every end.') });
  done();
  await tick();
});
export const place = { id: 'lovage-middles', name: 'Lovage: court middles', order: 3, always: true, build() {} };
