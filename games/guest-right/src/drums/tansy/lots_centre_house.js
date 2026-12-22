// Tansy's centre.househall (content/drums/tansy.md, section 5): the hall of the block's oldest house. One table down the
// room, 30 m, 48 chairs a side and no two alike, each with its member's brass plate; two or three kept (a plate, a folded
// napkin, nobody); an open kitchen at the far end, one cook and two helpers; a rack of guests' stools by the door; a shelf
// of badges for members who went out without theirs. Supper at half past six, cooked by a person, paid by the house.
// At home (Quiremore) it is Clock House, Pilar's, with Inger's and one more seat kept.
// What the player does that leaves a record: signs the guest book (the slate's guest count is one more next time).
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { centre, shell, placePass, pass, seating, eaten, keepBlue, wrote, walkways, zone, scatter, startLog, endLog,
  say, note, T, crowds, person, given, guestOf, fromName, journal, num , noticePairs, frontSpots } from './lots_centre_kit.js';
import { TS, GLAZE, LID } from './lots_centre_props.js';
import { COOK_FIRST, COOK_AGAIN, PILAR, KEPT_WHY, KEPT_SEE, HOUSE_SHUT, BADGES, STOOLS, HOUSE_SEAT_PRICE } from './lots_centre_words.js';

function hours(h) {
  if (h >= 18.5 && h < 20.75) return { meal: 'supper', open: true, share: 0.92, cooking: true };
  if (h >= 10 && h < 18.5) return { meal: null, open: true, share: h >= 17.5 ? 0.35 : 0.12, cooking: true };
  if (h >= 7 && h < 9) return { meal: 'breakfast', open: true, share: 0.25 };
  return { meal: null, open: h >= 6.5 && h < 23, share: h >= 20.75 && h < 23 ? 0.2 : 0, late: h >= 22 };
}
const UNITS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], TENS = { 8: 'Eighty', 9: 'Ninety', 7: 'Seventy' };
const numWord = (n) => (TENS[Math.floor(n / 10)] ? TENS[Math.floor(n / 10)] + (n % 10 ? '-' + UNITS[n % 10] : '') : String(n));
const WOODS = ['#7a5a3a', '#5e4430', '#9a7650', '#6b4a32', '#b08a5a', '#4a3a2a'];
const PADS = [null, '#8c4a4f', '#26392b', '#34466e'];

// The house: its members, its kept seats, its guests tonight, its cook (section 5: kept 0 to 4; at home, Inger and one more)
export function houseOf(info, home) {
  const r = new Rng((info.seed ^ 0x40a5e) >>> 0);
  const members = home ? 94 : r.i(82, 96), n = home ? 2 : r.pick([0, 1, 2, 2, 2, 3, 3, 4]), kept = [];
  for (let i = 0; i < n; i++) {
    const nm = home && i === 0 ? 'Inger Holm' : home && i === 1 ? 'Otto ' + person(info.seed, 4.4).split(' ')[1] : person(info.seed, 5.5 + i);
    kept.push({ name: nm, years: home && i === 0 ? 31 : r.i(9, 52), why: home && i === 0 ? KEPT_WHY[0] : r.pick(KEPT_WHY), seat: 0 });
  }
  if (home && kept[1]) { kept[1].why = 'away, a season at the Spare, reading for the fifty-year writing-out'; }
  return { members, kept, guests: home ? 3 : r.i(1, 4), helpers: [given(info.seed, 8.1), given(info.seed, 8.7)], old: home ? 'Otto' : given(info.seed, 9.3) };
}

