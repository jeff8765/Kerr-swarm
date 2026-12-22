// special.packhall: where crates are made and mended, punnets pressed, nets woven, and strawberries packed, weighed,
// sealed and certified for the Gate (content/drums/tansy.md, section 5; sections 3.1 and 3.7 for who and why). A cool
// hall at the berries' eight degrees, seven metres to the trusses. By the door, a lobby behind a glazed cold wall with
// the weigh desk and the certifier, the honest scale and its card; through the strip curtain, the hall: a cart lane
// painted along the drum's axis to the lift, three or four pressing lines beside it (a press, a scale, a lidder, a seal
// stamp under a red lamp), crates in stacks along the axis on the other side, a net loom in a corner and a mending bench
// for the crates that come back. The hall is laid out by the drum: whichever way the lot faces, the lane runs along the
// axis, because a cart pushed spinward weighs more (2 x 3 / V) and the bottom punnets know it.
// What the player does that the hall records is written twice (lots_special_kit.js): a punnet weighed and tagged (the
// white tag on the desk's spike, the blue in your pocket; the hall's tally one more), a cart pushed along to the lift (it
// waits at the lift when you come back, and the lift lamp turns from red to green).
import { registerLot } from '../../city/lots.js';
import { walkways, choose } from '../../places/lots_market_kit.js';
import { warm } from '../../world/kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { special, front, pair, nightLamp, within, someone, firstOf, n0 } from './lots_special_kit.js';
import { TS } from './lots_centre_props.js';
import { guestOf } from './lots_centre_kit.js';
import { scaleCard, cartRule, SEAL_CARD, NIGHT_SLATE, LINE_SLATE, CERTIFIER, CERT_REGION, CERT_HOUR, PRESSER, WEAVER, MENDER, CARTHAND, SORREL_NOTES,
  THERMO, SHUT, NOTES, SUBS, PUSH_ALONG, PUSH_SPIN } from './lots_special_packhall_words.js';
import { PACKHALL_PROPS } from './lots_special_packhall_parts.js';

const H = 7.0, QF = 6.0, LH = 2.7, PITCH = 3.3, LLINE = 10.6;
// how each region keeps its packhall (section 2): the Packing Rows crate pine and runner red on blockwork, bright; the
// Line Quarters gantry grey and steel on riveted panel, the racks' punnets straight in, the shift bell's red lamp
const FORM = {
  packing: { floor: ['deckplate', '#b9bfc4'], wall: 'block', tint: '#e8dfcf', dado: TS.pine, band: TS.red, K: 3800, press: TS.gantry, crate: TS.pine, net: TS.red, desk: TS.carbon, lane: TS.red, cover: TS.copy },
  lines: { floor: ['deckplate', '#a3aaae'], wall: 'panel', tint: '#d3d7d6', dado: TS.gantry, band: TS.red, K: 3500, press: '#474d51', crate: '#a88a62', net: '#e9ece8', desk: TS.gantry, lane: TS.gold, cover: TS.white },
};
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const NIGHTS = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Is the night shift on tonight (the night that began at 21:00 yesterday, before noon)? Tuesdays to Saturdays; a day the
// clock does not name keeps it.
function nightOn(K) {
  const i = DAYS.indexOf(K.day); if (i < 0) return true;
  const d = K.h < 12 ? DAYS[(i + 6) % 7] : K.day;
  return NIGHTS.indexOf(d) >= 0;
}
// The hours a packhall keeps. Packing Rows: the night shift 21:00 to 05:00 (Tuesdays to Saturdays) packs for the first
// glide at 05:12; day hands 08:00 to 16:00 press empty punnets, mend crates and weave nets; shut between, covers on.
// Line Quarters: three shifts round the clock with the line deck, the bell at ten to and the lobby lamp red.
function hoursOf(K) {
  const h = K.h;
  if (K.rid === 'lines') {
    const change = [5.83, 13.83, 21.83].some((t) => h >= t && h < t + 0.17), sh = within(h, 6, 14) ? 'day' : within(h, 14, 22) ? 'late' : 'night';
    return { part: change ? 'change' : sh, shift: sh, change, open: true, run: sh === 'night' ? 9 : sh === 'day' ? 2 : 1, berries: true, loom: sh !== 'night', mender: sh === 'day', cert: true, carts: true, gone: within(h, 5.2, 21.5) };
  }
  const on = nightOn(K), shut = { part: 'shut', open: false, run: 0, shut: true, gone: true };
  if (within(h, 21, 5)) return on ? { part: 'night', open: true, run: 9, berries: true, cert: true, carts: true, gone: false } : shut;
  if (within(h, 5, 5.5)) return on ? { part: 'glide', open: true, run: 0, cert: true, carts: h < 5.2, gone: h >= 5.2 } : shut;
  if (within(h, 8, 16)) return { part: 'day', open: true, run: 1, berries: false, loom: true, mender: true, cert: true, gone: true };
  if (within(h, 20.5, 21) && on) return { part: 'setup', open: true, run: 0, cert: true, gone: true };
  return shut;
}

// The hall's own figures, all from the seed and the deck: the honest scale's reading, the cart rule's parts in a hundred,
// tonight's punnets and crates, the seconds, the tag numbers; the Gate's tally is the drum's, the same in every block.
function figuresOf(K) {
  const r = new Rng((K.seed ^ 0x9ac4a1) >>> 0), dk = K.deck;
  const reading = Math.round(262 * dk.r / 3000), parts = (2 * 3 / dk.V * 100).toFixed(1);
  const punnets = r.i(220, 320), crates = Math.ceil(punnets / 16), seconds = r.i(5, 12), held = r.pick([0, 0, 0, 1]);
  const gr = new Rng((K.dayN * 7919 + 13) >>> 0), out = 925000 + gr.i(0, 12) * 1000 + gr.i(0, 9) * 100;
  return { reading, parts, punnets, crates, seconds, held, out, back: 6200 + gr.i(-2, 3) * 10, gheld: gr.pick([1, 2, 2, 3]), tag0: r.i(1100, 9800) * 10,
    certifier: someone(K.seed, 31), carthand: someone(K.seed, 33), weaver: someone(K.seed, 35), mender: someone(K.seed, 37), lastCart: someone(K.seed, 39) };
}

registerLot('special.packhall', async (s, lot, plan, game, tick) => {
  const K = special(s, lot, plan, game, tick, 'packhall');
  try { await build(K); } finally { K.done(); }
}, {});

async function build(K) {
  const { L, W, D, rid } = K, T = K.T, r = new Rng((K.seed ^ 0x5a7c) >>> 0);
  const form = FORM[rid] || FORM.packing, hh = hoursOf(K), F = figuresOf(K), col = warm(form.K);
  // the drum's directions in the lot: does q run along the axis (a front on a street that runs spinward), and which
  // local way is spinward
  const axisQ = !!L.o.alongX, spin = [[1, 0], [-1, 0], [0, 1], [0, -1]].find((d) => { const v = L.dirOf(d[0], d[1]); return v[0] > 0.5; }) || [1, 0];
  // u along the axis, v across it: M(u, v) is (p, q); ang(du, dv) the local angle that faces that way
  const U0 = axisQ ? QF + 0.6 : 0.5, U1 = axisQ ? D - 0.4 : W - 0.5, V0 = axisQ ? 0.5 : QF + 0.6, V1 = axisQ ? W - 0.5 : D - 0.4;
  const M = axisQ ? (u, v) => [v, u] : (u, v) => [u, v];
  const ang = (du, dv) => { const d = axisQ ? [dv, du] : [du, dv]; return Math.atan2(d[0], d[1]); };
  // the lines beside the lane on one side, the stacks on the other; facing the axis, the way in crosses the stacks
  const nL = r.pick([3, 4, 4, 3]), sideL = !axisQ || r.next() < 0.5 ? 1 : -1;
  const zoneL = nL * PITCH + 0.6, vL = sideL > 0 ? V1 - zoneL - 1.7 : V0 + zoneL + 1.7;
  const lineV = []; for (let i = 0; i < nL; i++) lineV.push(sideL > 0 ? V1 - 0.6 - PITCH * (i + 0.5) : V0 + 0.6 + PITCH * (i + 0.5));
  const uA = Math.max(U0 + 1.6, Math.min(U1 - LLINE - 3.5, (U0 + U1) / 2 - LLINE / 2 + r.f(-1.2, 1.2)));
  const stV = sideL > 0 ? [V0 + 0.4, vL - 1.9] : [vL + 1.9, V1 - 0.4];
  // the door: on the lane where the lane meets the front (q along the axis), else near the middle of the front
  const doorP = axisQ ? Math.max(2.0, Math.min(W - 4.6, vL - 1.3)) : Math.max(3.0, Math.min(W - 6.0, W / 2 - 1.3 + r.f(-4, 4)));
  const dw = [doorP, 2.6, 2.7], mid = doorP + 1.3;
  Object.assign(K, { form, hh, F, col, axisQ, spin, U0, U1, V0, V1, M, ang, nL, sideL, vL, lineV, uA, stV, dw, mid,
    clipAll: L.clip(0, -0.3, QF, W, H + 0.1, D, 0.05), clipLobby: L.clip(0, -0.3, 0.2, W, 3.5, QF, 0.05),
    P: (u, v) => M(u, v)[0], Q: (u, v) => M(u, v)[1], run: Math.min(nL, hh.run || 0) });

  T.lap('front');
  await front(K, { door: dw, winW: 1.5, gap: 1.4, hInner: 3.4, inner: { tint: form.tint, mat: form.wall === 'block' ? 'block' : 'plaster', dado: { h: 1.1, mat: 'paint', tint: form.dado } }, frame: rid === 'lines' ? TS.gantry : TS.red,
    fin: rid === 'packing' ? { door: TS.red } : { door: TS.gantry }, fascia: { text: 'PACKHALL', sub: rid === 'lines' ? 'off the racks · tag, copy, seal' : 'eight degrees · tag, copy, seal', palette: rid === 'lines' ? [TS.gantry, TS.white, TS.red] : [TS.red, TS.cream, TS.gold] }, fasciaW: Math.min(4.4, W * 0.1) });
  await T();
  await shell(K);
  await lobby(K);
  await lines(K);
  await stacks(K);
  await corners(K);
  life(K);
  void PACKHALL_PROPS; void shadeHex; void mixHex;
}

