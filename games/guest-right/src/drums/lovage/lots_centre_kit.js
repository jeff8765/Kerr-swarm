// Lovage's centres: the kit the Common, the Lot Room and the Garden Hall share (content/drums/lovage.md, section 5).
// A centre stands where Chervil's hall stands: the long lot (56 to 84 m by 13.5) open to the court along part of its
// front, with the plan's kitchen box behind its back wall. Everything here is drawn in (u, q): u runs along the lot from
// its court end (u = 0 is the end nearest the court, whichever way the plan mirrored the block), q inward from the front
// line (q = D is the back wall). An angle a faces (sin a, cos a) in (u, q): 0 faces the back wall, PI the court, PI / 2
// down the lot away from the court end.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { local } from '../../places/lots_halls_kit.js';
import { say as say0, note as note0 } from '../../city/lots.js';
import { WORDS, GIVEN, FAMILY } from '../../core/content.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';

export const T = 0.2, FH = 3.4, CH = 3.3;
export const say = say0, note = note0;
// The design's fixed colours (section 2). A region's own colours come from its look (C.shop, C.fin, C.felt, C.cloth).
export const LV = {
  ivory: '#F6F2E6', lime: '#E4DAC2', green: '#4F6B3F', ink: '#1E2A2B', brass: '#C9A24A', gilt: '#E8C35A', enamel: '#15191C',
  celadon: '#9DBFA6', terrazzo: '#D9D2C2', vermilion: '#D9502E', slate: '#2F3A3D', umber: '#6E5034', lamp: '#FFF6E0',
  coral: '#E8644A', rose: '#D9476E', cobalt: '#3C8FD6', sea: '#2AA596', violet: '#7D5BD0', crew: '#3A4A52', cane: '#c8a46a',
};
export const LIDS = ['#4F6B3F', '#9DBFA6', '#C9A24A', '#1E2A2B', '#E8644A', '#3C8FD6', '#F6F2E6', '#D9502E'];
export const cap = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
export function pick(seed, salt, list) { const v = Math.sin(((seed % 100003) + 1) * 12.9898 + salt * 78.233) * 43758.5453; return list[Math.floor((v - Math.floor(v)) * list.length) % list.length]; }
export function fill(line, V) { return line.replace(/\{(\w+)\}/g, (m, k) => (V[k] !== undefined ? V[k] : m)); }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function find(gm, id) { if (gm.journal && gm.journal.find) gm.journal.find(id); }
export function custom(gm, t) { if (gm.journal && gm.journal.custom) gm.journal.custom(t); }
export function sfx(gm, name, o) { if (gm.audio && gm.sfx) gm.sfx(name, o || { vol: 0.4 }); }
export function persist(gm) { if (gm.story && gm.story.persist) gm.story.persist(); }