async function buildHouse(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info } = C;
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(C.hr), open = hh.open, meal = hh.meal, place = C.home ? 'tansy-clockhouse' : 'tansy-househall';
  const H0 = houseOf(info, C.home), signed = wrote(C, game, 'guest'), guests = H0.guests + (signed ? 1 : 0);
  const wallT = C.shop.wall || '#efe2cc', felt = C.felt[0] || TS.rose, felt2 = C.felt[1] || TS.fern;
  placePass(C, 4.8);
  await shell(C, { floor: ['planks', '#a07850'], ceil: ['plaster', '#f2e8d6'], H: 3.3, wall: { mat: 'plaster', tint: wallT }, dado: { h: 1.05, mat: 'wood', tint: '#5a3a30' }, front: C.fin.tint || wallT,
    bay: { w: 2.8, gap: 1.2, h: 2.55 }, post: '#5a3a30', band: felt,
    fascia: { text: info.hall.toUpperCase(), sub: 'supper at half past six · guests on stools', palette: [TS.rose, TS.cream, TS.gold] } }, tick);

  C.lap('shell');
  // felt between the windows and along the back, as in every house hall
  for (let u = 6; u < W - 9; u += 3.2) { const bk = C.k && u + 2.6 > C.pass[0] - 0.4 && u < C.pass[1] + 0.4; if (!bk) { g.mat('felt', (Math.round(u) % 2 ? felt : felt2)); C.box(u, 1.15, D - T - 0.025, u + 2.6, 2.75, D - T, { bevel: 0.008 }); } }
  s.flush({ tier: 's' });

  // ---- the one table down the room, 30 m, 48 chairs a side, no two alike, a brass plate on each
  const tl = Math.min(30, W - 26), u0 = 7.5, u1 = u0 + tl, q = 6.1, hd = 0.5, pitch = tl / 48;
  g.mat('wood', '#7a5236', { rough: -0.15 }); for (let a = u0; a < u1 - 0.01; a += 6) C.box(a + 0.003, 0.71, q - hd, Math.min(u1, a + 6) - 0.003, 0.76, q + hd, { bevel: 0.014 });
  g.mat('wood', '#5a3a26'); for (let u = u0 + 0.3; u < u1; u += 2.9) for (const e of [-1, 1]) C.box(u - 0.04, 0, q + e * 0.38 - 0.04, u + 0.04, 0.71, q + e * 0.38 + 0.04, { faces: 'xXzZ' });
  g.mat('weave', TS.cream); C.box(u0 + 0.3, 0.76, q - 0.22, u1 - 0.3, 0.764, q + 0.22, { faces: 'Y' });
  s.flush({ tier: 's', cast: true });
  C.solid(u0, 0.3, q - hd, u1, 0.76, q + hd, { surf: 'wood' });
  await tick();
  C.lap('table');
  // which chairs are kept: spread down the table
  const keptIdx = H0.kept.map((k, i) => { const side = i % 2 ? 1 : -1, idx = 6 + Math.floor((i + 1) * 40 / (H0.kept.length + 1)) + (info.seed % 3); k.seat = { side, i: idx }; return side + ':' + idx; });
  const chairs = [], tableSpots = [];
  for (const sg of [-1, 1]) {
    const cq = q + sg * 0.78, a = sg < 0 ? 0 : Math.PI;
    for (let i = 0; i < 48; i++) {
      const u = u0 + pitch * (i + 0.5), n = i * 2 + (sg > 0 ? 1 : 0), key = sg + ':' + i, isKept = keptIdx.includes(key);
      const k = n % 5, wood = WOODS[Math.floor(n / 5) % 6], pad = PADS[Math.floor(n / 30) % 4];
      C.prop('tansy.chair', u, 0, cq + (n % 3 - 1) * 0.02, a + ((n * 7) % 5 - 2) * 0.03, { k, wood, seat: pad });
      g.mat('cast', '#c9a24e', { rough: -0.3 }); C.box(u - 0.05, 0.84, cq + sg * 0.215, u + 0.05, 0.875, cq + sg * 0.218, { faces: sg < 0 ? 'q' : 'Q' });
      chairs.push({ u, q: cq, a, n, i, side: sg, kept: isKept });
      if (isKept) {
        g.mat('weave', '#f6f2e6'); C.box(u - 0.14, 0.47, cq - 0.1, u + 0.1, 0.5, cq + 0.12, { bevel: 0.01 });
        C.prop('lots-halls.place', u, 0.76, q + sg * 0.27, a + Math.PI, { mat: TS.vellum, glaze: TS.cream, lid: TS.copy });
      } else {
        C.prop('lots-halls.place', u, 0.76, q + sg * 0.27, a + Math.PI + ((n % 5) - 2) * 0.04, { mat: TS.vellum, glaze: GLAZE[n % GLAZE.length], lid: LID[(n + 2) % LID.length] });
        // every free chair has its spot whatever the hour the hall was built (a home block is built at the start of the
        // day and stands through supper): the crowd events below fill the table at supper and leave it thin outside it
        const sp = C.spot('sit', u, 0.46, cq, a, { tags: ['hall', 'members', 'table', 'house'] });
        tableSpots.push({ sp, thin: n % 9 === 2 });
      }
      if (i % 12 === 11) await tick();
    }
    s.flush({ tier: 's' });
  }
  C.lap('chairs');
  // pendants down the table; over a kept seat the lamp is not lit
  for (let u = u0 + 1.2; u < u1 - 0.6; u += 2.5) { const near = chairs.find((c) => c.kept && Math.abs(c.u - u) < 1.25); C.prop('lots-halls.pendant', u, 3.3, q, 0, { drop: 1.05, shade: near ? '#4a4038' : TS.gold }); }
  await tick();
  return { C, chairs, tableSpots, hh, open, meal, place, H0, guests, signed, u0, u1, q, felt, felt2 };
}

