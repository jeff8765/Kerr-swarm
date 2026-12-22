// The land of a drum's Hollow: one function says what is where on the whole floor (9.4 km round, 3.75 km long), and
// everything else is derived from it: the ground you walk on, where trees stand, the water, the paths, and the picture of
// the far bank that hangs overhead. x is metres spinward along the floor (it wraps), z is the drum's own z (0 front, 3750 back).
//
// What is on the floor comes from the drum's profile (PROFILE.hollow; every field is in src/drums/README.md, "The Hollow").
// What a profile leaves out is Chervil's: a lake with an island, a festival green, woods at the ends, orchards, lawns and
// meadows in a slow patchwork, and a loose 170 m grid of gravel walks. With no `hollow` at all the land is Chervil's exactly.
import { noise2, clamp, smoothstep, lerp, hash2i, mod } from '../core/util.js';
import { DRUM } from '../core/drum.js';
import { PROFILE } from '../core/profile.js';
import { CALENDAR } from '../core/state.js';
import { BIOME as BIOME0, KIND_DEFAULTS, TREE_DEFAULTS, TEX_AVG, bytesOf, linOf, linRGB } from './land_kinds.js';

export const LAND = {
  R: DRUM.HOLLOW_R, C: 2 * Math.PI * DRUM.HOLLOW_R, L: DRUM.L,
  WATER: -0.35,                         // water surface, metres relative to the floor datum
  PAVILION: 170,                        // lift pavilions stand on a grid about this far apart
  PAV_Z0: 50,                           // ... with a row of them at z = 50 + 170 k
};
export const BIOME = BIOME0;
const C = LAND.C;
const HP = PROFILE.hollow || null;
// true when the drum gives no Hollow of its own: the land, water and lights are Chervil's, drawn as they always were
export const LEGACY = !HP;
const P0 = HP || {};
const S = P0.seed | 0;
const RELIEF = P0.relief !== undefined ? +P0.relief : 1;
const has = (k) => P0[k] !== undefined;
const warn = (m) => console.warn('[hollow] ' + PROFILE.id + ': ' + m);

export function wrapX(x) { return x - C * Math.floor(x / C + 0.5); }
// periodic noise in x (period C) so the land joins up round the drum
function pn(x, z, s, seed) { const u = (x / C + 0.5); const k = Math.round(C / s); const fx = u * k, xi = Math.floor(fx), t = fx - xi; const a = noise2(mod(xi, k), z / s, seed), b = noise2(mod(xi + 1, k), z / s, seed); const w = t * t * (3 - 2 * t); return a + (b - a) * w; }

// ---- kinds of ground (src/world/land_kinds.js), with the profile's changes and additions
const SURF_OF_TEX = { grass: 'grass', soil: 'grass', sand: 'sand', gravel: 'gravel', bark: 'gravel', stone: 'stone', concrete: 'stone', terrazzo: 'stone', tile: 'stone', mosaic: 'stone', planks: 'wood' };
const KN = {};                         // name -> kind
for (const n in KIND_DEFAULTS) KN[n] = Object.assign({ name: n }, KIND_DEFAULTS[n]);
{
  let next = 32;
  const PK = P0.kinds || {};
  for (const n in PK) {
    const src = PK[n] || {}, like = src.like ? KN[src.like] : null;
    if (src.like && !like) warn('kind ' + n + ' is like "' + src.like + '", which is not a kind');
    const base = KN[n] || Object.assign({ tex: 'grass', tint: [255, 255, 255] }, like || {}, { id: next++ });
    const k = Object.assign({}, base, src, { name: n, id: base.id });
    if (src.trees && !src.canopy) delete k.canopy;
    if (src.tints && !src.tint) delete k.tint; else if (src.tint && !src.tints) delete k.tints;
    KN[n] = k;
  }
}
// the walks are a kind too: their texture and tint come from PROFILE.hollow.paths
const PATHS0 = { step: 170, wander: 90, wscale: 260, skip: 0.38, width: 1.6, cover: 2.6, tex: 'gravel', tint: [235, 222, 200], lamps: 0.3, axis: true, round: true, z0: 50, edge: null };
const PP = P0.paths === false || P0.paths === null ? null : Object.assign({}, PATHS0, P0.paths || {});
if (PP) {
  if (P0.paths && P0.paths.width !== undefined && P0.paths.cover === undefined) PP.cover = PP.width * 1.625;
  KN.path = Object.assign({}, KN.path, { tex: PP.tex, tint: bytesOf(PP.tint, [235, 222, 200]) });
  if (P0.paths && P0.paths.surf) KN.path.surf = P0.paths.surf; else if (P0.paths && P0.paths.tex) KN.path.surf = SURF_OF_TEX[PP.tex] || 'gravel';
}
const KB = [];                          // id -> kind
for (const n in KN) {
  const k = KN[n];
  k.tint = bytesOf(k.tint, [255, 255, 255]);
  if (k.tints) k.tints = k.tints.map((t) => bytesOf(t, [255, 255, 255]));
  if (k.strips) k.strips = Object.assign({ w: 14, along: 'x', len: 60, gap: 0, gapTint: [150, 120, 95] }, k.strips, k.strips.patch ? { w: k.strips.patch, len: k.strips.patch } : {});
  if (k.strips) k.strips.gapTint = bytesOf(k.strips.gapTint, [150, 120, 95]);
  if (!k.size) k.size = [0.9, 0.7];
  if (k.cover === undefined) k.cover = 0.8;
  if (!k.surf) k.surf = SURF_OF_TEX[k.tex] || 'grass';
  KB[k.id] = k;
}
const kindOf = (name, fallback) => { if (name && KN[name]) return KN[name]; if (name) warn('no kind of ground called "' + name + '"'); return KN[fallback || 'lawn']; };
const treeOf = (k, n2) => { const t = k.tree; if (t === undefined) return 0; if (typeof t === 'number') return k.clump && n2 > k.clump[0] ? k.clump[1] : t; return t[0] + t[1] * n2; };

// ---- the plan
const BASE = kindOf(P0.base || 'lawn');
const ENDS = (has('ends') ? (P0.ends || []) : [{ kind: 'wood', depth: 700, wobble: 160 }]).map((e) => ({ k: kindOf(e.kind, 'wood'), depth: e.depth || 0, wobble: e.wobble || 0, at: e.at === 'front' ? -1 : e.at === 'back' ? 1 : 0 }));
const PATCH0 = { scale: 600, detail: 150, mix: 0.25, kinds: [{ kind: 'orchard', above: 0.58 }, { kind: 'meadow', below: 0.36 }] };
const PATCH = P0.patchwork === null || P0.patchwork === false ? null : Object.assign({}, PATCH0, P0.patchwork || {});
if (PATCH) PATCH.kinds = PATCH.kinds.map((p) => ({ k: kindOf(p.kind), above: p.above, below: p.below }));
const GREENS0 = [{ x: 10, z: 1790, rx: 150, rz: 230, kind: 'green', flatten: 2.2, margin: 0.25 }];
const GREENS = (has('greens') ? (P0.greens || []) : GREENS0).map((g) => ({
  x: g.x, z: g.z, rx: g.rx || g.r || 60, rz: g.rz || g.r || 60, rect: g.shape === 'rect', k: kindOf(g.kind || 'green'),
  flatten: g.flatten !== undefined ? g.flatten : 2.2, margin: g.margin !== undefined ? g.margin : 0.25, name: g.name || null, place: g.place || null, edge: kindOf(g.edge || (BASE.rows ? 'lawn' : BASE.name)),
  at: g.at || null, hard: !LEGACY && !g.soft }));
const WALL = P0.wall === null || P0.wall === false ? null : Object.assign({ kind: 'plaza', depth: 26 }, P0.wall || {});
if (WALL) WALL.k = kindOf(WALL.kind, 'plaza');