// The shell: floor, the party walls and back wall to seven metres, the cold wall behind the lobby (glazed, with the
// strip curtain in its opening), the lobby's low ceiling, the hall's trusses, the lane painted along the axis.
async function shell(K) {
  const { s, g, L, W, D, form, rid, hh, vL, U0, U1, M, axisQ, dw, mid } = K, T = K.T;
  T.lap('shell');
  L.floor(0, 0.27, W, D, 0, form.floor[0], form.floor[1]);
  const wo = { tint: form.tint, mat: form.wall, dado: { h: 1.1, mat: 'paint', tint: form.dado }, skirt: TS.fern };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo);
  await T();
  // the lift door at the lane's far end: in the back wall (q along the axis) or a party wall
  const lift = M(U1 + 0.3, vL);
  if (axisQ) L.wallP(D - 0.08, 0, W, 0, H, Object.assign({}, wo, { openings: [{ at: lift[0] - 1.4, w: 2.8, h: 2.9 }] }));
  else L.wallP(D - 0.08, 0, W, 0, H, wo);
  await T();
  // the cold wall: solid to 1.1, glazed to 2.6, solid above to the trusses; one wide opening with the strip curtain
  const op = axisQ ? [vL - 1.3, 2.6] : [mid - 1.3, 2.6], wins = [];
  for (let p = 1.0; p < W - 2.4; p += 3.6) { if (p + 2.4 > op[0] - 0.5 && p < op[0] + op[1] + 0.5) continue; wins.push({ at: p, w: 2.4, h: 1.5, sill: 1.1 }); }
  L.wallP(QF, 0, W, 0, H, { tint: form.tint, mat: form.wall, dado: { h: 1.1, mat: 'paint', tint: form.dado }, skirt: TS.fern, t: 0.16, openings: [{ at: op[0], w: op[1], h: LH }].concat(wins) });
  for (const wn of wins) L.glass(wn.at, 1.1, QF, wn.at + wn.w, 2.6, QF, { opacity: 0.16, tint: '#d8e6ea' });
  // the strip curtain: a frosted sheet and its strips, hung from a steel bar in the opening
  L.glass(op[0] + 0.05, 0.05, QF + 0.05, op[0] + op[1] - 0.05, LH - 0.05, QF + 0.05, { opacity: 0.22, tint: '#cfe0e8' });
  s.deco(() => { g.mat('brushed', '#b9bcbc'); L.box(op[0], LH - 0.08, QF - 0.02, op[0] + op[1], LH, QF + 0.12); g.mat('plain', '#e6eef0'); for (let p = op[0] + 0.12; p < op[0] + op[1] - 0.05; p += 0.2) L.box(p - 0.006, 0.1, QF + 0.05, p + 0.006, LH - 0.08, QF + 0.065, { faces: 'qQ' }); });
  K.op = op; K.wins = wins;
  await T();
  // the lobby's ceiling at 3.4; the hall's ceiling at seven with steel trusses across it and a painted band
  L.ceiling(0.1, 0.27, W - 0.1, QF, 3.4, 'paint', '#eef0ee');
  L.ceiling(0.1, QF, W - 0.1, D - 0.1, H, 'panel', rid === 'lines' ? '#b8bec0' : '#d9d2c4');
  s.structure(() => {
    g.mat('cast', '#5b6266', { rough: 0.05 });
    const n = Math.max(3, Math.round((axisQ ? W : D - QF) / 5));
    for (let i = 1; i < n; i++) {
      if (axisQ) { const p = W * i / n; L.box(p - 0.1, H - 0.7, QF, p + 0.1, H - 0.6, D - 0.1); L.box(p - 0.06, H - 0.6, QF, p + 0.06, H, D - 0.1, { faces: 'pP' }); }
      else { const q = QF + (D - QF) * i / n; L.box(0.1, H - 0.7, q - 0.1, W - 0.1, H - 0.6, q + 0.1); L.box(0.1, H - 0.6, q - 0.06, W - 0.1, H, q + 0.06, { faces: 'qQ' }); }
    }
    g.mat('paint', form.band); L.box(0.2, 4.2, D - 0.18, W - 0.2, 4.4, D - 0.16, { faces: 'q' }); L.box(0.2, 4.2, QF + 0.08, W - 0.2, 4.4, QF + 0.1, { faces: 'Q' });
  });
  await T();
  // the lane: two painted edges along the axis and a dashed line down its middle to the lift
  const lw = 1.25, ln = form.lane;
  const strip = (u0, v0, u1, v1, y) => { const a = M(u0, v0), b = M(u1, v1); L.box(Math.min(a[0], b[0]), 0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y, Math.max(a[1], b[1]), { faces: 'Y' }); };
  s.deco(() => {
    g.mat('paint', ln); for (const e of [-lw, lw]) strip(axisQ ? QF + 0.2 : U0, vL + e - 0.05, U1, vL + e + 0.05, 0.008);
    g.mat('paint', TS.cream); for (let u = U0 + 1.0; u < U1 - 1.2; u += 2.0) strip(u, vL - 0.05, u + 1.0, vL + 0.05, 0.009);
  });
  K.strip = strip;
  // the lift doors at the lane's end: steel leaves, a call lamp over them (red till a cart is pushed along to it)
  const lq = axisQ ? D - 0.1 : null, lp = axisQ ? null : W - 0.1;
  s.furniture(() => {
    g.mat('brushed', '#a9b0b2');
    if (axisQ) { L.box(lift[0] - 1.3, 0, lq - 0.1, lift[0] - 0.02, 2.85, lq); L.box(lift[0] + 0.02, 0, lq - 0.1, lift[0] + 1.3, 2.85, lq); g.mat('cast', '#5b6266'); L.box(lift[0] - 1.45, 2.85, lq - 0.16, lift[0] + 1.45, 3.05, lq); }
    else { const q = vL; L.box(lp - 0.1, 0, q - 1.3, lp, 2.85, q - 0.02); L.box(lp - 0.1, 0, q + 0.02, lp, 2.85, q + 1.3); g.mat('cast', '#5b6266'); L.box(lp - 0.16, 2.85, q - 1.45, lp, 3.05, q + 1.45); }
  });
  if (!axisQ) L.solid(W - 0.2, 0, vL - 1.4, W - 0.08, 2.9, vL + 1.4);
  const sentNow = K.wroteNow('cart'), lampAt = axisQ ? [lift[0], 3.25, D - 0.35] : [W - 0.35, 3.25, vL];
  g.mat('plain', '#fff2ea', { emissive: 2.2 }); L.ball(lampAt[0], lampAt[1], lampAt[2], 0.09, 0.09, 0.09, { segs: 8, rings: 5 }); s.flush({ tier: 'd' });
  K.liftLamp = K.light({ at: [lampAt[0] + (axisQ ? 0 : -0.5), 3.0, lampAt[2] - (axisQ ? 0.5 : 0)], type: 'point', color: sentNow ? '#7dff9a' : '#ff6a5e', power: 0.9, range: 5, lamp: false, clip: K.clipAll });
  K.lift = { p: axisQ ? lift[0] : W - 1.2, q: axisQ ? D - 1.2 : vL, sent: sentNow };
  await T();
  void hh; void dw;
}