// the door end: the guests' stools, the badges, the supper slate, the guest book; the parlour; the open kitchen
async function rooms(R, tick) {
  const { C, H0, guests, u0, u1, q, felt } = R, { g, s, W, D, info } = C;
  // the rack of guests' stools by the court door, three set out at the table ends
  for (let i = 0; i < 4; i++) C.prop('tansy.stool', 1.0 + (i % 2) * 0.45, 0, 1.3 + Math.floor(i / 2) * 0.45, i * 0.7, { wood: '#8a6a46', top: '#c9b08a' });
  for (let i = 0; i < 3; i++) C.prop('tansy.stool', 1.2, 0.64 + i * 0.03, 2.4, i * 0.4, { wood: '#8a6a46', top: '#c9b08a' }, { noCollide: true });
  C.solid(0.6, 0, 1.0, 1.7, 0.7, 2.7);
  const stools = [[u0 - 0.55, q - 0.32, Math.PI / 2], [u0 - 0.55, q + 0.32, Math.PI / 2], [R.u1 + 0.55, q, -Math.PI / 2]].map((v) => {
    C.prop('tansy.stool', v[0], 0, v[1], v[2], { wood: '#8a6a46', top: '#c9b08a' });
    return { u: v[0], q: v[1], a: v[2], spot: C.spot('sit', v[0], 0.62, v[1], v[2], { tags: ['hall', 'eat', 'guests', 'stool'] }) };
  });
  await tick();
  // the badges on hooks, and the supper slate by the door, the guest book under it
  C.prop('tansy.badges', T + 0.02, 1.62, 4.6, Math.PI / 2, { n: 10, seed: C.salt });
  const slate = [info.hall, 'supper 18:30', 'tonight: ' + info.dish[0], 'guests: ' + guests + ' · seats kept: ' + H0.kept.length, 'cook: ' + info.cook];
  C.sign({ kind: 'chalk', title: slate[0], lines: slate.slice(1) }, T + 0.03, 1.55, 2.6, [1, 0], { w: 0.82, h: 1.0 });
  C.lap('slate'); await tick();
  C.sign({ kind: 'notice', title: info.hall, lines: slate.slice(1), hand: true, paper: '#c3cbe0', palette: ['copy'] }, T + 0.03, 1.5, 3.35, [1, 0], { w: 0.32, h: 0.44 });
  C.prop('table', 1.0, 0, D - 2.6, Math.PI / 2, { w: 0.9, d: 0.55, h: 0.78, wood: '#5a3a26', top: '#6b4a32' });
  g.mat('paper', '#f4efe2'); C.box(0.8, 0.78, D - 2.85, 1.2, 0.8, D - 2.35); g.mat('paper', '#c3cbe0'); C.box(0.82, 0.8, D - 2.83, 1.18, 0.802, D - 2.37, { faces: 'Y' }); s.flush({ tier: 's' });
  C.sign({ kind: 'label', text: 'GUEST BOOK', palette: [TS.cream] }, 1.0, 1.05, D - 2.3, [0, -1], { w: 0.4, h: 0.08, board: false });
  C.lap('door');
  await tick();
  // kept seats' plates: the only names painted large enough to read
  for (const k of H0.kept) { const ch = R.chairs.find((c) => c.side === k.seat.side && c.i === k.seat.i); if (!ch) continue; k.ch = ch; C.sign({ kind: 'plate', text: k.name.toUpperCase(), lines: ['elected ' + k.years + ' years ago · away · kept'] }, ch.u, 0.7, ch.q + ch.side * 0.24, [0, ch.side], { w: 0.22, h: 0.09 }); C.lap('plate'); await tick(); }
  // the parlour between the table and the kitchen: an old member being read to, the copy shelf
  const pu0 = u1 + 1.6, pu1 = W - 8.2;
  if (pu1 - pu0 > 4) {
    const pu = pu0 + Math.min(3.4, (pu1 - pu0) / 2);
    g.mat('felt', shadeHex(felt, 0.8)); C.box(pu - 2.2, 0.004, D - 5.6, pu + 2.2, 0.016, D - 1.4, { faces: 'Y' }); s.flush({ tier: 's' });
    C.prop('tansy.armchair', pu - 0.9, 0, D - 3.4, Math.PI / 2 + 0.5, { cloth: C.felt[1] || TS.fern, wood: '#4a3a2a' });
    C.prop('tansy.armchair', pu + 0.9, 0, D - 3.6, -Math.PI / 2 - 0.4, { cloth: felt, wood: '#4a3a2a' });
    C.prop('table', pu, 0, D - 2.4, 0, { w: 0.6, d: 0.6, h: 0.6, wood: '#5a3a26', top: '#6b4a32', round: true });
    C.prop('lots-halls.tablelamp', pu + 0.1, 0.6, D - 2.4, 0, { shade: '#f2dcb0' });
    { C.spot('sit', pu - 0.9, 0.44, D - 3.4, Math.PI / 2 + 0.5, { tags: ['elders', 'readto', 'house'] }); C.spot('sit', pu + 0.9, 0.44, D - 3.6, -Math.PI / 2 - 0.4, { tags: ['reader', 'house'] }); }
    g.mat('wood', '#5a3a26'); C.box(pu - 1.4, 0, D - T - 0.35, pu + 1.4, 1.9, D - T, { faces: 'qpPY' }); g.mat('wood', '#3a2a1e'); for (let y = 0.4; y < 1.9; y += 0.42) C.box(pu - 1.35, y, D - T - 0.34, pu + 1.35, y + 0.02, D - T - 0.02);
    for (let i = 0; i < 24; i++) { g.mat('paper', i % 4 === 1 ? '#c3cbe0' : '#efe7d4'); const y = 0.42 + Math.floor(i / 6) * 0.42, uu = pu - 1.25 + (i % 6) * 0.42; C.box(uu, y, D - T - 0.3, uu + 0.32, y + 0.05 + (i % 3) * 0.03, D - T - 0.05); }
    s.flush({ tier: 's' }); C.solid(pu - 1.4, 0, D - T - 0.35, pu + 1.4, 1.9, D - T);
    C.sign({ kind: 'label', text: 'FOR THE SPARE · LEAVE PAPERS HERE', palette: [TS.cream] }, pu, 1.98, D - T - 0.02, [0, -1], { w: 1.4, h: 0.1, board: false });
    C.light({ at: [pu, 1.1, D - 2.4], type: 'point', color: '#ffd9a0', power: R.open ? 1.6 : 0.6, range: 4.5, lamp: true, clip: C.clip });
    R.parlour = pu;
    // the members' room beyond it, in long halls: rings of armchairs round low tables, and a draughts table between
    R.rings = [];
    for (let u0r = pu + 5.6, k = 0; u0r < pu1 - 1.5; u0r += 3.1, k++) {
      const rq = k % 2 ? 4.0 : D - 4.4, u = u0r;
      if (k % 3 !== 2) { g.mat('felt', shadeHex(C.felt[k % C.felt.length] || felt, 0.75)); C.box(u - 1.9, 0.004, rq - 1.8, u + 1.9, 0.014, rq + 1.8, { faces: 'Y' }); s.flush({ tier: 's' }); }
      if (k % 3 === 2) {
        C.prop('table', u, 0, rq, 0, { w: 0.8, d: 0.8, h: 0.74, wood: '#5a3a26', top: '#6b4a32' });
        g.mat('paint', '#e8dcc0'); C.box(u - 0.22, 0.74, rq - 0.22, u + 0.22, 0.75, rq + 0.22, { faces: 'Y' }); g.mat('paint', '#2a1d1e'); for (let i = 0; i < 8; i++) if (i % 2) C.box(u - 0.22 + i * 0.055, 0.75, rq - 0.22, u - 0.165 + i * 0.055, 0.752, rq + 0.22, { faces: 'Y' }); s.flush({ tier: 's' });
        for (const [du, a] of [[-0.75, Math.PI / 2], [0.75, -Math.PI / 2]]) { C.prop('tansy.chair', u + du, 0, rq, a, { k: (k + (du > 0 ? 1 : 0)) % 5, wood: WOODS[(k + 2) % 6] }); C.spot('sit', u + du, 0.46, rq, a, { tags: ['parlour', 'draughts', 'house'] }); }
      } else {
        C.prop('table', u, 0, rq, 0, { w: 0.7, d: 0.7, h: 0.45, wood: '#5a3a26', top: '#6b4a32', round: true });
        C.prop('cup', u + 0.1, 0.45, rq, 0, {}, { noCollide: true });
        const n = 3 + (k % 2);
        for (let j = 0; j < n; j++) { const a = j * Math.PI * 2 / n + k, cu = u + Math.sin(a) * 1.15, cq = rq + Math.cos(a) * 1.05, yaw = Math.atan2(u - cu, rq - cq); C.prop('tansy.armchair', cu, 0, cq, yaw, { cloth: C.felt[(j + k) % C.felt.length] || TS.rose, wood: '#4a3a2a' }); if ((j + k) % 3 !== 2) C.spot('sit', cu, 0.44, cq, yaw, { tags: ['parlour', 'talk', 'house'] }); }
      }
      R.rings.push([u, rq]);
      if (k % 2) await tick();
    }
    if (R.rings.length) C.light({ at: [pu + 4.5, 2.3, D / 2], to: [pu1 - 0.5, 2.3, D / 2], type: 'tube', color: '#ffd9a0', power: R.open ? 1.6 : 0.4, range: 6, lamp: true, radius: 0.4, clip: C.clip });
  }
  C.lap('members');
  await tick();
  // the open kitchen at the far end: an island facing the table, the range and the hood against the end wall
  const ku = W - 6.4;
  C.prop('counter', ku, 0, D / 2, -Math.PI / 2, { w: 6.0, d: 0.8, h: 0.92, body: TS.rose, top: '#c9c2b4' });
  g.mat('paint', '#2a2622'); C.box(W - T - 0.8, 0, D / 2 - 1.6, W - T, 0.9, D / 2 + 1.6, { bevel: 0.01 });
  g.mat('cast', '#1c1a18'); for (let i = 0; i < 6; i++) C.cyl(W - T - 0.4 - (i % 2) * 0.0, 0.9, D / 2 - 1.2 + i * 0.48, 0.13, 0.015, { segs: 10 });
  g.mat('brushed', '#a8aaa6'); C.box(W - T - 1.0, 2.2, D / 2 - 1.8, W - T, 2.6, D / 2 + 1.8, { bevel: 0.02 });
  for (let i = 0; i < 4; i++) { g.mat('brushed', '#b9bcbc'); C.lathe(W - T - 0.4, D / 2 - 1.0 + i * 0.66, [[0.16, 0.9], [0.17, 1.1], [0.16, 1.16]], { segs: 12 }); }
  s.flush({ tier: 's', cast: true });
  C.solid(W - T - 1.0, 0, D / 2 - 1.8, W - T, 0.95, D / 2 + 1.8);
  for (const qq of [1.4, D - 1.4]) C.prop('counter', W - 3.5, 0, qq, qq < 5 ? 0 : Math.PI, { w: 4.6, d: 0.6, h: 0.92, body: TS.rose, top: '#c9c2b4' });
  for (let i = 0; i < 8; i++) C.prop('crock', W - 5.4 + i * 0.5, 0.92, 1.35, i, { glaze: GLAZE[i % GLAZE.length] }, { noCollide: true });
  for (let i = 0; i < 6; i++) C.prop('lots-halls.stack', ku + 0.1, 0.92, D / 2 - 2.5 + i * 0.9, 0, { n: 8, glaze: GLAZE[(i + 2) % GLAZE.length] }, { noCollide: true });
  if (R.hh.cooking || R.meal) { C.spot('work', W - 2.0, 0, D / 2, Math.PI / 2, { tags: ['cook', 'house'] }); C.spot('work', W - 3.5, 0, 2.3, Math.PI, { tags: ['cook', 'helper'] }); C.spot('work', W - 3.5, 0, D - 2.3, 0, { tags: ['cook', 'helper'] }); }
  C.light({ at: [ku + 0.6, 2.4, 1.6], to: [ku + 0.6, 2.4, D - 1.6], type: 'tube', color: '#ffe0b0', power: R.open ? 2.4 : 0.5, range: 6, lamp: true, radius: 0.3, clip: C.clip });
  R.ku = ku; R.stools = stools;
  await tick();
}

