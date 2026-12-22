// Rue's rota room (room.rotaroom): where the Lodgings live by slates (content/drums/rue.md, section 5 Rooms, and 3.2).
// A wall of slates, a row a bed, three names to each bed for the three thirds of the day; the key board of hooks; the
// pigeonholes, one hole to a bed; the keeper's desk; a bench; the swap board. Read whose turn it is now, by the clock,
// bed by bed, and the laundry, baths and rooms; chalk up a swap of your own and see it stay; hear from the keeper who the
// Thirds are. The Kitchens' rota rooms run griddle shares, fry times and market stalls; the Shifts' run day beds, lines
// and who wakes whom.
import { registerLot, say } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { frameOf, shell } from '../../places/lots_shops_food_kit.js';
import { RUE, where, palOf, pickBy, givenOf, fill, hourOf, dayName, within, hhmm, find, custom, persist, tally, flag, sfxAt, speaker, meter } from './lots_shops_kit.js';
import { THIRDS, BED_6_2, PILLOWS, SWAPS, KEEPER, KEEPER_REGION, PIGEON, PIGEON_IN, KEYS_LINE, SLATE_KINDS, ROTA_AIRS } from './lots_rooms_words.js';
import { ROOM_PROPS } from './lots_rooms_props.js';

const HOURS = [6, 24];
const TH2 = ['#e8d870', '#e8a8d0', '#a8c8a0'];
const thirdOf = (h) => THIRDS.findIndex((t) => within(h, t));

// A bed's line on the slate: who has it now, and who is next
function bedNow(bed, h) {
  const k = thirdOf(h), nm = bed.who;
  if (k >= 0) { const nx = (k + 1) % 3; return 'Room ' + bed.room + ', Bed ' + bed.bed + ': ' + nm[k] + ' now, till ' + hhmm(THIRDS[k][1]) + '; ' + nm[nx] + ' next, at ' + hhmm(THIRDS[nx][0]) + '.'; }
  const nx = THIRDS.findIndex((t) => t[0] > h) >= 0 ? THIRDS.findIndex((t) => t[0] > h) : 2; return 'Room ' + bed.room + ', Bed ' + bed.bed + ': changeover. ' + nm[nx] + ' at ' + hhmm(THIRDS[nx][0]) + '.';
}