// The centre as its builder knows it.
export function centre(s, lot, plan, game) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D;
  const region = info.region || null, rid = info.regionId || (region && region.id) || 'middling', look = (region && region.look) || {};
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const P = (u) => (courtLo ? u : W - u), A = (a) => (courtLo ? a : -a);
  const uC = [courtLo ? c0 : W - c1, courtLo ? c1 : W - c0];
  let k = null;
  if (lot.kitchen) {
    const a = L.inv(lot.kitchen.x0, lot.kitchen.z0), b = L.inv(lot.kitchen.x1, lot.kitchen.z1);
    k = { p0: Math.max(0, Math.min(a[0], b[0])), p1: Math.min(W, Math.max(a[0], b[0])), q0: D, q1: Math.max(a[1], b[1]) };
    if (k.p1 - k.p0 < 8 || k.q1 - k.q0 < 3) k = null;
  }
  const kU = k ? [Math.min(P(k.p0), P(k.p1)), Math.max(P(k.p0), P(k.p1))] : null;
  const clock = game.clock, hr = clock ? clock.hours : 13, day = clock ? clock.day : 1;
  const shops = look.shop || [], shop = shops.length ? shops[info.style % shops.length] : { wall: LV.ivory, dado: LV.green, frame: LV.ink, plinth: LV.green, awning: [LV.celadon, LV.ivory], sign: [LV.enamel, LV.gilt, LV.celadon] };
  const fins = look.fin || [], fin = fins.length ? fins[(info.style + 1) % fins.length] : { tint: LV.ivory, trim: LV.brass, door: LV.ink };
  const C = {
    s, g, L, lot, plan, info, game, r: new Rng(lot.seed), rid, look, W, D, salt: lot.seed % 97, dir, courtLo, P, A, uC, k, kU, hr, day,
    band: info.band || 'middle', shop, fin,
    felt: (look.felt && look.felt.length ? look.felt : [LV.celadon, LV.green]).slice(),
    cloth: (look.cloth && look.cloth.length ? look.cloth : [LV.celadon, LV.ivory]).slice(),
    clip: L.clip(0, -0.3, 0, W, FH + 0.1, D, 0.05), lights: 0,
  };
  C.pq = (u, q) => [P(u), q];
  C.xz = (u, q) => L.P(P(u), q);
  C.box = (u0, y0, q0, u1, y1, q1, o) => L.box(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.solid = (u0, y0, q0, u1, y1, q1, o) => L.solid(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.block = (u0, y0, q0, u1, y1, q1, mat, tint, o) => L.block(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, mat, tint, o);
  C.prop = (name, u, y, q, a, p, o) => L.prop(name, P(u), y, q, A(a || 0), p, o);
  C.spot = (type, u, y, q, a, o) => L.spot(type, P(u), y, q, A(a || 0), o);
  C.sign = (spec, u, y, q, d, o) => L.sign(spec, P(u), y, q, [d[0] * dir, d[1]], o);
  C.interact = (o) => { const oo = Object.assign({}, o, { p: P(o.u) }); delete oo.u; return L.interact(oo); };
  C.path = (pts, o) => L.path(pts.map((v) => [P(v[0]), v[1]]), o);
  C.tube = (pts, rr, o) => L.tube(pts.map((v) => [P(v[0]), v[1], v[2]]), rr, o);
  C.cyl = (u, y, q, rr, h, o) => L.cyl(P(u), y, q, rr, h, o);
  C.lathe = (u, q, prof, o) => L.lathe(P(u), q, prof, o);
  C.ball = (u, y, q, ru, ry, rq, o) => L.ball(P(u), y, q, ru, ry, rq, o);
  C.sheet = (a, b, c, d2, o) => L.sheet([P(a[0]), a[1], a[2]], [P(b[0]), b[1], b[2]], [P(c[0]), c[1], c[2]], [P(d2[0]), d2[1], d2[2]], o);
  C.card = (u, y, q, w, h, a, o) => { const c = L.P(P(u), q); g.card(c[0], y, c[1], w, h, L.yaw(A(a || 0)), o); };
  C.lamp = (kind, u, y, q, o) => { C.lights++; return L.lamp(kind, P(u), y, q, Object.assign({ clip: C.clip }, o, o && o.face ? { face: [o.face[0] * dir, o.face[1]] } : {}, o && o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {})); };
  C.light = (o) => { C.lights++; return L.light(Object.assign({ clip: C.clip }, o, { at: [P(o.at[0]), o.at[1], o.at[2]] }, o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}, o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : {})); };
  C.ambient = (u0, y0, q0, u1, y1, q1, o) => L.ambient(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.glowBox = (u0, y0, q0, u1, y1, q1, o) => L.glowBox(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, o);
  C.cl = (u0, y0, q0, u1, y1, q1, pad) => L.clip(Math.min(P(u0), P(u1)), y0, q0, Math.max(P(u0), P(u1)), y1, q1, pad);
  C.loop = (name, u, y, q, o) => L.loop(name, P(u), y, q, o);
  C.sfxAt = (gm, name, u, y, q, o) => L.sfx(gm, name, P(u), y, q, o);
  C.where = (gm) => { const w = L.where(gm); return w ? [P(w[0]), w[1]] : null; };
  C.yawOf = (a) => L.yaw(A(a));                                  // a frame yaw for a local angle (for game.player.sit)
  // a wall along u at q, from u0 to u1, with openings given in u from u0
  C.wallU = (q, u0, u1, y0, h, o) => {
    const pa = Math.min(P(u0), P(u1)), pb = Math.max(P(u0), P(u1));
    const ops = ((o && o.openings) || []).map((op) => { const x0 = Math.min(P(u0 + op.at), P(u0 + op.at + op.w)); return Object.assign({}, op, { at: x0 - pa }); });
    L.wallP(q, pa, pb, y0, h, Object.assign({}, o, { openings: ops }));
  };
  C.wallQ = (u, q0, q1, y0, h, o) => L.wallQ(P(u), q0, q1, y0, h, o);
  C.floor = (u0, q0, u1, q1, y, mat, tint, o) => L.floor(Math.min(P(u0), P(u1)), q0, Math.max(P(u0), P(u1)), q1, y, mat, tint, o);
  C.ceiling = (u0, q0, u1, q1, y, mat, tint, o) => L.ceiling(Math.min(P(u0), P(u1)), q0, Math.max(P(u0), P(u1)), q1, y, mat, tint, o);
  const cook = info.cook || 'Orla Paget';
  C.V = { block: info.name, hall: info.hall, cook, first: cook.split(' ')[0], dish: info.dish[0], Dish: cap(info.dish[0]), line: info.dish[1], drum: WORDS.drum || 'Lovage',
    g: info.g.toFixed(2), deck: info.d0, avenue: info.avenue, street: info.street };
  C.F = (line, more) => fill(line, more ? Object.assign({}, C.V, more) : C.V);
  C.pick = (salt, list) => pick(lot.seed, salt, list);
  C.person = (salt) => pick(lot.seed, salt, GIVEN) + ' ' + pick(lot.seed, salt + 1, FAMILY);
  C.given = (salt) => pick(lot.seed, salt, GIVEN);
  C.family = (salt) => pick(lot.seed, salt, FAMILY);
  return C;
}

// ---------------------------------------------------------------------------------------------------------------
// The shell: floor with a border, ceiling with a cornice, the walls with a tiled dado and a band, the court side open
// in tall bays between lacquered posts with brass collars, the name in gilt on enamel over the middle bay.
// o: { floor: [mat, tint], border, ceil: [mat, tint], wall: { mat, tint }, dado: { h, mat, tint }, band (tint of the
//      line on the dado), post, front (outer tint), bay: { w, gap, h }, fascia: { text, sub, palette }, back: openings
//      in u along the back wall [{ at, w, h }], courtLight (power), fill (power) }. Returns { bays: [{ u0, u1, um }] }.
// ---------------------------------------------------------------------------------------------------------------
export async function shell(C, o, tick) {
  const { g, s, W, D } = C, t = T;
  C.floor(0, 0, W, D, 0, o.floor[0], o.floor[1]);
  if (o.border) { g.mat(o.floor[0], o.border); C.box(t, 0, t, W - t, 0.004, t + 0.32, { faces: 'Y' }); C.box(t, 0, D - t - 0.32, W - t, 0.004, D - t, { faces: 'Y' }); s.flush({ tier: 's' }); g.mat('cast', LV.brass, { rough: -0.25 }); C.box(t, 0, t + 0.32, W - t, 0.006, t + 0.35, { faces: 'Y' }); C.box(t, 0, D - t - 0.35, W - t, 0.006, D - t - 0.32, { faces: 'Y' }); s.flush({ tier: 's' }); }
  C.ceiling(0, 0, W, D, CH, o.ceil[0], o.ceil[1]);
  // the bays: tall openings between posts along the court span
  const b = o.bay || {}, bw = b.w || 3.2, gap = b.gap || 0.7, bh = b.h || 2.8, ua = C.uC[0] + 0.6, ub = C.uC[1] - 0.6;
  const n = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / n - gap;
  const bays = []; for (let i = 0; i < n; i++) { const u0 = ua + i * (w + gap); bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
  const wo = { t, mat: o.wall.mat, tint: o.wall.tint, dado: o.dado, skirt: o.skirt || shadeHex(o.dado ? o.dado.tint : o.wall.tint, 0.55) };
  C.wallU(t / 2, 0, W, 0, FH, Object.assign({}, wo, { openings: bays.map((x) => ({ at: x.u0, w: x.u1 - x.u0, h: bh })), outer: { mat: 'plaster', tint: o.front || o.wall.tint } }));
  C.wallU(D - t / 2, 0, W, 0, FH, Object.assign({}, wo, { openings: o.back || [] }));
  for (const u of [t / 2, W - t / 2]) C.wallQ(u, t, D - t, 0, FH, wo);
  if (tick) await tick();
  // posts in lacquer with brass collars and feet, a lintel, a tiled sill in every bay
  const post = o.post || LV.ink;
  for (const x of bays) {
    g.mat('paint', post, { rough: -0.25 }); C.box(x.u0 - 0.16, 0, -0.06, x.u0, bh, t + 0.06, { bevel: 0.012 }); C.box(x.u1, 0, -0.06, x.u1 + 0.16, bh, t + 0.06, { bevel: 0.012 });
    C.box(x.u0 - 0.2, bh, -0.08, x.u1 + 0.2, bh + 0.18, t + 0.08, { bevel: 0.014 });
    s.flush({ tier: 's', cast: true });
    g.mat('cast', LV.brass, { rough: -0.3 });
    for (const uu of [x.u0 - 0.08, x.u1 + 0.08]) { C.box(uu - 0.1, 0, -0.08, uu + 0.1, 0.16, t + 0.08, { bevel: 0.01 }); C.box(uu - 0.1, 1.05, -0.08, uu + 0.1, 1.12, t + 0.08); C.box(uu - 0.1, bh - 0.12, -0.08, uu + 0.1, bh - 0.05, t + 0.08); }
    s.flush({ tier: 'd' });
    g.mat('tile', o.band || LV.green); C.box(x.u0, 0, -0.03, x.u1, 0.012, t + 0.03, { faces: 'Y' }); s.flush({ tier: 's' });
    C.solid(x.u0 - 0.16, 0, -0.06, x.u0, bh, t + 0.06); C.solid(x.u1, 0, -0.06, x.u1 + 0.16, bh, t + 0.06);
  }
  // the band at the top of the dado and a brass picture rail, on the back and end walls
  if (o.dado) {
    const y = o.dado.h, bt = o.band || LV.green;
    g.mat('tile', bt); C.box(t + 0.02, y, D - t - 0.015, W - t - 0.02, y + 0.09, D - t);
    for (const uu of [t, W - t]) C.box(uu - (uu < 1 ? 0 : 0.015), y, t + 0.02, uu + (uu < 1 ? 0.015 : 0), y + 0.09, D - t - 0.02);
    s.flush({ tier: 's' });
  }
  g.mat('cast', LV.brass, { rough: -0.2 }); C.box(t + 0.02, 2.62, D - t - 0.03, W - t - 0.02, 2.65, D - t); s.flush({ tier: 'd' });
  // a cornice where the walls meet the ceiling
  g.mat('plaster', mixHex(o.wall.tint, '#ffffff', 0.4)); C.box(t, CH - 0.12, D - t - 0.1, W - t, CH, D - t); C.box(t, CH - 0.12, t, W - t, CH, t + 0.1); s.flush({ tier: 's' });
  // the name over the middle bay, on the court side
  const pm = bays[Math.floor(bays.length / 2)];
  if (o.fascia) C.sign({ kind: 'fascia', text: o.fascia.text, sub: o.fascia.sub, palette: o.fascia.palette || [LV.enamel, LV.gilt, LV.celadon] }, pm.um, bh + 0.32, -0.1, [0, -1], { w: Math.min(4.2, (ub - ua) * 0.5), h: 0.34, glow: 0.8 });
  // the court's light coming in through the bays, and a low fill down the whole lot
  C.light({ at: [C.uC[0] + 0.8, 2.6, 0.9], to: [C.uC[1] - 0.8, 2.6, 0.9], type: 'tube', color: '#f6f6f0', power: o.courtLight === undefined ? 2.0 : o.courtLight, range: 6.5, lamp: true, radius: 0.8 });
  C.ambient(C.uC[0], 0, 0, C.uC[1], 3.0, 4.5, { sky: '#f8f8f2', ground: '#d6cfbe', power: 0.2, lamp: true, soft: 2.2 });
  C.ambient(t, 0, t, W - t, CH, D - t, { sky: '#f6f2e6', ground: '#cfc6b0', power: o.fill === undefined ? 0.16 : o.fill, soft: 1.5 });
  return { bays, bh };
}

// A small mesh of its own that can move or hide while the scope lives (a lifted lid, a falling ball, a chalk mark).
// draw(G) draws about (0, 0, 0) in the frame's axes; the piece stands at local (u, y, q).
export function piece(C, u, y, q, draw, o = {}) {
  const s = C.s, Wd = s.world, G = new Geo(new MeshBuf(256, 512));
  draw(G);
  if (!G.buf.ni) return null;
  const c = C.xz(u, q), mesh = new THREE.Mesh(G.buf.toGeometry(), Wd.mats.opaque), origin = [c[0], y, c[1]];
  Wd.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 1, far: o.far || 60, caster: false, scope: s, level: 0 });
  s.meshes.push(mesh);
  const Pc = { mesh, origin, at: [u, y, q],
    to(uu, yy, qq) { const p = C.xz(uu, qq); origin[0] = p[0]; origin[1] = yy; origin[2] = p[1]; Pc.at = [uu, yy, qq]; },
    toXZ(x, yy, z) { origin[0] = x; origin[1] = yy; origin[2] = z; },
    hide(h) { mesh.userData.hidden = !!h; mesh.visible = !h; } };
  if (o.hidden) Pc.hide(true);
  return Pc;
}

