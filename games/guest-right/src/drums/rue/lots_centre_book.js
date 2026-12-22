// Rue's centre.bookkitchen: the Lodgings' kitchen (content/drums/rue.md, section 5). Lodgers' rooms have no kitchens, so a
// block of Thirds cooks here at hotplates booked by the half hour. Two rows of bays facing each other, 1.6 m each: a
// plate, a sink between two, a shelf, a locker over it with a padlock of its owner's colour, a borrowed curtain under the
// worktop. Two long tables down the middle for eating standing up or sitting. The booking slate by the door, half-hour
// columns from 06:00 to 01:00 and a row a bay; the player can book a plate on it and cook there. At the far end the pot.
import { registerLot, say, note } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { shadeHex, Rng } from '../../core/util.js';
import { RUE, T, centre, shell, zone, tubeLights, walkways, mover, scatter, timer, within, found, bump, hhmm, persist } from './lots_centre_kit.js';
import { BOOK_KEEPER, BOOK_NAMES, BOOK_COOK, BOOK_ROOM } from './lots_centre_words.js';

const PADLOCK = [RUE.flower, RUE.pink, RUE.leaf, '#d06a3a', '#4a78b0', RUE.plum, '#e0e0d8', '#2a2f2e', '#7aa6a0', '#c98a2e'];
const CURTAIN = ['#c94f4f', '#e2b23a', '#5a8fbf', '#7c988e', '#b4aec0', '#d9579b', '#e07a3a', '#3e574f', '#dcd5c4', '#8c6b4c', '#6e8a3a', '#a85a8a'];
const S0 = 6, S1 = 25;            // the slate's half hours run from 06:00 to 01:00