// areas: shapes of one kind laid over the patchwork, in order (later ones win). A feature that names a `ground` adds one.
function areaOf(a) {
  const o = { k: kindOf(a.kind), tree: a.tree, wobble: a.wobble || 0, ws: a.wscale || 90, flatten: a.flatten || 0, ex: 0, ez: 0, t: 0, cx: 0, cz: LAND.L / 2, hx: Infinity, hz: Infinity, r: 0, rx: 1, rz: 1 };
  if (a.disc) { o.t = 1; o.cx = a.disc[0]; o.cz = a.disc[1]; o.r = a.disc[2]; }
  else if (a.ellipse) { o.t = 2; o.cx = a.ellipse[0]; o.cz = a.ellipse[1]; o.rx = a.ellipse[2]; o.rz = a.ellipse[3]; }
  else {
    if (a.x) { o.cx = (a.x[0] + a.x[1]) / 2; o.hx = Math.abs(a.x[1] - a.x[0]) / 2; }
    if (a.z) { o.cz = (a.z[0] + a.z[1]) / 2; o.hz = Math.abs(a.z[1] - a.z[0]) / 2; }
  }
  // repeats: every [dx, dz] metres; count [nx, nz] copies (from the shape on, in + x and + z); x0, x1, z0, z1: only copies
  // whose middle lies between these. Out of range, a point is measured against the nearest copy that is laid.
  o.kx0 = -Infinity; o.kx1 = Infinity; o.kz0 = -Infinity; o.kz1 = Infinity;
  if (a.every) {
    o.ex = a.every[0] || 0; o.ez = a.every[1] || 0;
    const cnt = a.count === undefined ? null : Array.isArray(a.count) ? a.count : [o.ex ? a.count : 1, o.ez ? a.count : 1];
    if (cnt) { o.kx0 = 0; o.kx1 = (cnt[0] || 1) - 1; o.kz0 = 0; o.kz1 = (cnt[1] || 1) - 1; }
    if (o.ex && a.x0 !== undefined) o.kx0 = Math.max(o.kx0, Math.ceil((a.x0 - o.cx) / o.ex)); if (o.ex && a.x1 !== undefined) o.kx1 = Math.min(o.kx1, Math.floor((a.x1 - o.cx) / o.ex));
    if (o.ez && a.z0 !== undefined) o.kz0 = Math.max(o.kz0, Math.ceil((a.z0 - o.cz) / o.ez)); if (o.ez && a.z1 !== undefined) o.kz1 = Math.min(o.kz1, Math.floor((a.z1 - o.cz) / o.ez));
  }
  // a shape with no wobble keeps a straight (or truly round) edge on the near ground, unless it says soft: true
  o.hard = !LEGACY && !o.wobble && !a.soft;
  o.at = a.at || null;
  return o;
}
// a green as an area-like shape (for the edge tracking, the spatial index and timed greens)
function greenShape(g) { return { k: g.k, t: g.rect ? 0 : 2, cx: g.x, cz: g.z, hx: g.rx, hz: g.rz, rx: g.rx, rz: g.rz, r: 0, ex: 0, ez: 0, kx0: 0, kx1: 0, kz0: 0, kz1: 0, wobble: 0 }; }
const AREAS = [], TIMED = [];
for (const a of P0.areas || []) { const o = areaOf(a); (o.at ? TIMED : AREAS).push(o); }
// greens laid only at some hours (at: { from, to, days }) are not part of the land: hollow_land.js lays them over it
for (let i = GREENS.length - 1; i >= 0; i--) if (GREENS[i].at) { const g = GREENS.splice(i, 1)[0]; const s = greenShape(g); s.at = g.at; s.green = g; TIMED.push(s); }
for (const ft of P0.features || []) {
  if (!ft || !ft.ground) continue;
  const r = ft.groundR || ft.r || 20;
  AREAS.push(areaOf(ft.rect ? { kind: ft.ground, x: [ft.rect[0], ft.rect[2]], z: [ft.rect[1], ft.rect[3]], tree: 0, flatten: ft.flatten || 0 } : { kind: ft.ground, disc: [ft.x, ft.z, r], tree: 0, flatten: ft.flatten !== undefined ? ft.flatten : 1.5 }));
}
// a point folded onto the nearest copy of a repeated shape: sets FD.x, FD.z (offsets from the copy's middle)
const FD = { x: 0, z: 0 };
function fold(a, x, z) {
  let dx = wrapX(x - a.cx), dz = z - a.cz;
  if (a.ex) { let k = Math.round(dx / a.ex); if (k < a.kx0) k = a.kx0; else if (k > a.kx1) k = a.kx1; dx -= a.ex * k; }
  if (a.ez) { let k = Math.round(dz / a.ez); if (k < a.kz0) k = a.kz0; else if (k > a.kz1) k = a.kz1; dz -= a.ez * k; }
  FD.x = dx; FD.z = dz;
}
// metres from a shape's edge (no wobble), + inside: exact for discs and rectangles' sides, close for ellipses and corners
function edgeM(a, dx, dz) {
  if (a.t === 1) return a.r - Math.sqrt(dx * dx + dz * dz);
  if (a.t === 2) { const ux = dx / a.rx, uz = dz / a.rz; return (1 - Math.sqrt(ux * ux + uz * uz)) * Math.min(a.rx, a.rz); }
  return Math.min(a.hx - Math.abs(dx), a.hz - Math.abs(dz));
}
// metres inside a shape (an area, or a timed area or green): for drawing an overlay of it with a straight edge
export function shapeEdge(a, x, z) { fold(a, x, z); return edgeM(a, FD.x, FD.z); }
// how far inside an area (x, z) is: 0 at its edge, 1 at its middle; -1 outside
function inArea(a, x, z) {
  fold(a, x, z); const dx = FD.x, dz = FD.z;
  // far outside an area the edge's wobble cannot matter: do not work the noise out for it (it is most of the cost)
  if (a.wobble) {
    const m = 0.55 * Math.abs(a.wobble);
    if (a.t === 1) { const R = a.r + m; if (dx * dx + dz * dz > R * R) return -1; }
    else if (a.t === 2) { const R = 1 + m / Math.min(a.rx, a.rz), ux = dx / a.rx, uz = dz / a.rz; if (ux * ux + uz * uz > R * R) return -1; }
    else if (a.hx - Math.abs(dx) + m <= 0 || a.hz - Math.abs(dz) + m <= 0) return -1;
  }
  const w = a.wobble ? (pn(x, z, a.ws, 77 + S) - 0.5) * a.wobble : 0;
  if (a.t === 1) { const d = Math.sqrt(dx * dx + dz * dz), R = a.r + w; return d < R ? 1 - d / R : -1; }
  if (a.t === 2) { const R = 1 + w / Math.min(a.rx, a.rz), d = Math.sqrt((dx / a.rx) * (dx / a.rx) + (dz / a.rz) * (dz / a.rz)); return d < R ? 1 - d / R : -1; }
  const ix = a.hx - Math.abs(dx) + w, iz = a.hz - Math.abs(dz) + w;
  if (!(ix > 0 && iz > 0)) return -1;
  return Math.min(a.hx === Infinity ? 1 : ix / a.hx, a.hz === Infinity ? 1 : iz / a.hz);
}

