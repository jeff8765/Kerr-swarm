// special.house: a house's ground floor (content/drums/tansy.md, section 5; sections 3.4 and 8 for who and why). Every
// house keeps guest rooms, and this is where the drum's guests sleep. Behind a carbon-blue door with a brass badge, a
// lamp and a bell rope: a low lobby with the guest desk; then a hall seven metres tall with a gallery round three sides
// at 3.5 m, the members' doors on it and a stair up; one long table under it, 24 chairs a side and no two alike, with
// kept seats; along the back a corridor of eight to ten guest rooms of eleven square metres; by the stair the copy shelf
// for the Spare. What the player does that the house records is written twice (lots_special_kit.js): a line in the
// callers' book (the desk's count is one more next time), the lamp in the free room turned up (it stays up and the
// slate says so), a paper left for the Spare (it waits on the shelf, tagged, till Monday).
import { registerLot } from '../../city/lots.js';
import { walkways } from '../../places/lots_market_kit.js';
import { stairs, warm } from '../../world/kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { special, front, pair, nightLamp, within, someone, firstOf } from './lots_special_kit.js';
import { TS, GLAZE, LID } from './lots_centre_props.js';
import { guestOf } from './lots_centre_kit.js';
import { HOUSE_FIRST, DESK_CARD, STEWARD, STEWARD_NIGHT, BELL_COMES, BOOK, BOOK_AGAIN, FROM, LAMP_NOTE, ROOM_LOOK, LAMP_UP, LAMP_AGAIN, SHELF, LEAVE,
  KEPT_WHY, KEPT_SEE, STOOL, COOK, GALLERY_LINE, REGION_NOTE, GALLERY, SUBS } from './lots_special_house_words.js';
import { HOUSE_PROPS } from './lots_special_house_parts.js';

const GY = 3.5, H = 7.0, G = 2.6, F = 5.0, B = 5.6, SWX = 1.2;
const WOODS = ['#7a5a3a', '#5e4430', '#9a7650', '#6b4a32', '#b08a5a', '#4a3a2a', '#8a6a46'];
// how each region keeps its house (section 3; the Houses quarter is the house as the design draws it)
const FORM = {
  houses: { floor: ['planks', '#a07850'], K: 2800, felt: TS.rose, wall: '#efe2cc', dado: TS.rose, blanket: TS.rose },
  stacks: { floor: ['speckle', '#7a828c'], K: 3700, felt: TS.carbon, wall: '#e8e2d4', dado: TS.carbon, blanket: TS.copy },
  holdings: { floor: ['terrazzo', '#d8cfba'], K: 3000, felt: TS.calyx, wall: '#f2ead9', dado: TS.calyx, blanket: TS.pink },
  stayers: { floor: ['carpet', '#4f6248'], K: 3200, felt: TS.fern, wall: '#e1d2b6', dado: TS.fern, blanket: TS.gold },
  lines: { floor: ['planks', '#8a7a68'], K: 3500, felt: TS.gantry, wall: '#d6d9d6', dado: TS.gantry, blanket: TS.red },
  faircopy: { floor: ['carpet', '#a88a84'], K: 2900, felt: TS.pink, wall: '#e9dcc4', dado: '#8a5a5a', blanket: TS.copy },
  packing: { floor: ['planks', TS.pine], K: 3400, felt: TS.red, wall: '#e6dccb', dado: TS.pine, blanket: TS.red },
};

// The hours a house keeps: supper at half past six, a steward at the desk from seven till half past ten (the Stayers
// dim at half past nine), dark and asleep after.
function hoursOf(h, rid) {
  const lateTo = rid === 'stayers' ? 21.5 : 22.5;
  if (within(h, 18.5, 20.75)) return { part: 'supper', meal: true, desk: true, cooking: true, fill: 0.9 };
  if (within(h, 20.75, lateTo)) return { part: 'late', desk: true, fill: 0.15 };
  if (within(h, 7, 10)) return { part: 'morning', desk: true, fill: 0.1, bags: true };
  if (within(h, 10, 18.5)) return { part: 'day', desk: true, cooking: h >= 10, fill: h >= 17.5 ? 0.3 : 0.08, bags: h >= 16.5 };
  return { part: 'night', desk: false, fill: 0, night: true };
}

// The house: its name, founding, members, kept seats, rooms and who is in them, all from the lot's seed.
function houseOf(K) {
  const r = new Rng((K.seed ^ 0x5e11a) >>> 0), seed = K.seed;
  const name = r.pick(HOUSE_FIRST) + ' House', founded = r.i(520, 880), members = r.i(60, 110);
  const nKept = r.pick([0, 1, 1, 2, 2, 2, 3, 4]), kept = [];
  for (let i = 0; i < nKept; i++) kept.push({ name: someone(seed, 11 + i), years: r.i(3, 52), why: r.pick(KEPT_WHY) });
  return { name, NAME: name.toUpperCase(), founded, members, kept, places: 40, cook: someone(seed, 21), steward: someone(seed, 23), r };
}

registerLot('special.house', async (s, lot, plan, game, tick) => {
  const K = special(s, lot, plan, game, tick, 'house');
  try { await build(K); } finally { K.done(); }
}, {});