registerLot('centre.househall', async (s, lot, plan, game, tick0) => {
  const R = await buildHouse(s, lot, plan, game, tick0), tick = R.C.tk(tick0), C = R.C;
  await rooms(R, tick); C.lap('kitchen');
  await pass(C, { panel: '#5a3a30', enamel: TS.rose, ktile: TS.cream, kdado: TS.rose, kfloor: '#8a6a50', bed: 'hall', place: R.place, kname: 'The scullery', rail: ['Scullery', 'plates back here', 'lids on the rack', 'rim down'], rackBoard: '#e1d2b6' }, tick);
  C.lap('pass'); await tick();
  life(R);
});

function life(R) {
  const { C, chairs, hh, open, meal, place, H0, guests, u0, u1, q, stools } = R, { s, W, D, info } = C;
  const home = C.home, booked = () => 'tansy.booked:' + info.key + ':' + (C.game.clock ? C.game.clock.day : 1);
  const S = seating(C, stools, { eye: 1.3, prompt: () => 'Sit on a guest\'s stool',
    onSit: (gm) => { if (meal) say(gm, 'On a guest\'s stool', [C.turn(gm, 301, ['"Pass the lid." "It hasn\'t reached you yet." "I can see it coming."', 'The member beside you moves her elbow in, which is a welcome.', 'Ninety-odd people and one table, and the dish coming down it hand to hand, lids on, from the kitchen end.', 'An old man across the table asks where you have slept, and nods as if you had answered well.'])]); },
    onLid: (gm, st, up) => { if (up) note(gm, C.turn(gm, 307, ['Lids off when it reaches you, and it has. ' + info.dish[1], 'Steam, and ' + info.dish[0] + ', cooked by a person who will ask you tomorrow whether it was enough.', 'You lift the lid with the rest of your stretch of table, all at once, as is done.'])); } });
  // the cook at the island, Pilar at home
  C.interact({ u: R.ku - 0.9, q: D / 2, y: 1.15, radius: 2.0, kind: 'talk', prompt: open ? 'Talk to the cook' : 'Look at the kitchen', onUse: async (gm) => {
    if (!open || hh.late) return say(gm, info.hall, C.pick(311, HOUSE_SHUT));
    const first = !gm.flags['hall:' + info.key], h = gm.clock ? gm.clock.hours : C.hr, fn = fromName(gm);
    const where = fn ? 'Where\'ve you slept. ' + fn + '? Then you\'ve not eaten.' : 'Where\'ve you slept. Walking? Then you\'ve not eaten.';
    const M = (l) => C.F(l.replace('{Members}', numWord(H0.members)).replace('{where}', where));
    if (!first) return say(gm, info.cook, [M(C.turn(gm, 313, home ? PILAR.concat(COOK_AGAIN) : COOK_AGAIN))]);
    if (h < 18.5 && !meal) return say(gm, info.cook, ['Supper\'s at half past six. Come back hungry. Don\'t come back early, I\'ll put you to work.', home ? 'You\'re ours, room seven. Your stool\'s by the door.' : 'A seat\'s half a kay to book, from outside the house. Book it at the slate.']);
    if (!home && !gm.flags[booked()]) {
      if (gm.wallet && !gm.wallet.spend(HOUSE_SEAT_PRICE, 'A seat at ' + info.hall)) return say(gm, info.cook, ['Short? Then sit anyway. The house pays. You can write it down as owed, and we will both forget.']);
      gm.flags[booked()] = true; note(gm, 'A seat at ' + info.hall + ' tonight: ' + HOUSE_SEAT_PRICE + ' kWh, to the house.', 'spend');
    }
    await say(gm, info.cook, C.pick(317, COOK_FIRST).map(M));
    if (home) say(gm, info.cook, [PILAR[3]]);
    eaten(C, gm, 'You eat at ' + info.hall + ', ' + info.name + ', on a guest\'s stool.');
    journal(gm, null, 'Lids off when it reaches you');
    const st = S.guestSeat((x) => Math.abs(x.u - u0));
    if (st) S.sitAt(gm, st);
  } });
  // the kept seats, the brass plates on every other chair
  const near = (gm) => { const w = C.where(gm); if (!w) return null; const pl = gm.player, f = 0.8; let best = null, bd = 1.0; for (const c of chairs) { const d = Math.hypot(c.u - w[0], c.q - w[1]); if (d < bd) { bd = d; best = c; } } return best; };
  s.interact({ radius: 1.0, wide: true, priority: 0.6, enabled: (gm) => !S.isSeated(gm) && !!near(gm),
    prompt: (gm) => { const c = near(gm); return c && c.kept ? 'Look at the kept seat' : 'Read the brass plate'; },
    pos: (gm) => { const c = near(gm); if (!c) return null; const p = C.xz(c.u, c.q); return [p[0], 0.9, p[1]]; },
    onUse: (gm) => {
      const c = near(gm); if (!c) return;
      const k = c.kept ? H0.kept.find((x) => x.ch === c) : null;
      if (k) { journal(gm, null, 'The kept seat'); return say(gm, 'A kept seat', [k.name.toUpperCase() + ' · elected ' + k.years + ' years ago · ' + k.why + ' · kept', C.pick(321 + c.n, KEPT_SEE), C.turn(gm, 323, ['"That chair\'s kept. Don\'t. It\'s not superstition, it\'s manners."', '"You come back and your chair\'s there. That\'s what a house is for."', '"Kept since before the cook was elected. The cook was elected at thirty."'])]); }
      const r = new Rng((info.seed * 131 + c.n * 7) >>> 0), nm = person(info.seed + c.n * 17, 2.7), yrs = r.i(2, 61);
      return say(gm, 'A brass plate', [nm.toUpperCase() + ' · elected ' + yrs + (yrs === 1 ? ' year ago' : ' years ago'), r.pick(['A chair with arms, mended at one of them.', 'A chair with a cushion tied on with tape.', 'A ladder back, very upright, like its member.', 'A chair painted twice, the old colour showing at the corners.', 'A chair nobody else would want and its member would not swap.', 'A chair with a second plate under the first, older: the member before.'])]);
    } });
  C.interact({ u: 1.3, q: 1.9, y: 0.8, radius: 1.4, prompt: 'Look at the guests\' stools', onUse: (gm) => say(gm, 'By the door', [C.pick(331, STOOLS), 'Guests tonight: ' + guests + '.']) });
  C.interact({ u: 0.8, q: 4.6, y: 1.5, radius: 1.3, prompt: 'Look at the badges', onUse: (gm) => say(gm, 'The badge shelf', [C.pick(337, BADGES)]) });
  C.interact({ u: 0.8, q: 3.0, y: 1.5, radius: 1.4, prompt: 'Read the supper slate', onUse: (gm) => say(gm, 'The supper slate', [info.hall + ' · supper 18:30 · tonight: ' + info.dish[0] + ' · guests: ' + guests + ' · seats kept: ' + H0.kept.length + ' · cook: ' + info.cook,
    'Pinned beside it, the blue copy, in the cook\'s hand: the same, and under it, "' + H0.members + ' members, ' + (home ? 'so ninety-four plates and three stools' : 'and the stools') + '."'].concat(R.signed ? ['One of the guests is you. The count went up when you signed.'] : [])) });
  C.interact({ u: 1.0, q: D - 2.0, y: 0.9, radius: 1.4, prompt: (gm) => (wrote(C, gm, 'guest') ? 'Read the guest book' : 'Sign the guest book'), onUse: async (gm) => {
    const g = guestOf(gm), dn = gm.clock ? gm.clock.dayName() : C.day;
    if (wrote(C, gm, 'guest')) return say(gm, 'The guest book', ['Your line in the white: ' + dn + ' · ' + g + ' · ' + info.dish[0] + '.', 'The cook has added, after it, in a different pencil: "ate it all."']);
    await say(gm, 'The guest book', ['A ruled book with a carbon under every page. Guests sign. Members do not; the house already knows them.', 'You write: ' + dn + ' · ' + g + ' · supper at ' + info.hall + '.']);
    keepBlue(C, gm, 'guest', 'a line in the guest book of ' + info.hall);
    journal(gm, null, 'The guest\'s hour');
  } });
  if (R.parlour) C.interact({ u: R.parlour, q: D - 3.0, y: 1.0, radius: 1.8, prompt: 'Listen to the reading', onUse: (gm) => say(gm, 'In the parlour', [
    (home ? 'Otto' : H0.old) + ', in the armchair, is being read to from the second copy of something: ' + C.turn(gm, 341, ['a swap book, decks 40 to 45, the year he was elected.', 'his own letters, from when he was away, which he says he never wrote.', 'the minutes of the house, the year the kitchen flooded.', 'a recipe for crumble, which he corrects.']),
    C.turn(gm, 347, ['"He will correct you. Let him."', '"Again," he says. "The bit with the glide."', 'The reader stops at a comma. ' + (home ? 'Otto' : H0.old) + ' says it for her.'])]) });
  // people and sound: supper is a feast, cooking from ten, dim after ten at night
  C.light({ at: [C.uC[0] + 0.8, 2.4, 1.0], to: [C.uC[1] - 0.8, 2.4, 1.0], type: 'tube', color: '#ffe8c8', power: open ? 1.4 : 0.3, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  C.light({ at: [u0 + 0.6, 2.25, q], to: [u1 - 0.6, 2.25, q], type: 'tube', color: '#ffd9a0', power: hh.late ? 0.8 : meal ? 3.2 : open ? 2.0 : 0.4, range: 6.5, lamp: true, radius: 0.4, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.3, D, { sky: '#f6e6cc', ground: '#8a6a50', power: open ? 0.14 : 0.05 });
  walkways(C, [1.6, D - 1.25], 2.4, W - 7.6, [u0 - 1.2, u1 + 1.2]);
  if (open) scatter(C, { names: meal ? ['lid-up', 'laugh', 'cutlery', 'lid-down', 'laugh', 'cup', 'clunk'] : hh.cooking ? ['chop', 'ladle', 'lid-down', 'pour'] : ['cup', 'paper'], every: meal ? [0.5, 1.4] : [2, 5], vol: meal ? 0.34 : 0.22, near: 22,
    at: () => { if (!meal && hh.cooking) return [R.ku + 1.5, 1.0, D / 2]; const c = chairs[Math.floor(Math.random() * chairs.length)]; return [c.u, 0.9, c.q]; } });
  if (hh.cooking || meal) C.loop('kitchen', W - 2.5, 1.2, D / 2, { vol: meal ? 0.35 : 0.25, radius: 12 });
  const sub = meal ? 'supper · lids off when it reaches you' : hh.late ? info.hall + ' · the lamps turned down' : hh.cooking ? info.hall + ' · supper at half past six' : !open ? info.hall + ' · asleep' : info.hall;
  zone(C, 0, W, { place, name: info.hall, sub, bed: meal ? 'feast' : 'hall', reverb: 'felt', env: { exposure: 1.0, autoKey: 0.13, warmth: 0.38, bloom: 0.06 } });
  // supper fills the table, the rest of the day only the members' room and a few chairs (the kept seats have no spot)
  crowds(C, [{ hours: [18.4, 20.75], tag: 'members', share: 0.95, k: 8 }, { hours: [7, 9], tag: 'members', share: 0.25, k: 1.5 }, { hours: [10, 18.4], tag: 'parlour', share: 0.7, k: 1.2 }, { hours: [20.75, 23], tag: 'parlour', share: 0.8, k: 1.5 }, { hours: [20.75, 22], tag: 'members', share: 0.12, k: 1 }, { hours: [23, 6.5], empty: true }]);
  // the table between meals: only one chair in nine is free to sit at (a cup, a paper), the rest wait for supper;
  // after supper the hall empties down to those, and at night to nobody (the events above). Checked as the clock runs,
  // since a home block is built once in the morning and stands all day.
  let tw = 0;
  s.every((dt, gm) => {
    if ((tw -= dt) > 0 || !gm.clock) return; tw = 2;
    const h = gm.clock.hours, sup = h >= 18.4 && h < 20.75, day = h >= 7 && h < 22;
    for (const t of R.tableSpots) if (t.sp.pp) t.sp.pp.blocked = !(sup || (t.thin && day));
  });
  noticePairs(C, frontSpots(C, 4, W - 7), 5);
  endLog(C, 'househall', chairs.length + ' chairs, ' + H0.kept.length + ' kept, guests ' + guests + (home ? ', home' : '') + ', ' + (meal || (open ? 'open' : 'shut')) + ', ' + (C.tagN.members || 0) + ' at table, ' + (C.tagN.parlour || 0) + ' in the members\' room');
}

export const place = { id: 'tansy-lots-centre-house', name: 'Tansy: the house hall', order: 3, always: true, build() {} };
