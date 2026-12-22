// Tansy's centre.registerhall (content/drums/tansy.md, section 5): the block's free Mill table, three meals under lids, and
// the block's page of the Register on a carbon-blue board at the court end, read aloud by the clerk when there is a
// name to read. Holdings: families, prams, the choir that is not very good on Tuesdays. Stacks: the quiet form, felt and
// reading tables in the far bay. Stayers: armchairs at the court end and the petition table beside the board.
// What the player does that leaves a record: signs the hall book's guests' line, written twice; the white stays in the book.
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { centre, shell, placePass, pass, tableQ, seating, eaten, keepBlue, wrote, walkways, zone, scatter, blockBoard, startLog, endLog,
  say, note, T, crowds, person, given, num, guestOf, fromName, journal, bellAt, noticePairs, backSpots, wrap } from './lots_centre_kit.js';
import { TS } from './lots_centre_props.js';
import { REG_FIRST, REG_AGAIN, REG_SHUT, LECTERN, PAPER, BORN_WHERE, DIED_AFTER, READ_CLOSE, QUIET_NOTE, CHOIR_NOTE,
  PETITION_DAY, PETITION_UNDER, PEN, STAYER_TALK, HARTSEASE_NOTE } from './lots_centre_words.js';

function hours(h, rid) {
  if (h >= 7 && h < 9) return { meal: 'breakfast', open: true, share: 0.5 };
  if (h >= 12 && h < 14) return { meal: 'noon', open: true, share: 0.65 };
  if (h >= 18 && h < 20) return { meal: 'supper', open: true, share: 0.85 };
  const open = rid === 'stayers' ? h >= 6.5 && h < 21.5 : h >= 6.5 && h < 22.5;
  return { meal: null, open, share: open ? (rid === 'holdings' ? 0.3 : 0.2) : 0 };
}

// The block's year on the board, from its seed (section 5): born and died 16 to 32, places 14 to 28, third by leave 0 or
// 1 (2 in one block in forty), placed 0 (1 in 270). Hartsease has its third chair, Brynja Quaresma's.
export function blockYear(info, dayN) {
  const r = new Rng((info.seed ^ 0x5e9157) >>> 0);
  const y = { born: r.i(16, 32), died: r.i(16, 32), places: r.i(14, 28), third: r.next() < 1 / 40 ? 2 : r.next() < 0.5 ? 1 : 0, placed: r.next() < 1 / 270 ? 1 : 0, draw: 196 - ((dayN || 1) - 1) };
  y.hartsease = info.L === 6 && info.i === 0 && info.j === 8;
  if (y.hartsease) y.third = Math.max(1, y.third);
  return y;
}
// whether a name is read tonight (about one evening in three; always at Hartsease this week), and whose
function reading(C, y) {
  const info = C.info, r = new Rng((info.seed * 31 + C.dayN * 977) >>> 0), on = y.hartsease || r.next() < 0.36;
  if (!on) return null;
  const kind = y.hartsease ? 'third' : r.pick(['born', 'born', 'died', 'died', 'place']), d = info.d0 + r.i(0, Math.max(0, info.d1 - info.d0));
  const a = person(info.seed + C.dayN * 7, 1.1), p1 = given(info.seed + C.dayN, 2.2), p2 = given(info.seed + C.dayN, 3.3), fam = a.split(' ')[1];
  if (kind === 'born') return { kind, lines: ['"Hush. Reading."', 'Born, ' + a + ', to ' + p1 + ' and ' + p2 + ', ' + r.pick(BORN_WHERE).replace('{d}', d) + '.'] };
  if (kind === 'died') { const age = r.i(78, 104), who = r.pick(DIED_AFTER); return { kind, lines: ['"Hush. Reading."', 'Died, ' + a + ', aged ' + age + ', ' + who + '.', 'A place passes. The clerk will read it next week, when the family have chosen.'] }; }
  if (kind === 'place') { const heir = p1 + ' ' + fam, w = r.i(19, 38); return { kind, lines: ['"Hush. Reading."', 'A place passed: ' + a + '\'s, to ' + heir + ', aged ' + (w + r.i(10, 18)) + ', who waited ' + w + ' years for it.', '"She is a mother," the clerk adds, which is not in the book, and the hall laughs.'] }; }
  return { kind, lines: ['"Hush. Reading."', 'By leave of the Register, a third chair at Hartsease: Brynja Quaresma, to Inga and Tomas Quist, deck 54.', 'The clerk reads it twice, because it is the first in the block for eleven years, and the hall stands for the second reading though nobody asked it to.'] };
}