// Pinned paper on a board: a cork ground and n sheets in pale colours with brass pins. The board lies on a wall face at
// constant u (axis 'u': spans q from a0 to a1, faces +u when sg > 0) or at constant q (axis 'q': spans u, faces +q when
// sg > 0), from y0 to y1, standing out from the wall by d0.
export function papers(C, axis, at, a0, a1, y0, y1, sg, o = {}) {
  const { g, s } = C, r = new Rng((C.lot.seed ^ (o.salt || 77)) >>> 0), d0 = o.d0 || 0.02;
  const face = (lo, hi, dl, dh, ya, yb) => axis === 'u' ? C.box(at + sg * dl, ya, lo, at + sg * dh, yb, hi) : C.box(lo, ya, at + sg * dl, hi, yb, at + sg * dh);
  if (o.ground !== false) { g.mat(o.groundMat || 'felt', o.ground || '#a88a62'); face(a0, a1, 0, d0, y0, y1); s.flush({ tier: 's' }); g.mat('wood', o.frame || LV.ink); face(a0 - 0.05, a1 + 0.05, 0, d0 + 0.012, y1, y1 + 0.06); face(a0 - 0.05, a1 + 0.05, 0, d0 + 0.012, y0 - 0.06, y0); s.flush({ tier: 's' }); }
  const cols = o.cols || ['#f4efe2', '#fbf8ee', '#e8f0e4', '#f6e8c8', '#e4ecf2', '#f2dccc', '#ffffff', '#efe6c8'];
  const n = o.n || Math.round((a1 - a0) * (y1 - y0) * 3.2), pins = [];
  for (let i = 0; i < n; i++) {
    const w = r.f(0.18, 0.42), h = r.f(0.22, 0.4), a = r.f(a0 + 0.04, a1 - 0.04 - w), y = r.f(y0 + 0.05, y1 - 0.05 - h), d = d0 + 0.002 + (i % 7) * 0.0015;
    g.mat('paper', cols[r.i(0, cols.length - 1)]); face(a, a + w, d, d + 0.002, y, y + h);
    if (r.chance(0.55)) { g.mat('paper', shadeHex(cols[r.i(0, cols.length - 1)], 0.8)); face(a + 0.03, a + w * r.f(0.5, 0.9), d + 0.002, d + 0.0035, y + h - 0.07, y + h - 0.045); }
    pins.push([a + w / 2, y + h - 0.03, d + 0.004]);
    if (i % 12 === 11) s.flush({ tier: 'd' });
  }
  s.flush({ tier: 'd' });
  g.mat('cast', LV.brass, { rough: -0.3 });
  for (const p of pins) face(p[0] - 0.008, p[0] + 0.008, p[2], p[2] + 0.008, p[1] - 0.008, p[1] + 0.008);
  s.flush({ tier: 'd' });
}

