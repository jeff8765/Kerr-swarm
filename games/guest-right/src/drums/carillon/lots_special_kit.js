// Carillon's special lots: a small kit shared by the copy house, the practice tower, the quiet house, the spinball
// court, the bell shelf, the answer room and the lending house (content/drums/carillon.md, section 5).
// Everything is drawn in the lot's own (p, q) through the quiet kit's `local` (p along the front from its low end, q
// inward from the front line; `local(s, lot, true)` mirrors p, so one plan serves both hands of a block).
// A special's front is on the avenue, so q runs along the drum's axis and p round it.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { PALETTES, frontSide, note } from '../../city/lots.js';
import { LOT_H } from '../../city/plan.js';
import { FIN, CLOTH, FELT, frontWall, pilaster } from '../../places/street_parts.js';
import { LOOK } from '../../world/look.js';
import { deckRadius, DRUM } from '../../core/drum.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
// Import `local`, `pick`, `passTime`, `sitAWhile` from '../../places/lots_quiet_kit.js' and `say`, `note` from
// '../../city/lots.js' directly (the bundler allows no re-exports).

// The design's fixed colours (section 2), for things the design fixes whatever the region: bronze is bronze.
// A region's own colours come from lookNow (the region's look through the shared tables).
export const CR = {
  bronze: '#b07a3e', umber: '#6e5a48', cream: '#e8dfcb', charcoal: '#3a393f', oatmeal: '#bcb2a1', plum: '#4a2b4e',
  violet: '#8e7ac6', indigo: '#2f3b68', primrose: '#e2ce6d', slate: '#50627a', pewter: '#9ba2a7', rose: '#c79891',
  gold: '#e0ac6c', ink: '#2b1838', paper: '#efe8d6', glove: '#f4f1ea', brown: '#7a5534', board: '#2a2f33',
};
export const REGIONS = ['peal', 'felt', 'hands', 'lending', 'ringside', 'listening'];

// Where the lot stands: one of REGIONS (lending if the block's region is not one of Carillon's).
export function regionOf(info) {
  const id = (info && (info.regionId || (info.region && info.region.id))) || (LOOK.region && LOOK.region.id) || 'lending';
  return REGIONS.indexOf(id) >= 0 ? id : 'lending';
}
// The look of the block being built, copied now (the shared tables change under us between slices).
export function lookNow(seed) {
  const pal = Object.assign({}, PALETTES[(seed >>> 0) % PALETTES.length]);
  return { pal, fin: Object.assign({}, FIN[(seed >>> 3) % FIN.length]), cloth: CLOTH.slice(0, 8), felt: FELT.slice(0, 6), lamp: Object.assign({}, LOOK.lamp) };
}
// A person from the drum's name lists.
export function someone(r) { return r.pick(GIVEN) + ' ' + r.pick(FAMILY); }
export function firstOf(name) { return name.split(' ')[0]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
export function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
// The deck's numbers: radius, weight in g and in m/s2, the floor's speed round the drum.
export function deckOf(info) { const r = deckRadius(info.d0), gf = info.g; return { r, gf, g: gf * DRUM.G0, V: DRUM.OMEGA * r, deck: info.d0 }; }

// The clock, safely. Day names: Wednesday, Thursday, Friday, Saturday in the visit (KEYS.md).
export function hourOf(game) { return game && game.clock ? game.clock.hours : 13; }
export function dayOf(game) { const c = game && game.clock; if (!c) return 'Wednesday'; if (c.dayName) return c.dayName(); return ['Wednesday', 'Thursday', 'Friday', 'Saturday'][((c.day || 1) - 1) % 4]; }
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }

