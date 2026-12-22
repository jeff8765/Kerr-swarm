// The look of whatever is being built now.
//
// The generated city was first drawn for Chervil, with Chervil's colours written into its parts: the finishes of
// house fronts (FIN), the palettes of shops and rooms (PALETTES), the courts' (PAL), felt, lanterns, cloth, and the
// street's own ironwork and lamps. Those tables are still where every builder reads them. What has changed is that
// they are filled, per drum and per region of a drum, from the drum's profile: the streamer calls setLook(region's
// look) before each slice of a block's building, and setLook(null) after, which puts back the drum's own base look
// (PROFILE.look) for anything built by hand. A table a profile does not give keeps its first contents (Chervil's).
//
// A look (PROFILE.look, and each region's `look`, which is laid over it):
//   fin:      [{ mat, tint, dado: { h, mat, tint } | null, trim, door, curtain }, ...]   fronts of ordinary houses
//   shop:     [{ wall, dado, floor: [mat, tint], frame, plinth, awning: [a, b], sign: [ground, letters, accent] }, ...]
//   court:    [{ field, band, runner, slab, rail, ceilA, ceilB, sky, ground, stall }, ...]
//   felt, lantern, cloth, flags: [hex, ...]
//   street:   { beam, rivet, ceiling, stringer, border, brass, cord, shade, K, power, range, glowSky, glowGround, glow,
//               field: [hex...], runner: [hex...], band: hex, baffles: bool, cloth: bool | null, bunting: bool | null,
//               festive: bool | null (null: as the calendar says), lanterns: bool | null (true: lantern strings on
//               every street and round every court of the look, every day; false: never; null: on festive days),
//               floor: the street floor's material (null: 'terrazzo'), runnerMat: the runner's (null: 'pattern'),
//               courtFloor: the court floor's (null: 'terrazzo'), surf: the street's footstep surface (null: 'tile') }
//   lamp:     { K: shift in kelvin added to every kit lamp, power: multiplier }     lamps inside lots
// Tables shorter than Chervil's are repeated to its length, so an index that was good before is good still.
import { PROFILE } from '../core/profile.js';

const STREET0 = {
  beam: '#7d3526', rivet: '#5e2a20', ceiling: '#b5aa92', stringer: '#8e8572', border: '#58625b', brass: '#b8914a', cord: '#d8cdb8', shade: '#2f5146',
  K: 2850, power: 15, range: 7, glowSky: '#ffd9a8', glowGround: '#b88c64', glow: 0.17,
  field: null, runner: null, band: null, baffles: true, cloth: null, bunting: null, festive: null, lanterns: null,
  floor: null, runnerMat: null, courtFloor: null, surf: null,
};
const LAMP0 = { K: 0, power: 1 };
export const LOOK = { street: Object.assign({}, STREET0), lamp: Object.assign({}, LAMP0), region: null };

const tables = new Map();            // name -> { arr, first }
// A module that owns a table of colours registers it here, once, at its top level.
export function lookTable(name, arr) { tables.set(name, { arr, first: arr.slice() }); apply(current); return arr; }

const base = PROFILE.look || {};
let current = null;
function fill(t, src) {
  const a = t.arr, n = t.first.length; a.length = 0;
  if (!src || !src.length) { for (const v of t.first) a.push(v); return; }
  const m = Math.max(n, src.length); for (let i = 0; i < m; i++) a.push(src[i % src.length]);
}
function apply(look) {
  for (const [name, t] of tables) fill(t, (look && look[name]) || base[name]);
  Object.assign(LOOK.street, STREET0, base.street, look ? look.street : null);
  Object.assign(LOOK.lamp, LAMP0, base.lamp, look ? look.lamp : null);
}
// setLook(look): the tables and LOOK take this look (a region's), or the drum's base look when it is null.
export function setLook(look, region) { current = look || null; LOOK.region = region || null; apply(current); paintFor(current, LOOK.region); }
apply(null);