// Chalk writing drawn as strokes on a face (no sign needed): n lines from a0 to a1 at the top y, on a face as papers().
const SH1 = { nu: 1, nv: 1 };
export function scrawl(C, axis, at, a0, a1, y, d, sg, n, o = {}) {
  const { g, s } = C, r = new Rng((C.lot.seed ^ (o.salt || 31)) >>> 0), lh = o.lh || 0.075;
  g.mat('plain', o.ink || '#ece8dc', { emissive: o.glow || 0 });
  for (let k = 0; k < n; k++) {
    let a = a0; const yy = y - k * lh, end = a1 - r.f(0, (a1 - a0) * 0.35);
    while (a < end) {
      const len = r.f(0.03, 0.11), h = r.f(0.012, 0.026), b = Math.min(end, a + len);
      const w0 = at + sg * (d + 0.003);
      if (axis === 'u') C.sheet([w0, yy, a], [w0, yy, b], [w0, yy + h, b], [w0, yy + h, a], SH1);
      else C.sheet([a, yy, w0], [b, yy, w0], [b, yy + h, w0], [a, yy + h, w0], SH1);
      a = b + r.f(0.01, 0.035);
    }
  }
  s.flush({ tier: 'd' });
}

// Eating at a centre: the save key the shared halls use, the count, the event the drum's story listens for.
export function eatAt(gm, C, toastLine) {
  const info = C.info, key = 'hall:' + info.key, first = !gm.flags[key];
  sfx(gm, 'lid-up', { vol: 0.5 });
  if (first) {
    gm.flags[key] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1;
    const n = gm.flags.halls_eaten, word = n === 1 ? (WORDS.centre || 'Common') : (WORDS.centres || 'Commons');
    note(gm, toastLine + ' ' + n + ' ' + word + ' so far.', 'gain');
    if (gm.events) gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: info.dish[0], n });
    persist(gm);
  } else note(gm, toastLine);
  return first;
}