async function buildRegister(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info, rid } = C;
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(C.hr, rid), open = hh.open, meal = hh.meal, place = 'tansy-registerhall';
  const quiet = rid === 'stacks', stay = rid === 'stayers', hold = rid === 'holdings' || (!quiet && !stay);
  const y = blockYear(info, C.dayN), rd = reading(C, y), readingNow = !!rd && C.hr >= 18 && C.hr < 18.75;
  const wallT = C.shop.wall || TS.cream, deep = C.felt[0] || TS.copy;
  const floor = quiet ? ['speckle', '#b9b8ae'] : stay ? ['carpet', shadeHex(C.felt[1] || TS.rose, 0.85)] : ['terrazzo', '#d8cfbd'];
  placePass(C, 6.4);
  await shell(C, { floor, ceil: ['plaster', '#f2ecdf'], H: 3.3, wall: { mat: quiet ? 'panel' : 'plaster', tint: wallT }, dado: { h: 1.0, mat: 'paint', tint: deep }, front: C.fin.tint || wallT,
    bay: { w: 3.2, gap: 0.9, h: 2.6 }, post: TS.carbon, band: TS.copy, fascia: { text: info.hall.toUpperCase(), sub: 'the Mill table · readings at six', palette: [TS.carbon, TS.cream, TS.gold] } }, tick);

  // ---- bays of twelve metres, two tables of fourteen across the room in each
  const endRes = quiet ? 12.5 : hold ? 6.5 : 2.5, u0 = stay ? 7.6 : 5.2, tq0 = 3.3, tq1 = 8.4;
  const tables = [], gaps = [];
  for (let b = u0; b + 6 <= W - endRes + 0.01; b += 6) tables.push(b + 3);
  for (let i = 1; i < tables.length; i++) gaps.push((tables[i - 1] + tables[i]) / 2);
  const woods = ['#7a5a3a', '#8a6a46', '#6b4a32', '#9a7650', '#5e4430'], seats = [];
  for (let i = 0; i < tables.length; i++) {
    const st = tableQ(C, tables[i], tq0, tq1, { top: '#c9b08a', chairs: woods, k: [0, 1, 2, 3], seat: stay ? C.felt : null, laid: meal ? 0.7 : 0.25, sitShare: 0.92, tags: hold ? ['families'] : stay ? ['elders'] : ['quiet'] });
    for (const x of st) seats.push(x);
    for (const q of [4.6, 7.1]) C.prop('lots-halls.pendant', tables[i], 3.3, q, 0, { drop: 1.0, shade: i % 2 ? TS.copy : TS.cream });
    if (i % 2) await tick();
  }
  await tick();

  // ---- the register board at the court end: carbon blue, cream letters, under a hood lamp; the paper copy on a shelf under it
  const bq = D / 2, title = info.name.toUpperCase() + ' · THIS YEAR';
  const lines = ['Born|' + y.born, 'Died|' + y.died, 'Places passed|' + y.places, 'Third by leave|' + y.third, 'Placed|' + y.placed, 'Draw Day in|' + y.draw + ' days'];
  g.mat('wood', TS.ink); C.box(T, 0.78, bq - 1.92, T + 0.06, 2.92, bq + 1.92, { bevel: 0.01 });
  g.mat('paint', TS.carbon); C.box(T - 0.02, 2.98, bq - 1.95, T + 0.45, 3.12, bq + 1.95, { bevel: 0.02 });
  g.mat('paint', shadeHex(TS.carbon, 1.5), { emissive: 0.8, lamp: true }); C.box(T + 0.1, 2.97, bq - 1.8, T + 0.4, 2.98, bq + 1.8, { faces: 'y' });
  s.flush({ tier: 's', cast: true });
  C.sign({ kind: 'board', title, lines, palette: [TS.carbon, TS.cream, TS.gold] }, T + 0.07, 1.85, bq, [1, 0], { w: 3.6, h: 2.0, board: false });
  C.light({ at: [T + 0.7, 3.0, bq], type: 'spot', to: [T, 1.7, bq], cone: 0.95, color: '#fff0d6', power: open ? 3.4 : 1.2, range: 5, lamp: true, clip: C.cl(0, -0.2, bq - 3, 5, 3.3, bq + 3, 0.05) });
  // the shelf of sheets, a week to a sheet, tied in years
  g.mat('wood', '#6b4a32'); C.box(T, 0.52, bq - 1.8, T + 0.36, 0.56, bq + 1.8, { bevel: 0.006 }); C.box(T, 0, bq - 1.8, T + 0.36, 0.06, bq + 1.8);
  for (const e of [-1.78, 0, 1.78]) C.box(T, 0.06, bq + e - 0.02, T + 0.36, 0.52, bq + e + 0.02);
  for (let i = 0; i < 12; i++) { const q = bq - 1.65 + i * 0.28, h = 0.08 + ((i * 7 + C.salt) % 5) * 0.02; g.mat('paper', i % 3 === 2 ? '#c3cbe0' : '#efe7d4'); C.box(T + 0.04, 0.56, q, T + 0.3, 0.56 + h, q + 0.22); C.box(T + 0.04, 0.06, q, T + 0.3, 0.06 + h * 1.6, q + 0.22); }
  s.flush({ tier: 's' });
  C.solid(0, 0, bq - 1.95, T + 0.38, 0.6, bq + 1.95);
  C.sign({ kind: 'label', text: 'THE SECOND COPY · A WEEK TO A SHEET', palette: [TS.cream] }, T + 0.37, 0.4, bq, [1, 0], { w: 1.2, h: 0.1 });
  // a strip of carpet where the family stands, and the lectern
  g.mat('felt', TS.red); C.box(0.7, 0, bq - 1.3, 3.2, 0.012, bq + 1.3, { faces: 'Y' }); g.mat('felt', TS.gold); C.box(0.7, 0.012, bq - 1.3, 3.2, 0.014, bq - 1.2, { faces: 'Y' }); C.box(0.7, 0.012, bq + 1.2, 3.2, 0.014, bq + 1.3, { faces: 'Y' });
  s.flush({ tier: 's' });
  C.prop('tansy.lectern', 1.9, 0, bq + 2.15, -Math.PI / 2 - 0.5, { wood: '#4a3a2a' });
  C.sign({ kind: 'notice', title: 'Readings at 18:00', lines: ['The family stands.', 'Everyone else stays seated', 'and stops eating.', 'Lids on while a name is read.'] }, T + 0.02, 1.5, bq + 2.35, [1, 0], { w: 0.3, h: 0.4 });
  await tick();
  return { C, seats, tables, gaps, hh, open, meal, place, quiet, stay, hold, y, rd, readingNow, bq, deep };
}