// The other slates, by kind, read at hour h on day name dn
function slateRead(kind, h, dn, seed, W) {
  const nm = (k) => givenOf(seed + k, 'sl' + kind, W), slot = (m) => hhmm(Math.floor(h * 3) / 3 + m / 3);
  switch (kind) {
    case 'laundry': return ['The laundry slate, by the hour and the mangle: ' + (h >= 7 && h < 22 ? 'now ' + nm(1) + ' and ' + nm(2) + ', Room ' + (3 + seed % 9) + '; next ' + nm(3) + ' at ' + hhmm(Math.floor(h) + 1) + '.' : 'shut, the mangle covered. First wash 07:00.'), 'Sheets on ' + dn + ': Rooms ' + (1 + seed % 5) + ' to ' + (6 + seed % 5) + '. Three sets to a bed, one for each third.'];
    case 'baths': return ['The bath slate, twenty minutes a turn: ' + (h >= 5.5 && h < 23.5 ? 'now ' + nm(4) + ', ' + slot(0) + '; then ' + nm(5) + ' at ' + slot(1) + ', ' + nm(6) + ' at ' + slot(2) + '.' : 'the baths are drained till 05:30.'), 'Chalked at the side: "Hot at 06:20 and 22:40. Nobody knows why. Take those."'];
    case 'rooms': return ['The rooms slate: which room is whose for what. Room 1 is the book kitchen on Thursdays. Room 4 is a school bed. Room ' + (7 + seed % 4) + ' is a guest\'s, and it used to be a desk.', 'Shares freed this month: ' + (12 + seed % 30) + '. Each one rubbed out and chalked in again under a new name.'];
    case 'griddle': return ['The griddle slate: six to a griddle, twenty minutes a slot. ' + (h >= 7 || h < 1 ? 'Now: ' + nm(1) + ', ' + nm(2) + ', ' + nm(3) + ' and three from Room ' + (2 + seed % 8) + ', till ' + slot(1) + '.' : 'Cold till seven.'), 'A toastie is three minutes on a 2 kW griddle shared by six: 0.017 kWh. The slate does the sum so nobody has to.'];
    case 'fryers': return ['The fry slate: the fryers start from the 65 degree loop, and searing is dear, so the block fries together: ' + [11.5, 13, 17.5, 19, 22].map(hhmm).join(', ') + '.', 'Next fry: ' + hhmm([11.5, 13, 17.5, 19, 22, 35.5].find((t) => t > h) % 24) + '. Order by then or wait for the one after. Fry once.'];
    case 'stalls': return ['The stall slate for market night, Fridays: 0.6 a stall, first chalked, first served. ' + (dn === 'Friday' ? 'Tonight: ' + (14 + seed % 12) + ' stalls taken, ' + (seed % 5) + ' left.' : 'This Friday: ' + (6 + seed % 10) + ' chalked so far.'), 'At the bottom: "Lids back to the bar they came from. Every one."'];
    case 'daybeds': return ['The day-bed slate: the day room next door, a line a bunk. ' + (within(h, [7, 15]) ? 'All taken till 15:00. Bunk ' + (2 + seed % 16) + ' free till three.' : 'Empty now. First in at 07:00, first out at 14:40.'), 'Wake times beside each name: 14:30, 14:40, 15:00. Gently, mostly.'];
    case 'lines': return ['The lines slate: Line Five 22:00, Sort Hall 23:00, Library watch 01:00. ' + nm(1) + ' and ' + nm(2) + ' have swapped Tuesdays, with the keeper\'s initials.', (h >= 21 || h < 6 ? 'On shift now: ' + (90 + seed % 60) + ' from this stair.' : 'Asleep now: ' + (90 + seed % 60) + ' from this stair. Do not knock.')];
    case 'wakes': return ['Who wakes whom: ' + nm(1) + ' wakes ' + nm(2) + ' at 14:40, ' + nm(2) + ' wakes ' + nm(3) + ' at 15:00, and ' + nm(3) + ' wakes the keeper, who is never asleep.', 'Nobody here wakes to a bell. The lamps come up over twenty minutes, and then a name, softly.'];
    default: return ['A slate of chalk, every line in a different hand.'];
  }
}

