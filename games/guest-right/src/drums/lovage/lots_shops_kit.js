// Lovage's own lots (the Lots Hall, the hours shop, the Meter Room): a small kit they share. Everything is drawn in a
// lot's own (p, q) through the market kit's `local` (p along the front, q inward from the front line).
import * as THREE from 'three';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { PALETTES } from '../../city/lots.js';
import { FIN, FELT } from '../../places/street_parts.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { Rng } from '../../core/util.js';

// The design's colours (content/drums/lovage.md, section 2), for what the design fixes whatever the region.
export const LV = {
  ivory: '#F6F2E6', lime: '#E4DAC2', green: '#4F6B3F', ink: '#1E2A2B', brass: '#C9A24A', gilt: '#E8C35A', enamel: '#15191C',
  celadon: '#9DBFA6', terrazzo: '#D9D2C2', vermilion: '#D9502E', slate: '#2F3A3D', umber: '#6E5034', lamp: '#FFF6E0',
  coral: '#E8644A', rose: '#D9476E', cobalt: '#3C8FD6', sea: '#2AA596', violet: '#7D5BD0', chalk: '#ece8dc', crew: '#3A4A52',
  paper: ['#f4eedc', '#e8f0e0', '#f6e4d4', '#e4ecf2', '#f2ecc8'],
};
export const RIBBONS = [LV.celadon, LV.gilt, LV.coral, LV.rose, LV.cobalt, LV.sea, LV.violet, LV.vermilion];

// One of a list by seed and salt, so two lines in one block do not move together.
export function pick(seed, salt, list) { const r = new Rng(((seed >>> 0) ^ Math.imul(salt + 11, 0x9e3779b1)) >>> 0); r.next(); return list[Math.floor(r.next() * list.length) % list.length]; }
export function someone(r) { return r.pick(GIVEN) + ' ' + r.pick(FAMILY); }
export function firstOf(name) { return String(name).split(' ')[0]; }
export function n0(v) { return Math.round(v).toLocaleString('en-GB'); }
export function k2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
export function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

// Where the lot stands: one of the six region ids (middling when the region is not one of Lovage's).
const IDS = ['middling', 'dims', 'gilt', 'lots', 'shift', 'rota'];
export function regionOf(info) { const id = (info && (info.regionId || (info.region && info.region.id))) || 'middling'; return IDS.indexOf(id) >= 0 ? id : 'middling'; }
// The look of the block being built, copied now (the tables change under us between slices).
export function lookNow(seed) {
  return { pal: Object.assign({}, PALETTES[seed % PALETTES.length]), pals: PALETTES.slice(0, 6).map((p) => Object.assign({}, p)), fin: Object.assign({}, FIN[seed % FIN.length]), felt: FELT.slice(0, 4) };
}
// The hour, and whether it falls in [a, b) (b may pass midnight).
export function within(h, a, b) { return a <= b ? (h >= a && h < b) : (h >= a || h < b); }
export function hourOf(game) { return game && game.clock ? game.clock.hours : 13; }
export function dayOf(game) { return game && game.clock && game.clock.dayName ? game.clock.dayName() : 'Tuesday'; }
// hh:mm for an hour (0..24+)
export function hm(h) { const m = Math.round(((h % 24) + 24) % 24 * 60); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }

// The journal and the save, safely.
export function found(game, id) { if (game.journal && game.journal.find) game.journal.find(id); }
export function custom(game, term) { if (game.journal && game.journal.custom) game.journal.custom(term); }
export function tally(game, key) { return (game.flags && game.flags[key]) || 0; }
export function bump(game, key, by) { if (!game.flags) return 0; game.flags[key] = (game.flags[key] || 0) + (by === undefined ? 1 : by); if (game.story && game.story.persist) game.story.persist(); return game.flags[key]; }
export function flagOf(game, key) { return game.flags ? game.flags[key] : undefined; }
export function setFlag(game, key, v) { if (!game.flags) return; game.flags[key] = v; if (game.story && game.story.persist) game.story.persist(); }
export function spend(game, kwh, what) { if (!game.wallet || !game.wallet.spend) return true; return game.wallet.spend(kwh, what); }
export function purse(game) { return game.wallet ? game.wallet.kwh : 99; }
export function subtitle(game, who, text, dur) { if (game.ui && game.ui.subtitle) game.ui.subtitle(who, text, dur || 2.4); }