// ---- water. Each body gives a field: > 0 inside the water, in its own units, with its shore band, beach band and depth
// in the same units. The body with the largest field (in shore bands) decides a point.
const WATER0 = [{ kind: 'lake', x: 760, z: 1850, rx: 640, rz: 560, islands: [{ x: 620, z: 1760, rx: 70, rz: 110 }], sheet: [20, 1560, 1150, 2560, 78, 70] }];
const NAMES = { lake: 'the lake', pond: 'the pond', canal: 'the canal', river: 'the river', sea: 'the water', pool: 'the water', mirror: 'the water mirror' };
function edgeOf(e, b) {
  if (e === 'quay' || e === 'stone') { b.beach = b.shore; b.beachK = KN.quay.id; b.bank = e === 'stone' ? 0.3 : 0.55; }
  else if (e === 'grass' || e === 'bank') { b.beach = -1; b.beachK = -1; }
  else if (e === 'beach') { b.beachK = KN.beach.id; }
}
function waterOf(w, i) {
  const kind = w.kind || 'lake';
  const b = { kind, i, name: w.name || NAMES[kind] || 'the water', edge: w.edge, sheet: w.sheet || null, shore: 0.12, beach: 0.05, depthK: 9, maxDepth: 2.0, bank: 0.25, beachK: KN.beach.id, f: null, spec: w };
  const s1 = (w.seed !== undefined ? w.seed : 11 + S + i * 7);
  if (kind === 'lake' || kind === 'pond') {
    const pond = kind === 'pond', cx = w.x || 0, cz = w.z !== undefined ? w.z : LAND.L / 2, rx = w.rx || w.r || (pond ? 60 : 400), rz = w.rz || w.r || (pond ? 60 : 300);
    const wob = w.wobble !== undefined ? w.wobble : (pond ? 0.3 : 0.55), fine = w.fine !== undefined ? w.fine : 0.14, ns = w.wscale || (pond ? Math.max(40, rx) : 260), ns2 = pond ? 30 : 70;
    const isl = (w.islands || []).map((q) => ({ x: q.x, z: q.z, rx: q.rx || q.r || 40, rz: q.rz || q.r || 40, k: q.k !== undefined ? q.k : 0.9 }));
    b.f = (x, z) => {
      const dx = wrapX(x - cx) / rx, dz = (z - cz) / rz;
      let d = 1 - Math.sqrt(dx * dx + dz * dz);
      d += (pn(x, z, ns, s1) - 0.5) * wob + (pn(x, z, ns2, s1 + 1) - 0.5) * fine;
      if (LEGACY) for (let j = 0; j < isl.length; j++) { const q = isl[j], ix = wrapX(x - q.x) / q.rx, iz = (z - q.z) / q.rz; d -= Math.max(0, 1 - Math.sqrt(ix * ix + iz * iz)) * q.k; }
      return d;
    };
    b.bbox = [cx - rx * 1.6, cz - rz * 1.6, cx + rx * 1.6, cz + rz * 1.6];
    if (w.edge) edgeOf(w.edge, b);
  } else if (kind === 'canal' || kind === 'river') {
    // metres: f is the distance inside the bank. A canal is straight: from/to, or x (the whole length), or z (right round).
    const river = kind === 'river', hw0 = (w.width || (river ? 36 : 14)) / 2, wander = river ? (w.wander !== undefined ? w.wander : 110) : 0, sc = w.wscale || 700;
    const z0 = w.z0 !== undefined ? w.z0 : 120, z1 = w.z1 !== undefined ? w.z1 : LAND.L - 120;
    b.shore = river ? 7 : 2.5; b.beach = river ? 2 : 2.5; b.depthK = river ? 0.12 : 0.5; b.maxDepth = river ? 2.2 : 1.4; b.bank = river ? 0.25 : 0.55; b.beachK = river ? KN.beach.id : KN.quay.id;
    if (w.edge) edgeOf(w.edge, b);
    if (w.from && w.to) {
      const ax = w.from[0], az = w.from[1], ex = wrapX(w.to[0] - ax), ez = w.to[1] - az, l2 = ex * ex + ez * ez || 1;
      b.f = (x, z) => { const px = wrapX(x - ax), pz = z - az; const t = clamp((px * ex + pz * ez) / l2, 0, 1); const qx = px - ex * t, qz = pz - ez * t; return hw0 - Math.sqrt(qx * qx + qz * qz); };
      b.bbox = [Math.min(ax, ax + ex) - hw0 - 20, Math.min(az, az + ez) - hw0 - 20, Math.max(ax, ax + ex) + hw0 + 20, Math.max(az, az + ez) + hw0 + 20];
    } else if (w.z !== undefined && w.x === undefined) {
      const cz = w.z;
      // its course and width, tabulated once a metre right round (the noise is costly and the bake asks half a million times)
      const NT = Math.ceil(C), OFF = new Float32Array(NT + 1), HW = new Float32Array(NT + 1);
      for (let i = 0; i <= NT; i++) { const x = -C / 2 + i * C / NT; OFF[i] = wander ? (pn(x, 0, sc, s1) - 0.5) * 2 * wander : 0; HW[i] = river ? hw0 * (0.75 + 0.5 * pn(x, 0, sc * 0.6, s1 + 1)) : hw0; }
      b.f = (x, z) => { const u = (wrapX(x) / C + 0.5) * NT, i = Math.min(NT - 1, Math.max(0, Math.floor(u))), a = u - i; const off = OFF[i] + (OFF[i + 1] - OFF[i]) * a, hw = HW[i] + (HW[i + 1] - HW[i]) * a; return hw - Math.abs(z - cz - off); };
      b.bbox = [-C / 2, cz - wander - hw0 * 2 - 20, C / 2, cz + wander + hw0 * 2 + 20];
    } else {
      const cx = w.x || 0;
      const NT = Math.ceil(LAND.L), OFF = new Float32Array(NT + 1), HW = new Float32Array(NT + 1);
      for (let i = 0; i <= NT; i++) { const z = i * LAND.L / NT; OFF[i] = wander ? (noise2(s1 * 3.1, z / sc, s1) - 0.5) * 2 * wander : 0; HW[i] = river ? hw0 * (0.75 + 0.5 * noise2(s1 * 1.7, z / (sc * 0.6), s1 + 1)) : hw0; }
      b.f = (x, z) => {
        const u = clamp(z / LAND.L, 0, 1) * NT, i = Math.min(NT - 1, Math.floor(u)), a = u - i, off = OFF[i] + (OFF[i + 1] - OFF[i]) * a, hw = HW[i] + (HW[i + 1] - HW[i]) * a;
        return Math.min(hw - Math.abs(wrapX(x - cx - off)), z - z0, z1 - z);
      };
      b.bbox = [cx - wander - hw0 * 2 - 20, z0 - 20, cx + wander + hw0 * 2 + 20, z1 + 20];
    }
  } else if (kind === 'pool' || kind === 'mirror') {
    // metres: a basin with straight sides (rect: [x0, z0, x1, z1], corner: radius) or round (disc: [x, z, r])
    const mirror = kind === 'mirror';
    b.shore = 2; b.beach = 2; b.depthK = 0.4; b.maxDepth = mirror ? 0.35 : 1.2; b.bank = mirror ? 0.3 : 0.4; b.beachK = KN.quay.id;
    if (w.edge) edgeOf(w.edge, b);
    if (w.disc) { const cx = w.disc[0], cz = w.disc[1], r = w.disc[2]; b.f = (x, z) => { const dx = wrapX(x - cx), dz = z - cz; return r - Math.sqrt(dx * dx + dz * dz); }; b.bbox = [cx - r - 20, cz - r - 20, cx + r + 20, cz + r + 20]; }
    else {
      const R = w.rect || [-50, 1800, 50, 1950], cx = (R[0] + R[2]) / 2, cz = (R[1] + R[3]) / 2, hx = Math.abs(R[2] - R[0]) / 2, hz = Math.abs(R[3] - R[1]) / 2, rr = Math.min(w.corner || 0, hx, hz);
      b.f = (x, z) => { const qx = Math.abs(wrapX(x - cx)) - (hx - rr), qz = Math.abs(z - cz) - (hz - rr); const ox = Math.max(qx, 0), oz = Math.max(qz, 0); return -(Math.sqrt(ox * ox + oz * oz) + Math.min(Math.max(qx, qz), 0) - rr); };
      b.bbox = [cx - hx - 20, cz - hz - 20, cx + hx + 20, cz + hz + 20];
    }
  } else if (kind === 'sea') {
    // most of the floor is water: a slow noise above a level chosen so that `cover` of the floor (between z0 and z1) is wet
    const sc = w.scale || 1100, z0 = w.z0 !== undefined ? w.z0 : 160, z1 = w.z1 !== undefined ? w.z1 : LAND.L - 160, cover = w.cover !== undefined ? w.cover : 0.7;
    const isl = (w.islands || []).map((q) => ({ x: q.x, z: q.z, r: q.r || 120, k: q.k !== undefined ? q.k : 0.5 }));
    const raw = (x, z) => pn(x, z, sc, s1) * 0.72 + pn(x, z, sc / 3.3, s1 + 1) * 0.2 + pn(x, z, sc / 11, s1 + 2) * 0.08;
    const v = []; for (let i2 = 0; i2 < 2400; i2++) v.push(raw((hash2i(i2, 1, 5) - 0.5) * C, z0 + hash2i(i2, 2, 5) * (z1 - z0)));
    v.sort((a, c) => a - c); const lev = v[Math.min(v.length - 1, Math.floor((1 - cover) * v.length))];
    b.shore = 0.03; b.beach = 0.012; b.depthK = 40; b.maxDepth = 4; b.bank = 0.3;
    if (w.edge) edgeOf(w.edge, b);
    b.f = (x, z) => {
      let d = raw(x, z) - lev;
      if (z < z0) d -= (z0 - z) * 0.004; else if (z > z1) d -= (z - z1) * 0.004;
      for (let j = 0; j < isl.length; j++) { const q = isl[j], dx = wrapX(x - q.x), dz = z - q.z; d -= Math.max(0, 1 - Math.sqrt(dx * dx + dz * dz) / q.r) * q.k; }
      return d;
    };
    b.bbox = [-C / 2, z0 - 200, C / 2, z1 + 200];
  } else { warn('no kind of water called "' + kind + '"'); return null; }
  // metres to one unit of the body's field (roughly)
  b.m = kind === 'lake' || kind === 'pond' ? Math.min(w.rx || w.r || 400, w.rz || w.r || 300) : kind === 'sea' ? (w.scale || 1100) / 1.5 : 1;
  if (!LEGACY) dryCuts(b, w);
  return b;
}
// Dry ground cut out of a body of water: its islands (a lake's or pond's, and the hard core of a sea's) and causeways
// (causeways: [{ from: [x, z], to: [x, z], width: 10, kind: 'quay', top: 0.7 }]). Each stands above the water with a
// shore round it; b.lift(x, z) says how far inside one a point is, for landAt to raise the ground there.
// An island's shore: 'beach' (the water's own beach or edge round it, rising gently: a lake's or pond's default), or
// 'stone' / 'none' (a crisp edge straight out of the water, `top` metres up: of 'quay' stone, or of the island's own kind;
// the default in pools, mirrors, canals and rivers). Causeways always have a crisp edge.
function dryCuts(b, w) {
  const cuts = [];
  if (b.kind !== 'sea') for (const q of w.islands || []) {
    const shore = q.shore || (b.kind === 'lake' || b.kind === 'pond' ? 'beach' : 'stone'), crisp = shore !== 'beach';
    if (shore !== 'beach' && shore !== 'stone' && shore !== 'none') warn('an island\'s shore is beach, stone or none, not "' + shore + '"');
    const k = crisp ? kindOf(q.kind || (shore === 'stone' ? 'quay' : BASE.name)) : q.kind ? kindOf(q.kind) : null;
    cuts.push({ e: 1, x: q.x, z: q.z, rx: q.rx || q.r || 40, rz: q.rz || q.r || 40, h: q.h !== undefined ? q.h : crisp ? 0 : 1.5, top: q.top !== undefined ? q.top : 0.7, k, crisp });
  }
  if (b.kind === 'sea') for (const q of w.islands || []) cuts.push({ e: 1, x: q.x, z: q.z, rx: (q.r || 120) * 0.5, rz: (q.r || 120) * 0.5, h: q.h !== undefined ? q.h : 2, top: 0.7, k: q.kind ? kindOf(q.kind) : null, crisp: false });
  for (const c of w.causeways || []) {
    if (!c.from || !c.to) continue;
    const ax = c.from[0], az = c.from[1], ex = wrapX(c.to[0] - ax), ez = c.to[1] - az;
    cuts.push({ e: 0, ax, az, ex, ez, l2: ex * ex + ez * ez || 1, hw: (c.width || 10) / 2, top: c.top !== undefined ? c.top : 0.7, h: 0, k: kindOf(c.kind || 'quay'), crisp: true });
  }
  if (!cuts.length) return;
  // metres inside cut c (+ inside)
  const inCut = (c, x, z) => {
    if (c.e) { const ux = wrapX(x - c.x) / c.rx, uz = (z - c.z) / c.rz; return (1 - Math.sqrt(ux * ux + uz * uz)) * Math.min(c.rx, c.rz); }
    const px = wrapX(x - c.ax), pz = z - c.az, t = clamp((px * c.ex + pz * c.ez) / c.l2, 0, 1), qx = px - c.ex * t, qz = pz - c.ez * t;
    return c.hw - Math.sqrt(qx * qx + qz * qz);
  };
  const f0 = b.f, m = b.m; b.f0 = f0;             // (the water without its islands and causeways)
  b.f = (x, z) => { let d = f0(x, z); for (let i = 0; i < cuts.length; i++) { const s = -inCut(cuts[i], x, z) / m; if (s < d) d = s; } return d; };
  // the deepest cut a point is in: LIFT = { s: metres inside, c: the cut }, or s < 0
  b.lift = (x, z) => { LIFT.s = -1e9; LIFT.c = null; for (let i = 0; i < cuts.length; i++) { const s = inCut(cuts[i], x, z); if (s > LIFT.s) { LIFT.s = s; LIFT.c = cuts[i]; } } return LIFT; };
}
const LIFT = { s: -1, c: null };
const WATERS = (has('water') ? (P0.water || []) : WATER0).map(waterOf).filter(Boolean);
const NW = WATERS.length;
for (const b of WATERS) { const q = b.bbox || [-C / 2, 0, C / 2, LAND.L]; b.cb = [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2, Math.min(C, (q[2] - q[0]) / 2 + 140), (q[3] - q[1]) / 2 + 140]; }
// metres to one unit of each body's field (roughly), for keeping the dry ground round water above the water's surface
for (let i = 0; i < NW; i++) { const b = WATERS[i], w = b.spec; b.i = i; b.m = b.kind === 'lake' || b.kind === 'pond' ? Math.min(w.rx || w.r || 400, w.rz || w.r || 300) : b.kind === 'sea' ? (w.scale || 1100) / 1.5 : 1; }