async function build(K) {
  const { s, g, L, W, D, info, rid } = K, T = K.T;
  const form = FORM[rid] || FORM.houses, hh = hoursOf(K.h, rid), HS = houseOf(K);
  const QB = D - B, QR = QB + 1.9, mid = W / 2, col = warm(form.K);
  const clip = L.clip(0, -0.3, -0.2, W, H + 0.1, D, 0.05);
  K.form = form; K.hh = hh; K.HS = HS; K.QB = QB; K.QR = QR; K.clipAll = clip; K.col = col;

  // ---------------- the front: the region's finish, the house door wide open, the name over it ----------------
  T.lap('front');
  const dw = [mid - 0.9, 1.8, 2.5];
  await front(K, { door: dw, winW: 1.4, gap: 1.6, hInner: H, inner: { tint: form.wall, dado: { h: 1.05, mat: 'paint', tint: form.dado } }, frame: TS.carbon,
    fin: { door: TS.carbon }, fascia: { text: HS.NAME, sub: 'guests welcome · ring the rope', palette: [TS.carbon, TS.cream, TS.gold] }, fasciaW: Math.min(4.2, W * 0.12) });
  // the door's own furniture outside: the brass badge over it, the lamp, the bell rope
  s.furniture(() => {
    g.mat('cast', '#c9a24e', { rough: -0.35 }); L.cyl(mid, 2.56, -0.05, 0.17, 0.02, { segs: 16 });
    g.mat('paint', TS.carbon); L.box(dw[0] - 0.14, 0, -0.1, dw[0] - 0.03, dw[2] + 0.12, 0.02); L.box(dw[0] + dw[1] + 0.03, 0, -0.1, dw[0] + dw[1] + 0.14, dw[2] + 0.12, 0.02); L.box(dw[0] - 0.14, dw[2], -0.1, dw[0] + dw[1] + 0.14, dw[2] + 0.12, 0.02);
  });
  L.prop('tansy.bellrope', dw[0] + dw[1] + 0.45, 0, -0.05, Math.PI, { cord: TS.gold });
  // the lamp that is never off, on a bracket beside the door (clear of the fascia)
  s.furniture(() => { g.mat('cast', '#2a2622'); L.box(dw[0] - 0.47, 2.2, -0.28, dw[0] - 0.43, 2.24, 0.0); });
  g.mat('paper', '#ffe8c0', { emissive: 4, lamp: true }); L.ball(dw[0] - 0.45, 2.1, -0.3, 0.1, 0.12, 0.1, { segs: 10, rings: 6 }); s.flush({ tier: 'd' });
  K.light({ at: [dw[0] - 0.45, 2.0, -0.5], type: 'point', color: col, power: hh.night ? 1.4 : 0.8, range: 6, lamp: false, clip: L.clip(dw[0] - 3, -0.3, -3.5, dw[0] + dw[1] + 3, 3.3, 1.0, 0) });
  L.sign({ kind: 'plate', text: HS.NAME, lines: ['founded ' + HS.founded + ' years ago, in the refounding', HS.places + ' places · members ' + HS.members + ' · guests welcome'] }, dw[0] - 0.55, 1.5, -0.04, [0, -1], { w: 0.5, h: 0.32 });
  await T();

  // ---------------- the shell: floor, the party walls and back wall to seven metres, the hall's ceiling ----------------
  T.lap('shell');
  L.floor(0, 0.27, W, D, 0, form.floor[0], form.floor[1]);
  L.floor(dw[0] - 0.3, 0.27, dw[0] + dw[1] + 0.3, 2.2, 0.004, 'felt', shadeHex(form.felt, 0.8), { noCollide: true });
  const wo = { tint: form.wall, mat: 'plaster', dado: { h: 1.05, mat: 'paint', tint: form.dado }, skirt: TS.fern };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo);
  await T();
  L.wallP(D - 0.08, 0, W, 0, 3.0, wo);
  // the hall's back wall: two doorways into the guest corridor, solid up to the roof
  const cd = [G + 3.2, W - G - 4.6];
  L.wallP(QB, 0, W, 0, H, Object.assign({}, wo, { openings: cd.map((p) => ({ at: p, w: 1.4, h: 2.3 })) }));
  await T();
  L.ceiling(G, F, W - G, QB, H, 'plaster', shadeHex(form.wall, 1.02));
  // roof beams across the hall, a painted band under the roof in the region's felt colour
  s.structure(() => {
    g.mat('wood', '#4a3a2e', { rough: -0.1 }); for (let p = G + 3; p < W - G - 1; p += 4) L.box(p - 0.12, H - 0.42, F, p + 0.12, H, QB);
    g.mat('paint', form.felt); L.box(0.2, H - 0.75, QB - 0.1, W - 0.2, H - 0.6, QB - 0.08, { faces: 'q' }); L.box(0.2, H - 0.75, 0.35, W - 0.2, H - 0.6, 0.37, { faces: 'Q' });
  });
  await T();

  // ---------------- the gallery: three sides at 3.5 m on posts, its floor the lobby's and the aisles' ceilings ----------------
  T.lap('gallery');
  const gf = ['planks', shadeHex(form.floor[0] === 'planks' ? form.floor[1] : '#9a7650', 0.95)];
  L.floor(0.1, 0.35, G, QB, GY, gf[0], gf[1]); L.floor(W - G, 0.35, W - 0.1, QB, GY, gf[0], gf[1]); L.floor(G, 0.35, W - G, F, GY, gf[0], gf[1]);
  L.ceiling(0.1, 0.35, G, QB, GY - 0.5, 'plaster', '#f4ecdc', { noCollide: true }); L.ceiling(W - G, 0.35, W - 0.1, QB, GY - 0.5, 'plaster', '#f4ecdc', { noCollide: true });
  L.ceiling(G, 0.35, W - G, F, GY - 0.5, 'plaster', '#f4ecdc', { noCollide: true });
  // the gallery's edge: a deep beam, posts every four metres or so, the balustrade with felt hung on it
  const posts = [];
  for (let q = F; q < QB - 0.5; q += Math.max(3.2, (QB - F) / Math.round((QB - F) / 4))) { posts.push([G, q]); posts.push([W - G, q]); }
  for (let p = G + 4; p < W - G - 1; p += 4) posts.push([p, F]);
  posts.push([W - G, F]);
  s.structure(() => {
    g.mat('wood', '#4a3a2e', { rough: -0.1 });
    L.box(G - 0.12, GY - 0.55, F - 0.12, G + 0.12, GY, QB); L.box(W - G - 0.12, GY - 0.55, F - 0.12, W - G + 0.12, GY, QB); L.box(G, GY - 0.55, F - 0.12, W - G, GY, F + 0.12);
    for (const pt of posts) L.box(pt[0] - 0.11, 0, pt[1] - 0.11, pt[0] + 0.11, GY - 0.55, pt[1] + 0.11, { bevel: 0.01 });
  });
  for (const pt of posts) L.solid(pt[0] - 0.11, 0, pt[1] - 0.11, pt[0] + 0.11, GY - 0.55, pt[1] + 0.11);
  await T();
  // balustrades: along the front edge, and down both sides (the stair lands at the front left corner, open there)
  const SW = 1.2, stTop = F + 0.9;
  const rail = (p0, q0, p1, q1) => { const len = Math.hypot(p1 - p0, q1 - q0); if (len < 0.4) return; const n = Math.max(1, Math.round(len / 3)); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, pc = p0 + (p1 - p0) * (a + b) / 2, qc = q0 + (q1 - q0) * (a + b) / 2; L.prop('tansy.balustrade', pc, GY, qc, q1 === q0 ? 0 : Math.PI / 2, { w: +(len / n).toFixed(2), wood: '#4a3a2e', felt: i % 2 ? form.felt : null }); } };
  rail(G + SW + 0.1, F, W - G, F); rail(G, stTop, G, QB - 0.1); rail(W - G, F, W - G, QB - 0.1);
  await T();
  // the stair up to the gallery, along the left gallery's edge, climbing toward the front; a landing at the top
  {
    const run = 5.7, foot = L.P(G + SW / 2, stTop + run);
    stairs(s, foot[0], 0, foot[1], L.face(0, -1), GY, run, SW, { mat: 'wood', tint: shadeHex(gf[1], 0.9), nosing: TS.fern });
    L.block(G, GY - 0.2, F, G + SW, GY, stTop, 'planks', gf[1], { surf: 'wood' });
    g.mat('wood', '#4a3a2e'); L.tube([[G + SW + 0.03, 0.95, stTop + run], [G + SW + 0.03, GY + 0.95, stTop]], 0.03, { segs: 6 });
    for (let k = 0; k <= 5; k++) { const t = k / 5; L.box(G + SW, 0, stTop + run * (1 - t) - 0.02, G + SW + 0.05, GY * t + 0.95, stTop + run * (1 - t) + 0.02); }
    s.flush({ tier: 's' });
    L.solid(G + SW, 0, stTop, G + SW + 0.06, GY + 1.0, stTop + run);
    K.stair = { p: G + SW / 2, q0: stTop + run, q1: stTop };
  }
  await T();
  await upper(K);
  await back(K);
  await hall(K);
  await lobby(K);
  life(K, dw);
}

