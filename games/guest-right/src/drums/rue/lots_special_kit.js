// Rue's special lots: the small kit the first school, the cot store, the rink, the upper school and the par book share
// (content/drums/rue.md, section 5). Everything is drawn in the lot's own (p, q) through the market kit's `local` (p
// along the front from its low end, q inward from the front line). A local angle `a` faces (sin a, cos a) in (p, q):
// a = 0 faces the back wall, a = PI the street.
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { PALETTES } from '../../city/lots.js';
import { FIN, FELT, CLOTH } from '../../places/street_parts.js';
import { deckRadius } from '../../core/drum.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Rng } from '../../core/util.js';

// The design's palette (section 2), for what the design fixes whatever the region: the Count's black, the draw card's
// yellow, chalk, fallow wood for desks and benches, Rue deep for school doors.
export const RUE = {
  cream: '#dcd5c4', white: '#f6f2e8', grey: '#8b8476', black: '#24221f', leaf: '#7c988e', deep: '#3e574f', flower: '#d6c247',
  slate: '#5c6570', fallow: '#8c6b4c', ktile: '#e2e7da', plum: '#6e2c5a', pink: '#d9579b', lilac: '#b4aec0', rose: '#b99a92',
  chalk: '#ebe8dc', board: '#2a2f2e', oat: '#cbbf9f', navy: '#2f3b52', steel: '#a9a59c', maple: '#c79e6c', paper: '#efe8d4',
};
export const REGION_IDS = ['fallows', 'lodgings', 'kitchens', 'shifts', 'middlings', 'stillwater', 'handsels'];
export function regionOf(info, dflt) { const id = info.regionId || (info.region && info.region.id); return REGION_IDS.indexOf(id) >= 0 ? id : (dflt || 'middlings'); }