// ---- the spatial index: which areas, greens and water bodies can matter in each 50 m square of the floor, so a drum with
// many shapes does not test every one at every point. Chervil (with no `hollow`) has none: its land is worked as it always was.
let EDGE_M = 3;                         // metres outside a straight edge at which landAt still reports it (hk, hd): the ground rings set it
const EDGE_MAX = 50;
export function edgeMargin(m) { EDGE_M = Math.min(EDGE_MAX, m); }
const BG = 50, BNX = Math.ceil(C / BG), BNZ = Math.ceil(LAND.L / BG);
function binOf(x, z) { let i = Math.floor((x + C / 2) / BG), j = Math.floor(z / BG); if (i < 0) i = 0; else if (i >= BNX) i = BNX - 1; if (j < 0) j = 0; else if (j >= BNZ) j = BNZ - 1; return j * BNX + i; }
const BINS = LEGACY ? null : (() => {
  const bins = new Array(BNX * BNZ), hdg = BG * 0.7072 + EDGE_MAX + 2, seen = new Map();
  for (let j = 0; j < BNZ; j++) for (let i = 0; i < BNX; i++) {
    const cx = -C / 2 + (i + 0.5) * BG, cz = (j + 0.5) * BG, a = [], g = [], w = [];
    for (let k = 0; k < AREAS.length; k++) {
      const s = AREAS[k]; fold(s, cx, cz);
      const wob = s.wobble ? 0.55 * Math.abs(s.wobble) * (s.t === 2 ? Math.max(s.rx, s.rz) / Math.min(s.rx, s.rz) : 1) : 0;
      if (edgeM(s, FD.x, FD.z) > -(hdg + wob)) a.push(k);
    }
    for (let k = 0; k < GREENS.length; k++) {
      const q = GREENS[k], gx = wrapX(cx - q.x) / q.rx, gz = (cz - q.z) / q.rz;
      const s = q.rect ? Math.min(q.rx * (1 - Math.abs(gx)), q.rz * (1 - Math.abs(gz))) : (1 - Math.sqrt(gx * gx + gz * gz)) * Math.min(q.rx, q.rz);
      if (s > -(hdg + q.margin * Math.max(q.rx, q.rz) * (q.rect ? 1 : Math.max(q.rx, q.rz) / Math.min(q.rx, q.rz)))) g.push(k);
    }
    for (let k = 0; k < NW; k++) { const b = WATERS[k].cb; if (Math.abs(cz - b[1]) <= b[3] + BG && Math.abs(wrapX(cx - b[0])) <= b[2] + BG) w.push(k); }
    const key = a.join(',') + '|' + g.join(',') + '|' + w.join(',');
    let bin = seen.get(key); if (!bin) { bin = { a: Int16Array.from(a), g: Int16Array.from(g), w: Int16Array.from(w) }; seen.set(key, bin); }
    bins[j * BNX + i] = bin;
  }
  return bins;
})();

// ---- the walks: a loose grid (step metres apart, wandering, with some stretches left as grass)
const PSX = PP ? (Array.isArray(PP.step) ? PP.step[0] : PP.step) : 170, PSZ = PP ? (Array.isArray(PP.step) ? PP.step[1] : PP.step) : 170;
const PHX = PSX / 2, PHZ = PSZ / 2, PW = PP ? PP.width : 1.6, PFADE = PW === 1.6 ? 4.5 : PW + 2.9;
const PATH_IDS = []; for (const k of KB) if (k && k.noPath) PATH_IDS[k.id] = 1;

// ---- light and air over the floor
const L0 = P0.light || {};
const num = (v, d) => (v !== undefined && v !== null ? +v : d);
const vec3 = (v, d) => (Array.isArray(v) && v.length === 3 && typeof v[0] === 'number' && v[0] <= 4 ? v : typeof v === 'string' ? linRGB(v) : d);
const mulOf = (v) => { if (!v) return [1, 1, 1]; if (Array.isArray(v) && v[0] <= 4) return v; const b = bytesOf(v, [255, 255, 255]); return [linOf(b[0]), linOf(b[1]), linOf(b[2])]; };
export const LIGHT = {
  power: num(L0.power, 34 * num(CALENDAR.sun, 1)),     // the sunline's full strength (Chervil's is 34; the clock's `sun` scales it)
  kNoon: num(L0.kNoon, 5600), kLow: num(L0.kLow, 2600), // its colour temperature at noon, and at the ends of the day
  tint: mulOf(L0.tint),                                // and a tint laid over that
  glowSky: vec3(L0.glowSky, [0.5, 0.56, 0.42]), glowGround: vec3(L0.glowGround, [0.3, 0.36, 0.22]),      // the open sky's bounce light
  bounce: vec3(L0.bounce, [0.085, 0.095, 0.07]), night: vec3(L0.night, [0.012, 0.013, 0.014]),          // the far bank's own glow by day, by night
  haze: L0.haze ? { color: vec3(L0.haze.color, [0.5, 0.55, 0.6]), dist: num(L0.haze.dist, 1800), amount: num(L0.haze.amount, 0.7), lift: num(L0.haze.lift, 0.15) } : null,
  far: L0.far ? { tint: vec3(L0.far.tint, [0.4, 0.45, 0.5]), mix: num(L0.far.mix, 0.25) } : null,
  env: L0.env || null,
};
// the far bank's colour from afar is the bake's; a far tint is laid over it (the sky tint of the far side seen overhead)
const FARTINT = LIGHT.far;