// The gallery's walls: the members' doors, each with a plate and a little lamp (asleep doors carry a card), the
// region's line painted along the back wall over the corridor, the gallery's lights.
async function upper(K) {
  const { s, g, L, W, info, rid, form, QB, hh, col } = K, T = K.T, r = new Rng((K.seed ^ 0x6a11e) >>> 0);
  T.lap('doors');
  const sleepers = rid === 'lines' ? 0.45 : rid === 'stacks' ? 0.3 : 0.06, card = (k) => r.next() < sleepers ? '#f4efe2' : null;
  const lit = () => !hh.night && r.next() < (hh.part === 'supper' ? 0.2 : 0.55);
  const doors = [];
  for (let q = 1.3; q < QB - 0.9; q += 1.75) { doors.push([0.12, q, Math.PI / 2]); doors.push([W - 0.12, q, -Math.PI / 2]); }
  for (let p = G + 1.2; p < W - G - 0.9; p += 1.9) doors.push([p, 0.36, 0]);
  doors.forEach((d, i) => { L.prop('tansy.memberdoor', d[0], GY, d[1], d[2], { door: i % 7 === 3 ? TS.rose : TS.carbon, lit: lit(), card: card(i) }); });
  K.doors = doors.length;
  await T();
  // a felt runner along each gallery, a stool or a chair at a few doors
  s.deco(() => {
    g.mat('felt', shadeHex(form.felt, 0.85));
    L.box(0.5, GY + 0.004, 0.8, 1.5, GY + 0.014, QB - 0.4, { faces: 'Y' }); L.box(W - 1.5, GY + 0.004, 0.8, W - 0.5, GY + 0.014, QB - 0.4, { faces: 'Y' }); L.box(G, GY + 0.004, 1.0, W - G, GY + 0.014, 2.0, { faces: 'Y' });
  });
  for (let i = 0; i < doors.length; i += 5) { const d = doors[i], ax = Math.sin(d[2]), aq = Math.cos(d[2]); if (rid === 'stayers') L.prop('tansy.armchair', d[0] + ax * 1.0 + aq * 0.8, GY, d[1] + aq * 1.0 - ax * 0.8, d[2], { cloth: form.felt, wood: '#4a3a2a' }); else L.prop('tansy.chair', d[0] + ax * 0.55 + aq * 0.75, GY, d[1] + aq * 0.55 - ax * 0.75, d[2], { k: i % 5, wood: WOODS[i % WOODS.length] }); }
  // line whites drying over the rail in a Line quarter; herb trays along the rail elsewhere
  s.deco(() => {
    if (rid === 'lines') { for (let q = F + 2; q < QB - 1; q += 3.1) { g.mat('weave', TS.white, { sway: 0.3 }); L.box(G - 0.05, GY + 0.5, q, G + 0.05, GY + 1.06, q + 0.7); g.mat('weave', TS.red); L.box(G + 0.05, GY + 0.9, q + 0.05, G + 0.06, GY + 1.0, q + 0.15, { faces: 'P' }); } }
    else { for (let q = F + 1.5; q < QB - 1; q += 3.4) { g.mat('wood', TS.pine); L.box(W - G - 0.4, GY + 1.06, q, W - G - 0.08, GY + 1.14, q + 0.7); g.mat('leafB', '#6a9a50'); L.box(W - G - 0.38, GY + 1.14, q + 0.05, W - G - 0.1, GY + 1.34, q + 0.65); } }
  });
  // the region's line, painted big along the back wall over the corridor: the first thing a guest reads from the door
  L.sign({ kind: 'letters', text: GALLERY_LINE[rid] || GALLERY_LINE.houses, font: 'caps', palette: [rid === 'stacks' ? TS.gold : rid === 'lines' ? TS.red : TS.carbon] }, W / 2, 5.2, QB - 0.1, [0, -1], { w: Math.min(W * 0.62, 17), h: 0.55, glow: 0 });
  await T();
  // the gallery's light: tubes along the three walls, warm, dimmer at night and kept lower in a Line quarter by day
  const gp = hh.night ? 0.35 : rid === 'lines' && hh.part === 'day' ? 0.8 : 1.5;
  for (const tb of [[[1.0, GY + 2.7, 1.0], [1.0, GY + 2.7, QB - 0.6]], [[W - 1.0, GY + 2.7, 1.0], [W - 1.0, GY + 2.7, QB - 0.6]], [[G, GY + 2.7, 1.0], [W - G, GY + 2.7, 1.0]]])
    K.light({ at: tb[0], to: tb[1], type: 'tube', color: col, power: gp, range: 4.5, lamp: true, radius: 0.2, clip: L.clip(0, GY - 0.3, 0.3, W, H, QB, 0.05) });
  // the hall's high light, under the roof, and the bounce
  for (const qq of [F + (QB - F) * 0.3, F + (QB - F) * 0.7]) K.light({ at: [G + 1.5, H - 0.9, qq], to: [W - G - 1.5, H - 0.9, qq], type: 'tube', color: col, power: hh.night ? 0.25 : hh.part === 'supper' ? 1.6 : 2.2, range: 9, lamp: true, radius: 0.4, clip: K.clipAll });
  L.glowBox(0, 0, 0.3, W, H, QB, { sky: mixHex(form.wall, '#ffffff', 0.4), ground: shadeHex(form.floor[1], 0.8), power: hh.night ? 0.04 : 0.13 });
  await T();
}