// the three forms: the far bay of the Stacks, the court end of the Stayers, the families and the choir of the Holdings
async function forms(R, tick) {
  const { C, quiet, stay, hold, bq, open, deep } = R, { g, s, W, D } = C;
  if (quiet) {
    // the far bay: felt on the walls and the floor, four reading tables, one book, one lamp, one person each
    const fu = W - 12.3;
    g.mat('felt', shadeHex(deep, 0.9)); C.box(fu, 0.004, 1.2, W - T - 0.3, 0.016, D - 1.2, { faces: 'Y' });
    for (let u = fu + 0.3; u < W - 1.2; u += 2.4) for (const q of [T + 0.03, D - T - 0.05]) { g.mat('felt', C.felt[(Math.round(u) + (q > 6 ? 1 : 0)) % C.felt.length] || deep); C.box(u, 1.05, q, u + 2.0, 2.65, q + 0.02, { bevel: 0.01 }); }
    for (let q = 1.3; q < D - 2.5; q += 2.4) { g.mat('felt', C.felt[Math.round(q) % C.felt.length] || deep); C.box(W - T - 0.05, 1.05, q, W - T - 0.03, 2.65, q + 2.0, { bevel: 0.01 }); }
    s.flush({ tier: 's' });
    R.reading = [];
    for (let i = 0; i < 6; i++) {
      const u = fu + 2.6 + (i % 3) * 3.2, q = i < 3 ? 3.6 : D - 4.4;
      C.prop('table', u, 0, q, 0, { w: 1.3, d: 0.75, h: 0.74, wood: '#6b4a32', top: '#7d5c40' });
      C.prop('tansy.chair', u, 0, q - 0.75, 0, { k: 4, wood: '#5a4632', seat: C.felt[i % C.felt.length] });
      C.prop('lots-halls.tablelamp', u + 0.45, 0.74, q + 0.15, 0, { shade: '#e8e4d6' });
      g.mat('paper', ['#7a3b3b', '#34466e', '#3f6b3a'][i % 3]); C.box(u - 0.22, 0.74, q - 0.18, u + 0.1, 0.78, q + 0.05); s.flush({ tier: 's' });
      C.spot('sit', u, 0.46, q - 0.75, 0, { tags: ['read', 'quiet'] });
      R.reading.push([u, q]);
    }
    C.sign({ kind: 'notice', title: 'Quiet before ten', lines: ['Night keepers sleep', 'on decks 30 to 33.', 'Write it down instead.', 'Keep a copy.'] }, fu + 0.4, 1.6, T + 0.05, [0, 1], { w: 0.42, h: 0.56 });
    C.sign({ kind: 'notice', title: 'Quiet before ten', lines: ['Write it down instead.', 'Keep a copy.'], paper: '#c3cbe0' }, fu + 0.9, 1.5, T + 0.05, [0, 1], { w: 0.3, h: 0.4 });
    C.light({ at: [fu + 1, 2.4, D / 2], to: [W - 1, 2.4, D / 2], type: 'tube', color: '#e6edf3', power: open ? 1.8 : 0.4, range: 6, lamp: true, radius: 0.5, clip: C.clip });
    R.quietAt = fu;
  }
  if (stay) {
    // armchairs at the court end, in front of the board, the elders' end
    R.arm = [];
    for (let i = 0; i < 6; i++) {
      const u = 4.4 + (i % 2) * 1.3, q = bq - 3.6 + Math.floor(i / 2) * 3.6 + (i % 2 ? 0.5 : -0.4), a = -Math.PI / 2 + (q - bq) * 0.12;
      if (Math.abs(q - bq) < 1.4 && i % 2 === 0) continue;
      C.prop('tansy.armchair', u, 0, q, a, { cloth: C.felt[i % C.felt.length] || TS.fern, wood: '#5a4632' });
      C.spot('sit', u, 0.44, q, a, { tags: ['elders', 'talk', 'armchair'] });
      R.arm.push([u, q, a]);
    }
    // the petition table beside the board
    const pq = D - 2.1;
    C.prop('table', 1.3, 0, pq, Math.PI / 2, { w: 1.5, d: 0.8, h: 0.74, wood: '#6b4a32', top: '#8a6a46' });
    g.mat('paper', '#efe7d4'); C.box(1.0, 0.74, pq - 0.45, 1.5, 0.82, pq + 0.1); g.mat('paper', '#c3cbe0'); C.box(1.0, 0.74, pq + 0.15, 1.5, 0.8, pq + 0.6);
    g.mat('weave', TS.gold); for (let i = 0; i < 9; i++) C.box(1.02 + i * 0.05, 0.6, pq - 0.47, 1.04 + i * 0.05, 0.82, pq - 0.46, { faces: 'q' });
    s.flush({ tier: 's' });
    const day = C.day, pt = day === 'Friday' || (day === 'Thursday' && C.hr >= 12) ? PETITION_DAY.after : PETITION_DAY[day] || PETITION_DAY.Tuesday, ps = pt.split(' · ');
    C.sign({ kind: 'board', title: ps[0], lines: ps.slice(1), palette: [TS.rose, TS.cream, TS.gold] }, T + 0.06, 1.75, pq, [1, 0], { w: 1.3, h: 1.1 });
    R.petition = pt; R.pq = pq;
    C.spot('stand', 2.1, 0, pq, -Math.PI / 2, { tags: ['elders', 'petition'] });
  }
  if (hold) {
    // prams parked at the far end, the choir's stands, small stools for small people
    const fu = W - 3.6;
    for (let i = 0; i < 3 + (C.salt % 2); i++) C.prop('tansy.pram', W - 0.9, 0, 1.6 + i * 1.1, -Math.PI / 2 + 0.2 * (i % 2), { cover: [TS.copy, TS.pink, TS.oat, TS.calyx][(i + C.salt) % 4] });
    R.stands = [];
    for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.225, u = fu - Math.cos(a) * 0.6, q = D / 2 + 1 + Math.sin(a) * 3.2; C.prop('tansy.musicstand', u, 0, q, Math.PI / 2 + a * 0.5, {}); R.stands.push([u + 0.6, q]); }
    C.sign({ kind: 'notice', title: 'Choir', lines: wrap(C.pick(41, CHOIR_NOTE)[0], 20) }, W - T - 0.04, 1.55, D / 2 + 4.4, [-1, 0], { w: 0.34, h: 0.46 });
    R.choirAt = fu;
  }
  await tick();
}