// ---------------------------------------------------------------------------------------------------------------
// The paint: Chervil's fixed colours in the shared lots, dyed in the region's.
// ---------------------------------------------------------------------------------------------------------------
// The shared lots, streets and courts were drawn for Chervil, and hundreds of their colours are written into the code
// (a lamp shop's purple, a hall's lilac curtains, a trade's teal fascia). Rather than make each a table, every colour
// that goes through the geometry kit (Geo.mat, Geo.tint), a prop or a sign's palette while a shared builder draws in a
// region with a look of its own is looked at once:
//   - neutral colours stay: greys, whites, creams, stone, and the warm browns and tans of wood, cane, leather and
//     plaster (OKLCH chroma under 0.03, or a warm hue from 30 to 100 degrees with chroma under 0.1);
//   - so does any colour of the look itself, and any colour near a hue the look uses (its own palette, shaded);
//   - metals, glass, lamps (emissive 2 and up), plants and bare ground are never touched;
//   - every other colour is dyed: the look's shop, fin, court, felt and cloth colours are the dyes (its greys and
//     slates as much as its bright colours), and each Chervil colour takes the dye nearest it in role (a dark frame a
//     dark dye, a pale wall a pale one, a bright awning the brightest), keeping most of its own lightness, the dye's
//     hue, and the lesser of the two chromas. Which dye of
//     several alike is chosen by the colour itself, so a lot is the same every time.
// A look may steer it: `paint: { '#5b3a6e': '#4a5a6a', ... }` gives the dye for a Chervil colour outright, and
// `paint: false` keeps Chervil's colours in that region. In Chervil (PROFILE.handBuilt: there they are at home, unless a
// region's look gives `paint`), in a region with no look of its own, and in the hand-built places of any drum, nothing is dyed.
// What is "shared": lots and court middles registered by the modules in src/places.json and src/props.json (they are
// loaded before src/places/shared_end.js marks the end of them). A drum's own lots keep exactly the colours they draw,
// unless registered with registerLot(key, fn, { paint: true }).
export const PAINT = { on: false, key: '', lot: true, ctx: null };
let sharedOpen = true;
// src/places/shared_end.js calls this when every shared module has loaded; what registers after it is a drum's own.
export function endSharedModules() { sharedOpen = false; }
export function sharedModules() { return sharedOpen; }
// The streamer says whether the builder now drawing is a shared one (true for the streets and the court).
export function setPaintLot(on) { PAINT.lot = !!on; PAINT.on = !!PAINT.ctx && PAINT.lot; }

const NOPAINT = new Set(['brushed', 'cast', 'diffuser', 'grass', 'soil', 'gravel', 'sand', 'bark', 'fern', 'blossom', 'grille']);
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const gam = (c) => { const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; return Math.round(Math.max(0, Math.min(1, v)) * 255); };
export function oklch(hex) {
  const n = parseInt(hex.slice(1, 7), 16), r = lin(n >> 16 & 255), g = lin(n >> 8 & 255), b = lin(n & 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
}
function rgbOf(L, C, H) {
  const A = C * Math.cos(H * Math.PI / 180), B = C * Math.sin(H * Math.PI / 180);
  const l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3), m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3), s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
export function fromOklch(L, C, H) {
  let c = C, rgb = rgbOf(L, c, H);
  for (let k = 0; k < 12 && rgb.some((v) => v < -0.001 || v > 1.001); k++) { c *= 0.85; rgb = rgbOf(L, c, H); }      // into gamut by losing chroma
  return '#' + rgb.map((v) => gam(v).toString(16).padStart(2, '0')).join('');
}
const isHex = (v) => typeof v === 'string' && v.length === 7 && v.charCodeAt(0) === 35;
function hexesOf(v, out, depth) {
  if (depth > 5 || v === null || v === undefined) return out;
  if (isHex(v)) out.add(v.toLowerCase());
  else if (Array.isArray(v)) for (const x of v) hexesOf(x, out, depth + 1);
  else if (typeof v === 'object') for (const k in v) if (k !== 'paint') hexesOf(v[k], out, depth + 1);
  return out;
}
const neutral = (lch) => lch[1] < 0.03 || (lch[0] > 0.12 && lch[2] >= 30 && lch[2] <= 100 && lch[1] < 0.1);
const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
function hash01(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 10007) / 10007; }