// The lobby on the warm side of the cold wall: the weigh desk by the door with the certifier, the honest scale on it and
// its card on the front, the tag spike; the Gate's tally (or the shift board), the shift slate, the region's notice in
// two copies, a table of seconds, a rail of coats for anyone, the thermometer by the curtain.
async function lobby(K) {
  const { s, g, L, W, rid, form, hh, F, dw, col, op } = K, T = K.T;
  T.lap('lobby');
  const right = dw[0] + dw[1] + 5.2 < W - 0.4, dp = right ? dw[0] + dw[1] + 2.2 : dw[0] - 2.2, dq = 2.7;
  L.prop('counter', dp, 0, dq, Math.PI, { w: 2.8, d: 0.75, h: 0.98, body: form.desk, top: '#c9ccca' });
  L.prop('tansy.pk.scale', dp - 0.55, 0.98, dq - 0.05, Math.PI, { col: TS.steel });
  const tags = 8 + (K.wroteNow('tag') ? 1 : 0) + Math.min(6, K.count(K.game, 'tagged'));
  L.prop('tansy.spike', dp + 0.45, 0.98, dq - 0.1, 0.4, { n: tags });
  s.detail(() => {
    g.mat('paper', '#f4efe2'); L.box(dp + 0.75, 0.98, dq - 0.25, dp + 1.15, 1.0, dq + 0.05); g.mat('paper', '#c3cbe0'); L.box(dp + 0.77, 1.0, dq - 0.23, dp + 1.13, 1.002, dq + 0.03, { faces: 'Y' });
    g.mat('cast', '#b5313c'); L.cyl(dp + 0.1, 0.98, dq + 0.15, 0.04, 0.1, { segs: 8 }); g.mat('cast', '#2a2a2a'); L.cyl(dp + 0.1, 1.08, dq + 0.15, 0.015, 0.1, { segs: 6 });
  });
  L.prop('lots-halls.tablelamp', dp - 1.15, 0.98, dq + 0.1, 0, { shade: '#f2e2c0' });
  K.light({ at: [dp - 0.6, 1.7, dq - 0.1], type: 'point', color: '#ffe8c8', power: hh.open ? 1.1 : 0.6, range: 4.5, lamp: false, clip: K.clipLobby });
  L.sign({ kind: 'notice', title: 'THE SCALE', lines: [scaleCard(F.reading)] }, dp - 0.55, 0.62, dq - 0.39, [0, -1], { w: 0.46, h: 0.4 });
  K.desk = { p: dp, q: dq, right };
  await T();
  // the boards on the side walls: the Gate's tally (or the shift board in a Line quarter), the slate of the shift
  const gate = ['out today|' + n0(F.out) + ' punnets', 'back|' + n0(F.back) + ' crates', 'held|' + F.gheld + ' (seal broken, we are looking)', 'spot checks|1 in 50', 'first glide|05:12'];
  const hall = ['this hall, tonight|' + F.punnets + ' punnets · ' + F.crates + ' crates', 'light, to seconds|' + F.seconds, 'held|' + F.held];
  if (rid === 'lines') L.sign({ kind: 'board', title: 'RACKS TO THE GATE', lines: ['rack bays on this deck|' + (12 + (K.seed % 9)), 'punnets this shift|' + Math.round(F.punnets / 3)].concat(hall.slice(1, 3)).concat(['first glide|05:12']), palette: [TS.gantry, TS.white, TS.red] }, 0.19, 1.75, 3.0, [1, 0], { w: 1.6, h: 1.0 });
  else L.sign({ kind: 'board', title: 'THE GATE', lines: gate.concat(hall.slice(0, 2)), palette: [TS.carbon, TS.cream, TS.gold] }, 0.19, 1.75, 3.0, [1, 0], { w: 1.6, h: 1.1 });
  const slate = rid === 'lines' ? LINE_SLATE : NIGHT_SLATE;
  L.sign({ kind: 'chalk', title: slate[0], lines: slate.slice(1) }, W - 0.19, 1.7, 2.2, [-1, 0], { w: 1.1, h: 0.7 });
  const nt = (NOTES[rid] || NOTES.packing)[K.seed % 4];
  pair(K, { title: nt[0], lines: nt.slice(1) }, W - 0.19, 1.55, 4.2, [-1, 0]);
  K.notice = nt;
  // red seal lamps in a row over the Gate board, as on the Gate's own (Packing Rows); boots and masks (Line Quarters)
  if (rid === 'packing') { g.mat('plain', '#ff4a3e', { emissive: hh.open ? 4 : 1.2 }); for (let i = 0; i < 6; i++) L.ball(0.21, 2.42, 2.45 + i * 0.22, 0.04, 0.04, 0.04, { segs: 6, rings: 4 }); s.flush({ tier: 'd' }); }
  else { L.prop('tansy.bootrack', 1.4, 0, QF - 0.45, Math.PI, { w: 1.6, seed: K.seed % 9, chalk: TS.red }); s.detail(() => { for (let i = 0; i < 5; i++) { g.mat('cast', '#2a2a2a'); L.box(0.16, 1.7, 4.6 + i * 0.3, 0.26, 1.72, 4.62 + i * 0.3); g.mat('grille', '#cfd6d8'); L.box(0.2, 1.25, 4.52 + i * 0.3, 0.36, 1.68, 4.7 + i * 0.3); } }); }
  await T();
  // the seconds: punnets too light to certify, on a table for the halls; the coats on a rail for anyone
  const sp = right ? dw[0] - 2.0 : dw[0] + dw[1] + 2.0;
  L.prop('table', sp, 0, 4.4, 0, { w: 1.4, d: 0.7, h: 0.8, wood: TS.pine, top: shadeHex(TS.pine, 1.1) });
  for (let i = 0; i < 2; i++) L.prop('tansy.pk.trays', sp - 0.35 + i * 0.7, 0.8, 4.4, 0, { n: 6, full: true, tray: '#a8845a' });
  L.sign({ kind: 'label', text: 'SECONDS · TO THE HALLS', palette: [TS.cream, TS.red] }, sp, 0.6, 4.04, [0, -1], { w: 0.9, h: 0.12 });
  const rp = right ? Math.max(0.8, Math.min(op[0] - 2.6, sp - 3.0)) : Math.min(W - 3.2, Math.max(op[0] + op[1] + 0.4, sp + 1.4));
  s.detail(() => {
    g.mat('cast', '#5b6266'); L.tube([[rp, 1.75, QF - 0.35], [rp + 2.0, 1.75, QF - 0.35]], 0.016, { segs: 5 }); for (const e of [rp, rp + 2.0]) L.tube([[e, 0, QF - 0.35], [e, 1.75, QF - 0.35]], 0.016, { segs: 5 });
    const coats = rid === 'lines' ? [TS.white, TS.white, TS.gantry, TS.white, TS.red] : [TS.pine, TS.carbon, TS.red, TS.oat, TS.copy];
    for (let i = 0; i < 5; i++) { g.mat('weave', coats[(i + K.seed) % 5]); L.box(rp + 0.2 + i * 0.38, 0.85, QF - 0.45, rp + 0.52 + i * 0.38, 1.72, QF - 0.25, { bevel: 0.04 }); }
  });
  // the thermometer on the pier beside the curtain, and the hall's figure over it
  L.prop('tansy.pk.thermo', op[0] - 0.35, 1.55, QF - 0.1, Math.PI, { board: rid === 'lines' ? TS.gantry : TS.carbon });
  L.sign({ kind: 'label', text: 'HALL 8 °C', palette: [TS.carbon, TS.cream] }, op[0] - 0.35, 1.95, QF - 0.1, [0, -1], { w: 0.42, h: 0.12 });
  K.seconds = { p: sp, q: 4.4 }; K.rail = { p: rp + 1.0, q: QF - 0.4 };
  // the lobby's own light: a tube under the low ceiling; a Line quarter's lobby lamp goes red for ten minutes at a change
  K.light({ at: [0.8, 3.2, QF / 2], to: [W - 0.8, 3.2, QF / 2], type: 'tube', color: col, power: hh.open ? 1.6 : 0.25, range: 5, lamp: true, radius: 0.3, clip: K.clipLobby });
  if (rid === 'lines' && hh.change) K.light({ at: [dw[0] + 1.3, 3.0, 1.2], type: 'point', color: '#ff3b2e', power: 2.2, range: 7, lamp: false, clip: K.clipLobby });
  if (hh.shut) nightLamp(K, [dp - 0.6, 1.3, dq + 0.3]);
  await T();
}

