// Rue's centre.millhall: the block's free Mill table (content/drums/rue.md, section 5). Bays of about twelve metres, each
// with two short tables of sixteen set across the room (Rue sits with its own, at short tables, never with strangers at
// one long one); the hatch in the back wall where the kitchen is, lid racks either side of it, the trolley of trays; the
// block board on the end wall nearest the court with the urn and cup shelf beside it, and the par slate by the door.
// Four forms: the Fallows half-empty (far bays with their benches up, the cots stored in the last bay, the draw on the
// board), the Middlings plain and full (the choir corner and the Middle League), Stillwater hushed (felt, reading tables
// at the far end, tea at 0.02), the Handsels' tea hall (settles, armchairs by the urn, a cake under a cover).
import { registerLot, say, note } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { shadeHex, Rng } from '../../core/util.js';
import { WORDS } from '../../core/content.js';
import { RUE, T, centre, shell, hallKitchen, zone, tubeLights, walkways, mover, blockBoard, boardOf, parGuesses, scatter, timer, within, custom, bump, tally, cap } from './lots_centre_kit.js';
import { MILL_KEEPER, MILL_FIRST, MILL_AGAIN, MILL_LID, MILL_URN, MILL_PAR, MILL_DRAW, MILL_SHUT, FALLOWS_COTS, MIDDLE_LEAGUE, MIDDLINGS_CHOIR, STILL_READING, HANDSEL_CAKE, MILL_TABLE } from './lots_centre_words.js';

// what differs by form: materials (tints come from the region's look), how much of the hall is in use, how full it is
const FORMS = {
  fallows: { floor: 'planks', surf: 'wood', ceil: ['paint', '#f1ede2'], wallMat: 'plaster', dadoMat: 'wood', beams: '#8c6b4c', seat: 'bench', used: 0.5, full: [0.85, 0.3], K: 3500, lamp: 'pendant', sub: 'the Mill table · free to all · the block board inside', table: '#9c7c58', bench: '#8c6b4c' },
  middlings: { floor: 'terrazzo', surf: 'tile', ceil: ['paint', '#efece4'], wallMat: 'paint', dadoMat: 'paint', beams: '#bdb6a6', seat: 'chair', used: 1, full: [0.95, 0.4], K: 3900, lamp: 'pendant', sub: 'the Mill table · three meals · free', table: '#a08868', bench: '#6f6658' },
  stillwater: { floor: 'slate', surf: 'stone', ceil: ['felt', '#d2ccd8'], wallMat: 'plaster', dadoMat: 'felt', beams: null, seat: 'bench', used: 0.67, full: [0.5, 0.14], K: 4300, lamp: 'lantern', sub: 'the quiet hall · reading tables at the far end', table: '#857f8e', bench: '#6f6878' },
  handsels: { floor: 'carpet', surf: 'carpet', ceil: ['paint', '#f4ece4'], wallMat: 'plaster', dadoMat: 'wood', beams: '#d8ccc0', seat: 'settle', used: 0.85, full: [0.75, 0.45], K: 3200, lamp: 'globe', sub: 'the tea hall · the urn is on', table: '#8a6a50', bench: '#6b4e3c' },
};
const LIDS = [RUE.cream, RUE.leaf, RUE.white, RUE.flower, RUE.deep, '#c9c2b0'];
const GLAZE = ['#e9e2d0', '#cfc8b6', '#a9b8a8', '#dcd5c4', '#b8b0a0'];

