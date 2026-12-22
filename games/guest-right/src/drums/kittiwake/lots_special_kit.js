// Kittiwake's special lots: a small kit shared by the cord hall, the spinball hall, the net loft, the pattern room
// and the Floor Room. Everything is drawn in the lot's own (p, q) through the market kit's `local` (p along the front,
// q inward). A special lot's front is always on the avenue, so q runs along the drum's axis and p round it; the kit
// still asks which way is spinward, so nothing depends on that.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { frontSide, PALETTES } from '../../city/lots.js';
import { LOT_H } from '../../city/plan.js';
import { frontWall, FIN, CLOTH, FELT } from '../../places/street_parts.js';
import { deckRadius, DRUM } from '../../core/drum.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';

// Kittiwake's own colours (content/drums/kittiwake.md, section 2), for things the design fixes whatever the region.
export const KW = {
  wingtip: '#1e2328', slate: '#5e6b78', pale: '#d6dde6', under: '#fbfdff', mist: '#b9c2cc', kingfisher: '#1d6fa5',
  goldfinch: '#e3b52e', robin: '#c65a32', fawn: '#b49283', jay: '#3f6fc0', greenfinch: '#6f8f3a', rose: '#c47a8a',
  cord: '#e8e2d0', red: '#e8563a', ash: '#c9b896', charcoal: '#2b3138', chalk: '#eef0ee',
};
export const LININGS = [KW.kingfisher, KW.goldfinch, KW.robin, KW.jay, KW.greenfinch, KW.rose, KW.fawn, KW.red];

// One of a list by seed and salt, so two lines in one block do not move together.
export function pick(seed, salt, list) { const r = new Rng(((seed >>> 0) ^ Math.imul(salt + 7, 0x9e3779b1)) >>> 0); r.next(); return list[Math.floor(r.next() * list.length) % list.length]; }
export function someone(r) { return r.pick(GIVEN) + ' ' + r.pick(FAMILY); }
export function firstOf(name) { return name.split(' ')[0]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }

// Where the lot stands: the region's id (one of common, shed, league, loft, night, terrace).
export function regionOf(info) { const id = info.regionId || (info.region && info.region.id) || 'common'; return ['common', 'shed', 'league', 'loft', 'night', 'terrace'].indexOf(id) >= 0 ? id : 'common'; }
// The deck's numbers: radius, weight in m/s2, the floor's speed round the drum.
export function deckOf(info) { const r = deckRadius(info.d0), g = info.g * DRUM.G0; return { r, g, V: DRUM.OMEGA * r, deck: info.d0 }; }
// The look of the block being built, copied now (the tables change under us between slices).
export function lookNow(seed) {
  const pal = Object.assign({}, PALETTES[seed % PALETTES.length]);
  return { pal, fin: Object.assign({}, FIN[seed % FIN.length]), cloth: CLOTH.slice(0, 6), felt: FELT.slice(0, 4) };
}
// The hour, and whether it falls in [a, b) (b may pass midnight).
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function hourOf(game) { return game && game.clock ? game.clock.hours : 13; }

