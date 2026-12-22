// Kittiwake's broth shop (shop.bulbs): broth, light and salty, in lidded bulbs on a warm brass rack on the 65 degree
// loop; three urns and a tap board; a returns rack where the bulbs come back; a ledge to drink at for those who stop.
// In the Day-sleeper quarters it keeps the crews' hours (16:00 to 10:00) and is shuttered and dim by day; in the shed
// quarters it opens for the changes; every region dresses it its own way (content/drums/kittiwake.md, section 5, bulbs).
import { registerLot, say, note } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { frameOf, shell, counterAcross, windowBed, queueSpots, potL, buy } from '../../places/lots_shops_food_kit.js';
import { BIRD, LININGS, where, palOf, clothOf, personName, pickBy, hourOf, within, hourWord, n0, find, custom, meter, bulbL, pairL } from './lots_shops_kit.js';
import { BULB_HOURS, BULB_ASK, BULB_REGION, BULB_CARD, BULB_TAPS, BULB_CLOSED, BULB_RETURN } from './lots_shops_words.js';

// a region's notice for the chalk board by the ledge (section 3's notices, and the drum's own)
const BULB_NOTICE = {
  common: [['BLOCK COURT', 'Thursday 19:00', 'a rack of bulbs', 'for the court'], ['THE GREEN ONE', 'Fridays, always', 'nobody knows', 'which green'], ['LOST', 'one bulb, blue lid', 'it was on the stair', 'it is always the stair']],
  shed: [['CHANGE', '22:00 and 04:00', 'tea at the change', 'tins on the left'], ['SUPPER TINS', 'labelled tins only', 'left shelf', 'blue lid: whose?'], ['WALKING CLUB', 'Sunday, deck 27', 'right round, 18.2 km', 'bulbs for the road']],
  league: [['LOW DECKS LEAGUE', 'Heavyside 41', 'Long Shed Eleven 38', 'Breakside 36'], ['FINAL', 'Sunday 15:00', 'the League Hall', 'bulbs at half time'], ['FOR VISITORS', 'axis flies true', 'spin sinks', 'anti floats']],
  loft: [['READY FOR THE HALL', 'Lane 1: all five', 'Lane 4: two', 'big aunts: see us'], ['CLASS NIGHTS', 'two evenings a week', '18:30 to 21:00', 'both counts posted'], ['BAND 17:35', 'core 17:57', 'broth before', 'and broth after']],
  night: [['DIM ON PURPOSE', 'people are asleep', 'lamps up at 16:00', 'whisper your order'], ['NET CREW', 'front wall: Mon Thu Sat', 'back wall: Tue Fri Sun', 'Wednesday: sleep'], ['BREAKFAST 16:00', 'broth, jook water', 'milk tea', 'supper 06:00, colder']],
  terrace: [['TEA RAIL', 'milk tea 0.15', 'two handles', 'sit if you like'], ['REMAKING', '22 pairs this week', 'bulbs for the bench', 'hems by good eyes'], ['THE HOLLOW', '14 seconds by lift', 'take a bulb', 'bring it back']],
};