// The guest corridor along the back: eight to ten rooms of eleven square metres, a slate on every door, most shut;
// the free room and one or two whose guest is out stand open. A wash room and the linen cupboard at the ends.
async function back(K) {
  const { s, g, L, W, D, rid, form, QB, QR, hh, col, HS } = K, T = K.T, r = new Rng((K.seed ^ 0x9e57) >>> 0);
  T.lap('corridor');
  L.ceiling(0.1, QB, W - 0.1, D, 3.0, 'plaster', '#f4ecdc');
  const n = Math.max(8, Math.min(10, Math.floor((W - 2 * G - 1) / 3.0))), rw = Math.min(3.3, (W - 2 * G - 1) / n), p0 = (W - n * rw) / 2;
  const rooms = [], full = r.i(Math.max(3, n - 4), n - 1), free = r.i(0, n - 1);
  const order = []; for (let i = 0; i < n; i++) if (i !== free) order.push(i); for (let i = order.length - 1; i > 0; i--) { const j = r.i(0, i); const t = order[i]; order[i] = order[j]; order[j] = t; }
  const taken = new Set(order.slice(0, full));
  for (let i = 0; i < n; i++) {
    const a = p0 + i * rw, num = i + 1, isFree = i === free, inn = taken.has(i);
    const from = r.pick(FROM), last = r.pick(FROM), open = isFree || (inn && r.next() < 0.25 && rooms.filter((x) => x.open).length < 2);
    rooms.push({ i, num, a, b: a + rw, mid: a + rw / 2, door: a + 0.35, free: isFree, inn, open, from, last, lampNote: r.pick(LAMP_NOTE) });
  }
  K.rooms = rooms; K.freeRoom = rooms[free];
  // the corridor wall with a door to every room, the partitions between rooms
  const ops = rooms.map((rm) => ({ at: rm.door, w: 0.9, h: 2.1 }));
  L.wallP(QR, 0, W, 0, 3.0, { tint: form.wall, mat: 'plaster', dado: { h: 1.05, mat: 'paint', tint: form.dado }, skirt: TS.fern, openings: ops, t: 0.12 });
  for (let i = 0; i <= n; i++) L.wallQ(p0 + i * rw, QR, D - 0.1, 0, 3.0, { tint: form.wall, mat: 'plaster', skirt: TS.fern, t: 0.1 });
  await T();
  // the ends: a wash room (tile) and the linen cupboard, doors shut, a label each
  for (const [pa, pb, word] of [[0.1, p0, 'WASH ROOM'], [p0 + n * rw, W - 0.1, 'LINEN']]) {
    if (pb - pa < 1.2) continue;
    s.furniture(() => { g.mat('paint', TS.carbon); L.box((pa + pb) / 2 - 0.45, 0, QR - 0.08, (pa + pb) / 2 + 0.45, 2.05, QR - 0.05, { faces: 'q' }); });
    L.sign({ kind: 'label', text: word, palette: [TS.cream, TS.carbon] }, (pa + pb) / 2, 2.25, QR - 0.08, [0, -1], { w: 0.6, h: 0.12 });
  }
  // the doors: shut ones a carbon-blue leaf with its slate; open ones swung in against the partition
  for (const rm of rooms) {
    s.furniture(() => {
      g.mat('paint', TS.carbon);
      if (rm.open) L.box(rm.door - 0.06, 0, QR + 0.06, rm.door - 0.02, 2.05, QR + 0.95);
      else { L.box(rm.door, 0, QR - 0.03, rm.door + 0.9, 2.05, QR + 0.03); g.mat('cast', '#c9a24e'); L.ball(rm.door + 0.78, 1.0, QR - 0.05, 0.025, 0.025, 0.025, { segs: 6, rings: 4 }); }
    });
    if (!rm.open) L.solid(rm.door, 0, QR - 0.03, rm.door + 0.9, 2.05, QR + 0.03);
    const tonight = rm.free ? 'tonight: free' : rm.inn ? 'tonight: a guest from ' + rm.from : 'tonight: free';
    L.sign({ kind: 'chalk', title: 'Room ' + rm.num, lines: [tonight, 'last night: ' + rm.last] }, rm.door + 0.45, 1.62, QR - 0.09, [0, -1], { w: 0.34, h: 0.26 });
  }
  await T();
  // inside the open rooms: the bed, the bedside shelf with the jug and the dimmer lamp, the hook, the chair
  for (const rm of rooms.filter((x) => x.open)) {
    const bedP = rm.b - 0.62;
    L.prop('tansy.guestbed', bedP, 0, D - 1.17, Math.PI, { wood: WOODS[rm.i % WOODS.length], cloth: form.blanket, made: !rm.inn });
    L.prop('tansy.bedside', bedP - 0.75, 0, D - 0.4, Math.PI, { shade: '#f2e2c0', lit: rm.free ? 0.3 : 0.15 });
    L.prop('tansy.hook', rm.a + 0.12, 0, D - 1.3, Math.PI / 2, { bag: rm.inn ? r.pick(['#5a4a3e', '#8796b8', '#7a3a34', '#3f5a52']) : null, coat: rm.inn && r.next() < 0.6 ? r.pick(['#cdbb9a', '#34466e', '#8c4a4f']) : null });
    L.prop('tansy.chair', rm.a + 0.5, 0, D - 0.5, 0.3, { k: rm.i % 5, wood: WOODS[(rm.i + 2) % WOODS.length] });
    s.deco(() => { g.mat('felt', shadeHex(form.felt, 1.1)); L.box(rm.a + 0.2, 0.004, QR + 0.3, rm.b - 1.2, 0.012, QR + 1.6, { faces: 'Y' }); });
    rm.light = K.light({ at: [bedP - 0.75, 1.15, D - 0.45], type: 'point', color: '#ffd9a8', power: rm.free ? (K.wroteNow('lamp') ? 1.5 : 0.15) : 0.35, range: 4.5, lamp: true, clip: L.clip(rm.a, -0.2, QR, rm.b, 3.0, D, 0.04) });
  }
  // the corridor's own light and a runner down it
  s.deco(() => { g.mat('felt', form.felt); L.box(0.6, 0.004, QB + 0.55, W - 0.6, 0.012, QR - 0.55, { faces: 'Y' }); });
  K.light({ at: [1.0, 2.6, (QB + QR) / 2], to: [W - 1.0, 2.6, (QB + QR) / 2], type: 'tube', color: col, power: hh.night ? 0.35 : 1.3, range: 3.5, lamp: true, radius: 0.15, clip: L.clip(0, -0.3, QB, W, 3.0, QR, 0.04) });
  await T();
  void HS;
}