registerLot('centre.millhall', async (s, lot, plan, game, tick0) => {
  const TM = timer(tick0, s), tick = TM.tick;
  const C = centre(s, lot, plan, game), { g, W, D, info } = C;
  const rid = FORMS[C.rid] ? C.rid : 'middlings', F = FORMS[rid], h = C.hr;
  const drawNight = C.dayName === 'Wednesday' && h >= 17.5;
  const open = drawNight || within(h, 6.5, 23);
  const meal = !open ? null : within(h, 7, 9) ? 'breakfast' : within(h, 12, 14) ? 'noon' : within(h, 18, 20.5) ? 'supper' : (rid === 'handsels' && within(h, 15, 17.5)) ? 'tea' : null;
  const busy = !open ? 0 : drawNight ? Math.max(F.full[0] * 0.8, 0.5) : meal ? F.full[0] : F.full[1];
  const fig = boardOf(info, game), H = 3.3;

  // ---- where things go along the room
  const kc = C.kU ? (C.kU[0] + C.kU[1]) / 2 - 0.8 : Math.min(W - 9, Math.max(22, W * 0.45)), PW = 4.4, pass = [kc - PW / 2, kc + PW / 2];
  const doorU = C.kU ? C.kU[1] - 1.5 : null;
  const bays = []; for (let u = 4; u + 12 <= W - 0.6; u += 12) bays.push(u);
  const nb = bays.length, usedN = Math.max(1, Math.min(nb, Math.round(nb * F.used)));
  const lastSpecial = nb >= 3 ? bays[nb - 1] : null;   // the far bay: cots, choir, reading tables or armchairs
  const qT = 6.7, half = 2.5;                                             // a table of sixteen runs across the room, q 4.2 to 9.2
  const floorTint = C.shop.floor && C.shop.floor[1] ? C.shop.floor[1] : '#b8b0a0';
  await shell(C, {
    floor: [F.floor, rid === 'handsels' ? shadeHex(RUE.rose, 0.9) : rid === 'stillwater' ? '#7d7f8c' : floorTint, F.surf], ceil: F.ceil, H,
    wall: { mat: F.wallMat, tint: C.shop.wall || RUE.cream }, dado: { h: 1.05, mat: F.dadoMat, tint: C.shop.dado || RUE.grey }, outer: C.fin.tint || C.shop.wall,
    bay: { w: 3.4, gap: 0.9, h: 2.6 }, post: C.fin.door || C.shop.frame, lintel: C.shop.frame || RUE.deep,
    back: [{ at: pass[0], w: PW, h: 2.3 }].concat(doorU ? [{ at: doorU - 0.6, w: 1.2, h: 2.15 }] : []),
    beams: F.beams, tray: '#9a958c', baffles: rid === 'stillwater' ? C.felt : null,
    fascia: { text: info.hall.toUpperCase(), sub: F.sub, palette: C.shop.sign || [RUE.deep, RUE.white, RUE.flower] },
  }, tick);

  // ---- the tables, two to a bay; the far bays of a half-empty hall keep their benches up
  const tables = [], seats = [];
  for (let bi = 0; bi < nb; bi++) {
    const b0 = bays[bi];
    if (b0 === lastSpecial) continue;
    const inUse = open && bi < usedN, up = !inUse;
    for (const du of [3, 9]) {
      const uT = b0 + du;
      tables.push(await table(C, F, uT, qT, half, { up, busy: inUse ? busy : 0, seats, rid, bi }, tick));
    }
  }
  await tick();

  // ---- the hatch: a counter across the opening, a heated shelf, lidded bowls; lid racks either side; the trolley
  const frame = C.shop.frame || RUE.deep;
  g.mat('paint', frame); C.box(pass[0], 0, D - 0.62, pass[1], 0.92, D - T + 0.02, { aoBottom: 0.6 });
  g.mat('paint', shadeHex(frame, 1.25)); for (let u = pass[0] + 0.15; u < pass[1] - 0.6; u += 0.86) C.box(u, 0.14, D - 0.635, u + 0.72, 0.8, D - 0.62);
  g.mat('brushed', RUE.steel, { rough: 0.25 }); C.box(pass[0] - 0.06, 0.92, D - 0.72, pass[1] + 0.06, 0.96, D + 0.4, { bevel: 0.008 });
  g.mat('brushed', '#a9a39a'); C.box(pass[0] + 0.2, 1.55, D - 0.5, pass[1] - 0.2, 1.59, D + 0.2); for (const u of [pass[0] + 0.25, pass[1] - 0.25]) C.box(u - 0.02, 0.96, D - 0.1, u + 0.02, 1.55, D - 0.06);
  g.mat('diffuser', '#ffd7a0', { emissive: open ? 3.5 : 0.4, lamp: true }); C.box(pass[0] + 0.3, 1.545, D - 0.45, pass[1] - 0.3, 1.55, D + 0.15, { faces: 'y' });
  s.flush({ tier: 's', cast: true });
  C.solid(pass[0], 0, D - 0.62, pass[1], 0.96, D + 0.4);
  if (open) {
    for (let k = 0; k < 7; k++) C.prop('lots-halls.bowl', pass[0] + 0.45 + k * (PW - 0.9) / 6, 0.96, D - 0.42 + (k % 2) * 0.2, k, { glaze: GLAZE[k % 5], lid: LIDS[(k + C.salt) % 6] }, { noCollide: true });
    for (let k = 0; k < 3; k++) C.prop('lots-halls.tureen', pass[0] + 0.9 + k * 1.3, 1.59, D - 0.2, k, { glaze: [RUE.deep, '#c9c2b0', RUE.leaf][k], lid: RUE.cream }, { noCollide: true });
  } else {
    // the shutter is down over the hatch
    g.mat('panel', shadeHex(frame, 0.9)); C.box(pass[0], 0.96, D - T - 0.02, pass[1], 2.3, D - T + 0.02); g.mat('paint', shadeHex(frame, 0.7)); for (let y = 1.1; y < 2.3; y += 0.12) C.box(pass[0], y, D - T - 0.03, pass[1], y + 0.012, D - T - 0.02);
    s.flush({ tier: 's' });
  }
  for (const sd of [-1, 1]) {
    const ua = sd < 0 ? pass[0] - 1.75 : pass[1] + 0.3, ub = ua + 1.45;
    g.mat('wood', C.shop.dado || RUE.fallow); for (const u of [ua, ub - 0.05]) C.box(u, 0, D - T - 0.32, u + 0.05, 2.2, D - T);
    for (let r = 0; r < 4; r++) C.box(ua, 0.45 + r * 0.45, D - T - 0.32, ub, 0.47 + r * 0.45, D - T);
    s.flush({ tier: 's', cast: true });
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) if ((r * 5 + k + C.salt + (sd > 0 ? 3 : 0)) % 6 !== 0) C.prop('lots-halls.stack', ua + 0.22 + k * 0.33, 0.47 + r * 0.45, D - T - 0.16, 0, { n: 3 + ((r + k) % 4) * 2, glaze: LIDS[(r + k * 2 + (sd > 0 ? 1 : 0)) % 6], r: 0.12 }, { noCollide: true });
  }
  const tu = pass[1] + 2.4, tq = D - 1.45;
  C.prop('hall.trolley', tu, 0, tq, Math.PI, { wood: RUE.fallow });
  g.mat('plain', '#cfc6b2'); for (let k = 0; k < 8; k++) C.box(tu - 0.28, 0.86 + k * 0.022, tq - 0.2, tu + 0.28, 0.875 + k * 0.022, tq + 0.2); s.flush({ tier: 'd' });
  if (C.kp) await hallKitchen(C, { pass, door: doorU, K: { enamel: C.shop.frame || RUE.deep, ktile: RUE.ktile, kdado: C.shop.dado || RUE.deep, kfloor: '#9a958a' } }, tick);
  await tick();
  return millRest(C, F, rid, { tables, seats, fig, open, meal, busy, drawNight, pass, PW, qT, half, bays, lastSpecial, H, TM, tick });
});