// The pressing lines: three or four, beside the lane, each a press, a bench with the scale, a lidder, a bench, the seal
// stamp under its red lamp, and the crate it fills. Running lines are lit and full; stopped ones idle; at night with the
// hall shut, covers on.
async function lines(K) {
  const { s, g, L, rid, form, hh, M, ang, nL, sideL, vL, lineV, uA, col } = K, T = K.T;
  T.lap('lines');
  const ws = -sideL, a = ang(0, ws), order = lineV.map((v, i) => i).sort((i, j) => Math.abs(lineV[i] - vL) - Math.abs(lineV[j] - vL));
  K.lines = [];
  for (let k = 0; k < nL; k++) {
    const i = order[k], v = lineV[i], on = k < K.run, idle = !on && !hh.shut, num = rid === 'lines' ? 'RACK BAY ' + (11 + ((K.seed + i * 7) % 30)) : 'PRESS ' + (i + 1);
    const at = (du, y, dv) => { const m = M(uA + du, v + (dv || 0)); return [m[0], y, m[1]]; };
    const put = (name, du, y, dv, p, rot) => { const m = M(uA + du, v + (dv || 0)); L.prop(name, m[0], y, m[1], rot === undefined ? a : rot, p); };
    // berries in: a steel table with trays (full at night or off the racks; empty card punnets by day)
    put('table', 0.1, 0, 0, { w: 1.1, d: 0.62, h: 0.8, wood: TS.steel, top: '#b9bcbc' });
    if (on || idle) put('tansy.pk.trays', 0.1, 0.8, 0, { n: 6, full: !!hh.berries && on, tray: shadeHex(form.crate, 0.95) });
    if (hh.shut) { put('tansy.pk.cover', 1.3, 0, 0, { w: 1.0, h: 1.85, d: 0.8, cloth: form.cover }); put('tansy.pk.cover', 5.5, 0, 0, { w: 0.75, h: 1.7, d: 0.65, cloth: form.cover }); }
    else { put('tansy.pk.press', 1.3, 0, 0, { body: form.press, down: on && (k % 2 === 0) }); put('tansy.pk.lidder', 5.5, 0, 0, { body: form.press }); }
    if (k === 0) await T();
    put('tansy.pk.bench', 3.55, 0, 0, { w: 2.7 }); put('tansy.pk.bench', 7.2, 0, 0, { w: 2.2 });
    if (!hh.shut) put('tansy.pk.scale', 3.0, 0.93, 0, { col: TS.steel, punnet: on });
    if (on) { put('tansy.pk.trays', 4.25, 0.93, 0, { n: 4, full: !!hh.berries, tray: '#c9ccca' }); put('tansy.pk.trays', 6.75, 0.93, 0, { n: 4, full: !!hh.berries, lid: true, tray: '#c9ccca' }); put('tansy.pk.trays', 7.75, 0.93, 0, { n: 4, full: !!hh.berries, lid: true, tray: '#c9ccca' }); }
    put('tansy.pk.seal', 8.9, 0, 0, { lit: on && !!hh.berries });
    put('tansy.pk.stack', 9.95, 0, 0, { k: 1, wood: form.crate, full: on && !!hh.berries });
    if (k === 0) await T();
    // the line's shade: a long steel hood over the bench, its underside lit when the line runs; the number hung under it
    s.deco(() => {
      const b0 = at(0.9, 0, 0), b1 = at(9.4, 0, 0);
      g.mat('cast', '#5b6266'); L.box(Math.min(b0[0], b1[0]) - (K.axisQ ? 0.35 : 0), 2.75, Math.min(b0[2], b1[2]) - (K.axisQ ? 0 : 0.35), Math.max(b0[0], b1[0]) + (K.axisQ ? 0.35 : 0), 2.85, Math.max(b0[2], b1[2]) + (K.axisQ ? 0 : 0.35));
      for (const du of [1.2, 9.1]) { const c = at(du, 0, 0); L.tube([[c[0], 2.85, c[2]], [c[0], H - 0.7, c[2]]], 0.01, { segs: 4 }); }
    });
    g.mat('plain', on ? '#f4f8ff' : '#8a9096', { emissive: on ? 3.5 : 0.2 }); { const b0 = at(1.0, 0, 0), b1 = at(9.3, 0, 0); L.box(Math.min(b0[0], b1[0]) - (K.axisQ ? 0.2 : 0), 2.74, Math.min(b0[2], b1[2]) - (K.axisQ ? 0 : 0.2), Math.max(b0[0], b1[0]) + (K.axisQ ? 0.2 : 0), 2.75, Math.max(b0[2], b1[2]) + (K.axisQ ? 0 : 0.2), { faces: 'y' }); } s.flush({ tier: 'd' });
    { const c = at(0.4, 0, 0); L.sign({ kind: 'label', text: num, palette: rid === 'lines' ? [TS.gantry, TS.white] : [TS.red, TS.cream] }, c[0], 2.5, c[2], K.axisQ ? [0, -1] : [-1, 0], { w: 0.9, h: 0.16, double: true }); }
    if (on) K.light({ at: at(1.2, 2.55, 0), to: at(9.2, 2.55, 0), type: 'tube', color: col, power: 2.4, range: 4.2, lamp: true, radius: 0.15, clip: K.clipAll });
    K.lines.push({ i, v, on, idle, num, press: at(1.3, 1.0, ws * 0.85), scale: at(3.0, 1.0, ws * 0.85), lidder: at(5.5, 1.0, ws * 0.85), seal: at(8.9, 1.1, ws * 0.85), crate: at(9.95, 0.5, 0) });
    await T();
  }
  // one red lamp over the row of seal stamps while any line seals
  if (K.lines.some((x) => x.on) && hh.berries) { const c = M(uA + 8.9, (lineV[0] + lineV[nL - 1]) / 2); K.light({ at: [c[0], 2.3, c[1]], type: 'point', color: '#ff4436', power: 1.4, range: 6 + nL, lamp: false, clip: K.clipAll }); }
  void sideL;
}

// The local angle that turns a prop's +x along the axis toward the lift (+u), whichever way the lot is mirrored.
function alongU(K) {
  const L = K.L, du = L.dirOf(K.axisQ ? 0 : 1, K.axisQ ? 1 : 0);
  for (const a of [K.ang(0, 1), K.ang(0, -1)]) { const t = L.yaw(a); if (Math.cos(t) * du[0] - Math.sin(t) * du[1] > 0) return a; }
  return K.ang(0, 1);
}

// Crates in stacks along the axis, two deep, in bays with gaps between: empty and waiting by day; packed, tagged and
// waiting for the carts at night. A gap is left where the way in crosses the stacks.
async function stacks(K) {
  const { L, form, hh, M, stV, uA, U0, U1, sideL, axisQ, mid } = K, T = K.T, r = new Rng((K.seed ^ 0x57ac) >>> 0);
  T.lap('stacks');
  const v0 = stV[0], v1 = stV[1], a = alongU(K), dirOut = -sideL;
  const ua = Math.max(U0 + 4.6, uA - 1.0), ub = Math.min(U1 - 5.0, uA + LLINE + 1.2), BAY = 6 * 0.7;
  const gapAt = axisQ ? null : mid;
  // rows across the zone, from the lane outward: packed crates first, then the crate shop's benches and net racks,
  // then empties, the last row against the wall stacked tall
  const nRows = Math.max(0, Math.floor((v1 - v0 - 0.2) / 2.8)), kinds = [];
  for (let i = 0; i < nRows; i++) kinds.push(i === 2 || (i > 3 && i % 3 === 2) ? 'work' : 'stack');
  if (nRows === 3) kinds[2] = 'stack';
  let n = 0;
  K.work = [];
  for (let i = 0; i < nRows; i++) {
    const vr = sideL > 0 ? v1 - 0.8 - i * 2.8 : v0 + 0.8 + i * 2.8, packed = i === 0 && !!hh.berries && hh.open, tall = i === nRows - 1 && nRows > 2;
    if (kinds[i] === 'work') { await workRow(K, vr, ua, ub, i); continue; }
    for (let u = ua; u + BAY <= ub + 0.01; u += BAY + 1.6) {
      if (gapAt !== null && u < gapAt + 1.6 && u + BAY > gapAt - 1.6) continue;
      for (let j = 0; j < 6; j++) for (const e of [-0.24, 0.24]) {
        const k = (tall ? 4 : 2) + ((j * 3 + Math.round(u) + i + (e > 0 ? 1 : 0) + K.seed) % (tall ? 3 : 4)), c = M(u + 0.35 + j * 0.7, vr + e);
        L.prop('tansy.pk.stack', c[0], 0, c[1], a, { k, wood: i > 1 ? shadeHex(form.crate, 0.92) : form.crate, full: packed && e * dirOut < 0, tag: packed ? '#e04a4a' : null });
        n++;
      }
      await T();
    }
  }
  K.nStacks = n; K.stackRows = nRows;
  void r;
}