registerLot('centre.bookkitchen', async (s, lot, plan, game, tick0) => {
  const TM = timer(tick0, s), tick = TM.tick;
  const C = centre(s, lot, plan, game), { g, W, D, info } = C, h = C.hr;
  const open = within(h, 6, 1);                              // 06:00 to 01:00
  const thu = C.dayName === 'Thursday';
  const busy = !open ? 0.05 : within(h, 17, 21) ? (thu ? 1 : 0.85) : within(h, 6.5, 9) || within(h, 22, 24.5) ? 0.55 : 0.3;
  const H = 3.2;
  await shell(C, {
    floor: ['speckle', '#b8b4aa', 'stone'], ceil: ['plaster', '#ece8e0'], H,
    wall: { mat: 'plaster', tint: C.shop.wall || '#e8e2d6' }, dado: { h: 1.0, mat: 'tile', tint: RUE.ktile }, outer: C.fin.tint || C.shop.wall,
    bay: { w: 3.0, gap: 1.0, h: 2.6 }, post: C.fin.door || RUE.leaf, lintel: C.shop.frame || RUE.deep,
    beams: null, tray: '#9a958c', baffles: null,
    fascia: { text: info.hall.toUpperCase(), sub: 'hotplates by the half hour · book on the slate', palette: C.shop.sign || [RUE.deep, RUE.white, RUE.flower] },
  }, tick);
  // ---- how many bays, in which rows
  const nTot = Math.round(24 + Math.max(0, Math.min(1, (W - 56) / 28)) * 16);
  const bA = 7, nB = Math.min(Math.floor((W - 9 - bA) / 1.6), Math.round(nTot * 0.58));
  const fA = Math.max(C.uC[1] + 1.2, 6), nF = Math.max(0, Math.min(Math.floor((W - 9 - fA) / 1.6), nTot - nB));
  const bays = [];
  for (let i = 0; i < nB; i++) bays.push({ u: bA + i * 1.6 + 0.8, q0: D - T - 0.65, q1: D - T, face: -1 });
  for (let i = 0; i < nF; i++) bays.push({ u: fA + i * 1.6 + 0.8, q0: T, q1: T + 0.65, face: 1 });
  bays.forEach((b, i) => { b.n = i + 1; b.qf = b.face < 0 ? b.q0 : b.q1; });
  // ---- the bays
  const row = async (list, salt) => {
    if (!list.length) return;
    const b0 = list[0], u0 = b0.u - 0.8, u1 = list[list.length - 1].u + 0.8, q0 = b0.q0, q1 = b0.q1, f = b0.face, wallQ = f < 0 ? q1 : q0;
    g.mat('stone', '#c9c4b8', { rough: -0.1 }); C.box(u0, 0.88, q0, u1, 0.92, q1, { bevel: 0.006 });
    g.mat('panel', '#d8d2c4'); C.box(u0, 0, f < 0 ? q0 + 0.06 : q0, u1, 0.88, f < 0 ? q1 : q1 - 0.06);
    s.flush({ tier: 's', cast: true }); C.solid(u0, 0, q0, u1, 0.92, q1);
    for (const b of list) {
      const k = b.n + salt;
      g.mat('weave', CURTAIN[(k * 5 + C.salt) % CURTAIN.length]); C.box(b.u - 0.78, 0.06, b.qf + f * 0.005 - 0.01, b.u + 0.78, 0.84, b.qf + f * 0.005 + 0.01);
      g.mat('cast', '#2c2a28'); C.box(b.u - 0.35, 0.92, (q0 + q1) / 2 - 0.2, b.u + 0.15, 0.95, (q0 + q1) / 2 + 0.2, { bevel: 0.006 });
      g.mat('cast', '#4a4644'); C.cyl(b.u - 0.2, 0.95, (q0 + q1) / 2 - 0.06, 0.09, 0.006, { segs: 10 }); C.cyl(b.u, 0.95, (q0 + q1) / 2 + 0.08, 0.07, 0.006, { segs: 10 });
      if (b.n % 2 === 1) { g.mat('brushed', '#b8b6b0', { rough: 0.2 }); C.box(b.u + 0.62, 0.8, (q0 + q1) / 2 - 0.2, b.u + 0.98, 0.925, (q0 + q1) / 2 + 0.2); C.box(b.u + 0.78, 0.92, wallQ + f * 0.06 - 0.02, b.u + 0.82, 1.25, wallQ + f * 0.06 + 0.02); C.box(b.u + 0.78, 1.21, wallQ + f * 0.22, b.u + 0.82, 1.25, wallQ + f * 0.04); g.mat('paint', '#c94f4f'); C.box(b.u + 0.7, 1.12, wallQ + f * 0.05 - 0.02, b.u + 0.74, 1.16, wallQ + f * 0.05 + 0.02); g.mat('paint', '#4a78b0'); C.box(b.u + 0.86, 1.12, wallQ + f * 0.05 - 0.02, b.u + 0.9, 1.16, wallQ + f * 0.05 + 0.02); }
      g.mat('wood', '#b98a5a'); C.box(b.u - 0.76, 1.5, wallQ + f * 0.3, b.u + 0.76, 1.53, wallQ);
      g.mat('panel', k % 3 === 0 ? '#c9c2b0' : '#dcd5c4'); C.box(b.u - 0.74, 1.72, wallQ + f * 0.36, b.u + 0.74, 2.3, wallQ, { bevel: 0.008 });
      g.mat('paper', '#f2ecd8'); C.box(b.u - 0.12, 2.12, wallQ + f * 0.365 - 0.004, b.u + 0.12, 2.22, wallQ + f * 0.365 + 0.004);
      g.mat('paint', PADLOCK[(k * 7 + C.salt) % PADLOCK.length], { rough: -0.2 }); C.box(b.u + 0.5, 1.8, wallQ + f * 0.38 - 0.02, b.u + 0.56, 1.88, wallQ + f * 0.38 + 0.02);
      if (b.n % 4 === 0) s.flush({ tier: 's', cast: true });
    }
    s.flush({ tier: 's', cast: true });
    // pans, jars and tins on the shelves and worktops
    for (const b of list) {
      const k = b.n + salt;
      if (k % 2 === 0) C.prop('crock', b.u - 0.45, 1.53, wallQ + f * 0.15, k, { glaze: CURTAIN[k % CURTAIN.length], r: 0.08, h: 0.16 }, { noCollide: true });
      if (k % 3 === 0) C.prop('lots-halls.pot', b.u - 0.2, 0.95, (q0 + q1) / 2 - 0.06, k, { r: 0.14 }, { noCollide: true });
      if (k % 5 === 1) C.prop('lots-halls.jug', b.u + 0.35, 0.92, (q0 + q1) / 2, 0, { glaze: '#e9e2d0' }, { noCollide: true });
    }
    await tick();
  };
  await row(bays.filter((b) => b.face < 0), 0);
  await row(bays.filter((b) => b.face > 0), 3);
  return bookRest(C, { bays, nB, nF, open, busy, thu, H, TM, tick });
});