// The hall: one long table under the gallery, 24 chairs a side and no two alike, a brass plate on every chair back,
// the kept seats; the open kitchen at the far end under the gallery; the copy shelf for the Spare at the stair's foot.
async function hall(K) {
  const { s, g, L, W, rid, form, QB, hh, col, HS } = K, T = K.T, r = new Rng((K.seed ^ 0x7ab1e) >>> 0);
  T.lap('table');
  // two long tables down the hall, 24 chairs a side: ninety-six places for ninety-odd members and their guests
  const span = QB - F, qts = [F + span * 0.36, F + span * 0.72], qt = qts[0], pitch = 0.62, tl = 24 * pitch, kp = W - G - 2.4, u0 = Math.max(G + SWX + 1.6, (G + SWX + kp - 1.2) / 2 - tl / 2), u1 = u0 + tl, hd = 0.5;
  s.furniture(() => {
    for (const qq of qts) {
      g.mat('wood', '#6b4a32', { rough: -0.15 }); for (let a = u0; a < u1 - 0.01; a += 5) L.box(a + 0.003, 0.71, qq - hd, Math.min(u1, a + 5) - 0.003, 0.76, qq + hd, { bevel: 0.014 });
      g.mat('wood', '#4a3426'); for (let p = u0 + 0.3; p < u1; p += 2.45) for (const e of [-1, 1]) L.box(p - 0.04, 0, qq + e * 0.38 - 0.04, p + 0.04, 0.71, qq + e * 0.38 + 0.04, { faces: 'xXzZ' });
      g.mat('weave', TS.cream); L.box(u0 + 0.3, 0.76, qq - 0.2, u1 - 0.3, 0.764, qq + 0.2, { faces: 'Y' });
    }
    // a felt runner on the floor between the tables, the way the members walk to their seats
    g.mat('felt', shadeHex(form.felt, 0.85)); L.box(u0, 0, qts[0] + 1.6, u1, 0.006, qts[1] - 1.6, { faces: 'Y' });
  });
  for (const qq of qts) L.solid(u0, 0.3, qq - hd, u1, 0.76, qq + hd, { surf: 'wood' });
  // the kept seats: spread down the first table, by seed
  const keptAt = HS.kept.map((k, i) => { const side = i % 2 ? 1 : -1, idx = 3 + Math.floor((i + 1) * 18 / (HS.kept.length + 1)) + (K.seed % 3); k.side = side; k.idx = idx; return side + ':' + idx; });
  const pads = [null, form.felt, shadeHex(form.felt, 1.3), TS.copy], chairs = [];
  for (let ti = 0; ti < 2; ti++) for (const sg of [-1, 1]) {
    const qq = qts[ti], cq = qq + sg * 0.78, a = sg < 0 ? 0 : Math.PI;
    for (let i = 0; i < 24; i++) {
      const p = u0 + pitch * (i + 0.5), n = ti * 48 + i * 2 + (sg > 0 ? 1 : 0), kept = ti === 0 && keptAt.includes(sg + ':' + i);
      L.prop('tansy.chair', p, 0, cq + (n % 3 - 1) * 0.02, a + ((n * 7) % 5 - 2) * 0.03, { k: (n + ti) % 5, wood: WOODS[Math.floor(n / 5) % WOODS.length], seat: pads[Math.floor(n / 7) % pads.length] });
      chairs.push({ p, q: cq, a, n, i, side: sg, kept, t: ti, qt: qq });
      if (kept) L.prop('lots-halls.place', p, 0.76, qq + sg * 0.27, a + Math.PI, { mat: TS.vellum, glaze: TS.cream, lid: TS.copy });
      else if (hh.meal || n % 4 === 0) L.prop('lots-halls.place', p, 0.76, qq + sg * 0.27, a + Math.PI + ((n % 5) - 2) * 0.04, { mat: TS.vellum, glaze: GLAZE[n % GLAZE.length], lid: LID[(n + 2) % LID.length] });
    }
    await T();
  }
  s.detail(() => {
    g.mat('cast', '#c9a24e', { rough: -0.3 }); for (const c of chairs) L.box(c.p - 0.05, 0.84, c.q + c.side * 0.215, c.p + 0.05, 0.875, c.q + c.side * 0.218, { faces: c.side < 0 ? 'q' : 'Q' });
    g.mat('weave', '#f6f2e6'); for (const c of chairs) if (c.kept) L.box(c.p - 0.14, 0.47, c.q - 0.1, c.p + 0.1, 0.5, c.q + 0.12, { bevel: 0.01 });
  });
  for (const k of HS.kept) { const c = chairs.find((x) => x.t === 0 && x.side === k.side && x.i === k.idx); if (!c) continue; k.c = c; L.sign({ kind: 'plate', text: k.name.toUpperCase(), lines: ['elected ' + k.years + ' years ago · away · kept'] }, c.p, 0.7, qt + c.side * 0.51, [0, c.side], { w: 0.24, h: 0.1 }); }
  if (!hh.meal) for (const qq of qts) for (let i = 0; i < 4; i++) L.prop('lots-halls.stack', u1 - 0.5 - i * 0.4, 0.76, qq, 0, { n: 8, glaze: GLAZE[i % GLAZE.length] }, { noCollide: true });
  // pendants down each table; over a kept seat the lamp is dark
  for (const qq of qts) for (let p = u0 + 1.0; p < u1 - 0.4; p += 2.45) { const near = qq === qt && chairs.find((c) => c.kept && Math.abs(c.p - p) < 1.2); L.prop('lots-halls.pendant', p, H, qq, 0, { drop: 4.6, shade: near ? '#4a4038' : rid === 'stacks' ? TS.cream : TS.gold }); }
  for (const qq of qts) K.light({ at: [u0 + 0.5, 2.45, qq], to: [u1 - 0.5, 2.45, qq], type: 'tube', color: '#ffd9a0', power: hh.meal ? 3.0 : hh.night ? 0.3 : 1.2, range: 6.5, lamp: true, radius: 0.3, clip: K.clipAll });
  K.chairs = chairs; K.table = { u0, u1, qt, qts };
  await T();

  // the open kitchen: an island facing the table, the range and its hood against the far wall under the gallery
  T.lap('kitchen');
  const qk = (qts[0] + qts[1]) / 2;
  L.prop('counter', kp, 0, qk, -Math.PI / 2, { w: 4.2, d: 0.8, h: 0.92, body: form.dado, top: '#c9c2b4' });
  s.furniture(() => {
    g.mat('paint', '#2a2622'); L.box(W - 0.9, 0, qk - 1.5, W - 0.1, 0.9, qk + 1.5, { bevel: 0.01 });
    g.mat('cast', '#1c1a18'); for (let i = 0; i < 6; i++) L.cyl(W - 0.5, 0.9, qk - 1.1 + i * 0.44, 0.13, 0.015, { segs: 10 });
    g.mat('brushed', '#a8aaa6'); L.box(W - 1.0, 2.2, qk - 1.7, W - 0.1, 2.6, qk + 1.7, { bevel: 0.02 });
    for (let i = 0; i < 3; i++) { g.mat('brushed', '#b9bcbc'); L.lathe(W - 0.5, qk - 0.8 + i * 0.8, [[0.16, 0.9], [0.17, 1.12], [0.16, 1.18]], { segs: 12 }); }
  });
  L.solid(W - 1.0, 0, qk - 1.7, W - 0.1, 0.95, qk + 1.7);
  for (let i = 0; i < 6; i++) L.prop('crock', kp + 0.1, 0.92, qk - 1.6 + i * 0.6, i, { glaze: GLAZE[i % GLAZE.length] }, { noCollide: true });
  L.prop('tansy.lidrack', W - 0.12, 1.05, qk + 2.6, -Math.PI / 2, { w: 1.4, rows: 3, seed: K.seed % 7, board: TS.vellum });
  K.light({ at: [W - 1.6, 2.7, qk - 2.0], to: [W - 1.6, 2.7, qk + 2.0], type: 'tube', color: '#ffe0b0', power: hh.cooking ? 2.2 : 0.3, range: 4.5, lamp: true, radius: 0.2, clip: L.clip(kp - 2, -0.3, qk - 3.5, W, GY - 0.4, qk + 3.5, 0.05) });
  K.kitchen = { p: kp, q: qk };
  await T();

  // the copy shelf for the Spare at the stair's foot, against the left wall: bundles in pairs, tied, tagged
  T.lap('shelf');
  const sq0 = K.stair.q0 + 0.8, sq1 = Math.min(QB - 0.6, sq0 + 2.6), left = K.wroteNow('shelf');
  s.furniture(() => {
    g.mat('wood', '#5a3a26'); L.box(0.18, 0, sq0, 0.55, 1.9, sq1, { faces: 'PyY' }); g.mat('wood', '#3a2a1e'); for (let y = 0.4; y < 1.9; y += 0.45) L.box(0.19, y, sq0 + 0.02, 0.54, y + 0.02, sq1 - 0.02);
    let k = 0;
    for (let y = 0.42; y < 1.9; y += 0.45) for (let q = sq0 + 0.1; q < sq1 - 0.3; q += 0.34, k++) { if ((k * 7 + K.seed) % 5 === 0) continue; g.mat('paper', k % 3 === 1 ? '#c3cbe0' : '#efe7d4'); L.box(0.22, y, q, 0.5, y + 0.04 + (k % 3) * 0.03, q + 0.26); }
    if (left) { g.mat('paper', '#f6f2e6'); L.box(0.22, 1.77, sq1 - 0.42, 0.5, 1.83, sq1 - 0.12); g.mat('paper', '#8796b8'); L.box(0.5, 1.76, sq1 - 0.32, 0.505, 1.82, sq1 - 0.2, { faces: 'P' }); }
  });
  L.solid(0.18, 0, sq0, 0.55, 1.9, sq1);
  L.sign({ kind: 'label', text: 'FOR THE SPARE · COLLECTED MONDAYS', palette: [TS.cream, TS.carbon] }, 0.58, 2.0, (sq0 + sq1) / 2, [1, 0], { w: 1.5, h: 0.11 });
  // two armchairs and a lamp further along the aisle: somebody being read to
  const aq = Math.min(QB - 1.2, sq1 + 2.0);
  if (aq > sq1 + 1.2) { L.prop('tansy.armchair', 1.1, 0, aq - 0.6, Math.PI / 2 + 0.3, { cloth: form.felt, wood: '#4a3a2a' }); L.prop('tansy.armchair', 1.1, 0, aq + 0.6, Math.PI / 2 - 0.3, { cloth: shadeHex(form.felt, 1.3), wood: '#4a3a2a' }); }
  K.light({ at: [1.2, 2.6, K.stair.q0 - 2], to: [1.2, 2.6, QB - 0.6], type: 'tube', color: col, power: hh.night ? 0.2 : 1.1, range: 3.5, lamp: true, radius: 0.15, clip: L.clip(0, -0.3, F, G + 0.2, GY - 0.4, QB, 0.05) });
  K.shelf = { p: 0.6, q: (sq0 + sq1) / 2, q1: sq1, armQ: aq };
  await T();
}