async function buildBulbs(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.bulbs', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = BULB_HOURS[W.rid] ? W.rid : 'common', pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, bs = r.sign(), doorSide = r.i(-1, 1);
  const h = hourOf(game), hours = BULB_HOURS[rid], open = () => within(hourOf(game), hours), openNow = within(h, hours);
  const dim = rid === 'night' && !openNow, lids = clothOf(r, 4).concat([BIRD.kingfisher, BIRD.goldfinch]);
  const SH = shell(s, F, lot, { floor: pal.floor, wall: pal.wall, wallMat: 'plaster', dado: { h: 1.05, mat: 'tile', tint: pal.dado }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, emblem: 'cup', doorLx: doorSide * (iw - 1.4), beam: BIRD.ash, felt: lids.slice(0, 3),
    awningOn: rid !== 'night', pipeSide: bs, pipe: '#c47a45', frieze: lids[0], glow: { sky: dim ? '#c8b8c8' : '#fff4e4', ground: '#b9aa90', power: dim ? 0.14 : 0.24 } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = personName(lot.seed, 'bulbs'), who = { name: kname, colour: '#9fc4e8' };
  await tick();

  // ---- the window: bulbs on a bed, lids in a row of colours; shuttered by day in the Day-sleeper quarters ----
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: lids[1] });
    F.draw(s, 'detail', (g) => { const n = Math.max(2, Math.floor((l1 - l0) / 0.2)); for (let i = 0; i < n; i++) bulbL(g, l0 + 0.1 + i * (l1 - l0 - 0.2) / (n - 1), y, 0.48 + (i % 2) * 0.12, 0.05, '#e8e2d0', lids[i % lids.length]); });
    if (dim) F.draw(s, 'furniture', (g) => { g.mat('panel', BIRD.charcoal); for (let k = 0; k < 9; k++) g.box(l0, 1.4 + k * 0.1, 0.12, l1, 1.48 + k * 0.1, 0.14, { faces: 'zZyY' }); });
  }
  await tick();

  // ---- the counter, the warm rack on it, a tray of lids, the bell ----
  const C = counterAcross(s, F, { qc: D - 3.0, gs: -bs, gap: Math.max(0.9, 2 * iw - 4.6), look: { body: pal.frame, top: BIRD.ash, trim: lids[0], panel: 'tile', panelTint: pal.dado } });
  const rackW = Math.min(1.5, C.cw - 1.3), rackLx = C.cm + bs * 0.15;
  F.prop(s, 'kittiwake.bulbrack', rackLx, C.CT, C.qc + 0.02, Math.PI, { w: +rackW.toFixed(1), d: 0.42, full: openNow ? 0.85 : 0.25, lids: lids.slice(0, 5).join(','), body: rid === 'terrace' ? '#efe4d0' : '#e8e2d0', seed: lot.seed % 5 });
  const trayLx = C.cm - bs * (rackW / 2 + 0.35);
  F.draw(s, 'detail', (g) => {
    g.mat('wood', BIRD.ash); g.box(trayLx - 0.2, C.CT, C.qc - 0.15, trayLx + 0.2, C.CT + 0.02, C.qc + 0.15, { faces: 'xXzZY' });
    for (let i = 0; i < 12; i++) { g.mat('glaze', lids[i % lids.length], { rough: -0.25 }); g.cyl(trayLx - 0.15 + (i % 4) * 0.1, C.CT + 0.02, C.qc - 0.09 + Math.floor(i / 4) * 0.09, 0.022, 0.014, { segs: 7 }); }
    // a bell on the counter, a ribbon on it in the Day-sleeper quarters
    g.mat('cast', '#b08a45', { rough: -0.25 }); g.lathe(trayLx + bs * 0.4, C.qc - 0.1, [[0.05, C.CT], [0.045, C.CT + 0.02], [0.03, C.CT + 0.05], [0.006, C.CT + 0.07]], { segs: 10 });
    if (rid === 'night') { g.mat('weave', BIRD.rose); g.box(trayLx + bs * 0.4 - 0.04, C.CT + 0.035, C.qc - 0.105, trayLx + bs * 0.4 + 0.04, C.CT + 0.045, C.qc - 0.095, { faces: 'yYzZ' }); }
  });
  for (const dx of [-0.28, 0.28]) { const x = C.cm + dx * C.cw; F.prop(s, 'shops-food.shade', x, H, C.qc, 0, { L: 0.95, col: lids[0] }); F.lamp(s, 'bulb', x, H - 1.05, C.qc, { clip, power: dim ? 0.3 : 0.75, K: rid === 'loft' ? 3400 : 2900, range: 3.8 }); }
  await tick();

  // ---- the back counter: three urns, the tap board over them, a stack of filled bulbs keeping warm ----
  const bcW = Math.min(2.6, 2 * iw - 1.4), bcLx = bs * (iw - bcW / 2 - 0.1);
  F.prop(s, 'shops-food.cupboard', bcLx, 0, bq - 0.27, Math.PI, { w: +bcW.toFixed(1), h: 0.9, d: 0.5, body: pal.plinth, top: BIRD.ash });
  const third = pickBy(lot.seed, 'tap', BULB_TAPS[rid]), taps = ['Light and salty', 'The green one', third.charAt(0).toUpperCase() + third.slice(1)];
  for (let k = 0; k < 3; k++) F.prop(s, 'kittiwake.urn', bcLx + (k - 1) * Math.min(0.62, bcW / 3.4), 0.9, bq - 0.3, Math.PI, { band: lids[k], h: 0.46, r: 0.13 });
  F.sign(s, { kind: 'board', title: 'Three taps', lines: [taps[0] + '|0.12', taps[1] + '|0.30', taps[2] + '|0.12', 'Milk tea|0.15', 'Guests|none to pay'], palette: pal.sign }, bcLx, 1.95, bq - 0.02, Math.PI, { w: 1.1, h: 0.62 });
  F.light(s, bcLx, 2.55, bq - 0.35, { to: [bcLx + 0.01, 2.55, bq - 0.35], K: 3000, power: dim ? 0.2 : 0.9, range: 2.6, clip, lamp: true });
  F.spot(s, 'work', bcLx, 0, bq - 0.95, Math.PI, { tags: ['shop', 'bulbs', 'work', 'pour'] });
  await tick();

  // a runner from the door to the counter in lining colours, and string bags of bulbs for carrying on hooks over the ledge
  F.prop(s, 'rug', (doorLx + rackLx) / 2, 0, (1.0 + C.qc - 1.0) / 2, Math.PI / 2 + Math.atan2(rackLx - doorLx, C.qc - 2.0), { w: Math.max(1.6, C.qc - 2.4), d: 0.9, mat: rid === 'terrace' ? 'rush' : 'stripe', a: rid === 'terrace' ? BIRD.ash : lids[1], b: pal.frame }, { noCollide: true });
  F.draw(s, 'deco', (g) => { const x = bs * (iw - 0.04); g.mat('cast', '#9aa6b2'); g.box(x, 2.25, 1.4, x - bs * 0.04, 2.28, 2.9, { faces: 'xXyYzZ' });
    for (let k = 0; k < 3; k++) { const q = 1.6 + k * 0.6; g.mat('weave', BIRD.cord); g.tube([[x - bs * 0.03, 2.25, q], [x - bs * 0.1, 1.95, q - 0.08], [x - bs * 0.1, 1.95, q + 0.08], [x - bs * 0.03, 2.25, q]], 0.004, { segs: 3, caps: false }); for (let j = 0; j < 3; j++) bulbL(g, x - bs * 0.1, 1.72 + (j % 2) * 0.05, q - 0.06 + j * 0.06, 0.045, '#e8e2d0', lids[(k + j) % lids.length]); } });
  // ---- the returns rack on the side wall, a slot under it; the card over the warm rack ----
  const rx = -bs * (iw - 0.1), rq = Math.min(C.qc - 1.2, 2.4 + r.f(0, 0.4));
  F.prop(s, 'kittiwake.returns', rx, 1.0, rq, bs * Math.PI / 2, { w: 1.0, h: 0.8, cols: 6, rows: 4, fill: 0.35 + r.f(0, 0.4), wood: BIRD.ash, seed: lot.seed % 7 });
  F.draw(s, 'furniture', (g) => { g.mat('paint', pal.plinth); g.box(rx - bs * 0.02, 0.62, rq - 0.45, rx + bs * 0.32, 0.98, rq + 0.45, { faces: 'xXyYzZ' }); g.mat('plain', '#1e2328'); g.box(rx + bs * 0.31, 0.88, rq - 0.25, rx + bs * 0.322, 0.93, rq + 0.25, { faces: 'xX' });
    g.mat('plain', '#fbfdff'); for (let k = 0; k < 9; k++) g.box(rx + bs * 0.06, 1.86, rq - 0.4 + k * 0.05, rx + bs * 0.065, 1.95, rq - 0.39 + k * 0.05, { faces: 'xX' }); });
  F.sign(s, { kind: 'plate', text: 'LIDS ON', lines: ['four times as fast'] }, rackLx, 2.3, C.qc + 0.33, Math.PI, { w: 0.6, h: 0.22, glow: 0.4 });
  await tick();

  // ---- the ledge along the other wall, stools, and the region's own corner ----
  const lx = bs * (iw - 0.22), lq0 = 1.3, lq1 = Math.max(lq0 + 1.2, C.qc - 0.9);
  F.draw(s, 'furniture', (g) => { g.mat('wood', BIRD.ash, { rough: -0.1 }); g.box(lx - 0.2, 1.02, lq0, lx + 0.2, 1.06, lq1, { bevel: 0.008 }); g.mat('cast', '#9aa6b2'); for (const q of [lq0 + 0.2, lq1 - 0.2]) g.box(lx + bs * 0.12 - 0.015, 0.7, q - 0.015, lx + bs * 0.12 + 0.015, 1.02, q + 0.015); });
  F.solid(s, lx - 0.2, 0.9, lq0, lx + 0.2, 1.06, lq1);
  const nst = rid === 'terrace' ? 0 : Math.max(1, Math.floor((lq1 - lq0) / 0.75));
  for (let k = 0; k < nst; k++) { const q = lq0 + 0.4 + k * (lq1 - lq0 - 0.8) / Math.max(1, nst - 1); F.prop(s, 'stool', lx - bs * 0.45, 0, q, 0, { wood: BIRD.ash, h: 0.72 }); F.spot(s, 'sit', lx - bs * 0.45, 0.72, q, bs * Math.PI / 2, { tags: ['shop', 'bulbs', 'drink'] }); }
  F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) if (r.chance(0.7)) bulbL(g, lx, 1.06, lq0 + 0.3 + k * (lq1 - lq0 - 0.6) / 2, 0.042, '#e8e2d0', lids[(k + 2) % lids.length]); });
  F.lamp(s, 'globe', lx - bs * 0.5, H, (lq0 + lq1) / 2, { drop: 0.7, K: 2800, power: dim ? 0.1 : 0.7, clip, range: 4.5 });
  const nb = BULB_NOTICE[rid][lot.seed % BULB_NOTICE[rid].length];
  F.sign(s, { kind: 'chalk', title: nb[0], lines: nb.slice(1) }, bs * (iw - 0.01), 1.7, (lq0 + lq1) / 2, -bs * Math.PI / 2, { w: 0.62, h: 0.78 });
  // a tall round table in the middle for those who stop for one, with two bulbs on it
  if (rid !== 'terrace') {
    const tx = bs * (iw - 1.95), tq = Math.max(lq0 + 1.6, C.qc - 2.2);
    F.prop(s, 'table', tx, 0, tq, 0, { w: 0.62, h: 1.05, round: true, wood: BIRD.ash });
    F.draw(s, 'detail', (g) => { bulbL(g, tx - 0.1, 1.05, tq + 0.05, 0.045, '#e8e2d0', lids[2]); bulbL(g, tx + 0.12, 1.05, tq - 0.08, 0.045, '#e8e2d0', lids[3]); });
    if (openNow) for (const a of [0.6, 2.6]) F.spot(s, 'chat', tx + Math.sin(a) * 0.6, 0, tq + Math.cos(a) * 0.6, a + Math.PI, { tags: ['shop', 'bulbs', 'drink'] });
  }
  await regionCorner(s, F, r, rid, { lx, lq0, lq1, bs, iw, D, C, lids, clip, dim, H }, tick);
  await tick();

  // ---- people ----
  const keepLx = C.cm + bs * 0.2;
  if (openNow) {
    F.spot(s, 'counter', keepLx, 0, C.qc + 0.72, Math.PI, { tags: ['shop', 'bulbs'] });
    for (const dx of [-0.5, 0.5]) F.spot(s, 'customer', rackLx + dx, 0, C.qc - 0.85, 0, { tags: ['shop', 'bulbs'] });
    queueSpots(s, F, C, doorLx, rackLx, ['shop', 'bulbs', 'queue'], 3);
    F.spot(s, 'browse', rx + bs * 0.9, 0, rq, -bs * Math.PI / 2, { tags: ['shop', 'bulbs', 'return'] });
  }
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [(doorLx + rackLx) / 2, 2.0], [rackLx, C.qc - 0.85]], { width: 1.1 });
  F.path(s, [[rackLx, C.qc - 0.85], [C.gx, C.qc - 0.85], [C.gx, C.qc + 0.75], [keepLx, C.qc + 0.72], [bcLx, bq - 0.95]], { width: 0.8 });
  F.path(s, [[(doorLx + rackLx) / 2, 2.0], [rx + bs * 0.9, rq]], { width: 0.9 });
  F.path(s, [[(doorLx + rackLx) / 2, 2.0], [lx - bs * 0.9, (lq0 + lq1) / 2]], { width: 0.9 });

  // ---- things to do ----
  const lent = 1400 + (lot.seed % 1200), missing = 6 + (lot.seed % 35), key = 'kw.bulbs.back.' + info.key;
  F.interact(s, rackLx, 1.15, C.qc - 0.5, { radius: 1.0, prompt: () => (open() ? 'Buy a bulb' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'closed', BULB_CLOSED[rid])]); return; }
    const items = [
      { id: 'broth', name: 'Broth in a bulb', price: 0, desc: 'Light and salty, lid on. 0.12 to the block. Guest-right: none to pay.', give: 'lidded-cup', line: 'Lid on. Guest-right: none to pay. Bring the bulb back to any rack.' },
      { id: 'green', name: 'The green one', price: 0.3, desc: 'Nobody knows which green. In a bulb, lidded.', line: 'The green one. Which green? The green one.' },
      { id: 'tea', name: 'Milk tea', price: 0.15, desc: 'Strong, with Mill creamer, in a bulb because you are going somewhere.', line: 'Milk tea, lid on. You are going somewhere. Everybody is.' },
      { id: 'third', name: taps[2], price: 0.12, desc: 'The third tap, in a bulb.', line: 'Third tap. Lid on, walk carefully.' },
    ];
    const it = await buy(gm, F, lot.name, 'Broth 0.12 · guests none to pay · lids on', items, who, W.band);
    if (it) { if (gm.sfxAt) { const w = F.L(rackLx, C.qc); gm.sfxAt('lid-down', s.frame, w[0], 1.0, w[1]); } find(gm, 'four-times-fast'); }
  } });
  F.interact(s, keepLx, 1.5, C.qc + 0.4, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + kname : 'Nobody at the counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'closed2', BULB_CLOSED[rid]), 'Open ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const ask = BULB_ASK[(lot.seed + Math.floor(hourOf(gm) / 4)) % BULB_ASK.length], reg = pickBy(lot.seed, 'reg' + Math.floor(hourOf(gm) / 6), BULB_REGION[rid]);
    await say(gm, who, ask.concat([reg]));
  } });
  F.interact(s, rackLx, 2.0, C.qc - 0.2, { radius: 1.3, prompt: 'Read the card over the rack', priority: -0.2, onUse: async (gm) => {
    find(gm, 'four-times-fast'); custom(gm, 'Lids');
    await say(gm, lot.name, [pickBy(lot.seed, 'card', BULB_CARD), 'Heliox pulls heat out of a drink about four times as fast as air. A lid is the difference between a hot bulb and a cold one, and a lidded bulb does not spill in a leaning cab or at the axis either.']);
  } });
  F.interact(s, rx + bs * 0.5, 1.2, rq, { radius: 1.1, prompt: (gm) => (gm.inv && gm.inv.has && gm.inv.has('lidded-cup') ? 'Bring the bulb back' : 'Read the returns rack'), onUse: async (gm) => {
    const back = lent - missing + (gm.flags[key] || 0);
    if (gm.inv && gm.inv.has && gm.inv.has('lidded-cup')) {
      gm.inv.take('lidded-cup'); gm.flags[key] = (gm.flags[key] || 0) + 1;
      if (gm.sfxAt) { const w = F.L(rx, rq); gm.sfxAt('cup', s.frame, w[0], 1.0, w[1]); }
      await say(gm, lot.name, [BULB_RETURN[(lot.seed + gm.flags[key]) % BULB_RETURN.length], 'The chalk on the rack: "Bulbs back, please. Lent this year ' + n0(lent) + '. Back ' + n0(back + 1) + '. The other ' + n0(Math.max(0, missing - gm.flags[key])) + ' know who they are."']);
      if (gm.story && gm.story.persist) gm.story.persist();
      return;
    }
    await say(gm, lot.name, ['Chalked on the rack: "Bulbs back, please. Lent this year ' + n0(lent) + '. Back ' + n0(back) + '. The other ' + n0(missing - (gm.flags[key] || 0)) + ' know who they are."', pickBy(lot.seed, 'ret', ['Any bulb to any rack. They are all the same bulbs.', 'The slot under the rack is worn pale where a thousand bulbs have gone in lid first.', 'Somebody has written their own name under the count, and crossed it out, and written "sorry".', 'A row of empties lies on its side in the cubbies, lids off, drying.'])]);
  } });
  F.interact(s, bcLx, 1.6, bq - 1.0, { radius: 1.2, priority: -0.3, prompt: 'Read the tap board', onUse: (gm) => say(gm, lot.name, ['The tap board: ' + taps.join(' · ') + '. Milk tea 0.15. Guests: none to pay.', third === BULB_TAPS[rid][0] ? 'The third tap changes by the day and the keeper asks somebody what it is.' : 'The third tap is chalked over an older third tap, and that over an older one.']) });

  // ---- sound and the zone ----
  const kw = F.L(bcLx, bq - 0.6);
  if (openNow) s.loop('kitchen', kw[0], 1.0, kw[1], { vol: 0.12, radius: 6 });
  s.zoneBox({ id: lot.id, place: 'kittiwake-bulbs', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'broth in bulbs, lids on' : 'shut till ' + hourWord(hours[0])), ambience: rid === 'night' && !openNow ? 'quiet' : 'shop', reverb: 'room', cell: info.key, trade: lot.trade, front: lot.front });
  void note; void LININGS; void pairL; void potL;
  M.done(F);
}

