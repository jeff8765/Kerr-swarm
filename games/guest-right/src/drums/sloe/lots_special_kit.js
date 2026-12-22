// Sloe's special lots: a small kit shared by the felt mill, the band hall, the talkhouse, the listening room and the
// day-dark rooms (content/drums/sloe.md, section 5). Everything is drawn in the lot's own (p, q) through the market
// kit's `local` (p along the front, q inward). A special's front is on the avenue, so q runs along the drum's axis.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { frontSide, PALETTES } from '../../city/lots.js';
import { LOT_H } from '../../city/plan.js';
import { frontWall, pilaster, FIN, CLOTH, FELT } from '../../places/street_parts.js';
import { deckRadius, DRUM, dropDrift } from '../../core/drum.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';

// The design's palette (section 2), for what the design fixes whatever the region.
export const SL = {
  birch: '#dcdccf', lichen: '#8a9a84', yew: '#2f3d36', slate: '#2e3438', chalk: '#eceae0', red: '#b0463a',
  bloom: '#4a4f6b', black: '#1f2230', bark: '#5f5044', grit: '#c9c4b4', moss: '#55624c', night: '#14191a',
  brass: '#b8913a', vermilion: '#cf452c', oatmeal: '#cfc6b0', concrete: '#a8aaa4',
};
export const REGIONS = ['hushed', 'woodtable', 'unsigned', 'mill', 'night', 'talking'];