// The lobby under the front gallery: the guest desk with the steward and the callers' book, the desk's slate and the
// badge board on the gallery beam, the region's notice in two copies, a bench and the guests' shoes with labels.
async function lobby(K) {
  const { s, g, L, rid, form, hh, col, HS, rooms } = K, T = K.T, mid = K.W / 2;
  T.lap('lobby');
  const dp = mid + 3.6, dq = 2.6;
  L.prop('counter', dp, 0, dq, Math.PI, { w: 2.8, d: 0.7, h: 0.98, body: TS.carbon, top: '#c9b08a' });
  s.detail(() => {
    g.mat('paper', '#f4efe2'); L.box(dp - 0.75, 0.98, dq - 0.25, dp - 0.25, 1.0, dq + 0.05); g.mat('paper', '#c3cbe0'); L.box(dp - 0.73, 1.0, dq - 0.23, dp - 0.27, 1.002, dq + 0.03, { faces: 'Y' });
    g.mat('cast', '#3a3632'); L.tube([[dp - 0.25, 1.0, dq - 0.1], [dp - 0.1, 1.05, dq - 0.05]], 0.004, { segs: 3 });
  });
  L.prop('lots-halls.tablelamp', dp + 0.9, 0.98, dq, 0, { shade: '#f2dcb0' });
  K.light({ at: [dp + 0.9, 1.4, dq], type: 'point', color: '#ffd9a0', power: hh.desk ? 1.0 : 0.7, range: 4, lamp: false, clip: L.clip(dp - 3, -0.3, 0.3, dp + 3, GY - 0.5, F, 0.05) });
  L.sign({ kind: 'notice', title: 'GUESTS', lines: DESK_CARD }, dp - 1.1, 0.7, dq - 0.37, [0, -1], { w: 0.42, h: 0.42 });
  const callers = 3 + (K.seed % 9) + (K.wroteNow('book') ? 1 : 0), inn = rooms.filter((x) => x.inn).length;
  K.callers = callers;
  L.sign({ kind: 'chalk', title: HS.name, lines: ['callers today: ' + callers, 'guest rooms: ' + inn + ' of ' + rooms.length + ' taken', 'supper 18:30 · cook: ' + firstOf(HS.cook), 'seats kept: ' + HS.kept.length] }, dp, 2.55, F - 0.14, [0, -1], { w: 0.95, h: 0.66 });
  L.prop('tansy.badges', dp + 1.4, 2.25, F - 0.13, Math.PI, { n: 10, seed: K.seed % 11 });
  const notes = REGION_NOTE[rid] || REGION_NOTE.houses, nt = notes[K.seed % notes.length];
  pair(K, { title: nt[0], lines: nt.slice(1) }, mid - 3.2, 2.3, F - 0.14, [0, -1]);
  // the bench for anybody, guests' shoes with luggage labels, bags waiting in the morning
  L.prop('bench', mid - 3.4, 0, 1.0, 0, { w: 1.8, wood: '#6b4a32' });
  // guests' shoes in pairs under the bench, each pair with a luggage label tied on
  s.detail(() => {
    for (let i = 0; i < 4; i++) {
      const p = mid - 4.1 + i * 0.42;
      g.mat('leather', ['#3a2e26', '#5a4a3e', '#2e2a26', '#6b3a2a'][i]); for (const dp of [-0.06, 0.06]) { L.box(p + dp - 0.045, 0, 1.0, p + dp + 0.045, 0.09, 1.26); L.box(p + dp - 0.045, 0, 1.18, p + dp + 0.045, 0.18, 1.26); }
      g.mat('paper', i % 2 ? '#c3cbe0' : '#f4efe2'); L.box(p + 0.1, 0.12, 0.99, p + 0.16, 0.2, 0.995);
    }
  });
  if (hh.bags) for (let i = 0; i < 3; i++) L.prop('tansy.hook', mid - 5.6 + i * 0.6, 0, 0.5, 0, { bag: ['#5a4a3e', '#8796b8', '#7a3a34'][i] });
  // what the region keeps in a house lobby
  const lp = mid - 6.2;
  if (rid === 'stayers') { for (let i = 0; i < 3; i++) L.prop('tansy.armchair', lp + i * 1.0, 0, 3.4, Math.PI + (i - 1) * 0.25, { cloth: [TS.fern, TS.gold, form.felt][i], wood: '#4a3a2a' }); }
  else if (rid === 'holdings') { L.prop('tansy.pram', lp, 0, 3.6, 0.4, { cover: TS.pink }); L.prop('table', lp + 1.3, 0, 3.4, 0, { w: 0.7, d: 0.5, h: 0.5, wood: '#c9b08a', top: TS.pink }); }
  else if (rid === 'lines') { L.prop('tansy.bootrack', lp + 0.4, 0, 0.55, 0, { w: 1.6, seed: K.seed % 9, chalk: TS.red }); }
  else if (rid === 'stacks') { L.prop('tansy.boxcart', lp + 0.6, 0, 3.4, 0.2, { n: 6, seed: K.seed % 5 }); L.prop('tansy.bootrack', lp + 0.4, 0, 0.55, 0, { w: 1.2, seed: K.seed % 7, chalk: TS.copy }); }
  else if (rid === 'packing') { for (let i = 0; i < 4; i++) L.prop('crate', lp + (i % 2) * 0.6, (i > 1 ? 0.5 : 0), 3.4, 0.1 * i, { wood: TS.pine }); }
  else if (rid === 'faircopy') { L.prop('tansy.cushionbox', lp + 0.6, 0, 3.5, 0, { cols: [TS.pink, TS.copy, TS.cream, TS.gold] }); }
  else { L.prop('plant', lp + 0.2, 0, 3.6, 0, { kind: 'herbs' }); L.prop('tansy.stool', lp + 1.0, 0, 3.5, 0, { wood: '#8a6a46' }); }
  // the lobby's light under the gallery, the red lamp of a Line quarter's lobby at the shift change
  K.light({ at: [1.2, 2.7, F / 2 + 0.3], to: [K.W - 1.2, 2.7, F / 2 + 0.3], type: 'tube', color: col, power: hh.night ? 0.25 : 1.4, range: 4.5, lamp: true, radius: 0.3, clip: L.clip(0, -0.3, 0.3, K.W, GY - 0.4, F + 1, 0.05) });
  const shift = [5.83, 13.83, 21.83].some((t) => K.h >= t && K.h < t + 0.17);
  if (rid === 'lines' && shift) K.light({ at: [mid, 2.8, 2.0], type: 'point', color: '#ff3b2e', power: 2.0, range: 7, lamp: false, clip: L.clip(0, -0.3, 0.3, K.W, GY - 0.4, F, 0.05) });
  if (hh.night) nightLamp(K, [dp - 0.4, 1.3, dq + 0.2]);
  K.desk = { p: dp, q: dq };
  await T();
}

