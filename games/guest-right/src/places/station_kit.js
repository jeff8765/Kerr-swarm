// The Glide station kit: a complete, walkable station ring platform for any drum, in the frame 'station' (deck 1,
// the rim, a full g, under z = 625; Chervil's Station Ring 2 is in the same frame, built by hand).
//
//   import { buildStation } from '../../places/station_kit.js';
//   const st = buildStation(game, { plan: 'round', pal: { main: '#3b4a7a' }, board: { read: ['...'] }, dress(s, ctx) { ... } });
//
// What it makes: the platform hall in one of four plans (station_kit_plans.js: 'nave', 'concourse', 'gallery', 'round'),
// the glide berths along z = 0 with a capsule standing at rest in the middle one, the spawn `start` just out of it,
// the departures board (it opens the board of sixteen drums, game.travel.open()), a desk and a ring counter (either
// may be left out), benches, lamps, signs and notices, the cab lobby with the cab stop 'station' (spawn
// 'station-lobby'), zones with place ids, and the spots and walkways the people need. Every option, the handles it
// returns and the free floor a drum may build on are documented in src/drums/README.md, "The station".
import { floor, lamp, warm } from '../world/kit.js';
import { railing } from '../world/kit2.js';
import { prop } from '../world/props.js';
import { sign } from '../world/signs.js';
import { LOOK } from '../world/look.js';
import { WORDS, CAST } from '../core/content.js';
import { DRUM_ID } from '../core/profile.js';
import { DRUMS, ROWS, drumCard } from '../drums/index.js';
import { Rng, hashStr, shadeHex, mixHex, hexLin } from '../core/util.js';
import { PAL, signK, drawCar, carSolids, CAR } from './station_parts.js';
import { painted, SERIF, CAPS } from './ledger_parts.js';
import { bay, carLoop, liftLobby, hangingClock, say, toast } from './lm_ring_parts.js';
import { ZB, ZE, planNave, planConcourse, planGallery, planRound, roundGeom } from './station_kit_plans.js';

const PI = Math.PI;
const PLANS = { nave: planNave, concourse: planConcourse, gallery: planGallery, round: planRound };
// Each plan's own sizes, used where opts say nothing: L (length along x), W (platform depth, z), H (height), decks.
const SIZES = {
  nave: { L: 96, W: 16, H: 11.5, decks: 3 },
  concourse: { L: 72, W: 28, H: 5.4, decks: 1 },
  gallery: { L: 64, W: 20, H: 9.8, decks: 2 },
  round: { L: 44, W: 30, H: 14, decks: 3, sides: 12, radius: 22 },
};

// The frame every station is built in (the same arguments as Chervil's Station Ring 2).
export function stationFrame(game) { return game.world.frame('station', 3000, 0, 625); }

const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));