// the hall book on its stand by the court-end bay, the block board, the hatch and the trolley
async function fittings(R, tick) {
  const { C, open, meal, bq } = R, { g, s, W, D, info } = C;
  C.prop('tansy.callstand', 1.3, 0, 2.3, Math.PI / 2, { wood: '#4a3a2a' });
  C.sign({ kind: 'label', text: 'HALL BOOK · GUESTS SIGN HERE', palette: [TS.carbon] }, 1.3, 1.25, 2.6, [0, -1], { w: 0.7, h: 0.1, board: false });
  blockBoard(C, { u: 3.0, q: D - T - 0.02, face: [0, -1], role: 'hall keeper', palette: [TS.carbon, TS.cream, TS.gold], lines: R.y.hartsease ? ['third chair|Brynja Quaresma'] : [],
    extra: R.y.hartsease ? HARTSEASE_NOTE : [] });
  const rail = open ? [meal ? 'Today' : 'The Mill table', info.dish[0], meal ? meal + ' until ' + { breakfast: 'nine', noon: 'two', supper: 'eight' }[meal] : 'seconds on the trolley', 'readings at six'] : null;
  await pass(C, { panel: TS.carbon, enamel: TS.carbon, ktile: TS.cream, kdado: TS.copy, kfloor: '#8a8f96', bed: 'hall', place: R.place, shut: !open, rail, quiet: R.quiet && C.hr < 10 }, tick);
  // the trolley of clean lids and bowls by the hatch
  const tu = C.pass[1] + 2.6;
  C.prop('tansy.boxcart', tu, 0, D - 1.0, 0, { n: 0 });
  for (let i = 0; i < 4; i++) C.prop('lots-halls.stack', tu - 0.45 + i * 0.3, 0.58, D - 1.0, 0, { n: 6 + (i % 2) * 2, glaze: i % 2 ? TS.copy : TS.cream }, { noCollide: true });
  for (let i = 0; i < 3; i++) C.prop('lots-halls.stack', tu - 0.3 + i * 0.3, 0.15, D - 1.0, 0, { n: 8, glaze: TS.oat }, { noCollide: true });
  C.spot('work', tu - 1.0, 0, D - 1.6, Math.PI / 2, { tags: ['hall', 'serve', 'lids'] });
  R.tu = tu;
  noticePairs(C, backSpots(C, 5, 5, W - (R.quiet ? 13 : R.hold ? 7 : 3)).map((u) => [u, D - T - 0.02, [0, -1]]), 3);
  await tick();
}

