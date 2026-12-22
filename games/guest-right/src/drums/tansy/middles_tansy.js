// Tansy's court middles (content/drums/tansy.md, section 5): the runner bed (Line quarters, Holdings, Packing Rows), the
// reading steps (Stacks, Houses) and the turn dial (Holdings, Stayers). Built inside the inner walkway ring (c.R2) in the
// court frame's own coordinates (z runs along the drum's axis). Each has one thing to use and carries its block's news.
import { registerMiddle } from '../../city/court.js';
import { stairs } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { TS } from './lots_centre_props.js';
import { keepBlue, wrote, middleLog, person, given, pick, journal, spotOf } from './lots_centre_kit.js';
import { BED_NEWS, BED_CARD, BED_OLDEST, READ_WEEK, READ_HEARD, STEP_TALK, DIAL_CARD, DIAL_TALK } from './middles_words.js';

const room = (c) => Math.max(3.5, Math.min(c.CX - c.R2[0], c.R2[2] - c.CX, c.CZ - c.R2[1], c.R2[3] - c.CZ) - 0.35);
const busy = async (gm, fn) => { gm.busy = (gm.busy || 0) + 1; try { return await fn(); } finally { gm.busy--; } };
const sayG = (gm, who, lines) => (gm.ui ? busy(gm, () => gm.ui.say(who, lines)) : null);
const regionOf = (c) => c.info.regionId || (c.info.region && c.info.region.id) || 'holdings';
const stoneOf = (c) => mixHex('#b9b2a4', (c.pal && c.pal.slab) || '#d8d0c0', 0.4);
// a light whose strength can be set after it is made (as the court's own lamps are)
function setPower(l, k) { if (l && l.color && l.base) { l.color[0] = l.base[0] * k; l.color[1] = l.base[1] * k; l.color[2] = l.base[2] * k; } }