// ---- trees: the kinds the land actually uses, in the order of TREE_DEFAULTS then the profile's own
const TN = {};
for (const n in TREE_DEFAULTS) TN[n] = Object.assign({ name: n }, TREE_DEFAULTS[n]);
for (const n in P0.trees || {}) {
  const src = P0.trees[n] || {}, like = src.like ? TN[src.like] : null;
  const t = Object.assign({ name: n }, TN[n] || like || TN.park, src, { name: n });
  if ((src.crown || src.like) && !src.canopy && (src.crown || (like && !like.canopy))) delete t.canopy;
  TN[n] = t;
}
const usedKinds = new Set([BASE, ...ENDS.map((e) => e.k), ...(PATCH ? PATCH.kinds.map((p) => p.k) : []), ...AREAS.map((a) => a.k), ...GREENS.map((g) => g.k), ...GREENS.map((g) => g.edge), WALL ? WALL.k : null].filter(Boolean));
// (a tree that lands in a row kind off its row, or in a kind that names no trees, is one of the base kind's)
const usedTrees = new Set();
const addTrees = (k) => { for (const t of k.trees || []) { if (TN[t[0]]) usedTrees.add(t[0]); else warn('kind ' + k.name + ' grows "' + t[0] + '", which is not a tree'); } };
for (const k of usedKinds) {
  if (!k.tree && !AREAS.some((a) => a.k === k && a.tree)) continue;
  addTrees(k); if (k.rows || !(k.trees && k.trees.length)) addTrees(BASE);
}
if ([...usedKinds].some((k) => k.rows)) for (const g of GREENS) if (g.margin > 0) { addTrees(g.edge); if (!(g.edge.trees && g.edge.trees.length)) addTrees(BASE); }
export const SPECIES = Object.keys(TN).filter((n) => usedTrees.has(n)).map((n) => TN[n]);
const SPI = {}; SPECIES.forEach((t, i) => { SPI[t.name] = i; });
const canopyOfTree = (t) => t.canopy || (() => { const c = linRGB(t.crown || '#a9c890'); return [TEX_AVG.grass[0] * c[0] * 1.2, TEX_AVG.grass[1] * c[1] * 1.2, TEX_AVG.grass[2] * c[2] * 1.2]; })();
for (const t of SPECIES) t.canopyLin = canopyOfTree(t);
// per kind: cumulative weights of its trees (as indices into SPECIES), and its canopy from afar
for (const k of KB) {
  if (!k) continue;
  const list = (k.trees || []).filter((t) => SPI[t[0]] !== undefined); let sum = 0; for (const t of list) sum += t[1];
  k.cum = []; let acc = 0; for (const t of list) { acc += t[1] / (sum || 1); k.cum.push([acc, SPI[t[0]]]); }
  if (k.cum.length) k.cum[k.cum.length - 1][0] = 2;
  if (!k.canopy) { const c = [0, 0, 0]; for (const t of list) { const cl = TN[t[0]].canopyLin; for (let q = 0; q < 3; q++) c[q] += cl[q] * t[1] / (sum || 1); } k.canopy = list.length ? c : [0.045, 0.125, 0.028]; }
}

// ---- the end walls: { front: {...}, back: {...} } or one spec for both (`both`). Fields in src/drums/README.md, "The Hollow".
// the stone of each material, linear (Chervil's walls are 'stone')
const WALL_MATS = { stone: [0.6, 0.54, 0.45], limewash: [0.8, 0.78, 0.72], brick: [0.36, 0.14, 0.08], concrete: [0.45, 0.44, 0.41], slate: [0.12, 0.13, 0.15],
  timber: [0.3, 0.18, 0.09], render: [0.66, 0.6, 0.48], tile: [0.6, 0.57, 0.5], glass: [0.2, 0.26, 0.3] };
function wallOf(w) {
  w = w || {};
  if (w.material && !WALL_MATS[w.material]) warn('no wall material called "' + w.material + '"');
  const base = w.color ? linRGB(w.color) : WALL_MATS[w.material] || WALL_MATS.stone, t = w.tint ? linRGB(w.tint) : [1, 1, 1];
  return {
    color: [base[0] * t[0], base[1] * t[1], base[2] * t[2]],          // linear albedo of the stone
    green: w.green !== undefined ? +w.green : 1, windows: w.windows !== undefined ? +w.windows : 1, lit: w.lit !== undefined ? +w.lit : 1,
    bands: w.bands || [], chart: w.chart || null, paint: w.paint || null,
  };
}
function wallsOf(ws) {
  if (LEGACY) return null;
  ws = ws || {};
  return { front: wallOf(ws.front || ws.both), back: wallOf(ws.back || ws.both) };
}

// ---- the pavilions: on a grid (every [sx, sz] metres, Chervil's 170, with rows at z = z0 + k sz) or in rows (rows: [z, ...])
const PV0 = (!LEGACY && P0.pavilions) || null;
const PVX = PV0 ? (Array.isArray(PV0.every) ? PV0.every[0] : PV0.every || 170) : 170, PVZ = PV0 ? (Array.isArray(PV0.every) ? PV0.every[1] : PV0.every || 170) : 170;
const PVX0 = PV0 ? PV0.x0 || 0 : 0, PVZ0 = PV0 && PV0.z0 !== undefined ? PV0.z0 : 50, PVROWS = PV0 && PV0.rows ? PV0.rows.slice().sort((a, c) => a - c) : null;
// PAV.gridOf(x, z) -> { ix, iz }: the nearest place a pavilion may stand; PAV.posOf(ix, iz) -> { x, z }, or null past the last row
export const PAV = {
  custom: !!PV0, every: PVX, rows: PVROWS,
  gridOf(x, z) {
    const ix = Math.round((wrapX(x) - PVX0) / PVX);
    if (!PVROWS) return { ix, iz: Math.round((z - PVZ0) / PVZ) };
    let iz = 0; for (let k = 1; k < PVROWS.length; k++) if (Math.abs(PVROWS[k] - z) < Math.abs(PVROWS[iz] - z)) iz = k;
    return { ix, iz };
  },
  posOf(ix, iz) {
    if (PVROWS && (iz < 0 || iz >= PVROWS.length)) return null;
    return { x: PVX0 + ix * PVX, z: PVROWS ? PVROWS[iz] : PVZ0 + iz * PVZ };
  },
};

// ---- everything else a drum's Hollow says about itself, for src/places/hollow_land.js, pavilions.js and drum modules
export const HOLLOW = {
  legacy: LEGACY, kinds: KN, base: BASE.name, water: WATERS, greens: GREENS, paths: PP, light: LIGHT, wall: WALL,
  zone: Object.assign({ name: 'The Hollow', sub: null, place: null }, P0.zone || {}),
  spawn: P0.spawn || null,                              // { x, z, yaw } or null: by a pavilion near the middle, facing a view
  reserve: P0.reserve || null,                          // [{ x, z, r, name }]: no pavilion stands inside these
  pavilion: Object.assign({ tints: ['#2f6f73', '#8a2f3c', '#33407a', '#6b7a3a', '#5b3a6e', '#a8412b'], stone: '#c9bda6', roof: '#efe5d1', columns: '#2f3a36', lantern: '#ffe9c0' }, P0.pavilion || {}),
  features: P0.features || [],
  // straight-edged shapes (and the shores of water, which are crisp too): the ground rings draw them as overlays
  hardEdges: !LEGACY && (AREAS.some((a) => a.hard) || GREENS.some((g) => g.hard) || WATERS.length > 0 || TIMED.length > 0),
  timed: TIMED,                                       // areas and greens laid only at some hours: [{ ...shape, k: kind, at: { from, to, days } }]
  walls: wallsOf(P0.walls),                             // the end walls' paint: { front, back } (src/places/hollow_walls.js), or null
  waterLook: Object.assign({ body: [0.012, 0.045, 0.05], shallow: [0.1, 0.26, 0.27], deep: [0.012, 0.06, 0.12], bedShallow: [210, 205, 180], bedDeep: [70, 110, 110] }, P0.waterLook || {}),
  textures: [],
};
{
  const tex = new Set(['grass', 'sand', 'gravel', 'stone', 'soil']); for (const k of KB) if (k) { tex.add(k.tex); for (const t of k.texs || []) tex.add(t); }
  HOLLOW.textures = [...tex];
}