// One table of sixteen across the room at u = uT: the table, its benches (or chairs, or settles), what is on it, its seats.
async function table(C, F, uT, qT, half, o, tick) {
  const { g, s } = C, q0 = qT - half, q1 = qT + half, wood = F.table, bw = F.bench;
  // the top and two trestles
  g.mat('wood', wood, { rough: -0.08 }); C.box(uT - 0.45, 0.71, q0, uT + 0.45, 0.76, q1, { bevel: 0.012 });
  g.mat('wood', shadeHex(wood, 0.72));
  for (const q of [q0 + 0.5, q1 - 0.5]) { C.box(uT - 0.38, 0, q - 0.04, uT + 0.38, 0.06, q + 0.04); C.box(uT - 0.04, 0.06, q - 0.04, uT + 0.04, 0.71, q + 0.04); }
  C.box(uT - 0.03, 0.3, q0 + 0.5, uT + 0.03, 0.36, q1 - 0.5);
  s.flush({ tier: 's', cast: true }); C.solid(uT - 0.45, 0, q0, uT + 0.45, 0.76, q1);
  const st = [];
  if (o.up) {
    // benches turned up on the table, legs in the air
    if (F.seat === 'chair') {
      // chairs upside down on the table, seat on the top, legs and back in the air
      for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) {
        const cu = uT + sd * 0.2, cq = q0 + 0.6 + i * 1.25;
        g.mat('wood', bw); C.box(cu - 0.2, 0.76, cq - 0.2, cu + 0.2, 0.79, cq + 0.2);
        g.mat('wood', shadeHex(bw, 0.75));
        for (const a of [-0.17, 0.17]) for (const b of [-0.17, 0.17]) C.box(cu + a - 0.018, 0.79, cq + b - 0.018, cu + a + 0.018, 1.22, cq + b + 0.018);
        C.box(cu + sd * 0.19 - 0.015, 0.79, cq - 0.19, cu + sd * 0.19 + 0.015, 1.25, cq + 0.19);
      }
    } else {
      // benches turned up on the table, legs in the air
      for (const sd of [-1, 1]) {
        const bu = uT + sd * 0.22;
        g.mat('wood', bw); C.box(bu - 0.16, 0.76, q0 + 0.1, bu + 0.16, 0.8, q1 - 0.1);
        g.mat('wood', shadeHex(bw, 0.75));
        for (const q of [q0 + 0.25, q1 - 0.25, qT]) { for (const a of [-0.11, 0.11]) C.box(bu + a - 0.022, 0.8, q - 0.022, bu + a + 0.022, 1.2, q + 0.022); C.box(bu - 0.13, 1.14, q - 0.02, bu + 0.13, 1.18, q + 0.02); }
      }
    }
    s.flush({ tier: 's', cast: true });
    return { uT, qT, up: true, seats: st };
  }
  for (const sd of [-1, 1]) {
    const bu = uT + sd * 0.78, a = sd < 0 ? Math.PI / 2 : -Math.PI / 2;
    if (F.seat === 'chair') { for (let i = 0; i < 8; i++) C.prop('lots-halls.chair', bu - sd * 0.05, 0, q0 + 0.32 + i * 0.62, a, { wood: i % 3 ? bw : shadeHex(bw, 1.2) }, { noSpots: true }); }
    else if (F.seat === 'settle') C.prop('lots-halls.settle', bu - sd * 0.06, 0, qT, a, { len: half * 2 - 0.1, wood: bw, cushion: RUE.rose }, { noSpots: true });
    else C.prop('lots-halls.bench', bu, 0, qT, a, { len: half * 2 - 0.1, wood: bw }, { noSpots: true });
    for (let i = 0; i < 8; i++) st.push({ u: bu, q: q0 + 0.32 + i * 0.62, a });
  }
  // what is on it: a jug, a pot of herbs, a stack of trays at the hatch end; bowls and cups where people are eating
  C.prop('lots-halls.jug', uT + 0.1, 0.76, qT - 0.3, 0, { glaze: GLAZE[(o.bi + 1) % 5] }, { noCollide: true });
  C.prop('lots-halls.herbs', uT - 0.08, 0.76, qT + 0.35, o.bi, { pot: RUE.leaf, leaf: '#b8d0a8', seed: o.bi % 3 }, { noCollide: true });
  g.mat('plain', '#cfc6b2'); for (let k = 0; k < 4; k++) C.box(uT - 0.2, 0.76 + k * 0.022, q1 - 0.55, uT + 0.2, 0.775 + k * 0.022, q1 - 0.2); s.flush({ tier: 'd' });
  let k = 0;
  for (const x of st) {
    if (C.r.next() < o.busy * 0.8) { const du = x.a > 0 ? 0.38 : -0.38; C.prop(k % 3 === 2 ? 'cup' : 'lots-halls.bowl', x.u + du, 0.76, x.q, k, k % 3 === 2 ? { glaze: GLAZE[k % 5], lid: LIDS[k % 6] } : { glaze: GLAZE[k % 5], lid: LIDS[(k + 2) % 6] }, { noCollide: true }); }
    k++;
  }
  if (tick) await tick();
  for (const x of st) o.seats.push(x);
  return { uT, qT, up: false, seats: st };
}