// ---------------------------------------------------------------- the runner bed
// A raised bed 3 m by 1.2 m on stone legs, thirty strawberry plants, a lamp on a brass arm that brings the court's
// overcast up to full noon for six hours (09:00 to 15:00). A slate with the week's count and the first berry's custom,
// and a child's card. Count the ripe ones and chalk the count twice: once on the slate, once on the blue card.
registerMiddle('runnerbed', async (s, c) => {
  const { g, CX, CZ, info, game, tick } = c, done = middleLog(s, c, 'runnerbed'), seed = info.seed >>> 0, rid = regionOf(c);
  const r = new Rng((seed ^ 0xbe11) >>> 0), stone = stoneOf(c), gate = rid === 'packing', lines = rid === 'lines';
  const BX = 1.5, BZ = 0.6, top = 0.82, frame = gate ? TS.pine : stone;
  // the bed: a trough on six legs, its rim, the medium (there is no soil), a drip line along it
  g.mat(gate ? 'wood' : 'stone', frame);
  for (const sx of [-1, 0, 1]) for (const sz of [-1, 1]) g.box(CX + sx * (BX - 0.15) - 0.11, 0, CZ + sz * (BZ - 0.12) - 0.11, CX + sx * (BX - 0.15) + 0.11, top - 0.3, CZ + sz * (BZ - 0.12) + 0.11, { bevel: 0.015 });
  g.box(CX - BX, top - 0.3, CZ - BZ, CX + BX, top, CZ + BZ, { bevel: 0.03, faces: 'xXzZy' });
  g.mat(gate ? 'wood' : 'stone', shadeHex(frame, 1.1)); g.box(CX - BX - 0.03, top, CZ - BZ - 0.03, CX + BX + 0.03, top + 0.05, CZ - BZ + 0.08); g.box(CX - BX - 0.03, top, CZ + BZ - 0.08, CX + BX + 0.03, top + 0.05, CZ + BZ + 0.03);
  g.box(CX - BX - 0.03, top, CZ - BZ, CX - BX + 0.08, top + 0.05, CZ + BZ); g.box(CX + BX - 0.08, top, CZ - BZ, CX + BX + 0.03, top + 0.05, CZ + BZ);
  g.mat('soil', '#5a4636'); g.box(CX - BX + 0.08, top - 0.02, CZ - BZ + 0.08, CX + BX - 0.08, top + 0.02, CZ + BZ - 0.08, { faces: 'Y' });
  g.mat('cast', '#2a2a2a'); for (const z of [-0.25, 0.25]) g.tube([[CX - BX + 0.15, top + 0.03, CZ + z], [CX + BX - 0.15, top + 0.03, CZ + z]], 0.008, { segs: 4 });
  s.flush({ tier: 's', cast: true });
  s.solid(CX - BX - 0.03, 0, CZ - BZ - 0.03, CX + BX + 0.03, top + 0.05, CZ + BZ + 0.03, { surf: 'stone' });
  // thirty plants, three rows of ten; ripe berries hanging over the rim on the outer rows
  const ripeToday = r.i(3, 11) + ((game.clock ? game.clock.day : 1) % 3);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) {
    const x = CX - BX + 0.22 + i * ((2 * BX - 0.44) / 9), z = CZ + (row - 1) * 0.36, n = row === 1 ? 1 : ((i * 7 + row + seed) % 4 === 0 ? 3 : 2);
    prop(s, 'tansy.berryplant', x, top + 0.02, z, (i * 1.7 + row) % 6.28, { berries: n, seed: i + row * 10 + seed % 7 }, { noCollide: true, tier: 's' });
  }
  await tick();
  // the brass arm and its lamp, lit from nine to three
  const ax = CX + BX + 0.35;
  g.mat('cast', TS.brass, { rough: -0.25 }); g.tube([[ax, 0, CZ], [ax, 2.45, CZ], [CX + 0.6, 2.45, CZ]], 0.04, { segs: 8 });
  g.box(ax - 0.14, 0, CZ - 0.14, ax + 0.14, 0.08, CZ + 0.14, { bevel: 0.02 });
  g.mat('cast', TS.brass, { rough: -0.25 }); g.box(CX - 1.2, 2.32, CZ - 0.18, CX + 1.2, 2.42, CZ + 0.18, { bevel: 0.02 });
  const h = game.clock ? game.clock.hours : 13, lit = h >= 9 && h < 15;
  g.mat('diffuser', '#fff6e0', lit ? { emissive: 2.4, lamp: true } : {}); g.box(CX - 1.15, 2.31, CZ - 0.14, CX + 1.15, 2.32, CZ + 0.14, { faces: 'y' });
  s.flush({ tier: 's' }); s.post(ax, CZ, 0.06, 0, 2.45);
  const lamp = s.light(spotOf({ at: [CX, 2.25, CZ], type: 'spot', to: [CX, top, CZ], cone: 1.1, color: '#fff2d8', power: 4.0, range: 4 }));
  if (lamp && lamp.color) { lamp.base = lamp.color.slice(); if (!lit) setPower(lamp, 0.0003); }
  // the slate on a post at the end, and the child's card on the rim
  const wk = r.i(18, 62), oldest = person(seed, 21.2), age = r.i(96, 108), sx = CX - BX - 0.55;
  g.mat('wood', '#5a4632'); g.box(sx - 0.04, 0, CZ - 0.04, sx + 0.04, 1.55, CZ + 0.04); g.box(sx - 0.03, 0.95, CZ - 0.42, sx + 0.03, 1.6, CZ + 0.42); s.flush({ tier: 's' }); s.post(sx, CZ, 0.06, 0, 1.6);
  const slate = ['Court bed', 'plants 30', 'berries this week ' + wk, 'first berry of the bed:', 'to the oldest resident,', 'by custom'];
  sign(s, { kind: 'chalk', title: slate[0], lines: slate.slice(1) }, sx - 0.035, 1.27, CZ, { face: 'x', w: 0.8, h: 0.6 });
  sign(s, { kind: 'notice', title: 'May look', lines: pick(seed, 4, BED_CARD), hand: true }, CX - 0.5, top + 0.02, CZ - BZ - 0.035, { face: 'z', w: 0.2, h: 0.16 });
  await tick();
  // people: children looking, an old resident on the bench side, a keeper with a can
  s.spot('stand', CX, 0, CZ - BZ - 0.6, 0, { tags: ['court', 'kids', 'look'] }); s.spot('stand', CX + 0.8, 0, CZ + BZ + 0.6, Math.PI, { tags: ['court', 'elders', 'look'] });
  s.spot('work', CX - 0.9, 0, CZ + BZ + 0.55, Math.PI, { tags: ['court', 'bed', 'keeper'] });
  const news = pick(seed, 6, BED_NEWS).replace('{n}', wk).replace('{who}', oldest).replace('{age}', age).replace('{line}', String(1 + seed % 412));
  s.interact({ x: CX, y: top + 0.4, z: CZ - BZ - 0.5, radius: 1.8, prompt: (gm) => (wrote({ info }, gm, 'bed') ? 'Look at the bed' : 'Count the ripe berries'), onUse: async (gm) => {
    if (wrote({ info }, gm, 'bed')) return sayG(gm, 'The court bed', ['Your count is still on the slate, and the blue card beside it, in your hand: ' + ripeToday + ' ripe.', pick(seed, 9, BED_OLDEST).replace('{who}', oldest).replace('{age}', age)]);
    await sayG(gm, 'The court bed', ['Thirty plants under the brass lamp. You count the ripe ones without touching, as the card asks: ' + ripeToday + '.', 'A chalk and a blue card hang on a string. You chalk ' + ripeToday + ' under TODAY on the slate, and write it again on the card, and pin the card where the keeper will find it.']);
    keepBlue({ info }, gm, 'bed', ripeToday + ' ripe, counted at the court bed in ' + info.name);
    journal(gm, null, 'First berry');
  } });
  s.interact({ x: sx - 0.5, y: 1.3, z: CZ, radius: 1.5, prompt: 'Read the slate', onUse: (gm) => sayG(gm, 'The court bed', ['Court bed · plants 30 · berries this week ' + wk + ' · first berry of the bed: to the oldest resident, by custom.', news,
    'Under it, smaller: 3.6 m² under 0.33 kW for six hours, 7.1 kWh a day. Two thousandths of a kay a head in a block this size.']) });
  // the lamp follows the clock: on at nine, off at three
  let was = lit;
  s.every((dt, gm) => { if (!gm.clock || !lamp) return; const on = gm.clock.hours >= 9 && gm.clock.hours < 15; if (on !== was) { was = on; setPower(lamp, on ? 1 : 0.0003); } });
  done();
});