// The journal, safely.
export function found(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
// A count kept in the save for the visit (game.flags is saved with the drum).
export function tally(game, key) { return (game.flags && game.flags[key]) || 0; }
export function bump(game, key, by) { if (!game.flags) return 0; game.flags[key] = (game.flags[key] || 0) + (by || 1); if (game.story && game.story.persist) game.story.persist(); return game.flags[key]; }
export function sfx(L, game, name, p, y, q, o) { if (game && game.sfxAt) { const c = L.P(p, q); game.sfxAt(name, L.s.frame, c[0], y, c[1], o); } }

// Which way is spinward in the lot: +1 if +p runs spinward (+x), else -1. (q runs along the axis.)
export function spinSign(L) { const d = L.dirOf(1, 0); return Math.abs(d[0]) >= Math.abs(d[1]) ? (d[0] > 0 ? 1 : -1) : 1; }

// ---------------------------------------------------------------------------------------------------------------
// Things that move: a mesh of its own about a pivot, turned about a level axis (a swing) or about y, slid by its
// origin. draw(G, at) draws with G (a Geo in pivot-relative frame metres); at(p, y, q) maps a lot point to it, and the
// helpers box / tube / ball / cyl take lot points directly.
// ---------------------------------------------------------------------------------------------------------------
export function mover(L, pivot, draw, o = {}) {
  const s = L.s, W = s.world, c = L.pt(pivot[0], pivot[1], pivot[2]);
  const G = new Geo(new MeshBuf(512, 1024));
  const at = (p, y, q) => { const v = L.pt(p, y, q); return [v[0] - c[0], v[1] - c[1], v[2] - c[2]]; };
  const H = {
    G, at,
    box(p0, y0, q0, p1, y1, q1, opt) { const a = at(p0, y0, q0), b = at(p1, y1, q1); G.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), opt); },
    tube(pts, r, opt) { G.tube(pts.map((v) => at(v[0], v[1], v[2])), r, opt); },
    ball(p, y, q, rp, ry, rq, opt) { const a = at(p, y, q), d = L.dirOf(1, 0), sw = Math.abs(d[0]) < 0.5; G.ball(a[0], a[1], a[2], sw ? rq : rp, ry, sw ? rp : rq, opt); },
    cyl(p, y, q, r, h, opt) { const a = at(p, y, q); G.cyl(a[0], a[1], a[2], r, h, opt); },
    sheet(a, b, cc, d, opt) { G.sheet(at(a[0], a[1], a[2]), at(b[0], b[1], b[2]), at(cc[0], cc[1], cc[2]), at(d[0], d[1], d[2]), opt); },
  };
  draw(G, H);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
  const origin = [c[0], c[1], c[2]];
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, o.cy || 0, 0], radius: o.radius || 3, far: o.far || 70, caster: false, scope: s });
  s.meshes.push(mesh);
  const e = mesh.matrixWorld.elements, base = c.slice();
  // which world axis a swing along local p or q turns about, and the sign that sends the bob toward +p / +q
  const dq = L.dirOf(0, 1), dp = L.dirOf(1, 0);
  const swingOf = (d) => (Math.abs(d[0]) > Math.abs(d[1]) ? { axis: 'z', k: d[0] > 0 ? 1 : -1 } : { axis: 'x', k: d[1] > 0 ? -1 : 1 });
  const SQ = swingOf(dq), SP = swingOf(dp);
  const M = {
    mesh, origin,
    // swing toward +q (along 'q') or +p (along 'p') by angle a (radians): the bob at (0, -L, 0) moves L sin a that way
    swing(along, a) {
      const S = along === 'p' ? SP : SQ, t = a * S.k, cs = Math.cos(t), sn = Math.sin(t);
      if (S.axis === 'x') { e[0] = 1; e[1] = 0; e[2] = 0; e[4] = 0; e[5] = cs; e[6] = sn; e[8] = 0; e[9] = -sn; e[10] = cs; }
      else { e[0] = cs; e[1] = sn; e[2] = 0; e[4] = -sn; e[5] = cs; e[6] = 0; e[8] = 0; e[9] = 0; e[10] = 1; }
    },
    // turn about y by a (frame yaw sense) and scale y by k (k > 0)
    turn(a, k) { const cs = Math.cos(a), sn = Math.sin(a), ky = k || 1; e[0] = cs; e[1] = 0; e[2] = -sn; e[4] = 0; e[5] = ky; e[6] = 0; e[8] = sn; e[9] = 0; e[10] = cs; },
    // move the pivot to a lot point (or back to where it began)
    to(p, y, q) { const v = L.pt(p, y, q); origin[0] = v[0]; origin[1] = v[1]; origin[2] = v[2]; },
    home() { origin[0] = base[0]; origin[1] = base[1]; origin[2] = base[2]; },
    hide(b) { mesh.userData.hidden = !!b; },
  };
  return M;
}

