// The drums' room kit: what the later drums' own shops, rooms, large rooms and centres are built with.
//
//   drumLot('shop.cellar', { place: 'lovage-cellar', hours: [11, 23], front: 'glazed', floor: [...], wall: '#...', ... }, async (c) => { ... });
//
// The kit draws the shell (floor, ceiling, walls, the street front with its door and sign), keeps the hours, puts up a
// card when the place is shut and names the zone. The builder draws what makes the place itself.
//
// Coordinates are (u, y, q): u along the front, q inward from it, y up. The kit mirrors u by the lot's seed, so a plan
// written once is met both ways round; a builder never needs to know which. The door is near u = c.door. An angle `a`
// faces (sin a, cos a) in (u, q): 0 faces the back wall, Math.PI the street, Math.PI / 2 toward +u.
// Walls are named: 'back' (t runs along u), 'near' (u = 0, t runs along q) and 'far' (u = c.W, t runs along q).
import * as THREE from 'three';
import { Geo, MeshBuf } from '../world/meshbuilder.js';
import { registerLot, PALETTES } from '../city/lots.js';
import { local as marketLocal, meter, bigFront, windowsIn, tell, toast, choose, walkways } from '../places/lots_market_kit.js';
import { local as roomLocal, shell as roomShell, ceilingWorks } from '../places/lots_rooms_kit.js';
import { LOT_H } from '../city/plan.js';
import { FIN } from '../places/street_parts.js';
import { deckRadius } from '../core/drum.js';
import { registerMiddle } from '../city/court.js';
import { GIVEN, FAMILY } from '../core/content.js';
import { Rng, mixHex, shadeHex } from '../core/util.js';
import { furnish } from './roomkit_props.js';