// One of a list by seed and salt, so two lines in one block do not move together.
export function pick(seed, salt, list) { const r = new Rng(((seed >>> 0) ^ Math.imul(salt + 7, 0x9e3779b1)) >>> 0); r.next(); return list[Math.floor(r.next() * list.length) % list.length]; }
export function someone(r) { return r.pick(GIVEN) + ' ' + r.pick(FAMILY); }
export function firstOf(name) { return name.split(' ')[0]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
export function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// Where the lot stands: one of the six region ids (else wood-and-table, the commonest).
export function regionOf(info) { const id = info.regionId || (info.region && info.region.id) || 'woodtable'; return REGIONS.indexOf(id) >= 0 ? id : 'woodtable'; }
// The deck's numbers: radius, weight in m/s2, the block's lowest deck.
export function deckOf(info) { const r = deckRadius(info.d0); return { r, g: info.g * DRUM.G0, deck: info.d0 }; }
// How far anti a thing dropped from h metres lands, in centimetres, on this block's deck.
export function driftCm(info, h) { return Math.round(dropDrift(h, deckRadius(info.d0)) * 100); }
// The look of the block being built, copied now (the tables change under us between slices).
export function lookNow(seed) {
  const pal = Object.assign({}, PALETTES[seed % PALETTES.length]);
  return { pal, fin: Object.assign({}, FIN[seed % FIN.length]), cloth: CLOTH.slice(0, 6), felt: FELT.slice(0, 4) };
}
// The hour, and whether it falls in [a, b) (b may pass midnight).
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function hourOf(game) { return game && game.clock ? game.clock.hours : 13; }
export function dayOf(game) { try { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Thursday'; } catch (e) { return 'Thursday'; } }

// The journal and the save, safely.
export function found(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function tally(game, key) { return (game.flags && game.flags[key]) || 0; }
export function bump(game, key, by) { if (!game.flags) return 0; game.flags[key] = (game.flags[key] || 0) + (by === undefined ? 1 : by); if (game.story && game.story.persist) game.story.persist(); return game.flags[key]; }
export function sfx(L, game, name, p, y, q, o) { if (game && game.sfxAt) { const c = L.P(p, q); game.sfxAt(name, L.s.frame, c[0], y, c[1], o); } }
export function listenerAt(L, game, p, y, q) { const c = L.P(p, q); return () => game.toListener(L.s.frame, c[0], y, c[1]); }

// ---------------------------------------------------------------------------------------------------------------
// Things that move: a mesh of its own about a pivot (lot point), rolled about the drum's axis (local q), turned about
// y, or slid. draw(H): H.box / tube / cyl / ball / lathe / sheet take lot points, H.G is the Geo (pivot-relative).
// ---------------------------------------------------------------------------------------------------------------
export function mover(L, pivot, draw, o = {}) {
  const s = L.s, W = s.world, c = L.pt(pivot[0], pivot[1], pivot[2]);
  const G = new Geo(new MeshBuf(512, 1024));
  const at = (p, y, q) => { const v = L.pt(p, y, q); return [v[0] - c[0], v[1] - c[1], v[2] - c[2]]; };
  const sw = Math.abs(L.dirOf(1, 0)[0]) < 0.5;   // +p runs along z
  const H = {
    G, at,
    box(p0, y0, q0, p1, y1, q1, opt) { const a = at(p0, y0, q0), b = at(p1, y1, q1); G.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), opt); },
    tube(pts, r, opt) { G.tube(pts.map((v) => at(v[0], v[1], v[2])), r, opt); },
    ball(p, y, q, rp, ry, rq, opt) { const a = at(p, y, q); G.ball(a[0], a[1], a[2], sw ? rq : rp, ry, sw ? rp : rq, opt); },
    quad(a, b, c2, d, opt) { G.quad(at(a[0], a[1], a[2]), at(b[0], b[1], b[2]), at(c2[0], c2[1], c2[2]), at(d[0], d[1], d[2]), opt); },
    // a roller: a cylinder of radius r whose axle runs along q from q0 to q1, at (p, y); n flats so it reads turning
    roller(p, y, q0, q1, r, n, opt) {
      const k = Math.max(6, n || 12), pts = [];
      for (let i = 0; i < k; i++) { const a = (i + 0.5) / k * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
      for (let i = 0; i < k; i++) {
        const A = pts[i], B = pts[(i + 1) % k];
        const a0 = at(p + A[0], y + A[1], q0), b0 = at(p + B[0], y + B[1], q0), b1 = at(p + B[0], y + B[1], q1), a1 = at(p + A[0], y + A[1], q1);
        G.quad(a0, b0, b1, a1, opt); G.quad(a1, b1, b0, a0, opt);
      }
    },
  };
  draw(H);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
  const origin = [c[0], c[1], c[2]], base = c.slice();
  W.addRenderable(mesh, { frame: s.frame, origin, center: o.center || [0, 0, 0], radius: o.radius || 2, far: o.far || 60, caster: false, scope: s });
  s.meshes.push(mesh);
  // the axis a positive roll turns about (p x up), so that a positive angle carries +p toward +y
  const e = mesh.matrixWorld.elements, dp = L.dirOf(1, 0), nx = -dp[1], nz = dp[0], aboutX = Math.abs(nx) > Math.abs(nz), ns = (aboutX ? nx : nz) > 0 ? 1 : -1;
  return {
    mesh, origin,
    // roll about the axle (local q) by angle a, from +p toward +y
    roll(a) {
      // (the world places a mover by the transpose of these elements: seen in the yardage counter, so the sign is negated)
      const t = -a * ns, cs = Math.cos(t), sn = Math.sin(t);
      if (aboutX) { e[0] = 1; e[1] = 0; e[2] = 0; e[4] = 0; e[5] = cs; e[6] = sn; e[8] = 0; e[9] = -sn; e[10] = cs; }
      else { e[0] = cs; e[1] = sn; e[2] = 0; e[4] = -sn; e[5] = cs; e[6] = 0; e[8] = 0; e[9] = 0; e[10] = 1; }
    },
    turn(a) { const cs = Math.cos(a), sn = Math.sin(a); e[0] = cs; e[1] = 0; e[2] = -sn; e[4] = 0; e[5] = 1; e[6] = 0; e[8] = sn; e[9] = 0; e[10] = cs; },
    // slide the pivot to a lot point, or by (dp, dy, dq) from where it began
    to(p, y, q) { const v = L.pt(p, y, q); origin[0] = v[0]; origin[1] = v[1]; origin[2] = v[2]; },
    by(dp, dy, dq2) { const d = L.dirOf(dp, dq2); origin[0] = base[0] + d[0]; origin[1] = base[1] + dy; origin[2] = base[2] + d[1]; },
    home() { origin[0] = base[0]; origin[1] = base[1]; origin[2] = base[2]; },
    hide(b) { mesh.userData.hidden = !!b; },
  };
}

// A roll lying with its axle along q (the drum's axis): a turned cylinder from q0 to q1 at (p, y), capped.
export function rollQ(L, p, y, q0, q1, r, segs) {
  const a = L.pt(p, y, q0), b = L.pt(p, y, q1), dq = L.dirOf(0, 1), alongX = Math.abs(dq[0]) > Math.abs(dq[1]), n = segs || 12, pts = [];
  const u = alongX ? a[2] : a[0];
  for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; pts.push([u + Math.cos(t) * r, y + Math.sin(t) * r]); }
  const a0 = alongX ? a[0] : a[2], a1 = alongX ? b[0] : b[2];
  L.g.extrude(pts, Math.min(a0, a1), Math.max(a0, a1), alongX ? 'x' : 'z');
}
// An arc of panel round an axle along q, from angle a0 to a1 (from +p toward +y), both faces.
export function arcQ(L, p, y, r, a0, a1, q0, q1, n) {
  const k = n || 8;
  for (let i = 0; i < k; i++) {
    const t0 = a0 + (a1 - a0) * i / k, t1 = a0 + (a1 - a0) * (i + 1) / k;
    const A = [p + Math.cos(t0) * r, y + Math.sin(t0) * r], B = [p + Math.cos(t1) * r, y + Math.sin(t1) * r];
    L.quad([A[0], A[1], q0], [B[0], B[1], q0], [B[0], B[1], q1], [A[0], A[1], q1], { double: true });
  }
}

// Which way is spinward in the lot: +1 if +p runs spinward (+x), else -1. Anti is the other way.
export function spinSign(L) { const d = L.dirOf(1, 0); return Math.abs(d[0]) >= Math.abs(d[1]) ? (d[0] > 0 ? 1 : -1) : 1; }
// For somebody facing +q: +1 if their right hand is +p (lots are mirrored block to block, so it varies).
export function rightSign(L) { const f = L.dirOf(0, 1), rt = [-f[1], f[0]], dp = L.dirOf(1, 0); return rt[0] * dp[0] + rt[1] * dp[1] > 0 ? 1 : -1; }

// ---------------------------------------------------------------------------------------------------------------
// The shell of a big room: floor, party walls and back wall to height H, a ceiling, and the street front, with the
// inside face of the front. o: { H, floor: [mat, tint], ceil: [mat, tint], wall, wallMat, dado, skirt, door: [p0, w, h],
// wins: [[p0, w]...], sill, top, fin, frame, doorTint, fascia, fasciaW, glow, inner }
// ---------------------------------------------------------------------------------------------------------------
export async function shell(L, lot, o, T) {
  const s = L.s, g = L.g, W = L.W, D = L.D, H = o.H || 3.4, tk = async () => { if (T) await T(); };
  L.floor(0, 0, W, D, 0, o.floor[0], o.floor[1]);
  L.ceiling(0, 0, W, D, H, o.ceil[0], o.ceil[1]);
  const wo = { tint: o.wall, mat: o.wallMat || 'plaster', dado: o.dado, skirt: o.skirt || SL.yew };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo);
  await tk();
  L.wallP(D - 0.08, 0, W, 0, H, wo);
  await tk();
  const sd = frontSide(lot), a0 = L.o.a0, a1 = L.o.a1, fin = o.fin;
  const sill = o.sill === undefined ? 0.7 : o.sill, top = o.top || 2.45, dw = o.door;
  const ops = [{ at: dw[0], w: dw[1], h: dw[2] }].concat((o.wins || []).map((w) => ({ at: w[0], w: w[1], h: top - sill, sill })));
  frontWall(s, sd, a0, a1, LOT_H, ops, fin);
  await tk();
  L.wallP(0.27, 0, W, 0, H, { t: 0.14, openings: ops, tint: o.inner || o.wall, mat: o.wallMat || 'plaster', dado: o.dado, skirt: o.skirt || SL.yew });
  await tk();
  const fr = o.frame || SL.yew, dt = o.doorTint || SL.bloom;
  for (const w of (o.wins || [])) {
    const p0 = w[0], p1 = w[0] + w[1];
    L.glass(p0, sill, 0.12, p1, top, 0.12, { opacity: 0.16 });
    s.structure(() => {
      g.mat('paint', fr, { rough: -0.1 });
      L.box(p0, sill, 0.06, p1, sill + 0.05, 0.2); L.box(p0, top - 0.05, 0.06, p1, top, 0.2);
      L.box(p0, sill, 0.06, p0 + 0.05, top, 0.2); L.box(p1 - 0.05, sill, 0.06, p1, top, 0.2);
      const n = Math.max(2, Math.round(w[1] / 0.6));
      for (let k = 1; k < n; k++) { const p = p0 + w[1] * k / n; L.box(p - 0.018, sill, 0.1, p + 0.018, top, 0.15); }
      g.mat('wood', SL.bark); L.box(p0 - 0.05, sill - 0.04, 0.3, p1 + 0.05, sill, 0.44, { bevel: 0.008 });
    });
    pilaster(s, sd, a0 + p0 - 0.3, LOT_H + 0.37); pilaster(s, sd, a0 + p1 + 0.3, LOT_H + 0.37);
  }
  pilaster(s, sd, a0 + dw[0] - 0.3, LOT_H + 0.37); pilaster(s, sd, a0 + dw[0] + dw[1] + 0.3, LOT_H + 0.37);
  pilaster(s, sd, a0 + 0.16, LOT_H + 0.37); pilaster(s, sd, a1 - 0.16, LOT_H + 0.37);
  s.structure(() => {
    g.mat('slate', SL.slate); L.box(dw[0], 0, -0.12, dw[0] + dw[1], 0.014, 0.4, { faces: 'Y' });
    g.mat('paint', fr); L.box(dw[0] - 0.12, 0, -0.08, dw[0] - 0.02, dw[2] + 0.1, 0.06); L.box(dw[0] + dw[1] + 0.02, 0, -0.08, dw[0] + dw[1] + 0.12, dw[2] + 0.1, 0.06); L.box(dw[0] - 0.12, dw[2], -0.08, dw[0] + dw[1] + 0.12, dw[2] + 0.1, 0.06);
    g.mat('felt', dt); for (const sg of [0, 1]) { const pp = sg ? dw[0] + dw[1] - 0.07 : dw[0] + 0.02; L.box(pp, 0.02, 0.36, pp + 0.05, dw[2] - 0.06, 0.36 + Math.min(0.8, dw[1] / 4)); }
  });
  await tk();
  if (o.fascia) L.sign(o.fascia, dw[0] + dw[1] / 2, 2.92, -0.05, [0, -1], { w: o.fasciaW || Math.min(4, W * 0.18), h: 0.42, glow: o.glow === undefined ? 1.2 : o.glow, board: false });
  await tk();
  return { mid: dw[0] + dw[1] / 2, clip: L.clip(0, -0.3, 0.2, W, H + 0.1, D) };
}

// Windows for a front: evenly in [p0, p1], each about w wide.
export function windows(p0, p1, w, gap) {
  const out = [], span = p1 - p0; if (span < w + 0.6) return out;
  const n = Math.max(1, Math.floor((span + gap) / (w + gap))), step = span / n;
  for (let k = 0; k < n; k++) out.push([p0 + step * (k + 0.5) - w / 2, w]);
  return out;
}

// Felt panels hung on the upper walls (three layers read as three steps), in a list of colours.
export function feltWalls(L, y0, y1, cols, seed, o = {}) {
  const g = L.g, W = L.W, D = L.D, step = o.step || 2.4, t = o.t || 0.05;
  const panel = (along, c, a0, a1, dir) => {
    const n = Math.max(2, Math.round((a1 - a0) / step));
    for (let i = 0; i < n; i++) {
      const u0 = a0 + (a1 - a0) * i / n + 0.1, u1 = a0 + (a1 - a0) * (i + 1) / n - 0.1; g.mat('felt', cols[(i + seed) % cols.length]);
      for (let k = 0; k < (o.layers || 1); k++) {
        const d0 = dir * (k * t * 1.6), d1 = d0 + dir * t, yy0 = y0 + k * 0.12, yy1 = y1 - k * 0.12;
        if (along === 'p') L.box(u0 + k * 0.06, yy0, c + d0, u1 - k * 0.06, yy1, c + d1, { bevel: 0.015 }); else L.box(c + d0, yy0, u0 + k * 0.06, c + d1, yy1, u1 - k * 0.06, { bevel: 0.015 });
      }
    }
  };
  L.s.deco(() => {
    if (o.sides !== false) { panel('q', 0.16, o.q0 || 1.0, D - 1.0, 1); panel('q', W - 0.16, o.q0 || 1.0, D - 1.0, -1); }
    if (o.back !== false) panel('p', D - 0.16, 1.0, W - 1.0, -1);
  });
}

// The bars of a figure 0 to 9 as [u0, v0, u1, v1] in a cell 1 wide and 2 tall (u right, v up), bars t thick.
const SEG = { a: [0, 2, 1, 2, 'h'], b: [1, 1, 1, 2, 'v'], c: [1, 0, 1, 1, 'v'], d: [0, 0, 1, 0, 'h'], e: [0, 0, 0, 1, 'v'], f: [0, 1, 0, 2, 'v'], g: [0, 1, 1, 1, 'h'] };
const DIG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
export function digitBars(n, t) {
  const out = [];
  for (const k of DIG[((n % 10) + 10) % 10]) {
    const s = SEG[k];
    if (s[4] === 'h') out.push([s[0] + t * 0.6, s[1] - t / 2, s[2] - t * 0.6, s[1] + t / 2]);
    else out.push([s[0] - t / 2, s[1] + t * 0.6, s[0] + t / 2, s[3] - t * 0.6]);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// A room's own bed while something in it runs: the zone asks for `bed`; while the player stands in the lot's zone the
// bed is rebuilt from the block's region with `sound` laid over it (a region's sound fields: add, crowd, bright,
// level ...). want() returns the key of what should be heard now, or null for the zone's own bed.
// ---------------------------------------------------------------------------------------------------------------
export function roomBed(s, game, lot, info, beds, want) {
  let applied = null, acc = 0;
  const base = info.region || null, cache = {};
  const regionFor = (k) => {
    if (cache[k]) return cache[k];
    const b = beds[k]; if (!b) return null;
    const snd = Object.assign({}, b.sound);
    cache[k] = Object.assign({}, base || {}, { id: 'sloe-lot:' + lot.special + ':' + (base && base.id ? base.id : '') + ':' + k, sound: snd });
    return cache[k];
  };
  s.every((dt, gm) => {
    acc += dt; if (acc < 0.3) return; acc = 0;
    const z = gm.zone, inside = !!(z && z.id === lot.id);
    if (!inside) { applied = null; return; }
    const k = want();
    if (k === applied) return;
    applied = k;
    if (!gm.audio) return;
    if (!k) { gm.audio.ambience((z && z.ambience) || 'shop', { fade: 1.2, cell: info.key }); return; }
    const b = beds[k]; gm.audio.ambience(b.bed || 'shop', { fade: b.fade || 1.6, region: regionFor(k) });
  });
}
void shadeHex; void mixHex;