// The slate, the tables, the pot, the light, the people, and booking a plate.
async function bookRest(C, R) {
  const { g, s, W, D, info, game } = C, { bays, open, busy, thu, H, TM, tick } = R;
  const nb = bays.length, cols = (S1 - S0) * 2;
  // ---- the booking slate on the end wall by the door: a grid, a row a bay, a column a half hour, chalked bookings
  const sq0 = 3.0, sq1 = 10.2, sy0 = 0.85, sy1 = 2.55, lab = 0.45, cw = (sq1 - sq0 - lab) / cols, rh = (sy1 - sy0 - 0.25) / nb;
  const cell = (bay, c) => [sq0 + lab + c * cw, sy1 - 0.25 - bay * rh];            // the cell's corner (q, y top)
  g.mat('slate', RUE.board); C.box(T, sy0, sq0, T + 0.035, sy1, sq1, { bevel: 0.006 });
  g.mat('wood', RUE.fallow); C.box(T, sy0 - 0.06, sq0 - 0.05, T + 0.07, sy0, sq1 + 0.05); C.box(T, sy1, sq0 - 0.05, T + 0.07, sy1 + 0.05, sq1 + 0.05);
  s.flush({ tier: 's' });
  g.mat('paint', RUE.chalk, { emissive: 0.08 });
  for (let c = 0; c <= cols; c += 2) { const q = sq0 + lab + c * cw; C.box(T + 0.036, sy0 + 0.05, q - 0.003, T + 0.04, sy1 - 0.2, q + 0.003); }
  for (let b = 0; b <= nb; b += 4) { const y = sy1 - 0.25 - b * rh; C.box(T + 0.036, y - 0.002, sq0 + 0.05, T + 0.04, y + 0.002, sq1 - 0.05); }
  // seeded bookings: busy at breakfast and from five to nine, and on Thursday more
  const Rb = new Rng(((info.seed >>> 0) ^ 0xb00c) >>> 0), taken = new Set();
  for (let b = 0; b < nb; b++) for (let c = 0; c < cols; c++) {
    const hh = S0 + c / 2, p = within(hh, 17, 21) ? (thu ? 0.85 : 0.65) : within(hh, 6.5, 9) ? 0.4 : within(hh, 21, 24.5) ? 0.35 : 0.14;
    if (Rb.next() < p) { taken.add(b * 100 + c); const [q, y] = cell(b, c); C.box(T + 0.036, y - rh * 0.8, q + cw * 0.12, T + 0.041, y - rh * 0.2, q + cw * 0.88); }
  }
  s.flush({ tier: 'd' });
  C.sign({ kind: 'chalk', title: 'BOOKING SLATE', lines: ['half hours, 06:00 to 01:00 · a row a bay', '0.06 and the meter · your pan, your scrub'] }, T + 0.045, sy1 + 0.35, (sq0 + sq1) / 2, [1, 0], { w: 2.4, h: 0.5 });
  // the player's booking: four half hours from now, on a plate this block keeps for guests
  const myBay = Math.min(nb - 1, Math.max(0, Math.floor(nb * 0.3) + (info.seed % 5)));
  const c0 = Math.max(0, Math.min(cols - 4, Math.ceil((((C.hr - S0) % 24) + 24) % 24 * 2))), slots = [0, 1, 2, 3].map((i) => c0 + i);
  const key = 'rue-book:' + info.key, had = game.flags ? game.flags[key] : null, mine = had && had.day === C.day ? had : null;
  const marks = slots.map((c) => { const [q, y] = cell(myBay, c); return mover(C, T + 0.05, y, q, (Hh) => { Hh.G.mat('paint', RUE.flower, { emissive: 0.5 }); Hh.box(T + 0.037, y - rh * 0.9, q + cw * 0.05, T + 0.043, y - rh * 0.1, q + cw * 0.95); }, { hidden: !(mine && mine.c === c), radius: 0.5 }); });
  const b = bays[myBay];
  const glow = mover(C, b.u - 0.2, 0.96, (b.q0 + b.q1) / 2, (Hh) => { Hh.G.mat('glaze', '#ff7a3a', { emissive: 2.2, lamp: true }); Hh.cyl(b.u - 0.2, 0.955, (b.q0 + b.q1) / 2 - 0.06, 0.085, 0.004, { segs: 12 }); Hh.cyl(b.u, 0.955, (b.q0 + b.q1) / 2 + 0.08, 0.065, 0.004, { segs: 12 }); }, { hidden: !mine, radius: 0.6 });
  await tick();
  // ---- two long tables down the middle, with stools and benches; pans and lidded bowls on them
  const tu0 = Math.max(C.uC[1] + 2, 8), tu1 = W - 7, tabs = [];
  for (const q of [5.3, 8.2]) for (let u = tu0; u + 3 <= tu1; u += 6.4) {
    const ue = Math.min(u + 5.6, tu1); tabs.push({ u: (u + ue) / 2, q, len: ue - u });
    g.mat('wood', '#c9b48a', { rough: -0.05 }); C.box(u, 0.74, q - 0.45, ue, 0.78, q + 0.45, { bevel: 0.01 });
    g.mat('cast', RUE.grey); for (const uu of [u + 0.3, ue - 0.3]) C.box(uu - 0.04, 0, q - 0.38, uu + 0.04, 0.74, q + 0.38);
    s.flush({ tier: 's', cast: true }); C.solid(u, 0, q - 0.45, ue, 0.78, q + 0.45);
    for (const sd of [-1, 1]) C.prop('lots-halls.bench', (u + ue) / 2, 0, q + sd * 0.8, sd < 0 ? 0 : Math.PI, { len: ue - u - 0.4, wood: '#8c6b4c' }, { noSpots: true });
    for (let k = 0; k < 3; k++) if (C.r.next() < busy + 0.2) C.prop(k % 2 ? 'lots-halls.pot' : 'lots-halls.bowl', u + 1 + k * 1.7, 0.78, q + (k % 2 ? 0.15 : -0.12), k, k % 2 ? { r: 0.13 } : { glaze: '#e9e2d0', lid: CURTAIN[(k * 3 + C.salt) % CURTAIN.length] }, { noCollide: true });
  }
  await tick();
  // ---- the pot at the far end: a big lidded pot on the loop, an honesty tin, a stack of bowls
  const pu = W - 2.2, pq = 6.7;
  g.mat('panel', RUE.deep); C.box(pu - 0.6, 0, pq - 0.6, pu + 0.6, 0.7, pq + 0.6, { bevel: 0.01 }); s.flush({ tier: 's', cast: true }); C.solid(pu - 0.6, 0, pq - 0.6, pu + 0.6, 0.7, pq + 0.6);
  g.mat('brushed', '#b4aea4', { rough: 0.25 }); C.lathe(pu, pq, [[0.0, 0.7], [0.36, 0.7], [0.4, 0.74], [0.4, 1.18], [0.42, 1.2]], { segs: 18 });
  g.mat('brushed', '#a8a298'); C.lathe(pu, pq, [[0.43, 1.2], [0.38, 1.26], [0.12, 1.32], [0.05, 1.38], [0, 1.4]], { segs: 18 });
  g.mat('cast', '#3a3836'); C.box(pu - 0.05, 1.37, pq - 0.012, pu + 0.05, 1.42, pq + 0.012);
  g.mat('brushed', '#c9a050'); C.cyl(pu - 0.35, 0.7, pq + 0.48, 0.06, 0.1, { segs: 10 });
  s.flush({ tier: 'd', cast: true });
  C.prop('lots-halls.stack', pu + 0.35, 0.7, pq - 0.42, 0, { n: 10, glaze: '#e9e2d0', r: 0.1 }, { noCollide: true });
  C.sign({ kind: 'chalk', title: 'THE POT', lines: ['whatever is left · 0.10 in the tin', 'honesty, not charity'] }, W - T - 0.02, 1.75, pq, [-1, 0], { w: 1.3, h: 0.55 });
  // the tap card over the sinks nearest the door (a card on a peg, not a sign: three signs are enough)
  const sinkB = bays.find((x) => x.n % 2 === 1 && x.face < 0) || bays[0];
  g.mat('paper', '#f4eedc', { emissive: 0.05 }); C.box(sinkB.u + 0.62, 1.3, sinkB.q1 - 0.012, sinkB.u + 0.98, 1.46, sinkB.q1 - 0.006); s.flush({ tier: 'd' });
  await tick();
  // ---- the light: battens over both rows of bays and down the middle, the room's glow
  const K = 3500, lit = open ? 2.4 : 0.7, back = bays.filter((x) => x.face < 0), front = bays.filter((x) => x.face > 0);
  if (back.length) tubeLights(C, [[back[0].u - 0.8, back[back.length - 1].u + 0.8, D - 1.1]], { color: warm(K), power: lit, range: 4.5, seg: 22, y: 2.45, fixture: 3.2 });
  if (front.length) tubeLights(C, [[front[0].u - 0.8, front[front.length - 1].u + 0.8, 1.1]], { color: warm(K), power: lit, range: 4.5, seg: 22, y: 2.45, fixture: 3.2 });
  tubeLights(C, [[2, W - 2, 6.75]], { color: warm(K - 300), power: lit * 0.7, range: 6, seg: 30, y: 2.7, fixture: 4.8 });
  C.glowBox(0, 0, 0, W, H, D, { sky: '#f2eee6', ground: '#b8b4aa', power: open ? 0.15 : 0.06 });
  // ---- people: lodgers cooking in pairs, the keeper by the slate, someone scrubbing, people eating standing up
  C.spot('work', 1.3, 0, 6.6, -Math.PI / 2, { tags: ['write', 'keeper'] });
  if (open) {
    for (const x of bays) { const r = C.r.next(); if (r < busy * 0.55 && x !== b) { C.spot('work', x.u - 0.1, 0, x.qf + x.face * 0.5, x.face < 0 ? 0 : Math.PI, { tags: ['cook', 'kitchen'] }); if (r < busy * 0.25) C.spot('chat', x.u + 0.55, 0, x.qf + x.face * 0.7, x.face < 0 ? 0 : Math.PI, { tags: ['cook'] }); } }
    C.spot('work', sinkB.u + 0.8, 0, sinkB.qf - 0.5, 0, { tags: ['wash', 'kitchen'] });
    for (const t of tabs) for (const sd of [-1, 1]) for (let i = 0; i < Math.floor(t.len / 0.7); i++) if (C.r.next() < busy * 0.45) C.spot('sit', t.u - t.len / 2 + 0.4 + i * 0.7, 0.45, t.q + sd * 0.8, sd < 0 ? 0 : Math.PI, { tags: ['eat'] });
    for (let i = 0; i < 4; i++) if (C.r.next() < busy) C.spot('stand', W - 4.4, 0, 5.4 + i * 0.9, Math.PI / 2, { tags: ['eat', 'chat'] });
  }
  const extra = [[[1.4, 6.75], [W - 1.4, 6.75]], [[1.4, D - 1.5], [W - 3.4, D - 1.5]], [[C.uC[1] + 0.5, 1.5], [W - 3.4, 1.5]], [[W - 3.4, 1.5], [W - 3.4, D - 1.5]]];
  for (let u = tu0 - 0.8; u < tu1; u += 6.4) extra.push([[u, 1.5], [u, D - 1.5]]);
  walkways(C, 2.2, extra);
  zone(C, 0, W, { place: 'rue-bookkitchen', sub: info.name + ' · the book kitchen', bed: 'hall', reverb: 'ring', env: { exposure: 1.02, warmth: 0.12, bloom: 0.05 } });
  if (open) {
    C.loop('murmur', W * 0.45, 1.2, 6.7, { vol: 0.15 + busy * 0.3, radius: 24, param: busy });
    C.loop('steam', W * 0.4, 1.2, D - 1.0, { vol: 0.12 + busy * 0.15, radius: 14 });
    scatter(C, { names: ['pour', 'lid-down', 'lid-up', 'laugh', 'chop', 'cutlery'], every: [1.4, 4], vol: 0.26, near: 16, at: () => { const x = bays[Math.floor(Math.random() * bays.length)]; return [x.u, 1.0, x.qf]; } });
  }
  bookUse(C, Object.assign({}, R, { b, myBay, slots, marks, glow, key, mine, taken, sinkB, pu, pq, cell }));
  TM.log('bookkitchen', { region: C.rid, W: Math.round(W), bays: nb, open, busy });
}