export function hhmm(h) { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
export function within(h, a, b) { const x = ((h % 24) + 24) % 24, p = a % 24, q = b % 24; if (b - a >= 24) return true; return p <= q ? x >= p && x < q : x >= p || x < q; }
export function kays(v) { return (Math.round(v * 100) / 100).toFixed(2); }
// How far a thing let go h metres up lands anti of plumb, in metres, at radius r.
export function antiOf(h, r) { return Math.pow(2 * h, 1.5) / (3 * Math.sqrt(r)); }
export function capital(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
const lowerName = (t) => t.split(' ').map((w, i) => (i && /^(THE|OF|AND|FOR|A|AT|IN|TO)$/.test(w) ? w.toLowerCase() : w.charAt(0) + w.slice(1).toLowerCase())).join(' ');

// a value given for every region ({ any, dims, gilt }), or one for all
function forRegion(v, reg) { if (v && typeof v === 'object' && !Array.isArray(v) && ('any' in v || reg in v)) return reg in v ? v[reg] : v.any; return v; }

// ---------------------------------------------------------------------------------------------------------------
// The context a builder is handed
// ---------------------------------------------------------------------------------------------------------------
function context(s, lot, plan, game, L, mirrored) {
  const g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed ^ 0x51ed);
  const P = (u) => (mirrored ? W - u : u), A = (a) => (mirrored ? -a : a), dir = mirrored ? -1 : 1;
  const lo = Math.min, hi = Math.max;
  const c = {
    s, g, L, lot, plan, info, game, W, D, seed, r, reg: info.regionId || '', P, A, mirrored,
    hour: game.clock ? game.clock.hours : 13, day: game.clock ? game.clock.day : 1, radius: deckRadius(info.d0),
    pal: Object.assign({}, PALETTES[(info.style + (seed & 1)) % PALETTES.length]), mix: mixHex, shade: shadeHex,
  };
  c.g0 = info.g; c.round = !!L.o.alongX;            // whether u runs round the drum (else it lies along the axis)
  const flipFaces = (o) => { if (!mirrored || !o || typeof o.faces !== 'string') return o; return Object.assign({}, o, { faces: o.faces.replace(/[pP]/g, (m) => (m === 'p' ? 'P' : 'p')) }); };
  c.mat = (m, t, o) => g.mat(m, t, o);
  c.box = (u0, y0, q0, u1, y1, q1, o) => L.box(lo(P(u0), P(u1)), y0, lo(q0, q1), hi(P(u0), P(u1)), y1, hi(q0, q1), flipFaces(o));
  c.solid = (u0, y0, q0, u1, y1, q1, o) => L.solid(lo(P(u0), P(u1)), y0, lo(q0, q1), hi(P(u0), P(u1)), y1, hi(q0, q1), o);
  c.pt = (u, y, q) => L.pt(P(u), y, q);
  c.prop = (name, u, y, q, a, p, o) => L.prop(name, P(u), y, q, A(a || 0), p, o);
  c.spot = (type, u, y, q, a, tags) => L.spot(type, P(u), y, q, A(a || 0), { tags: [lot.use || lot.trade || lot.special || lot.centre || 'room', c.reg].concat(tags || []) });
  c.sign = (spec, u, y, q, d, o) => L.sign(spec, P(u), y, q, [d[0] * dir, d[1]], o);
  c.path = (pts, w) => L.path(pts.map((v) => [P(v[0]), v[1]]), { width: w || 1.0 });
  c.ways = (lines, w) => walkways({ path: (pts, o) => L.path(pts.map((v) => [P(v[0]), v[1]]), o) }, lines, w || 1.1);
  c.tube = (pts, rad, o) => L.tube(pts.map((v) => [P(v[0]), v[1], v[2]]), rad, o);
  c.cyl = (u, y, q, rad, h, o) => L.cyl(P(u), y, q, rad, h, o);
  c.lathe = (u, q, prof, o) => L.lathe(P(u), q, prof, o);
  c.ball = (u, y, q, ru, ry, rq, o) => L.ball(P(u), y, q, ru, ry === undefined ? ru : ry, rq === undefined ? ru : rq, o);
  c.sheet = (a, b, d, e, o) => L.sheet([P(a[0]), a[1], a[2]], [P(b[0]), b[1], b[2]], [P(d[0]), d[1], d[2]], [P(e[0]), e[1], e[2]], o);
  c.glass = (u0, y0, q0, u1, y1, q1, o) => { const a = L.P(P(u0), q0), b = L.P(P(u1), q1); return s.glass(a[0], y0, a[1], b[0], y1, b[1], o); };
  c.lamp = (kind, u, y, q, o) => L.lamp(kind, P(u), y, q, Object.assign({ clip: c.clip }, o, o && o.face ? { face: [o.face[0] * dir, o.face[1]] } : null, o && o.to ? { to: [P(o.to[0]), o.to[1], o.to[2]] } : null, o && o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : null));
  c.light = (o) => L.light(Object.assign({ clip: c.clip }, o, { at: [P(o.at[0]), o.at[1], o.at[2]] }, o.dir ? { dir: [o.dir[0] * dir, o.dir[1], o.dir[2]] } : null));
  c.sfx = (gm, name, u, y, q) => L.sfx(gm, name, P(u), y, q);
  c.loop = (name, u, y, q, o) => L.loop(name, P(u), y, q, o);
  // draw at a point, turned: fn draws at the origin with its front toward +z
  c.at = (u, y, q, a, fn) => { const v = L.pt(P(u), y, q); g.at(v[0], y, v[2], L.yaw(A(a || 0))); try { fn(g); } finally { g.pop(); } };
  // groups of drawing: big things, small things, things that cast no shadow
  c.furn = (fn) => s.furniture(fn); c.det = (fn) => s.detail(fn); c.deco = (fn) => s.deco(fn); c.struct = (fn) => s.structure(fn);
  c.pick = (salt, list) => { const x = new Rng((seed ^ Math.imul(salt + 13, 0x9e3779b1)) >>> 0); x.next(); return list[Math.floor(x.next() * list.length) % list.length]; };
  c.int = (salt, a, b) => { const x = new Rng((seed ^ Math.imul(salt + 41, 0x85ebca6b)) >>> 0); x.next(); return a + Math.floor(x.next() * (b - a + 1)); };
  c.someone = () => r.pick(GIVEN) + ' ' + r.pick(FAMILY);
  c.keeper = c.someone(); c.first = c.keeper.split(' ')[0];

  // ---- walls
  c.wt = 0.19;                                                       // how far a wall's drawn face stands in from the lot's edge
  c.wall = (name) => {
    const WT = c.wt, back = name === 'back', near = name === 'near';
    const pt = back ? (t, n) => [t, D - WT - n] : near ? (t, n) => [WT + n, t] : (t, n) => [W - WT - n, t];
    const out = back ? [0, -1] : near ? [1, 0] : [-1, 0], a = back ? Math.PI : near ? Math.PI / 2 : -Math.PI / 2;
    return { name, pt, out, a, len: back ? W : D, box: (t0, y0, n0, t1, y1, n1, o) => { const A0 = pt(t0, n0), B0 = pt(t1, n1); c.box(A0[0], y0, A0[1], B0[0], y1, B0[1], o); },
      solid: (t0, y0, n0, t1, y1, n1) => { const A0 = pt(t0, n0), B0 = pt(t1, n1); c.solid(A0[0], y0, A0[1], B0[0], y1, B0[1]); } };
  };
  // a framed board on a wall. o: { kind, frame, pal, glow, sub }
  c.board = (wall, t, y, w, h, title, lines, o = {}) => {
    const F = c.wall(wall), k = o.kind || 'board';
    c.struct(() => { g.mat('wood', o.frame || c.st.frame); F.box(t - w / 2 - 0.05, y - h / 2 - 0.05, 0, t + w / 2 + 0.05, y + h / 2 + 0.05, 0.035); g.mat('slate', o.slate || (k === 'notice' ? '#d9cfb8' : '#2b3435')); F.box(t - w / 2, y - h / 2, 0.03, t + w / 2, y + h / 2, 0.04); });
    const p = F.pt(t, 0.044); c.sign({ kind: k, title, lines, palette: o.pal }, p[0], y, p[1], F.out, { w, h, glow: o.glow === undefined ? 0.12 : o.glow, board: k === 'board' ? false : undefined });
    if (o.read !== false) { const v = F.pt(t, 0.8); c.read(v[0], y, v[1], o.r || 1.5, o.prompt || 'Read the ' + (k === 'notice' ? 'notice' : 'board'), o.who || title, o.say || [title + '.'].concat(lines.map((x) => x.replace('|', ': ')))); }
    return F;
  };
  // shelves against a wall, filled. fill: a kind of goods (below) or a list of kinds, a row each
  c.shelves = (wall, t0, t1, o = {}) => {
    const F = c.wall(wall), rows = o.rows || 4, y0 = o.y0 === undefined ? 0.12 : o.y0, h = o.h || 2.1, d = o.d || 0.36, wood = o.wood || c.st.wood, rh = (h - y0) / rows;
    c.furn(() => {
      g.mat('wood', wood); const n = Math.max(1, Math.round((t1 - t0) / 1.3));
      for (let k = 0; k <= n; k++) { const t = t0 + (t1 - t0) * k / n; F.box(t - 0.02, 0, 0, t + 0.02, h + 0.04, d); }
      for (let k = 0; k <= rows; k++) F.box(t0, y0 + k * rh - 0.025, 0, t1, y0 + k * rh, d);
      g.mat('wood', shadeHex(wood, 0.72)); F.box(t0, y0, 0, t1, h, 0.012);
    });
    if (o.fill) c.det(() => { for (let k = 0; k < rows; k++) { const f = Array.isArray(o.fill) ? o.fill[k % o.fill.length] : o.fill; if (f) c.goods(f, F, t0 + 0.06, t1 - 0.06, y0 + k * rh, rh - 0.05, d, o.tints || c.st.tints, k); } });
    F.solid(t0, 0, 0, t1, h, d);
    return F;
  };
  // a row of goods along a wall frame, or along a counter given as { box }
  c.goods = (kind, F, t0, t1, y, h, d, tints, row = 0) => {
    const R = new Rng((seed ^ Math.imul(row + 3, 0x27d4eb2f) ^ Math.round(t0 * 977)) >>> 0), tint = (k) => tints[(k + row) % tints.length];
    let t = t0, k = 0;
    while (t < t1 - 0.05) {
      let w = 0.1;
      if (kind === 'books') { w = R.f(0.025, 0.055); g.mat('leather', tint(R.i(0, 9))); F.box(t, y, d * 0.2, t + w - 0.003, y + Math.min(h, R.f(0.2, 0.32)), d * 0.85); }
      else if (kind === 'ledgers') { w = R.f(0.06, 0.09); g.mat('leather', tint(R.i(0, 9))); F.box(t, y, d * 0.12, t + w - 0.006, y + Math.min(h, 0.34), d * 0.92); g.mat('paper', '#e9dfc4'); F.box(t + 0.012, y + 0.2, d * 0.92, t + w - 0.018, y + 0.26, d * 0.925); }
      else if (kind === 'boxes') { w = R.f(0.22, 0.4); g.mat(R.chance(0.5) ? 'wood' : 'panel', tint(R.i(0, 9))); F.box(t, y, 0.04, t + w - 0.03, y + Math.min(h, R.f(0.16, 0.34)), d * 0.94, { bevel: 0.008 }); g.mat('paper', '#efe6cf'); F.box(t + w * 0.3, y + 0.05, d * 0.94, t + w * 0.62, y + 0.11, d * 0.945); }
      else if (kind === 'cloth') { w = R.f(0.26, 0.34); const n = R.i(2, 5); for (let j = 0; j < n; j++) { g.mat('weave', tint(R.i(0, 9))); F.box(t, y + j * 0.055, 0.04, t + w - 0.03, y + j * 0.055 + 0.05, d * 0.92, { bevel: 0.012 }); } }
      else if (kind === 'rolls') { w = 0.13; const v = F.pt(t + w / 2, d * 0.5); g.mat('weave', tint(k)); c.cyl(v[0], y, v[1], 0.055, Math.min(h, R.f(0.24, 0.4)), { segs: 9 }); }
      else if (kind === 'bottles') { w = 0.105; const v = F.pt(t + w / 2, d * 0.55), H = Math.min(h, 0.32); g.mat('glaze', tint(Math.floor(k / 4)), { rough: -0.35 }); c.lathe(v[0], v[1], [[0, y], [0.04, y], [0.042, y + H * 0.6], [0.016, y + H * 0.78], [0.016, y + H], [0, y + H]], { segs: 8 }); if (k % 2) { g.mat('paper', '#efe6cf'); c.cyl(v[0], y + H * 0.2, v[1], 0.0435, H * 0.22, { segs: 8 }); } }
      else if (kind === 'reels') { w = 0.24; const v = F.pt(t + w / 2, d * 0.5); g.mat('weave', tint(k)); c.cyl(v[0], y + 0.03, v[1], 0.09, Math.min(h, 0.2) - 0.06, { segs: 10 }); g.mat('wood', '#b08d5e'); c.cyl(v[0], y, v[1], 0.11, 0.03, { segs: 10 }); c.cyl(v[0], y + Math.min(h, 0.2) - 0.03, v[1], 0.11, 0.03, { segs: 10 }); }
      else if (kind === 'trays') { w = 0.5; g.mat('wood', '#a9825a'); F.box(t, y, 0.03, t + w - 0.04, y + 0.06, d * 0.95); g.mat('leafB', tint(k)); for (let j = 0; j < 4; j++) { const v = F.pt(t + 0.07 + j * 0.11, d * 0.5); g.card(...(() => { const z = c.pt(v[0], 0, v[1]); return [z[0], y + 0.05, z[2]]; })(), 0.17, Math.min(h, 0.16), j * 1.1, {}); } }
      else if (kind === 'shoes') { w = 0.26; for (const o2 of [0, 0.11]) { g.mat('leather', tint(k)); F.box(t + o2, y, d * 0.12, t + o2 + 0.09, y + 0.07, d * 0.95, { bevel: 0.02 }); F.box(t + o2, y + 0.07, d * 0.12, t + o2 + 0.09, y + Math.min(h, 0.15), d * 0.5, { bevel: 0.02 }); } }
      else { w = 0.2; const v = F.pt(t + w / 2, d * 0.5), H = Math.min(h, R.f(0.15, 0.3)); g.mat('glaze', tint(R.i(0, 9))); c.lathe(v[0], v[1], [[0, y], [0.065, y], [0.085, y + H * 0.35], [0.075, y + H * 0.8], [0.055, y + H * 0.86]], { segs: 10, capTop: false }); g.mat('glaze', tint(k + 2)); c.lathe(v[0], v[1], [[0.068, y + H * 0.86], [0.06, y + H * 0.93], [0.014, y + H], [0, y + H]], { segs: 10 }); }
      t += w; k++;
      if (R.chance(0.07)) t += R.f(0.05, 0.25);
    }
  };
  // a counter whose customers stand on the street side (a = Math.PI) unless turned
  c.counter = (u, q, w, o = {}) => { c.prop('counter', u, 0, q, o.a === undefined ? Math.PI : o.a, { w, d: o.d || 0.62, h: o.h || 0.95, body: o.body || c.st.body, top: o.top || c.st.top }, { noSpots: true }); };
  // a table with chairs round it: sides 'q' (both long sides) by default. seats: how many a side
  c.table = (u, q, w, d, o = {}) => {
    const seats = o.seats === undefined ? Math.max(1, Math.floor(w / 0.75)) : o.seats, wood = o.wood || c.st.wood;
    c.prop('table', u, 0, q, 0, o.round ? { round: true, w, h: o.h || 0.74, wood } : { w, d, h: o.h || 0.74, wood, legs: o.legs || 'trestle', top: o.top }, { noSpots: true });
    if (o.round) { for (let k = 0; k < seats; k++) { const a = k / seats * Math.PI * 2 + 0.4, x = u + Math.sin(a) * (w / 2 + 0.34), z = q + Math.cos(a) * (w / 2 + 0.34); c.chair(x, z, a + Math.PI, o); } return; }
    for (const sd of [-1, 1]) { if (o.side === 1 || o.side === -1 ? o.side !== sd : false) continue; for (let k = 0; k < seats; k++) c.chair(u - w / 2 + (k + 0.5) * w / seats, q + sd * (d / 2 + 0.28), sd < 0 ? 0 : Math.PI, o); }
  };
  c.chair = (u, q, a, o = {}) => { c.prop('chair', u, 0, q, a, { wood: o.chair || shadeHex(c.st.wood, 0.85), back: o.back || 'slat' }, { noSpots: true }); if (c.open && (o.fill === undefined || r.f(0, 1) < o.fill)) c.spot('sit', u, 0.46, q, a, o.tags); };
  c.bench = (u, q, a, w, o = {}) => { c.prop('bench', u, 0, q, a, { w: w || 1.6, back: o.back !== false, wood: o.wood || c.st.wood }, { noSpots: true }); if (c.open) for (let k = 0; k < Math.floor((w || 1.6) / 0.7); k++) { const t = -(w || 1.6) / 2 + 0.4 + k * 0.7; if (k % 2 === 0 || o.full) c.spot('sit', u + Math.cos(a) * t, 0.46, q - Math.sin(a) * t, a, o.tags); } };
  c.plant = (u, q, o = {}) => c.prop('plant', u, 0, q, 0, { kind: o.kind || ['broad', 'fern', 'fine'][r.i(0, 2)], size: o.size || 1.2, pot: o.pot || c.st.tints[r.i(0, c.st.tints.length - 1)], seed: r.i(0, 3) }, { noSpots: true });
  c.rug = (u, q, w, d, a, b) => c.prop('rug', u, 0, q, 0, { w, d, a: a || c.st.tints[0], b: b || '#e9dcc0' }, { noCollide: true });
  // small lidded things standing on a surface
  c.cups = (u0, u1, y, q, n) => { for (let k = 0; k < n; k++) c.prop(k % 3 === 2 ? 'bowl' : 'cup', u0 + (u1 - u0) * (n < 2 ? 0.5 : k / (n - 1)), y, q + (k % 2 ? 0.07 : -0.05), k, { glaze: c.st.tints[k % c.st.tints.length], lid: c.st.tints[(k + 2) % c.st.tints.length] }, { noCollide: true }); };
  // lamps on a grid
  c.lights = (kind, nu, nq, o = {}) => {
    const hung = kind === 'globe' || kind === 'lantern', drop = o.drop || Math.max(0.5, c.H * 0.2), y = o.y || (hung ? c.H - drop : c.H - 0.03);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nq; j++) { const u = W * (i + 0.5) / nu, q = 0.6 + (D - 0.8) * (j + 0.5) / nq, half = Math.min(2, W / nu * 0.35); c.lamp(kind, kind === 'strip' ? u - half : u, y, q, Object.assign({ K: c.st.K, range: Math.max(6, (W / nu) * 0.95) }, kind === 'strip' ? { to: [u + half, y, q] } : null, o, { drop, power: (o.power || 1) * (c.open || c.dimOnly ? 1 : 0.12) })); }
  };

  // ---- things to do
  c.act = (u, y, q, radius, prompt, onUse, o) => L.interact(Object.assign({ p: P(u), q, y, radius, prompt, onUse }, o));
  c.tell = (gm, who, lines) => tell(gm, who, lines); c.toast = toast; c.choose = choose;
  c.read = (u, y, q, radius, prompt, who, lines) => c.act(u, y, q, radius, prompt, (gm) => tell(gm, who, typeof lines === 'function' ? lines(gm) : lines));
  c.found = (gm, id) => { if (gm.journal && gm.journal.find) gm.journal.find(id); };
  c.custom = (gm, id) => { if (gm.journal && gm.journal.custom) gm.journal.custom(id); };
  const key = (k) => c.info.key + '.' + (lot.use || lot.trade || lot.special || lot.centre) + '.' + k;
  c.count = (k) => (game.flags && game.flags[key(k)]) || 0;
  c.bump = (k, by) => { if (!game.flags) return 0; game.flags[key(k)] = (game.flags[key(k)] || 0) + (by === undefined ? 1 : by); if (game.story && game.story.persist) game.story.persist(); return game.flags[key(k)]; };
  c.pay = (gm, kwh, what) => (!gm.wallet || !gm.wallet.spend ? true : gm.wallet.spend(kwh, what));
  // a person to talk to: asks are [label, lines or (gm) => ...]
  c.talk = (u, q, who, hello, asks, o = {}) => c.act(u, 1.4, q, o.r || 1.6, () => (c.open ? 'Talk to ' + who : 'Nobody is here'), async (gm) => {
    if (!c.open) return tell(gm, c.title, [c.shutLine]);
    const pick = await choose(gm, who, typeof hello === 'function' ? hello(gm) : hello, asks.map((a, i) => ({ label: a[0], value: i + 1, cost: a[2] })).concat([{ label: 'Thank you', value: 0 }]));
    if (!pick) return null;
    const a = asks[pick - 1]; if (typeof a[1] === 'function') return a[1](gm);
    return tell(gm, who, a[1]);
  });
  // something to buy, as one of a talk's asks: c.sell('A bun', 0.4, ['"Warm."'], { broke, sfx, done })
  c.sell = (label, kwh, lines, o = {}) => [label, (gm) => { if (!c.pay(gm, kwh, o.what || label)) return tell(gm, o.who || c.first, [o.broke || '"Not today, by the look of it. It will keep."']); const k = c.bump('sold ' + label); if (o.sfx) c.sfx(gm, o.sfx, o.at ? o.at[0] : W / 2, 1, o.at ? o.at[1] : D / 2); if (o.done) o.done(gm, k); return tell(gm, o.who || c.first, typeof lines === 'function' ? lines(k) : lines); }, kwh];
  // a person at a post, when the place is open
  c.staff = (type, u, q, a, tags) => { if (c.open) c.spot(type, u, 0, q, a, tags); };
  // a seat the player may take
  c.seat = (u, q, y, a, label, onSit) => c.act(u, y + 0.5, q, 1.0, (gm) => (gm.player.seat ? 'Stand up' : label), (gm) => {
    const pl = gm.player; if (pl.seat) { pl.stand(); return; } const v = c.pt(u, 0, q), yw = Math.PI - L.yaw(A(a)); pl.sit({ x: v[0], y, z: v[2], yaw: yw, eye: 1.12 }); pl.yaw = yw; if (onSit) onSit(gm);
  });

  // ---- things that move: a mesh of its own about a pivot. draw(H) with H.mat, H.box, H.cyl, H.tube, H.ball in (u, y, q)
  c.mover = (u, y, q, draw, o = {}) => {
    const W3 = s.world, b = c.pt(u, y, q), G = new Geo(new MeshBuf(256, 512)), at = (x, h, z) => { const v = c.pt(x, h, z); return [v[0] - b[0], v[1] - b[1], v[2] - b[2]]; };
    draw({ G, mat: (m, t, op) => G.mat(m, t, op), at,
      box(a0, y0, q0, a1, y1, q1, op) { const m = at(a0, y0, q0), n = at(a1, y1, q1); G.box(lo(m[0], n[0]), lo(m[1], n[1]), lo(m[2], n[2]), hi(m[0], n[0]), hi(m[1], n[1]), hi(m[2], n[2]), op); },
      tube(pts, rad, op) { G.tube(pts.map((v) => at(v[0], v[1], v[2])), rad, op); }, cyl(x, h, z, rad, hh, op) { const v = at(x, h, z); G.cyl(v[0], v[1], v[2], rad, hh, op); },
      ball(x, h, z, rad, op) { const v = at(x, h, z); G.ball(v[0], v[1], v[2], rad, rad, rad, op); } });
    if (!G.buf.ni) return null;
    const mesh = new THREE.Mesh(G.buf.toGeometry(), W3.mats.opaque), origin = b.slice(), e = mesh.matrixWorld.elements;
    W3.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 2, far: o.far || 60, caster: false, scope: s }); s.meshes.push(mesh);
    const axis = (d) => (Math.abs(d[0]) > Math.abs(d[1]) ? ['x', d[0] > 0 ? 1 : -1] : ['z', d[1] > 0 ? 1 : -1]), AU = axis(L.dirOf(dir, 0)), AQ = axis(L.dirOf(0, 1));
    const M = { mesh,
      to(x, h, z) { const v = c.pt(x, h, z); origin[0] = v[0]; origin[1] = v[1]; origin[2] = v[2]; },
      // turn about a level line along u or q, or (turn) about the upright
      spin(along, a) { const X = along === 'u' ? AU : AQ, t = a * X[1], C = Math.cos(t), S = Math.sin(t); if (X[0] === 'x') { e[0] = 1; e[1] = 0; e[2] = 0; e[4] = 0; e[5] = C; e[6] = S; e[8] = 0; e[9] = -S; e[10] = C; } else { e[0] = C; e[1] = S; e[2] = 0; e[4] = -S; e[5] = C; e[6] = 0; e[8] = 0; e[9] = 0; e[10] = 1; } },
      turn(a) { const C = Math.cos(a), S = Math.sin(a); e[0] = C; e[1] = 0; e[2] = -S; e[4] = 0; e[5] = 1; e[6] = 0; e[8] = S; e[9] = 0; e[10] = C; },
      hide(h) { mesh.userData.hidden = !!h; mesh.visible = !h; } };
    if (o.hidden) M.hide(true);
    return M;
  };
  // run fn(f, t) with f from 0 to 1 over secs, then done(). One at a time for each runner.
  c.runner = () => { let job = null; s.every((dt) => { if (!job) return; job.t += dt; const f = Math.min(1, job.t / job.secs); job.fn(f, job.t); if (f >= 1) { const d = job.done; job = null; if (d) d(); } }); return { get busy() { return !!job; }, go(secs, fn, done) { if (job) return false; job = { t: 0, secs, fn, done }; return true; } }; };
  c.every = (fn) => s.every(fn);
  // a centre's walkways: long lanes at each depth in qs from u0 to u1, joined at both ends and to every bay
  c.lanes = (qs, u0, u1) => {
    c.pathed = true; const lines = qs.map((q) => [[u0, q], [u1, q]]);
    if (qs.length > 1) for (const u of [u0, u1]) lines.push([[u, qs[0]], [u, qs[qs.length - 1]]]);
    for (const b of c.bays) if (b.um > u0 && b.um < u1) lines.push([[b.um, -0.7], [b.um, qs[0]]]);
    c.ways(lines, 1.2);
  };
  // the block's meal: a guest is fed once in each hall, and the journal hears of it
  c.eat = async (gm, who, first, again) => {
    const k = 'hall:' + info.key, eaten = gm.flags && gm.flags[k]; await tell(gm, who, eaten ? again : first); if (eaten || !gm.flags) return;
    gm.flags[k] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1; if (gm.audio) gm.sfx('lid-up', { vol: 0.5 });
    toast(gm, 'You lift the lid at ' + info.hall + '. ' + capital(c.dish[0]) + '.', 'gain');
    gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: c.dish[0], n: gm.flags.halls_eaten }); if (gm.story && gm.story.persist) gm.story.persist();
  };
  return c;
}