// A row of the crate shop across the stacks: benches where crates are made (slats, a half-built crate, a mallet),
// racks where the nets hang to be checked, piles of new slats, the crates back from the lift.
async function workRow(K, vr, ua, ub, i) {
  const { s, g, L, form, hh, M, ang, sideL } = K, a = alongU(K), face = ang(0, sideL), slat = shadeHex(form.crate, 1.08);
  let k = 0;
  for (let u = ua + 1.2; u < ub - 1.0; u += 3.6, k++) {
    const c = M(u, vr), kind = (k + i + K.seed) % 3;
    if (kind === 0) {
      L.prop('table', c[0], 0, c[1], a, { w: 2.2, d: 0.85, h: 0.86, wood: '#8a6a46', top: slat });
      { const t0 = M(u - 0.4, vr); L.prop('tansy.pk.stack', t0[0], 0.86, t0[1], a, { k: 1, wood: form.crate }); }
      s.detail(() => { g.mat('wood', slat); for (let j = 0; j < 6; j++) { const sc = M(u + 0.55, vr - 0.25 + j * 0.09); L.box(sc[0] - (K.axisQ ? 0.04 : 0.4), 0.86, sc[1] - (K.axisQ ? 0.4 : 0.04), sc[0] + (K.axisQ ? 0.04 : 0.4), 0.88, sc[1] + (K.axisQ ? 0.4 : 0.04)); } });
      K.work.push({ kind: 'make', p: c[0], q: c[1], w: M(u, vr - sideL * 0.9) });
    } else if (kind === 1) {
      // a net rack: two posts and a rail, nets hung over it in the region's twine
      s.furniture(() => {
        const p0 = M(u - 1.2, vr), p1 = M(u + 1.2, vr);
        g.mat('wood', '#8a6a46'); for (const e of [p0, p1]) L.box(e[0] - 0.05, 0, e[1] - 0.05, e[0] + 0.05, 2.0, e[1] + 0.05);
        L.box(Math.min(p0[0], p1[0]) - 0.04, 1.95, Math.min(p0[1], p1[1]) - 0.04, Math.max(p0[0], p1[0]) + 0.04, 2.03, Math.max(p0[1], p1[1]) + 0.04);
        g.mat('grille', form.net, { sway: 0.1 }); const n0 = M(u - 1.1, vr - 0.03), n1 = M(u + 1.1, vr + 0.03); L.box(Math.min(n0[0], n1[0]), 0.6, Math.min(n0[1], n1[1]), Math.max(n0[0], n1[0]), 1.95, Math.max(n0[1], n1[1]));
      });
      K.work.push({ kind: 'nets', p: c[0], q: c[1], w: M(u, vr - sideL * 0.9) });
    } else {
      // new slats in a pile, and old crates waiting to be mended
      s.detail(() => { g.mat('wood', slat); for (let j = 0; j < 8; j++) { const sc = M(u - 0.8, vr); L.box(sc[0] - (K.axisQ ? 0.35 : 1.0), j * 0.04, sc[1] - (K.axisQ ? 1.0 : 0.35), sc[0] + (K.axisQ ? 0.35 : 1.0), j * 0.04 + 0.035, sc[1] + (K.axisQ ? 1.0 : 0.35)); } });
      for (let j = 0; j < 3; j++) { const m = M(u + 0.6 + j * 0.7, vr); L.prop('tansy.pk.stack', m[0], 0, m[1], a + 0.15 * (j - 1), { k: 1 + (j % 2), wood: shadeHex(form.crate, 0.78) }); }
    }
  }
  void hh; void face;
  await K.T();
}