// The journal and the save, safely.
export function found(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function tally(game, key) { return (game.flags && game.flags[key]) || 0; }
export function bump(game, key, by) { if (!game.flags) return 0; game.flags[key] = (game.flags[key] || 0) + (by === undefined ? 1 : by); if (game.story && game.story.persist) game.story.persist(); return game.flags[key]; }
export function give(game, item) { if (game.inv && game.inv.give && !(game.inv.has && game.inv.has(item))) { game.inv.give(item); return true; } return false; }
export async function tell(game, who, lines) { if (!game.ui) return; game.busy++; try { await game.ui.say(who, lines); } finally { game.busy--; } }
export async function choose(game, who, prompt, options) { if (!game.ui) return null; game.busy++; try { return await game.ui.choose(who, prompt, options); } finally { game.busy--; } }
// A signed line (design, section 3: shown as text with a small hand mark, not voiced).
export function signed(text) { return '✋ ' + text; }

// A pitched stroke at a lot point (README "Pitched voices"): kind 'tower' | 'hand'.
export function strike(L, game, note, p, y, q, o = {}) {
  if (!game || !game.audio || !game.audio.bell || !game.toListener) return;
  const c = L.P(p, q), f = L.s.frame;
  game.audio.bell(note, Object.assign({ pos: () => game.toListener(f, c[0], y, c[1]), size: 'hand', vol: 0.8, radius: 6 }, o));
}
// Stop anything with a stop() when the scope goes.
export function owned(s, h) { s.onDispose(() => { try { if (h && h.stop) h.stop(0.5); } catch (e) { /* gone */ } }); return h; }

// ---------------------------------------------------------------------------------------------------------------
// Things that move: a mesh of its own about a pivot (a lot point), swung about a level axis along p or q, turned about
// y, or slid. draw(H) draws through H.box / H.tube / H.cyl / H.lathe / H.ball with lot points (p, y, q), H.G the Geo.
// ---------------------------------------------------------------------------------------------------------------
export function mover(L, pivot, draw, o = {}) {
  const s = L.s, W = s.world, c = L.pt(pivot[0], pivot[1], pivot[2]);
  const G = new Geo(new MeshBuf(512, 1024));
  const at = (p, y, q) => { const v = L.pt(p, y, q); return [v[0] - c[0], v[1] - c[1], v[2] - c[2]]; };
  const H = {
    G, at,
    mat(m, t, op) { G.mat(m, t, op); },
    box(p0, y0, q0, p1, y1, q1, opt) { const a = at(p0, y0, q0), b = at(p1, y1, q1); G.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), opt); },
    tube(pts, r, opt) { G.tube(pts.map((v) => at(v[0], v[1], v[2])), r, opt); },
    cyl(p, y, q, r, h, opt) { const a = at(p, y, q); G.cyl(a[0], a[1], a[2], r, h, opt); },
    lathe(p, q, prof, opt) { const a = at(p, 0, q); G.lathe(a[0], a[2], prof.map((v) => [v[0], v[1] + a[1]]), opt); },
    ball(p, y, q, rr, ry, opt) { const a = at(p, y, q); G.ball(a[0], a[1], a[2], rr, ry, rr, opt); },
  };
  draw(H);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
  const origin = [c[0], c[1], c[2]];
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, o.cy || 0, 0], radius: o.radius || 3, far: o.far || 70, caster: false, scope: s });
  s.meshes.push(mesh);
  const e = mesh.matrixWorld.elements, base = c.slice();
  const dq = L.dir(0, 1), dp = L.dir(1, 0);
  const swingOf = (d) => (Math.abs(d[0]) > Math.abs(d[1]) ? { axis: 'z', k: d[0] > 0 ? 1 : -1 } : { axis: 'x', k: d[1] > 0 ? -1 : 1 });
  const SQ = swingOf(dq), SP = swingOf(dp);
  return {
    mesh, origin,
    // swing toward +q ('q') or +p ('p') by angle a: a bob hanging below the pivot moves that way
    swing(along, a) {
      const S = along === 'p' ? SP : SQ, t = a * S.k, cs = Math.cos(t), sn = Math.sin(t);
      if (S.axis === 'x') { e[0] = 1; e[1] = 0; e[2] = 0; e[4] = 0; e[5] = cs; e[6] = sn; e[8] = 0; e[9] = -sn; e[10] = cs; }
      else { e[0] = cs; e[1] = sn; e[2] = 0; e[4] = -sn; e[5] = cs; e[6] = 0; e[8] = 0; e[9] = 0; e[10] = 1; }
    },
    turn(a) { const cs = Math.cos(a), sn = Math.sin(a); e[0] = cs; e[1] = 0; e[2] = -sn; e[4] = 0; e[5] = 1; e[6] = 0; e[8] = sn; e[9] = 0; e[10] = cs; },
    to(p, y, q) { const v = L.pt(p, y, q); origin[0] = v[0]; origin[1] = v[1]; origin[2] = v[2]; },
    home() { origin[0] = base[0]; origin[1] = base[1]; origin[2] = base[2]; },
    hide(b) { mesh.userData.hidden = !!b; mesh.visible = !b; },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// The street front of a big special, mirror-safe: the region's house finish, a doorway, windows, pilasters, the name
// in lit letters, and the inside face of the same wall. o: { doorP (centre), doorW, doorH, wins: [[pCentre, w]...],
// sill, top, fin (a FIN entry), inner: { tint, mat, dado, skirt }, H (inside height), name, letters, glow, frame,
// felt: tint of a felt curtain drawn back inside the door (Carillon: felt inside most doors) }.
// ---------------------------------------------------------------------------------------------------------------
export async function bigFront(L, plan, o, T) {
  const tk = async () => { if (T) await T(); };
  const s = L.s, g = L.g, lot = L.lot, sd = frontSide(lot), W = L.W, H = o.H || 3.4;
  const dw = o.doorW || 1.8, dh = o.doorH || 2.4, dP = o.doorP, sill = o.sill === undefined ? 0.6 : o.sill, top = o.top || 2.45;
  const fa = (p0, p1) => { const a = L.a(p0) - L.o.a0, b = L.a(p1) - L.o.a0; return Math.min(a, b); };
  const wins = (o.wins || []).filter((w) => w[0] - w[1] / 2 > 0.5 && w[0] + w[1] / 2 < W - 0.5 && Math.abs(w[0] - dP) > (w[1] + dw) / 2 + 0.6);
  const ops = [{ at: fa(dP - dw / 2, dP + dw / 2), w: dw, h: dh }].concat(wins.map((w) => ({ at: fa(w[0] - w[1] / 2, w[0] + w[1] / 2), w: w[1], h: top - sill, sill })));
  frontWall(s, sd, L.o.a0, L.o.a1, LOT_H, ops, o.fin);
  pilaster(s, sd, L.o.a0 + 0.16, LOT_H + 0.37, o.fin.pil); pilaster(s, sd, L.o.a1 - 0.16, LOT_H + 0.37, o.fin.pil);
  await tk();
  const inner = o.inner || {};
  const iops = [{ at: dP - dw / 2, w: dw, h: dh }].concat(wins.map((w) => ({ at: w[0] - w[1] / 2, w: w[1], h: top - sill, sill })));
  L.wallP(0.27, 0, W, 0, H, { t: 0.14, openings: iops.sort((a, b) => a.at - b.at), tint: inner.tint || '#d8cfbd', mat: inner.mat || 'plaster', dado: inner.dado, skirt: inner.skirt || CR.umber });
  await tk();
  const fr = o.frame || CR.charcoal;
  for (const w of wins) {
    const p0 = w[0] - w[1] / 2, p1 = w[0] + w[1] / 2;
    L.glass(p0, sill, 0.12, p1, top, 0.12, { opacity: 0.14 });
    s.structure(() => {
      g.mat('paint', fr, { rough: -0.1 });
      L.box(p0, sill, 0.06, p1, sill + 0.05, 0.2); L.box(p0, top - 0.05, 0.06, p1, top, 0.2);
      L.box(p0, sill, 0.06, p0 + 0.05, top, 0.2); L.box(p1 - 0.05, sill, 0.06, p1, top, 0.2);
      const n = Math.max(2, Math.round(w[1] / 0.6));
      for (let k = 1; k < n; k++) { const p = p0 + w[1] * k / n; L.box(p - 0.02, sill, 0.1, p + 0.02, top, 0.15); }
      L.box(p0, top - 0.5, 0.1, p1, top - 0.46, 0.15);
      g.mat('wood', shadeHex(inner.dado ? inner.dado.tint : CR.umber, 0.9)); L.box(p0 - 0.05, sill - 0.04, 0.3, p1 + 0.05, sill, 0.45, { bevel: 0.008 });
    });
    pilaster(s, sd, L.a(p0 - 0.32), LOT_H + 0.37, o.fin.pil); pilaster(s, sd, L.a(p1 + 0.32), LOT_H + 0.37, o.fin.pil);
  }
  pilaster(s, sd, L.a(dP - dw / 2 - 0.32), LOT_H + 0.37, o.fin.pil); pilaster(s, sd, L.a(dP + dw / 2 + 0.32), LOT_H + 0.37, o.fin.pil);
  // the doorway: a stone threshold, a bronze kick plate on each reveal, and a felt curtain looped back inside
  s.structure(() => {
    g.mat('stone', '#a69c8a'); L.box(dP - dw / 2, 0, -0.12, dP + dw / 2, 0.012, 0.4, { faces: 'Y' });
    g.mat('cast', CR.bronze, { rough: -0.2 }); for (const sg of [-1, 1]) L.box(dP + sg * dw / 2 - 0.02, 0.02, 0.0, dP + sg * dw / 2 + 0.02, 0.35, 0.3);
  });
  if (o.felt) {
    g.mat('felt', o.felt, { sway: 0.1 });
    for (const sg of [-1, 1]) { const e0 = dP + sg * (dw / 2 + 0.05), e1 = dP + sg * (dw / 2 + 0.55); L.sheet([e0, dh + 0.1, 0.42], [e1, dh + 0.1, 0.42], [e1, 0.03, 0.46], [e0, 0.03, 0.46], { sag: 0.03, ripple: 0.05, nu: 4, nv: 4 }); }
    g.mat('cast', CR.bronze); L.tube([[dP - dw / 2 - 0.6, dh + 0.12, 0.42], [dP + dw / 2 + 0.6, dh + 0.12, 0.42]], 0.014, { segs: 5 });
    s.flush({ tier: 'd', cast: false });
  }
  await tk();
  if (o.name) L.sign({ kind: 'letters', text: o.name, font: 'caps', palette: [o.letters || CR.gold] }, dP, 2.92, -0.035, [0, -1], { w: Math.min(4.6, W * 0.2), h: 0.32, glow: o.glow === undefined ? 1.2 : o.glow });
  const sc = L.clip(dP - 4, -4.2, dP + 4, 0.04, -0.2, LOT_H + 0.1, 0);
  for (const sg of [-1, 1]) L.lamp('sconce', dP + sg * (dw / 2 + 0.6), 2.2, -0.02, { faceL: [0, -1], clip: sc, power: 0.6, K: 3000, range: 4 });
  await tk();
  L.path([[dP, -0.7], [dP, 1.2]], { width: 1.2 });
  return { doorP: dP, doorW: dw, wins };
}

// Felt baffles hung under a ceiling in rows along p (Carillon hangs felt everywhere sound lives).
export function baffles(L, p0, p1, q0, q1, y, step, tints) {
  const s = L.s, g = L.g;
  for (let q = q0, k = 0; q <= q1; q += step, k++) { g.mat('felt', tints[k % tints.length]); L.box(p0, y - 0.5, q - 0.03, p1, y, q + 0.03, { faces: 'yqQpP' }); }
  s.flush({ tier: 's' });
}
// A panelled felt wall lining (layer on a wall along p at q, facing dir in q).
export function feltPanels(L, q, p0, p1, y0, y1, dir, tint, step) {
  const s = L.s, g = L.g, n = Math.max(1, Math.round((p1 - p0) / (step || 1.2)));
  for (let i = 0; i < n; i++) {
    const u0 = p0 + (p1 - p0) * i / n + 0.025, u1 = p0 + (p1 - p0) * (i + 1) / n - 0.025;
    g.mat('felt', i % 2 ? tint : shadeHex(tint, 0.92)); L.box(u0, y0, q, u1, y1, q + dir * 0.06, { bevel: 0.02 });
  }
  s.flush({ tier: 's' });
}
void mixHex; void Rng;