// The end wall, the far bay, the light, the people, and everything to use.
async function millRest(C, F, rid, R) {
  const { g, s, W, D, info, game } = C, { fig, open, meal, busy, drawNight, pass, qT, tables, seats, lastSpecial, H, TM, tick } = R;
  const frame = C.shop.frame || RUE.deep, kc = (pass[0] + pass[1]) / 2, keeper = MILL_KEEPER[rid].concat(MILL_KEEPER.any);
  const rot = () => Math.floor(performance.now() / 4000);
  // ---- the block board on the end wall, its tile for this week's licence, the hood lamp
  const qB = 6.4, board = blockBoard(C, { u: T + 0.005, q: qB, face: [1, 0], fig, lines: boardLines(fig, rid) }), seenKey = 'rue-board:' + info.key + ':' + C.day;
  if (board.pending && tally(game, seenKey)) board.pending.hide(false); else if (board.pending) board.pending.hide(true);
  // ---- the par slate by the door, with the guest slate under it
  g.mat('slate', RUE.board); C.box(T, 1.15, 1.35, T + 0.04, 2.15, 3.15, { bevel: 0.006 }); C.box(T, 0.7, 1.55, T + 0.04, 1.05, 2.95, { bevel: 0.006 });
  g.mat('wood', RUE.fallow); C.box(T, 1.1, 1.3, T + 0.07, 1.14, 3.2); C.box(T, 0.66, 1.5, T + 0.07, 0.7, 3.0);
  s.flush({ tier: 's' });
  const PG = parGuesses(info), pg0 = PG[0];
  C.sign({ kind: 'chalk', title: 'PAR BOOK', lines: ['THE BLOCK: YEAR ' + pg0.year + ', DAY ' + pg0.day].concat(PG.slice(1).map((x) => x.who + ' Y' + x.year + ' D' + x.day + ' · ' + x.stake)), ink: RUE.chalk }, T + 0.045, 1.65, 2.25, [1, 0], { w: 1.6, h: 0.9 });
  const parKey = 'rue-par:' + info.key, myGuess = game.flags ? game.flags[parKey] : null;
  const mark = mover(C, T + 0.05, 0.85, 2.25, (Hh) => { Hh.G.mat('paint', RUE.chalk, { emissive: 0.15 }); for (let k = 0; k < 5; k++) Hh.box(T + 0.042, 0.8 + (k % 2) * 0.06, 1.75 + k * 0.17, T + 0.047, 0.83 + (k % 2) * 0.06, 1.86 + k * 0.17); Hh.box(T + 0.042, 0.76, 1.7, T + 0.047, 0.775, 2.6); }, { hidden: !myGuess, radius: 1 });
  // ---- the urn and the cup shelf beside the board
  C.prop('counter', T + 0.3, 0, 10.6, Math.PI / 2, { w: 2.0, d: 0.5, h: 0.9, body: frame, top: '#b98a5a' }, { noSpots: true });
  C.prop('hollow.urn', T + 0.3, 0.9, 10.1, 0, { col: rid === 'handsels' ? '#c8a888' : '#b8b0a0' }, { noCollide: true });
  if (rid === 'handsels') C.prop('hollow.urn', T + 0.3, 0.9, 11.1, 0, { col: '#b99a92' }, { noCollide: true });
  g.mat('wood', C.shop.dado || RUE.fallow); C.box(T, 1.55, 9.6, T + 0.26, 1.59, 11.6); C.box(T, 1.95, 9.6, T + 0.26, 1.99, 11.6); s.flush({ tier: 's' });
  for (let k = 0; k < 10; k++) C.prop('cup', T + 0.13, k < 5 ? 1.59 : 1.99, 9.8 + (k % 5) * 0.42, k, { glaze: GLAZE[(k + C.salt) % 5], lid: LIDS[k % 6] }, { noCollide: true });
  if (rid === 'handsels') {
    // a cake on a stand under a mesh cover, armchairs by the urn
    const cu = T + 0.3, cq = 11.15; C.prop('counter', cu, 0, 12.6, Math.PI / 2, { w: 1.1, d: 0.5, h: 0.9, body: frame, top: '#b98a5a' }, { noSpots: true });
    g.mat('glaze', '#efe6d6'); C.lathe(cu, 12.6, [[0.05, 0.9], [0.04, 1.0], [0.2, 1.02], [0.2, 1.03]], { segs: 14 });
    g.mat('paint', '#c9a070'); C.lathe(cu, 12.6, [[0.15, 1.03], [0.15, 1.12], [0, 1.12]], { segs: 14 });
    g.mat('grille', '#d8d0c4'); C.lathe(cu, 12.6, [[0.19, 1.03], [0.18, 1.15], [0.11, 1.24], [0, 1.27]], { segs: 14 });
    s.flush({ tier: 'd' }); void cq;
    for (const q of [9.4, 12.0]) C.prop('books.armchair', 2.25, 0, q, -Math.PI / 2, { fabric: RUE.rose, wood: '#5a3a26', mend: RUE.flower, mendAt: 'arm' });
    for (const q of [9.4, 12.0]) C.spot('sit', 2.15, 0.45, q, -Math.PI / 2, { tags: ['hall', 'elders', 'tea'] });
  }
  // ---- chairs facing the board: the elders' chairs by day, the draw-night row on Wednesday evening
  for (let i = 0; i < 6; i++) {
    const q = 4.6 + i * 0.62; C.prop('lots-halls.chair', 2.5, 0, q, -Math.PI / 2, { wood: i % 2 ? '#6b4a2f' : RUE.fallow, seat: i % 3 === 0 ? RUE.leaf : null }, { noSpots: true });
    if (open && (drawNight || i % 2 === 0)) C.spot('sit', 2.45, 0.45, q, -Math.PI / 2, { tags: drawNight ? ['hall', 'draw'] : ['hall', 'elders'] });
  }
  if (drawNight) { g.mat('paper', RUE.flower, { emissive: 0.15 }); for (let i = 0; i < 3; i++) C.box(2.05 + (i % 2) * 0.1, 0.46, 4.9 + i * 1.2, 2.17 + (i % 2) * 0.1, 0.465, 4.98 + i * 1.2); s.flush({ tier: 'd' }); }
  await tick();

  // ---- the far bay
  const fb = lastSpecial, far = [];
  if (fb !== null && rid === 'fallows') await cotBay(C, fb, far, tick);
  else if (fb !== null && rid === 'middlings') choirBay(C, fb, far, open);
  else if (fb !== null && rid === 'stillwater') readingBay(C, fb, far, open);
  else if (fb !== null && rid === 'handsels') parlourBay(C, fb, far, open);
  // the far end wall: coat pegs with the coats of whoever is in, a shelf of crates, a mop and bucket by the back door
  {
    const ue = W - T, nC = open ? Math.round(2 + busy * 8) : 0;
    g.mat('wood', C.shop.dado || RUE.fallow); C.box(ue - 0.06, 1.62, 1.6, ue, 1.72, 6.2);
    g.mat('cast', RUE.grey); for (let q = 1.85; q < 6.1; q += 0.42) C.box(ue - 0.16, 1.62, q - 0.015, ue - 0.06, 1.65, q + 0.015);
    for (let i = 0; i < nC; i++) { const q = 1.85 + i * 0.42; if (q > 6.0) break; g.mat('weave', C.cloth[(i + C.salt) % C.cloth.length]); C.box(ue - 0.2, 0.75 + (i % 3) * 0.06, q - 0.2, ue - 0.07, 1.64, q + 0.2, { bevel: 0.03 }); }
    s.flush({ tier: 'd', cast: true });
    C.prop('shelving', ue - 0.25, 0, 8.6, -Math.PI / 2, { w: 1.8, d: 0.4, h: 1.9, wood: C.shop.dado || RUE.fallow });
    for (let k = 0; k < 4; k++) C.prop('crate', ue - 0.28, 0.05 + (k % 2) * 0.62, 8.15 + Math.floor(k / 2) * 0.9, -Math.PI / 2, { w: 0.6, d: 0.35, h: 0.3 }, { noCollide: true });
    C.prop('kitchen.sack', ue - 0.4, 0, 10.4, 0.3, {});
  }
  await tick();

  // ---- the light: pendants over every table, long tubes over the tables and the hatch aisle, the room's glow
  for (const t of tables) for (const dq of [-1.3, 1.3]) {
    if (F.lamp === 'lantern') C.prop('lots-halls.lantern', t.uT, H, t.qT + dq, 0, { drop: 0.95, col: C.felt[0] === RUE.lilac ? '#e4def0' : '#ece6f2', r: 0.18 });
    else if (F.lamp === 'globe') C.prop('lots-halls.globe', t.uT, H, t.qT + dq, 0, { drop: 0.95, glow: '#fff0dc' });
    else C.prop('lots-halls.pendant', t.uT, H, t.qT + dq, 0, { drop: 0.85, shade: C.felt[(Math.round(t.uT) + (dq > 0 ? 1 : 0)) % Math.min(2, C.felt.length)] });
  }
  const lit = !open ? 0.9 : rid === 'stillwater' ? (meal ? 2.0 : 1.4) : meal || drawNight ? 3.0 : 2.2;
  tubeLights(C, [[3.5, (fb !== null ? fb : W) - 0.5, qT]], { color: warm(F.K), power: lit, range: 6, seg: 26, y: 2.5 });
  tubeLights(C, [[1, W - 1, 11.3]], { color: warm(F.K + 300), power: lit * 0.55, range: 4.5, seg: 34, y: 2.8, fixture: 4 });
  C.glowBox(0, 0, 0, W, H, D, { sky: rid === 'stillwater' ? '#e6e2ee' : '#f2ead8', ground: shadeHex(C.shop.wall || RUE.cream, 0.7), power: open ? 0.13 : 0.05 });
  await tick();

  // ---- people: the keeper at the hatch, regulars wiping tables and stacking lids, the seats of the tables in use
  C.spot('counter', kc, 0, C.kp ? D + 0.75 : D - 1.3, Math.PI, { tags: ['hall', 'cook', 'pass'] });
  if (open) {
    // only as many seats as the hour fills: Stillwater leaves a space between everyone, the Fallows sit near the door
    const frac = Math.min(0.9, busy + 0.05), gapped = rid === 'stillwater';
    for (const t of tables) {
      if (t.up) continue;
      const n = Math.round(t.seats.length * frac * (gapped ? 0.7 : 1));
      const order = t.seats.map((x, i) => ({ x, k: gapped ? ((i % 2) + C.r.next() * 0.9) : C.r.next() })).sort((a, b) => a.k - b.k);
      for (let i = 0; i < n; i++) { const x = order[i].x; C.spot('sit', x.u, 0.45, x.q, x.a, { tags: ['hall', 'eat'] }); }
    }
    C.spot('work', pass[0] - 1.0, 0, D - 0.95, 0, { tags: ['hall', 'serve'] });
    const used = tables.filter((t) => !t.up);
    for (let i = 0; i < Math.min(2, used.length); i++) { const t = used[(i * 3 + C.salt) % used.length]; C.spot('work', t.uT + 1.25, 0, t.qT + (i ? 1.5 : -1.5), -Math.PI / 2, { tags: ['hall', 'sweep'] }); }
    for (let i = 0; i < 3; i++) C.spot('queue', kc - 0.5 + i * 0.1, 0, D - 1.5 - i * 0.75, 0, { tags: ['hall'] });
  }
  for (const x of far) C.spot(x.type, x.u, x.y, x.q, x.a, { tags: x.tags });

  // ---- walkways: the court bays to a front aisle, a back aisle to the hatch, a way between every pair of tables
  const extra = [[[1.4, 11.0], [W - 1.4, 11.0]].map((v) => v), [[kc, 11.0], [kc, D - 1.25]], [[1.6, 11.0], [1.6, 9.0]], [[3.4, 2.2], [3.4, 11.0]]];
  for (const t of tables) for (const sd of [-1, 1]) extra.push([[t.uT + sd * 1.45, 2.2], [t.uT + sd * 1.45, 11.0]]);
  walkways(C, 2.2, extra);
  await millUse(C, F, rid, Object.assign({}, R, { board, seenKey, PG, parKey, mark, keeper, rot, kc, qB }));
  // ---- zones and sound
  if (rid === 'stillwater' && fb !== null) {
    zone(C, 0, fb, { place: 'rue-millhall', sub: info.name + ' · the quiet hall', bed: 'quiet', reverb: 'felt', env: { exposure: 0.95, warmth: 0.04, bloom: 0.05 } });
    zone(C, fb, W, { id: 'reading', place: 'rue-millhall', sub: 'the reading tables · no talk, no Count', bed: 'quiet', reverb: 'felt', env: { exposure: 0.9, warmth: 0.08, bloom: 0.05 } });
  } else zone(C, 0, W, { place: 'rue-millhall', sub: info.name + ' · ' + (rid === 'handsels' ? 'the tea hall' : 'the Mill table'), bed: 'hall', reverb: rid === 'handsels' ? 'felt' : 'hall', env: { exposure: 1.0, warmth: rid === 'handsels' ? 0.3 : rid === 'fallows' ? 0.22 : 0.14, bloom: 0.05 } });
  if (open) {
    C.loop('murmur', W * 0.35, 1.2, qT, { vol: rid === 'stillwater' ? 0.1 : 0.2 + busy * 0.3, radius: 24, param: rid === 'stillwater' ? 0.15 : busy });
    scatter(C, { names: rid === 'stillwater' ? ['cup', 'paper', 'lid-down'] : ['lid-down', 'lid-up', 'cup', 'cutlery', 'plate'], every: rid === 'stillwater' ? [5, 11] : meal ? [1.2, 3] : [3, 7], vol: rid === 'stillwater' ? 0.14 : 0.26, near: 16, at: () => { const x = seats[Math.floor(Math.random() * Math.max(1, seats.length))] || { u: W / 2, q: qT }; return [x.u, 0.8, x.q]; } });
  }
  TM.log('millhall', { region: rid, W: Math.round(W), tables: tables.length, seats: seats.length, open, meal: meal || '' });
}

