// Tansy's centre.fairhall (content/drums/tansy.md, sections 3.6 and 5): the Fair Copy's hall. The court-end third is the
// Mill table, lids and a hatch; the rest is two rows of twenty-four desks facing across the room, each built for two (the
// hand at a sloped board under a lamp, the caller in a cushioned chair at a lectern, facing), a cart lane down the middle
// with the week's papers in grey boxes, and at the far end the disagreement board, carbon blue. Felt on the floor, so that
// forty-eight voices reading at once sound like rain on a roof somewhere else.
// What the player does that leaves a record: sits in a free caller's chair and calls a line for a hand; she writes it,
// reads it back, and gives the player the blue copy of the slip ("Agreed").
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { centre, shell, placePass, pass, tableQ, seating, eaten, keepBlue, wrote, walkways, zone, scatter, blockBoard, startLog, endLog,
  say, note, T, crowds, person, given, num, journal, noticePairs } from './lots_centre_kit.js';
import { TS } from './lots_centre_props.js';
import { FAIR_KEEPER, FAIR_HATCH, DESK_CARD, CALL_LINES, CALL_AFTER, DISAGREE, DIS_SEE } from './lots_centre_words.js';

function hours(h, day) {
  const late = day === 'Thursday' ? 22.5 : 17;
  const desks = (h >= 9 && h < 12) || (h >= 14 && h < late);
  if (h >= 7 && h < 9) return { meal: 'breakfast', open: true, share: 0.4, desks: false };
  if (h >= 12 && h < 14) return { meal: 'noon', open: true, share: 0.7, desks: false };
  if (h >= 18 && h < 20) return { meal: 'supper', open: true, share: 0.6, desks };
  const open = h >= 6.5 && h < (day === 'Thursday' ? 23 : 22);
  return { meal: null, open, share: open ? 0.2 : 0, desks };
}
// the hall's week, from the seed (section 3.6's notice): desks in use 18 to 48, disagreements open 3 to 6
export function fairWeek(info, called) {
  const r = new Rng((info.seed ^ 0xfa12c) >>> 0), desks = r.i(18, 48), pairs = desks * r.i(3, 6) + r.i(0, 20) + (called ? 1 : 0);
  const sheets = pairs * r.i(15, 21), out = Math.round(sheets * r.f(0.12, 0.2)), found = r.i(4, 11), open = r.i(3, Math.min(6, found)), dis = r.shuffle(DISAGREE.slice()).slice(0, open);
  return { desks, pairs, sheets, out, found, fo: found - open, open, dis: dis.map((d) => d.concat([r.i(2, 40)])), box: r.i(3, 31) };
}