// The zone over the whole lot.
export function zone(C, o) {
  const { s, lot, info } = C;
  s.zoneBox({ id: lot.id, place: o.place, box: [lot.x0, -0.5, lot.z0, lot.x1, FH, lot.z1], name: o.name || info.hall, sub: o.sub, ambience: o.ambience || 'hall', reverb: o.reverb || 'tile', cell: info.key, env: o.env });
}

// Walkways: along the front inside the bays, in through every bay, and along an aisle at q = aisle.
export function walkways(C, bays, front, aisle, u1) {
  const pts = []; for (let u = 1.2; u <= u1; u += 3) pts.push([u, front]);
  C.path(pts, { width: 1.3 });
  for (const b of bays) C.path([[b.um, -0.8], [b.um, 0.6], [b.um, front]], { width: 1.4 });
  if (aisle) { const ps = []; for (let u = 1.2; u <= u1; u += 3) ps.push([u, aisle]); C.path(ps, { width: 1.1 }); C.path([[1.2, front], [1.2, aisle]]); C.path([[ps[ps.length - 1][0], front], [ps[ps.length - 1][0], aisle]]); }
}

// With ?citylog: triangles, lights and working time for one centre (time spent waiting for frames left out).
export function meter(C, key, tick) {
  const { s, game, lot } = C, on = !!(game && game.params && game.params.citylog);
  if (!on) return { tick, part() {}, done() {} };
  let tris = 0, work = 0, last = 0, t0 = performance.now(); const parts = []; const l0 = s.lights.length, proto = Object.getPrototypeOf(s);
  s.flush = function (o) { tris += this.g.buf.ni / 3; return proto.flush.call(this, o); };
  return {
    tick: async () => { work += performance.now() - t0; await tick(); t0 = performance.now(); },
    part(n) { parts.push(n + ' ' + ((tris - last) / 1000).toFixed(1) + 'k'); last = tris; },
    done(extra) { work += performance.now() - t0; delete s.flush; console.log('[lovage-centre] ' + lot.id + ' ' + key + ' (' + C.rid + ', ' + C.W.toFixed(0) + ' m)' + (extra ? ' ' + extra : '') + ': ' + Math.round(tris) + ' triangles, ' + (s.lights.length - l0) + ' lights, ' + work.toFixed(1) + ' ms' + (parts.length ? ' · ' + parts.join(' ') : '')); },
  };
}