// The Fallows' far bay: cots and prams stored under covers, every one labelled to lend.
async function cotBay(C, b0, far, tick) {
  const { g, s, D } = C;
  for (let i = 0; i < 7; i++) for (const q of [4.4, 9.0]) {
    const u = b0 + 1.6 + i * 1.45; C.prop('lots-rooms.cot', u, 0, q, 0, { wood: i % 2 ? '#c9b48a' : '#a88a68', blanket: [RUE.cream, RUE.leaf, RUE.flower][(i + (q > 6 ? 1 : 0)) % 3] });
    if ((i + (q > 6 ? 1 : 0)) % 2 === 0) { g.mat('weave', '#e6e0d0'); C.box(u - 0.42, 0.92, q - 0.72, u + 0.42, 0.95, q + 0.72); C.box(u - 0.43, 0.55, q - 0.73, u - 0.42, 0.95, q + 0.73); C.box(u + 0.42, 0.55, q - 0.73, u + 0.43, 0.95, q + 0.73); }
    g.mat('paper', '#efe4c8'); C.box(u + 0.1, 0.7, q + 0.73, u + 0.2, 0.78, q + 0.735);
  }
  s.flush({ tier: 'd', cast: true });
  for (let i = 0; i < 4; i++) C.prop('lots-school.pram', b0 + 2.4 + i * 2.4, 0, 6.7, Math.PI / 2, { c: [RUE.leaf, RUE.deep, RUE.cream, RUE.fallow][i], hood: RUE.cream, lining: RUE.flower });
  C.sign({ kind: 'notice', title: 'TO LEND', lines: ['cots · prams · a high chair', 'all mended · free with a licence', 'ask at flat 4-112'] }, b0 + 6, 1.7, D - T - 0.02, [0, -1], { w: 0.8, h: 0.56 });
  C.interact({ u: b0 + 1.0, q: 6.7, y: 1.0, radius: 2.2, prompt: 'Read the labels on the cots', onUse: (gm) => say(gm, 'The cots', C.pick(41, FALLOWS_COTS)) });
  far.push({ type: 'work', u: b0 + 4.8, y: 0, q: 6.0, a: Math.PI / 2, tags: ['hall', 'mend'] });
  if (tick) await tick();
}
// The Middlings' far bay: the choir's horseshoe of chairs and stands, and the Middle League table on the wall.
function choirBay(C, b0, far, open) {
  const { D, info } = C, cu = b0 + 6, cq = 6.4, thu = C.dayName === 'Thursday' && C.hr >= 19 && C.hr < 21.5;
  for (let i = 0; i < 12; i++) { const a = -1.25 + i * (2.5 / 11), u = cu + Math.sin(a) * 3.0, q = cq + Math.cos(a) * 3.0, yaw = a + Math.PI; C.prop('lots-halls.chair', u, 0, q, yaw, { wood: '#6f6658' }, { noSpots: true }); if (open) far.push({ type: thu ? 'perform' : 'sit', u, y: 0.45, q, a: yaw, tags: thu ? ['sing', 'hall'] : ['hall'] }); }
  for (let i = 0; i < 3; i++) C.prop('hollow.musicstand', cu - 0.9 + i * 0.9, 0, cq + 1.4, Math.PI, { col: '#2a2826' });
  const R = new Rng((info.seed ^ 0x1ea9) >>> 0), teams = MIDDLE_LEAGUE.slice().sort(() => R.next() - 0.5).slice(0, 5), pts = teams.map(() => R.i(3, 16)).sort((a, b) => b - a);
  const rows = teams.map((t, i) => t + '|' + (t === 'Tidemark' ? '3 (rebuilding)' : pts[i]));
  C.sign({ kind: 'board', title: 'MIDDLE LEAGUE', lines: rows, palette: [RUE.board, RUE.chalk, RUE.flower] }, cu + 3.4, 1.6, D - T - 0.02, [0, -1], { w: 1.0, h: 0.78 });
  C.interact({ u: cu + 3.4, q: D - 1.1, y: 1.5, radius: 1.5, prompt: 'Read the league table', onUse: (gm) => say(gm, 'The Middle League', [rows.map((x) => x.replace('|', ' ')).join(' · ') + '.', teams.indexOf('Tidemark') >= 0 ? 'Tidemark\'s rebuilding.' : 'Under it, in chalk: "Tidemark lost again." In another hand: "Tidemark\'s rebuilding."']) });
  C.interact({ u: cu, q: cq, y: 1.0, radius: 2.0, prompt: 'Look at the choir corner', onUse: (gm) => say(gm, 'The choir corner', C.pick(43, MIDDLINGS_CHOIR)) });
  if (thu) C.loop('choir', cu, 1.4, cq, { vol: 0.5, radius: 22 });
}
// Stillwater's far bay: reading tables with a lamp to each pair of chairs.
function readingBay(C, b0, far, open) {
  const { D } = C;
  for (let i = 0; i < 3; i++) {
    const u = b0 + 2.2 + i * 3.8;
    C.prop('table', u, 0, 6.7, 0, { w: 2.4, d: 1.0, h: 0.74, wood: '#6f6878', top: '#6f6a80' });
    for (const sd of [-1, 1]) for (const du of [-0.6, 0.6]) { C.prop('lots-halls.chair', u + du, 0, 6.7 + sd * 0.8, sd < 0 ? 0 : Math.PI, { wood: '#5f5868', seat: RUE.lilac }, { noSpots: true }); if (open && (i + (du > 0 ? 1 : 0)) % 2 === 0) far.push({ type: 'sit', u: u + du, y: 0.45, q: 6.7 + sd * 0.8, a: sd < 0 ? 0 : Math.PI, tags: ['read', 'quiet'] }); }
    for (const du of [-0.6, 0.6]) C.prop('lots-halls.tablelamp', u + du, 0.74, 6.7, 0, { shade: '#e8e0f0' }, { noCollide: true });
  }
  C.sign({ kind: 'notice', title: 'READING TABLES', lines: ['no talk · no Count · no par book', 'tea at the door · 0.02 a pot'] }, b0 + 6, 1.7, D - T - 0.02, [0, -1], { w: 0.85, h: 0.5 });
  C.light({ at: [b0 + 1.5, 2.6, 6.7], to: [b0 + 10.5, 2.6, 6.7], type: 'tube', color: '#ffe6c4', power: open ? 1.2 : 0.4, range: 4, radius: 0.5, lamp: true, clip: C.clip });
  C.interact({ u: b0 + 1.0, q: 6.7, y: 1.0, radius: 2.0, prompt: 'Look at the reading tables', onUse: (gm) => say(gm, 'The reading tables', C.pick(45, STILL_READING)) });
}

