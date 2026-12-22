// Squall's centres: the kit the Mill Room and the Long Bath share (content/drums/squall.md, section 5).
// A centre stands where Chervil's hall stands: the long lot (56 to 84 m by 13.5) open to the court along part of its
// front, with the plan's kitchen box behind the back wall. Everything here is drawn in (u, q): u runs along the lot from
// its court end (u = 0 is the end nearest the court, whichever way the plan mirrored the block), q inward from the front
// (q = D is the back wall). A local angle `a` faces (sin a, cos a) in (u, q): a = 0 faces the back wall, a = PI the court,
// a = PI / 2 faces down the room (+u).
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { local } from '../../places/lots_halls_kit.js';
import { say, note } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { deckRadius } from '../../core/drum.js';

// The design's palette (section 2), for what the design fixes whatever the region.
export const SQ = {
  salt: '#eef1ec', fog: '#c9d0cf', slate: '#4a5a63', shingle: '#a39e93', glass: '#9fd0d6', harbour: '#2d5f70', deep: '#13212a',
  zinc: '#8f9a9c', rope: '#c8a878', coral: '#d9643f', kelp: '#5b5a3a', keep: '#2f72b3', yellow: '#f2c21b', black: '#1f1f1d',
  chalk: '#e8ebe4', board: '#22292c',
};
export const T = 0.2, FH = 3.4;
export const REGION_IDS = ['shore', 'calms', 'walks', 'rows', 'quays', 'plots'];