// Paths: a loose grid of walks, wandering a little.
function pathDist(x, z) {
  const w1 = PP.wander ? (pn(x, z, PP.wscale, 21 + S) - 0.5) * PP.wander : 0, w2 = PP.wander ? (pn(x, z, PP.wscale, 22 + S) - 0.5) * PP.wander : 0;
  const ax = x + w1 + PHX - (PP.x0 || 0), az = z + w2 + PHZ - PP.z0;
  let gx = Math.abs(mod(ax, PSX) - PHX), gz = Math.abs(mod(az, PSZ) - PHZ);
  // not every stretch of the grid is a path: some are left as grass, so the walks read as walks, not graph paper
  const ix = Math.floor(ax / PSX), iz = Math.floor(az / PSZ);
  if (!PP.axis || hash2i(Math.round(ax / PSX), iz, 31 + S) < PP.skip) gx = 99;
  if (!PP.round || hash2i(ix, Math.round(az / PSZ), 32 + S) < PP.skip) gz = 99;
  return Math.min(gx, gz);
}
// which of a kind's tints a point takes (strips of a field, plots of a garden); 255 is the bare gap between strips
function variantOf(k, x, z) {
  const s = k.strips, n = k.tints.length;
  if (!s) return (hash2i(Math.floor(x / 40), Math.floor(z / 40), 91 + S) * n) | 0;
  const a = s.along === 'z' ? x : z, b = s.along === 'z' ? z : x;         // a runs across the strips, b along them
  const ia = Math.floor(a / s.w), ib = Math.floor(b / s.len);
  if (s.gap && (a - ia * s.w < s.gap || b - ib * s.len < s.gap * 0.6)) return 255;
  return (hash2i(ia, ib, 91 + S) * n) | 0;
}

const out = { biome: 0, h: 0, hr: 0, shade: 0, tree: 0, wet: 0, pd: 99, vr: 0, body: -1, hk: -1, hd: -1e9, ub: -1 };
// What is at (x, z): fills and returns a shared object { biome, h (height in m), shade (0..1 variation), tree (tree density 0..1),
// wet (1 in water), pd (distance to the nearest walk's middle), vr (which tint of a striped kind), body (index of the water body
// whose water or shore this is, else -1) }. The object is reused by the next call: copy what you need.
export function landAt(x, z) {
  x = wrapX(x);
  const o = out; o.wet = 0; o.vr = 0; o.body = -1;
  const n1 = pn(x, z, 420, 1 + S), n2 = pn(x, z, 130, 2 + S), n3 = pn(x, z, 37, 3 + S);
  let h = (n1 - 0.5) * 5.0 + (n2 - 0.5) * 1.6 + (n3 - 0.5) * 0.35;
  if (RELIEF !== 1) h *= RELIEF;
  o.shade = n3;
  const dEnd = Math.min(z, LAND.L - z);                       // distance to the nearer end wall
  let biome = BASE.id, tree = 0, set = false;
  // the bands under the end walls (Chervil's dim woods), then the big patchwork by a slow noise, then the base kind
  for (let i = 0; i < ENDS.length; i++) {
    const e = ENDS[i]; if (e.at !== 0 && (e.at < 0) !== (z < LAND.L / 2)) continue;
    if (dEnd < e.depth + (n2 - 0.5) * e.wobble) { biome = e.k.id; tree = treeOf(e.k, n2); set = true; break; }
  }
  if (!set && PATCH) {
    const patch = pn(x, z, PATCH.scale, 5 + S) + (pn(x, z, PATCH.detail, 6 + S) - 0.5) * PATCH.mix;
    for (let i = 0; i < PATCH.kinds.length; i++) { const p = PATCH.kinds[i]; if (p.above !== undefined ? patch > p.above : patch < p.below) { biome = p.k.id; tree = treeOf(p.k, n2); set = true; break; } }
  }
  if (!set) { biome = BASE.id; tree = treeOf(BASE, n2); }
  // the shapes near this point (the spatial index; everything in Chervil, which has none)
  const bin = BINS ? BINS[binOf(x, z)] : null;
  // a straight-edged shape near the point: its kind (hk), metres inside it (hd, + inside) and the ground under it (ub)
  let hk = -1, hd = -1e9, ub = -1;
  // the profile's areas, in order
  const na = bin ? bin.a.length : AREAS.length;
  for (let q = 0; q < na; q++) {
    const a = AREAS[bin ? bin.a[q] : q];
    if (a.hard) {
      fold(a, x, z); const s = edgeM(a, FD.x, FD.z);
      if (s <= 0) { if (s > -EDGE_M) { hk = a.k.id; hd = s; ub = -1; } continue; }
      hk = a.k.id; hd = s; ub = biome;
      biome = a.k.id; tree = a.tree !== undefined ? a.tree : treeOf(a.k, n2);
      if (a.flatten) h *= clamp(1 - inArea(a, x, z) * a.flatten, 0, 1);
      continue;
    }
    const e = inArea(a, x, z); if (e < 0) continue;
    biome = a.k.id; tree = a.tree !== undefined ? a.tree : treeOf(a.k, n2); hk = -1;
    if (a.flatten) h *= clamp(1 - e * a.flatten, 0, 1);
  }
  const steps = KB[biome].steps; if (steps) h = Math.round(h / steps) * steps;
  // the greens: open ground, levelled toward the middle; orchard rows stand back from their edge
  const ng = bin ? bin.g.length : GREENS.length;
  for (let q = 0; q < ng; q++) {
    const g = GREENS[bin ? bin.g[q] : q], gx = wrapX(x - g.x) / g.rx, gz = (z - g.z) / g.rz;
    const green = g.rect ? 1 - Math.max(Math.abs(gx), Math.abs(gz)) : 1 - Math.sqrt(gx * gx + gz * gz);
    if (g.hard) {
      const s = g.rect ? Math.min(g.rx * (1 - Math.abs(gx)), g.rz * (1 - Math.abs(gz))) : green * Math.min(g.rx, g.rz);
      if (s > 0) { hk = g.k.id; hd = s; ub = biome; } else if (s > -EDGE_M) { hk = g.k.id; hd = s; ub = -1; }
    }
    if (green > 0) { biome = g.k.id; tree = 0; h *= clamp(1 - green * g.flatten, 0, 1); }
    else if (green > -g.margin && KB[biome].rows) { biome = g.edge.id; tree = 0.02; if (hd > 0) hk = -1; }
  }
  // the foot of each end wall: a paved band
  if (WALL && dEnd < WALL.depth) { biome = WALL.k.id; tree = 0; h *= dEnd / WALL.depth; hk = -1; }
  // the water
  let hr = NaN;                                               // the height the ground rings draw, where it differs from h
  if (NW) {
    let wb = null, lk = -Infinity;
    const nw = bin ? bin.w.length : NW;
    for (let q = 0; q < nw; q++) { const b = WATERS[bin ? bin.w[q] : q]; if (!LEGACY && (Math.abs(z - b.cb[1]) > b.cb[3] || Math.abs(wrapX(x - b.cb[0])) > b.cb[2])) continue; const f = b.f(x, z); if (!wb || f / b.shore > lk / wb.shore) { wb = b; lk = f; } }
    const land0 = biome, hl0 = h;                          // the ground and its height before the water
    if (wb && lk > -wb.shore) {
      o.body = wb.i;
      if (lk > 0) { biome = BIOME.LAKE; tree = 0; h = LAND.WATER - 0.15 - Math.min(wb.maxDepth, lk * wb.depthK); o.wet = 1; hk = -1; }
      else { const t = (lk + wb.shore) / wb.shore; if (lk > -wb.beach) { biome = wb.beachK; tree = 0; hk = -1; } h = lerp(h, LAND.WATER + wb.bank, smoothstep(0, 1, t)); if (biome !== wb.beachK) tree *= 1 - t; }
    }
    // dry ground near water stays above it, so the water's sheet never shows through a dip in a field
    if (wb && !LEGACY && lk <= 0) {
      const dm = -lk * wb.m; if (dm < 130) { const fl = LAND.WATER + 0.3 - Math.max(0, dm - 55) * 0.045; if (h < fl) h = fl; }
      // islands with a beach rise gently from their shore
      if (wb.lift) { const L = wb.lift(x, z); if (L.s > 0 && !L.c.crisp) { const c = L.c, fl2 = LAND.WATER + wb.bank + Math.min(c.h, L.s * 0.03); if (h < fl2) h = fl2; if (c.k && lk < -wb.beach) { biome = c.k.id; tree = treeOf(c.k, n2); } } }
    }
    if (wb && !LEGACY) {
      // Crisp shores. The rings draw the ground on a grid (2 m near, 8 m and 32 m further), and the water is a flat sheet, so
      // a waterline follows the grid's triangles unless the drawn height runs straight through the water level: within LBr
      // metres of the line it is drawn as a plane sloping through it, and the line comes out where it really is.
      const dm = -lk * wb.m, LBr = Math.max(3, EDGE_M);        // metres from the waterline (+ on the dry side)
      // the plane through the line, rising to hi at lb metres up; under the water it runs on as far again, then steeper
      // until it meets the bed (a change of slope shows only as shading; a step would show as a line along the grid)
      const plane = (d, lb, hi) => LAND.WATER + (d >= -lb ? (hi - LAND.WATER) * d / lb : (LAND.WATER - hi) + 0.5 * (d + lb));
      if (dm > -LBr - 12 && dm < LBr) {
        // the plane meets the ground as it would stand LBr metres up the shore
        const le = -LBr / wb.m, hT = Math.max(LAND.WATER + 0.3, le > -wb.shore ? lerp(hl0, LAND.WATER + wb.bank, smoothstep(0, 1, (le + wb.shore) / wb.shore)) : hl0);
        const p = plane(dm, LBr, hT); hr = dm >= 0 ? p : Math.max(h, p);
      }
      // the beach or quay band: its edge on the land side is drawn by the rings' overlay, straight; the band runs on 1 m
      // under the water, so its other edge is the waterline itself
      if (wb.beachK >= 0) {
        const s = Math.min((lk + wb.beach) * wb.m, 1 + dm);
        if (s > -EDGE_M && (s > 0 || (hd <= 0 && s > hd))) { hk = wb.beachK; hd = s; ub = lk <= 0 ? land0 : -1; }
      }
      // crisp islands and causeways: level tops of their own kind, with an edge drawn by the overlay and a waterline as above
      // (the drawn top bevels down to the water over LBr metres; what you walk on over 3 m)
      if (wb.lift) {
        const L = wb.lift(x, z), c = L.c, s = L.s;
        if (c && c.crisp && s > -2.5 * Math.max(LBr, EDGE_M)) {
          // the side runs down at one slope through the waterline until it meets the bed (or the land, where it is higher)
          const top = LAND.WATER + c.top + (c.h ? Math.min(c.h, Math.max(0, s - LBr) * 0.03) : 0), h0 = h, r0 = hr === hr ? hr : h;
          // (the drawn side must be wider than the grid's cells for the line to come out straight, so a jetty narrower than
          // twice that is drawn and walked as a low ridge, under its full top)
          const lbH = 3, lbR = LBr;
          // (where this shape is itself the nearest shore, its own side wins over the shore's plane worked out above)
          // (the bed beside a shape standing in the water is the water's, not the shore the shape makes)
          const hb = wb.f0 && wb.f0(x, z) > 0 ? Math.min(h0, LAND.WATER) : h0, rb = Math.abs(dm - s) < 0.5 ? hb : r0;
          if (s > 0) { h = s >= lbH ? top : Math.max(plane(s, lbH, top), Math.min(h0, top)); hr = s >= lbR ? top : Math.max(plane(s, lbR, top), Math.min(rb, top)); }
          else { h = Math.max(hb, plane(s, lbH, top)); hr = Math.max(rb, plane(s, lbR, top)); }
          if (s > 0) { biome = c.k.id; tree = c.e && s > 4 ? treeOf(c.k, n2) : 0; o.wet = 0; o.body = wb.i; hk = c.k.id; hd = s; ub = c.k.id; }
          else if (s > -EDGE_M && (hd <= 0 || hk === wb.beachK)) { hk = c.k.id; hd = s; ub = -1; }
        }
      }
    }
  }
  // paths cut through everything but water and paving
  o.pd = 99;
  if (PP && !PATH_IDS[biome]) {
    const pd = pathDist(x, z); o.pd = pd;
    if (pd < PW) { biome = BIOME.PATH; tree = 0; }
    else if (pd < PFADE) tree *= (pd - PW) / 2.9;
  }
  if (KB[biome].tints) o.vr = variantOf(KB[biome], x, z);
  o.biome = biome; o.h = h; o.hr = hr === hr ? hr : h; o.tree = tree; o.hk = hk; o.hd = hd; o.ub = hd > 0 && hk >= 0 ? ub : -1;
  return o;
}
export function heightAt(x, z) { return landAt(x, z).h; }
const SURF = []; for (const k of KB) if (k) SURF[k.id] = k.surf;
export function surfAt(x, z) { return SURF[landAt(x, z).biome] || 'grass'; }
// For a drum's own modules: what is the ground at (x, z)? A new object { kind (its name), biome, h, water (true in water),
// shore (true on a beach or quay), path (true on a walk), tree, body (the water body, or null) }.
export function groundAt(x, z) {
  const l = landAt(x, z), k = KB[l.biome];
  return { kind: k.name, biome: l.biome, h: l.h, water: l.wet === 1, shore: l.biome === BIOME.BEACH || l.biome === BIOME.QUAY, path: l.biome === BIOME.PATH, tree: l.tree, body: l.body >= 0 ? WATERS[l.body] : null };
}
export function isWater(x, z) { return landAt(x, z).wet === 1; }
// the water body whose water or shore (x, z) is in, or null: { kind, name ('the lake', or the profile's), ... }
export function waterAt(x, z) { const l = landAt(x, z); return l.body >= 0 ? WATERS[l.body] : null; }
// whether any water body could be near (x, z): within its bounds, widened by 140 m (a cheap test before asking landAt)
export function waterNear(x, z) { for (let i = 0; i < NW; i++) { const b = WATERS[i].cb; if (Math.abs(z - b[1]) <= b[3] && Math.abs(wrapX(x - b[0])) <= b[2]) return true; } return false; }
export function kindAt(x, z) { return KB[landAt(x, z).biome].name; }