// Everything to use: the board, the hatch, a lid, the urn, the par slate, a seat at any table in use, the cake.
async function millUse(C, F, rid, R) {
  const { D, info, game } = C, { fig, open, drawNight, pass, tables, board, seenKey, PG, parKey, mark, keeper, rot, kc, qB } = R;
  const h = C.hr;
  // the block board
  C.interact({ u: 1.6, q: qB, y: 1.6, radius: 2.0, prompt: 'Read the block board', onUse: async (gm) => {
    const L = [info.name + '\'s block board: ' + fig.people.toLocaleString('en-GB') + ' people, ' + fig.places.toLocaleString('en-GB') + ' places.', 'Licences drawn to this block this year: ' + fig.lic + '. Born ' + fig.born + ', due ' + fig.due + '. Died ' + fig.died + '. A tile for each, under the figures.'];
    if (board.pending && board.pending.hidden) {
      board.pending.hide(false); C.sfx(gm, 'shutter', T + 0.2, 1.5, qB, { vol: 0.6 }); bump(gm, seenKey);
      L.push('As you watch, the tile at the end of the top row turns over with a clack: this week\'s licence, drawn to the block at eleven and posted at noon.');
    } else if (fig.posted) L.push('This week\'s licence came to the block on Wednesday: one more cream tile on the top row.');
    else if (fig.drawDay && h < 12) L.push('The draw is at eleven at the Count Office. The names reach every board in Rue by noon.');
    else L.push(rid === 'fallows' ? 'Nobody has chalked anything under this one. In the Fallows they did not know it would take this long.' : C.pick(51, ['Under it, in chalk: "Yes, we know."', 'A card pinned beside it: "Draw night is Wednesday. The urn stays on till the last name."', 'Under it, in chalk: "Yes, we know." Somebody has wiped it and written it again, neater.']));
    if (drawNight) L.push(C.pick(53, MILL_DRAW));
    custom(gm, 'The block board');
    await say(gm, 'The block board', L);
  } });
  // the hatch: the Mill table is free; the first time, a tray and a seat
  C.interact({ u: kc, q: D - 1.4, y: 1.15, radius: 2.0, kind: 'talk', prompt: open ? (WORDS.centrePrompt || 'Ask at the hatch') : 'Read the hatch shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The hatch', [C.pick(55, MILL_SHUT)]);
    const key = 'hall:' + info.key;
    if (gm.flags[key]) return say(gm, C.V.cook, [C.F(C.pick(57 + rot(), MILL_AGAIN)), C.F(C.pick(59 + rot(), keeper))]);
    await say(gm, C.V.cook, C.pick(61, (MILL_FIRST[rid] || []).concat(MILL_FIRST.any)).map(C.F));
    gm.flags[key] = true; gm.flags.halls_eaten = (gm.flags.halls_eaten || 0) + 1;
    C.sfx(gm, 'lid-up', kc, 1.0, D - 0.6, { vol: 0.5 });
    note(gm, 'A tray from the hatch at ' + info.hall + ', ' + info.name + '. ' + gm.flags.halls_eaten + ' ' + (gm.flags.halls_eaten === 1 ? (WORDS.centre || 'Mill hall') : (WORDS.centres || 'Mill halls')) + ' so far.', 'gain');
    if (gm.events) gm.events.emit('hall:eat', { cell: info.key, name: info.hall, block: info.name, dish: info.dish[0], n: gm.flags.halls_eaten });
    if (gm.story && gm.story.persist) gm.story.persist();
    const free = tables.filter((t) => !t.up);
    if (free.length && gm.ui && gm.ui.choose) {
      const v = await gm.ui.choose(C.V.cook, 'Sit where you like.', [{ label: 'Sit at the nearest table', value: 'sit' }, { label: 'Stand and eat', value: 'stand' }]);
      if (v === 'sit') { const t = free.reduce((a, b) => (Math.abs(b.uT - kc) < Math.abs(a.uT - kc) ? b : a)), x = t.seats[t.seats.length - 1]; C.sit(gm, x.u, 0.45, x.q, x.a); await say(gm, 'At the table', [C.pick(63, (MILL_TABLE[rid] || []).concat(MILL_TABLE.any))]); }
    }
  } });
  // a lid at the hatch
  if (open) C.interact({ u: pass[0] + 0.5, q: D - 1.05, y: 1.1, radius: 1.1, prompt: 'Lift a lid', onUse: (gm) => { C.sfx(gm, 'lid-up', pass[0] + 0.5, 1.0, D - 0.5, { vol: 0.5 }); custom(gm, 'Lids'); return say(gm, 'A lid', [C.F(C.pick(65 + rot(), MILL_LID))]); } });
  // the urn
  const urnDays = 3200 + (info.seed % 400);
  C.interact({ u: 1.25, q: 10.6, y: 1.2, radius: 1.5, prompt: rid === 'stillwater' ? 'Buy a pot of tea (0.02)' : rid === 'handsels' ? 'Tea and a slice of cake' : 'Pour a cup from the urn', onUse: async (gm) => {
    if (rid === 'stillwater' && gm.wallet && !gm.wallet.spend(0.02, 'A pot of tea')) return say(gm, 'The urn', ['Two hundredths of a kay, and you have not got it. The keeper pours you one anyway, and says nothing, as is the custom here.']);
    C.sfx(gm, 'pour', T + 0.4, 1.1, 10.1, { vol: 0.5 });
    const L = C.pick(67 + rot(), (MILL_URN[rid] || []).concat(MILL_URN.any)).replace('{urn}', urnDays.toLocaleString('en-GB'));
    return say(gm, rid === 'handsels' ? 'The tea table' : 'The urn', [L].concat(drawNight ? ['Draw night: the urn stays on till the last name.'] : []).concat(rid === 'handsels' ? C.pick(69, HANDSEL_CAKE) : []));
  } });
  // the par slate, and a free guess on the guest slate
  C.interact({ u: 1.1, q: 2.25, y: 1.5, radius: 1.3, prompt: 'Read the par slate', onUse: async (gm) => {
    const others = PG.slice(1).map((x) => x.who + ' year ' + x.year + ', day ' + x.day + ', ' + x.stake + ' kays').join('; ');
    await say(gm, 'The par slate', MILL_PAR.map((l) => l.replace('{y}', PG[0].year).replace('{d}', PG[0].day).replace('{others}', others)));
    custom(gm, 'The par book');
    if (gm.flags[parKey]) return say(gm, 'The guest slate', ['Your own guess is still there in chalk: year ' + gm.flags[parKey].y + ', day ' + gm.flags[parKey].d + '. Nobody has wiped it.']);
    if (!gm.ui || !gm.ui.choose) return;
    const y = await gm.ui.choose('The guest slate', 'Chalk a guess for nothing?', [{ label: 'Year 22', value: 22 }, { label: 'Year 23', value: 23 }, { label: 'Year 24', value: 24 }, { label: 'Year 25', value: 25 }, { label: 'Leave it', value: 0 }]);
    if (!y) return;
    const d = ((info.seed >>> 3) % 36) * 10;
    gm.flags[parKey] = { y, d }; if (gm.story && gm.story.persist) gm.story.persist();
    mark.hide(false); C.sfx(gm, 'chalk', T + 0.1, 0.9, 2.25, { vol: 0.6 });
    note(gm, 'You chalk "year ' + y + ', day ' + d + '" on the guest slate, for nothing. The plain sum says year 23, day 18.');
  } });
  // a seat at any table in use
  for (const t of tables) if (!t.up) C.interact({ u: t.uT, q: t.qT, y: 0.9, radius: 1.6, priority: -0.2, prompt: 'Sit at the table', onUse: async (gm) => {
    const w = C.where(gm) || [t.uT, t.qT]; const x = t.seats.reduce((a, b) => (Math.hypot(b.u - w[0], b.q - w[1]) < Math.hypot(a.u - w[0], a.q - w[1]) ? b : a));
    C.sit(gm, x.u, 0.45, x.q, x.a); return say(gm, 'At the table', [C.pick(71 + Math.round(t.uT), (MILL_TABLE[rid] || []).concat(MILL_TABLE.any))]);
  } });
  void cap; void F;
}