const ctxs = new WeakMap(); let nctx = 0;
function paintFor(look0, region) {
  // a block's look (PROFILE.blockLook) lies over the tables only: what the paint keeps and dyes toward is the quarter's
  // look under it, so an Hour's accent neither switches the paint on nor shelters Chervil colours near its hue
  const look = look0 && Object.prototype.hasOwnProperty.call(look0, 'under') ? look0.under : look0;
  let ctx = null;
  const own = region && region.look ? true : !!(region && look && look !== region.fullLook);       // a quarter's own look counts
  if (look && own && look.paint !== false && (!PROFILE.handBuilt || look.paint)) {        // Chervil's colours are at home in Chervil
    ctx = ctxs.get(look);
    if (!ctx) {
      const keep = hexesOf(look, new Set(), 0), hues = [], dyes = [];
      for (const h of keep) { const c = oklch(h); if (!neutral(c)) hues.push(c); }
      const seen = new Set(); for (const t of ['shop', 'fin', 'court', 'felt', 'cloth']) for (const h of hexesOf(look[t], new Set(), 0)) if (!seen.has(h)) { seen.add(h); dyes.push({ h, c: oklch(h) }); }
      const over = new Map(); if (look.paint && typeof look.paint === 'object') for (const k in look.paint) if (isHex(k) && isHex(look.paint[k])) over.set(k.toLowerCase(), look.paint[k]);
      ctx = { key: 'p' + (++nctx), keep, hues, dyes, over, memo: new Map() };
      ctxs.set(look, ctx);
    }
  }
  PAINT.ctx = ctx; PAINT.key = ctx ? ctx.key : ''; PAINT.on = !!ctx && PAINT.lot;
}
// The colour a shared builder's hex is drawn in now (itself unless the paint is on and it is one of Chervil's).
export function dye(hex) {
  const ctx = PAINT.ctx; if (!ctx || !isHex(hex)) return hex;
  let out = ctx.memo.get(hex); if (out !== undefined) return out;
  const low = hex.toLowerCase(), x = oklch(low);
  if (ctx.over.has(low)) out = ctx.over.get(low);
  else if (ctx.keep.has(low) || neutral(x)) out = hex;
  else if (ctx.hues.some((c) => hueGap(c[2], x[2]) < 15 && x[1] <= c[1] * 1.6 + 0.02)) out = hex;
  else if (!ctx.dyes.length) out = fromOklch(x[0], Math.min(x[1], 0.014), x[2]);
  else {
    let best = null, bs = 1e9;
    for (const d of ctx.dyes) {
      const c = d.c, sc = 2 * Math.abs(x[0] - c[0]) + 3 * Math.max(0, x[1] - c[1]) + 0.6 * Math.abs(x[1] - c[1]) + 0.12 * hash01(low + d.h);
      if (sc < bs) { bs = sc; best = c; }
    }
    out = fromOklch(x[0] + 0.4 * (best[0] - x[0]), Math.min(x[1], best[1]), best[2]);
  }
  ctx.memo.set(hex, out);
  return out;
}
// Geo.mat's hook: the material's tint, dyed if the paint is on and the material takes paint.
export function paintMat(name, tint, o) {
  if (!PAINT.on || !isHex(tint) || NOPAINT.has(name) || (o && o.emissive >= 2)) return tint;
  return dye(tint);
}
// A sign's colours (its palette, or the default palette of its kind), dyed: returns the spec itself when nothing changes.
export function paintSign(spec, defaults) {
  if (!PAINT.on || !spec) return spec;
  const pal = spec.palette || defaults; if (!pal) return spec;
  const p2 = pal.map((c) => dye(c)); if (spec.palette && p2.every((c, i) => c === pal[i])) return spec;
  return Object.assign({}, spec, { palette: p2 });
}

// ---- Words a drum gives a shared lot (PROFILE.specialNames, src/drums/README.md "Specials by another name"): while
// the lot is built, every sign's text and every zone's name and sub say them. list: [[from, to, whole], ...], longest
// first; a pair marked whole swaps only a text that is exactly `from`.
export const SWAP = { list: null };
export function setWordSwap(list) { SWAP.list = list && list.length ? list : null; }
export function swapWords(t) {
  if (!SWAP.list || typeof t !== 'string' || !t) return t;
  for (const p of SWAP.list) { if (p[2]) { if (t === p[0]) return p[1]; } else if (t.indexOf(p[0]) >= 0) t = t.split(p[0]).join(p[1]); }
  return t;
}
// a sign's spec with its words swapped (the spec itself when nothing changes)
export function swapSign(spec) {
  if (!SWAP.list || !spec) return spec;
  const o = {}; let ch = false;
  for (const k of ['text', 'title', 'sub']) if (typeof spec[k] === 'string') { const v = swapWords(spec[k]); if (v !== spec[k]) { o[k] = v; ch = true; } }
  if (Array.isArray(spec.lines)) { const l2 = spec.lines.map((x) => swapWords(x)); if (l2.some((x, i) => x !== spec.lines[i])) { o.lines = l2; ch = true; } }
  return ch ? Object.assign({}, spec, o) : spec;
}