// The options, filled in. Everything a builder may leave out falls back to the drum's look (PROFILE.look via LOOK),
// and failing that to Chervil's platform.
function resolve(o) {
  const S = LOOK.street, plan = PLANS[o.plan] ? o.plan : 'nave', D = SIZES[plan], sz = o.size || {};
  const K = { plan, seed: o.seed || DRUM_ID };
  K.rng = new Rng(hashStr('station:' + K.seed));
  K.L = clampN(num(o.length, num(sz.length, D.L)), 40, 180);
  K.W = clampN(num(o.width, num(sz.width, D.W)), 12, 40);
  K.H = clampN(num(o.height, num(sz.height, D.H)), 4.2, 22);
  K.decks = clampN(Math.round(num(o.decks, num(sz.decks, D.decks))), 1, 4);
  K.sides = num(o.sides, D.sides || 12); K.radius = clampN(num(o.radius, D.radius || 22), 16, 30);
  if (plan === 'round') K.L = K.radius * 2;
  const main = (o.pal && o.pal.main) || S.shade || PAL.teal;
  K.pal = Object.assign({
    main, dark: shadeHex(main, 0.64), wall: PAL.cream, dado: main, vault: PAL.vault, brass: S.brass || PAL.brass, yellow: PAL.yellow,
    floor: PAL.conc, border: S.border || '#58625b', edge: '#77746c', wood: '#7a5233', col: mixHex(PAL.cream, main, 0.25), gallery: '#8a6a4a',
    sky: '#fff0d6', glowSky: S.glowSky || '#ffd9a8', glowGround: S.glowGround || '#b88c64', letters: '#f3e6c8', desk: shadeHex(main, 0.85),
  }, o.pal);
  if (o.pal && o.pal.main && !o.pal.dark) K.pal.dark = shadeHex(K.pal.main, 0.64);
  if (o.pal && o.pal.main && !o.pal.dado) K.pal.dado = K.pal.main;
  const wl = o.walls || {}, fl = o.floor || {}, cl = o.ceiling || {};
  K.mats = Object.assign({ wall: wl.mat || 'panel', dado: (wl.dado && wl.dado.mat) || 'panel', floor: fl.mat || (plan === 'round' ? 'terrazzo' : 'concrete'), vault: cl.mat || 'panel', ceil: cl.mat || 'paint', col: 'stone', gallery: 'planks' }, o.mats);
  if (wl.tint) K.pal.wall = wl.tint; if (wl.dado && wl.dado.tint) K.pal.dado = wl.dado.tint; if (fl.tint) K.pal.floor = fl.tint; if (fl.edge) K.pal.edge = fl.edge; if (fl.border) K.pal.border = fl.border; if (cl.tint) K.pal.vault = cl.tint;
  K.dadoH = num(wl.dado && wl.dado.h, plan === 'concourse' ? 1.4 : 2.6);
  if (!(o.pal && o.pal.letters)) { const c = hexLin(K.pal.wall), lum = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; if (lum > 0.3) K.pal.letters = shadeHex(K.pal.dark, 0.8); }      // dark letters on a pale wall
  // light: colour temperature (or a colour), strength, and the kind of hanging lamp
  const lp = o.lamp || {};
  K.lamp = { K: num(lp.K, S.K || 2900), power: num(lp.power, 1), color: lp.color || null, kind: lp.kind || (plan === 'gallery' ? 'lantern' : 'globe'), tint: lp.tint || null };
  const lk = LOOK.lamp.power || 1, base = K.lamp.color ? hexLin(K.lamp.color) : warm(K.lamp.K + (LOOK.lamp.K || 0)), cool = K.lamp.color ? base : warm(K.lamp.K + 1300 + (LOOK.lamp.K || 0));
  K.lampCol = [base[0] * lk, base[1] * lk, base[2] * lk]; K.lampColCool = [cool[0] * lk, cool[1] * lk, cool[2] * lk];
  K.glow = num(o.glow, 1);
  K.plants = o.plants === false ? false : true;
  K.plantKinds = Array.isArray(o.plants) ? o.plants : ['broad', 'fern', 'flower', 'broad', 'fine'];
  K.colPitch = clampN(num(o.columnPitch, 9), 6, 14);
  K.colRows = plan === 'concourse' ? (K.W >= 24 ? [Math.round(K.W * 0.36), Math.round(K.W * 0.68)] : [Math.round(K.W * 0.5)]) : [];
  // where the lobby, the desk and the counter stand along the back wall
  const lb = o.lobby || {};
  if (plan === 'round') { const G = roundGeom(K); const hw = Math.min(num(lb.w, 10) / 2, G.half - 0.5); K.lobby = { x0: -hw, x1: hw }; }
  else { const lx = num(lb.x, -Math.round(K.L * 0.28)), hw = num(lb.w, 11) / 2; K.lobby = { x0: lx - hw, x1: lx + hw }; }
  K.lobby.h = clampN(num(lb.h, 4.4), 3.4, Math.min(5.2, K.H - 0.5)); K.lobby.d = clampN(num(lb.depth, 11), 7, 20);
  const dk = o.desk || {}, ct = o.counter || {};
  K.desk = { x: num(dk.x, Math.round(K.L * 0.22)) };
  K.counter = { x: num(ct.x, K.desk.x + 10 <= K.L / 2 - 4 ? K.desk.x + 10 : K.lobby.x0 - 6) };
  // the berths: how many, of what kind, how far apart, what they say
  const bo = o.berths || {}, x0 = -K.L / 2, x1 = K.L / 2;
  let span = plan === 'round' ? roundGeom(K).c * 2 - 1.2 : K.L - 2;
  const n = clampN(Math.round(num(bo.n, plan === 'round' ? 3 : K.L >= 84 ? 5 : 3)), 1, Math.max(1, Math.floor((span + 1.6) / 12.6)));
  const pitch = n > 1 ? Math.min(num(bo.pitch, 14), (span - 12.4) / (n - 1)) : 0, mid = Math.floor((n - 1) / 2);
  const kinds = bo.kinds || defaultKinds(n, mid);
  K.berths = []; for (let i = 0; i < n; i++) K.berths.push({ i, cx: Math.round((i - mid) * pitch * 100) / 100, kind: i === mid ? 'arrive' : (kinds[i] || 'shut'), n: num(bo.first, 1) + i });
  K.berthXs = K.berths.map((b) => b.cx);
  K.screen = bo.screen === 'glass' ? 'glass' : 'rail';
  K.bpal = Object.assign({ main: K.pal.main, dark: K.pal.dark, brass: K.pal.brass, yellow: K.pal.yellow }, bo.pal);
  K.capsule = Object.assign({ body: PAL.oxide, band: '#e8dcbf', number: 'CAR ' + (1000 + (hashStr(DRUM_ID) % 8999)), interior: true }, o.capsule);
  K.dest = bo.dest || null;
  void x0; void x1;
  K.place = o.place || 'station'; K.lobbyPlace = (o.lobby && o.lobby.place) || 'station-lobby';
  K.name = o.name || WORDS.station; K.sub = o.sub || WORDS.station + ' · deck 1 · the rim · 1 g';
  K.clip = null;                           // set once the plan's box is known
  return K;
}
function defaultKinds(n, mid) {
  const out = []; for (let i = 0; i < n; i++) { const d = i - mid; out.push(d === 0 ? 'arrive' : d === -1 ? 'loop' : d === 1 ? 'car' : 'shut'); }
  return out;
}
// The drums either side of this one along its row, for the berths' destinations.
function neighbours() {
  const card = drumCard(DRUM_ID), row = DRUMS.filter((d) => d.row === card.row), i = row.findIndex((d) => d.id === DRUM_ID);
  const out = []; if (i > 0) out.push(row[i - 1]); if (i >= 0 && i < row.length - 1) out.push(row[i + 1]);
  if (!out.length) { const j = DRUMS.findIndex((d) => d.id === DRUM_ID); out.push(DRUMS[(j + 1) % DRUMS.length]); }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// the berths
// ---------------------------------------------------------------------------------------------------------------
const ZA = ZE - 0.65, ZP0 = ZE - 6.9, ZP1 = ZE - 0.5;          // the capsule's aft face; the pit's far and near edges
function hasPit(kind) { return kind === 'arrive' || kind === 'car' || kind === 'loop'; }
// the floor of the berth zone, z in [ZB, 0], cut round the pits
function berthFloor(s, K, span) {
  const pits = K.berths.filter((b) => hasPit(b.kind)).map((b) => b.cx).sort((a, b) => a - b);
  let xa = span[0];
  for (const cx of pits) {
    if (cx - 5 > xa) floor(s, xa, ZB, cx - 5, ZE, 0, 'deckplate', shadeHex(K.pal.edge, 0.9));
    floor(s, cx - 5, ZB, cx + 5, ZP0, 0, 'deckplate', shadeHex(K.pal.edge, 0.82)); floor(s, cx - 5, ZP1, cx + 5, ZE, 0, 'deckplate', shadeHex(K.pal.edge, 0.82));
    xa = cx + 5;
  }
  if (span[1] > xa) floor(s, xa, ZB, span[1], ZE, 0, 'deckplate', shadeHex(K.pal.edge, 0.9));
}
function destOf(K, b, i) {
  if (typeof K.dest === 'function') return K.dest(b, i);
  if (Array.isArray(K.dest) && K.dest[i]) return K.dest[i];
  const nb = neighbours(), d = nb[i % nb.length];
  if (b.kind === 'arrive') return 'FROM ' + d.name.toUpperCase();
  if (b.kind === 'shut') return i % 2 ? 'freight' : 'FREIGHT · ROW GOODS';
  return 'TO ' + d.name.toUpperCase();
}
// The berth with the capsule you came in on: a shallow pit, the gates open, the car at rest with its doors open and a
// lit, padded inside you can sit in.
function arrivalBerth(s, game, K, b, dest) {
  const g = s.g, cx = b.cx, P = K.bpal, C = K.capsule;
  s.structure(() => {
    const dep = 2.2;
    g.mat('concrete', '#4a4946'); g.box(cx - 5.15, -dep, ZP0, cx - 5, 0, ZP1, { faces: 'X' }); g.box(cx + 5, -dep, ZP0, cx + 5.15, 0, ZP1, { faces: 'x' });
    g.box(cx - 5, -dep, ZP0 - 0.15, cx + 5, 0, ZP0, { faces: 'Z' }); g.box(cx - 5, -dep, ZP1, cx + 5, 0, ZP1 + 0.15, { faces: 'z' });
    g.mat('concrete', '#232322'); g.box(cx - 5, -dep - 0.1, ZP0, cx + 5, -dep, ZP1, { faces: 'Y' });
    g.mat('paint', P.yellow); g.box(cx - 5.2, -0.05, ZP1 - 0.02, cx + 5.2, 0.006, ZP1 + 0.14, { faces: 'Yz' });
    g.mat('diffuser', '#ff4a3a', { emissive: 3 }); for (const sx of [-1, 1]) g.ball(cx + sx * 4.97, -1.2, ZE - 3.6, 0.05, 0.05, 0.05, { segs: 6, rings: 4 });
  });
  s.solid(cx - 5, -2.2, ZP0, cx + 5, -2.19, ZP1);
  // the barrier, its gates slid open, the green lamps lit
  s.furniture(() => {
    g.mat('cast', P.main);
    for (const px of [cx - 5.6, cx - 3.3, cx + 3.3, cx + 5.6]) g.box(px - 0.05, 0, ZE - 0.06, px + 0.05, 1.28, ZE + 0.06, { bevel: 0.012 });
    for (const px of [cx - 0.95, cx + 0.95]) g.box(px - 0.09, 0, ZE - 0.09, px + 0.09, 1.5, ZE + 0.09, { bevel: 0.02 });
    g.mat('cast', P.brass); for (const px of [cx - 0.95, cx + 0.95]) g.cyl(px, 1.5, ZE, 0.08, 0.04, { segs: 10 });
    for (const [a, c] of [[cx - 5.6, cx - 0.95], [cx + 0.95, cx + 5.6]]) { g.mat('paint', P.yellow); g.box(a, 1.2, ZE - 0.055, c, 1.28, ZE + 0.055, { bevel: 0.012 }); g.mat('cast', P.dark); g.box(a, 0.05, ZE - 0.04, c, 0.12, ZE + 0.04); }
    for (const sx of [-1, 1]) {                       // a gate leaf, slid behind its neighbour panel
      const a = cx + sx * 1.0, c = cx + sx * 1.84, l = Math.min(a, c), r = Math.max(a, c), z0 = ZE - 0.22, z1 = ZE - 0.15;
      g.mat('cast', P.main); g.box(l, 0.05, z0, r, 0.13, z1, { bevel: 0.01 }); g.box(l, 1.07, z0, r, 1.15, z1, { bevel: 0.01 });
      g.mat('cast', P.dark); for (let x = l + 0.1; x < r - 0.05; x += 0.12) g.tube([[x, 0.13, (z0 + z1) / 2], [x, 1.07, (z0 + z1) / 2]], 0.012, { segs: 5, caps: false });
      g.mat('paint', P.yellow); g.box(l, 1.15, z0 - 0.01, r, 1.2, z1 + 0.01, { bevel: 0.012 });
    }
    g.mat('diffuser', '#86e08e', { emissive: 4 }); for (const px of [cx - 0.95, cx + 0.95]) g.ball(px, 1.6, ZE, 0.07, 0.07, 0.07, { segs: 8, rings: 6 });
  });
  for (const [a, c] of [[cx - 5.55, cx - 3.35], [cx - 3.25, cx - 1.04], [cx + 1.04, cx + 3.25], [cx + 3.35, cx + 5.55]]) s.glass(a, 0.12, ZE, c, 1.2, ZE, { tint: '#d5e6e2', opacity: 0.1 });
  s.solid(cx - 5.66, 0, ZE - 0.12, cx - 0.86, 2.8, ZE + 0.12); s.solid(cx + 0.86, 0, ZE - 0.12, cx + 5.66, 2.8, ZE + 0.12);
  for (const sx of [-1, 1]) { const x = cx + sx * 5.6; railing(s, [[x, ZE - 0.1], [x, ZB + 0.45]], 0, { h: 1.2, tint: P.main, rail: P.yellow, railMat: 'paint', posts: 1.7 }); s.solid(x - 0.07, 0, ZB + 0.3, x + 0.07, 2.8, ZE); }
  portal(s, K, cx, b.n, dest, true);
  // the capsule
  s.furniture(() => { g.at(cx, 0, ZA, 0); drawCar(g, { interior: C.interior !== false, game, number: C.number, seed: b.n, body: C.body, band: C.band }); g.pop(); });
  for (const sx of [-1, 1]) { const a = cx + Math.min(sx * CAR.w0, sx * CAR.w1), c = cx + Math.max(sx * CAR.w0, sx * CAR.w1); s.glass(a, CAR.wy0, ZA, c, CAR.wy1, ZA, { tint: '#7fcfd2', opacity: 0.34 }); s.glass(a, CAR.wy0, ZA - 1.0, c, CAR.wy1, ZA - 1.0, { tint: '#6fc3cc', opacity: 0.3 }); }
  for (const q of carSolids(cx, 0, ZA)) s.solid(q[0], q[1], q[2], q[3], q[4], q[5]);
  const inBox = [cx - CAR.ix - 0.05, -0.2, ZA + CAR.iz1 - 0.05, cx + CAR.ix + 0.05, CAR.ih + 0.1, ZA + 0.7];
  lamp(s, 'bulb', cx, 2.12, ZA - 2.4, { clip: inBox, K: 3300, power: 1.1, range: 5 });
  s.ambient({ box: [cx - CAR.ix, 0, ZA + CAR.iz1, cx + CAR.ix, CAR.ih, ZA + CAR.iz0], sky: '#ffe6c4', ground: '#8a7a64', power: 0.16, lamp: true, soft: 0.2, spec: 0.5 });
  s.zoneBox({ id: 'station-capsule', place: K.place, box: [cx - CAR.ix, -0.3, ZA + CAR.iz1, cx + CAR.ix, CAR.ih, ZA - 0.2], name: 'A glide car', sub: 'Platform ' + b.n + ' · six seats of a long train', ambience: 'cab', reverb: 'room' });
  let k = 0;
  for (const sx of [-1, 1]) for (const ax of [0.97, 1.62, 2.27]) {
    const px = cx + sx * ax, pz = ZA + CAR.iz1 + 0.47, key = 'stcar' + (k++);
    s.spot('sit', px, 0.47, pz + 0.02, 0, { tags: ['glide', 'wait'] });
    s.interact({ x: px, y: 0.8, z: pz + 0.1, radius: 0.9, prompt: (gm) => (gm.player.seat && gm.player.seat.ringKey === key ? 'Get up' : 'Sit in a glide seat'), onUse: (gm) => {
      const Pl = gm.player; if (!Pl || !Pl.sit) return;
      if (Pl.seat && Pl.seat.ringKey === key) { Pl.stand(); return; }
      Pl.sit({ x: px, y: 0, z: pz + 0.04, yaw: 0, eye: 1.16, ringKey: key }); Pl.yaw = PI; Pl.pitch = -0.05;
    } });
  }
  for (const sx of [-1, 1]) s.interact({ x: cx + sx * 1.75, y: 1.28, z: ZA - 0.9, radius: 1.3, prompt: 'Look through the water window', onUse: (gm) => say(gm, 'The window', [
    'The window is a block of clear water deeper than your arm is long. The platform on the other side looks blue and far away, and it wobbles when someone walks past.',
    'Every window on a glide car faces aft, the way the cars are thinnest.']) });
}
// a berth's portal: two posts, a lintel, lamps, the platform's number and where it goes
function portal(s, K, cx, n, dest, lit) {
  const g = s.g, P = K.bpal;
  s.structure(() => {
    g.mat('panel', P.main); for (const sx of [-1, 1]) g.box(cx + sx * 5.9 - 0.2, 0, ZE - 0.3, cx + sx * 5.9 + 0.2, 4.0, ZE + 0.3, { bevel: 0.025 });
    g.mat('cast', P.dark); for (const sx of [-1, 1]) g.box(cx + sx * 5.9 - 0.27, 0, ZE - 0.37, cx + sx * 5.9 + 0.27, 0.42, ZE + 0.37, { bevel: 0.02 });
    g.mat('panel', P.main); g.box(cx - 6.15, 4.0, ZE - 0.36, cx + 6.15, 4.78, ZE + 0.36, { bevel: 0.035 });
    g.mat('cast', P.brass, { rough: -0.15 }); g.box(cx - 6.18, 4.0, ZE + 0.34, cx + 6.18, 4.07, ZE + 0.4); g.box(cx - 6.18, 4.71, ZE + 0.34, cx + 6.18, 4.78, ZE + 0.4);
    g.mat('cast', '#2a2d2e'); for (const sx of [-1, 1]) g.cyl(cx + sx * 4.9, 4.78, ZE, 0.13, 0.1, { segs: 12 });
    g.mat('diffuser', '#9a5e1c', { rough: -0.2 }); for (const sx of [-1, 1]) g.ball(cx + sx * 4.9, 4.88, ZE, 0.1, 0.1, 0.1, { segs: 10, rings: 5, bottom: 0 });
  });
  for (const sx of [-1, 1]) s.solid(cx + sx * 5.9 - 0.27, 0, ZE - 0.37, cx + sx * 5.9 + 0.27, 4, ZE + 0.37);
  signK(s, { kind: 'street', text: 'PLATFORM ' + n, sub: dest || 'glide' }, cx, 4.39, ZE + 0.4, { face: 'Z', w: 1.9, h: 0.5, glow: 0.7, k: 4 });
  lamp(s, 'panel', cx, 4.0, ZE, { w: 3.4, d: 0.32, clip: K.clip, K: 4000, power: lit ? 1.2 : 0.85, lampFlag: false });
}
// All the berths: the arrival one, then the rest from the ring kit (shut hatches, standing cars, cars that come and go).
function berths(s, game, K, span) {
  berthFloor(s, K, span);
  K.berths.forEach((b, i) => {
    const dest = destOf(K, b, i);
    if (b.kind === 'arrive') { arrivalBerth(s, game, K, b, dest); return; }
    const o = { cx: b.cx, zE: ZE, sg: -1, n: b.n, dest, kind: b.kind === 'car' ? 'car' : b.kind === 'loop' ? 'loop' : 'shut', pal: K.bpal, clip: K.clip, wall: -ZB - 0.4,
      body: ['#8f3f2a', '#a9572e', '#6b3a2a'][i % 3], number: 'CAR ' + (2000 + ((hashStr(DRUM_ID + i) >>> 0) % 7000)) };
    const info = bay(s, game, stationFrame(game), o);
    if (o.kind === 'loop') { o.gateCol = info.gateCol; o.sched = (gm) => { const h = gm.clock ? gm.clock.hours : 12; return h >= 1 && h < 5 ? 'freight' : 'cars'; }; o.standT = 20; carLoop(s, game, stationFrame(game), o, info); }
  });
  if (K.screen === 'glass') glassScreen(s, K, span);
}
// Berths behind glass: a screen from the barrier up to the portals' lintels, all along the berth line.
function glassScreen(s, K, span) {
  const g = s.g, open = K.berths.filter((b) => b.kind !== 'shut').map((b) => b.cx);
  const segs = []; let xa = span[0];
  for (const b of K.berths) { if (b.cx - 6.2 > xa) segs.push([xa, b.cx - 6.2, 0.06]); segs.push([b.cx - 5.7, b.cx + 5.7, 1.28, b.cx]); xa = b.cx + 6.2; }
  if (span[1] > xa) segs.push([xa, span[1], 0.06]);
  for (const sg of segs) {
    const [a, c, y0, bc] = sg, n = Math.max(1, Math.round((c - a) / 2.4));
    for (let k = 0; k < n; k++) {
      const pa = a + (c - a) * k / n, pc = a + (c - a) * (k + 1) / n;
      if (bc !== undefined && open.indexOf(bc) >= 0 && pc > bc - 0.95 && pa < bc + 0.95) { s.glass(Math.max(pa, bc - 0.95), 2.4, ZE, Math.min(pc, bc + 0.95), 4.0, ZE, { tint: '#d5e6e2', opacity: 0.12 }); if (pa < bc - 0.95) s.glass(pa, y0, ZE, bc - 0.95, 4.0, ZE, { tint: '#d5e6e2', opacity: 0.12 }); if (pc > bc + 0.95) s.glass(bc + 0.95, y0, ZE, pc, 4.0, ZE, { tint: '#d5e6e2', opacity: 0.12 }); continue; }
      s.glass(pa, y0, ZE, pc, 4.0, ZE, { tint: '#d5e6e2', opacity: 0.12 });
    }
    s.structure(() => {
      g.mat('cast', K.bpal.dark); for (let k = 0; k <= n; k++) { const x = a + (c - a) * k / n; g.box(x - 0.035, y0, ZE - 0.035, x + 0.035, 4.0, ZE + 0.035); }
      g.mat('cast', K.bpal.brass); g.box(a, 3.96, ZE - 0.05, c, 4.04, ZE + 0.05); if (y0 < 0.5) g.box(a, 0, ZE - 0.05, c, 0.12, ZE + 0.05);
    });
    if (bc === undefined) s.solid(a, 0, ZE - 0.1, c, 4.0, ZE + 0.1);
    else { s.solid(a, 1.2, ZE - 0.1, bc - 0.95, 4.0, ZE + 0.1); s.solid(bc + 0.95, 1.2, ZE - 0.1, c, 4.0, ZE + 0.1); if (open.indexOf(bc) < 0) s.solid(bc - 0.95, 1.2, ZE - 0.1, bc + 0.95, 4.0, ZE + 0.1); }
  }
}

// ---------------------------------------------------------------------------------------------------------------
// The departures board: every drum of the system by row, this one marked, and a prompt that opens the board of
// sixteen (game.travel.open()). Exported so a drum's own station, and Chervil's, can hang the same board.
//   departuresBoard(s, game, x, y, z, { face, w, h, title, from, lines, palette, prompt, read, radius, double, frame })
// (x, y, z) the middle of the board's face; face 'Z' | 'z' | 'X' | 'x' the way it looks; palette { ground, ink, dim,
// accent, here }; read: lines said before the board opens (or a function (game) => lines); radius: how far it can
// be used from (it hangs high in some halls). Returns { x, y, z, face, w, h }.
// ---------------------------------------------------------------------------------------------------------------
export function departuresBoard(s, game, x, y, z, o = {}) {
  const g = s.g, w = o.w || 4.4, h = o.h || 2.5, face = o.face || 'Z', P = Object.assign({ ground: '#14191a', ink: '#f1e4c2', dim: '#9fa79c', accent: '#e0ad32', here: '#86e08e', frame: o.frame || '#1d3b39', brass: '#b08a45' }, o.palette);
  const here = DRUM_ID, title = o.title || 'Glide departures', from = o.from || ('from ' + (drumCard(here).name || WORDS.drum));
  const extra = (o.lines || []).slice(0, 3);
  const draw = (ctx, cw, ch) => {
    ctx.fillStyle = P.ground; ctx.fillRect(0, 0, cw, ch);
    const grd = ctx.createLinearGradient(0, 0, 0, ch); grd.addColorStop(0, 'rgba(255,255,255,0.05)'); grd.addColorStop(1, 'rgba(0,0,0,0.18)'); ctx.fillStyle = grd; ctx.fillRect(0, 0, cw, ch);
    const m = cw * 0.035, top = ch * 0.17;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = P.accent;
    ctx.font = '600 ' + Math.round(ch * 0.085) + 'px ' + CAPS; ctx.fillText(title.toUpperCase(), m, ch * 0.075);
    ctx.textAlign = 'right'; ctx.fillStyle = P.ink; ctx.font = 'italic 600 ' + Math.round(ch * 0.065) + 'px ' + SERIF; ctx.fillText(from, cw - m, ch * 0.078);
    ctx.fillStyle = P.accent; ctx.fillRect(m, ch * 0.135, cw - 2 * m, Math.max(2, ch * 0.006));
    const foot = extra.length ? ch * (0.07 + 0.055 * extra.length) : ch * 0.06;
    // one line to a drum in row order, two columns of eight; the row named on its first drum
    const order = []; for (const row of ROWS) DRUMS.filter((d) => d.row === row).forEach((d, j) => order.push({ d, first: j === 0 }));
    const per = Math.ceil(order.length / 2), rowsH = ch - top - foot, colW = (cw - 3 * m) / 2, rh = rowsH / per;
    order.forEach((it, i) => {
      const col = Math.floor(i / per), r = i % per, x0 = m + col * (colW + m), yy = top + r * rh + rh * 0.5, d = it.d, isHere = d.id === here;
      if (isHere) { ctx.fillStyle = 'rgba(134,224,142,0.12)'; ctx.fillRect(x0 - m * 0.3, top + r * rh + 2, colW + m * 0.6, rh - 4); }
      if (it.first) { ctx.textAlign = 'left'; ctx.fillStyle = P.dim; ctx.font = '600 ' + Math.round(rh * 0.36) + 'px ' + CAPS; ctx.fillText(d.row.toUpperCase(), x0, yy); }
      ctx.textAlign = 'left'; ctx.fillStyle = isHere ? P.here : P.ink; ctx.font = (isHere ? 'italic ' : '') + '600 ' + Math.round(rh * 0.62) + 'px ' + SERIF; ctx.fillText(d.name, x0 + colW * 0.33, yy);
      ctx.textAlign = 'right'; ctx.fillStyle = isHere ? P.here : P.accent; ctx.font = '500 ' + Math.round(rh * 0.36) + 'px ' + CAPS; ctx.fillText(isHere ? 'YOU ARE HERE' : 'ON THE TURN', x0 + colW, yy);
      ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fillRect(x0, top + (r + 1) * rh - 1, colW, 1.2);
    });
    ctx.textAlign = 'left'; ctx.fillStyle = P.dim; ctx.font = '500 ' + Math.round(ch * 0.042) + 'px ' + CAPS;
    extra.forEach((t, i) => ctx.fillText(String(t).toUpperCase(), m, ch - foot + ch * (0.045 + 0.055 * i)));
  };
  const key = 'stk-board:' + here + ':' + title + ':' + extra.join('|') + ':' + (o.palette ? JSON.stringify(o.palette) : '');
  const faces = o.double ? [face, { X: 'x', x: 'X', Z: 'z', z: 'Z' }[face]] : [face];
  const nx = face === 'X' ? 1 : face === 'x' ? -1 : 0, nz = face === 'Z' ? 1 : face === 'z' ? -1 : 0, alongX = nz !== 0;
  // the case: a deep frame with a brass bead and a hood, its back against the wall (or both faces when it hangs)
  const d = o.double ? 0.16 : 0.12, fr = 0.1;
  s.furniture(() => {
    g.mat('panel', P.frame);
    if (alongX) { const z0 = o.double ? z - d : Math.min(z, z - nz * d), z1 = o.double ? z + d : Math.max(z, z - nz * d); g.box(x - w / 2 - fr, y - h / 2 - fr, z0, x + w / 2 + fr, y + h / 2 + fr * 2.2, z1, { bevel: 0.02 }); g.mat('cast', P.brass, { rough: -0.2 }); g.box(x - w / 2 - fr - 0.02, y + h / 2 + fr * 2.2, z0 - 0.04, x + w / 2 + fr + 0.02, y + h / 2 + fr * 2.2 + 0.05, z1 + 0.04); }
    else { const x0 = o.double ? x - d : Math.min(x, x - nx * d), x1 = o.double ? x + d : Math.max(x, x - nx * d); g.box(x0, y - h / 2 - fr, z - w / 2 - fr, x1, y + h / 2 + fr * 2.2, z + w / 2 + fr, { bevel: 0.02 }); g.mat('cast', P.brass, { rough: -0.2 }); g.box(x0 - 0.04, y + h / 2 + fr * 2.2, z - w / 2 - fr - 0.02, x1 + 0.04, y + h / 2 + fr * 2.2 + 0.05, z + w / 2 + fr + 0.02); }
  });
  for (const f of faces) {
    const fx = f === 'X' ? 1 : f === 'x' ? -1 : 0, fz = f === 'Z' ? 1 : f === 'z' ? -1 : 0, off = o.double ? d + 0.004 : 0.004;
    painted(s, key, w, h, Math.max(150, 640 / w), draw, x + fx * off, y, z + fz * off, { face: f, glow: o.glow === undefined ? 1.1 : o.glow });
  }
  if (o.stand) {                                   // on two posts of its own, standing on the floor
    s.furniture(() => {
      for (const sd of [-1, 1]) {
        const px = alongX ? x + sd * (w / 2 - 0.12) : x, pz = alongX ? z : z + sd * (w / 2 - 0.12), y0 = y - h / 2 - fr;
        g.mat('cast', P.frame); g.box(px - 0.05, 0, pz - 0.05, px + 0.05, y0, pz + 0.05, { bevel: 0.01 });
        g.mat('cast', P.brass, { rough: -0.2 }); g.box(px - 0.13, 0, pz - 0.13, px + 0.13, 0.06, pz + 0.13, { bevel: 0.015 });
      }
    });
    if (alongX) s.solid(x - w / 2 - fr, 0, z - d - 0.06, x + w / 2 + fr, y + h / 2, z + d + 0.06); else s.solid(x - d - 0.06, 0, z - w / 2 - fr, x + d + 0.06, y + h / 2, z + w / 2 + fr);
  }
  if (o.hangTo) s.furniture(() => { g.mat('cast', '#2a2d2e'); for (const sd of [-1, 1]) { const px = alongX ? x + sd * w * 0.35 : x, pz = alongX ? z : z + sd * w * 0.35; g.tube([[px, y + h / 2 + fr * 2.2, pz], [px, o.hangTo, pz]], 0.025, { segs: 6 }); } });
  if (!o.double && !o.stand && !o.noSolid && y - h / 2 < 2.2) { if (alongX) s.solid(x - w / 2 - fr, 0, Math.min(z, z - nz * d), x + w / 2 + fr, y + h / 2, Math.max(z, z - nz * d)); else s.solid(Math.min(x, x - nx * d), 0, z - w / 2 - fr, Math.max(x, x - nx * d), y + h / 2, z + w / 2 + fr); }
  const prompt = o.prompt || 'Read the departures board', R = o.radius || Math.max(2.2, y - 1.0 + 1.4);
  for (const f of faces) {
    const fx = f === 'X' ? 1 : f === 'x' ? -1 : 0, fz = f === 'Z' ? 1 : f === 'z' ? -1 : 0;
    s.interact({ x: x + fx * 0.2, y, z: z + fz * 0.2, radius: R, wide: true, prompt, onUse: async (gm) => {
      const lines = typeof o.read === 'function' ? o.read(gm) : o.read;
      if (lines && lines.length) await say(gm, title, lines);
      if (gm.travel && gm.travel.open) gm.travel.open(); else toast(gm, 'The board shows the cars of the whole Glide, row by row.');
    } });
  }
  return { x, y, z, face, w, h };
}

// ---------------------------------------------------------------------------------------------------------------
// the fixtures: desk, counter, letters, notices
// ---------------------------------------------------------------------------------------------------------------
const cap1 = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
// A desk or a counter: the counter prop, a back board with its name, a lamp over it, the keeper's spot and a prompt.
// at: { x, z, yaw } where yaw is the way its front faces. Returns { x, z, yaw, keeper: [x, z], front: [x, z] }.
function deskAt(s, game, K, at, d, kind) {
  const g = s.g, w = d.w || (kind === 'desk' ? 3.4 : 4.2), dep = 0.7, fx = Math.sin(at.yaw), fz = Math.cos(at.yaw), ax = Math.cos(at.yaw), az = -Math.sin(at.yaw);
  prop(s, 'counter', at.x, 0, at.z, at.yaw, { w, d: dep, h: 1.02, body: d.body || K.pal.desk, top: d.top || '#5c3b24' }, { noSpots: true });
  const kx = at.x - fx * (dep / 2 + 0.45), kz = at.z - fz * (dep / 2 + 0.45), cx = at.x + fx * (dep / 2 + 0.6), cz = at.z + fz * (dep / 2 + 0.6);
  // the back board behind the keeper, with the desk's name, and a hood lamp over the counter
  const bx = at.x - fx * (dep / 2 + 1.0), bz = at.z - fz * (dep / 2 + 1.0), face = Math.abs(fz) > 0.5 ? (fz > 0 ? 'Z' : 'z') : (fx > 0 ? 'X' : 'x');
  s.furniture(() => {
    g.at(bx, 0, bz, at.yaw);
    g.mat('panel', K.pal.main); g.box(-w / 2 - 0.2, 0, -0.08, w / 2 + 0.2, 2.9, 0.04, { bevel: 0.02 });
    g.mat('wood', '#5c3b24'); g.box(-w / 2, 0.9, 0.04, w / 2, 0.94, 0.34); g.box(-w / 2, 1.55, 0.04, w / 2, 1.59, 0.3);
    g.mat('cast', K.pal.brass, { rough: -0.2 }); g.box(-w / 2 - 0.22, 2.9, -0.1, w / 2 + 0.22, 2.96, 0.08);
    g.pop();
  });
  signK(s, { kind: 'fascia', text: d.sign || d.name || (kind === 'desk' ? 'Guest desk' : 'Ring counter'), sub: d.signSub || (kind === 'desk' ? 'visitors, rooms, letters' : 'tea · bread · maps') }, bx + fx * 0.05, 2.45, bz + fz * 0.05, { face, w: Math.min(w, 3.2), h: 0.55, glow: 0.5, k: 1.4 });
  lamp(s, 'globe', at.x, 2.75, at.z - fz * 0.1 - 0, { clip: K.clip, color: K.lamp.color, K: K.lamp.K - 200, power: 1.1 * K.lamp.power, r: 0.18, drop: 0.5, range: 6 });
  // what stands on it
  const rng = new Rng(hashStr(kind + DRUM_ID));
  if (kind === 'desk') { prop(s, 'crock', at.x + ax * (w / 2 - 0.4), 1.02, at.z + az * (w / 2 - 0.4), at.yaw, {}, { noSpots: true }); }
  else for (let i = 0; i < 3; i++) { const u = -w / 2 + 0.5 + i * 0.35; prop(s, 'cup', at.x + ax * u, 1.02, at.z + az * u, rng.f(0, 6.28), { glaze: ['#c8b48e', '#7d3526', '#2c5a56'][i] }, { noSpots: true }); }
  // people: the keeper behind it, someone at the front
  const who = d.who && CAST[d.who] ? d.who : null;
  s.spot('counter', kx, 0, kz, at.yaw, Object.assign({ tags: [kind === 'desk' ? 'guestdesk' : 'counter', 'keeper'] }, who ? { who } : {}));
  s.spot('customer', cx, 0, cz, at.yaw + PI, { tags: [kind === 'desk' ? 'guestdesk' : 'counter', 'queue'] });
  // the prompt: talk to the keeper when there is one, otherwise the desk's own words
  const lines = d.lines || (kind === 'desk'
    ? ['There is a card on the desk in a clear hand: rooms by the night at the inns along the ring, letters kept for visitors, the cab berths behind the lobby doors.', 'A bell sits by the card. Nobody comes when you ring it, but the card says someone will be back on the turn.']
    : ['A pot of tea keeps warm on a ring at the back. Bread under a cloth, a stack of folded maps of the drum.', 'A slate says to take what you need and settle on your way back through.']);
  const prompt = d.prompt || (who ? 'Talk to ' + (CAST[who].name || cap1(who)).split(' ')[0] : kind === 'desk' ? 'Read the card on the desk' : 'Look over the counter');
  s.interact({ x: at.x + fx * 0.2, y: 1.2, z: at.z + fz * 0.2, radius: 1.8, wide: true, kind: who ? 'talk' : 'use', prompt, onUse: (gm) => (d.onUse ? d.onUse(gm) : say(gm, who ? (CAST[who].name || cap1(who)) : (d.name || (kind === 'desk' ? 'The guest desk' : 'The ring counter')), lines)) });
  return { x: at.x, z: at.z, yaw: at.yaw, keeper: [kx, kz], front: [cx, cz], w };
}
// The station's name in big letters over the back wall (or on the round hall's far facet), and a plate under it.
function letters(s, K, L) {
  if (!L || K.signText === false) return;
  sign(s, { kind: 'letters', text: K.signText, palette: [K.pal.letters] }, L.x, L.y, L.z, { face: L.face, w: L.w, h: L.h, glow: 0.9 });
  if (K.signSub) signK(s, { kind: 'street', text: K.signSub }, L.x, L.y - L.h * 0.5 - 0.32, L.z, { face: L.face, w: Math.min(4.2, L.w * 0.5), h: 0.42, glow: 0.5, k: 4 });
}
// notices: a spec ({ kind, text, sub, lines, ... } as in src/world/signs.js) or a plain line of words
function noticeSpec(t, i) {
  if (t && typeof t === 'object') return t;
  const kinds = ['poster', 'notice', 'board', 'notice'];
  const kind = kinds[i % kinds.length];
  return kind === 'board' ? { kind, title: 'Notice', lines: [String(t)] } : { kind, text: String(t) };
}
const DEFAULT_NOTICES = [
  { kind: 'poster', text: 'The slow line', sub: 'capsules round the rim, every hour' },
  { kind: 'notice', text: 'Hold the rail on the turn' },
  { kind: 'board', title: 'Platform rules', lines: ['Wait behind the yellow line', 'Doors close on the bell', 'Bags in the rack, not the aisle', 'Ask at the desk for anything else'] },
  { kind: 'notice', text: 'Lost and found at the desk' },
  { kind: 'poster', text: 'Every drum by the Glide', sub: 'ask at the board' },
  { kind: 'notice', text: 'Cabs through the lobby doors' },
];

// ---------------------------------------------------------------------------------------------------------------
// the people: walkways joined at their ends, spurs to everything they use, and the spots they stop at
// ---------------------------------------------------------------------------------------------------------------
function walkways(s, K, layout, extraX) {
  const zs = layout.walkZ || [];
  for (const w of layout.walk) {
    let pts = w.pts;
    const flat = pts.every((p) => p.length === 2), z = flat ? pts[0][1] : null;
    if (flat && pts.every((p) => Math.abs(p[1] - z) < 1e-6) && zs.some((q) => Math.abs(q - z) < 1e-6)) {
      const xa = Math.min(...pts.map((p) => p[0])), xb = Math.max(...pts.map((p) => p[0]));
      const xs = pts.map((p) => p[0]).concat(extraX.filter((x) => x > xa + 0.8 && x < xb - 0.8), (layout.cross || []).filter((x) => x > xa && x < xb));
      xs.sort((a, b) => a - b); pts = []; for (const x of xs) if (!pts.length || x - pts[pts.length - 1][0] > 0.75) pts.push([x, z]);
    }
    s.path(pts, { width: w.width || 2.0, y: w.y || 0 });
  }
  if (zs.length > 1) for (const x of layout.cross || []) s.path([[x, zs[0]], [x, zs[zs.length - 1]]], { width: 1.8 });
}
// the nearest walkway line to z (rect plans), for the spurs
function nearZ(layout, z) { const zs = layout.walkZ || [3]; return zs.reduce((a, b) => (Math.abs(b - z) < Math.abs(a - z) ? b : a), zs[0]); }

// ---------------------------------------------------------------------------------------------------------------
// buildStation
// ---------------------------------------------------------------------------------------------------------------
export function buildStation(game, opts = {}) {
  const t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const K = resolve(opts), W = game.world, f = stationFrame(game), card = drumCard(DRUM_ID), drumName = card.name || WORDS.drum;
  if (K.plan === 'gallery') K.H = 4 * Math.max(2, K.decks) + 1.8;
  if (K.plan === 'round') K.H = Math.max(K.H, 9);
  const G = K.plan === 'round' ? roundGeom(K) : null;
  const box = G ? [-G.R - 0.4, -2.6, ZB - 0.3, G.R + 0.4, K.H + 0.6, G.zTop + 0.4] : [-K.L / 2 - 0.4, -2.6, ZB - 0.3, K.L / 2 + 0.4, K.H + 0.6, K.W + 0.4];
  K.clip = box;
  K.signText = opts.sign === false ? false : (opts.sign && opts.sign.text) || drumName + ' Station Ring';
  K.signSub = opts.sign && opts.sign.sub !== undefined ? opts.sign.sub : 'Glide platforms · cabs · the slow line';
  K.name = opts.name || cap1(WORDS.station); K.sub = opts.sub || drumName + ' · deck 1 · the rim · 1 g';
  const s = W.scope('station-kit', f);
  // the hall, then the berths along its front
  const layout = PLANS[K.plan](s, game, K), back = layout.back;
  berths(s, game, K, layout.berthSpan);
  const arrive = K.berths.find((b) => b.kind === 'arrive') || K.berths[0];
  // the departures board
  const bo = opts.board || {}, LB = layout.board;
  const bnz = LB.face === 'z' ? -1 : LB.face === 'Z' ? 1 : 0, bnx = LB.face === 'x' ? -1 : LB.face === 'X' ? 1 : 0, wallM = LB.mount === 'wall';
  const bx = num(bo.x, LB.x) + (wallM ? bnx * 0.12 : 0), by = num(bo.y, LB.y), bz = LB.z + (wallM ? bnz * 0.12 : 0);
  const board = departuresBoard(s, game, bx, by, bz, { face: LB.face, w: num(bo.w, LB.w), h: num(bo.h, LB.h), title: bo.title, from: bo.from, lines: bo.lines, palette: bo.palette, frame: (bo.palette && bo.palette.frame) || K.pal.dark,
    prompt: bo.prompt, read: bo.read, radius: bo.radius || LB.radius, double: LB.mount === 'hang', hangTo: LB.mount === 'hang' ? LB.hangTo : 0 });
  if (wallM && LB.strip !== false) { const hy = by + board.h / 2 + 0.5, hz = bz + bnz * 0.32, hx = bx + bnx * 0.32, al = bnz !== 0; lamp(s, 'strip', al ? bx - board.w * 0.42 : hx, hy, al ? hz : bz - board.w * 0.42, { to: al ? [bx + board.w * 0.42, hy, hz] : [hx, hy, bz + board.w * 0.42], clip: K.clip, K: 3600, power: 0.9 }); }
  // the clock, the letters over the back wall
  if (layout.clock && opts.clock !== false) { const c = layout.clock; hangingClock(s, game, c.x, c.y, c.z, { r: c.r, hangTo: c.hangTo, case: K.pal.dark, brass: K.pal.brass, plate: { text: drumName, sub: 'station time' } }); }
  letters(s, K, layout.letters);
  // the desk and the counter (rect plans: along the back wall, clear of the board and the lobby)
  const clearOf = (x, w) => Math.abs(x - bx) > board.w / 2 + w / 2 + 1.2 && (x + w / 2 + 1 < K.lobby.x0 || x - w / 2 - 1 > K.lobby.x1) && Math.abs(x) + w / 2 < (layout.x1 - 1.5);
  const place = (want, dflt, w) => { let x = want; if (!clearOf(x, w)) { for (let d = 1; d < 40; d++) { if (clearOf(want + d, w)) { x = want + d; break; } if (clearOf(want - d, w)) { x = want - d; break; } } } return { x, z: back - 1.6, yaw: PI }; };
  let desk = null, counter = null;
  if (opts.desk !== false) { const d = opts.desk || {}, at = G ? layout.desk : place(K.desk.x, 0, d.w || 3.4); if (G) at.x = at.x - 0.2; desk = deskAt(s, game, K, at, d, 'desk'); }
  if (opts.counter !== false) { const d = opts.counter || {}, at = G ? layout.counter : place(K.counter.x, 0, d.w || 4.2); if (G) at.x = at.x + 0.2; if (!desk || G || Math.abs(at.x - desk.x) > desk.w / 2 + (d.w || 4.2) / 2 + 1) counter = deskAt(s, game, K, at, d, 'counter'); }
  // the walls' notices: spots along the back wall (or the round hall's straight facets) between the fixtures
  const spots = [], wy = layout.wallY || 1.75, taken = [[bx - board.w / 2 - 0.8, bx + board.w / 2 + 0.8], [K.lobby.x0 - 1.0, K.lobby.x1 + 1.0]];
  for (const d of [desk, counter]) if (d && !G) taken.push([d.x - d.w / 2 - 1.2, d.x + d.w / 2 + 1.2]);
  if (G) { for (const fc of layout.facets) if (fc.side) for (const dz of [-3.6, 3.6]) spots.push({ x: fc.x - Math.sign(fc.x) * 0.31, y: wy, z: fc.z + dz, face: fc.x > 0 ? 'x' : 'X' }); }
  else for (let x = layout.x0 + 3; x < layout.x1 - 2.5; x += 3.2) if (!taken.some((r) => x > r[0] && x < r[1])) spots.push({ x, y: wy, z: back - 0.31, face: 'z' });
  const list = (opts.notices && opts.notices.length ? opts.notices : DEFAULT_NOTICES).map(noticeSpec), used = new Set();
  const nN = Math.min(list.length, spots.length);
  for (let i = 0; i < nN; i++) { const k = Math.floor((i + 0.5) * spots.length / nN), sp = spots[k]; used.add(k); sign(s, list[i], sp.x, sp.y, sp.z, { face: sp.face }); }
  for (const sg of opts.signs || []) if (sg && sg.spec) sign(s, sg.spec, sg.x, sg.y, sg.z, { face: sg.face || 'z', w: sg.w, h: sg.h, glow: sg.glow, double: sg.double });
  const wallSpots = spots.filter((_, k) => !used.has(k));
  // the cab lobby behind the back wall
  const ls = W.scope('station-lobby', f), lp = Object.assign({ wall: mixHex(K.pal.wall, '#ffffff', 0.08), dado: K.pal.main, floor: shadeHex(K.pal.floor, 1.05), ceil: K.pal.vault, wood: K.pal.wood, accent: K.pal.main, brass: K.pal.brass, yellow: K.pal.yellow, pot: K.pal.main, stone: mixHex(K.pal.wall, '#c8b48e', 0.5), bench: K.pal.wood }, opts.lobby && opts.lobby.pal);
  const lobbyName = (opts.lobby && opts.lobby.name) || 'The cab lobby';
  const lsp = liftLobby(ls, game, f, { x0: K.lobby.x0, x1: K.lobby.x1, z0: back, z1: back + K.lobby.d, open: 'n', H: K.lobby.h, stop: 'station', name: lobbyName, sub: K.name + ' · cab berths', place: K.lobbyPlace, lampFlag: true, pal: lp,
    board: { kind: 'board', title: 'Cab berths', lines: ['Berth 1 · waiting', 'Berth 2 · on its way', 'Any block of ' + drumName, 'Fares settled at the door'] }, boardTitle: 'Cab berths',
    boardLines: (opts.lobby && opts.lobby.lines) || ['Cabs from these berths go anywhere in ' + drumName + ': any block of the city, any stop with a berth.', 'Press the call button at a berth and a cab comes up the shaft.'],
    posters: (opts.lobby && opts.lobby.posters) || [{ kind: 'poster', text: drumName, sub: card.motto || 'a drum of Merrow' }, { kind: 'notice', text: 'Mind the doors' }] });
  game.spawns['station-lobby'] = { frame: f, x: lsp.x, y: 0, z: lsp.z, yaw: lsp.yaw, pitch: 0 };
  if (game.cab && game.cab.addStop) game.cab.addStop({ id: 'station', name: K.name, sub: (opts.stop && opts.stop.sub) || WORDS.stationSub, banner: K.name, frame: f, x: lsp.x, y: 0, z: lsp.z, yaw: lsp.yaw });
  // the zone, the spawn just out of the capsule (facing the board), the other spawns
  s.zoneBox({ id: 'station-platform', place: K.place, box: [box[0], -2.5, ZB, box[3], K.H + 0.5, back], name: K.name, sub: K.sub, ambience: opts.ambience || 'station', reverb: opts.reverb || 'station', headroom: Math.min(K.H, 12), env: opts.env });
  const sx0 = arrive.cx + 1.15, sz0 = 1.9, dyB = by - 1.6, dB = Math.hypot(bx - sx0, bz - sz0);
  const spawn = { frame: f, x: sx0, y: 0, z: sz0, yaw: Math.atan2(bx - sx0, -(bz - sz0)), pitch: Math.max(-0.1, Math.min(0.25, Math.atan2(dyB, dB) * 0.6)) };
  game.spawns.start = spawn; game.spawns.platform = spawn; game.spawns.station = spawn;
  // people: walkways, spurs, spots
  const lobbyCx = (K.lobby.x0 + K.lobby.x1) / 2, extra = [arrive.cx, lobbyCx, bx];
  for (const b of K.berths) if (b.kind !== 'shut') extra.push(b.cx);
  if (desk && !G) extra.push(desk.front[0]); if (counter && !G) extra.push(counter.front[0]);
  walkways(s, K, layout, extra);
  const zF = nearZ(layout, 0), zBk = nearZ(layout, back);
  for (const b of K.berths) if (b.kind !== 'shut') s.path([[b.cx, zF], [b.cx, 0.9]], { width: 1.6 });
  s.path([[arrive.cx, 0.9], [arrive.cx, -0.3], [arrive.cx, ZA - 2.3]], { width: 1.0, tags: ['glide'] });
  if (!G) {
    s.path([[lobbyCx, zBk], [lobbyCx, back - 1.2]], { width: 2.0 });
    for (const d of [desk, counter]) if (d) s.path([[d.front[0], zBk], [d.front[0], d.front[1]]], { width: 1.4 });
    if (!wallM || Math.abs(zBk - (back - 2.6)) > 0.7) s.path([[bx, zBk], [bx, back - 2.6]], { width: 1.6 });
  } else {
    s.path([[0, G.zTop - 1.4], [0, back - 1.2]], { width: 2.0 });
    for (const d of [desk, counter]) if (d) s.path([[Math.sign(d.x) * 9.4, G.zc], [d.front[0], d.front[1]]], { width: 1.4 });
  }
  // board readers, people waiting at the gates, crew at the berths, talkers at the free ends
  if (G) { for (const dx of [-0.9, 0.9]) s.spot('stand', bx + dx, 0, bz - 2.8, 0, { tags: ['board', 'wait'] }); s.spot('stand', bx, 0, bz + 2.8, PI, { tags: ['board', 'wait'] }); }
  else if (LB.y < 4.5) for (const dx of [-1.3, 0, 1.3]) s.spot('stand', bx + dx, 0, back - 2.6 - Math.abs(dx) * 0.3, 0, { tags: ['board', 'wait'] });
  else for (const dx of [-3, 3]) s.spot('stand', bx + dx, 0, back - 6, 0, { tags: ['board', 'wait'] });
  for (const dx of [-2.6, 2.4]) s.spot('stand', arrive.cx + dx, 0, 1.3, PI, { tags: ['wait', 'glide'] });
  K.berths.forEach((b, i) => { if (b.kind !== 'arrive') s.spot('work', b.cx + (i % 2 ? 4.4 : -4.4), 0, 0.75, PI, { tags: ['crew', 'berths'] }); });
  for (const fr of layout.free.filter((a) => !a.y)) { const cx = (fr.x0 + fr.x1) / 2, cz = (fr.z0 + fr.z1) / 2; s.spot('chat', cx - 0.6, 0, cz, PI / 2, { tags: ['wait'] }); s.spot('chat', cx + 0.6, 0, cz, -PI / 2, { tags: ['wait'] }); }
  // the drum's own dressing
  const ctx = { game, scope: s, lobbyScope: ls, frame: f, plan: K.plan, box, clip: K.clip, back, spawn, board, desk, counter,
    berths: K.berths.map((b) => ({ n: b.n, cx: b.cx, kind: b.kind, zEdge: ZE, zBack: ZB })),
    lobby: { x0: K.lobby.x0, x1: K.lobby.x1, z0: back, z1: back + K.lobby.d, h: K.lobby.h, spawn: game.spawns['station-lobby'] },
    free: layout.free.slice(), wallSpots, pal: K.pal, lampColor: K.lampCol, layout, opts };
  if (typeof opts.dress === 'function') opts.dress(s, ctx);
  s.finish(); ls.finish();
  ctx.ms = Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0);
  game.station = ctx;
  return ctx;
}