async function buildFair(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info } = C;
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(C.hr, C.day), open = hh.open, meal = hh.meal, place = 'tansy-fairhall';
  const called = wrote(C, game, 'called'), wk = fairWeek(info, called), third = Math.max(16, W / 3, C.kU ? C.kU[0] + 6.8 : 0);
  const wallT = C.shop.wall || '#ece4d4', deep = C.felt[0] || TS.carbon;
  placePass(C, 5.6);
  C.pc = C.kU ? C.kU[0] + 3.4 : third - 3.4; C.pass = [C.pc - 2.8, C.pc + 2.8];
  await shell(C, { floor: ['carpet', shadeHex(deep, 0.9)], ceil: ['plaster', '#efe9dc'], H: 3.3, wall: { mat: 'plaster', tint: wallT }, dado: { h: 1.0, mat: 'wood', tint: '#5a4632' }, front: C.fin.tint || wallT,
    bay: { w: 3.0, gap: 1.0, h: 2.6 }, post: TS.carbon, band: TS.copy,
    fascia: { text: info.hall.toUpperCase(), sub: 'the Mill table · callers and hands · neither copy', palette: [TS.carbon, TS.cream, TS.copy] } }, tick);
  // the Mill third: plain floor, tables across the room as in the register hall
  g.mat('speckle', '#d8cfbd'); C.box(T, 0.002, T, third, 0.014, D - T, { faces: 'Y' }); s.flush({ tier: 's' });
  const seats = [], tabs = [];
  for (let u = 5.2; u + 1.2 < third - 0.6; u += 5.4) tabs.push(u);
  for (const u of tabs) { const st = tableQ(C, u, 3.3, 8.4, { top: '#c9b08a', chairs: ['#6b4a32', '#7a5a3a', '#5e4430'], k: [4, 0, 2], seat: C.felt, laid: meal ? 0.7 : 0.25, sitShare: 0.9, tags: ['partners', 'waiting'] }); for (const x of st) seats.push(x); C.prop('lots-halls.pendant', u, 3.3, 5.85, 0, { drop: 1.0, shade: TS.cream }); }
  // a low rail of felt where the desks begin
  g.mat('wood', '#5a4632'); C.box(third, 0, 1.4, third + 0.08, 0.95, 4.2); C.box(third, 0, D - 4.6, third + 0.08, 0.95, D - 1.6); g.mat('felt', deep); C.box(third + 0.01, 0.2, 1.42, third + 0.07, 0.9, 4.18); C.box(third + 0.01, 0.2, D - 4.58, third + 0.07, 0.9, D - 1.62);
  s.flush({ tier: 's' }); C.solid(third, 0, 1.4, third + 0.08, 0.95, 4.2); C.solid(third, 0, D - 4.6, third + 0.08, 0.95, D - 1.6);
  await tick();

  // ---- two rows of twenty-four desks facing across the room, the cart lane down the middle
  const du0 = third + 1.2, du1 = W - 3.4, pitch = (du1 - du0) / 24, desks = [], r = new Rng((info.seed ^ 0xde5c) >>> 0);
  const inUse = new Set(r.shuffle(Array.from({ length: 48 }, (v, i) => i)).slice(0, wk.desks));
  for (const side of [-1, 1]) {
    // q for: the hand's chair, the hand's desk, the caller's stand, the caller's chair
    const hq = side < 0 ? 1.9 : D - 1.9, dq = side < 0 ? 2.55 : D - 2.55, sq = side < 0 ? 3.45 : D - 3.45, cq = side < 0 ? 4.0 : D - 4.0;
    const ah = side < 0 ? 0 : Math.PI, ac = side < 0 ? Math.PI : 0;
    for (let i = 0; i < 24; i++) {
      const u = du0 + pitch * (i + 0.5), n = i + (side > 0 ? 24 : 0), used = inUse.has(n);
      C.prop('tansy.handdesk', u, 0, dq, ah, { wood: ['#6a5038', '#5a4632', '#7a5a3a'][n % 3], shade: used ? '#f2e2c0' : '#d8d0c0' });
      C.prop('tansy.chair', u, 0, hq, ah, { k: n % 4, wood: '#5e4430' });
      C.prop('tansy.callstand', u, 0, sq, ac, { wood: '#6a5038' });
      C.prop('tansy.chair', u, 0, cq, ac, { k: 4, wood: '#5a4632', seat: C.felt[n % C.felt.length] || TS.copy });
      desks.push({ u, n, side, used, hq, cq, ah, ac, dq, sq });
      if (i % 8 === 7) await tick();
    }
  }
  // the desk card, the same on every desk
  const dc = DESK_CARD[0].split('. ');
  for (const d of desks) if (d.n % 2 === 0) C.sign({ kind: 'notice', title: 'At the desk', lines: dc.slice(0, 4).map((x) => x.replace(/\.$/, '')) }, d.u + 0.3, 0.92, d.dq + (d.side < 0 ? 0.24 : -0.24), [0, -d.side], { w: 0.14, h: 0.2, board: false });
  // grey box carts down the lane, labelled
  for (let u = du0 + 2.0, k = 0; u < du1 - 1; u += 5.6, k++) {
    C.prop('tansy.boxcart', u, 0, D / 2, (k % 2) * Math.PI, { n: 3 + (k + info.seed) % 4, seed: k });
    if (k < 4) C.sign({ kind: 'label', text: 'BOX ' + (wk.box + k) + (k === 0 ? ' · FROM THE SPARE · INK BROWN' : k === 1 ? ' · COPYROOM · TO READ' : k === 2 ? ' · WRITTEN OUT · TO LODGE' : ' · MONDAY CART'), palette: [TS.ink] }, u, 1.02, D / 2 + 0.34, [0, 1], { w: 1.1, h: 0.08, board: false });
  }
  await tick();
  return { C, seats, desks, tabs, hh, open, meal, place, wk, called, third, du0, du1, deep };
}