// Pavilions (the tops of lift cores) stand on a 170 m grid: returns the nearest crossing to (x, z).
export function nearestPavilion(x, z, o) {
  if (PV0) { const g = PAV.gridOf(x, z), p = PAV.posOf(g.ix, g.iz); o.x = p.x; o.z = p.z; return o; }
  const px = Math.round(x / 170) * 170, pz = Math.round((z - 50) / 170) * 170 + 50;
  o.x = px; o.z = pz; return o;
}
// Where no pavilion stands: PROFILE.hollow.reserve, [{ x, z, r, name }] (a drum's hand-built place stands there); in
// Chervil, the lake pavilion. A pavilion stands on dry land, away from the end walls and the seam where x wraps.
const RESERVE = HOLLOW.reserve || (PROFILE.id === 'chervil' || !PROFILE.id ? [{ x: 0, z: 1700, r: 130, name: 'the lake pavilion' }] : []);
export function pavilionStands(x, z) { return pavilionWhyNot(x, z) === null; }
// why no pavilion stands at a crossing: null if one does, else a phrase for a sentence ("the lake", "the canal", "the end wall")
export function pavilionWhyNot(x, z) {
  if (z < 150 || z > 3600) return 'the end wall';
  if (Math.abs(x) > C / 2 - 120) return 'the seam of the floor';
  for (const r of RESERVE) if (Math.hypot(wrapX(x - r.x), z - r.z) < r.r) return r.name || 'a place built there';
  if (LEGACY) { const l = landAt(x, z); return l.biome !== BIOME.LAKE && l.biome !== BIOME.BEACH ? null : (l.body >= 0 ? WATERS[l.body].name : 'the water'); }
  const D = [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]];
  for (const d of D) { const l = landAt(x + d[0], z + d[1]); if (l.wet || l.biome === BIOME.BEACH || l.biome === BIOME.QUAY) return l.body >= 0 ? WATERS[l.body].name : 'the water'; }
  return null;
}
// The walks near (cx, cz), as polylines of [x, z] points about 6 m apart (for people to walk, benches to stand by).
export function walkLines(cx, cz, half) {
  const lines = []; if (!PP) return lines;
  const x0 = PP.x0 || 0, push = (ln) => { if (ln.length >= 3) lines.push(ln); };
  const onWalk = (x, z) => landAt(x, z).biome === BIOME.PATH;
  if (PP.axis) for (let n = Math.floor((cx - half - x0) / PSX); n <= Math.ceil((cx + half - x0) / PSX); n++) {
    let ln = [], x = x0 + n * PSX;
    for (let z = Math.max(30, cz - half); z <= Math.min(LAND.L - 30, cz + half); z += 6) {
      for (let k = 0; k < 10; k++) x = x0 + n * PSX - (PP.wander ? (pn(x, z, PP.wscale, 21 + S) - 0.5) * PP.wander : 0);
      if (Math.abs(wrapX(x - cx)) > half || !onWalk(x, z)) { push(ln); ln = []; continue; }
      ln.push([wrapX(x), z]);
    }
    push(ln);
  }
  if (PP.round) for (let n = Math.floor((cz - half - PP.z0) / PSZ); n <= Math.ceil((cz + half - PP.z0) / PSZ); n++) {
    let ln = [], z = PP.z0 + n * PSZ;
    for (let x = cx - half; x <= cx + half; x += 6) {
      for (let k = 0; k < 10; k++) z = PP.z0 + n * PSZ - (PP.wander ? (pn(x, z, PP.wscale, 22 + S) - 0.5) * PP.wander : 0);
      if (Math.abs(z - cz) > half || z < 30 || z > LAND.L - 30 || !onWalk(x, z)) { push(ln); ln = []; continue; }
      ln.push([wrapX(x), z]);
    }
    push(ln);
  }
  return lines;
}

