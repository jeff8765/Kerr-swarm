// Kittiwake's turn desk (room.turndesk): where the block keeps its turns and the score (content/drums/kittiwake.md,
// section 5). A counter with a clerk paid by the block; behind, the pigeonholes of turn cards by flat and the slate of
// the next turns; the swap board on the long wall; the petition book on a lectern, both columns on facing pages.
import { say } from '../../city/lots.js';
import { Rng, hashStr } from '../../core/util.js';
import { local, shell, ceilingWorks, trims, KIT_T } from '../../places/lots_rooms_kit.js';
import { BIRD, where, palOf, clothOf, personName, pickBy, hourOf, dayOf, within, hourWord, clock2, n0, find, custom, meter } from './lots_shops_kit.js';
import { TURN_HOURS, TURN_DAYS, SLATE_SUM, SWAPS, SWAPS_REGION, CLERK, CLERK_LAST_YEAR, CLERK_CLOSED, PETITION_FOOT } from './lots_rooms_words.js';

// Class Nights, by the clock: the count rises from the first morning's to the close (Saturday 20:00); read at 21:00
const C0 = [9612330, 8544019], C1 = [10031882, 9207455];
export function classNights(game) {
  const t = (dayOf(game) - 1) * 24 + hourOf(game), k = Math.min(1, Math.max(0, (t - (9 + 40 / 60)) / (44 - (9 + 40 / 60))));
  return { f: Math.round(C0[0] + k * (C1[0] - C0[0])), a: Math.round(C0[1] + k * (C1[1] - C0[1])), k, closed: t >= 44, read: t >= 45 };
}
// this block's share of names on its own pages, by quarter: [for, against] per person
const BLOCK_SHARE = { loft: [0.34, 0.12], night: [0.13, 0.31], terrace: [0.08, 0.07], shed: [0.2, 0.18], common: [0.22, 0.16], league: [0.24, 0.2] };
const NOTICE = {
  common: (cn) => ['LAUNDRY ROTA', 'Sunday evening: decks', '18 to 24, then us', 'swap at the board'],
  shed: (cn) => ['SHIFT TURNS', 'nights swap first', 'works outing, week 6', 'sign the sheet'],
  loft: (cn) => (cn.read ? ['CLASS NIGHTS', 'FOR ' + n0(C1[0]), 'AGAINST ' + n0(C1[1]), 'on the card'] : ['CLASS NIGHTS', 'FOR ' + n0(cn.f), 'AGAINST ' + n0(cn.a), 'ten million: the card']),
  night: (cn) => ['CREW HOURS', 'desk 15:00 to 03:00', 'net out 17:20', 'quiet on the stair'],
  terrace: (cn) => ['READING ALOUD', 'an hour for an hour', 'Tuesdays, the chairs', 'voices extra'],
  league: (cn) => ['FINAL SUNDAY', 'no turns 15:00 to 17:00', 'everyone is at the hall', 'swap accordingly'],
};