// ---------------------------------------------------------------------------------------------------------------
// A small mesh of its own about a pivot (a lot point), that can slide or hide while the scope lives: a pointer that
// moves down the board, chalk that appears, a pin that goes in. draw(H) draws with lot points (H.box, H.tube, H.cyl).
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
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 2, far: o.far || 70, caster: false, scope: s });
  s.meshes.push(mesh);
  const M = {
    mesh, origin,
    to(p, y, q) { const v = L.pt(p, y, q); origin[0] = v[0]; origin[1] = v[1]; origin[2] = v[2]; },
    by(dp, dy, dq) { const d = L.dirOf(dp, dq); origin[0] = base[0] + d[0]; origin[1] = base[1] + dy; origin[2] = base[2] + d[1]; },
    home() { origin[0] = base[0]; origin[1] = base[1]; origin[2] = base[2]; },
    hide(b) { mesh.userData.hidden = !!b; mesh.visible = !b; },
  };
  if (o.hidden) M.hide(true);
  return M;
}

// Chalk writing as strokes on a vertical face at depth q = qd, from p0 to p1, n lines down from y. o.dir: +1 (default)
// if the face looks toward +q (the strokes stand proud toward +q), -1 toward -q. L may be the lot kit or a mover's H.
export function scrawlP(L, R, p0, p1, y, qd, n, o = {}) {
  const lh = o.lh || 0.08, hh = o.h || 0.035, d = (o.dir || 1) * 0.004;
  for (let k = 0; k < n; k++) {
    let p = p0; const yy = y - k * lh, end = p1 - R.f(0, (p1 - p0) * (o.ragged === undefined ? 0.35 : o.ragged));
    while (p < end) { const len = R.f(0.02, 0.1), h = R.f(hh * 0.4, hh); L.box(p, yy, qd, Math.min(end, p + len), yy + h, qd + d); p += len + R.f(0.012, 0.045); }
  }
}

// The seven bars of a figure 0 to 9, as [u0, v0, u1, v1] in a cell 1 wide and 2 tall (u right, v up), bars t thick.
const SEG = { b: [1, 1, 1, 2, 'v'], c: [1, 0, 1, 1, 'v'], d: [0, 0, 1, 0, 'h'], e: [0, 0, 0, 1, 'v'], f: [0, 1, 0, 2, 'v'], g: [0, 1, 1, 1, 'h'] };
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
// A number in raised figures on a wall at depth qd: centre p, bottom y, figure height sz (width sz / 2). rs: +1 if +p
// is the reader's right (rightSignFront / rightSignBack). o.dir: +1 (default) if the face looks toward +q.
export function figures(L, num, pc, y, qd, sz, rs, o = {}) {
  const str = String(num), cw = sz * 0.5, gap = cw * 0.45, tot = str.length * cw + (str.length - 1) * gap, t = o.t || 0.2, dep = (o.depth || 0.012) * (o.dir || 1);
  for (let i = 0; i < str.length; i++) {
    const d = str.charCodeAt(i) - 48; if (d < 0 || d > 9) continue;
    const u0 = -tot / 2 + i * (cw + gap);
    for (const b of digitBars(d, t)) { const a = (u0 + b[0] * cw) * rs, c = (u0 + b[2] * cw) * rs; L.box(pc + Math.min(a, c), y + b[1] * cw, Math.min(qd, qd + dep), pc + Math.max(a, c), y + b[3] * cw, Math.max(qd, qd + dep)); }
  }
}
// For somebody standing in the lot and facing -q (toward the front wall): +1 if their right hand is +p.
export function rightSignFront(L) { const f = L.dirOf(0, -1), rt = [-f[1], f[0]], dp = L.dirOf(1, 0); return rt[0] * dp[0] + rt[1] * dp[1] > 0 ? 1 : -1; }
// ... and facing +q (toward the back wall).
export function rightSignBack(L) { return -rightSignFront(L); }
