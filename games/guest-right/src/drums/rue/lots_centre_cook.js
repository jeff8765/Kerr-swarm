// Rue's centre.cookhouse: the blight menu cooked to order at a price (content/drums/rue.md, section 5). The back wall is
// two lines of griddles and fryers under one hood; a long counter in front with the chalked fry board and the cashier's
// meter slate; standing shelves along the front; stools; bays of small tables of four. The Kitchens keep it open 09:00 to
// 21:00 and bright; the Shifts keep it on night hours, 21:00 to 09:00, slate and plum with a pink sign at night, and shut
// by day with the stools up. The fryers start from the 65 degree loop, so it fries in batches at ten past and twenty to.
import { registerLot, say, note } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { shadeHex } from '../../core/util.js';
import { RUE, T, centre, shell, zone, tubeLights, walkways, mover, scatter, timer, within, found, custom, bump, tally, hhmm } from './lots_centre_kit.js';
import { COOK_MENU_DAY, COOK_MENU_NIGHT, COOK_LINES, COOK_FRY, COOK_SHUT, COOK_TABLE } from './lots_centre_words.js';

const GLAZE = ['#e9e2d0', '#cfc8b6', '#a9b8a8', '#dcd5c4', '#b8b0a0'];
const LIDS = [RUE.cream, RUE.leaf, RUE.white, RUE.flower, RUE.deep, '#c9c2b0'];