// ---------------------------------------------------------------- the reading steps
// Six broad stone steps up against one side of the court's middle, facing along the axis, with cushions in a box and a
// reading lamp on a post where the reader stands. Fridays at seven someone reads aloud from what arrived by light, or a
// letter, or the second copy of something. Take a cushion and sit; on a Friday evening, listen.
registerMiddle('readingsteps', async (s, c) => {
  const { g, CX, CZ, info, game, tick } = c, done = middleLog(s, c, 'readingsteps'), seed = info.seed >>> 0, rid = regionOf(c);
  const R = room(c), stacks = rid === 'stacks', W = Math.min(6.2, 2 * R - 1.4), run = 3.0, rise = 1.02, sg = seed % 2 ? 1 : -1;
  const z0 = CZ - sg * (run / 2 + 0.6), stone = stacks ? mixHex(stoneOf(c), '#9aa6a8', 0.35) : mixHex(stoneOf(c), '#c9b39a', 0.3);
  stairs(s, CX, 0, z0, sg > 0 ? 'Z' : 'z', rise, run, W, { mat: 'stone', tint: stone, nosing: shadeHex(stone, 0.7) });
  // the back of the flight, and its two low cheeks
  const zb = z0 + sg * run;
  g.mat('stone', shadeHex(stone, 0.92)); g.box(CX - W / 2, 0, Math.min(zb, zb + sg * 0.25), CX + W / 2, rise + 0.32, Math.max(zb, zb + sg * 0.25), { bevel: 0.02 });
  for (const sx of [-1, 1]) g.box(CX + sx * (W / 2 + 0.01) - (sx > 0 ? 0 : 0.22), 0, Math.min(z0, zb), CX + sx * (W / 2 + 0.01) + (sx > 0 ? 0.22 : 0), rise * 0.55, Math.max(z0, zb), { bevel: 0.02 });
  s.flush({ tier: 's', cast: true });
  s.solid(CX - W / 2, 0, Math.min(zb, zb + sg * 0.25), CX + W / 2, rise + 0.32, Math.max(zb, zb + sg * 0.25), { surf: 'stone' });
  for (const sx of [-1, 1]) s.solid(CX + sx * W / 2 - (sx > 0 ? 0 : 0.22), 0, Math.min(z0, zb), CX + sx * W / 2 + (sx > 0 ? 0.22 : 0), rise * 0.55, Math.max(z0, zb), { surf: 'stone' });
  await tick();
  // cushions on the steps, the box of them at the side
  const cols = stacks ? ['#26392b', '#8796b8', '#cdbb9a', '#3f6b3a'] : ['#8c4a4f', '#e7b22b', '#f2a08c', '#34466e'], seats = [];
  for (let k = 0; k < 6; k++) for (let j = 0; j < 5; j++) {
    const x = CX - W / 2 + 0.6 + j * ((W - 1.2) / 4), z = z0 + sg * (k + 0.5) * (run / 6), y = (k + 1) * (rise / 6);
    if ((k * 5 + j + seed) % 4 === 0) prop(s, 'tansy.cushion', x, y, z, 0, { c: cols[(k + j) % cols.length] }, { noCollide: true, tier: 's' });
    seats.push([x, y, z]);
    s.spot('sit', x, y, z, sg > 0 ? Math.PI : 0, { tags: ['court', 'reading', (k + j) % 3 ? 'listen' : 'kids'] });
  }
  const bx = CX + W / 2 + 0.75;
  prop(s, 'tansy.cushionbox', bx, 0, CZ, Math.PI / 2, { cols }, { tier: 's' });
  // the reader's lamp on a post in front of the flight, and the slate
  const rz = z0 - sg * 1.6;
  g.mat('cast', TS.brass, { rough: -0.25 }); g.tube([[CX - 0.9, 0, rz], [CX - 0.9, 1.9, rz], [CX - 0.6, 2.0, rz]], 0.03, { segs: 6 });
  const h = game.clock ? game.clock.hours : 13, lit = h >= 18 || h < 6.5;
  g.mat('paper', '#f2e2c0', { emissive: lit ? 1.6 : 0.3, lamp: true }); g.lathe(CX - 0.55, rz, [[0.16, 1.82], [0.08, 1.98]], { segs: 10, capBottom: false, capTop: false });
  s.flush({ tier: 's' }); s.post(CX - 0.9, rz, 0.05, 0, 2.0);
  prop(s, 'tansy.lectern', CX, 0, rz, sg > 0 ? 0 : Math.PI, { wood: '#5a4632' }, { tier: 's' });
  s.spot('perform', CX, 0, rz - sg * 0.35, sg > 0 ? 0 : Math.PI, { tags: ['court', 'reader', 'reading'] });
  const lamp = s.light({ at: [CX - 0.55, 1.75, rz], color: '#ffd9a0', power: lit ? 1.6 : 0.4, range: 5 });
  const wk = pick(seed, 31, READ_WEEK), wkLine = wk[0].replace('{n}', String(5 + seed % 70));
  g.mat('wood', '#5a4632'); g.box(bx - 0.04, 0, CZ + 1.0, bx + 0.04, 1.5, CZ + 1.08); s.flush({ tier: 's' }); s.post(bx, CZ + 1.04, 0.05, 0, 1.5);
  sign(s, { kind: 'chalk', title: 'Fridays 19:00', lines: ['this week:', ...wkLine.match(/.{1,22}(\s|$)/g).map((x) => x.trim())].slice(0, 5) }, bx, 1.2, CZ + 1.1, { face: 'Z', w: 0.6, h: 0.6, double: false });
  await tick();
  // sit with a cushion; on a Friday evening, a reading
  let seated = false;
  const friday = () => game.clock && game.clock.dayName() === 'Friday' && game.clock.hours >= 19 && game.clock.hours < 21;
  s.interact({ x: bx - 0.6, y: 0.8, z: CZ, radius: 1.6, prompt: (gm) => (seated ? 'Stand up' : 'Take a cushion and sit'), onUse: async (gm) => {
    const pl = gm.player; if (!pl || !pl.sit) return;
    if (seated) { seated = false; pl.stand(); return; }
    const st = seats[(seed + 7) % seats.length];
    pl.sit({ x: st[0], y: st[1] - 0.46 + 0.07, z: st[2], yaw: sg > 0 ? Math.PI : 0, eye: 1.18, hall: 'steps:' + info.key }); pl.yaw = sg > 0 ? 0 : Math.PI; pl.pitch = -0.08; seated = true;
    if (gm.audio) gm.sfx('brush', { vol: 0.2 });
    if (friday()) { await sayG(gm, 'The reading steps', [wk[1]].concat(pick(seed + (gm.clock ? gm.clock.day : 0), 37, READ_HEARD))); journal(gm, null, 'The reading'); }
    else sayG(gm, 'The reading steps', [pick(seed + Math.floor((gm.time || 0) / 5), 41, STEP_TALK)]);
  } });
  s.interact({ x: bx, y: 1.2, z: CZ + 1.6, radius: 1.4, prompt: 'Read the slate', onUse: (gm) => sayG(gm, 'The reading steps', ['Fridays 19:00 · this week: ' + wkLine + '.', 'Chalked under it: "Cushions back in the box. The box is not a step."']) });
  s.every((dt, gm) => { if (seated && gm.player && !gm.player.seat) seated = false; });
  done();
});