// Book a plate, cook at it, the tap card, the pot, the keeper, the room.
function bookUse(C, R) {
  const { info } = C, { bays, open, b, myBay, slots, marks, glow, key, taken, sinkB, pu, pq } = R;
  const who = (bay, c) => BOOK_NAMES[(bay * 7 + c * 3 + (info.seed % 13)) % BOOK_NAMES.length];
  let mine = R.mine;
  C.interact({ u: 1.1, q: 6.6, y: 1.6, radius: 2.2, prompt: 'Read the booking slate', onUse: async (gm) => {
    const bay = Math.min(bays.length - 1, 13), row = [0, 1, 2, 3, 4].map((i) => { const c = Math.max(0, Math.min((S1 - S0) * 2 - 1, (12 + i))) ; const hh = S0 + c / 2; return hhmm(hh) + ' ' + (taken.has(bay * 100 + c) ? who(bay, c) + (i === 1 && who(bay, c) === who(bay, c - 1) ? ' (long story)' : '') : 'free'); });
    const L = ['Bay ' + (bay + 1) + ' · ' + row.join(' · ') + '.'];
    if (mine) L.push('Your own name is on bay ' + b.n + ' at ' + hhmm(S0 + mine.c / 2) + ', in yellow chalk.');
    await say(gm, 'The booking slate', L);
    if (mine || !open || !gm.ui || !gm.ui.choose) return;
    const free = slots.filter((c) => !taken.has(myBay * 100 + c));
    if (!free.length) return say(gm, 'The keeper', ['Booked solid on the guests\' plate tonight. Try the pot. Or tomorrow, early.']);
    const v = await gm.ui.choose('The keeper', 'Bay ' + b.n + ' is the guests\' plate. Book a half hour? 0.06 and the meter.', free.map((c) => ({ label: hhmm(S0 + c / 2) + ' to ' + hhmm(S0 + c / 2 + 0.5), value: c + 1 })).concat([{ label: 'Not now', value: 0 }]));
    if (!v) return;
    if (gm.wallet && !gm.wallet.spend(0.06, 'A half hour at a hotplate')) return say(gm, 'The keeper', ['Six hundredths and you are short. The pot at the far end is a tenth, and you can owe the tin.']);
    const c = v - 1; mine = { c, day: C.day, bay: b.n }; gm.flags[key] = mine; persist(gm);
    marks[slots.indexOf(c)].hide(false); glow.hide(false);
    C.sfx(gm, 'chalk', 0.4, 1.5, 6.6, { vol: 0.6 });
    note(gm, 'Bay ' + b.n + ' booked at ' + info.hall + ', ' + hhmm(S0 + c / 2) + '. 0.06 kWh.', 'spend');
    await say(gm, 'The keeper', ['Bay ' + b.n + ', ' + hhmm(S0 + c / 2) + '. Your name in yellow, so I know you are a guest and forgive you more.', 'Half an hour means half an hour. Ask Corin.']);
  } });
  C.interact({ u: b.u, q: b.qf + b.face * 0.5, y: 1.0, radius: 1.0, prompt: 'Cook at bay ' + b.n, onUse: async (gm) => {
    if (!mine) return say(gm, 'Bay ' + b.n, ['A card on the locker: "Guests\' plate. Book on the slate by the door, 0.06 and the meter."']);
    if (gm.wallet && !gm.wallet.spend(0.04, 'The meter at bay ' + b.n)) return say(gm, 'Bay ' + b.n, ['The meter wants 0.04 and you have not got it. The plate stays cold.']);
    C.sfx(gm, 'pour', b.u + 0.8, 1.0, b.qf, { vol: 0.5 }); bump(gm, 'rue-book-cooked');
    await say(gm, 'Bay ' + b.n, [C.pick(101 + (gm.flags['rue-book-cooked'] || 0), BOOK_COOK), 'The meter clicks over: 0.04 for the boil and the pan, from the warm tap.']);
    found(gm, 'warm-tap');
  } });
  C.interact({ u: sinkB.u + 0.8, q: sinkB.qf - 0.5, y: 1.35, radius: 1.0, prompt: 'Read the tap card', onUse: async (gm) => { await say(gm, 'The tap card', ['Fill from the warm tap. A litre boiled from it costs 0.045. From cold, 0.093.', 'Somebody has added in pencil: "The cold is for washing up and for showing off."']); found(gm, 'warm-tap'); } });
  C.interact({ u: pu - 0.9, q: pq, y: 1.1, radius: 1.4, prompt: open ? 'A bowl from the pot (0.10)' : 'Look in the pot', onUse: async (gm) => {
    if (!open) return say(gm, 'The pot', ['The pot is lidded and warm on the loop even now. The tin is chained to the stand.']);
    if (gm.wallet && !gm.wallet.spend(0.10, 'A bowl from the pot')) return say(gm, 'The pot', ['The tin says honesty, not charity. You owe it a tenth, and it knows.']);
    C.sfx(gm, 'ladle', pu, 1.2, pq, { vol: 0.5 }); C.sfx(gm, 'coin', pu - 0.35, 0.8, pq + 0.48, { vol: 0.4 });
    return say(gm, 'The pot', [C.F('{Dish}. {line}'), 'The lid goes back on before you have taken a step.']);
  } });
  C.interact({ u: 1.9, q: 6.6, y: 1.2, radius: 1.2, kind: 'talk', prompt: 'Talk to the keeper', onUse: (gm) => say(gm, 'The keeper', [C.pick(103 + Math.floor(performance.now() / 4000), BOOK_KEEPER)]) });
  C.interact({ u: C.W * 0.5, q: 6.75, y: 1.0, radius: 2.0, priority: -0.3, prompt: 'Listen to the room', onUse: (gm) => say(gm, info.hall, [C.pick(105 + Math.floor(performance.now() / 4000), BOOK_ROOM)]) });
}

export const place = { id: 'rue-lots-centre-book', name: 'Rue: the book kitchen', order: 3, always: true, build() {} };