// The corners: the net loom, the crate mender's bench by the lift and the crates back from Sorrel, the chillers high on
// the outer wall, the drum's directions painted big (spinward, no carts; along, to the lift), the cart rule on its post,
// the seal card inside the curtain, the cart.
async function corners(K) {
  const { s, g, L, W, D, rid, form, hh, M, ang, stV, U0, U1, vL, sideL, axisQ, spin, mid, op, col, uA } = K, T = K.T;
  T.lap('corners');
  const vOut = sideL > 0 ? stV[0] + 0.5 : stV[1] - 0.5, toLane = ang(0, sideL), a = alongU(K);
  // the net loom at the low end, a net half woven on it (going by day)
  { const c = M(U0 + 1.9, vOut + sideL * 0.1); L.prop('tansy.pk.loom', c[0], 0, c[1], toLane, { w: 2.2, net: form.net, going: !!hh.loom }); K.loom = { p: c[0], q: c[1], w: M(U0 + 1.9, vOut + sideL * 1.0) };
    const lc = M(U0 + 1.9, vOut + sideL * 1.2); K.light({ at: [lc[0], 2.6, lc[1]], type: 'point', color: col, power: hh.loom ? 1.1 : 0.15, range: 4, lamp: true, clip: K.clipAll });
    g.mat('cast', '#5b6266'); L.tube([[lc[0], H - 0.7, lc[1]], [lc[0], 2.75, lc[1]]], 0.008, { segs: 4 }); g.mat('plain', '#f4f8ff', { emissive: hh.loom ? 3 : 0.2 }); L.ball(lc[0], 2.7, lc[1], 0.16, 0.06, 0.16, { segs: 8, rings: 3 }); s.flush({ tier: 'd' }); }
  // the crate mender's bench at the lift end, a broken crate on it, slats; the crates back from Sorrel beside it
  {
    const c = M(U1 - 2.4, vOut), lab = M(U1 - 5.0, vOut + sideL * 0.4);
    L.prop('table', c[0], 0, c[1], a, { w: 2.0, d: 0.8, h: 0.86, wood: '#8a6a46', top: shadeHex(form.crate, 0.9) });
    L.prop('tansy.pk.stack', c[0], 0.86, c[1], a + 0.2, { k: 1, wood: shadeHex(form.crate, 0.85) });
    s.detail(() => { g.mat('wood', form.crate); for (let i = 0; i < 5; i++) { const sc = M(U1 - 3.2 + i * 0.06, vOut - sideL * 0.25); L.box(sc[0] - 0.3, 0.86 + i * 0.012, sc[1] - 0.05, sc[0] + 0.3, 0.874 + i * 0.012, sc[1] + 0.05); } });
    { const m = M(U1 - 2.4, vOut + sideL * 0.9); L.prop('tansy.stool', m[0], 0, m[1], toLane, { wood: '#8a6a46' }); }
    for (let j = 0; j < 4; j++) { const m = M(U1 - 5.8 + j * 0.7, vOut); L.prop('tansy.pk.stack', m[0], 0, m[1], a, { k: 2 + (j % 2), wood: shadeHex(form.crate, 0.8), tag: '#f4efe2' }); }
    L.sign({ kind: 'label', text: rid === 'lines' ? 'BACK FROM THE GATE' : 'BACK FROM SORREL', palette: [TS.cream, TS.carbon] }, lab[0], 1.05, lab[1], axisQ ? [sideL, 0] : [0, sideL], { w: 0.9, h: 0.12 });
    K.mend = { p: c[0], q: c[1], w: M(U1 - 2.4, vOut + sideL * 0.9), back: M(U1 - 4.75, vOut + sideL * 0.6) };
    const mc = M(U1 - 2.4, vOut + sideL * 0.4); K.light({ at: [mc[0], 2.4, mc[1]], type: 'point', color: col, power: hh.mender ? 1.0 : 0.15, range: 4, lamp: true, clip: K.clipAll });
  }
  await T();
  // the chillers: three units high on the outer wall, grilles and louvres, humming
  const vWall = sideL > 0 ? (axisQ ? 0.16 : QF + 0.08) : (axisQ ? W - 0.16 : D - 0.16), out = sideL;
  K.chill = [];
  s.structure(() => {
    for (const uu of [U0 + 6, (U0 + U1) / 2, U1 - 6]) {
      const a0 = M(uu - 1.1, vWall), a1 = M(uu + 1.1, vWall + out * 0.8);
      g.mat('paint', '#c9ccca'); L.box(Math.min(a0[0], a1[0]), 4.5, Math.min(a0[1], a1[1]), Math.max(a0[0], a1[0]), 5.5, Math.max(a0[1], a1[1]), { bevel: 0.02 });
      const f0 = M(uu - 0.95, vWall + out * 0.81), f1 = M(uu + 0.95, vWall + out * 0.82);
      g.mat('cast', '#3e4447'); L.box(Math.min(f0[0], f1[0]), 4.6, Math.min(f0[1], f1[1]), Math.max(f0[0], f1[0]), 5.4, Math.max(f0[1], f1[1]));
      K.chill.push(M(uu, vWall + out * 0.5));
    }
  });
  // the drum's directions painted big: spinward (no carts that way) on the wall it points at; along, over the lift
  {
    const sw = spin[0] > 0 ? [W - 0.19, (QF + D) / 2, [-1, 0]] : spin[0] < 0 ? [0.19, (QF + D) / 2, [1, 0]] : spin[1] > 0 ? [W / 2, D - 0.19, [0, -1]] : [W / 2, QF + 0.11, [0, 1]];
    L.sign({ kind: 'letters', text: 'SPINWARD · NO CARTS THIS WAY', font: 'caps', palette: [rid === 'lines' ? TS.red : TS.carbon] }, sw[0], 5.9, sw[1], sw[2], { w: Math.min(11, (sw[2][0] ? D - QF : W) * 0.5), h: 0.5, glow: 0 });
    const lf = axisQ ? [vL, D - 0.19, [0, -1]] : [W - 0.19, vL, [-1, 0]];
    L.sign({ kind: 'letters', text: 'ALONG THE AXIS · TO THE LIFT', font: 'caps', palette: [rid === 'lines' ? TS.red : TS.red] }, lf[0], 4.1, lf[1], lf[2], { w: 7.5, h: 0.42, glow: 0 });
    const ot = axisQ ? [W / 2, QF + 0.11, [0, 1]] : [0.19, (QF + D) / 2, [1, 0]];
    L.sign({ kind: 'letters', text: rid === 'lines' ? 'NO VAT TALK AFTER THE BELL' : 'KEEP A COPY OF THE TAG', font: 'caps', palette: [rid === 'lines' ? TS.gantry : TS.red] }, ot[0], 4.9, ot[1], ot[2], { w: 9, h: 0.5, glow: 0 });
  }
  await T();
  // the cart rule on a post where the way in meets the lane; the seal card on the cold wall inside the curtain
  {
    const uE = axisQ ? U0 : mid, c = M(uE + 1.9, vL - sideL * 1.75);
    s.furniture(() => { g.mat('cast', '#5b6266'); L.box(c[0] - 0.04, 0, c[1] + 0.02, c[0] + 0.04, 1.95, c[1] + 0.1); g.mat('paint', form.desk); L.box(c[0] - 0.42, 1.0, c[1] - 0.02, c[0] + 0.42, 1.92, c[1] + 0.02); });
    L.solid(c[0] - 0.1, 0, c[1] - 0.05, c[0] + 0.1, 1.9, c[1] + 0.12);
    L.sign({ kind: 'notice', title: 'CARTS', lines: [cartRule(K.F.parts)] }, c[0], 1.46, c[1] - 0.03, [0, -1], { w: 0.72, h: 0.82 });
    K.rule = { p: c[0], q: c[1] - 0.7 };
    const sp = op[0] + op[1] + 0.32;
    L.sign({ kind: 'notice', title: 'SEALS', lines: [SEAL_CARD] }, sp, 1.6, QF + 0.1, [0, 1], { w: 0.4, h: 0.46 });
    K.sealCard = { p: sp, q: QF + 0.8 };
  }
  // the cart: waiting by the last line's crate, or at the lift if a guest has pushed it along
  {
    const sent = K.lift.sent, u = sent ? U1 - 1.9 : Math.min(U1 - 4, uA + LLINE + 1.0), c = M(u, vL);
    L.prop('tansy.pk.cart', c[0], 0, c[1], a, { k: hh.open || sent ? 4 : 2, tag: sent ? '#c3cbe0' : '#e04a4a' });
    K.cart = { p: c[0], q: c[1], u, sent };
  }
  await T();
  // the hall's high light: tubes along the axis under the trusses, cool and bright (dim when shut), and the bounce
  const pw = hh.shut ? 0.25 : hh.part === 'glide' || hh.part === 'setup' ? 1.6 : 3.0;
  const nT = Math.max(3, Math.round((K.V1 - K.V0) / 9)), tv = []; for (let i = 0; i < nT; i++) tv.push(K.V0 + (K.V1 - K.V0) * (i + 0.5) / nT);
  for (const v of tv) {
    const a0 = M(U0 + 0.8, v), a1 = M(U1 - 0.8, v);
    K.light({ at: [a0[0], H - 0.9, a0[1]], to: [a1[0], H - 0.9, a1[1]], type: 'tube', color: col, power: pw, range: 10, lamp: true, radius: 0.35, clip: K.clipAll });
    g.mat('plain', '#f4f8ff', { emissive: hh.shut ? 0.3 : 3 }); { const b0 = M(U0 + 0.8, v - 0.12), b1 = M(U1 - 0.8, v + 0.12); L.box(Math.min(b0[0], b1[0]), H - 0.82, Math.min(b0[1], b1[1]), Math.max(b0[0], b1[0]), H - 0.78, Math.max(b0[1], b1[1])); } s.flush({ tier: 'd' });
  }
  L.glowBox(0, 0, QF, W, H, D, { sky: '#e8eef2', ground: shadeHex(form.floor[1], 0.8), power: hh.shut ? 0.03 : 0.12 });
  L.glowBox(0, 0, 0.3, W, 3.4, QF, { sky: mixHex(form.tint, '#ffffff', 0.4), ground: shadeHex(form.floor[1], 0.8), power: hh.shut ? 0.04 : 0.11 });
  await T();
}