// the disagreement board at the far end, the tally, the desk keeper's table, the hatch
async function fittings(R, tick) {
  const { C, wk, third, du0, open, meal } = R, { g, s, W, D, info } = C;
  // the disagreement board: carbon blue, cards pinned in pairs, first copy and Spare copy
  const bw = Math.min(D - 3.2, 1.2 + wk.dis.length * 1.5), bq0 = D / 2 - bw / 2;
  g.mat('felt', TS.carbon); C.box(W - T - 0.04, 0.9, bq0, W - T, 2.7, bq0 + bw, { bevel: 0.01 }); g.mat('wood', '#4a3a2a'); C.box(W - T - 0.06, 0.86, bq0 - 0.05, W - T, 0.9, bq0 + bw + 0.05); C.box(W - T - 0.06, 2.7, bq0 - 0.05, W - T, 2.74, bq0 + bw + 0.05);
  s.flush({ tier: 's' });
  C.sign({ kind: 'label', text: 'DISAGREEMENTS · NEITHER COPY TO BE CHANGED', palette: [TS.cream] }, W - T - 0.05, 2.55, D / 2, [-1, 0], { w: Math.min(2.6, bw - 0.2), h: 0.12, board: false });
  wk.dis.forEach((d, i) => {
    const q = bq0 + (bw - (wk.dis.length - 1) * 1.5) / 2 + i * 1.5;
    C.sign({ kind: 'notice', title: 'First copy', lines: ['"' + d[1] + '"', d[0], 'open ' + d[3] + ' days'] }, W - T - 0.05, 1.95, q, [-1, 0], { w: 0.34, h: 0.42 });
    C.sign({ kind: 'notice', title: 'Spare copy', lines: ['"' + d[2] + '"', d[0], 'open ' + d[3] + ' days'], paper: '#c3cbe0', palette: ['copy'] }, W - T - 0.05, 1.42, q, [-1, 0], { w: 0.34, h: 0.42 });
  });
  // the tally on the back wall where the desks begin
  const tl = ['desks this week|' + wk.desks, 'pairs called|' + wk.pairs, 'sheets read against the first|' + num(wk.sheets), 'written out|' + wk.out, 'disagreements found|' + wk.found, 'found out|' + wk.fo, 'open|' + wk.open];
  C.sign({ kind: 'board', title: info.name + ' · the desks', lines: tl, palette: [TS.carbon, TS.cream, TS.copy] }, du0 + 1.6, 1.75, D - T - 0.03, [0, -1], { w: 1.5, h: 1.1 });
  // the desk keeper's table with boxes, at the start of the cart lane
  C.prop('table', du0 - 0.2, 0, D / 2, Math.PI / 2, { w: 1.6, d: 0.8, h: 0.76, wood: '#5a4632', top: '#6a5038' });
  for (let i = 0; i < 3; i++) { g.mat('paint', ['#8a8c88', '#9a9a92', '#7c7e7c'][i]); C.box(du0 - 0.45, 0.76 + i * 0.29, D / 2 - 0.5 + (i % 2) * 0.1, du0 + 0.05, 1.04 + i * 0.29, D / 2 + 0.1 + (i % 2) * 0.1); }
  s.flush({ tier: 's' });
  C.prop('tansy.chair', du0 - 1.0, 0, D / 2, Math.PI / 2, { k: 4, wood: '#5a4632', seat: TS.copy });
  if (R.hh.desks || open) C.spot('sit', du0 - 1.0, 0.46, D / 2, Math.PI / 2, { tags: ['keeper', 'desks'] });
  await tick();
  blockBoard(C, { u: 2.4, q: D - T - 0.02, face: [0, -1], role: 'hall keeper', palette: [TS.carbon, TS.cream, TS.copy] });
  const rail = open ? [meal ? 'Today' : 'The Mill table', info.dish[0], 'callers eat first', 'no soup on the desks'] : null;
  await pass(C, { panel: TS.carbon, enamel: TS.carbon, ktile: TS.cream, kdado: TS.copy, kfloor: '#8a8f96', bed: 'hall', place: R.place, shut: !open, rail, quiet: true }, tick);
  noticePairs(C, [[T + 0.02, 2.0, [1, 0]], [T + 0.02, 9.4, [1, 0]]], 9);
}