// the style a builder's helpers draw with, from the spec and the region's palette
function styleOf(c, spec) {
  const R = (v) => forRegion(v, c.reg), pal = c.pal;
  const wall = R(spec.wall) || pal.wall, dado = R(spec.dado) || pal.dado, frame = R(spec.frame) || pal.frame;
  const wood = R(spec.wood) || '#8a6240';
  return { wall, dado, dadoMat: R(spec.dadoMat) || 'paint', wallMat: R(spec.wallMat) || 'plaster', frame, wood, body: R(spec.body) || dado, top: R(spec.top) || mixHex(wood, '#f0e6d0', 0.25),
    floor: R(spec.floor) || pal.floor, ceil: R(spec.ceil) || ['paint', mixHex(wall, '#ffffff', 0.45)], K: R(spec.K) || 3200, tints: R(spec.tints) || [dado, wall, frame, pal.awning[0], pal.awning[1]], awning: R(spec.awning) || pal.awning, sign: R(spec.sign) || pal.sign };
}

// the floor, with a hole for each pool in the list [[u0, q0, u1, q1], ...]
function floorWith(c, L, W, q0, D, st, pools) {
  if (!pools || !pools.length) { L.floor(0, q0, W, D, 0, st.floor[0], st.floor[1]); return; }
  const cut = (lo, hi, i) => [...new Set([lo, hi].concat(...pools.map((p) => [p[i], p[i + 2]])))].filter((v) => v >= lo && v <= hi).sort((a, b) => a - b), us = cut(0, W, 0), qs = cut(q0, D, 1);
  for (let j = 0; j + 1 < qs.length; j++) { let from = null; const qm = (qs[j] + qs[j + 1]) / 2; for (let i = 0; i < us.length; i++) { const um = i + 1 < us.length ? (us[i] + us[i + 1]) / 2 : -1, wet = um < 0 || pools.some((p) => um > p[0] && um < p[2] && qm > p[1] && qm < p[3]); if (!wet) { if (from === null) from = us[i]; } else if (from !== null) { const a = c.P(from), b = c.P(us[i]); L.floor(Math.min(a, b), qs[j], Math.max(a, b), qs[j + 1], 0, st.floor[0], st.floor[1]); from = null; } } }
}