// What the player can do, who is there at this hour, the walkways, the zone and the sound.
function life(K, dw) {
  const { s, L, W, D, info, rid, hh, HS, QB, QR, rooms, chairs, table, kitchen, shelf, desk } = K, mid = W / 2;
  const turn = (gm, salt, list) => K.pick(salt + Math.floor((gm.time || performance.now() / 1000) / 5), list);
  const free = rooms.filter((x) => !x.inn).length;
  const fillV = (l) => l.replace('{free}', String(free)).replace('{members}', String(HS.members));
  // ---- the door: its plate and the bell rope
  K.act(dw[0] - 0.55, 1.4, -0.5, 1.4, 'Read the house plate', (gm) => K.say(gm, HS.name, [
    HS.NAME + ' · founded ' + HS.founded + ' years ago, in the refounding · ' + HS.places + ' places · members ' + HS.members + ' · guests welcome',
    K.pick(31, ['A brass badge over the door, the same as the ones the members wear on gold cords.', 'Carbon blue, the door, like every house door in ' + (info.region ? info.region.name : 'the drum') + ', and a lamp over it that is never off.', 'Under the plate, two keyholes: one for the house, one for whoever the house trusts.', 'The plate has been polished so often the founding year is soft at its edges.'])]));
  K.act(dw[0] + dw[1] + 0.45, 1.3, -0.45, 1.2, 'Pull the bell rope', (gm) => {
    K.bell(gm, 81, dw[0] + dw[1] + 0.45, 2.5, 0.1, { vol: rid === 'stacks' ? 0.4 : 0.8, muffled: rid === 'stacks' });
    setTimeout(() => K.say(gm, HS.name, [turn(gm, 37, BELL_COMES[rid] || BELL_COMES.houses)]), 900);
  });
  // ---- the desk: the steward, the card, the callers' book
  K.act(desk.p, 1.1, desk.q - 0.7, 1.4, hh.desk ? 'Talk to the steward' : 'Look at the desk', (gm) => {
    K.find(gm, 'guests-of-a-house', 'Guest-right');
    if (!hh.desk) return K.say(gm, HS.name, [K.pick(41, STEWARD_NIGHT), DESK_CARD.join(' ')]);
    return K.say(gm, firstOf(HS.steward) + ', the steward', [DESK_CARD.join(' '), fillV(turn(gm, 43, STEWARD))]);
  }, { kind: 'talk' });
  K.act(desk.p - 0.5, 1.0, desk.q - 0.5, 0.9, (gm) => (K.wrote(gm, 'book') ? 'Read the callers\' book' : 'Sign the callers\' book'), async (gm) => {
    const dn = gm.clock && gm.clock.dayName ? gm.clock.dayName() : K.day, line = dn + ' · ' + guestOf(gm) + ' · called, and read the plate';
    if (K.wrote(gm, 'book')) return K.say(gm, 'The callers\' book', [K.pick(47, BOOK), BOOK_AGAIN[K.seed % BOOK_AGAIN.length].replace('{line}', line)]);
    await K.say(gm, 'The callers\' book', [K.pick(47, BOOK), 'You write: ' + line + '.', 'The slate over the desk will say ' + (K.callers + 1) + ' callers today.']);
    K.keep(gm, 'book', 'a line in the callers\' book of ' + HS.name);
    K.find(gm, null, 'Keep a copy');
  });
  const notes = REGION_NOTE[rid] || REGION_NOTE.houses, nt = notes[K.seed % notes.length];
  K.act(mid - 3.0, 2.0, F - 0.7, 1.4, 'Read the notice', (gm) => K.say(gm, 'On the gallery beam', [nt.join(' · '), 'The blue copy is pinned beside it, a little lower, in another hand.']));
  // ---- the guest rooms: a slate on every door; the free room's lamp, turned down by the last guest
  for (const rm of rooms) {
    K.act(rm.door + 0.45, 1.5, QR - 0.6, 0.8, 'Read the slate on room ' + rm.num, (gm) => {
      const lamp = rm.free && K.wrote(gm, 'lamp') ? 'lamp: turned up by a guest who read the notice' : rm.lampNote;
      return K.say(gm, 'Room ' + rm.num, ['Room ' + rm.num + ' · tonight: ' + (rm.inn ? 'a guest from ' + rm.from : 'free') + ' · last night: a guest from ' + rm.last + ' · ' + lamp].concat(rm.open ? [K.pick(51 + rm.i, ROOM_LOOK)] : []));
    });
  }
  const fr = K.freeRoom;
  if (fr && fr.light) {
    const l = fr.light, p0 = K.wroteNow('lamp') ? 1.5 : 0.15, base = l.color.map((c) => c / p0);
    K.act(fr.b - 1.4, 1.0, D - 0.7, 1.4, (gm) => (K.wrote(gm, 'lamp') ? 'Look at the lamp' : 'Turn the lamp up'), (gm) => {
      if (K.wrote(gm, 'lamp')) return K.note(gm, K.pick(57, LAMP_AGAIN));
      l.color = base.map((c) => c * 1.5);
      K.sfx(gm, 'clunk', fr.b - 1.4, 0.9, D - 0.4, { vol: 0.15 });
      K.note(gm, K.pick(59, LAMP_UP));
      K.keep(gm, 'lamp', 'the lamp in room ' + fr.num + ' of ' + HS.name + ', turned up');
    });
  }
  // ---- the copy shelf for the Spare
  K.act(shelf.p + 0.4, 1.2, shelf.q, 1.4, (gm) => (K.wrote(gm, 'shelf') ? 'Read the copy shelf' : 'Leave a paper for the Spare'), async (gm) => {
    if (K.wrote(gm, 'shelf')) return K.say(gm, 'The copy shelf', [K.pick(61, SHELF), 'Your bundle is on the top shelf, at the end, its blue tag showing. Monday\'s cart has not come yet.']);
    await K.say(gm, 'The copy shelf', [K.pick(61, SHELF), K.pick(63, LEAVE)]);
    K.keep(gm, 'shelf', 'a receipt for a paper left at ' + HS.name + ' for the Spare');
    K.find(gm, null, 'The Spare');
  });
  // ---- the kept seats
  for (const k of HS.kept) {
    if (!k.c) continue;
    K.act(k.c.p, 0.9, k.c.q, 0.8, 'Look at the kept seat', (gm) => { K.find(gm, 'kept-seat', 'The kept seat'); return K.say(gm, 'A kept seat', [k.name.toUpperCase() + ' · elected ' + k.years + ' years ago · ' + k.why + ' · kept', K.pick(67 + k.idx, KEPT_SEE)]); });
  }
  // ---- a guest's stool at the table's end (at supper you eat; otherwise you sit a while)
  const sp = table.u0 - 0.6, sq = table.qt;
  L.prop('tansy.stool', sp, 0, sq, Math.PI / 2, { wood: '#8a6a46', top: '#c9b08a' });
  L.prop('tansy.stool', table.u1 + 0.6, 0, sq + 0.3, -Math.PI / 2, { wood: '#8a6a46', top: '#c9b08a' });
  let seated = false;
  K.act(sp, 0.8, sq, 1.1, () => (seated ? 'Stand up' : hh.meal ? 'Take a guest\'s stool' : 'Sit on a guest\'s stool'), (gm) => {
    const pl = gm.player; if (!pl || !pl.sit) return;
    if (seated) { seated = false; pl.stand(); const c = L.P(sp - 0.9, sq); pl.place(s.frame, c[0], 0, c[1], L.pyaw(Math.PI / 2), 0); return; }
    const c = L.P(sp, sq); pl.sit({ x: c[0], y: 0, z: c[1], yaw: L.yaw(Math.PI / 2), eye: 1.16, hall: K.lot.id }); pl.yaw = L.pyaw(Math.PI / 2); pl.pitch = -0.25; seated = true;
    if (hh.meal) { K.find(gm, null, 'Lids off when it reaches you'); K.say(gm, 'At ' + HS.name + '\'s table', [K.pick(71, STOOL), 'Tonight: ' + info.dish[0] + '. ' + fillV(turn(gm, 73, COOK))]); }
    else K.note(gm, K.pick(75, ['The table is cleared and the lids stacked at the end. Supper is at half past six.', 'Ninety-odd chairs and no two alike. From the stool you can read three brass plates.', 'The hall is seven metres to the roof. Up on the gallery somebody shuts a door very carefully.', 'A member passing says the stool is yours at supper, if you want it.']));
  });
  // ---- the cook, the gallery
  K.act(kitchen.p - 0.9, 1.2, kitchen.q, 1.8, hh.cooking ? 'Talk to the cook' : 'Look at the kitchen', (gm) => hh.cooking
    ? K.say(gm, HS.cook + ', who cooks', [fillV(turn(gm, 79, COOK)), 'Tonight it is ' + info.dish[0] + '. ' + info.dish[1]])
    : K.note(gm, K.pick(81, ['The range is cold and wiped. Pans hang by size. The lids are racked, rim down.', 'The kitchen is shut. A slate on the hood: tomorrow\'s supper, in two hands.', 'Swept. The crocks are lidded. A note says the cook is in at ten.', 'Dark. A pan left to soak, one, with a card on it: "mine. sorry."'])), { kind: 'talk' });
  K.act(G + 0.6, 1.4, K.stair.q0 + 0.6, 1.5, 'Look up at the gallery', (gm) => K.say(gm, 'The gallery', [K.pick(83, GALLERY[rid] || GALLERY.houses), K.doors + ' doors round three sides, each with a brass plate and a lamp. The stair is for members, and for guests who ask.']));

  // ---- people at this hour
  if (hh.desk) L.spot('counter', desk.p, 0, desk.q + 0.65, Math.PI, { tags: ['house', 'steward', 'tansy-guesthouse'] });
  else L.spot('sit', desk.p + 0.4, 0.46, desk.q + 0.7, Math.PI, { tags: ['house', 'porter'] });
  let nt2 = 0;
  for (const c of chairs) {
    if (c.kept) continue;
    const want = hh.meal ? c.n % 9 !== 4 : hh.part === 'morning' ? (c.t === 0 && c.n % 4 === 0) || c.n % 13 === 5 : (hh.fill > 0 && c.n % 11 === 2);
    if (want) { L.spot('sit', c.p, 0.46, c.q, c.a, { tags: ['house', 'eat', 'table', 'housetable'] }); nt2++; }
  }
  if (hh.cooking) { L.spot('work', W - 1.3, 0, kitchen.q, Math.PI / 2, { tags: ['house', 'cook'] }); L.spot('work', kitchen.p + 0.7, 0, kitchen.q - 1.0, -Math.PI / 2, { tags: ['house', 'cook', 'helper'] }); }
  if (!hh.night) {
    L.spot('sit', mid - 3.8, 0.45, 1.0, 0, { tags: ['house', 'guests'] }); L.spot('sit', mid - 3.0, 0.45, 1.0, 0, { tags: ['house', 'guests'] });
    if (hh.bags) for (let i = 0; i < 3; i++) L.spot('stand', mid + 1.6 + i * 0.7, 0, 1.6 + (i % 2) * 0.4, Math.PI, { tags: ['house', 'guests', 'bags'] });
    for (let i = 0; i < Math.min(6, K.doors); i += 2) { const q = 1.3 + i * 1.75; if (q < QB - 1) L.spot('stand', 1.1, GY, q, -Math.PI / 2, { tags: ['house', 'members', 'gallery'] }); }
    L.spot('sit', 1.1, 0.44, shelf.armQ - 0.6, Math.PI / 2 + 0.3, { tags: ['house', 'elders', 'readto'] }); L.spot('sit', 1.1, 0.44, shelf.armQ + 0.6, Math.PI / 2 - 0.3, { tags: ['house', 'reader'] });
    L.spot('browse', shelf.p + 0.5, 0, shelf.q, -Math.PI / 2, { tags: ['house', 'copyshelf'] });
  }
  // ---- walkways: door to lobby, round the hall, to the corridor and along it, to the kitchen; the gallery at its height
  const cd = [G + 3.2 + 0.7, W - G - 4.6 + 0.7], qa = F + 0.9, qb = QB - 0.8, pl = G + SWX + 0.5, pr = kitchen.p - 1.2, qc = (QB + QR) / 2;
  walkways(L, [[[mid, -0.7], [mid, 1.3], [mid, qa]], [[pl, qa], [pr, qa]], [[pl, qa], [pl, qb]], [[pr, qa], [pr, qb]], [[pl, qb], [pr, qb]],
    [[cd[0], qb], [cd[0], qc]], [[cd[1], qb], [cd[1], qc]], [[1.0, qc], [W - 1.0, qc]], [[mid, 1.3], [desk.p - 0.6, 1.3]], [[pl, K.shelf.q], [1.1, K.shelf.q]], [[pl, kitchen.q], [pr, kitchen.q]]], 1.1);
  L.path([[1.3, 1.3], [1.3, QB - 0.8]], { width: 0.9, y: GY }); L.path([[1.3, 1.3], [W - 1.3, 1.3]], { width: 0.9, y: GY }); L.path([[W - 1.3, 1.3], [W - 1.3, QB - 0.8]], { width: 0.9, y: GY });
  // ---- the zone, its crowd at supper, its sound
  const zone = K.zone(0, 0, W, D, { place: 'tansy-guesthouse', name: HS.name, sub: info.name + ' · ' + SUBS[hh.part], ambience: hh.meal ? 'feast' : hh.night ? 'quiet' : 'hall', reverb: 'felt', top: H,
    env: { exposure: 1.0, autoKey: 0.13, warmth: rid === 'stacks' ? 0.2 : 0.38, bloom: 0.06 } });
  if (s.event && nt2) s.event({ zone, hours: [18.4, 20.75], tags: ['housetable'], want: nt2, k: 6, crowd: false });
  if (hh.cooking) L.loop('kitchen', W - 1.5, 1.2, kitchen.q, { vol: hh.meal ? 0.35 : 0.22, radius: 10 });
  if (!hh.night) {
    let wait = 2;
    const names = hh.meal ? ['lid-up', 'laugh', 'cutlery', 'lid-down', 'cup', 'clunk'] : ['door', 'cup', 'paper'];
    s.every((dt, gm) => {
      wait -= dt; if (wait > 0 || !gm || !gm.audio) return; wait = hh.meal ? 0.6 + Math.random() * 1.0 : 3 + Math.random() * 4;
      const w = K.where(gm); if (!w || w[1] < -4 || w[1] > D + 2) return;
      const c = hh.meal ? chairs[Math.floor(Math.random() * chairs.length)] : { p: 1 + Math.random() * (W - 2), q: Math.random() < 0.5 ? 1.3 : QB + 1.0 };
      K.sfx(gm, names[Math.floor(Math.random() * names.length)], c.p, hh.meal ? 0.9 : (c.q < 2 ? GY + 1.0 : 1.0), c.q, { vol: hh.meal ? 0.32 : 0.2 });
    });
  }
  void HOUSE_PROPS; void someone;
}

export const place = { id: 'tansy-lots-special-house', name: 'Tansy: the house', order: 3, always: true, build() {} };