registerLot('centre.fairhall', async (s, lot, plan, game, tick0) => {
  const R = await buildFair(s, lot, plan, game, tick0), tick = R.C.tk(tick0);
  await fittings(R, tick); life(R);
});

function life(R) {
  const { C, seats, desks, tabs, hh, open, meal, place, wk, third, du0, du1 } = R, { s, W, D, info } = C;
  const S = seating(C, seats, { eye: 1.15, onSit: (gm) => { if (meal) say(gm, 'At the Mill table', [C.turn(gm, 401, ['"Who\'s calling for you today?" "My granddaughter. She reads too fast. I make her do it twice."', 'A caller eats with one hand and marks her place in a sheet with the other.', 'The partners at this end eat quietly, listening to the desks the way people listen to rain.'])]); } });
  // the one desk whose hand has lost her caller for the morning
  const r = new Rng((info.seed ^ 0xca11) >>> 0), cand = desks.filter((d) => d.used), dk = cand.length ? cand[r.i(0, cand.length - 1)] : desks[0];
  const hand = person(info.seed, 12.5), line = C.pick(409, CALL_LINES);
  const sitCaller = { u: dk.u, q: dk.cq, a: dk.ac, spot: null };
  const CS = seating(C, [sitCaller], { eye: 1.15, lid: false, prompt: () => 'Sit in the caller\'s chair', onSit: async (gm) => {
    const h = gm.clock ? gm.clock.hours : C.hr;
    journal(gm, 'caller-and-hand', null);
    if (!(hh.desks || (h >= 9 && h < 12) || (h >= 14 && h < 17))) return say(gm, 'At desk ' + (dk.n + 1), ['The desk is empty. The hand\'s lamp is off and the sheet is under a weight. On the caller\'s lectern, the first copy, face down. Nobody reads ahead.']);
    if (wrote(C, gm, 'called')) return say(gm, hand, ['"Agreed, that one. You\'re back. Box ' + wk.box + '\'s nearly done; my caller came in after all." She nods at the chair. "Sit, if you like. Most guests mumble."']);
    const v = gm.ui && gm.ui.choose ? await busy(gm, () => gm.ui.choose(hand + ', at desk ' + (dk.n + 1), '"My caller\'s gone for the morning. You\'ve a clear voice?"', [{ label: 'Call a line for her', value: 'y' }, { label: 'Not today', value: '' }])) : 'y';
    if (!v) return say(gm, hand, ['"Then sit a while. The quiet is half of it."']);
    await say(gm, 'The first copy', ['It is ' + line[0] + '. You read the line at your finger, aloud, once, not too fast:', line[1]]);
    await say(gm, hand, [C.pick(413, CALL_AFTER)]);
    gm.flags['tansy.called'] = true;
    keepBlue(C, gm, 'called', 'a slip: ' + line[0] + ', one line called at desk ' + (dk.n + 1) + ', ' + info.hall + ', agreed');
    journal(gm, null, 'Neither copy');
  } });
  C.interact({ u: du0 - 0.2, q: D / 2 - 0.9, y: 1.0, radius: 1.8, kind: 'talk', prompt: 'Talk to the desk keeper', onUse: (gm) => say(gm, person(info.seed, 13.3), [C.turn(gm, 419, FAIR_KEEPER), 'Desks in use this week: ' + wk.desks + ' of 48.']) });
  C.interact({ u: C.pc, q: D - 1.5, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? 'Talk to the hall keeper' : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The hatch', ['The shutter is down. A card: BREAKFAST AT SEVEN. THE DESKS AT NINE. NO READING AHEAD.']);
    if (gm.flags['hall:' + info.key]) return say(gm, info.cook, [C.turn(gm, 421, ['Callers eat first. Their voices need it.', 'No soup on the desks.', 'If the hall goes quiet, a disagreement has been found. Eat quietly too.', 'The Mill table is free. The desks are free. The ink is the Spare\'s.'])]);
    await say(gm, info.cook, C.pick(423, FAIR_HATCH).map(C.F));
    eaten(C, gm, 'You eat at ' + info.hall + ', ' + info.name + ', at the Mill table, to the sound of reading.');
    const st = S.guestSeat((x) => Math.abs(x.u - C.pc)); if (st) S.sitAt(gm, st);
  } });
  C.interact({ u: W - 1.4, q: D / 2, y: 1.7, radius: 2.2, prompt: 'Read the disagreement board', onUse: (gm) => { journal(gm, null, 'Neither copy'); return say(gm, 'The disagreement board', wk.dis.map((d) => d[0] + ': first copy "' + d[1] + '", Spare copy "' + d[2] + '". Open ' + d[3] + ' days.').concat([C.pick(427, DIS_SEE)])); } });
  C.interact({ u: du0 + 1.6, q: D - 1.2, y: 1.7, radius: 1.6, prompt: 'Read the tally', onUse: (gm) => say(gm, 'The tally', ['Desks this week ' + wk.desks + ' · pairs called ' + wk.pairs + ' · sheets read against the first ' + num(wk.sheets) + ' · written out ' + wk.out + ' · disagreements found ' + wk.found + ' · found out ' + wk.fo + ' · open ' + wk.open + '.'].concat(R.called ? ['One of the pairs called is yours: a hand has added it in pencil, and a tick.'] : [])) });
  C.interact({ u: desks[2].u, q: desks[2].dq + 0.6, y: 1.0, radius: 1.2, prompt: 'Read the desk card', onUse: (gm) => say(gm, 'The desk card', [C.pick(431, DESK_CARD)]) });
  // people at the desks in hours: pairs reading, a child sent to call for a grandparent
  // the desks' spots stand at every hour (a block can be built before the desks open and stand past them): outside desk
  // hours they are closed to sitters, so the desks fill at nine and two and empty at noon and five
  const deskSpots = [];
  for (const d of desks) if (d.used && d !== dk) deskSpots.push(C.spot('sit', d.u, 0.46, d.hq, d.ah, { tags: ['hand', 'desks', 'elders'] }), C.spot('sit', d.u, 0.46, d.cq, d.ac, { tags: ['caller', 'desks', 'elders'] }));
  let dw = 0;
  s.every((dt, gm) => { if ((dw -= dt) > 0 || !gm.clock) return; dw = 2; const on = hours(gm.clock.hours, gm.clock.dayName ? gm.clock.dayName() : C.day).desks; for (const sp of deskSpots) if (sp.pp) sp.pp.blocked = !on; });
  { deskSpots.push(C.spot('sit', dk.u, 0.46, dk.hq, dk.ah, { tags: ['hand', 'desks', 'elders', 'waiting'] })); if (info.seed % 3 === 0) C.spot('stand', desks[7].u + 0.5, 0, desks[7].cq + 0.5, Math.PI, { tags: ['child', 'caller'] }); C.spot('work', (du0 + du1) / 2, 0, D / 2 + 0.9, Math.PI / 2, { tags: ['cart', 'desks'] }); }
  C.light({ at: [C.uC[0] + 0.8, 2.4, 1.0], to: [C.uC[1] - 0.8, 2.4, 1.0], type: 'tube', color: '#f4ecdc', power: open ? 1.5 : 0.4, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  if (tabs.length) C.light({ at: [tabs[0] - 1, 2.2, 5.85], to: [tabs[tabs.length - 1] + 1, 2.2, 5.85], type: 'tube', color: '#ffe6c2', power: meal ? 2.8 : open ? 1.8 : 0.4, range: 6, lamp: true, radius: 0.4, clip: C.clip });
  for (const q of [2.6, D - 2.6]) C.light({ at: [du0, 2.0, q], to: [du1, 2.0, q], type: 'tube', color: '#ffe2b0', power: hh.desks ? 2.4 : open ? 1.0 : 0.3, range: 5, lamp: true, radius: 0.3, clip: C.clip });
  C.light({ at: [W - 2.2, 2.6, D / 2], type: 'spot', to: [W - T, 1.7, D / 2], cone: 1.0, color: '#fff0d6', power: open ? 2.4 : 0.6, range: 4.5, lamp: true, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.3, D, { sky: '#f2ecde', ground: '#8a8478', power: open ? 0.14 : 0.05 });
  walkways(C, [1.2, D / 2 - 1.0, D - 1.2], 2.4, W - 2.0, [third - 0.6, third + 0.7]);
  if (hh.desks) { C.loop('murmur', (du0 + du1) / 2, 1.2, D / 2, { vol: 0.32, radius: 26, param: 0.55 }); scatter(C, { names: ['paper', 'paper', 'brush', 'book'], every: [0.6, 1.6], vol: 0.18, near: 18, at: () => { const d = desks[Math.floor(Math.random() * desks.length)]; return [d.u, 0.9, d.dq]; } }); }
  if (open && meal) scatter(C, { names: ['lid-down', 'cup', 'lid-up', 'cutlery'], every: [1, 2.4], vol: 0.18, near: 14, at: () => { const st = seats[Math.floor(Math.random() * seats.length)]; return [st.u, 0.9, st.q]; } });
  const sub = !open ? 'the fair hall · shut' : hh.desks ? 'the desks · callers and hands' : meal ? 'the Mill table · ' + meal : 'the fair hall · the desks at nine';
  zone(C, 0, W, { place, sub, bed: hh.desks ? 'quiet' : 'hall', reverb: 'felt', env: { exposure: 1.0, autoKey: 0.14, warmth: 0.3, bloom: 0.05 } });
  crowds(C, [{ hours: [9, 12], tag: 'desks', k: 5 }, { hours: [14, C.day === 'Thursday' ? 22.5 : 17], tag: 'desks', k: 5 }, { hours: [7, 9], tag: 'eat', share: 0.9, k: 3 }, { hours: [12, 14], tag: 'eat', share: 0.9, k: 4 }, { hours: [18, 20], tag: 'eat', share: 0.9, k: 3 }, { hours: [C.day === 'Thursday' ? 23 : 22, 6.5], empty: true }]);
  endLog(C, 'fairhall', seats.length + ' Mill seats, ' + desks.length + ' desks (' + wk.desks + ' in use), ' + wk.open + ' open, ' + (hh.desks ? 'desks' : meal || (open ? 'open' : 'shut')));
}
async function busy(gm, fn) { gm.busy = (gm.busy || 0) + 1; try { return await fn(); } finally { gm.busy--; } }

export const place = { id: 'tansy-lots-centre-fair', name: 'Tansy: the fair hall', order: 3, always: true, build() {} };