async function buildRota(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.rotaroom', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'lodgings'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, seed = lot.seed >>> 0, kit = rid === 'kitchens', shifts = rid === 'shifts';
  const openNow = within(hourOf(game), HOURS), open = () => within(hourOf(game), HOURS), kinds = SLATE_KINDS[rid] || SLATE_KINDS.lodgings;
  const keeper = speaker(givenOf(seed, 'keeper', W), rid);
  const SH = shell(s, F, lot, {
    floor: pal.floor, wall: pal.wall, wallMat: 'plaster', dado: { h: 1.0, mat: 'planks', tint: pal.dado },
    frame: shifts ? RUE.plum : pal.frame, plinth: pal.plinth, awning: pal.awning, sign: shifts ? [RUE.plum, RUE.white, RUE.pink] : pal.sign, emblem: 'book',
    doorLx: (r.chance(0.5) ? -1 : 1) * (iw - 1.5), beam: RUE.fallow, awningOn: r.chance(0.3),
    glow: { sky: openNow ? '#fff0d8' : '#c8c0b4', ground: '#a89880', power: openNow ? 0.3 : 0.1 },
  });
  const clip = SH.clip, doorLx = SH.doorLx, ds = doorLx > 0 ? 1 : -1;
  await tick();

  // ---- beds: the design's Room 6 Bed 2, and more by seed (three names each, from the drum's lists) ----
  const beds = [BED_6_2];
  for (let k = 0; k < 7; k++) { const room = 1 + ((seed >>> k) % 14), bed = 1 + (k % 3); if (room === 6 && bed === 2) continue; beds.push({ room, bed, who: [0, 1, 2].map((j) => givenOf(seed + k * 7 + j, 'bed', W)), pillow: fill(PILLOWS[(seed + k) % PILLOWS.length], { a: 'A', b: 'B', c: 'C' }) }); }
  for (const b of beds.slice(1)) b.pillow = fill(PILLOWS[(seed + b.room) % PILLOWS.length], { a: b.who[0], b: b.who[1], c: b.who[2] });

  // ---- the wall of slates along the back, the bed slate board in the middle of it ----
  const sw = Math.min(2 * iw - 1.6, 13), rows = 4;
  F.prop(s, 'rue.slates', 0, 0, bq, Math.PI, { w: +sw.toFixed(1), rows, seed: seed % 9, frame: shifts ? '#4a4048' : RUE.fallow });
  F.sign(s, { kind: 'board', title: 'Room 6, Bed 2', lines: ['Ama|07:00 to 15:00', 'Corin|15:30 to 23:30', 'Nnamdi|00:00 to 06:30', 'The middle pillow|is Ama\'s'], palette: ['#2e3230', RUE.chalk, RUE.flower] }, -sw / 2 + 0.75, 2.62, bq - 0.03, Math.PI, { w: 1.1, h: 0.62 });
  // a clock over the slates (the keeper's, and in the Shifts the only thing on this stair that is awake by day)
  const ck = sw / 2 - 0.35, h0 = hourOf(game);
  F.draw(s, 'deco', (g) => {
    g.mat('cast', '#3a3632'); g.lathe(ck, bq - 0.03, [[0.0, 2.92], [0.2, 2.92]], { segs: 18 });
    g.push(); g.move(ck, 2.72, bq - 0.04); g.rotX(-Math.PI / 2);
    g.mat('plain', RUE.cream); g.cyl(0, 0, 0, 0.18, 0.012, { segs: 18 }); g.mat('plain', '#24221f');
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.box(Math.sin(a) * 0.15 - 0.006, 0.012, Math.cos(a) * 0.15 - 0.006, Math.sin(a) * 0.15 + 0.006, 0.014, Math.cos(a) * 0.15 + 0.006); }
    const ah = (h0 % 12) / 12 * Math.PI * 2, am = (h0 % 1) * Math.PI * 2;
    g.tube([[0, 0.016, 0], [-Math.sin(ah) * 0.09, 0.016, Math.cos(ah) * 0.09]], 0.007, { segs: 3 }); g.tube([[0, 0.018, 0], [-Math.sin(am) * 0.14, 0.018, Math.cos(am) * 0.14]], 0.004, { segs: 3 });
    g.pop();
  });
  if (openNow) for (let k = 0; k < 3; k++) F.spot(s, 'stand', -sw / 2 + 1.0 + k * (sw - 2.0) / 2, 0, bq - 0.9, 0, { tags: ['room', 'rotaroom', 'read'] });
  await tick();

  // ---- the keeper's desk by the door, the key board behind it ----
  const dx = ds * (iw - 1.3), dq = 2.6;
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', '#7a5d42', { rough: -0.1 }); g.box(dx - 0.45, 0.74, dq - 0.75, dx + 0.45, 0.78, dq + 0.75, { bevel: 0.01 });
    g.mat('wood', '#5a4634'); g.box(dx - 0.42, 0.0, dq - 0.72, dx + 0.42, 0.74, dq - 0.68); g.box(dx - 0.42, 0.0, dq + 0.68, dx + 0.42, 0.74, dq + 0.72); g.box(dx - ds * 0.42, 0.05, dq - 0.7, dx - ds * 0.4, 0.74, dq + 0.7);
    g.mat('paper', '#ede6d6'); g.box(dx - 0.2, 0.78, dq - 0.25, dx + 0.2, 0.8, dq + 0.25, { bevel: 0.004 }); g.mat('weave', RUE.deep); g.box(dx - 0.21, 0.775, dq - 0.26, dx + 0.21, 0.778, dq + 0.26);
    g.mat('slate', '#2e3230'); g.box(dx - 0.15, 0.78, dq + 0.35, dx + 0.15, 0.79, dq + 0.6); g.mat('plain', RUE.chalk); g.box(dx - 0.1, 0.79, dq + 0.62, dx + 0.1, 0.8, dq + 0.64);
  });
  F.solid(s, dx - 0.45, 0, dq - 0.75, dx + 0.45, 0.78, dq + 0.75);
  F.prop(s, 'chair', dx + ds * 0.7, 0, dq, -ds * Math.PI / 2, { wood: '#6e4e3a' }, { noSpots: true });
  if (openNow) F.spot(s, 'counter', dx + ds * 0.7, 0, dq, -ds * Math.PI / 2, { tags: ['room', 'rotaroom', 'keeper'] });
  const h = hourOf(game), asleepNow = thirdOf(h) < 0 ? 0.5 : 0.35;
  F.prop(s, 'rue.keyboard', ds * (iw - 0.01), 0, dq, -ds * Math.PI / 2, { rows: 3, cols: 9, taken: asleepNow, seed: seed % 11 });
  F.lamp(s, 'globe', dx, H, dq, { drop: 0.9, K: 2900, power: 0.6 * (openNow ? 1 : 0.25), clip, range: 4.5 });
  await tick();

  // ---- the pigeonholes on the other wall, with their label; the swap board beside them ----
  const px = -ds * (iw - 0.01), pq = Math.min(bq - 2.2, 3.6);
  F.prop(s, 'rue.pigeonholes', px, 0, pq, ds * Math.PI / 2, { rows: 4, cols: 6, wood: RUE.fallow, seed: seed % 13 });
  const pigLabel = seed % 3 === 0 ? PIGEON[0] : fill(PIGEON[1 + seed % 3], { a: beds[1].who[0], b: beds[1].who[1], c: beds[1].who[2], r: beds[1].room });
  F.sign(s, { kind: 'label', text: pigLabel.toUpperCase(), palette: [RUE.cream, RUE.black, RUE.deep] }, px, 0.88, pq, ds * Math.PI / 2, { w: 1.3, h: 0.1 });
  const swq = pq + 1.75 < bq - 0.6 ? pq + 1.75 : pq - 1.75;
  const swapsHere = [SWAPS[0]].concat([1, 2].map((k) => fill(SWAPS[1 + (seed + k * 2) % (SWAPS.length - 1)], { a: beds[2].who[0], b: beds[2].who[1] })));
  F.sign(s, { kind: 'chalk', title: 'Swaps', lines: ['my Thursday 00:00', 'for your Saturday 15:30', 'I snore less on Saturdays', '· · ·'] }, px, 1.6, swq, ds * Math.PI / 2, { w: 0.9, h: 0.8 });
  // the bench facing the slates
  F.prop(s, 'bench', 0, 0, bq - 2.6, Math.PI, { w: Math.min(2.4, sw * 0.4), back: false, wood: RUE.fallow }, openNow ? {} : { noSpots: true });
  await tick();

  // ---- the region's corner: laundry (lodgings), aprons and lids (kitchens), boots and a wake bell-less lamp (shifts) ----
  const cx = ds * (iw - 0.6), cq = bq - 1.0;
  if (rid === 'lodgings' || (!kit && !shifts)) {
    F.prop(s, 'shops-food.shelf', cx, 0, cq, -ds * Math.PI / 2, { w: 1.4, h: 1.9, d: 0.4, n: 5, wood: RUE.fallow, lip: pal.dado, fill: 'folded', seed: seed % 5 });
  } else if (kit) {
    F.draw(s, 'deco', (g) => { g.mat('wood', RUE.fallow); g.box(ds * iw - ds * 0.04, 1.55, cq - 0.7, ds * iw, 1.6, cq + 0.7); for (let i = 0; i < 5; i++) { const q = cq - 0.56 + i * 0.28; g.mat('weave', [RUE.kwhite, RUE.deep, RUE.kwhite, RUE.leaf, RUE.kwhite][i]); g.box(ds * iw - ds * 0.08, 0.85, q - 0.11, ds * iw - ds * 0.04, 1.55, q + 0.11); } });
  } else {
    F.draw(s, 'detail', (g) => { for (let k = 0; k < 4; k++) { const q = cq - 0.5 + k * 0.33; g.mat('plain', '#e8e2d0'); for (const dz of [-0.06, 0.06]) { g.box(cx - 0.12, 0, q + dz - 0.045, cx + 0.12, 0.07, q + dz + 0.045); g.box(cx - 0.12, 0.07, q + dz - 0.045, cx - 0.02, 0.3, q + dz + 0.045); } } });
  }
  // drying lines across the room, a sheet for each third in its colour (yellow 07:00, pink 15:30, green 00:00); the
  // Kitchens hang aprons and cloths, the Shifts sleep-sheets and white boot socks
  const lineQ = [D * 0.34, D * 0.5].concat(D > 10.5 ? [D * 0.64] : []), TH = ['#e8d870', '#e8a8d0', '#a8c8a0'];
  F.draw(s, 'deco', (g) => {
    for (let li = 0; li < lineQ.length; li++) {
      const q = lineQ[li], x0 = -iw + 0.4, x1 = iw - 0.4;
      g.mat('cast', '#8b8476'); g.tube([[x0, 2.95, q], [x1, 2.95, q]], 0.006, { segs: 3 });
      let x = x0 + 0.3 + ((seed >>> li) % 3) * 0.2, k = li;
      while (x < x1 - 0.8) {
        const w = kit ? 0.55 : 1.0 + ((seed + k) % 3) * 0.15, hgt = kit ? 0.7 : 0.95;
        if ((seed + k * 5) % 7 !== 0) {
          const col = kit ? [RUE.kwhite, RUE.deep, RUE.kwhite, RUE.leaf][k % 4] : shifts ? ['#f3eee3', TH[k % 3], '#f3eee3'][k % 3] : [TH[k % 3], '#f3eee3', TH[(k + 1) % 3], '#ece4d2'][k % 4];
          g.mat(k % 3 === 1 ? 'stripe' : 'weave', col, { sway: 0.25 });
          g.sheet([x, 2.95, q], [x + w, 2.95, q], [x + w, 2.95 - hgt, q + 0.02], [x, 2.95 - hgt, q + 0.02], { nu: 4, nv: 2, ripple: 0.03, rippleN: 5 });
          g.mat('wood', '#c8b898'); g.box(x + 0.1, 2.93, q - 0.01, x + 0.13, 2.99, q + 0.01); g.box(x + w - 0.13, 2.93, q - 0.01, x + w - 0.1, 2.99, q + 0.01);
        }
        x += w + 0.25; k++;
      }
    }
  });
  // the folding table down the middle: sheets folded in threes, a basket, cups; aprons and lids in the Kitchens
  const ftL = Math.min(4.2, 2 * iw - 5.5), ftq = D * 0.44, ftx = -ds * 0.6;
  if (ftL > 1.4) {
    F.draw(s, 'furniture', (g) => {
      g.mat('wood', RUE.fallow, { rough: -0.1 }); g.box(ftx - ftL / 2, 0.86, ftq - 0.45, ftx + ftL / 2, 0.9, ftq + 0.45, { bevel: 0.01 });
      g.mat('wood', '#7a5d42'); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(ftx + sx * (ftL / 2 - 0.1) - 0.03, 0, ftq + sz * 0.36 - 0.03, ftx + sx * (ftL / 2 - 0.1) + 0.03, 0.86, ftq + sz * 0.36 + 0.03);
      const n = Math.floor(ftL / 0.5);
      for (let i = 0; i < n; i++) {
        const x = ftx - ftL / 2 + 0.3 + i * (ftL - 0.6) / Math.max(1, n - 1), hgt = 0.04 + ((seed + i) % 4) * 0.035;
        if ((seed + i) % 5 === 0) { g.mat('weave', '#b08d5e'); g.cyl(x, 0.9, ftq, 0.2, 0.22, { segs: 10, r1: 0.24 }); continue; }
        g.mat('weave', kit ? [RUE.kwhite, RUE.deep, RUE.leaf][i % 3] : [TH2[i % 3], '#f3eee3', '#ece4d2'][(i + seed) % 3]); g.box(x - 0.18, 0.9, ftq - 0.16 + (i % 2) * 0.1, x + 0.18, 0.9 + hgt, ftq + 0.12 + (i % 2) * 0.1, { bevel: 0.01 });
      }
    });
    F.solid(s, ftx - ftL / 2, 0, ftq - 0.45, ftx + ftL / 2, 0.9, ftq + 0.45);
    if (openNow) for (const sz of [-1, 1]) F.spot(s, 'work', ftx + sz * 0.6, 0, ftq + sz * 0.8, sz > 0 ? Math.PI : 0, { tags: ['room', 'rotaroom', 'laundry'] });
  }
  // chairs under the window, for whoever is waiting for their third
  for (const [l0, l1] of SH.beds) { const n = Math.min(4, Math.floor((l1 - l0) / 0.62)); for (let i = 0; i < n; i++) { const x = l0 + 0.31 + i * 0.62; F.prop(s, 'chair', x, 0, 0.75, 0, { wood: RUE.fallow }, openNow && i % 2 === 0 ? {} : { noSpots: true }); } }
  // lamps over the slates
  F.lamp(s, 'strip', -sw / 2 + 0.3, H - 0.05, bq - 0.6, { to: [sw / 2 - 0.3, H - 0.05, bq - 0.6], K: 3400, power: 0.7 * (openNow ? 1 : 0.25), clip, range: 4.5 });
  F.lamp(s, 'globe', 0, H, D * 0.45, { drop: 0.6, K: 3000, power: 0.55 * (openNow ? 1 : 0.25), clip, range: 5 });
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [ds * Math.max(1.2, ftL / 2 - 0.6 + 0.95), D * 0.44], [0, bq - 1.4]], { width: 1.0 });
  F.path(s, [[doorLx, 1.2], [dx - ds * 0.9, dq], [dx - ds * 0.9, dq + 1.2]], { width: 0.9 });
  F.path(s, [[0, bq - 1.4], [px + ds * 0.8, pq]], { width: 0.9 });
  if (openNow) { const w = F.L(0, D * 0.5); s.loop('murmur', w[0], 1.2, w[1], { vol: 0.07, radius: 6, param: 0.06 }); }
  await tick();

  // ---- things to do ----
  const SX = [-sw / 2 + 0.9, -sw / 6, sw / 6, sw / 2 - 0.9];
  F.interact(s, SX[0], 1.7, bq - 0.7, { radius: 1.2, prompt: 'Read the bed slates', onUse: async (gm) => {
    const hh = hourOf(gm), k = thirdOf(hh);
    await say(gm, lot.name, ['A row a bed, three names to a row. It is ' + hhmm(hh) + (k >= 0 ? ', the ' + ['day', 'evening', 'night'][k] + ' third.' : ', a changeover.'), bedNow(beds[0], hh) + ' ' + beds[0].pillow].concat(beds.slice(1, 4).map((b) => bedNow(b, hh) + ' ' + b.pillow)));
    if (k < 0) await say(gm, lot.name, [pickBy(seed + Math.floor(hh * 2), 'air', ROTA_AIRS)]);
  } });
  for (let i = 1; i <= 3; i++) {
    const kind = kinds[i]; if (!kind || kind === 'swaps') continue;
    F.interact(s, SX[i], 1.6, bq - 0.7, { radius: 1.0, priority: -0.05, prompt: 'Read the ' + (kind === 'daybeds' ? 'day-bed' : kind === 'fryers' ? 'fry' : kind === 'stalls' ? 'stall' : kind === 'wakes' ? 'wake' : kind === 'lines' ? 'lines' : kind.replace(/s$/, '')) + ' slate', onUse: (gm) => say(gm, lot.name, slateRead(kind, hourOf(gm), dayName(gm), seed, W)) });
  }
  F.interact(s, px + ds * 0.6, 1.5, swq, { radius: 1.1, priority: -0.08, prompt: 'Read the swap board', onUse: async (gm) => {
    const mine = flag(gm, 'rue_rota_swap'), ln = swapsHere.slice();
    if (mine) ln.push('And in your own hand: "' + mine + '"' + (tally(gm, 'rue_rota_swap_seen', 1) > 2 ? ' Under it, somebody has chalked: "Taken. See you Saturday."' : ''));
    await say(gm, lot.name, ln);
    if (!gm.ui || !gm.ui.choose || mine) return;
    const opts = [{ label: 'Chalk up a swap: your 15:30 for anybody\'s 07:00', value: 'a' }, { label: 'Chalk up a swap: your bath for a laundry turn', value: 'b' }, { label: 'Leave the board alone', value: null }];
    gm.busy++; let v = null; try { v = await gm.ui.choose(null, 'There is chalk on the ledge.', opts); } finally { gm.busy--; }
    if (!v) return;
    const t = v === 'a' ? 'Swap: a guest\'s 15:30, any day, for anybody\'s 07:00. I am told I snore at both.' : 'Swap: one bath at 22:40 for one laundry turn. Guest, Room ' + (7 + seed % 4) + '.';
    flag(gm, 'rue_rota_swap', t); sfxAt(gm, s, 'chalk', F.L(px, swq)[0], 1.6, F.L(px, swq)[1]); persist(gm);
    await say(gm, keeper, ['Swaps on the board, not in the stairwell. Good. It stays till somebody takes it.']);
  } });
  F.interact(s, px + ds * 0.6, 1.3, pq, { radius: 1.1, priority: -0.1, prompt: 'Look in the pigeonholes', onUse: (gm) => say(gm, lot.name, ['Pigeonholes, one hole to a bed, and so one to three people. The label under the nearest: "' + pigLabel + '".', PIGEON_IN[(seed + tally(gm, 'rue_rota_pig', 1)) % PIGEON_IN.length]]) });
  F.interact(s, ds * (iw - 0.6), 1.5, dq, { radius: 1.0, priority: -0.12, prompt: 'Look at the key board', onUse: (gm) => { const hh = hourOf(gm), m = 27, n = Math.round(m * (thirdOf(hh) < 0 ? 0.5 : 0.35)); return say(gm, lot.name, [fill(KEYS_LINE[seed % KEYS_LINE.length], { n, m }), 'Under the hooks, in paint that has been painted over twice: "A key gone is a third asleep. Do not knock."']); } });
  F.interact(s, dx, 1.3, dq, { radius: 1.4, kind: 'talk', prompt: () => (open() ? 'Talk to ' + keeper.name : 'The keeper\'s desk'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, ['The desk, the ledger shut, the lamp low. A card: "Back at 06:00. Rota changes on the board, not under my door."']); return; }
    const k = tally(gm, 'rue_rota_t', 1);
    if (k === 1 || !(gm.flags && gm.flags.rue_rota_thirds)) {
      flag(gm, 'rue_rota_thirds', true);
      await say(gm, keeper, ['Everyone under fifty on this stair is a Third. Born in the years every household had a third child by right: half again as many babies as a normal year.', 'Now they are grown, and there are not shares enough to go round. So they sleep in thirds. Three to a bed, a third of a day each.', KEEPER[0]]);
      find(gm, 'the-thirds'); custom(gm, 'A Third'); persist(gm); return;
    }
    const kr = KEEPER_REGION[rid] || KEEPER_REGION.lodgings, ln = [KEEPER[(seed + k) % KEEPER.length], kr[(seed + k) % kr.length]];
    if (thirdOf(hourOf(gm)) < 0) ln.push('Changeover. Listen: that\'s the stair. Three hundred people turning their sheets.');
    await say(gm, keeper, ln);
  } });

  s.zoneBox({ id: lot.id, place: 'rue-rotaroom', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'beds, baths and laundry by the slate' : 'shut till 06:00'), ambience: openNow ? 'shop' : 'quiet', reverb: 'room', cell: info.key, trade: lot.trade || lot.use, front: lot.front });
  M.done(rid + ' slates ' + kinds.join('/') + (openNow ? ' open' : ' shut') + ' signs ' + F.signMs.toFixed(1) + ' ms');
  void ROOM_PROPS;
}

registerLot('room.rotaroom', buildRota);
export const place = { id: 'rue-lots-rooms-rota', name: 'Rue: the rota room', order: 2, always: true, build() {} };