// The board's lines: the Count's figures for the block, and in the Fallows the draw as well.
function boardLines(fig, rid) {
  const n = (v) => Math.round(v).toLocaleString('en-GB');
  const L = ['People|' + n(fig.people), 'Places|' + n(fig.places), 'Licences drawn this year|' + fig.lic, 'Born|' + fig.born, 'Due|' + fig.due, 'Died|' + fig.died];
  if (rid === 'fallows') L.push(fig.posted ? 'This week\'s draw|one licence to this block' : 'Next draw|Wednesday 11:00 · names by noon');
  return L;
}
// The Handsels' far bay: armchairs round low tables, tea things, plants; the elders' sitting room.
function parlourBay(C, b0, far, open) {
  const { g, s } = C;
  for (let k = 0; k < 2; k++) {
    const cu = b0 + 3.2 + k * 5.6, cq = 6.7;
    C.prop('rug', cu, 0, cq, 0, { w: 3.6, d: 3.0, a: k ? RUE.rose : '#c9b8a8', b: '#efe6d6' }, { noCollide: true });
    C.prop('table', cu, 0, cq, 0, { w: 0.9, d: 0.9, h: 0.45, wood: '#5a3a26', round: true });
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4, u = cu + Math.sin(a) * 1.25, q = cq + Math.cos(a) * 1.25, yaw = a + Math.PI;
      C.prop('books.armchair', u, 0, q, yaw, { fabric: [RUE.rose, '#c9b8a8', RUE.lilac, RUE.leaf][(i + k) % 4], wood: '#5a3a26' });
      if (open && (i + k) % 4 !== 3) far.push({ type: 'sit', u: u - Math.sin(a) * 0.08, y: 0.45, q: q - Math.cos(a) * 0.08, a: yaw, tags: ['hall', 'elders', 'tea'] });
    }
    for (let i = 0; i < 3; i++) C.prop('cup', cu - 0.2 + i * 0.2, 0.45, cq + (i % 2 ? 0.15 : -0.12), i, { glaze: ['#efe6d6', RUE.rose, '#dcd5c4'][i] }, { noCollide: true });
    C.prop('lots-halls.jug', cu + 0.22, 0.45, cq + 0.05, 0, { glaze: '#efe6d6' }, { noCollide: true });
    C.prop('plant', cu + 2.4, 0, cq + (k ? -2.6 : 2.6), 0, { pot: '#b99a92', kind: 'fern', size: 1.1 });
  }
  g.mat('wood', '#5a3a26'); C.box(b0 + 0.6, 0, C.D - T - 0.45, b0 + 2.2, 0.85, C.D - T); s.flush({ tier: 's', cast: true });
  C.prop('lots-halls.tablelamp', b0 + 1.4, 0.85, C.D - T - 0.22, 0, { shade: '#f0d8c8' }, { noCollide: true });
  C.interact({ u: b0 + 3.2, q: 6.7, y: 0.9, radius: 2.2, prompt: 'Sit with the elders', onUse: async (gm) => { C.sit(gm, b0 + 3.2 - 0.88, 0.45, 6.7 - 0.88, Math.PI / 4); return say(gm, 'The armchairs', C.pick(47, HANDSEL_CAKE).concat(['An old woman pours for you without asking. "Half a g," she says. "We earned it. Everyone else can keep the full one."'])); } });
}

export const place = { id: 'rue-lots-centre-mill', name: 'Rue: the Mill hall', order: 3, always: true, build() {} };