export async function buildTurndesk(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.turndesk', tick0), tick = M.tick;
  const L = local(s, lot, tick), Wh = where(plan), info = Wh.info, rid = NOTICE[Wh.rid] ? Wh.rid : 'common', r = new Rng(lot.seed), pal = palOf(r), g = s.g;
  const W = L.W, D = L.D, H = 3.2, big = lot.onCourt || D > 11 || W > 14, cols = clothOf(r, 4);
  const hours = TURN_HOURS[rid], open = () => within(hourOf(game), hours) || (dayOf(game) === 2 && hourOf(game) >= 20 && hourOf(game) < 21.5), openNow = open(), dim = rid === 'night' && !openNow;
  // the block's Hollow turn (by block: every desk in the block agrees), and how far off it is
  const grebe = info.name === 'Grebesill', bh = hashStr('turn' + info.key) >>> 0, td = grebe ? TURN_DAYS[0] : TURN_DAYS[bh % TURN_DAYS.length], weeks = grebe ? 0 : (bh >>> 5) % 8;
  const dWord = weeks === 0 ? td[0] : weeks === 1 ? td[0] + ' week' : td[0] + ' in ' + ['', '', 'two', 'three', 'four', 'five', 'six', 'seven'][weeks] + ' weeks', span = td[0] + ' ' + clock2(td[1]) + ' to ' + clock2(td[2]);
  const left = r.chance(0.5), ks = left ? 1 : -1, dp = left ? 1.5 : W - 1.5;
  const clerkA = personName(lot.seed, 'clerk'), clerkB = personName(lot.seed, 'clerk2'), who = { name: clerkA, colour: '#c8b890' };
  const clip = await shell(L, info, { H, floor: pal.floor, ceil: ['paint', '#f1ead8'], wall: { tint: pal.wall, dado: { h: 1.0, mat: 'panel', tint: pal.dado }, skirt: pal.plinth },
    glow: { sky: '#fff0d8', ground: '#b8a080', power: dim ? 0.12 : 0.34 },
    front: { style: 'house', door: { p: dp, w: 1.2 }, windows: [{ p: left ? 3.0 : 1.0, w: Math.min(3.4, W - 4.4) }], sign: { emblem: 'book', palette: pal.sign, w: 2.6 }, doorTint: pal.dado } });
  M.mark('s1'); await tick();
  ceilingWorks(L, H, { beam: BIRD.ash, every: 2.4, duct: '#c4c0b6', pipe: '#c47a45', side: left ? 'hi' : 'lo' });
  trims(L, H, { rail: 2.3, railTint: '#8a6a4a', band: cols[0], bandH: 0.2 });
  M.mark('s2'); await tick();

  // ---- the counter across the back third, a flap at one end; behind it the turn cards and the slate
  const qc = D - (big ? 3.4 : 2.7), cw = Math.min(big ? 6 : 4.2, W - 3.2), cp = W / 2 - ks * 0.4;
  L.prop('counter', cp, 0, qc, Math.PI, { w: +cw.toFixed(1), d: 0.6, h: 1.0, body: pal.dado, top: BIRD.ash }, { noSpots: true });
  const tcw = Math.min(3.4, W - 3.6);
  L.prop('kittiwake.turncards', W / 2, 0.35, D - 0.33, Math.PI, { w: +tcw.toFixed(1), h: 1.7, wood: BIRD.ash, seed: lot.seed % 5 });
  const slP = left ? W / 2 + tcw / 2 + 0.75 : W / 2 - tcw / 2 - 0.75;
  L.sign({ kind: 'chalk', title: 'THIS BLOCK', lines: ['Hollow: ' + span, 'next: ' + (weeks === 0 ? 'this ' + td[0] : weeks + (weeks === 1 ? ' week' : ' weeks')), 'Spindle: an hour each,', 'every second week, by flat', 'Hall bookings: ask'] }, slP, 1.7, D - 0.18, [0, -1], { w: 0.95, h: 0.9 });
  L.sign({ kind: 'plate', text: 'CLERK', lines: [clerkA + ' 08 to 14 · ' + clerkB + ' 14 to close', 'a block job · 3 kays an hour'] }, cp, 0.7, qc - 0.31, [0, -1], { w: 1.1, h: 0.26 });
  // on the counter: the stamp and its pad, a tray of swap cards, a bell; a rose ribbon tied on the flap in the night quarters
  const sp = cp + ks * 0.5;
  L.detail(() => {
    g.mat('plain', '#2b2622'); L.box(sp - 0.07, 1.0, qc - 0.05, sp + 0.07, 1.012, qc + 0.05); g.mat('felt', BIRD.red); L.box(sp - 0.06, 1.012, qc - 0.04, sp + 0.06, 1.016, qc + 0.04);
    g.mat('wood', '#6a4a30'); L.cyl(sp + 0.16, 1.0, qc, 0.03, 0.02, { segs: 8 }); L.cyl(sp + 0.16, 1.02, qc, 0.012, 0.07, { segs: 6 }); L.lathe(sp + 0.16, qc, [[0.02, 1.09], [0.03, 1.11], [0.001, 1.125]], { segs: 8 });
    g.mat('wood', BIRD.ash); L.box(cp - ks * 0.6 - 0.18, 1.0, qc - 0.12, cp - ks * 0.6 + 0.18, 1.04, qc + 0.12, { faces: 'xXzZ' });
    for (let i = 0; i < 5; i++) { g.mat('paper', [BIRD.mist, '#f3ead6', BIRD.goldfinch, '#f3ead6', BIRD.rose][i]); L.box(cp - ks * 0.6 - 0.15, 1.005 + i * 0.006, qc - 0.1 + (i % 2) * 0.01, cp - ks * 0.6 + 0.13, 1.009 + i * 0.006, qc + 0.08); }
    g.mat('cast', '#b08a45', { rough: -0.25 }); L.lathe(cp - ks * 1.2, qc - 0.1, [[0.05, 1.0], [0.045, 1.02], [0.03, 1.05], [0.006, 1.07]], { segs: 10 });
    if (rid === 'night') { g.mat('weave', BIRD.rose); const fp = cp + ks * (cw / 2 + 0.05); L.box(fp - 0.02, 0.6, qc - 0.32, fp + 0.02, 0.95, qc - 0.3); }
  });
  for (const dx of [-0.25, 0.25]) { const p = cp + dx * cw; L.prop('shops-food.shade', p, H, qc, 0, { L: 0.95, col: cols[0] }); L.lamp('bulb', p, H - 1.05, qc, { clip, power: dim ? 0.12 : 0.65, K: 3100, range: 3.8 }); }
  if (openNow) { L.spot('counter', cp, 0, qc + 0.75, Math.PI, { tags: ['turndesk', 'clerk', 'write'] }); L.spot('customer', cp - ks * 0.3, 0, qc - 0.8, 0, { tags: ['turndesk'] }); L.spot('queue', cp - ks * 0.3, 0, qc - 1.7, 0, { tags: ['turndesk', 'queue'] }); L.spot('queue', cp + ks * 0.5, 0, qc - 0.85, -ks * 0.4, { tags: ['turndesk', 'kids'] }); }
  M.mark('s3'); await tick();

  // ---- the swap board on the long wall on the open side; the petition lectern by the other wall, toward the street
  const swP = left ? W - 0.17 : 0.17, swW = Math.min(big ? 3.4 : 2.4, qc - 2.4), swQ = Math.max(2.2, (KIT_T + qc) / 2 + 0.2);
  L.prop('kittiwake.swapboard', swP, 1.0, swQ, -ks * Math.PI / 2, { w: +swW.toFixed(1), h: 1.1, seed: lot.seed % 9 });
  L.spot('browse', swP - ks * 0.9, 0, swQ, ks * Math.PI / 2, { tags: ['turndesk', 'swaps'] });
  const peP = left ? 1.3 : W - 1.3, peQ = Math.max(KIT_T + 2.6, swQ);
  const cn0 = classNights(game), sh = BLOCK_SHARE[rid];
  L.prop('kittiwake.petition', peP, 0, peQ, ks * Math.PI / 2, { wood: BIRD.ash, fill: 0.55 + cn0.k * 0.35, lean: (sh[0] - sh[1]) * 2 });
  L.spot('read', peP + ks * 0.75, 0, peQ, -ks * Math.PI / 2, { tags: ['turndesk', 'petition', 'read'] });
  L.lamp('spot', peP + ks * 0.2, 2.3, peQ, { clip, cone: [36, 14], power: dim ? 0.2 : 0.55, K: 3300, range: 3 });
  // benches along the front wall for the queue, the region's notice and corner
  L.prop('bench', left ? W - 2.2 : 2.2, 0, KIT_T + 0.55, 0, { w: 1.6, back: true, wood: BIRD.ash }, { noSpots: true });
  for (const dx of [-0.5, 0.1, 0.6]) L.spot('sit', (left ? W - 2.2 : 2.2) + dx, 0.46, KIT_T + 0.55, 0, { tags: ['turndesk', 'waiting'] });
  const cn = classNights(game), nt = NOTICE[rid](cn);
  L.sign({ kind: 'chalk', title: nt[0], lines: nt.slice(1) }, left ? 0.18 : W - 0.18, 1.6, Math.min(qc - 0.8, peQ + 1.6), [ks, 0], { w: 0.62, h: 0.74 });
  const rp = W / 2 - ks * (big ? 2.4 : 1.6), rq = Math.max(KIT_T + 2.0, qc - 2.2);
  if (rid === 'terrace') {
    for (const da of [-0.6, 0.6]) L.prop('chair', rp + Math.sin(da) * 0.7, 0, rq + Math.cos(da) * 0.7, da + Math.PI, { back: 'slat', wood: BIRD.ash, seat: cols[1] });
    L.prop('plant', rp + 0.9, 0, rq + 0.3, 0, {});
    L.spot('sit', rp, 0.44, rq, 0, { tags: ['turndesk', 'reading', 'elder'] });
  } else if (rid === 'shed') {
    L.prop('kittiwake.swapboard', W / 2 + ks * (tcw / 2 + 0.7), 1.0, D - 0.2, Math.PI, { w: 0.9, h: 0.8, n: 6, seed: 11 });
  } else if (rid === 'common') {
    L.detail(() => { g.mat('cane', '#b48a52'); L.cyl(rp, 0, rq, 0.26, 0.42, { segs: 10, capTop: false }); for (let k = 0; k < 4; k++) { g.mat('weave', [BIRD.mist, cols[1], '#f3ead6', cols[2]][k]); L.box(rp - 0.2 + k * 0.1, 0.36, rq - 0.15, rp - 0.1 + k * 0.1, 0.46, rq + 0.15); } });
  } else if (rid === 'loft') {
    L.detail(() => { g.mat('plain', BIRD.red); L.box(peP - 0.3, 1.9, peQ - 0.02, peP + 0.3, 1.95, peQ + 0.02); g.mat('weave', BIRD.goldfinch); for (let k = 0; k < 6; k++) L.box(peP - 0.28 + k * 0.1, 1.6, peQ - 0.01, peP - 0.24 + k * 0.1, 1.9, peQ + 0.01); });
  }
  // the writing table in the middle: swap cards and pencils, chairs round it, for filling in a card or a swap
  const wtP = W / 2 + ks * 0.6, wtQ = Math.max(KIT_T + 2.4, qc - (big ? 3.6 : 2.6));
  if (wtQ < qc - 1.9) {
    L.prop('table', wtP, 0, wtQ, 0, { w: 1.6, d: 0.8, wood: BIRD.ash, top: '#c8b48c' });
    for (const [dp2, dq2, a] of [[-0.45, -0.62, 0], [0.45, -0.62, 0], [-0.45, 0.62, Math.PI], [0.45, 0.62, Math.PI]]) L.prop('chair', wtP + dp2, 0, wtQ + dq2, a, { back: 'slat', wood: BIRD.ash, seat: cols[(dp2 > 0 ? 1 : 2)] });
    L.detail(() => { const tr = new Rng(lot.seed ^ 91); for (let k = 0; k < 7; k++) { const p = wtP + tr.f(-0.65, 0.65), q = wtQ + tr.f(-0.28, 0.28); g.mat('paper', tr.pick([BIRD.mist, '#f3ead6', '#f3ead6', BIRD.goldfinch, BIRD.rose])); L.box(p - 0.07, 0.741 + k * 0.0005, q - 0.05, p + 0.07, 0.743 + k * 0.0005, q + 0.05, { faces: 'Y' }); } g.mat('paint', BIRD.goldfinch); L.tube([[wtP - 0.2, 0.75, wtQ + 0.1], [wtP - 0.05, 0.75, wtQ + 0.14]], 0.004, { segs: 5 }); L.tube([[wtP + 0.3, 0.75, wtQ - 0.1], [wtP + 0.42, 0.75, wtQ - 0.16]], 0.004, { segs: 5 }); });
  }
  // a court room keeps rows of benches facing the counter, for the evenings a count is read out
  if (big) for (let row = 0; row < 2; row++) for (const sg of [-1, 1]) {
    const bp = W / 2 + sg * 1.7 + ks * 0.3, bq = wtQ - 1.9 - row * 1.25;
    if (bq < KIT_T + 1.6) continue;
    L.prop('bench', bp, 0, bq, 0, { w: 2.2, back: true, wood: BIRD.ash }, { noSpots: true });
    for (const dx of [-0.7, 0, 0.7]) L.spot('sit', bp + dx, 0.46, bq, 0, { tags: ['turndesk', 'count', 'waiting'] });
  }
  L.prop('rug', dp + (cp - ks * 0.3 - dp) * 0.5, 0, (1.4 + qc - 1.7) / 2, Math.atan2(cp - ks * 0.3 - dp, qc - 3.1) + Math.PI / 2, { w: Math.max(1.6, Math.hypot(cp - ks * 0.3 - dp, qc - 3.1) - 0.4), d: 0.85, mat: 'stripe', a: cols[3], b: pal.dado }, { noCollide: true });
  L.lamp('globe', W / 2, H, (KIT_T + qc) / 2, { drop: 0.7, K: 2900, power: dim ? 0.15 : 0.7, clip, r: 0.16 });
  M.mark('s4'); await tick();

  // ---- ways
  L.path([[dp, -0.7], [dp, 1.4], [cp - ks * 0.3, qc - 1.7], [cp - ks * 0.3, qc - 0.8]], { width: 1.1 });
  L.path([[dp, 1.4], [peP + ks * 0.75, peQ]], { width: 0.9 });
  L.path([[cp - ks * 0.3, qc - 1.7], [swP - ks * 0.9, swQ]], { width: 0.9 });
  if (wtQ < qc - 1.9) for (const sg of [-1, 1]) L.spot('write', wtP + sg * 0.45, 0.46, wtQ + sg * 0.62, sg < 0 ? 0 : Math.PI, { tags: ['turndesk', 'write', 'swaps'] });
  L.path([[cp - ks * 0.3, qc - 0.8], [cp + ks * (cw / 2 + 0.45), qc - 0.8], [cp + ks * (cw / 2 + 0.45), qc + 0.75], [cp, qc + 0.75]], { width: 0.8 });

  // ---- things to do
  const swaps = SWAPS.slice(); new Rng(lot.seed ^ 13).shuffle(swaps);
  L.interact({ p: slP, q: D - 1.2, y: 1.6, radius: 1.4, prompt: 'Read the turns slate', onUse: (gm) => { custom(gm, 'Hollow turns'); return say(gm, 'The slate', ['THIS BLOCK. Hollow: ' + span + (weeks === 0 ? ', this week.' : ', in ' + weeks + (weeks === 1 ? ' week.' : ' weeks.')) + ' Spindle evenings: an hour each, every second week, by flat number. Hall bookings: ask.', SLATE_SUM]); } });
  L.interact({ p: swP - ks * 0.7, q: swQ, y: 1.5, radius: 1.4, prompt: 'Read the swap board', onUse: (gm) => {
    const n = (gm.flags['kw.swaps.' + lot.id] = (gm.flags['kw.swaps.' + lot.id] || 0) + 1), a = swaps[n % swaps.length], b = swaps[(n + 3) % swaps.length], rg = SWAPS_REGION[rid];
    return say(gm, 'The swap board', ['"' + a + '"', '"' + b + '"', '"' + rg[n % rg.length] + '"', n === 1 ? 'Two signatures make a swap. One signature is a wish. The clerk ticks the swaps in red when both have signed.' : 'Somebody has pinned a card that only says: "Anything for a quiet Tuesday."']);
  } });
  L.interact({ p: peP + ks * 0.6, q: peQ, y: 1.2, radius: 1.1, prompt: 'Read both columns', onUse: (gm) => {
    const c = classNights(gm), pp = info.people || 4000, bf = Math.round(pp * sh[0] * (0.85 + 0.15 * c.k)), ba = Math.round(pp * sh[1] * (0.85 + 0.15 * c.k));
    find(gm, 'class-nights'); custom(gm, 'Both counts posted');
    const head = 'CLASS NIGHTS: the Spindle\'s core for children\'s classes two nights a week, 18:30 to 21:00.';
    const count = c.read ? 'READ AT 21:00 ON SATURDAY. FOR ' + n0(C1[0]) + ' · AGAINST ' + n0(C1[1]) + '. Past ten million: it goes on the next Booking Day card, for the whole drum.'
      : c.closed ? 'CLOSED AT 20:00. The count is read at 21:00 at every turn desk. Last posted: FOR ' + n0(c.f) + ' · AGAINST ' + n0(c.a) + '.'
      : 'The whole drum: FOR ' + n0(c.f) + ' · AGAINST ' + n0(c.a) + '. Ten million puts it on the Booking Day card. Closes Saturday at 20:00.';
    return say(gm, 'The petition book', [head, count, 'This block\'s pages: FOR ' + n0(bf) + ' · AGAINST ' + n0(ba) + '. ' + PETITION_FOOT[(lot.seed + dayOf(gm)) % PETITION_FOOT.length]]);
  } });
  L.interact({ p: cp - ks * 0.3, q: qc - 0.6, y: 1.5, radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to the clerk' : 'The hatch'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', CLERK_CLOSED), 'Turns and swaps ' + hourWord(hours[0]) + ' till ' + hourWord(hours[1]) + '.']); return; }
    const c = classNights(gm);
    if (dayOf(gm) === 2 && hourOf(gm) >= 21 && hourOf(gm) < 21.5) { custom(gm, 'Both counts posted'); await say(gm, who, ['The clerk stands on the stool and reads it out, both columns, as every turn desk in the drum does at nine: "For, ten million, thirty-one thousand, eight hundred and eighty-two. Against, nine million, two hundred and seven thousand, four hundred and fifty-five."', '"Over ten million. It goes on the card." Somebody claps; somebody else says "Count both, please," and the clerk says, "I did."']); return; }
    await say(gm, who, CLERK[(lot.seed + Math.floor(hourOf(gm) / 3)) % CLERK.length](dWord).concat(c.closed && !c.read ? ['Closed at eight. I read the count at nine. Stay if you like; people bring bulbs.'] : []));
  } });
  L.interact({ p: cp + ks * 0.3, q: qc - 0.6, y: 1.2, radius: 1.0, priority: -0.2, prompt: () => (open() ? 'Ask the clerk for last year\'s' : 'The year book on the counter'), onUse: (gm) => { find(gm, 'one-in-three'); return say(gm, open() ? who : 'The year book', CLERK_LAST_YEAR[(lot.seed + dayOf(gm)) % CLERK_LAST_YEAR.length]); } });
  L.interact({ p: sp, q: qc - 0.55, y: 1.1, radius: 0.9, priority: -0.3, prompt: () => (open() ? 'Have your card stamped' : 'The stamp drawer'), onUse: (gm) => {
    if (!open()) return say(gm, lot.name, ['The stamp is locked in the drawer. The clerk takes the key home.']);
    const k = 'kw.stamped.' + info.key, first = !gm.flags[k]; gm.flags[k] = (gm.flags[k] || 0) + 1; L.sfx(gm, 'knock', sp, 1.0, qc);
    return say(gm, who, first ? ['Thump. Your guest card now says ' + info.name.toUpperCase() + ', ' + td[0].toUpperCase() + ' TURN, in red, a little crooked.', '"That gets you into our Hollow turn with us, if you are here for it. Guests go with the block that stamped them."'] : ['"Again? It is already stamped. I will do it again, if you like the noise." Thump.']);
  } });
  L.interact({ p: W / 2, q: qc + 0.2, y: 1.3, radius: 1.3, priority: -0.4, prompt: 'Look at the turn cards', onUse: (gm) => say(gm, 'The turn cards', ['A card for every flat, edged in the colour of its Spindle week: kingfisher, goldfinch, robin and the rest. A child\'s card pulled half out: "swap, see board."', 'The Margin flats have cards too, with a grey edge. ' + pickBy(lot.seed, 'mg', ['One says "guest" and nothing else.', 'One has a guest\'s name in pencil, rubbed out, and another over it.', 'One is new and stiff and has never been used.', 'Under "guest" somebody has drawn a small hat.'])]) });

  s.zoneBox({ id: lot.id, place: 'kittiwake-turndesk', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'turns, swaps, both columns' : 'shut till ' + hourWord(hours[0])), ambience: 'shop', reverb: 'room', cell: info.key });
  M.done();
}