// one of a list by seed and salt, so two choices in one block do not move together
export function pick(seed, salt, list) { const r = new Rng(((seed >>> 0) ^ Math.imul(salt + 13, 0x9e3779b1)) >>> 0); r.next(); return list[Math.floor(r.next() * list.length) % list.length]; }
export function someone(r) { return r.pick(GIVEN) + ' ' + r.pick(FAMILY); }
export function firstOf(name) { return name.split(' ')[0]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
export function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function hourOf(game) { return game && game.clock ? game.clock.hours : 13; }
export function dayOf(game) { return game && game.clock ? game.clock.day : 1; }
// Rue's week: day one is a Tuesday (profile clock)
const WEEK = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'];
export function weekday(game) { return WEEK[(((dayOf(game) - 1) % 7) + 7) % 7]; }
export function hhmm(h) { const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }

// the journal and the save, safely
export function found(gm, id) { if (gm.journal && gm.journal.find) gm.journal.find(id); }
export function custom(gm, term) { if (gm.journal && gm.journal.custom) gm.journal.custom(term); }
export function tally(gm, key) { return (gm.flags && gm.flags[key]) || 0; }
export function bump(gm, key, by) { if (!gm.flags) return 0; gm.flags[key] = (gm.flags[key] || 0) + (by === undefined ? 1 : by); if (gm.story && gm.story.persist) gm.story.persist(); return gm.flags[key]; }
export function setFlag(gm, key, v) { if (!gm.flags) return; gm.flags[key] = v; if (gm.story && gm.story.persist) gm.story.persist(); }
export function flag(gm, key) { return gm && gm.flags ? gm.flags[key] : undefined; }

// The deck's numbers: radius, the floor's speed round the axis (0.0572 rad/s, the design's own figure), weight.
export function deckOf(info) { const r = deckRadius(info.d0); return { r, V: 0.0572 * r, g: info.g, deck: info.d0 }; }
// what a skater's weight does at u m/s going spinward and anti, as percentages (rounded as the design prints them)
export function heavyLight(info, u) { const V = deckOf(info).V; return [Math.round(100 * (Math.pow(1 + u / V, 2) - 1)), Math.round(100 * (1 - Math.pow(1 - u / V, 2)))]; }

// The look of the block being built, copied now (the tables change under us between slices).
export function lookNow(seed) {
  const pal = Object.assign({}, PALETTES[seed % PALETTES.length]);
  return { pal, fin: Object.assign({}, FIN[seed % FIN.length]), felt: FELT.slice(0, 4), cloth: CLOTH.slice(0, 6) };
}

// ---------------------------------------------------------------------------------------------------------------
// Things that change while the player stands there: a mesh of its own, drawn about a pivot in lot coordinates.
// draw(H) draws with H.box / H.tube / H.cyl / H.ball (lot points) after H.mat(...). The result can be hidden, moved
// (to), and turned about a level axis along p or q (spin) or about y (turn).
// ---------------------------------------------------------------------------------------------------------------
export function mover(L, pivot, draw, o = {}) {
  const s = L.s, W = s.world, c = L.pt(pivot[0], pivot[1], pivot[2]);
  const G = new Geo(new MeshBuf(256, 512));
  const at = (p, y, q) => { const v = L.pt(p, y, q); return [v[0] - c[0], v[1] - c[1], v[2] - c[2]]; };
  const H = {
    G, at, mat: (m, t, opt) => G.mat(m, t, opt),
    box(p0, y0, q0, p1, y1, q1, opt) { const a = at(p0, y0, q0), b = at(p1, y1, q1); G.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.max(a[2], b[2]), opt); },
    tube(pts, r, opt) { G.tube(pts.map((v) => at(v[0], v[1], v[2])), r, opt); },
    cyl(p, y, q, r, h, opt) { const a = at(p, y, q); G.cyl(a[0], a[1], a[2], r, h, opt); },
    ball(p, y, q, r, opt) { const a = at(p, y, q); G.ball(a[0], a[1], a[2], r, r, r, opt); },
  };
  draw(H);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque);
  const origin = [c[0], c[1], c[2]], base = c.slice();
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, o.cy || 0, 0], radius: o.radius || 2, far: o.far || 60, caster: false, scope: s });
  s.meshes.push(mesh);
  const e = mesh.matrixWorld.elements;
  const dq = L.dirOf(0, 1), dp = L.dirOf(1, 0);
  const axisOf = (d) => (Math.abs(d[0]) > Math.abs(d[1]) ? { axis: 'x', k: d[0] > 0 ? 1 : -1 } : { axis: 'z', k: d[1] > 0 ? 1 : -1 });
  const AP = axisOf(dp), AQ = axisOf(dq);
  const M = {
    mesh,
    // turn about a level axis running along local p or q by angle a
    spin(along, a) {
      const A = along === 'p' ? AP : AQ, t = a * A.k, cs = Math.cos(t), sn = Math.sin(t);
      if (A.axis === 'x') { e[0] = 1; e[1] = 0; e[2] = 0; e[4] = 0; e[5] = cs; e[6] = sn; e[8] = 0; e[9] = -sn; e[10] = cs; }
      else { e[0] = cs; e[1] = sn; e[2] = 0; e[4] = -sn; e[5] = cs; e[6] = 0; e[8] = 0; e[9] = 0; e[10] = 1; }
    },
    turn(a) { const cs = Math.cos(a), sn = Math.sin(a); e[0] = cs; e[1] = 0; e[2] = -sn; e[4] = 0; e[5] = 1; e[6] = 0; e[8] = sn; e[9] = 0; e[10] = cs; },
    to(p, y, q) { const v = L.pt(p, y, q); origin[0] = v[0]; origin[1] = v[1]; origin[2] = v[2]; },
    home() { origin[0] = base[0]; origin[1] = base[1]; origin[2] = base[2]; },
    hide(b) { mesh.userData.hidden = !!b; },
  };
  return M;
}