// ---------------------------------------------------------------------------------------------------------------
// small things
// ---------------------------------------------------------------------------------------------------------------
// one of a list by a seed and a salt, so two choices in one block do not move together
export function pick(seed, salt, list) { const r = new Rng(((seed >>> 0) ^ Math.imul(salt + 11, 0x9e3779b1)) >>> 0); r.next(); return list[Math.floor(r.next() * list.length) % list.length]; }
export function rngOf(seed, salt) { return new Rng(((seed >>> 0) ^ Math.imul(salt + 7, 0x85ebca6b)) >>> 0); }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function hhmm(h) { const m = Math.round(((h % 24) + 24) % 24 * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
export function regionId(info) { const id = info.regionId || (info.region && info.region.id); return REGION_IDS.indexOf(id) >= 0 ? id : 'rows'; }
export function found(gm, id) { if (gm.journal && gm.journal.find) gm.journal.find(id); }
export function custom(gm, term) { if (gm.journal && gm.journal.custom) gm.journal.custom(term); }
export function tally(gm, key) { return (gm.flags && gm.flags[key]) || 0; }
export function bump(gm, key, by) { if (!gm.flags) return 0; gm.flags[key] = (gm.flags[key] || 0) + (by === undefined ? 1 : by); persist(gm); return gm.flags[key]; }
export function persist(gm) { if (gm.story && gm.story.persist) gm.story.persist(); }
export function subtitle(gm, text, dur) { if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(null, text, dur || 6); else note(gm, text); }
// the deck's floor speed round the axis (m/s), and the weight of a swimmer at u m/s round the drum: 2u/V more spinward
export function deckV(info) { return 0.0572 * deckRadius(info.d0 || 16); }
export function heavyPct(info, u) { return 200 * u / deckV(info); }
// the day's name on Squall's calendar
export function dayName(game) { try { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Monday'; } catch (e) { return 'Monday'; } }
export function lineFill(line, V) { return line.replace(/\{(\w+)\}/g, (m, k) => (V[k] !== undefined ? V[k] : m)); }

// ---------------------------------------------------------------------------------------------------------------
// The centre as its builder knows it.
// ---------------------------------------------------------------------------------------------------------------
export function centre(s, lot, plan, game) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D;
  const region = info.region || null, rid = regionId(info), look = (region && region.look) || {};
  const cs = lot.courtSpan || [L.o.a0, L.o.a0 + Math.min(20, W)];
  const ca = L.o.alongX ? [cs[0] - lot.x0, cs[1] - lot.x0] : [cs[0] - lot.z0, cs[1] - lot.z0];
  const c0 = Math.max(0, Math.min(ca[0], ca[1])), c1 = Math.min(W, Math.max(ca[0], ca[1]));
  const courtLo = (c0 + c1) / 2 < W / 2, dir = courtLo ? 1 : -1;
  const P = (u) => (courtLo ? u : W - u), A = (a) => (courtLo ? a : -a);
  const uC = [courtLo ? c0 : W - c1, courtLo ? c1 : W - c0];
  let kp = null;
  if (lot.kitchen) {
    const a = L.inv(lot.kitchen.x0, lot.kitchen.z0), b = L.inv(lot.kitchen.x1, lot.kitchen.z1);
    kp = { p0: Math.max(0, Math.min(a[0], b[0])), p1: Math.min(W, Math.max(a[0], b[0])), q0: D, q1: Math.max(a[1], b[1]) };
    if (kp.p1 - kp.p0 < 10 || kp.q1 - kp.q0 < 4) kp = null;
  }
  const kU = kp ? [Math.min(P(kp.p0), P(kp.p1)), Math.max(P(kp.p0), P(kp.p1))] : null;
  const hr = game.clock ? game.clock.hours : 13, day = game.clock ? game.clock.day : 1;
  const shops = look.shop || [], fins = look.fin || [], courts = look.court || [];
  const shop = shops.length ? shops[info.style % shops.length] : { wall: SQ.salt, dado: SQ.slate, frame: SQ.harbour, plinth: SQ.slate, floor: ['terrazzo', '#b8b2a6'], awning: [SQ.harbour, SQ.salt], sign: [SQ.glass, SQ.deep, SQ.harbour] };
  const fin = fins.length ? fins[(info.style + 1) % fins.length] : { tint: SQ.salt, trim: SQ.slate, door: SQ.harbour };
  const court = courts.length ? courts[info.style % courts.length] : { band: SQ.slate, runner: SQ.harbour, rail: SQ.slate };
  const street = look.street || {};
  const C = {
    s, g, L, lot, plan, info, game, r: new Rng(lot.seed), rid, look, W, D, dir, courtLo, P, A, uC, kp, kU, hr, day,
    salt: lot.seed % 97, shop, fin, court, street,
    felt: (look.felt && look.felt.length ? look.felt : [SQ.harbour, SQ.slate, SQ.fog]).slice(),
    clip: L.clip(0, -1.7, 0, W, FH + 0.1, D, 0.05),
    deckV: deckV(info), alongX: L.o.alongX,
  };
  // which way +u runs in the drum: +1 spinward, -1 anti, 0 along the axis
  {
    const a = L.P(P(0), 1), b = L.P(P(1), 1);
    C.uSpin = L.o.alongX ? (b[0] > a[0] ? 1 : -1) : 0;
  }
  const mn = Math.min, mx = Math.max;
  C.box = (u0, y0, q0, u1, y1, q1, o) => L.box(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.solid = (u0, y0, q0, u1, y1, q1, o) => L.solid(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.block = (u0, y0, q0, u1, y1, q1, mat, tint, o) => L.block(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, mat, tint, o);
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
  C.lamp = (kind, u, y, q, o) => L.lamp(kind, P(u), y, q, Object.assign({}, o, o && o.face ? { face: [o.face[0] * dir, o.face[1]] } : {}, o && o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}));
  C.light = (o) => L.light(Object.assign({}, o, { at: [P(o.at[0]), o.at[1], o.at[2]] }, o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : {}, o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : {}));
  C.glowBox = (u0, y0, q0, u1, y1, q1, o) => L.glowBox(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, o);
  C.cl = (u0, y0, q0, u1, y1, q1, pad) => L.clip(mn(P(u0), P(u1)), y0, q0, mx(P(u0), P(u1)), y1, q1, pad);
  C.loop = (name, u, y, q, o) => L.loop(name, P(u), y, q, o);
  C.sfx = (gm, name, u, y, q, o) => L.sfx(gm, name, P(u), y, q, o);
  C.xz = (u, q) => L.P(P(u), q);
  C.pt = (u, y, q) => L.pt(P(u), y, q);
  C.yaw = (a) => L.yaw(A(a));
  C.where = (gm) => { const w = L.where(gm); return w ? [P(w[0]), w[1]] : null; };
  C.floor = (u0, q0, u1, q1, y, mat, tint, o) => L.floor(mn(P(u0), P(u1)), q0, mx(P(u0), P(u1)), q1, y, mat, tint, o);
  C.ceiling = (u0, q0, u1, q1, y, mat, tint, o) => L.ceiling(mn(P(u0), P(u1)), q0, mx(P(u0), P(u1)), q1, y, mat, tint, o);
  C.glass = (u0, y0, q0, u1, y1, q1, o) => { const b = L.B(mn(P(u0), P(u1)), q0, mx(P(u0), P(u1)), q1); s.glass(b[0], y0, b[1], b[2], y1, b[3], o); };
  // a wall along u at q from u0 to u1, its openings given in u from u0
  C.wallU = (q, u0, u1, y0, h, o) => {
    const pa = mn(P(u0), P(u1)), pb = mx(P(u0), P(u1));
    const ops = ((o && o.openings) || []).map((op) => { const x0 = mn(P(u0 + op.at), P(u0 + op.at + op.w)); return Object.assign({}, op, { at: x0 - pa }); });
    L.wallP(q, pa, pb, y0, h, Object.assign({}, o, { openings: ops }));
  };
  C.wallQ = (u, q0, q1, y0, h, o) => L.wallQ(P(u), q0, q1, y0, h, o);
  // the player sits at (u, y, q) facing local angle a
  // (key names the seat, so a prompt can say "get up"; pitch tilts the view)
  C.sit = (gm, u, y, q, a, eye, key, pitch) => {
    const pl = gm.player; if (!pl || !pl.sit) return false;
    if (pl.seat) pl.stand();
    const c = C.xz(u, q); pl.sit({ x: c[0], y, z: c[1], yaw: L.yaw(A(a)), eye, lot: key || lot.id + ':seat' });
    pl.yaw = L.pyaw(A(a)); pl.pitch = pitch || 0; return true;
  };
  C.seated = (gm, key) => { const pl = gm.player; return !!(pl && pl.seat && (key ? pl.seat.lot === key : typeof pl.seat.lot === 'string' && pl.seat.lot.indexOf(lot.id + ':') === 0)); };
  const dish = info.dish || ['broth with sea lettuce', 'Green, salty, and gone by one.'];
  C.V = { block: info.name, hall: info.hall, minder: info.cook || 'the minder', first: (info.cook || 'the minder').split(' ')[0], dish: dish[0], Dish: cap(dish[0]), line: dish[1], DISH: dish[0].toUpperCase(), avenue: info.avenue, street: info.street };
  C.F = (line) => lineFill(line, C.V);
  C.pick = (salt, list) => pick(lot.seed, salt, list);
  C.zone = (u0, u1, o) => {
    const b = L.B(mn(P(u0), P(u1)), o.q0 || 0, mx(P(u0), P(u1)), o.q1 === undefined ? D : o.q1);
    s.zoneBox({ id: lot.id + (o.id ? ':' + o.id : ''), place: o.place, box: [b[0], o.y0 === undefined ? -0.5 : o.y0, b[1], b[2], o.y1 || FH, b[3]], name: o.name || info.hall, sub: o.sub || info.name, ambience: o.bed || 'hall', reverb: o.reverb || 'hall', env: o.env, headroom: o.headroom, cell: info.key });
  };
  // for the test tools: window.__sqC['<cell>|<kind>'].view(game, u, q, tu, tq) stands the camera at (u, q) looking at (tu, tq)
  try {
    if (typeof window !== 'undefined') {
      const k = info.key + '|' + (lot.centre || lot.kind);
      (window.__sqC = window.__sqC || {})[k] = { W, D, kU, uC, rid, view(gm, u, q, tu, tq, pitch, y) { const a = C.xz(u, q), b = C.xz(tu, tq); gm.player.place(gm.player.frame, a[0], y || 0, a[1], Math.atan2(b[0] - a[0], -(b[1] - a[1])), pitch || -0.08); } };
    }
  } catch (e) { void e; }
  return C;
}

// ---------------------------------------------------------------------------------------------------------------
// A mesh of its own, drawn like a prop (at the origin, front toward +z), for what moves while the player watches: a
// swimmer down a lane, a robot arm turning, a crest crossing a tank. Returns { mesh, hide(b), at(x, y, z), turn(yaw) }
// in frame coordinates; place it with `pose(C, m, u, y, q, a)` in a centre's own coordinates.
// ---------------------------------------------------------------------------------------------------------------
export function moverAt(s, x, y, z, yaw, draw, o = {}) {
  const Wd = s.world, G = new Geo(new MeshBuf(512, 1024));
  draw(G);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(s.managed), Wd.mats.opaque);
  const origin = [x, y, z];
  Wd.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 2, far: o.far || 60, caster: false, scope: s });
  s.meshes.push(mesh);
  const u = mesh.userData;
  const m = {
    mesh, yaw: 0,
    hide(b) { u.hidden = !!b; },
    get hidden() { return !!u.hidden; },
    at(px, py, pz) { u.origin[0] = px; u.origin[1] = py; u.origin[2] = pz; },
    turn(a) { m.yaw = a; const e = mesh.matrixWorld.elements, c = Math.cos(a), sn = Math.sin(a); e[0] = c; e[8] = sn; e[2] = -sn; e[10] = c; },
    scale(k) { const e = mesh.matrixWorld.elements, c = Math.cos(m.yaw), sn = Math.sin(m.yaw); e[0] = c * k; e[8] = sn * k; e[2] = -sn * k; e[10] = c * k; },
  };
  m.turn(yaw || 0);
  if (o.hidden) m.hide(true);
  return m;
}
export function mover(C, u, y, q, a, draw, o) { const p = C.pt(u, y, q); return moverAt(C.s, p[0], p[1], p[2], C.yaw(a || 0), draw, o); }
export function pose(C, m, u, y, q, a) { if (!m) return; const p = C.pt(u, y, q); m.at(p[0], p[1], p[2]); if (a !== undefined) m.turn(C.yaw(a)); }

// Small sounds set off near the player now and then: o = { names, every: [a, b] seconds, vol, near, at: () => [u, y, q] }
export function scatter(C, o) {
  let wait = o.every[0] + Math.random() * (o.every[1] - o.every[0]);
  C.s.every((dt, gm) => {
    wait -= dt; if (wait > 0 || !gm || !gm.sfxAt) return;
    wait = o.every[0] + Math.random() * (o.every[1] - o.every[0]);
    const w = C.where(gm); if (!w) return;
    const p = o.at(); if (Math.hypot(w[0] - p[0], w[1] - p[2]) > (o.near || 16)) return;
    C.sfx(gm, o.names[Math.floor(Math.random() * o.names.length)], p[0], p[1], p[2], { vol: o.vol || 0.3 });
  });
}

// Work time (not counting the frames a tick waits), triangles and lights added, for the test tools:
// window.__sqCentres = [{ kind, ms, wall, tris, lights, ... }]
function trisOf(s) { let n = 0; if (s && s.chunks) for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
export function timer(tick, s) {
  const t0 = performance.now(), n0v = trisOf(s), l0 = s && s.lights ? s.lights.length : 0; let work = 0, last = t0;
  return {
    tick: async () => { work += performance.now() - last; if (tick) await tick(); last = performance.now(); },
    log(kind, extra) {
      work += performance.now() - last; last = performance.now();
      try { const w = typeof window !== 'undefined' ? window : null; if (w) (w.__sqCentres = w.__sqCentres || []).push(Object.assign({ kind, ms: Math.round(work), wall: Math.round(performance.now() - t0), tris: Math.round(trisOf(s) - n0v), lights: (s && s.lights ? s.lights.length : 0) - l0 }, extra || {})); } catch (e) { void e; }
    },
  };
}

// Strip lights over rows: rows [[u0, u1, q], ...] cut into pieces of at most `seg` metres, with their fittings.
export function strips(C, rows, o) {
  for (const rw of rows) {
    const len = rw[1] - rw[0]; if (len < 1) continue;
    const n = Math.max(1, Math.round(len / (o.seg || 28)));
    for (let i = 0; i < n; i++) { const a = rw[0] + len * i / n + 0.4, b = rw[0] + len * (i + 1) / n - 0.4; C.light({ at: [a, o.y || 2.6, rw[2]], to: [b, o.y || 2.6, rw[2]], type: 'tube', color: o.color, power: o.power || 2.4, range: o.range || 5.5, radius: 0.6, lamp: true, clip: o.clip || C.clip }); }
    if (o.fixture) {
      const y = (o.y || 2.6) + 0.06, q = rw[2], top = o.top || 3.3, lit = (o.power || 2.4) > 0.6;
      for (let u = rw[0] + 0.6; u + 1.5 <= rw[1]; u += o.fixture) {
        C.g.mat('brushed', o.body || SQ.zinc); C.box(u, y, q - 0.08, u + 1.5, y + 0.06, q + 0.08); C.box(u + 0.2, y + 0.06, q - 0.008, u + 0.21, top, q + 0.008); C.box(u + 1.29, y + 0.06, q - 0.008, u + 1.3, top, q + 0.008);
        C.g.mat('diffuser', o.glow || '#f4fbff', { emissive: lit ? 2.4 : 0.2, lamp: true }); C.box(u + 0.03, y - 0.012, q - 0.065, u + 1.47, y, q + 0.065, { faces: 'y' });
      }
      C.s.flush({ tier: 'd' });
    }
  }
}