// Trees: one candidate per cell of a jittered grid; returns species (an index into SPECIES) and size, or null. Deterministic.
// In Chervil the species are 0 apple (orchard rows), 1 park tree (broad), 2 birch (the dim ends), 3 bamboo clump.
const tr = { x: 0, z: 0, sp: 0, s: 1, rot: 0 };
const pickSp = (k, p) => { const c = k.cum; for (let i = 0; i < c.length; i++) if (p < c[i][0]) return c[i][1]; return 0; };
export function treeInCell(ix, iz, cell) {
  const jx = hash2i(ix, iz, 71 + S), jz = hash2i(ix, iz, 72 + S), pick = hash2i(ix, iz, 73 + S);
  let x = (ix + 0.5) * cell, z = (iz + 0.5) * cell;
  const l0 = landAt(x, z);
  if (l0.tree <= 0) return null;
  const k0 = KB[l0.biome], rows = !!k0.rows;
  if (rows) { x += (jx - 0.5) * 0.8; z += (jz - 0.5) * 0.8; }
  else { x += (jx - 0.5) * cell * 0.85; z += (jz - 0.5) * cell * 0.85; }
  const l = landAt(x, z);
  if (l.tree <= 0 || pick > l.tree) return null;
  if (z < 8 || z > LAND.L - 8) return null;
  tr.x = x; tr.z = z; tr.rot = jx * 6.283;
  if (rows) { tr.sp = pickSp(k0, hash2i(ix, iz, 74 + S)); tr.s = k0.size[0] + k0.size[1] * jz; }
  else { let k = KB[l.biome]; if (k.rows || !k.cum.length) k = BASE; tr.sp = pickSp(k, hash2i(ix, iz, 74 + S)); tr.s = k.size[0] + k.size[1] * jz; }
  return tr;
}
export const TREE_CELL = 7;

// ---- colours. The ground up close is a texture times a tint; from afar it is the same thing averaged, with the trees on top.
// GROUND[biome] = [texture, tint as sRGB bytes]; the far colour is derived from these so near and far agree. A kind with
// several tints draws them by tintOf(biome, vr).
export const GROUND = {};
for (const k of KB) if (k) GROUND[k.id] = [k.tex, k.tint];
export function texOf(biome, vr) { const k = KB[biome]; return k.texs && vr !== 255 && k.tints ? k.texs[vr % k.texs.length] : vr === 255 ? 'soil' : k.tex; }
export function tintOf(biome, vr) { const k = KB[biome]; if (!k.tints) return k.tint; return vr === 255 ? k.strips.gapTint : k.tints[vr] || k.tint; }
const lin = linOf, enc = (v) => Math.pow(Math.max(0, Math.min(1, v)), 1 / 2.2) * 255;
const farCol = (tex, t) => { const a = TEX_AVG[tex] || TEX_AVG.stone; return [a[0] * lin(t[0]), a[1] * lin(t[1]), a[2] * lin(t[2])]; };
const FAR = {}, FARV = {};
for (const k of KB) {
  if (!k) continue;
  FAR[k.id] = farCol(k.tex, k.tint);
  if (k.tints) { FARV[k.id] = k.tints.map((t, i) => farCol(k.texs ? k.texs[i % k.texs.length] : k.tex, t)); FARV[k.id].gap = farCol('soil', k.strips ? k.strips.gapTint : [150, 120, 95]); }
}
// a kind drawn in strips, seen from far off (the coarse ground ring, whose cells are wider than a strip): its base texture, tinted to the strips' mean
const MEANT = {};
export function meanTintOf(biome) {
  const k = KB[biome]; if (!k.tints) return k.tint; if (MEANT[biome]) return MEANT[biome];
  const v = FARV[k.id], a = TEX_AVG[k.tex] || TEX_AVG.stone, g = k.strips ? (k.strips.gap || 0) / (k.strips.w || 14) : 0, m = [0, 0, 0];
  for (let c = 0; c < 3; c++) { let s = 0; for (const e of v) s += e[c]; s = s / v.length * (1 - g) + v.gap[c] * g; m[c] = Math.min(255, 255 * Math.pow(s / a[c], 1 / 2.2)); }
  return (MEANT[biome] = m);
}
const farOf = (b, vr) => { const v = FARV[b]; if (v) return vr === 255 ? v.gap : v[vr] || FAR[b]; return FAR[b] || FAR[0]; };
const WSH = vec3(HOLLOW.waterLook.shallow, [0.1, 0.26, 0.27]), WDP = vec3(HOLLOW.waterLook.deep, [0.012, 0.06, 0.12]);

// Bake the whole floor into an RGBA image: rgb = colour seen from afar, a = night lights (lamps along paths, pavilions).
// Returns a Uint8Array (w * h * 4), rows from z = 0 to L, columns from x = -C/2 to C/2.
export function bakeLandMap(w, h) {
  const data = new Uint8Array(w * h * 4); const texel = C / w;
  const lamps = PP ? PP.lamps : 0;
  for (let j = 0; j < h; j++) {
    const z = (j + 0.5) / h * LAND.L;
    for (let i = 0; i < w; i++) {
      const x = ((i + 0.5) / w - 0.5) * C;
      const l = landAt(x, z); let b = l.biome, vr = l.vr; const pd = l.pd;
      // a path is narrower than a texel: take the land beside it and lay the path over by how much of the texel it covers
      let pathCover = 0;
      if (pd < texel * 0.5 + PW && b !== BIOME.LAKE && !PATH_IDS[b]) { pathCover = clamp(PP.cover / texel, 0, 1) * clamp(1.4 - pd / (texel * 0.5 + PW), 0, 1); if (b === BIOME.PATH) { const l2 = landAt(x + 6, z + 6); b = l2.biome === BIOME.PATH ? BASE.id : l2.biome; vr = l2.vr; landAt(x, z); } }
      const c = farOf(b, vr);
      const k = 0.86 + 0.28 * l.shade; let r = c[0] * k, g = c[1] * k, bl = c[2] * k;
      if (l.tree > 0.05 && b !== BIOME.PATH) {
        const kb = KB[b], cov = clamp(l.tree * kb.cover, 0, 0.85) * (0.75 + 0.5 * hash2i(i, j, 5)); const cc = kb.canopy;
        r = lerp(r, cc[0], cov); g = lerp(g, cc[1], cov); bl = lerp(bl, cc[2], cov);
      }
      if (b === BIOME.LAKE) { const d = clamp((LAND.WATER - l.h) / 2.2, 0, 1); r = lerp(WSH[0], WDP[0], d); g = lerp(WSH[1], WDP[1], d); bl = lerp(WSH[2], WDP[2], d); }
      if (pathCover > 0) { const pc = FAR[BIOME.PATH]; r = lerp(r, pc[0], pathCover); g = lerp(g, pc[1], pathCover); bl = lerp(bl, pc[2], pathCover); }
      if (FARTINT) { const m = FARTINT.mix, t = FARTINT.tint; r = lerp(r, t[0], m); g = lerp(g, t[1], m); bl = lerp(bl, t[2], m); }
      const q = (j * w + i) * 4;
      data[q] = enc(r); data[q + 1] = enc(g); data[q + 2] = enc(bl);
      // night lights: lamps strung along the paths, brighter at the crossings (pavilions) and along the foot of the walls
      let a = 0;
      if (pathCover > 0 || l.biome === BIOME.PATH) a = hash2i(i, j, 9) < lamps ? 170 : 0;
      let pvx = Math.abs(mod(x + 85, 170) - 85), pvz = Math.abs(mod(z - 50 + 85, 170) - 85);
      if (PV0) { const pg = PAV.gridOf(x, z), pp = PAV.posOf(pg.ix, pg.iz); pvx = Math.abs(wrapX(x - pp.x)); pvz = Math.abs(z - pp.z); }
      if (pvx < texel && pvz < texel &&(LEGACY || (l.wet === 0 && l.biome !== BIOME.BEACH && l.biome !== BIOME.QUAY && z > 150 && z < LAND.L - 150))) a = 255;
      const gl = KB[l.biome].glow; if (gl && (i % 2) === 0) a = gl;
      data[q + 3] = a;
    }
  }
  return data;
}