registerLot('centre.cookhouse', async (s, lot, plan, game, tick0) => {
  const TM = timer(tick0, s), tick = TM.tick;
  const C = centre(s, lot, plan, game), { g, W, D, info } = C, h = C.hr;
  const night = C.rid === 'shifts', rid = night ? 'shifts' : 'kitchens';
  const open = night ? within(h, 21, 9) : within(h, 9, 21);
  const peak = night ? (within(h, 22, 23.5) || within(h, 4, 6.5)) : (within(h, 12, 14) || within(h, 18, 20));
  const busy = !open ? 0 : peak ? 0.9 : 0.45;
  const dark = night ? '#3a3f48' : RUE.deep, tile = night ? '#5c6570' : RUE.ktile, H = 3.4;
  const qC0 = D - 5.4, qC1 = D - 4.7, qI0 = D - 3.3, qI1 = D - 2.5, qB0 = D - T - 0.85;
  const uL0 = Math.max(C.uC[1] - 12, 7), uL1 = Math.min(W - 6, uL0 + Math.min(30, W - 20));
  await shell(C, {
    floor: [night ? 'deckplate' : 'tile', night ? '#6a6f76' : '#c9cfc4', night ? 'metal' : 'tile'], ceil: ['paint', night ? '#d8d6d2' : '#f2f0ea'], H,
    wall: { mat: 'tile', tint: tile }, dado: { h: 1.2, mat: 'tile', tint: night ? RUE.plum : RUE.deep }, outer: C.fin.tint || C.shop.wall,
    bay: { w: 3.0, gap: 1.0, h: 2.6 }, post: night ? '#4a4f58' : RUE.deep, lintel: night ? RUE.plum : RUE.deep,
    beams: null, tray: '#9a958c', baffles: night ? [RUE.slate, RUE.plum] : null,
    fascia: { text: info.hall.toUpperCase(), sub: night ? 'broth all night · 21:00 to 09:00' : 'the blight menu · 09:00 to 21:00 · we fry once', palette: night ? [RUE.plum, RUE.pink, RUE.lilac] : [RUE.deep, RUE.white, RUE.flower], glow: night && open ? 1.6 : 0.7 },
  }, tick);

  // ---- the back line against the wall: griddles and fryers turn about, 1.2 m a unit
  const units = [];
  const lineRow = (q0, q1, face, salt) => {
    g.mat('brushed', '#b9b7b2', { rough: 0.3 }); C.box(uL0, 0, q0, uL1, 0.86, q1, { aoBottom: 0.5 });
    g.mat('panel', shadeHex(dark, 1.1)); C.box(uL0 + 0.02, 0.1, face > 0 ? q1 : q0 - 0.005, uL1 - 0.02, 0.8, face > 0 ? q1 + 0.005 : q0);
    let k = 0;
    for (let u = uL0 + 0.1; u + 1.1 <= uL1; u += 1.2, k++) {
      const fry = (k + salt) % 3 === 1;
      if (fry) { g.mat('cast', '#2c2a28'); C.box(u + 0.1, 0.86, q0 + 0.12, u + 1.0, 0.9, q1 - 0.12); g.mat('glaze', '#c89a3a', { emissive: open ? 0.25 : 0 }); C.box(u + 0.16, 0.885, q0 + 0.18, u + 0.94, 0.895, q1 - 0.18); }
      else { g.mat('cast', '#3a3836', { rough: -0.2 }); C.box(u + 0.04, 0.86, q0 + 0.06, u + 1.06, 0.92, q1 - 0.06, { bevel: 0.01 }); }
      g.mat('brushed', '#8d8a85'); for (const du of [0.25, 0.55, 0.85]) C.cyl(u + du, 0.55, face > 0 ? q1 + 0.03 : q0 - 0.03, 0.03, 0.04, { axis: 'z', segs: 8 });
      units.push({ u: u + 0.55, q: (q0 + q1) / 2, fry, face });
    }
    s.flush({ tier: 's', cast: true }); C.solid(uL0, 0, q0, uL1, 0.92, q1);
  };
  lineRow(qB0, D - T, -1, C.salt);
  lineRow(qI0, qI1, 1, C.salt + 1);
  // the hood over both lines, lit underneath
  g.mat('brushed', '#c4c2bd', { rough: 0.2 }); C.box(uL0 - 0.3, 2.35, qI0 - 0.25, uL1 + 0.3, 2.95, D - T, { bevel: 0.02 }); C.box(uL0 - 0.3, 2.95, D - 1.2, uL1 + 0.3, H, D - T);
  g.mat('diffuser', '#fff2dc', { emissive: open ? 3.2 : 0.2, lamp: true }); for (let u = uL0 + 0.6; u < uL1 - 1; u += 3.2) for (const q of [qI0 + 0.4, D - 1.2]) C.box(u, 2.345, q - 0.15, u + 2.4, 2.35, q + 0.15, { faces: 'y' });
  s.flush({ tier: 's', cast: true });
  await tick();
  // fry baskets over the fryers: up between fries, down in the oil at ten past and twenty to
  const fryers = units.filter((x) => x.fry);
  const basket = fryers.length ? mover(C, fryers[0].u, 1.1, fryers[0].q, (Hh) => {
    Hh.G.mat('grille', '#a8a49c');
    for (const f of fryers) for (const dq of [-0.16, 0.16]) { Hh.box(f.u - 0.18, 1.0, f.q + dq - 0.13, f.u + 0.18, 1.18, f.q + dq + 0.13); Hh.G.mat('cast', '#2a2826'); Hh.box(f.u - 0.02, 1.18, f.q + dq - 0.02 + f.face * 0.2, f.u + 0.02, 1.21, f.q + dq + 0.02 + f.face * 0.38); Hh.G.mat('grille', '#a8a49c'); }
  }, { radius: Math.abs(uL1 - uL0) / 2 + 2, far: 50 }) : null;
  let joined = 0;
  if (basket) s.every((dt, gm) => {
    const ck = gm && gm.clock; if (!ck) return;
    const m = (ck.hours * 60) % 60, inFry = open && ((m >= 10 && m < 14) || (m >= 40 && m < 44));
    if (joined > 0) joined -= dt;
    const down = inFry || joined > 0; basket.lift(down ? -0.2 : 0);
  });

  // ---- the counter: panelled front, a steel top, the till end with the meter slate, a flap for the runner
  g.mat('panel', dark); C.box(uL0, 0, qC0, uL1 - 1.0, 1.0, qC1, { aoBottom: 0.6 });
  g.mat('tile', night ? RUE.slate : RUE.ktile); C.box(uL0, 0.12, qC0 - 0.005, uL1 - 1.0, 0.92, qC0);
  g.mat('brushed', RUE.steel, { rough: 0.25 }); C.box(uL0 - 0.05, 1.0, qC0 - 0.08, uL1 - 0.95, 1.04, qC1 + 0.05, { bevel: 0.008 });
  g.mat('wood', RUE.fallow); C.box(uL1 - 0.95, 0.98, qC0, uL1 - 0.1, 1.02, qC1);
  s.flush({ tier: 's', cast: true }); C.solid(uL0, 0, qC0 - 0.08, uL1 - 0.95, 1.04, qC1 + 0.05);
  // lidded bowls waiting on the pass, a lid tower at either end, the till and the meter slate
  if (open) for (let k = 0; k < 10; k++) C.prop('lots-halls.bowl', uL0 + 1.2 + k * (uL1 - uL0 - 3) / 9, 1.04, (qC0 + qC1) / 2 + (k % 2 ? 0.1 : -0.1), k, { glaze: GLAZE[k % 5], lid: LIDS[(k + C.salt) % 6] }, { noCollide: true });
  for (const u of [uL0 + 0.3, uL1 - 1.4]) C.prop('lots-halls.stack', u, 1.04, (qC0 + qC1) / 2, 0, { n: 12, glaze: night ? RUE.lilac : RUE.cream, r: 0.13 }, { noCollide: true });
  g.mat('slate', RUE.board); C.box(uL0 + 0.6, 1.04, qC0 + 0.12, uL0 + 1.0, 1.32, qC0 + 0.16); g.mat('cast', '#3a3836'); C.box(uL0 + 1.1, 1.04, qC0 + 0.15, uL0 + 1.5, 1.2, qC0 + 0.45);
  s.flush({ tier: 'd' });
  if (!open) {
    // the grille is down along the counter
    g.mat('grille', night ? '#4a4f58' : '#8a8f88'); C.box(uL0 - 0.3, 0, qC0 - 0.2, uL1 + 0.3, 2.4, qC0 - 0.17);
    g.mat('paint', dark); C.box(uL0 - 0.35, 2.4, qC0 - 0.25, uL1 + 0.35, 2.6, qC0 - 0.1); s.flush({ tier: 's' });
    C.solid(uL0 - 0.3, 0, qC0 - 0.2, uL1 + 0.3, 2.4, qC0 - 0.17);
  }
  // the boards on the hood front: the fry board, the menu, and the kays slate (in the Shifts, a pink night sign instead)
  const hoodFace = qI0 - 0.26;
  C.sign({ kind: 'chalk', title: 'NEXT FRY', lines: ['at ten past and twenty to', 'Join it, or wait for the next', 'We fry once for everybody'] }, uL0 + 3.2, 2.62, hoodFace, [0, -1], { w: 2.2, h: 0.55 });
  const menu = night ? COOK_MENU_NIGHT : COOK_MENU_DAY;
  C.sign({ kind: 'board', title: night ? 'BROTH ALL NIGHT' : 'BLIGHT MENU', lines: menu.map((x) => x[0] + '|' + x[1].toFixed(2)).concat([night ? 'Lids on, even at four|' : 'We keep this menu at par|']), palette: night ? [RUE.board, RUE.chalk, RUE.pink] : [RUE.deep, RUE.white, RUE.flower] }, (uL0 + uL1) / 2, 2.62, hoodFace, [0, -1], { w: 2.6, h: 0.58 });
  if (night) C.sign({ kind: 'letters', text: 'BROTH', font: 'script', palette: [RUE.plum, RUE.pink] }, Math.min(W - 3, C.uC[1] + 4), 2.3, T + 0.03, [0, 1], { w: 1.8, h: 0.5, glow: open ? 2.4 : 0.2 });
  else C.sign({ kind: 'chalk', title: 'THE KAYS', lines: ['Oil from the 65 degree loop', 'to frying: 0.064 a kilo', 'From cold: 0.088', 'So we start warm'] }, uL1 - 3.0, 2.62, hoodFace, [0, -1], { w: 1.6, h: 0.55 });
  await tick();
  return cookRest(C, { rid, night, open, busy, peak, uL0, uL1, qC0, qC1, qI0, qI1, units, basket, H, TM, tick, menu, setJoin: (t) => { joined = t; } });
});