registerLot('centre.registerhall', async (s, lot, plan, game, tick0) => {
  const R = await buildRegister(s, lot, plan, game, tick0), tick = R.C.tk(tick0);
  await forms(R, tick); await fittings(R, tick); life(R);
});

function life(R) {
  const { C, seats, gaps, open, meal, place, quiet, stay, hold, y, rd, readingNow, bq } = R, { s, W, D, info } = C;
  const S = seating(C, seats, { eye: 1.15,
    onSit: (gm) => { if (open && meal) say(gm, 'At the Mill table', [C.turn(gm, 61, ['Lids on down the table. Somebody passes you a spoon without being asked.', 'A child opposite is reading the register board aloud, wrongly, and being corrected by three people.', 'The table is wiped before you sit and will be wiped after you go. Twice, if it is Tuesday.', 'Your neighbour asks where you sleep, and then, as Tansy does, writes it down.'])]); },
    onLid: (gm, st, up) => { if (up) note(gm, C.turn(gm, 67, ['Steam, and ' + info.dish[0] + ', and the lid warm in your hand. You hold it rim down, as the table does.', 'The bowl is the Mill\'s; the lid has a blue line painted round it, so it goes back to the right rack.', 'Under the lid, ' + info.dish[0] + ', and the whole table watching to see if you like it.'])); } });
  // the hall keeper at the hatch
  C.interact({ u: C.pc, q: D - 1.5, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? 'Talk to the hall keeper' : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The hatch', C.pick(71, REG_SHUT));
    const first = !gm.flags['hall:' + info.key];
    if (!first) return say(gm, info.cook, [C.turn(gm, 73, REG_AGAIN)]);
    await say(gm, info.cook, C.pick(79, REG_FIRST).map(C.F));
    eaten(C, gm, 'You eat at ' + info.hall + ', ' + info.name + ', at the Mill table.');
    const st = S.guestSeat((x) => Math.abs(x.u - C.pc) + Math.abs(x.q - 6));
    if (st) S.sitAt(gm, st);
  } });
  // the register board, the paper copy, the lectern card, the reading
  C.interact({ u: 2.2, q: bq, y: 1.7, radius: 2.0, prompt: 'Read the register board', onUse: (gm) => say(gm, 'The register board', [
    info.name + ', this year. Born ' + y.born + '. Died ' + y.died + '. Places passed ' + y.places + '. Third by leave ' + y.third + '. Placed ' + y.placed + '. Draw Day in ' + y.draw + ' days.',
    y.born >= y.died ? 'Born ahead of died, this year. An elder at the nearest table says so without being asked.' : '"' + y.born + ' born, ' + y.died + ' died. We\'re one down." "We\'re never one down. Somebody comes."',
  ].concat(y.hartsease ? ['A slip pinned to the corner, in the clerk\'s hand: Third by leave 1 (Quist, deck 54, congratulations).'] : y.placed ? ['Placed 1: somebody from ' + info.name + ' was drawn this year. The board does not say who. Everybody knows.'] : [])) });
  C.interact({ u: 0.9, q: bq - 1.2, y: 0.7, radius: 1.3, prompt: 'Read the paper copy', onUse: (gm) => { journal(gm, null, 'Keep a copy'); return say(gm, 'The paper copy', [C.pick(83, PAPER), 'The newest sheet, in pencil and carbon: ' + info.name + ', week ' + (((info.seed % 50) + 1) | 0) + '. Born ' + Math.max(0, Math.round(y.born / 52 + (info.seed % 3) - 1)) + '. Died ' + Math.max(0, Math.round(y.died / 52 + (info.seed % 2))) + '. Places passed ' + (info.seed % 2) + '.']); } });
  C.interact({ u: 1.3, q: bq + 2.35, y: 1.3, radius: 1.4, prompt: () => (rd && C.game.clock && C.game.clock.hours >= 18 && C.game.clock.hours < 18.75 ? 'Listen to the reading' : 'Read the lectern card'), onUse: async (gm) => {
    const h = gm.clock ? gm.clock.hours : C.hr;
    if (rd && h >= 18 && h < 18.75) { await say(gm, 'The clerk of the Register', rd.lines); journal(gm, 'register-aloud', 'The reading'); return note(gm, C.pick(89, READ_CLOSE)); }
    return say(gm, 'The lectern', C.pick(97, LECTERN).concat(rd ? [h < 18 ? 'A slip clipped to the card: A READING TONIGHT.' : 'Tonight\'s reading is over. The carpet has been brushed.'] : ['No slip on the card: no reading tonight.']));
  } });
  // the hall book: a guest's line, written twice
  C.interact({ u: 1.3, q: 2.95, y: 1.0, radius: 1.3, prompt: (gm) => (wrote(C, gm, 'book') ? 'Read the hall book' : 'Sign the hall book'), onUse: async (gm) => {
    const g = guestOf(gm), dn = gm.clock ? gm.clock.dayName() : C.day;
    if (wrote(C, gm, 'book')) return say(gm, 'The hall book', ['Your line is still there in the guests\' column, in the white: ' + dn + ' · ' + g + ' · ate ' + info.dish[0] + '.', 'Somebody has signed under you since. They have written their line twice as well.']);
    await say(gm, 'The hall book', ['A ruled book on the stand, open at this week. Members do not sign; guests do, in a column of their own, with a carbon under the page and a blue sheet under the carbon.', 'You write: ' + dn + ' · ' + g + ' · ' + info.dish[0] + '.']);
    keepBlue(C, gm, 'book', 'a guest\'s line in the hall book of ' + info.hall);
    journal(gm, null, 'Keep a copy');
  } });
  if (stay && R.petition) C.interact({ u: 1.9, q: R.pq, y: 0.9, radius: 1.5, prompt: 'Read the petition', onUse: async (gm) => {
    await say(gm, 'The petition table', [R.petition, C.pick(101, PETITION_UNDER)]);
    if (!gm.flags['tansy.pen:' + info.key]) { gm.flags['tansy.pen:' + info.key] = true; await say(gm, person(info.seed, 7.7) + ', ninety-' + (1 + info.seed % 8), C.pick(103, PEN)); journal(gm, null, 'Two keys'); }
    else say(gm, 'At the petition table', [C.turn(gm, 107, STAYER_TALK)]);
  } });
  if (quiet) C.interact({ u: R.quietAt + 0.7, q: 1.0, y: 1.5, radius: 1.5, prompt: 'Read the notice', onUse: (gm) => say(gm, 'The reading bay', C.pick(109, QUIET_NOTE)) });
  if (hold) C.interact({ u: W - 1.0, q: D / 2 + 4.4, y: 1.5, radius: 1.5, prompt: 'Read the choir notice', onUse: (gm) => say(gm, 'The choir', C.pick(41, CHOIR_NOTE).concat(C.day === 'Tuesday' && C.hr >= 19 && C.hr < 21 ? ['They are singing now. Nine voices, and the heliox makes every one of them a little higher than it means to be.'] : [])) });
  // the hand bell at six on a reading night, and the hush
  let rang = false;
  s.every((dt, gm) => {
    if (!rd || rang || !gm.clock) return; const h = gm.clock.hours; if (h < 18 || h > 18.1) return;
    const w = C.where(gm); if (!w || w[1] < -4 || w[1] > D + 2) return;
    rang = true; bellAt(C, gm, 'A5', 1.4, 1.5, bq + 1.6); note(gm, '"Hush. Reading." The hall puts its lids on all at once.');
  });
  // people: the clerk and the family on a reading evening, the elders by the board, keepers wiping
  if (readingNow) { C.spot('stand', 1.4, 0, bq + 2.0, Math.PI / 2 + 0.4, { tags: ['clerk', 'reading'] }); for (let i = 0; i < 4; i++) C.spot('stand', 1.6 + (i % 2) * 0.8, 0, bq - 0.9 + i * 0.6, Math.PI / 2, { tags: ['family', 'reading'] }); }
  if (open) { for (let j = 0; j < 3; j++) C.spot('work', R.tables[(j * 2 + 1) % R.tables.length] + 1.6, 0, 9.4, Math.PI, { tags: ['hall', 'wipe', 'lids'] }); C.spot('stand', 4.0, 0, bq + 1.2, -Math.PI / 2, { tags: ['elders', 'board'] }); }
  C.light({ at: [C.uC[0] + 0.8, 2.5, 1.0], to: [C.uC[1] - 0.8, 2.5, 1.0], type: 'tube', color: '#f6ecd8', power: open ? 1.6 : 0.4, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  const tl = R.tables.length ? [R.tables[0] - 1.5, R.tables[R.tables.length - 1] + 1.5] : [4, W - 4];
  const warmC = quiet ? '#eef0ee' : '#ffe6c2', pw = !open ? 0.5 : stay && C.hr >= 21.5 ? 0.9 : meal ? 3.0 : 2.0;
  const segs = Math.max(1, Math.ceil((tl[1] - tl[0]) / 36)), sl = (tl[1] - tl[0]) / segs;
  for (let k = 0; k < segs; k++) C.light({ at: [tl[0] + k * sl, 2.2, 5.85], to: [tl[0] + (k + 1) * sl, 2.2, 5.85], type: 'tube', color: warmC, power: pw, range: 6.5, lamp: true, radius: 0.4, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.3, D, { sky: '#f4ecdc', ground: '#a89c88', power: open ? 0.15 : 0.06 });
  walkways(C, [1.4, D - 2.6], 2.6, W - 2.2, gaps);
  if (open && !(quiet && C.hr < 10) && !readingNow) scatter(C, { names: ['lid-down', 'cup', 'cutlery', 'lid-up', 'paper', 'laugh'], every: meal ? [0.7, 1.8] : [2.5, 6], vol: quiet ? 0.12 : 0.28, near: 20, at: () => { const st = seats[Math.floor(Math.random() * seats.length)]; return [st.u, 0.9, st.q]; } });
  if (hold && C.day === 'Tuesday' && C.hr >= 19 && C.hr < 21) C.loop('choir', R.choirAt + 1.2, 1.6, D / 2 + 1, { vol: 0.5, radius: 22 });
  const sub = !open ? 'the Mill table · shut until seven' : readingNow ? 'a reading · lids on' : quiet && C.hr < 10 ? 'the register hall · quiet before ten' : meal ? 'the Mill table · ' + meal : 'the register hall · readings at six';
  zone(C, 0, W, { place, sub, bed: 'hall', reverb: quiet ? 'felt' : 'room', env: { exposure: 1.0, autoKey: 0.14, warmth: quiet ? 0.18 : 0.3, bloom: 0.05 } });
  crowds(C, [{ hours: [7, 9], tag: 'eat', share: 0.9, k: 3 }, { hours: [12, 14], tag: 'eat', share: 0.9, k: 4 }, { hours: [17.9, 20], tag: 'eat', share: 0.95, k: 5 }, { hours: [6.5, 22.5], tag: 'read', share: 0.8, k: 1.2 }, { hours: [9, 21.5], tag: 'armchair', share: 0.8, k: 1.5 }, { hours: [9, 21.5], tag: 'petition', k: 1 }, { hours: [stay ? 21.5 : 22.5, 6.5], empty: true }]);
  endLog(C, 'registerhall', seats.length + ' seats, ' + R.tables.length + ' tables, ' + (quiet ? 'quiet' : stay ? 'stayers' : 'holdings') + (rd ? ', reading tonight (' + rd.kind + ')' : '') + ', ' + (open ? meal || 'open' : 'shut'));
}

export const place = { id: 'tansy-lots-centre-register', name: 'Tansy: the register hall', order: 3, always: true, build() {} };