// ---------------------------------------------------------------- the turn dial
// A brass dial on a pillar 2.5 m tall, ruled into 375 decks round the rim, a hand that moves one turn every six hours,
// showing which decks have the Hollow now (red) and which next (blue). Under it a card: our turn. Children read it before
// they can read. 112 turns go round the 375 decks, three or four decks a turn, a turn every six hours: a month round.
export const DECKS = 375, TURNS = 112;
export function turnOf(deck) { return Math.floor((deck - 1) * TURNS / DECKS); }
export function decksOf(turn) { const t = ((turn % TURNS) + TURNS) % TURNS; return [Math.floor(t * DECKS / TURNS) + 1, Math.floor((t + 1) * DECKS / TURNS)]; }
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
registerMiddle('turndial', async (s, c) => {
  const { g, CX, CZ, info, game, tick } = c, done = middleLog(s, c, 'turndial'), seed = info.seed >>> 0, rid = regionOf(c), stay = rid === 'stayers';
  const stone = stoneOf(c), PH = 2.5, DR = 0.62, cy = PH - DR - 0.08;
  // the pillar
  g.mat('stone', stone); g.lathe(CX, CZ, [[0.42, 0], [0.42, 0.22], [0.3, 0.3], [0.24, 0.4], [0.24, cy - DR - 0.05], [0.3, cy - DR + 0.05], [0.12, cy - DR + 0.1]], { segs: 14 });
  g.mat('stone', shadeHex(stone, 0.9)); g.box(CX - 0.1, cy - DR + 0.08, CZ - 0.05, CX + 0.1, cy - DR + 0.2, CZ + 0.05);
  s.flush({ tier: 's', cast: true }); s.post(CX, CZ, 0.42, 0, PH);
  // the dial, double-faced, its faces looking up and down the axis
  const tot = game.clock ? (game.clock.day - 1) * 24 + game.clock.hours : 13, now = Math.floor(tot / 6) + (seed % 3) * 0, ours = turnOf(info.d0 || 1);
  const nowT = (now + 40) % TURNS, nextT = (nowT + 1) % TURNS, nowD = decksOf(nowT), nextD = decksOf(nextT);
  const ang = (deck) => (deck - 0.5) / DECKS * Math.PI * 2;
  for (const f of [1, -1]) {
    const zf = CZ + f * 0.06;
    if (f > 0) { g.mat('cast', TS.brass, { rough: -0.3 }); g.push(); g.move(CX, cy, CZ); g.rotX(Math.PI / 2); g.cyl(0, -0.07, 0, DR + 0.05, 0.14, { segs: 32 }); g.pop(); }
    g.mat('paint', TS.cream); g.push(); g.move(CX, cy, zf + f * 0.016); g.rotX(Math.PI / 2); g.cyl(0, -0.002, 0, DR - 0.02, 0.004, { segs: 32 }); g.pop();
    // the sectors: now in red, next in blue, ours ringed in gold
    const sector = (d, col, r0, r1) => { g.mat('paint', col); const a0 = ang(d[0]) - Math.PI / DECKS, a1 = ang(d[1]) + Math.PI / DECKS, n = 3; for (let i = 0; i < n; i++) { const b0 = a0 + (a1 - a0) * i / n, b1 = a0 + (a1 - a0) * (i + 1) / n; const P = (a, r) => [CX + Math.sin(a) * r * f, cy + Math.cos(a) * r]; const p = [P(b0, r0), P(b1, r0), P(b1, r1), P(b0, r1)], zz = zf + f * 0.02; g.quad([p[0][0], p[0][1], zz], [p[1][0], p[1][1], zz], [p[2][0], p[2][1], zz], [p[3][0], p[3][1], zz]); } };
    sector(nowD, TS.red, 0.1, DR - 0.03); sector(nextD, TS.copy, 0.1, DR - 0.03);
    const od = decksOf(ours); sector([info.d0 || od[0], (info.d0 || od[0]) + 2], TS.gold, DR - 0.03, DR + 0.04);
    // 375 ticks round the rim, longer every 25th
    g.mat('paint', TS.ink);
    for (let d = 1; d <= DECKS; d++) { const a = ang(d), long = d % 25 === 0, r0 = DR - (long ? 0.1 : 0.05), r1 = DR - 0.025, x0 = CX + Math.sin(a) * r0 * f, y0 = cy + Math.cos(a) * r0, x1 = CX + Math.sin(a) * r1 * f, y1 = cy + Math.cos(a) * r1, nx = -Math.cos(a) * 0.0022 * f, ny = Math.sin(a) * 0.0022, zz = zf + f * 0.021; g.quad([x0 - nx, y0 - ny, zz], [x1 - nx, y1 - ny, zz], [x1 + nx, y1 + ny, zz], [x0 + nx, y0 + ny, zz]); }
    // the hand, on the middle of now
    const ha = (ang(nowD[0]) + ang(nowD[1])) / 2, hx = Math.sin(ha) * f, hy = Math.cos(ha);
    g.mat('cast', '#2a2622'); g.tube([[CX, cy, zf + f * 0.035], [CX + hx * (DR - 0.06), cy + hy * (DR - 0.06), zf + f * 0.035]], 0.012, { segs: 5 });
    g.push(); g.move(CX, cy, zf + f * 0.03); g.rotX(Math.PI / 2); g.cyl(0, -0.01, 0, 0.045, 0.02, { segs: 10 }); g.pop();
    sign(s, { kind: 'label', text: 'THE HOLLOW · NOW AND NEXT', palette: [TS.ink] }, CX, cy + 0.3, zf + f * 0.024, { face: f > 0 ? 'Z' : 'z', w: 0.5, h: 0.05, board: false });
  }
  s.flush({ tier: 's' });
  await tick();
  // the card under it: our turn
  const day = WEEK[ours % 7], card = 'Our turn: decks ' + (info.d0 || 1) + ' to ' + ((info.d0 || 1) + 2) + ', ' + day + ' 06:00 to 12:00.';
  for (const f of [1, -1]) sign(s, { kind: 'notice', title: 'Our turn', lines: ['decks ' + (info.d0 || 1) + ' to ' + ((info.d0 || 1) + 2), day, '06:00 to 12:00'].concat(stay ? [] : [pick(seed, 51, DIAL_CARD)]) }, CX, 0.95, CZ + f * 0.25, { face: f > 0 ? 'Z' : 'z', w: stay ? 0.42 : 0.3, h: stay ? 0.56 : 0.42 });
  // a light on the face at night, children at its foot, a bench for the Stayers
  const h = game.clock ? game.clock.hours : 13;
  s.light(spotOf({ at: [CX, PH + 0.3, CZ + 1.0], type: 'spot', to: [CX, cy, CZ], cone: 0.9, color: '#ffe8c0', power: h >= 18 || h < 7 ? 1.4 : 0.5, range: 4 }));
  s.spot('stand', CX + 0.5, 0, CZ + 1.1, Math.PI, { tags: ['court', 'kids', 'dial'] }); s.spot('stand', CX - 0.6, 0, CZ - 1.1, 0, { tags: ['court', 'kids', 'dial'] });
  if (stay) for (const f of [1, -1]) { g.mat('wood', '#6b4a32'); g.box(CX - 1.0, 0.42, CZ + f * 2.2 - 0.2, CX + 1.0, 0.46, CZ + f * 2.2 + 0.2); g.box(CX - 1.0, 0.46, CZ + f * 2.4 - 0.03, CX + 1.0, 0.9, CZ + f * 2.4 + 0.03); for (const sx of [-0.9, 0.9]) g.box(CX + sx - 0.04, 0, CZ + f * 2.2 - 0.18, CX + sx + 0.04, 0.42, CZ + f * 2.2 + 0.18); s.flush({ tier: 's' }); s.solid(CX - 1.0, 0, CZ + f * 2.2 - 0.2, CX + 1.0, 0.46, CZ + f * 2.2 + 0.2); for (const dx of [-0.5, 0.5]) s.spot('sit', CX + dx, 0.45, CZ + f * 2.2, f > 0 ? Math.PI : 0, { tags: ['court', 'elders', 'dial'] }); }
  s.interact({ x: CX, y: 1.4, z: CZ + 0.9, radius: 1.8, prompt: 'Read the dial', onUse: (gm) => {
    const tt = gm.clock ? (gm.clock.day - 1) * 24 + gm.clock.hours : tot, nt = (Math.floor(tt / 6) + 40) % TURNS, nd = decksOf(nt), xd = decksOf(nt + 1), onUs = ours >= nt && ours <= nt + 1;
    return sayG(gm, 'The turn dial', ['The hand is on decks ' + nd[0] + ' to ' + nd[1] + ': they have the Hollow now, in red. Next, in blue: decks ' + xd[0] + ' to ' + xd[1] + '.', card,
      onUs ? '"The hand\'s on us." "It\'s on Tuesday." "It\'s on us on Tuesday."' : pick(seed + nt, 53, DIAL_TALK), 'Round the rim, 375 decks. A turn every six hours; the hand goes round in a month.']);
  } });
  done();
});

export const place = { id: 'tansy-middles', name: 'Tansy: the court middles', order: 3, always: true, build() {} };