// The region's own corner on the wall by the returns rack: what tells you where the shop stands.
async function regionCorner(s, F, r, rid, o, tick) {
  const { bs, iw, C, lids, clip } = o, wx = -bs * (iw - 0.05), q0 = Math.min(C.qc - 1.6, 3.6), q1 = Math.max(q0 + 1.2, C.qc - 0.5), qm = (q0 + q1) / 2;
  if (rid === 'shed') {
    // the supper-tin shelf: labelled tins, a blue lid on most of them
    F.prop(s, 'shops-food.shelf', -bs * (iw - 0.2), 0, qm, bs * Math.PI / 2, { w: +Math.min(1.8, q1 - q0).toFixed(1), h: 1.7, d: 0.34, n: 4, wood: BIRD.ash, lip: BIRD.robin, fill: 'tins', seed: r.i(0, 5) });
    F.spot(s, 'browse', -bs * (iw - 0.9), 0, qm, -bs * Math.PI / 2, { tags: ['shop', 'bulbs', 'tins'] });
  } else if (rid === 'league') {
    // scarves of two elevens hung on the wall, a ball in a string net, a pair of boots by the wall
    F.draw(s, 'deco', (g) => {
      const cols = [[BIRD.greenfinch, BIRD.goldfinch], [BIRD.slate, BIRD.goldfinch], [BIRD.jay, '#fbfdff']];
      for (let k = 0; k < 2; k++) { const c = cols[(r.i(0, 2) + k) % 3], q = q0 + 0.3 + k * 0.7; for (let j = 0; j < 6; j++) { g.mat('knit', c[j % 2], { sway: 0.2 }); g.sheet([wx, 2.2 - j * 0.16, q], [wx, 2.2 - j * 0.16, q + 0.22], [wx + bs * 0.01, 2.04 - j * 0.16, q + 0.22], [wx + bs * 0.01, 2.04 - j * 0.16, q], { nu: 1, nv: 1 }); } }
      const bq = q1 - 0.3; g.mat('plaster', '#e8e2d0', { rough: 0.2 }); g.ball(wx - bs * 0.14, 1.55, bq, 0.11, 0.11, 0.11, { segs: 10, rings: 6 });
      g.mat('weave', BIRD.cord); g.tube([[wx, 1.9, bq], [wx - bs * 0.14, 1.67, bq], [wx - bs * 0.25, 1.55, bq], [wx - bs * 0.14, 1.43, bq], [wx - bs * 0.03, 1.55, bq]], 0.004, { segs: 3, caps: false });
      pairL(g, wx - bs * 0.25, 0, qm, bs * Math.PI / 2, 0.27, '#2b3138', '#1e2328', { boot: true, studs: true });
    });
  } else if (rid === 'loft') {
    // a pair of sleeves hung by the wrists, grey out and lined bright; satchels on hooks
    const lin = lids[0];
    F.draw(s, 'deco', (g) => {
      for (let k = 0; k < 2; k++) { const q = q0 + 0.25 + k * 0.62;
        g.mat('weave', BIRD.slate, { sway: 0.3 }); g.sheet([wx, 2.35, q], [wx, 2.35, q + 0.5], [wx - bs * 0.02, 1.05, q + 0.32], [wx - bs * 0.02, 1.05, q + 0.12], { nu: 2, nv: 4, sag: 0.02, ripple: 0.01 });
        g.mat('weave', lin); g.sheet([wx - bs * 0.03, 2.33, q + 0.05], [wx - bs * 0.03, 2.33, q + 0.16], [wx - bs * 0.04, 1.1, q + 0.16], [wx - bs * 0.04, 1.1, q + 0.13], { nu: 1, nv: 3 });
        g.mat('cast', '#9aa6b2'); g.box(wx, 2.33, q + 0.2, wx - bs * 0.08, 2.37, q + 0.3); }
      for (let k = 0; k < 3; k++) { const q = q1 - 0.2 - k * 0.32; g.mat('leather', [BIRD.slate, '#3a4048', BIRD.charcoal][k]); g.box(wx - bs * 0.02, 1.25, q - 0.12, wx - bs * 0.14, 1.6, q + 0.12, { faces: 'xXyYzZ', bevel: 0.01 }); g.mat('weave', LININGS[(k + 3) % LININGS.length]); g.box(wx - bs * 0.14, 1.5, q - 0.1, wx - bs * 0.145, 1.58, q + 0.1, { faces: 'xX' }); }
    });
  } else if (rid === 'terrace') {
    // a bench with cushions where the elders sit with their bulbs, and a stand of canes nobody uses
    F.prop(s, 'bench', -bs * (iw - 0.32), 0, qm, bs * Math.PI / 2, { w: +Math.min(1.8, q1 - q0).toFixed(1), back: true, wood: BIRD.fawn, metal: '#5e4a40' }, { spot: { tags: ['shop', 'bulbs', 'elders'] } });
    F.draw(s, 'detail', (g) => {
      for (let k = 0; k < 2; k++) { g.mat('knit', [BIRD.jay, BIRD.fawn][k]); g.box(-bs * (iw - 0.18) - 0.2, 0.46, qm - 0.6 + k * 0.7, -bs * (iw - 0.18) + 0.2, 0.52, qm - 0.2 + k * 0.7, { bevel: 0.02 }); }
      const cq = q0 - 0.1; g.mat('cast', '#5e4a40'); g.cyl(wx - bs * 0.15, 0, cq, 0.1, 0.5, { segs: 10, capTop: false });
      g.mat('wood', '#7a5236'); for (let k = 0; k < 3; k++) g.tube([[wx - bs * (0.12 + k * 0.03), 0.05, cq - 0.03 + k * 0.03], [wx - bs * (0.1 + k * 0.035), 0.95, cq - 0.05 + k * 0.04], [wx - bs * (0.16 + k * 0.035), 0.98, cq - 0.05 + k * 0.04]], 0.012, { segs: 5 });
    });
  } else if (rid === 'night') {
    // a crate of bulbs for the long walk to the wall, and a warden's red lamp on its hook
    F.prop(s, 'crate', -bs * (iw - 0.4), 0, qm, 0, { w: 0.6, h: 0.32, d: 0.45, wood: '#7a6a58' });
    F.draw(s, 'detail', (g) => { for (let k = 0; k < 6; k++) bulbL(g, -bs * (iw - 0.4) - 0.2 + (k % 3) * 0.2, 0.32, qm - 0.1 + Math.floor(k / 3) * 0.2, 0.045, '#d6dde6', BIRD.rose); });
    F.lamp(s, 'lantern', -bs * (iw - 0.25), 2.05, qm + 0.7, { tint: BIRD.red, power: 0.5, K: 2000, clip, range: 3 });
  } else {
    // common: herb tubs on a low shelf, and a pram in its berth by the wall
    F.draw(s, 'furniture', (g) => { g.mat('wood', BIRD.ash); g.box(wx, 0.55, q0, wx - bs * 0.32, 0.6, q0 + 1.0, { faces: 'xXyYzZ' }); g.box(wx, 0, q0 + 0.05, wx - bs * 0.3, 0.55, q0 + 0.09, { faces: 'xXzZ' }); g.box(wx, 0, q0 + 0.91, wx - bs * 0.3, 0.55, q0 + 0.95, { faces: 'xXzZ' }); });
    F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) potL(g, wx - bs * 0.16, 0.6, q0 + 0.2 + k * 0.3, 0.09, { pot: ['#b8613d', BIRD.mist, BIRD.greenfinch][k], n: 4, rng: r, layer: k === 1 ? 'fern' : 'leafB' }); });
    F.draw(s, 'furniture', (g) => {
      const px = wx - bs * 0.45, pq = q1 - 0.5; g.mat('paint', lids[1]); g.box(px - 0.28, 0.35, pq - 0.45, px + 0.28, 0.75, pq + 0.45, { bevel: 0.03 });
      g.mat('weave', BIRD.cord); g.ball(px, 0.75, pq - 0.3, 0.28, 0.3, 0.2, { segs: 8, rings: 3, bottom: 0 });
      g.mat('cast', '#3a3632'); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.cyl(px + sx * 0.27, 0.12, pq + sz * 0.33, 0.12, 0.03, { segs: 10 });
    });
  }
  await tick();
  void o.D; void o.lx;
}

registerLot('shop.bulbs', buildBulbs);
export const place = { id: 'kittiwake-lots-shops', name: 'Kittiwake: shops (bulbs)', order: 2, always: true, build() {} };