// ---------------------------------------------------------------------------------------------------------------
// The shell of a big room: floor, party walls and back wall to height H, a ceiling, and the street front, grey outside
// and lined inside (Kittiwake's habit: the colour is on the inside). o: { H, floor: [mat, tint], ceil: [mat, tint],
// wall, dado: { h, mat, tint }, skirt, door: [p0, w, h], wins: [[p0, w]...], sill, top, fascia, fasciaW, frame, doorTint }
// ---------------------------------------------------------------------------------------------------------------
export async function shellFront(L, lot, o, T) {
  const s = L.s, g = L.g, W = L.W, D = L.D, H = o.H || 3.4, tk = async () => { if (T) await T(); };
  L.floor(0, 0, W, D, 0, o.floor[0], o.floor[1]);
  L.ceiling(0, 0, W, D, H, o.ceil[0], o.ceil[1]);
  const wo = { tint: o.wall, mat: o.wallMat || 'plaster', dado: o.dado, skirt: o.skirt || KW.wingtip };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo);
  await tk();
  L.wallP(D - 0.08, 0, W, 0, H, wo);
  await tk();
  // the street front: the region's house finish, pale; the lining colour only on the door and the window frames
  const sd = frontSide(lot), a0 = L.o.a0, a1 = L.o.a1, fin = o.fin;
  const sill = o.sill === undefined ? 0.6 : o.sill, top = o.top || 2.45, dw = o.door;
  const ops = [{ at: dw[0], w: dw[1], h: dw[2] }].concat(o.wins.map((w) => ({ at: w[0], w: w[1], h: top - sill, sill })));
  frontWall(s, sd, a0, a1, LOT_H, ops, fin);
  await tk();
  L.wallP(0.27, 0, W, 0, H, { t: 0.14, openings: ops, tint: o.inner || o.wall, mat: 'plaster', dado: o.dado, skirt: o.skirt || KW.wingtip });
  await tk();
  const fr = o.frame || KW.wingtip, dt = o.doorTint || KW.kingfisher;
  for (const w of o.wins) {
    const p0 = w[0], p1 = w[0] + w[1];
    L.glass(p0, sill, 0.12, p1, top, 0.12, { opacity: 0.14 });
    s.structure(() => {
      g.mat('paint', fr, { rough: -0.1 });
      L.box(p0, sill, 0.06, p1, sill + 0.05, 0.2); L.box(p0, top - 0.05, 0.06, p1, top, 0.2);
      L.box(p0, sill, 0.06, p0 + 0.05, top, 0.2); L.box(p1 - 0.05, sill, 0.06, p1, top, 0.2);
      const n = Math.max(2, Math.round(w[1] / 0.7));
      for (let k = 1; k < n; k++) { const p = p0 + w[1] * k / n; L.box(p - 0.018, sill, 0.1, p + 0.018, top, 0.15); }
      // a strip of the lining colour under each window, outside: grey outside, colour at the edges
      g.mat('paint', dt); L.box(p0 - 0.04, sill - 0.09, -0.03, p1 + 0.04, sill - 0.02, 0.02);
      g.mat('wood', KW.ash); L.box(p0 - 0.05, sill - 0.04, 0.3, p1 + 0.05, sill, 0.44, { bevel: 0.008 });
    });
  }
  // the doorway: a slate threshold, the leaves folded back into the reveals in the lining colour, a frame in wingtip
  s.structure(() => {
    g.mat('slate', KW.charcoal); L.box(dw[0], 0, -0.12, dw[0] + dw[1], 0.014, 0.4, { faces: 'Y' });
    g.mat('paint', fr); L.box(dw[0] - 0.12, 0, -0.08, dw[0] - 0.02, dw[2] + 0.1, 0.06); L.box(dw[0] + dw[1] + 0.02, 0, -0.08, dw[0] + dw[1] + 0.12, dw[2] + 0.1, 0.06); L.box(dw[0] - 0.12, dw[2], -0.08, dw[0] + dw[1] + 0.12, dw[2] + 0.1, 0.06);
    g.mat('paint', dt); for (const sg of [0, 1]) { const pp = sg ? dw[0] + dw[1] - 0.06 : dw[0] + 0.02; L.box(pp, 0.02, 0.36, pp + 0.04, dw[2] - 0.06, 0.36 + Math.min(0.8, dw[1] / 4)); }
  });
  await tk();
  if (o.fascia) L.sign(o.fascia, dw[0] + dw[1] / 2, 2.92, -0.05, [0, -1], { w: o.fasciaW || Math.min(4, W * 0.18), h: 0.42, glow: o.glow === undefined ? 1.4 : o.glow, board: false });
  await tk();
  return { mid: dw[0] + dw[1] / 2, clip: L.clip(0, -0.3, 0.2, W, H + 0.1, D) };
}

// For somebody facing +q: +1 if their right hand is +p (lots are mirrored block to block, so it varies).
export function rightSign(L) { const f = L.dirOf(0, 1), rt = [-f[1], f[0]], dp = L.dirOf(1, 0); return rt[0] * dp[0] + rt[1] * dp[1] > 0 ? 1 : -1; }
// The seven bars of a figure 0 to 9, as [u0, v0, u1, v1] in a cell 1 wide and 2 tall (u right, v up), bars t thick.
const SEG = { a: [0, 1, 1, 1, 'h'], b: [1, 1, 1, 2, 'v'], c: [1, 0, 1, 1, 'v'], d: [0, 0, 1, 0, 'h'], e: [0, 0, 0, 1, 'v'], f: [0, 1, 0, 2, 'v'], g: [0, 1, 1, 1, 'h'] };
const DIG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
export function digitBars(n, t) {
  const out = [];
  for (const k of DIG[((n % 10) + 10) % 10]) {
    const s = k === 'a' ? [0, 2, 1, 2, 'h'] : SEG[k];
    if (s[4] === 'h') out.push([s[0] + t * 0.6, s[1] - t / 2, s[2] - t * 0.6, s[1] + t / 2]);
    else out.push([s[0] - t / 2, s[1] + t * 0.6, s[0] + t / 2, s[3] - t * 0.6]);
  }
  return out;
}

// Windows for a front: evenly in [p0, p1], each about w wide.
export function windows(p0, p1, w, gap) {
  const out = [], span = p1 - p0; if (span < w + 0.6) return out;
  const n = Math.max(1, Math.floor((span + gap) / (w + gap))), step = span / n;
  for (let k = 0; k < n; k++) out.push([p0 + step * (k + 0.5) - w / 2, w]);
  return out;
}
void shadeHex; void mixHex;