// What the player can do, who is there at this hour, the walkways, the zone and the sound.
function life(K) {
  const { s, L, W, D, info, rid, hh, F, desk, M, ang, U0, U1, vL, sideL, axisQ, mid, op, uA, lineV } = K;
  const turn = (gm, salt, list) => K.pick(salt + Math.floor((gm.time || performance.now() / 1000) / 5), list);
  const dk = K.deck, cert = firstOf(F.certifier) + ', the certifier', hk = rid === 'lines' ? (hh.shift === 'night' ? 'night' : 'day') : (CERT_HOUR[hh.part] ? hh.part : 'day');
  const sum = 'Deck ' + dk.n + ', ' + n0(dk.r) + ' m from the axis. A scale made for the rim reads the mass times r over 3,000: 262 × ' + n0(dk.r) + ' ÷ 3,000 = ' + F.reading + '.';
  // ---- the weigh desk: the scale card, weighing and tagging a punnet, the certifier
  K.act(desk.p - 0.55, 0.7, desk.q - 0.95, 1.2, 'Read the scale card', (gm) => { K.find(gm, 'honest-scale'); return K.say(gm, 'On the weigh desk', [scaleCard(F.reading), sum, K.pick(11, ['Nobody adjusts it. The scale is honest about the deck it stands on.', 'Under the card, in pencil: "Do not argue with the press. Argue with the deck."', 'The certificate has a box for the deck. Every one is filled in.', 'On the rim it would read 262. Up here everything weighs a little less, and the scale says so.'])]); });
  K.act(desk.p - 0.1, 1.05, desk.q - 0.85, 1.1, (gm) => (!hh.open ? 'Look at the weigh desk' : K.wrote(gm, 'tag') ? 'Read the tag book' : 'Weigh a punnet and tag it'), async (gm) => {
    const mine = 'tag ' + n0(F.tag0 + 1) + ' · one punnet · reads ' + F.reading + ' g · certified 262 g · deck ' + dk.n + ' · ' + guestOf(gm);
    if (K.wrote(gm, 'tag')) return K.say(gm, 'The tag book', ['A ruled book with a carbon under every page. Your line is still there, in the certifier\'s hand: ' + mine + '.', 'The white tag is on the spike with the night\'s others. The blue is in your pocket.']);
    if (!hh.open) return K.say(gm, 'The weigh desk', [K.pick(13, SHUT), 'The tag book lies shut on the desk. The scale reads nothing, honestly.']);
    K.sfx(gm, 'clunk', desk.p - 0.55, 1.0, desk.q, { vol: 0.15 });
    await K.say(gm, cert, ['The needle stops at ' + F.reading + '. "' + F.reading + ' on the scale. Certify 262. It\'s the deck, not the punnet."', 'She writes 262 on the tag and the deck on the back, tears it along the carbon, and spikes the white.']);
    K.sfx(gm, 'paper', desk.p + 0.45, 1.0, desk.q, { vol: 0.3 });
    K.bump(gm, 'tagged');
    K.keep(gm, 'tag', mine);
    K.find(gm, 'honest-scale', 'Keep a copy');
  });
  if (hh.cert) K.act(desk.p + 0.4, 1.4, desk.q + 0.15, 1.3, 'Talk to the certifier', (gm) => K.say(gm, cert, [turn(gm, 15, CERT_HOUR[hk]), turn(gm, 17, CERTIFIER), K.pick(19, CERT_REGION[rid] || CERT_REGION.packing)]), { kind: 'talk' });
  // ---- the boards on the lobby walls, the notice, the thermometer, the seconds, the coats
  K.act(0.75, 1.7, 3.0, 1.4, rid === 'lines' ? 'Read the racks board' : 'Read the Gate board', (gm) => K.say(gm, rid === 'lines' ? 'Racks to the Gate' : 'The Gate', [
    rid === 'lines' ? 'Rack bays on this deck ' + (12 + (K.seed % 9)) + ' · punnets this shift ' + Math.round(F.punnets / 3) + ' · light, to seconds ' + F.seconds + ' · first glide 05:12' : 'THE GATE · out today ' + n0(F.out) + ' punnets · back ' + n0(F.back) + ' crates · held ' + F.gheld + ' (seal broken, we are looking) · spot checks 1 in 50 · first glide 05:12',
    'This hall: ' + F.punnets + ' punnets in ' + F.crates + ' crates of sixteen · held ' + F.held + (K.count(gm, 'tagged') ? ' · tagged by a guest ' + K.count(gm, 'tagged') : '') + '.',
    hh.gone ? 'Chalked under it: first glide gone at 05:12, ' + F.crates + ' crates from this hall. Last cart: ' + firstOf(F.lastCart) + '.' : 'Chalked under it: crates to the lift by 04:50. The glide does not wait.']));
  K.act(W - 0.7, 1.7, 2.2, 1.3, 'Read the slate', (gm) => K.say(gm, 'The shift slate', [(rid === 'lines' ? LINE_SLATE : NIGHT_SLATE).join(' · '), K.pick(21, ['Under it, in another hand: "And the lines pay the same."', 'The blue copy is pinned under it, as it should be.', 'A column of names in chalk, and against two of them: "swapped".', 'Somebody has drawn a very small glide in the corner, leaving at 05:12.'])]));
  K.act(W - 0.7, 1.5, 4.35, 1.2, 'Read the notice', (gm) => K.say(gm, 'By the door', [K.notice.join(' · '), 'The blue copy is pinned beside it, a little lower, in another hand.']));
  K.act(op[0] - 0.35, 1.5, QF - 0.75, 1.1, 'Read the thermometer', (gm) => K.say(gm, 'Hall 8 °C', [K.pick(23, THERMO)]));
  K.act(K.seconds.p, 1.0, K.seconds.q - 0.75, 1.2, 'Look at the seconds', (gm) => K.say(gm, 'Seconds · to the halls', ['Punnets too light to certify, ' + F.seconds + ' today. They go to the block halls: twelve berries a table, and the twelfth person complains.', K.pick(25, ['A card on the tray: "Do not eat the stock. These are not the stock. Still do not."', 'They look exactly like the others to you. The certifier says that is why there is a scale.', 'A runner from a hall will collect them at noon, in a lidded tray.', 'Counted twice, by two hands, and the count chalked on the tray.'])]));
  K.act(K.rail.p, 1.3, K.rail.q - 0.6, 1.3, 'Borrow a coat from the rail', (gm) => K.note(gm, K.pick(27, ['You take a coat off the rail. It smells of crate pine and somebody\'s tea. Eight degrees is cold after the street.', 'A coat with a seal stamp\'s cord still in the pocket. It is warm at once.', 'You borrow the smallest coat. Its sleeves are long. The cuffs have been turned up twice.', 'The coats are for anyone. You are anyone.'])));
  // ---- inside the curtain: the seal card, the cart rule, the cart
  K.act(K.sealCard.p, 1.5, K.sealCard.q, 1.2, 'Read the seal card', (gm) => { K.find(gm, null, 'Keep a copy'); return K.say(gm, 'Seals', [SEAL_CARD, K.pick(29, ['Each tag in two copies: the white goes on the crate, the blue on the hall\'s spike.', 'Sorrel\'s one in fifty is written on the card in red, and under it, in pencil, "ha".', 'A stamp number is on every tag. Lose your stamp and every punnet it touched is the hall\'s to explain.', 'Tag, copy, seal. Then the glide.'])]); });
  const V = dk.V.toFixed(1);
  K.act(K.rule.p, 1.4, K.rule.q, 1.3, 'Read the cart rule', (gm) => { K.find(gm, 'carts-along'); return K.say(gm, 'Carts', [cartRule(F.parts), 'Here the floor moves at ' + V + ' m/s round the drum. Pushed spinward at 3, a crate weighs 2 × 3 ÷ ' + V + ' = ' + F.parts + ' parts in a hundred more. Pushed along the axis it weighs what it weighs.']); });
  const cart = K.cart;
  K.act(cart.p, 1.0, cart.q, 1.5, (gm) => (K.wrote(gm, 'cart') ? 'Look at the cart by the lift' : hh.open ? 'Push the cart' : 'Look at the cart'), async (gm) => {
    if (K.wrote(gm, 'cart')) return K.say(gm, 'By the lift', ['The cart you pushed waits by the lift doors, tagged twice: the white tag chalked on the lift door, the blue in your pocket.', 'The lamp over the doors is green: loaded.']);
    if (!hh.open) return K.note(gm, 'The cart is chained to the lane rail for the night. A tag on the chain: "Along. In the morning."');
    const way = await choose(gm, firstOf(F.carthand) + ', the cart hand', 'Four crates for the lift. Which way?', [{ label: 'Along the lane, the axis', value: 'along' }, { label: 'Spinward, straight across', value: 'spin' }]);
    if (way === 'spin') { K.find(gm, 'carts-along'); return K.say(gm, firstOf(F.carthand), [K.pick(31, PUSH_SPIN)]); }
    if (way !== 'along') return;
    K.sfx(gm, 'clunk', cart.p, 0.6, cart.q, { vol: 0.25 });
    if (K.liftLamp && K.liftLamp.color) { const p0 = Math.max(0.01, K.liftLamp.color[0] + K.liftLamp.color[1] + K.liftLamp.color[2]); K.liftLamp.color = [0.25 * p0, 0.62 * p0, 0.3 * p0]; }
    await K.say(gm, firstOf(F.carthand), [K.pick(33, PUSH_ALONG), 'The lamp over the lift doors turns from red to green.']);
    K.keep(gm, 'cart', 'a cart tag: four crates along the lane to the lift at ' + info.name);
    K.find(gm, 'carts-along', null);
  });
  // ---- the lines: the presser, the seal stamp; the loom; the mender and the crates back
  const ln = K.lines.find((x) => x.on) || K.lines[0];
  K.act(ln.seal[0], 1.2, ln.seal[2], 1.3, ln.on ? 'Watch the seal stamp' : 'Look at the seal stamp', (gm) => K.note(gm, ln.on && hh.berries ? K.pick(35, ['Thump. The stamp comes down under the red lamp, the punnet slides on, its tag comes off the roll in two copies.', 'The sealer stamps, tears, spikes, stamps. The red lamp makes her hands look sunburnt.', 'Every punnet past the lamp gets a seal, a tag and a line in the book. Nothing goes past unwritten.', 'Seal number ' + (10000 + (K.seed % 9000)) + ' on its cord round the sealer\'s neck. It does not come off.']) : 'The seal stamp is cold, its red lamp dark, the tag roll threaded and waiting. ' + ln.num + '.'));
  if (ln.on) K.act(ln.press[0], 1.2, ln.press[2], 1.4, 'Talk to the presser', (gm) => K.say(gm, someone(K.seed, 41) + ', on ' + ln.num.toLowerCase(), [turn(gm, 43, PRESSER)]), { kind: 'talk' });
  K.act(K.loom.w[0], 1.3, K.loom.w[1], 1.5, hh.loom ? 'Ask the weaver about the nets' : 'Look at the net loom', (gm) => (hh.loom ? K.say(gm, firstOf(F.weaver) + ', who weaves the nets', [turn(gm, 45, WEAVER)]) : K.note(gm, 'A net half woven on the loom, ' + (rid === 'lines' ? 'white' : 'red') + ' twine, the shuttles laid along the beam. Two hundred knots a net, the card says.')));
  K.act(K.mend.w[0], 1.2, K.mend.w[1], 1.4, hh.mender ? 'Talk to the crate mender' : 'Look at the mending bench', (gm) => (hh.mender ? K.say(gm, firstOf(F.mender) + ', who mends the crates', [turn(gm, 47, MENDER)]) : K.note(gm, 'A crate on the bench with two new slats, pale against the old pine. The mallet is hung up. The nails are counted.')));
  K.act(K.mend.back[0], 1.0, K.mend.back[1], 1.3, 'Read the note in a returned crate', (gm) => K.say(gm, rid === 'lines' ? 'Back from the Gate' : 'Back from Sorrel', ['A slip tucked between the slats: "' + K.pick(49, SORREL_NOTES) + '".', 'The crate will be mended, netted and sent again. The note goes on the hall\'s board with the others.']));
  if (rid === 'lines') K.act(1.4, 0.8, QF - 1.1, 1.2, 'Look at the boots and masks', (gm) => K.note(gm, K.pick(51, ['Work boots in pairs, the rack bay chalked on each heel. Masks in net bags on the hooks: never worn in the street.', 'A pair of boots with LINE SIX on the heel. Nobody here is on line six.', 'Masks on hooks, boots on the rack, whites on the rail. The racks\' crews come up the stair and into the cold.', 'One boot has a name on it, and under the name, "not yours".'])));

  // ---- people at this hour
  const tg = (t) => ['packhall', t];
  if (hh.cert) L.spot('counter', desk.p - 0.2, 0, desk.q + 0.62, Math.PI, { tags: tg('certifier') });
  const face = ang(0, sideL);
  for (const x of K.lines) {
    if (!x.on) continue;
    for (const st of [x.press, x.scale, x.lidder, x.seal]) L.spot('work', st[0], 0, st[2], face, { tags: tg('press') });
  }
  if (hh.carts) { const c = M(cart.u - 1.0, vL + 0.4); L.spot('work', c[0], 0, c[1], ang(1, 0), { tags: tg('cart') }); }
  if (hh.loom) L.spot('work', K.loom.w[0], 0, K.loom.w[1], ang(0, -sideL), { tags: tg('weave') });
  if (hh.mender) L.spot('work', K.mend.w[0], 0, K.mend.w[1], ang(0, -sideL), { tags: tg('mend') });
  for (const w of K.work) if (hh.mender || (rid === 'lines' && hh.open)) L.spot('work', w.w[0], 0, w.w[1], ang(0, sideL), { tags: tg(w.kind === 'make' ? 'make' : 'nets') });
  const mk = K.work.find((w) => w.kind === 'make');
  if (mk) K.act(mk.w[0], 1.1, mk.w[1], 1.4, 'Look at the crate bench', (gm) => K.note(gm, K.pick(53, ['Slats of crate pine cut to one length, a half-built crate, a mallet, a jar of pegs. No nails: pegs come out and go back.', 'A new crate takes twelve slats and four corner posts. The old ones on the floor are waiting to give theirs.', 'Pine from old benches and bedsteads, planed clean. You can see a bedstead\'s carving on one slat.', 'A chalk tally on the bench end: crates made this week, and under it, crates mended, which is longer.'])));
  if (hh.open) { L.spot('browse', W - 0.8, 0, 4.3, Math.PI / 2, { tags: tg('read') }); L.spot('stand', 0.85, 0, 3.0, -Math.PI / 2, { tags: tg('board') }); L.spot('stand', K.seconds.p + 0.6, 0, K.seconds.q - 0.8, 0, { tags: tg('seconds') }); }
  if (rid === 'lines' && hh.change) for (let i = 0; i < 6; i++) L.spot('stand', K.mid - 2.5 + i, 0, 1.4 + (i % 2) * 0.6, i % 2 ? 0 : Math.PI, { tags: tg('shift') });
  if (hh.part === 'glide' && !hh.carts) L.spot('work', M(U0 + 3, vL)[0], 0, M(U0 + 3, vL)[1], ang(1, 0), { tags: ['packhall', 'sweep'] });

  // ---- walkways: the door to the lobby, through the curtain, the lane, the aisles between the lines, the corners
  const opc = op[0] + op[1] / 2, P = (u, v) => M(u, v), lanes = [[[mid, -0.7], [mid, 1.5]], [[0.9, 1.5], [W - 0.9, 1.5]], [[opc, 1.5], [opc, QF + 1.0]]];
  if (axisQ) lanes.push([[opc, QF + 1.0], P(U1 - 0.7, vL)]);
  else { lanes.push([[opc, QF + 1.0], [opc, vL]]); lanes.push([P(U0 + 0.6, vL), P(U1 - 0.7, vL)]); }
  const ws = -sideL, aisles = lineV.map((v) => v + ws * 0.9), far = sideL > 0 ? Math.max(...aisles) : Math.min(...aisles);
  for (const v of aisles) lanes.push([P(uA - 0.9, v), P(uA + LLINE + 0.6, v)]);
  lanes.push([P(uA - 0.9, vL), P(uA - 0.9, far)]); lanes.push([P(uA + LLINE + 0.6, vL), P(uA + LLINE + 0.6, far)]);
  lanes.push([P(U0 + 1.9, vL), K.loom.w]); lanes.push([P(U1 - 2.4, vL), K.mend.w]);
  lanes.push([[desk.p - 0.2, 1.5], [desk.p - 0.2, desk.q - 0.6]]);
  walkways(L, lanes, 1.1);

  // ---- the zone, its hours, its sound
  const zone = K.zone(0, 0, W, D, { place: 'tansy-packhall', name: rid === 'lines' ? 'The packhall, off the racks' : 'The packhall', sub: info.name + ' · ' + (SUBS[hh.part] || SUBS.late) + ' · 8 °C', ambience: hh.open ? 'arcade' : 'quiet', reverb: 'ring', top: H,
    sound: { babble: hh.open ? 0.45 : 0, layers: [{ kind: 'machine', machine: 'fan', count: 1 }].concat(K.run && !hh.shut ? [{ kind: 'machine', machine: 'press', rate: 0.4 + 0.15 * K.run }] : []) },
    env: { exposure: 1.0, autoKey: 0.14, warmth: 0.05, bloom: 0.05 } });
  if (s.event && rid !== 'lines') { s.event({ zone, hours: [5.5, 8], empty: true }); s.event({ zone, hours: [16, 20.5], empty: true }); }
  for (const c of K.chill) L.loop('air', c[0], 5.0, c[1], { vol: 0.22, radius: 9 });
  if (hh.loom) L.loop('shuttle', K.loom.p, 1.2, K.loom.q, { vol: 0.5, radius: 6 });
  if (hh.mender) L.loop('last-taps', K.mend.p, 1.0, K.mend.q, { vol: 0.6, radius: 6, param: 0.4 });
  if (ln.on && hh.berries) L.loop('stamping', ln.seal[0], 1.0, ln.seal[2], { vol: 0.7, radius: 7, param: 0.7 });
  if (hh.open) L.loop('stamping', desk.p + 0.1, 1.0, desk.q, { vol: 0.35, radius: 4, param: 0.3 });
  const running = K.lines.filter((x) => x.on);
  let wait = 1.5, last = null;
  const times = rid === 'lines' ? [5.83, 13.83, 21.83] : [21.0, 5.0], glide = 5.2;
  s.every((dt, gm) => {
    if (!gm) return;
    const h = gm.clock ? gm.clock.hours : K.h, w = K.where(gm), near = w && w[1] > -6 && w[1] < D + 2 && w[0] > -6 && w[0] < W + 6;
    // the shift bell: three strokes at ten to (Line Quarters); one at nine and five (Packing Rows); the glide at 05:12
    if (last !== null && near && gm.audio) {
      for (const t of times) if (last < t && h >= t && h - last < 0.5) { const n = rid === 'lines' ? 3 : 1; for (let i = 0; i < n; i++) K.bell(gm, rid === 'lines' ? 74 : 79, desk.p, 3.0, desk.q, { size: rid === 'lines' ? 'tower' : 'hand', vol: 0.7, radius: 14, delay: i * 1.1 }); }
      if (last < glide && h >= glide && h - last < 0.5) K.sfx(gm, 'glide-release', K.lift.p, 1.5, K.lift.q, { vol: 0.35 });
    }
    last = h;
    wait -= dt; if (wait > 0 || !near || !gm.audio) return;
    wait = 1.6 + Math.random() * 2.2;
    if (running.length) { const x = running[Math.floor(Math.random() * running.length)]; K.sfx(gm, Math.random() < 0.7 ? 'shutter' : 'clunk', x.press[0], 1.1, x.press[2], { vol: 0.28 }); }
    else if (hh.open && Math.random() < 0.4) K.sfx(gm, 'paper', desk.p, 1.0, desk.q, { vol: 0.2 });
  });
}

export const place = { id: 'tansy-lots-special-packhall', name: 'Tansy: the packhall', order: 3, always: true, build() {} };