// The front of the room, the far end, the light, the people and everything to use.
async function cookRest(C, R) {
  const { g, s, W, D, info } = C, { rid, night, open, busy, uL0, uL1, qC0, qI0, units, basket, H, TM, tick, menu } = R;
  const seats = [], tables = [];
  // ---- standing shelves along the front wall beyond the court bays, with stools (up on the shelf when shut)
  const sh0 = C.uC[1] + 0.8, sh1 = W - 1.2;
  if (sh1 - sh0 > 3) {
    g.mat('wood', night ? '#5a5048' : RUE.fallow); C.box(sh0, 1.05, T, sh1, 1.09, T + 0.38, { bevel: 0.006 });
    g.mat('cast', RUE.grey); for (let u = sh0 + 0.4; u < sh1; u += 2.2) C.box(u - 0.02, 0.8, T, u + 0.02, 1.05, T + 0.3);
    s.flush({ tier: 's', cast: true });
    for (let u = sh0 + 0.6, k = 0; u < sh1 - 0.3; u += 0.9, k++) {
      if (open) { C.prop('lots-halls.stool', u, 0, T + 0.75, 0, { wood: night ? RUE.plum : RUE.deep }, { noSpots: true }); if (C.r.next() < busy * 0.8) C.spot('stand', u, 0, T + 0.6, Math.PI, { tags: ['eat', 'cook'] }); }
      else if (k % 2 === 0) { g.mat('paint', night ? RUE.plum : RUE.deep); C.box(u - 0.17, 1.09, T + 0.05, u + 0.17, 1.12, T + 0.36); for (const a of [-0.13, 0.13]) for (const b of [0.09, 0.32]) C.box(u + a - 0.015, 1.12, T + b - 0.015, u + a + 0.015, 1.75, T + b + 0.015); }
    }
    s.flush({ tier: 'd', cast: true });
  }
  // ---- small tables of four, two rows, three bays of them
  const bayU = [[2.2, Math.min(uL0 + 6, W * 0.4)], [Math.min(uL0 + 9, W * 0.45), Math.min(uL1, W - 14)], [Math.max(uL1 + 1, W - 12), W - 2.2]];
  for (const [ua, ub] of bayU) {
    if (ub - ua < 2.4) continue;
    const n = Math.max(1, Math.floor((ub - ua) / 2.7));
    for (let i = 0; i < n; i++) for (const q of [3.5, 6.0]) {
      const u = ua + (ub - ua) * (i + 0.5) / n; tables.push({ u, q });
      C.prop('table', u, 0, q, 0, { w: 0.9, d: 0.9, h: 0.74, wood: night ? '#4a4540' : '#6b5a48', top: night ? '#5c6570' : '#e2e7da' });
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2, cu = u + Math.sin(a) * 0.62, cq = q + Math.cos(a) * 0.62;
        if (open) { C.prop('lots-halls.chair', cu, 0, cq, a + Math.PI, { wood: night ? '#3a3f48' : RUE.deep }, { noSpots: true }); seats.push({ u: cu, q: cq, a: a + Math.PI }); }
      }
      if (!open) { g.mat('paint', night ? '#3a3f48' : RUE.deep); for (const dq of [-0.22, 0.22]) { C.box(u - 0.2, 0.74, q + dq - 0.2, u + 0.2, 0.77, q + dq + 0.2); for (const a of [-0.17, 0.17]) for (const b of [-0.17, 0.17]) C.box(u + a - 0.015, 0.77, q + dq + b - 0.015, u + a + 0.015, 1.2, q + dq + b + 0.015); } }
      else if (C.r.next() < busy) C.prop('lots-halls.bowl', u + 0.15, 0.74, q - 0.1, i, { glaze: GLAZE[i % 5], lid: LIDS[(i + 3) % 6] }, { noCollide: true });
    }
    await tick();
  }
  s.flush({ tier: 's', cast: true });
  // ---- the far end, past the lines: sacks of starch, crates of greens under a cloth, lid towers, the cook's stool
  const fe = W - T;
  for (let k = 0; k < 5; k++) C.prop('kitchen.sack', fe - 0.45, 0, D - 1.0 - k * 0.65, k * 0.7, {});
  for (let k = 0; k < 3; k++) C.prop('crate', fe - 1.3 - k * 0.75, 0, D - 0.65, 0, { w: 0.6, h: 0.4, d: 0.42, wood: '#b08d5e' }, { noCollide: true });
  g.mat('weave', RUE.leaf); C.box(fe - 3.55, 0.4, D - 0.9, fe - 1.0, 0.43, D - 0.4); s.flush({ tier: 'd' });
  for (let k = 0; k < 3; k++) C.prop('lots-halls.stack', fe - 4.2 - k * 0.4, 0, D - 0.5, 0, { n: 14 + k * 3, glaze: LIDS[k], r: 0.14 }, { noCollide: true });
  C.prop('lots-halls.stool', fe - 5.4, 0, D - 0.7, 0, { wood: RUE.fallow });
  await tick();

  // ---- the light: the hood's own, the room's rows, the glow; the pink sign's spill in the Shifts at night
  const lit = !open ? 1.1 : night ? 2.2 : 3.0, K = night ? 3400 : 3300;
  tubeLights(C, [[uL0, uL1, D - 1.9]], { color: warm(K + 400), power: open ? 2.6 : 0.3, range: 4.5, seg: 16, y: 2.3 });
  tubeLights(C, [[1.5, W - 1.5, 4.8]], { color: warm(K), power: lit * 0.8, range: 6, seg: 28, y: 2.75, fixture: 3.6 });
  C.glowBox(0, 0, 0, W, H, D, { sky: night ? '#e2dae6' : '#f4f2ea', ground: night ? '#5c6570' : '#c9cfc4', power: open ? 0.16 : 0.09 });
  if (night && open) C.light({ at: [Math.min(W - 3, C.uC[1] + 4), 2.0, 0.6], type: 'point', color: RUE.pink, power: 2.2, range: 4, lamp: true, clip: C.clip });
  // ---- people: three cooks and a runner, the cashier, customers at the counter, the tables
  const ac = (uL0 + uL1) / 2;
  C.spot('counter', uL0 + 1.3, 0, qC0 + 0.95, Math.PI, { tags: ['cook', 'till'] });
  if (open) {
    for (let k = 0; k < 3; k++) { const x = units[Math.floor((k + 0.5) * units.length / 6)] || { u: ac }; C.spot('work', x.u, 0, D - 1.75, k === 1 ? Math.PI : 0, { tags: ['cook', 'kitchen'] }); }
    C.spot('work', ac + 2, 0, (qC0 + qI0) / 2 + 0.35, Math.PI, { tags: ['serve', 'kitchen'] });
    for (let k = 0; k < 3; k++) C.spot('customer', uL0 + 2.5 + k * 3.2, 0, qC0 - 0.55, 0, { tags: ['cook'] });
    for (let k = 0; k < 4; k++) C.spot('queue', uL0 + 1.2, 0, qC0 - 0.6 - k * 0.7, 0, { tags: ['cook'] });
    for (const x of seats) if (C.r.next() < busy * 0.85) C.spot('sit', x.u, 0.45, x.q, x.a, { tags: ['eat', 'cook'] });
  }
  // ---- walkways: the spine, the queue aisle in front of the counter, the runner's flap into the pass and kitchen aisle
  const extra = [[[1.4, qC0 - 0.6], [W - 1.4, qC0 - 0.6]], [[uL1 - 0.5, qC0 - 0.6], [uL1 - 0.5, (qC0 + qI0) / 2 + 0.35], [uL1 + 0.8, (qC0 + qI0) / 2 + 0.35], [uL1 + 0.8, D - 1.75], [uL0 + 0.5, D - 1.75]], [[uL0 + 0.5, (qC0 + qI0) / 2 + 0.35], [uL1 - 0.5, (qC0 + qI0) / 2 + 0.35]]];
  for (const t of tables) extra.push([[t.u + 1.35, 2.2], [t.u + 1.35, qC0 - 0.6]]);
  walkways(C, 2.2, extra);
  zone(C, 0, W, { place: 'rue-cookhouse', sub: info.name + ' · ' + (night ? 'the night cookhouse' : 'the cookhouse'), bed: open ? (night ? 'hall' : 'feast') : 'quiet', reverb: 'tile', env: { exposure: 1.0, warmth: night ? 0.1 : 0.2, bloom: night ? 0.12 : 0.06 } });
  if (open) {
    C.loop('kitchen', ac, 1.2, D - 1.8, { vol: 0.35, radius: 20 });
    C.loop('sizzle', ac, 1.0, D - 1.0, { vol: 0.22, radius: 12 });
    C.loop('murmur', W * 0.4, 1.2, 4.5, { vol: 0.15 + busy * 0.3, radius: 24, param: busy });
    scatter(C, { names: ['lid-down', 'lid-up', 'scissors', 'pour', 'plate'], every: [1.5, 4], vol: 0.26, near: 16, at: () => { const t = tables[Math.floor(Math.random() * Math.max(1, tables.length))] || { u: W / 2, q: 4 }; return [t.u, 0.8, t.q]; } });
  }
  cookUse(C, R, tables, seats);
  TM.log('cookhouse', { region: rid, W: Math.round(W), tables: tables.length, seats: seats.length, open, units: units.length });
  void basket;
}