// ---------------------------------------------------------------------------------------------------------------
// A shop, a block's room or a large room
// ---------------------------------------------------------------------------------------------------------------
// spec: { place, hours ([from, to], to past 24 for the small hours; none: always open), shut (the line on the card), title,
//   front: 'glazed' | 'house', H (inside height), floor, wall, wallMat, dado, dadoMat, frame, wood, body, top, ceil, tints, awning, sign, K
//   (any of them by region: { any, <region id> }), glow, ambience, reverb, sub, names ([[NAME, sub], ...] by seed), dimOnly, works }
export function drumLot(key, spec, build) {
  registerLot(key, async (s, lot, plan, game, tick) => {
    const T0 = meter(s, game, key + ' ' + lot.id, tick), T = async () => { await T0(); };
    try {
      const big = lot.kind === 'special', L = marketLocal(s, lot), seed = lot.seed >>> 0, mirrored = ((seed >>> 2) & 1) === 1;
      const c = context(s, lot, plan, game, L, mirrored), info = c.info, H = c.H = spec.H || 3.15, R = (v) => forRegion(v, c.reg);
      c.tick = T; const st = c.st = styleOf(c, spec), hrs = R(spec.hours);
      c.open = !hrs || within(c.hour, hrs[0], hrs[1]); c.hours = hrs; c.dimOnly = !!spec.dimOnly;
      if (spec.names) { const nm = c.pick(3, R(spec.names)); lot.name = nm[0]; lot.sub = nm[1]; }
      if (!lot.name) lot.name = (spec.title || key.split('.')[1]).toUpperCase();
      c.title = spec.title || lowerName(lot.name);
      c.shutLine = spec.shut || 'Shut till ' + (hrs ? hhmm(hrs[0]) : 'later') + '.';
      c.clip = L.clip(0, -0.1, 0, c.W, H + 0.1, c.D);
      const wall = { tint: st.wall, mat: st.wallMat, dado: { h: 1.05, mat: st.dadoMat, tint: st.dado }, skirt: shadeHex(st.dado, 0.6) };
      const gl = Object.assign({ sky: '#fff0da', ground: st.floor[1], power: 0.4 }, R(spec.glow)); if (!c.open && !spec.dimOnly) gl.power *= 0.3;
      const fascia = { kind: 'fascia', text: lot.name, sub: lot.sub || R(spec.sub), palette: st.sign };
      if (big) {
        const dw = 2.4, dp = c.door = spec.door === 'mid' ? c.W / 2 : Math.min(c.W * 0.3, 7), p0 = c.P(dp) - dw / 2;
        const wins = spec.blind ? [] : windowsIn(0.8, p0 - 0.6, 1.7, 1.2).concat(windowsIn(p0 + dw + 0.6, c.W - 0.8, 1.7, 1.2));
        await bigFront(L, lot, { door: [p0, dw, 2.6], wins, sill: 0.8, top: 2.45, fin: Object.assign({}, FIN[(info.style + 1) % FIN.length]), frame: st.frame, inner: wall, hInner: H, fascia, fasciaW: Math.min(4.6, c.W * 0.2) }, T);
        c.pools = spec.pools ? spec.pools(c) : null; floorWith(c, L, c.W, 0.27, c.D, st, c.pools); L.ceiling(0, 0.27, c.W, c.D, H, st.ceil[0], st.ceil[1]);
        L.wallQ(0.08, 0.27, c.D, 0, H, wall); L.wallQ(c.W - 0.08, 0.27, c.D, 0, H, wall); L.wallP(c.D - 0.08, 0, c.W, 0, H, wall);
        c.glow = L.glowBox(0, 0, 0.27, c.W, H, c.D, gl);       // a room may change its own glow while it stands (the Drab's white minute)
        if (spec.works !== false) beams(c, H, st);
      } else {
        const RL = roomLocal(s, lot, T), dp = c.door = c.W > 11 ? 2.4 : 1.6, wq = dp + 1.5;
        const wins = []; for (let u = wq; u + 1.8 < c.W - 0.5 && wins.length < 4; u += 2.6) wins.push({ p: c.mirrored ? c.W - u - 1.8 : u, w: 1.8 });
        await roomShell(RL, info, { H, floor: st.floor, ceil: st.ceil, wall, glow: gl,
          front: { style: spec.front || (lot.kind === 'shop' ? 'glazed' : 'house'), door: { p: c.P(dp), w: 1.2 }, windows: spec.blind ? [] : wins, sign: { palette: st.sign, w: Math.min(3.4, c.W - 1.6) }, frame: st.frame, plinth: st.dado, awning: lot.onCourt ? undefined : st.awning, doorTint: st.frame } });
        if (spec.works !== false) ceilingWorks(RL, H, { beam: mixHex(st.wood, st.wall, 0.3), duct: mixHex('#a9a49a', st.wall, 0.4), side: seed & 8 ? 'hi' : 'lo', beamD: 0.12 });
      }
      await T(); T0.lap('shell');
      furnish(c); await build(c);
      await T(); T0.lap('built');
      if (!c.open && hrs) {
        c.det(() => { c.mat('paper', '#efe6cf'); c.box(c.door - 0.16, 1.4, 0.34, c.door + 0.16, 1.62, 0.35); });
        c.act(c.door, 1.5, -0.4, 1.4, 'Read the card on the door', (gm) => tell(gm, 'The card', [c.shutLine, 'Open ' + hhmm(hrs[0]) + ' to ' + hhmm(hrs[1]) + '.']));
      }
      if (!c.pathed) c.path([[c.door, -0.6], [c.door, 1.3], [Math.min(c.W - 1.2, c.door + 1.2), Math.min(c.D - 2, c.D * 0.4)]], 1.1);
      const sub = R(spec.line) || (hrs ? (c.open ? 'open till ' + hhmm(hrs[1]) : 'shut till ' + hhmm(hrs[0])) : lot.sub || '');
      s.zoneBox({ id: lot.id, place: R(spec.place), box: [lot.x0, -0.5, lot.z0, lot.x1, Math.max(H, LOT_H), lot.z1], name: c.title, sub: info.name + (sub ? ' · ' + sub : ''), ambience: c.open ? spec.ambience || 'shop' : 'quiet', reverb: spec.reverb || 'room', cell: info.key, trade: lot.trade, headroom: H - 0.3 });
    } finally { T0.done(); }
  });
}
// beams across a large room, posts to carry them, and a duct: nothing here is a bare box
function beams(c, H, st) {
  const n = Math.max(2, Math.round(c.D / 6)), tint = mixHex(st.wood, st.wall, 0.35);
  c.struct(() => { c.mat('wood', tint); for (let k = 1; k < n; k++) c.box(0.17, H - 0.26, c.D * k / n - 0.12, c.W - 0.17, H, c.D * k / n + 0.12); });
  c.deco(() => { c.mat('brushed', mixHex('#a9a49a', st.wall, 0.35)); c.tube([[c.W - 1.1, H - 0.5, 0.6], [c.W - 1.1, H - 0.5, c.D - 0.3]], 0.2, { segs: 10, caps: false }); c.mat('cast', '#b07a45', { rough: -0.1 }); c.tube([[0.6, H - 0.4, 0.6], [0.6, H - 0.4, c.D - 0.3]], 0.05, { segs: 8, caps: false }); });
}