// ---------------------------------------------------------------------------------------------------------------
// Chalk and stencil, as geometry (a block has one page of the sign atlas, so the many marks of a slate are drawn).
// A surface is { along: 'p' | 'q', c (the wall's coordinate across), out (+1: the face looks toward +q or +p) }.
// u runs along the surface, v is height.
// ---------------------------------------------------------------------------------------------------------------
export function onSurface(along, c, out, lift) {
  const d = (lift === undefined ? 0.012 : lift) * out;
  return along === 'p' ? (u, v) => [u, v, c + d] : (u, v) => [c + d, v, u];
}
// tally strokes: groups of four and a bar across, from (u0, v0), each mark h tall, groups `gap` apart, rows `rowH` down
export function strokes(L, S, n, u0, v0, h, o = {}) {
  const gap = o.gap || h * 0.9, step = h * 0.17, per = o.perRow || 10, rowH = o.rowH || h * 1.35, r = o.r || h * 0.035;
  for (let k = 0; k < n; k++) {
    const grp = Math.floor(k / 5), i = k % 5, row = Math.floor(grp / per), gc = grp % per;
    const ub = u0 + gc * (step * 4 + gap) * (o.dir || 1), vb = v0 - row * rowH;
    if (i < 4) { const u = ub + i * step * (o.dir || 1); L.tube([S(u, vb), S(u + 0.01, vb + h)], r, { segs: 3 }); }
    else L.tube([S(ub - step * 0.4 * (o.dir || 1), vb + h * 0.15), S(ub + step * 3.4 * (o.dir || 1), vb + h * 0.8)], r, { segs: 3 });
  }
}
// stencil letters made of strokes, for words the design wants in big letters (HEAVY, LIGHT, YEAR, digits)
const GL = {
  A: [[0, 0, 0.3, 1], [0.3, 1, 0.6, 0], [0.12, 0.4, 0.48, 0.4]], E: [[0, 0, 0, 1], [0, 1, 0.55, 1], [0, 0.52, 0.42, 0.52], [0, 0, 0.55, 0]],
  G: [[0.58, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.58, 0], [0.58, 0, 0.58, 0.45], [0.58, 0.45, 0.3, 0.45]], H: [[0, 0, 0, 1], [0.58, 0, 0.58, 1], [0, 0.5, 0.58, 0.5]],
  I: [[0.15, 0, 0.15, 1]], L: [[0, 1, 0, 0], [0, 0, 0.52, 0]], T: [[0, 1, 0.6, 1], [0.3, 1, 0.3, 0]], V: [[0, 1, 0.3, 0], [0.3, 0, 0.6, 1]],
  Y: [[0, 1, 0.3, 0.52], [0.6, 1, 0.3, 0.52], [0.3, 0.52, 0.3, 0]], R: [[0, 0, 0, 1], [0, 1, 0.5, 1], [0.5, 1, 0.55, 0.75], [0.55, 0.75, 0.5, 0.52], [0.5, 0.52, 0, 0.52], [0.22, 0.52, 0.58, 0]],
  K: [[0, 0, 0, 1], [0.55, 1, 0, 0.45], [0.18, 0.62, 0.58, 0]], N: [[0, 0, 0, 1], [0, 1, 0.58, 0], [0.58, 0, 0.58, 1]], O: [[0, 0, 0, 1], [0, 1, 0.58, 1], [0.58, 1, 0.58, 0], [0.58, 0, 0, 0]],
  S: [[0.58, 1, 0, 1], [0, 1, 0, 0.52], [0, 0.52, 0.58, 0.52], [0.58, 0.52, 0.58, 0], [0.58, 0, 0, 0]], C: [[0.58, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.58, 0]],
  P: [[0, 0, 0, 1], [0, 1, 0.55, 1], [0.55, 1, 0.55, 0.5], [0.55, 0.5, 0, 0.5]], D: [[0, 0, 0, 1], [0, 1, 0.4, 1], [0.4, 1, 0.58, 0.75], [0.58, 0.75, 0.58, 0.25], [0.58, 0.25, 0.4, 0], [0.4, 0, 0, 0]],
  '0': [[0, 0, 0, 1], [0, 1, 0.55, 1], [0.55, 1, 0.55, 0], [0.55, 0, 0, 0]], '1': [[0.1, 0.8, 0.3, 1], [0.3, 1, 0.3, 0]], '2': [[0, 1, 0.55, 1], [0.55, 1, 0.55, 0.52], [0.55, 0.52, 0, 0.52], [0, 0.52, 0, 0], [0, 0, 0.55, 0]],
  '3': [[0, 1, 0.55, 1], [0.55, 1, 0.55, 0], [0.55, 0, 0, 0], [0.12, 0.52, 0.55, 0.52]], '4': [[0, 1, 0, 0.5], [0, 0.5, 0.58, 0.5], [0.45, 1, 0.45, 0]], '5': [[0.55, 1, 0, 1], [0, 1, 0, 0.52], [0, 0.52, 0.55, 0.52], [0.55, 0.52, 0.55, 0], [0.55, 0, 0, 0]],
  '6': [[0.55, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.55, 0], [0.55, 0, 0.55, 0.52], [0.55, 0.52, 0, 0.52]], '7': [[0, 1, 0.55, 1], [0.55, 1, 0.2, 0]], '8': [[0, 0, 0, 1], [0, 1, 0.55, 1], [0.55, 1, 0.55, 0], [0.55, 0, 0, 0], [0, 0.52, 0.55, 0.52]],
  '9': [[0.55, 0.52, 0, 0.52], [0, 0.52, 0, 1], [0, 1, 0.55, 1], [0.55, 1, 0.55, 0], [0.55, 0, 0, 0]], ',': [[0.1, 0.05, 0.02, -0.12]], '.': [[0.06, 0, 0.06, 0.06]], '%': [[0, 0, 0.55, 1], [0.02, 0.85, 0.12, 0.85], [0.44, 0.12, 0.54, 0.12]],
  W: [[0, 1, 0.15, 0], [0.15, 0, 0.3, 0.6], [0.3, 0.6, 0.45, 0], [0.45, 0, 0.6, 1]], U: [[0, 1, 0, 0], [0, 0, 0.55, 0], [0.55, 0, 0.55, 1]], M: [[0, 0, 0, 1], [0, 1, 0.3, 0.5], [0.3, 0.5, 0.6, 1], [0.6, 1, 0.6, 0]],
  B: [[0, 0, 0, 1], [0, 1, 0.45, 1], [0.45, 1, 0.5, 0.55], [0, 0.52, 0.55, 0.52], [0.55, 0.52, 0.55, 0], [0.55, 0, 0, 0]], F: [[0, 0, 0, 1], [0, 1, 0.55, 1], [0, 0.52, 0.42, 0.52]],
  '+': [[0.05, 0.5, 0.5, 0.5], [0.28, 0.28, 0.28, 0.72]], '-': [[0.05, 0.5, 0.45, 0.5]], ' ': [],
};
// width of a word in units of h
export function wordW(text, sp) { let w = 0; for (const ch of String(text)) w += (ch === 'I' || ch === '1' ? 0.32 : ch === ',' || ch === '.' ? 0.25 : ch === ' ' ? 0.45 : 0.6) + (sp === undefined ? 0.22 : sp); return w; }
// draw a word on surface S from (u0, v0) (its bottom left as seen from the front), letters h tall; dir +1 or -1 is
// which way u runs for a reader standing in front (callers work it out from the wall's facing)
export function word(L, S, text, u0, v0, h, o = {}) {
  const r = o.r || h * 0.07, dir = o.dir || 1, sp = o.sp === undefined ? 0.22 : o.sp; let u = u0;
  for (const ch of String(text).toUpperCase()) {
    const gl = GL[ch] || [];
    for (const sg of gl) L.tube([S(u + sg[0] * h * dir, v0 + sg[1] * h), S(u + sg[2] * h * dir, v0 + sg[3] * h)], r, { segs: o.segs || 4 });
    u += ((ch === 'I' || ch === '1' ? 0.32 : ch === ',' || ch === '.' ? 0.25 : ch === ' ' ? 0.45 : 0.6) + sp) * h * dir;
  }
  return u;
}
// For a reader facing a surface that looks toward local direction (dp, dq): +1 if their right hand is toward +u.
export function readDir(L, along, outSign) {
  // the reader faces -out; right of a viewer facing (fx, fz) in frame coords is (-fz, fx)
  const n = along === 'p' ? L.dirOf(0, outSign) : L.dirOf(outSign, 0), f = [-n[0], -n[1]], rt = [-f[1], f[0]];
  const du = along === 'p' ? L.dirOf(1, 0) : L.dirOf(0, 1);
  return rt[0] * du[0] + rt[1] * du[1] > 0 ? 1 : -1;
}

// A small card or label (paper on a string or pinned), drawn into the current buffer with L.box
export function card(L, p, y, q, w, h, along, colour) { L.g.mat('paper', colour || RUE.paper); if (along === 'p') L.box(p - w / 2, y - h / 2, q - 0.004, p + w / 2, y + h / 2, q + 0.004); else L.box(p - 0.004, y - h / 2, q - w / 2, p + 0.004, y + h / 2, q + w / 2); }

// split [a0, a1] into n equal pieces
export function split(a0, a1, n) { const out = []; for (let i = 0; i < n; i++) out.push([a0 + (a1 - a0) * i / n, a0 + (a1 - a0) * (i + 1) / n]); return out; }