// Order, the fry board, joining the fry, the kays, the cook, a seat.
function cookUse(C, R, tables, seats) {
  const { D, info } = C, { rid, night, open, uL0, uL1, qC0, qI0, menu, setJoin } = R;
  const lines = COOK_LINES[rid].concat(COOK_LINES.any), rot = () => Math.floor(performance.now() / 4000);
  const nextFry = (gm) => { const hr = gm.clock ? gm.clock.hours : C.hr, m = (hr * 60) % 60, base = Math.floor(hr); const n = m < 10 ? base + 10 / 60 : m < 40 ? base + 40 / 60 : base + 1 + 10 / 60; return [n, n + 0.5]; };
  C.interact({ u: uL0 + 1.6, q: qC0 - 0.6, y: 1.1, radius: 1.6, kind: 'talk', prompt: open ? 'Order at the counter' : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, info.hall, [C.pick(81, COOK_SHUT[rid])]);
    if (!gm.ui || !gm.ui.choose) return say(gm, C.V.cook, [C.F('Today it is {dish}. {line}')]);
    const v = await gm.ui.choose(C.V.cook, C.F('Today it is {dish}. What will it be?'), menu.map((x, i) => ({ label: x[0] + ' (' + x[1].toFixed(2) + ')', value: i + 1 })).concat([{ label: 'Nothing for now', value: 0 }]));
    if (!v) return;
    const it = menu[v - 1];
    if (gm.wallet && !gm.wallet.spend(it[1], it[0])) return say(gm, C.V.cook, ['That is ' + it[1].toFixed(2) + ' and you are short. Come back when you have the kays. The pot in the Lodgings is a tenth, and honest.']);
    C.sfx(gm, 'coin', uL0 + 1.3, 1.0, qC0 + 0.3, { vol: 0.5 });
    const fr = nextFry(gm);
    const L = [C.F('{line}'), 'The cashier chalks a stroke on the meter slate. "You are in the ' + hhmm(fr[0]) + ' fry. Join it, or wait for ' + hhmm(fr[1]) + '."', C.pick(83 + rot(), lines)];
    bump(gm, 'rue-cook-orders');
    await say(gm, C.V.cook, L);
    note(gm, it[0] + ' at ' + info.hall + ', ' + info.name + '. ' + it[1].toFixed(2) + ' kWh.', 'spend');
  } });
  C.interact({ u: uL0 + 3.2, q: qC0 - 0.5, y: 2.4, radius: 2.0, prompt: 'Read the fry board', onUse: async (gm) => {
    const fr = nextFry(gm);
    await say(gm, 'The fry board', ['NEXT FRY ' + hhmm(fr[0]) + ' · Join it, or wait for ' + hhmm(fr[1]) + ' · We fry once for everybody.', 'Under it, smaller: "The fryers start from the 65 degree loop. Oil from the loop to frying is 0.064 a kilo; from cold, 0.088. Searing is dear. Order together and we fry once."']);
    found(gm, 'fry-once'); custom(gm, 'Fry once');
  } });
  if (open) C.interact({ u: (uL0 + uL1) / 2, q: qC0 - 0.5, y: 1.1, radius: 1.8, prompt: 'Join the next fry', onUse: async (gm) => {
    setJoin(6); C.sfx(gm, 'pour', (uL0 + uL1) / 2, 1.0, D - 1.0, { vol: 0.6 });
    const n = bump(gm, 'rue-fries');
    await say(gm, 'The fry', [C.pick(85 + n, COOK_FRY), n > 1 ? 'Your ' + n + ' fries so far. The cashier has stopped asking your name.' : 'The cashier writes your order on the slate under everybody else\'s.']);
    found(gm, 'fry-once');
  } });
  if (!night) C.interact({ u: uL1 - 3.0, q: qC0 - 0.5, y: 2.4, radius: 1.6, prompt: 'Read the kays slate', onUse: (gm) => say(gm, 'The kays slate', ['Oil from the 65 degree loop to frying: 0.064 a kilo. From cold: 0.088. So we start warm.', 'In chalk below, a sum in a cook\'s hand: one kilo, from 65 to 180, at two kilojoules a degree, 230 kilojoules.']) });
  else C.interact({ u: Math.min(C.W - 3, C.uC[1] + 4), q: 0.9, y: 2.0, radius: 1.8, prompt: 'Look at the night sign', onUse: (gm) => say(gm, 'The night sign', [open ? 'BROTH, in pink, over the door. In the Shifts the pink means somebody is awake and cooking.' : 'BROTH, unlit. By day the pink tubes are grey and nobody looks up at them.']) });
  C.interact({ u: (uL0 + uL1) / 2 + 3, q: qI0 - 0.3, y: 1.3, radius: 1.4, kind: 'talk', prompt: 'Talk to the cook', onUse: (gm) => say(gm, C.V.cook, [open ? C.pick(87 + rot(), lines) : C.pick(89, COOK_SHUT[rid])]) });
  if (open) for (const t of tables.filter((x, i) => i % 3 === 0)) C.interact({ u: t.u, q: t.q, y: 0.9, radius: 1.2, priority: -0.2, prompt: 'Sit at the table', onUse: (gm) => {
    const x = seats.reduce((a, b) => (Math.hypot(b.u - t.u, b.q - t.q) < Math.hypot(a.u - t.u, a.q - t.q) ? b : a), seats[0]);
    if (x) C.sit(gm, x.u, 0.45, x.q, x.a); return say(gm, 'At the table', [C.pick(91 + Math.round(t.u), COOK_TABLE[rid])]);
  } });
  void tally;
}

export const place = { id: 'rue-lots-centre-cook', name: 'Rue: the cookhouse', order: 3, always: true, build() {} };