// ---------------------------------------------------------------------------------------------------------------
// A centre: the long lot at the court's front, open to the court in bays. u = 0 is the end nearest the court.
// ---------------------------------------------------------------------------------------------------------------
// c.bays: the openings onto the court, [{ u0, u1, um }]. c.uC: the part of the front that is on the court.
export function drumCentre(key, spec, build) {
  registerLot('centre.' + key, async (s, lot, plan, game, tick) => {
    const T0 = meter(s, game, key + ' ' + lot.id, tick), T = async () => { await T0(); };
    try {
      const L = marketLocal(s, lot), cs = lot.courtSpan || [L.o.a0, L.o.a0 + 20], off = L.o.alongX ? lot.x0 : lot.z0;
      const c0 = Math.max(0, Math.min(cs[0], cs[1]) - off), c1 = Math.min(L.W, Math.max(cs[0], cs[1]) - off), mirrored = (c0 + c1) / 2 > L.W / 2;
      const c = context(s, lot, plan, game, L, mirrored), info = c.info, H = c.H = spec.H || 3.3, R = (v) => forRegion(v, c.reg), W = c.W, D = c.D;
      c.tick = T; const st = c.st = styleOf(c, spec), hrs = R(spec.hours); c.hours = hrs; c.open = !hrs || within(c.hour, hrs[0], hrs[1]); c.dimOnly = true;
      c.wt = 0.22; c.title = info.hall; c.cook = info.cook || c.keeper; c.cookFirst = c.cook.split(' ')[0]; c.dish = info.dish || ['the day\'s pot', 'Whatever the Mill sent up.']; c.shutLine = 'The hall is shut till ' + (hrs ? hhmm(hrs[0]) : 'morning') + '.';
      c.clip = L.clip(0, -0.1, 0, W, H + 0.1, D);
      c.uC = mirrored ? [W - c1, W - c0] : [c0, c1];
      const ua = c.uC[0] + 0.5, ub = c.uC[1] - 0.5, bw = spec.bay || 3.3, gap = 0.85, n = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / n - gap;
      c.bays = []; for (let i = 0; i < n; i++) { const u0 = ua + i * (w + gap); c.bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
      const wo = { tint: st.wall, mat: st.wallMat, dado: { h: 1.1, mat: st.dadoMat, tint: st.dado }, skirt: shadeHex(st.dado, 0.6) };
      c.pools = spec.pools ? spec.pools(c) : null; floorWith(c, L, W, 0, D, st, c.pools); L.ceiling(0, 0, W, D, H, st.ceil[0], st.ceil[1]);
      L.wallP(0.1, 0, W, 0, Math.max(H, 3.4), Object.assign({ t: 0.2 }, wo, { openings: c.bays.map((b) => ({ at: Math.min(c.P(b.u0), c.P(b.u1)), w: b.u1 - b.u0, h: 2.65 })) }));
      L.wallP(D - 0.1, 0, W, 0, H, Object.assign({ t: 0.2 }, wo)); L.wallQ(0.1, 0.2, D - 0.2, 0, H, Object.assign({ t: 0.2 }, wo)); L.wallQ(W - 0.1, 0.2, D - 0.2, 0, H, Object.assign({ t: 0.2 }, wo));
      L.glowBox(0, 0, 0, W, H, D, Object.assign({ sky: '#fff0da', ground: st.floor[1], power: c.open ? 0.48 : 0.2 }, R(spec.glow)));
      await T();
      // posts and a lintel to the court, the name over the middle bay, beams overhead
      c.struct(() => {
        c.mat('wood', st.frame); for (const b of c.bays) { for (const u of [b.u0, b.u1]) c.box(u - 0.09, 0, -0.06, u + 0.09, 2.7, 0.26); c.box(b.u0 - 0.09, 2.62, -0.06, b.u1 + 0.09, 2.78, 0.26); }
        c.mat('wood', mixHex(st.wood, st.wall, 0.25)); for (let u = 4.2; u < W - 1; u += 4.2) c.box(u - 0.1, H - 0.2, 0.2, u + 0.1, H, D - 0.2);
      });
      const mid = c.bays[Math.floor(c.bays.length / 2)];
      c.sign({ kind: 'fascia', text: info.hall.toUpperCase(), sub: R(spec.sub), palette: st.sign }, mid.um, 3.02, -0.08, [0, -1], { w: 4.2, h: 0.42, glow: 0.9 });
      await T(); T0.lap('shell');
      furnish(c); await build(c);
      await T(); T0.lap('built');
      if (!c.pathed) c.lanes([1.4], 1, W - 1);
      s.zoneBox({ id: lot.id, place: R(spec.place), box: [lot.x0, -0.5, lot.z0, lot.x1, Math.max(H, 3.4), lot.z1], name: info.hall, sub: info.name + ' · ' + (c.open ? R(spec.line) || info.dish[0] : 'shut till ' + hhmm(hrs[0])), ambience: spec.ambience || 'hall', reverb: spec.reverb || 'hall', cell: info.key, headroom: H - 0.3 });
    } finally { T0.done(); }
  });
}

// ---------------------------------------------------------------------------------------------------------------
// A court's middle: the same context, laid over the square inside the court's walkways, u with x and q with z.
// ---------------------------------------------------------------------------------------------------------------
// c.cu, c.cq: the crossing. c.R: how far a round thing may reach. c.top: the court's ceiling. spec: { floor band and field, title, tints ... }
export function drumMiddle(key, spec, build) {
  registerMiddle(key, async (s, m) => {
    const [x0, z0, x1, z1] = m.R2, lot = { id: m.info.key + ':middle', kind: 'middle', use: 'middle.' + key, front: 'n', x0, z0, x1, z1, seed: (m.info.seed ^ 0x3c1f) >>> 0, name: '' };
    const T = async () => { if (m.tick) await m.tick(); }, L = marketLocal(s, lot), c = context(s, lot, m.plan, m.game, L, false);
    c.tick = T; c.H = c.top = m.TOP; c.open = true; c.dimOnly = true; c.cu = m.CX - x0; c.cq = m.CZ - z0; c.R = Math.min(c.W, c.D) / 2 - 0.7; c.court = m; c.title = spec.title || lowerName(m.info.name); c.shutLine = ''; c.clip = m.CLIP; c.night = c.hour >= 20 || c.hour < 6;
    c.st = styleOf(c, spec); if (c.L.o.P(1, 0)[0] < c.L.o.P(0, 0)[0]) { c.cu = c.W - c.cu; } if (c.L.o.P(0, 1)[1] < c.L.o.P(0, 0)[1]) { c.cq = c.D - c.cq; }
    c.round = true; furnish(c);
    // a round of its own over the court's crossing
    if (spec.round !== false) c.struct(() => { const g = c.g, r = Math.min(c.R, spec.r || 5.2), ring = (a, b, y) => c.lathe(c.cu, c.cq, [[a, y], [b, y]], { segs: 48, capTop: false, capBottom: false }), f = c.st.floor; g.mat(f[0], f[1]); c.lathe(c.cu, c.cq, [[r, 0.014], [0, 0.014]], { segs: 48, capBottom: false }); g.mat('mosaic', c.st.dado); ring(r + 0.35, r, 0.0145); g.mat('cast', '#c09a4c', { rough: -0.2 }); ring(r + 0.4, r + 0.35, 0.0155); });
    if (spec.place) s.zoneBox({ id: lot.id, place: spec.place, box: [x0, -0.5, z0, x1, 5, z1], name: capital(c.title), sub: spec.line || m.info.name, ambience: 'court', reverb: 'open' });
    await build(c); await T();
  }, spec.paint ? { paint: true } : undefined);
}
