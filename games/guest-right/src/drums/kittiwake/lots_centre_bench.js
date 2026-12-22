// Kittiwake's centre.bench: the block's workroom where Chervil has a hall (content/drums/kittiwake.md, section 5, bench).
// Bays of about 7 m from the court end: the soup counter on its tiled end; tables open to the court; workbenches with
// vices and tool boards down the back wall and the machines in the middle of the floor (a lathe, the fabricator in its
// glass case, a sewing table, the mending table, an assembly table); the last bay is the allowance slate, floor to
// ceiling, the lost box and the coat rail. Five regions, five benches: shed (supper tins, the counter at the changes),
// league (a kit room at the end), night (breakfast at four, only the counter end lit by day), terrace (a tea bench:
// the old urn and remaking benches under magnifiers), common (the children's slates, a birthday by seed).
import { registerLot, say } from '../../city/lots.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, counter, counterHours, eatAt, fmt, bulbs, T, FH, CH } from './lots_centre_kit.js';
import { KW, BIRDS } from './lots_centre_props.js';
import { ASK, AGAIN, LID, SHUT, VOTES, FAB, FAB_WATCH, MEND, LOST, LATHE, KIDS, EXTRA, ROTA, PETITION, COATS } from './lots_centre_words.js';

const PLACE = { common: 'kittiwake-bench', shed: 'kittiwake-bench-shed', league: 'kittiwake-bench-league', night: 'kittiwake-bench-night', terrace: 'kittiwake-bench-terrace' };
const SUB = { common: 'a soup counter and a workroom', shed: 'the counter at the changes · 04:00 · 22:00', league: 'soup counter · workroom · kit room', night: 'breakfast at four · supper at six', terrace: 'the tea bench · remaking for the hire counters' };
function trisOf(s) { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

async function buildBench(s, lot, plan, game, tick) {
  const T0 = performance.now(), tris0 = game.params && game.params.citylog ? trisOf(s) : 0;
  const C = centre(s, lot, plan, game), { L, g, W, D, info } = C;
  const rid = PLACE[C.rid] ? C.rid : 'common';
  const hours = counterHours(rid, C.hr), open = hours.open, tea = rid === 'terrace';
  const dark = rid === 'night' && C.hr >= 8 && C.hr < 16;
  const meal = open && ((C.hr >= 7 && C.hr < 9) || (C.hr >= 12 && C.hr < 14) || (C.hr >= 18 && C.hr < 20.5) || rid === 'shed' || rid === 'night');
  // ---------------------------------------------------------------- the shell
  const sh = shell(C, { floorEnd: [0, 7.4, 'tile', mixHex(KW.pale, C.cloth[0], 0.12)], sub: SUB[rid], band: tea ? KW.fawn : C.cloth[1] });
  const uT = Math.max(21.2, Math.min(C.uOpen + 0.8, 25)), uLast = W - 6.8;
  await tick();
  // ---------------------------------------------------------------- bay 1: the counter
  const ct = counter(C, 0.6, 6.6, { kind: tea ? 'tea' : 'soup', open, lampFlag: !dark });
  if (tea) { C.prop('kittiwake.ctr-pot', 1.2, 0.94, D - 1.0, Math.PI, { r: 0.18, h: 0.3, lid: KW.fawn }); C.prop('kittiwake.ctr-pot', 6.0, 0.94, D - 1.0, Math.PI, { r: 0.2, h: 0.32, lid: KW.jay }); }
  bulbs(C, 4.6, 0.94, D - 1.62, 9);
  // the near end wall: a rack of clean bulbs to take away, a bench to wait on
  C.prop('shelving', T + 0.17, 0, 5.2, C.aU, { w: 1.6, h: 1.8, d: 0.32, shelves: 4, wood: KW.ash }, { noSpots: true });
  for (let sh2 = 0; sh2 < 3; sh2++) bulbs(C, T + 0.12, 0.53 + sh2 * 0.4225, 4.6 + sh2 * 0.02, 1), bulbs(C, T + 0.12, 0.53 + sh2 * 0.4225, 5.0, 1), bulbs(C, T + 0.12, 0.53 + sh2 * 0.4225, 5.4, 1), bulbs(C, T + 0.12, 0.53 + sh2 * 0.4225, 5.8, 1);
  C.prop('bench', T + 0.35, 0, 8.4, C.aU, { w: 2.2, back: true, wood: KW.ash }, { noSpots: true });
  for (const q of [7.8, 8.4, 9.0]) C.spot('sit', T + 0.4, 0.45, q, C.aU, { tags: ['hall', 'wait'] });
  C.sign({ kind: 'chalk', title: 'Bulbs', lines: ['take one, lid on', 'bring it back', 'to any rack'] }, T + 0.01, 2.15, 5.2, 0, { w: 0.6, h: 0.45, face: C.L.face(C.dir, 0) });
  // herbs in tubs at the pass, weighed for the bench ("every leaf weighed")
  C.prop('plant', 0.6, 0, D - 2.1, 0, { kind: 'fine', size: 0.8, pot: C.cloth[2] });
  C.prop('plant', 0.6, 0, 1.0, 0, { kind: 'broad', size: 1.2, pot: C.cloth[3] });
  // the day's slate on the tiles
  const dishLine = info.dish[0];
  C.sign({ kind: 'chalk', title: tea ? 'The urn' : 'On the counter', lines: [dishLine, open ? 'guests: no charge' : (rid === 'shed' ? 'open at the change' : rid === 'night' ? 'breakfast 16:00' : 'open at seven'), 'lids on'] }, 3.6, 1.62, D - T - 0.02, -1, { w: 0.72, h: 0.62 });
  if (open) C.spot('counter', ct.pc, 0, D - 0.55, Math.PI, { tags: ['hall', 'cook'] });
  C.spot('work', ct.pc - 2.0, 0, D - 0.55, Math.PI, { tags: ['hall', 'serve'] });
  for (let j = 0; j < 3; j++) C.spot('queue', ct.pc + 1.2 - j * 0.9, 0, ct.q - 0.7 - (j % 2) * 0.15, 0, { tags: ['hall', 'pass'] });
  // the shed's supper tins on the left shelf, by the pass
  if (rid === 'shed') {
    C.prop('shelving', 7.9, 0, D - T - 0.17, Math.PI, { w: 1.5, h: 1.8, d: 0.32, shelves: 4, wood: KW.ash }, { noSpots: true });
    let j = C.salt; for (let sh2 = 0; sh2 < 4; sh2++) for (let x = -0.52; x <= 0.53; x += 0.26, j++) if (j % 7 !== 3) C.prop('kittiwake.ctr-tin', 7.9 + x * C.dir, 0.105 + sh2 * 0.4225, D - T - 0.2, Math.PI, { lid: j % 3 ? KW.jay : BIRDS[j % 6], w: 0.2 }, { noCollide: true });
    C.spot('browse', 7.9, 0, D - 1.2, 0, { tags: ['hall', 'tins'] });
  }
  await tick();
  // ---------------------------------------------------------------- bays 2 and 3: tables open to the court
  const seats = [], rows = [4.2, 9.3], tabs = [];
  for (let u = 9.2; u + 1.1 <= uT - 0.5; u += 4.2) for (const q of rows) tabs.push([u, q]);
  let kidsAt = null;
  for (let i = 0; i < tabs.length; i++) {
    const [u, q] = tabs[i];
    if (i === 0) {
      // the children's table (the elders' chess table on the terraces): low, stools, slates
      kidsAt = [u, q];
      C.prop('table', u, 0, q, 0, { w: 1.8, d: 0.75, h: tea ? 0.74 : 0.56, wood: KW.ash, top: tea ? KW.fawn : C.cloth[3] });
      for (const sg of [-1, 1]) for (let j = 0; j < 3; j++) {
        const uu = u - 0.55 + j * 0.55, qq = q + sg * 0.62;
        if (tea) { if (j === 1) { C.prop('kittiwake.ctr-chair', uu, 0, qq, sg < 0 ? 0 : Math.PI, { seat: KW.fawn }, { noSpots: true }); C.spot('sit', uu, 0.46, qq, sg < 0 ? 0 : Math.PI, { tags: ['elders', 'game'] }); } continue; }
        C.prop('kittiwake.ctr-stool', uu, 0, qq, 0, { h: 0.34, seat: BIRDS[(j + C.salt) % 6] }, { noSpots: true });
        C.spot('sit', uu, 0.34, qq, sg < 0 ? 0 : Math.PI, { tags: ['kids', 'write'] });
        C.prop('kittiwake.ctr-slate', uu, 0.56, q + sg * 0.18, sg < 0 ? 0 : Math.PI, {}, { noCollide: true });
      }
      if (tea) { g.mat('slate', '#2a3036'); C.box(u - 0.3, 0.745, q - 0.3, u + 0.3, 0.75, q + 0.3, { faces: 'Y' }); s.flush({ tier: 'd' }); }
      C.prop('kittiwake.ctr-shade', u, CH, q, 0, { col: C.cloth[(i + 2) % C.cloth.length], drop: 1.05 });
      continue;
    }
    C.prop('table', u, 0, q, 0, { w: 2.2, d: 0.85, h: 0.74, wood: shadeHex(KW.ash, 0.9), top: KW.ash, legs: 'trestle' });
    for (const sg of [-1, 1]) for (const du of [-0.72, 0, 0.72]) {
      const uu = u + du, qq = q + sg * 0.72, a = sg < 0 ? 0 : Math.PI;
      C.prop('kittiwake.ctr-chair', uu, 0, qq, a, { seat: C.cloth[(i + Math.round(du * 2) + 3) % C.cloth.length] }, { noSpots: true });
      seats.push({ u: uu, q: qq, a, spot: C.spot('sit', uu, 0.46, qq, a, { tags: ['hall', 'eat', 'table'] }) });
      if ((i + Math.round(du * 3) + sg) % 3 === 0) C.prop('bowl', uu, 0.74, q + sg * 0.25, i, { glaze: KW.under, lid: BIRDS[(i * 2 + Math.round(du * 3)) % 6], r: 0.08 }, { noCollide: true });
    }
    if (tea) C.prop('rug', u, 0, q, 0, { w: 3.4, d: 2.6, a: KW.ash, b: KW.fawn, mat: 'rush' }, { noCollide: true });
    C.prop('kittiwake.ctr-shade', u - 0.6, CH, q, 0, { col: C.cloth[(i + 1) % C.cloth.length], drop: 0.95 });
    C.prop('kittiwake.ctr-shade', u + 0.6, CH, q, 0, { col: C.cloth[(i + 1) % C.cloth.length], drop: 0.95 });
    if (i % 2 === 0) await tick();
  }
  // a birthday on the end table in the common quarters, by seed
  const cakeAt = rid === 'common' && tabs.length > 2 && C.salt % 3 === 0 ? tabs[tabs.length - 1] : null;
  if (cakeAt) { C.prop('bowl', cakeAt[0], 0.74, cakeAt[1], 0, { glaze: KW.under, lid: KW.goldfinch, r: 0.17 }, { noCollide: true }); }
  await tick();
  // ---------------------------------------------------------------- the workshop: the back wall
  const league = rid === 'league', uW0 = uT + 0.5, slateU = league ? [uLast - 3.5, uLast - 0.4] : null, runEnd = league ? uLast - 3.8 : uLast - 0.3;
  const benchQ = D - T - 0.42, benches = [];
  for (let u = uW0; u + 2.6 <= runEnd; u += 3.4) {
    const uc = u + 1.5, i = benches.length; benches.push(uc);
    if (tea) {
      C.prop('table', uc, 0, D - T - 0.5, 0, { w: 2.9, d: 0.8, h: 0.76, wood: KW.ash, top: shadeHex(KW.ash, 1.05) });
      for (const du of [-0.8, 0.8]) C.prop('kittiwake.ctr-magnifier', uc + du, 0.76, D - T - 0.75, Math.PI, {}, { noCollide: true });
      g.mat('weave', KW.grey); C.box(uc - 0.5, 0.762, D - T - 0.75, uc + 0.4, 0.766, D - T - 0.3, { faces: 'Y' });
      g.mat('weave', BIRDS[(i + C.salt) % BIRDS.length]); C.box(uc - 0.5, 0.766, D - T - 0.75, uc - 0.3, 0.769, D - T - 0.3, { faces: 'Y' }); s.flush({ tier: 'd' });
      for (const du of [-0.8, 0.8]) { C.prop('kittiwake.ctr-chair', uc + du, 0, D - T - 1.3, 0, { seat: KW.fawn }, { noSpots: true }); C.spot('sit', uc + du, 0.46, D - T - 1.3, 0, { tags: ['sew', 'elders'] }); }
    } else {
      C.prop('kittiwake.ctr-workbench', uc, 0, benchQ, Math.PI, { len: 3.0, body: C.pal.dado || KW.slate });
      C.prop('kittiwake.ctr-vice', uc - 1.1 * C.dir, 0.9, benchQ - 0.36, Math.PI, {}, { noCollide: true });
      g.mat('wood', KW.ash); C.box(uc - 0.2, 0.9, benchQ - 0.1, uc + 0.5, 0.94, benchQ + 0.05); C.box(uc + 0.7, 0.9, benchQ, uc + 0.74, 0.93, benchQ + 0.3); s.flush({ tier: 'd' });
      C.spot('work', uc, 0, benchQ - 0.9, 0, { tags: ['carve', 'hall'] });
      if (i % 2 === 1) C.prop('kittiwake.ctr-stool', uc + 0.8, 0, benchQ - 0.85, 0, { h: 0.68, seat: BIRDS[(i + C.salt) % 6] }, { noSpots: true });
    }
    C.prop('kittiwake.ctr-toolboard', uc, tea ? 1.15 : 1.25, D - T - 0.001, Math.PI, { w: tea ? 1.6 : 2.6, ground: mixHex(C.pal.wall || KW.pale, '#ffffff', 0.3), line: tea ? KW.fawn : KW.red }, { noCollide: true });
    C.prop('kittiwake.ctr-strip', uc, CH, D - 1.0, 0, { len: 2.4 }, { noCollide: true });
    if (i % 2 === 1) await tick();
  }
  await tick();
  // ---------------------------------------------------------------- the workshop: machines down the middle of the floor
  const MQ = 6.3, req = ['lathe', 'fab', 'sewing', 'mending', 'assembly'], extra = ['rungs', 'repairs', 'homework'];
  for (let k = req.length - 1; k > 0; k--) { const j = C.r.i(0, k); const t = req[k]; req[k] = req[j]; req[j] = t; }
  const WID = { lathe: 3.4, fab: 3.2, sewing: 3.8, mending: 4.0, assembly: 4.4, rungs: 2.8, repairs: 3.8, homework: 3.6 };
  const order = req.slice(); let room = uLast - 0.6 - (uW0 + 0.4) - order.reduce((a, k) => a + WID[k], 0);
  for (const e of extra) if (room > WID[e] + 1) { order.splice(1 + C.r.i(0, order.length - 1), 0, e); room -= WID[e]; }
  const gap = Math.max(0, room) / (order.length + 1), at = {};
  { let u = uW0 + 0.4 + gap; for (const k of order) { at[k] = u + WID[k] / 2; u += WID[k] + gap; } }
  const cross = [uW0, uLast];
  { let u = uW0 + 0.4; for (const k of order) { cross.push(at[k] - WID[k] / 2 - gap / 2); u = at[k] + WID[k] / 2; } cross.push(u + gap / 2); }
  let fabLight = null, latheLoop = null, mendSeat = null;
  // the lathe
  { const u = at.lathe; C.prop('kittiwake.ctr-lathe', u, 0, MQ, Math.PI, { body: C.pal.dado || KW.slate });
    g.mat('wood', mixHex(KW.ash, '#ffffff', 0.3)); for (let k = 0; k < 9; k++) C.box(u - 0.4 + k * 0.11, 0, MQ - 0.5 + (k % 3) * 0.12, u - 0.33 + k * 0.11, 0.006, MQ - 0.46 + (k % 3) * 0.12, { faces: 'Y' }); s.flush({ tier: 'd' });
    C.spot('work', u, 0, MQ - 0.75, 0, { tags: ['carve', 'hall'] });
    latheLoop = C.loop('hum-lamp', u, 1.0, MQ, { vol: 0, radius: 9 }); }
  // the fabricator in its glass case, a queue on the court side, its card
  { const u = at.fab; C.prop('kittiwake.ctr-fab', u, 0, MQ, Math.PI, { body: C.pal.dado || KW.slate, part: BIRDS[C.salt % 6] });
    fabLight = C.light(u, 1.25, MQ, { color: '#ffc890', power: 0.0001, range: 3.2, lamp: false, radius: 0.2 });
    for (let j = 0; j < 2; j++) C.spot('queue', u - 0.3 + j * 0.6, 0, MQ - 1.25 - j * 0.7, 0, { tags: ['hall', 'fab'] }); }
  // the sewing table with two machines, a bolt beside it
  { const u = at.sewing; C.prop('table', u, 0, MQ, 0, { w: 2.4, d: 0.8, h: 0.74, wood: KW.ash, top: KW.ash });
    for (const du of [-0.6, 0.6]) { C.prop('kittiwake.ctr-sewing', u + du, 0.74, MQ + 0.05, Math.PI, { line: du < 0 ? KW.goldfinch : KW.red }, { noCollide: true }); C.prop('kittiwake.ctr-chair', u + du, 0, MQ - 0.72, 0, { seat: C.cloth[2] }, { noSpots: true }); C.spot('sit', u + du, 0.46, MQ - 0.72, 0, { tags: ['sew', 'hall'] }); }
    C.prop('kittiwake.ctr-boltrack', u, 0, MQ + 1.15, 0, { w: 1.4, rows: 2, cols: C.cloth.slice(0, 5) }); }
  // the mending table: round, four chairs, a coat laid out with its lining up
  { const u = at.mending; C.prop('table', u, 0, MQ, 0, { w: 1.3, h: 0.74, round: true, legs: 'pedestal', wood: KW.ash, top: KW.ash });
    g.mat('weave', KW.slate); C.box(u - 0.4, 0.742, MQ - 0.25, u + 0.3, 0.746, MQ + 0.25, { faces: 'Y' }); g.mat('weave', C.cloth[0]); C.box(u - 0.4, 0.746, MQ - 0.2, u - 0.1, 0.75, MQ + 0.2, { faces: 'Y' }); s.flush({ tier: 'd' });
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, du = -Math.sin(a) * 0.95, dq = -Math.cos(a) * 0.95; C.prop('kittiwake.ctr-chair', u + du, 0, MQ + dq, C.dir > 0 ? a : -a, { seat: k === 1 ? KW.rose : C.cloth[k % C.cloth.length] }, { noSpots: true });
      if (k === 2) mendSeat = { u: u + du, q: MQ + dq, a: C.dir > 0 ? a : -a }; else C.spot('sit', u + du, 0.46, MQ + dq, C.dir > 0 ? a : -a, { tags: [k === 0 ? 'mend' : 'sew', 'hall'] }); }
    C.prop('kittiwake.ctr-shade', u, CH, MQ, 0, { col: KW.goldfinch, drop: 1.0 }); }
  // the assembly table: a chair being re-runged, rungs laid out
  { const u = at.assembly; C.prop('table', u, 0, MQ, 0, { w: 3.0, d: 1.1, h: 0.86, wood: shadeHex(KW.ash, 0.85), top: KW.ash, legs: 'four' });
    C.prop('kittiwake.ctr-chair', u - 0.7, 0.86, MQ, 0.5, {}, { noCollide: true, noSpots: true });
    g.mat('wood', mixHex(KW.ash, '#ffffff', 0.2)); for (let k = 0; k < 6; k++) C.box(u + 0.2 + k * 0.12, 0.86, MQ - 0.3, u + 0.24 + k * 0.12, 0.89, MQ + 0.15); s.flush({ tier: 'd' });
    for (const sg of [-1, 1]) C.spot('work', u + sg * 0.6, 0, MQ - 0.85, 0, { tags: ['carve', 'hall'] }); }
  if (at.rungs) { const u = at.rungs; g.mat('wood', KW.ash); C.box(u - 1.0, 0, MQ - 0.2, u - 0.94, 1.4, MQ + 0.2); C.box(u + 0.94, 0, MQ - 0.2, u + 1.0, 1.4, MQ + 0.2); for (const y of [0.5, 1.0]) C.box(u - 1.0, y, MQ - 0.2, u + 1.0, y + 0.04, MQ + 0.2);
    g.mat('wood', mixHex(KW.ash, '#ffffff', 0.25)); for (let k = 0; k < 16; k++) C.box(u - 0.9 + k * 0.115, k % 2 ? 0.54 : 1.04, MQ - 0.18, u - 0.87 + k * 0.115, k % 2 ? 0.57 : 1.07, MQ + 0.18); s.flush({ tier: 's', cast: true }); C.solid(u - 1.0, 0, MQ - 0.2, u + 1.0, 1.4, MQ + 0.2); }
  if (at.repairs) { const u = at.repairs; for (const du of [-1.2, 1.2]) { C.prop('table', u + du, 0, MQ, 0, { w: 0.5, d: 0.9, h: 0.7, wood: KW.ash, legs: 'trestle' }); }
    g.mat('wood', shadeHex(KW.ash, 0.92)); C.box(u - 1.4, 0.7, MQ - 0.35, u + 1.4, 0.74, MQ + 0.35); C.box(u - 0.5, 0.74, MQ - 0.3, u + 0.5, 1.05, MQ - 0.27); C.box(u - 0.5, 0.74, MQ + 0.27, u + 0.5, 1.05, MQ + 0.3);
    g.mat('paper', KW.robin); C.box(u + 0.5, 0.9, MQ - 0.31, u + 0.6, 0.98, MQ - 0.305); s.flush({ tier: 's', cast: true }); C.solid(u - 1.4, 0, MQ - 0.45, u + 1.4, 1.05, MQ + 0.45); }
  if (at.homework) { const u = at.homework; C.prop('table', u, 0, MQ, 0, { w: 2.2, d: 0.85, h: 0.66, wood: KW.ash, top: C.cloth[4] || KW.jay });
    for (let k = 0; k < 4; k++) { const uu = u - 0.75 + k * 0.5, sg = k % 2 ? 1 : -1; C.prop('kittiwake.ctr-stool', uu, 0, MQ + sg * 0.65, 0, { h: 0.42, seat: BIRDS[k] }, { noSpots: true }); C.spot('sit', uu, 0.42, MQ + sg * 0.65, sg < 0 ? 0 : Math.PI, { tags: ['kids', 'write'] }); C.prop('kittiwake.ctr-slate', uu, 0.66, MQ + sg * 0.2, sg < 0 ? 0 : Math.PI, {}, { noCollide: true }); } }
  await tick();
  // ---------------------------------------------------------------- along the front wall, past the court: seconds, offcuts, tubs
  const fronts = [];
  for (let u = Math.max(C.uOpen + 0.9, uW0); u + 2.6 <= uLast - 0.4; u += 4.6) {
    const k = fronts.length; fronts.push(u + 1.3);
    if (k % 3 === 0) C.prop('kittiwake.ctr-boltrack', u + 1.3, 0, T + 0.3, 0, { w: 2.4, rows: 3, cols: C.cloth.slice(0, 6) });
    else if (k % 3 === 1 && (rid === 'shed' || rid === 'common' || rid === 'terrace')) { for (const du of [0.5, 1.6]) C.prop('plant', u + du, 0, T + 0.45, 0, { kind: du < 1 ? 'fine' : 'broad', size: 0.9, pot: C.cloth[(k + 2) % C.cloth.length] }); }
    else if (rid === 'night' && k % 3 === 1) {
      C.prop('shelving', u + 1.3, 0, T + 0.2, 0, { w: 2.0, h: 1.4, d: 0.3, shelves: 3, wood: KW.ash });
      g.mat('diffuser', KW.red, { emissive: 3, lamp: false }); for (let j = 0; j < 9; j++) C.box(u + 0.45 + j * 0.2, 0.62, T + 0.18, u + 0.53 + j * 0.2, 0.7, T + 0.26); s.flush({ tier: 'd' });
    } else { C.prop('shelving', u + 1.3, 0, T + 0.2, 0, { w: 2.0, h: 1.8, d: 0.3, shelves: 4, wood: KW.ash }); for (let j = 0; j < 4; j++) C.prop('crate', u + 0.7 + j * 0.42, 0.105 + (j % 3) * 0.4225, T + 0.22, 0, { w: 0.36, h: 0.2, d: 0.26, wood: KW.ash }, { noCollide: true }); }
    C.spot('browse', u + 1.3, 0, T + 1.1, Math.PI, { tags: ['hall', 'shelf'] });
  }
  const nightShelf = rid === 'night' ? fronts[1] || fronts[0] : null;
  // ---------------------------------------------------------------- the last bay: the allowance slate, the lost box, coats
  const spent = 200 + (lot.seed % 391), pool = VOTES.any.concat(VOTES[rid] || []), votes = [];
  for (let k = 0; votes.length < 3 && k < 12; k++) { const v = pool[(lot.seed >>> (k * 3)) % pool.length]; if (votes.indexOf(v) < 0) votes.push(v); }
  const slateLines = ['600 kg of new|this booking year', 'spent|' + spent + ' kg', ...votes.map((v) => cap(v[0]) + ', ' + v[1] + ' kg|' + v[2].split(',')[0])];
  if (league) {
    // the kit room at the end; the slate moves to the back wall before it
    g.mat('slate', '#2a3036'); C.box(slateU[0], 0.45, D - T - 0.03, slateU[1], 3.0, D - T); g.mat('wood', KW.ash); C.box(slateU[0] - 0.06, 0.4, D - T - 0.05, slateU[1] + 0.06, 0.45, D - T); s.flush({ tier: 's' });
    C.sign({ kind: 'board', title: 'BENCH ALLOWANCE', lines: slateLines, palette: ['#2a3036', KW.under, KW.goldfinch] }, (slateU[0] + slateU[1]) / 2, 1.75, D - T - 0.04, -1, { w: 2.4, h: 1.5 });
    g.mat('paint', mixHex(C.pal.wall || KW.pale, KW.greenfinch, 0.2)); C.box(uLast, 0, T, uLast + 0.12, 2.4, 2.4); C.box(uLast, 0, D - 4.2, uLast + 0.12, 2.4, D - T); C.box(uLast, 2.4, T, uLast + 0.12, CH, D - T); s.flush({ tier: 's' });
    C.solid(uLast, 0, T, uLast + 0.12, CH, 2.4); C.solid(uLast, 0, D - 4.2, uLast + 0.12, CH, D - T);
    for (let q = 1.2, j = 0; q < D - 1.0; q += 0.85, j++) C.prop('kittiwake.ctr-ballnet', W - T - 0.08, 2.35, q, -C.aU, { cols: [C.cloth[j % 3], KW.under, KW.goldfinch], n: 4 + (j % 3) }, { noCollide: true });
    C.prop('kittiwake.ctr-workbench', W - T - 1.6, 0, D / 2, -C.aU, { len: 2.6, top: KW.ash, body: KW.greenfinch });
    g.mat('felt', KW.goldfinch); g.ball(...C.L.pt(C.u2p(W - T - 1.6), 0.99, D / 2 - 0.5), 0.1, 0.1, 0.1, { segs: 10, rings: 7 }); s.flush({ tier: 'd' });
    C.spot('work', W - T - 2.4, 0, D / 2, C.aU, { tags: ['sew', 'hall'] });
    for (let j = 0; j < 5; j++) { g.mat('weave', C.cloth[j % C.cloth.length]); C.box(uLast + 0.8 + j * 0.9, 1.0, T + 0.02, uLast + 1.05 + j * 0.9, 1.9, T + 0.05); } s.flush({ tier: 'd' });
  } else {
    g.mat('slate', '#2a3036'); C.box(W - T - 0.03, 0.4, 1.3, W - T, 3.05, D - 1.3); s.flush({ tier: 's' });
    g.mat('wood', KW.ash); C.box(W - T - 0.06, 0.34, 1.24, W - T, 0.4, D - 1.24); C.box(W - T - 0.06, 3.05, 1.24, W - T, 3.1, D - 1.24); s.flush({ tier: 's' });
    // chalk tallies round the board, five-bar gates of votes
    g.mat('paint', KW.under); for (let k = 0; k < 14; k++) { const q = 1.6 + (k % 7) * 1.45, y = k < 7 ? 2.75 : 0.65; for (let b = 0; b < 4; b++) C.box(W - T - 0.035, y, q + b * 0.07, W - T - 0.03, y + 0.18, q + b * 0.07 + 0.012, { faces: 'x' }); } s.flush({ tier: 'd' });
    C.signU({ kind: 'board', title: 'BENCH ALLOWANCE', lines: slateLines, palette: ['#2a3036', KW.under, KW.goldfinch] }, W - T - 0.04, 1.72, D / 2, -1, { w: 2.6, h: 1.6 });
    C.prop('kittiwake.ctr-lostbox', W - 1.3, 0, D - 1.7, Math.PI, {});
  }
  if (league) C.prop('kittiwake.ctr-lostbox', uLast - 1.0, 0, 3.0, Math.PI, {});
  // the coat rail on the front wall, shoes tied in pairs under it
  { const a0 = uLast + (league ? 0.5 : 0.6), a1 = league ? uLast + 0.5 : W - 1.2;
    if (a1 - a0 > 1) { g.mat('wood', KW.ash); C.box(a0, 1.72, T, a1, 1.82, T + 0.05); s.flush({ tier: 's' });
      for (let u = a0 + 0.3, j = C.salt; u < a1 - 0.2; u += 0.5, j++) if (j % 4) C.prop('kittiwake.ctr-coat', u, 1.78, T + 0.06, 0, { lining: BIRDS[j % BIRDS.length], grey: j % 3 ? KW.slate : KW.grey, len: j % 2 ? 0.95 : 0.6 }, { noCollide: true });
      g.mat('paint', KW.wingtip); for (let u = a0 + 0.2, j = 0; u < a1 - 0.3; u += 0.42, j++) if (j % 3 !== 2) { C.box(u, 0, T + 0.1, u + 0.1, 0.09, T + 0.36); C.box(u + 0.13, 0, T + 0.1, u + 0.23, 0.09, T + 0.36); } s.flush({ tier: 'd' }); } }
  if (rid === 'night' || rid === 'common') { g.mat('weave', KW.rose); C.box(uLast + 0.62, 1.5, T + 0.05, uLast + 0.66, 1.75, T + 0.07); s.flush({ tier: 'd' }); }
  // the block's board: the bench rota, both Class Nights columns
  const rota = ROTA.map((k, j) => k + '|' + (k === 'counter' ? C.V.first : C.given(31 + j * 2)));
  const boardSpec = { kind: 'board', title: info.hall, lines: rota.slice(0, 5), palette: [C.pal.frame || KW.wingtip, KW.under, KW.goldfinch] };
  const boardAt = league ? [uLast - 0.8, D - 2.3] : [uLast + 2.2, D - T - 0.6];
  if (league) C.signU(boardSpec, uLast - 0.01, 1.6, D - 2.3, -1, { w: 1.3, h: 0.95 });
  else C.sign(boardSpec, uLast + 2.2, 1.6, D - T - 0.02, -1, { w: 1.3, h: 0.95 });
  await tick();
  // ---------------------------------------------------------------- light
  const lampF = rid !== 'night';
  C.light(8.6, 2.75, 6.8, { type: 'tube', to: [Math.max(9.4, uT - 0.8), 2.75, 6.8], K: 3000, power: open || !dark ? 4.2 : 1.0, range: 7.5, radius: 0.6, lamp: lampF });
  if (!dark) {
    const wA = uW0 + 0.5, wB = (league ? uLast - 4 : uLast) - 0.5, mid = (wA + wB) / 2;
    C.light(wA, 2.95, D - 1.0, { type: 'tube', to: [mid, 2.95, D - 1.0], color: '#eef3f6', power: 3.4, range: 6, radius: 0.15, lamp: lampF });
    C.light(mid, 2.95, D - 1.0, { type: 'tube', to: [wB, 2.95, D - 1.0], color: '#eef3f6', power: 3.4, range: 6, radius: 0.15, lamp: lampF });
    C.light(wA, 2.8, MQ - 0.6, { type: 'tube', to: [uLast - 0.3, 2.8, MQ - 0.6], K: 3400, power: 3.0, range: 6.5, radius: 0.5, lamp: lampF });
    if (fronts.length) C.light(fronts[0] - 1, 2.7, 1.6, { type: 'tube', to: [fronts[fronts.length - 1] + 1, 2.7, 1.6], K: 3300, power: 1.8, range: 4.5, radius: 0.4, lamp: lampF });
    C.light(W - T - 1.5, 2.8, 1.4, { type: 'tube', to: [W - T - 1.5, 2.8, D - 1.4], K: 3300, power: 4.0, range: 6.5, radius: 0.4, lamp: lampF });
    if (league) C.light((slateU[0] + slateU[1]) / 2, 2.85, D - T - 1.2, { K: 3200, power: 1.8, range: 4, radius: 0.2, lamp: lampF });
    for (const uc of [at.mending, at.sewing]) C.light(uc, 2.3, MQ, { K: 2900, power: 1.6, range: 3.2, radius: 0.12, lamp: lampF });
    for (let k = 0; k < order.length; k++) if (k % 2 === 0 && order[k] !== 'mending' && order[k] !== 'sewing') C.prop('kittiwake.ctr-strip', at[order[k]], CH, MQ, -C.aU, { len: 1.8 }, { noCollide: true });
  } else {
    // only the loop is lit while the night crews sleep
    C.light(ct.pc, 2.2, D - 1.6, { K: 2600, power: 1.0, range: 4, radius: 0.1, lamp: false });
    C.light(W / 2, 2.6, 2.0, { type: 'tube', to: [W - 2, 2.6, 2.0], K: 2600, power: 0.35, range: 5, radius: 0.3, lamp: false });
  }
  // paths: in through every bay, along the front aisle, down the room between the tables and the machines, to the end
  for (const m of sh.mids) C.L.path([[m, -0.8], [m, 1.4]], { width: 1.3 });
  C.path([[1.2, 1.5], [uT, 1.5], [uLast + 1.2, 1.5], [W - 1.5, 2.6]], { width: 1.2 });
  C.path([[ct.pc, ct.q - 0.6], [uT, D - 2.0], [uLast - 0.5, D - 1.6]], { width: 1.0 });
  C.path([[uT, 6.8], [uT, 1.5]], { width: 1.1 }); C.path([[uT, D - 2.0], [uT, 6.8]], { width: 1.1 });
  for (const u of cross) C.path([[u, 1.5], [u, D - 1.6]], { width: 0.9 });
  if (league) C.path([[uLast - 0.4, 3.3], [uLast + 1.5, 3.3], [W - T - 2.6, D / 2]], { width: 1.0 });
  // chat by the way in, people at the court bays
  for (let j = 0; j < 3; j++) { const a = j / 3 * Math.PI * 2 + C.salt; C.spot('chat', 3.0 + Math.sin(a) * 0.6, 0, 2.4 + Math.cos(a) * 0.6, a + Math.PI, { tags: ['hall', 'door'] }); }
  C.spot('board', boardAt[0], 0, boardAt[1], league ? C.aU : 0, { tags: ['read', 'board'] });
  C.spot('board', W - T - 1.0, 0, D / 2 + 1.2, C.aU, { tags: ['read', 'board'] });
  await tick();
  // ---------------------------------------------------------------- things to do
  const F = C.F, P = C.pick, find = (gm, id) => { if (gm.journal && gm.journal.find) gm.journal.find(id); };
  const custom = (gm, t) => { if (gm.journal && gm.journal.custom) gm.journal.custom(t); };
  let seated = null;
  const isSeated = (gm) => !!(seated && gm.player && gm.player.seat && gm.player.seat.hall === lot.id);
  const sitAt = (gm, st) => {
    const pl = gm.player; if (!pl || !pl.sit) return false;
    if (pl.seat) pl.stand();
    const c = L.P(C.u2p(st.u), st.q);
    pl.sit({ x: c[0], y: 0, z: c[1], yaw: L.yaw(st.a), eye: 1.16, hall: lot.id });
    pl.yaw = L.pyaw(st.a); pl.pitch = -0.3; seated = st;
    if (gm.audio) C.sfx(gm, 'clunk', st.u, 0.4, st.q, { vol: 0.25 });
    return true;
  };
  const standUp = (gm) => { const st = seated; seated = null; const pl = gm.player; if (!pl) return; pl.stand();
    if (st) { const c = L.P(C.u2p(st.u) - Math.sin(st.a) * 0.85, st.q - Math.cos(st.a) * 0.85); pl.place(s.frame, c[0], 0, c[1], L.pyaw(st.a), 0); } };
  const freeSeat = (st) => !st.spot || (!st.spot.taken && !(st.spot.pp && st.spot.pp.blocked));
  const guestSeat = () => { let best = null, bs = 1e9; for (const st of seats) { if (!freeSeat(st)) continue; const sc = Math.abs(st.u - ct.pc) + 0.5 * Math.abs(st.q - 6); if (sc < bs) { bs = sc; best = st; } } return best; };
  const nearSeat = (gm) => { const pl = gm.player; if (!pl || pl.frame !== s.frame) return null;
    const tx = pl.pos.x + Math.sin(pl.yaw) * 0.9, tz = pl.pos.z - Math.cos(pl.yaw) * 0.9, lp = L.inv(tx, tz), lu = C.p2u(lp[0]);
    let best = null, bd = 1.3; for (const st of seats.concat(mendSeat ? [mendSeat] : [])) { const d = Math.hypot(st.u - lu, st.q - lp[1]); if (d < bd && freeSeat(st)) { bd = d; best = st; } } return best; };
  const key = 'hall:' + info.key, rk = ASK[rid] || ASK.common;
  // the counter: the guest's bowl (or, shut, the card and the broth on the loop)
  C.interact({ u: ct.pc, q: D - 1.3, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? (tea ? 'Ask at the tea counter' : 'Ask at the counter') : 'Read the card on the counter', onUse: async (gm) => {
    const hr = gm.clock ? gm.clock.hours : C.hr, op = counterHours(rid, hr).open;
    custom(gm, 'Guest-right'); custom(gm, 'The bench');
    if (!op && SHUT[rid]) { await say(gm, info.hall, [F(P(43, SHUT[rid]))]); eatAt(gm, C, 'You take a bulb of broth from the loop at ' + info.hall + ', ' + info.name + '.'); custom(gm, 'Lids'); return; }
    const eaten = gm.flags[key];
    const lines = eaten ? [F(P(41, AGAIN))] : [F(P(11, rk)), F(P(13, LID))];
    const st = guestSeat(); if (!st) lines.push('Every chair is taken. Eat it at the counter, then: it counts.');
    await say(gm, C.V.first, lines);
    eatAt(gm, C, 'You lift the lid at ' + info.hall + ', ' + info.name + '.'); custom(gm, 'Lids');
    if (st) sitAt(gm, st);
  } });
  s.interact({ radius: 1.3, prompt: 'Sit down', wide: true, enabled: (gm) => !isSeated(gm),
    pos: (gm) => { const st = nearSeat(gm); if (!st) return null; const c = L.P(C.u2p(st.u), st.q); return [c[0], 0.85, c[1]]; },
    onUse: async (gm) => { const st = nearSeat(gm); if (!st || !sitAt(gm, st)) return; if (st === mendSeat) { await say(gm, 'Mending hour', [F(P(51 + Math.floor(gm.time || 0) % 7, MEND))]); } } });
  s.interact({ radius: 1.1, priority: 0.8, prompt: 'Stand up', wide: true, enabled: isSeated,
    pos: (gm) => { if (!isSeated(gm)) return null; const pl = gm.player, c = L.P(C.u2p(seated.u), seated.q); return [c[0] + Math.sin(pl.yaw) * 0.7, 1.16, c[1] - Math.cos(pl.yaw) * 0.7]; },
    onUse: (gm) => standUp(gm) });
  // the day's slate
  C.interact({ u: 3.6, q: D - 1.3, y: 1.7, radius: 1.3, prompt: 'Read the slate', onUse: (gm) => { if (gm.audio) gm.sfx('chalk', { vol: 0.4 });
    if (gm.ui) gm.ui.card({ kicker: info.hall, title: (tea ? 'The urn, and ' : 'Today: ') + info.dish[0], text: info.dish[1] + ' ' + (rid === 'shed' ? 'Counter at the changes, 04:00 and 22:00.' : rid === 'night' ? 'Breakfast 16:00 to 18:00, supper 06:00 to 08:00.' : 'Guests eat free at every bench in the drum.'), dur: 7 }); } });
  // the allowance slate
  const slateAt = league ? [(slateU[0] + slateU[1]) / 2, D - 1.2] : [W - T - 1.0, D / 2];
  C.interact({ u: slateAt[0], q: slateAt[1], y: 1.7, radius: 2.0, wide: true, prompt: 'Read the allowance slate', onUse: async (gm) => {
    if (gm.audio) gm.sfx('chalk', { vol: 0.35 });
    const vl = votes.map((v) => cap(v[0]) + ', ' + v[1] + ' kg (' + fmt(v[1] * 25) + ' kWh): ' + v[2] + '.');
    await say(gm, 'The bench allowance', ['Six hundred kilograms of new mass this booking year, 15,000 kWh of the block\'s share. Spent so far: ' + spent + ' kg.', ...vl, 'Anything under a kilo, on the lathe or the fabricator, is free after two and needs no vote.']);
    find(gm, 'bench-allowance'); custom(gm, 'The bench');
  } });
  // the fabricator: watch it run
  const fq = (FAB[rid] || []).concat(FAB.any), job = fq[lot.seed % fq.length];
  let fabOn = 0;
  C.interact({ u: at.fab, q: MQ - 0.8, y: 1.2, radius: 1.5, prompt: 'Watch the fabricator', onUse: async (gm) => {
    fabOn = 14; if (gm.audio) C.sfx(gm, 'click', at.fab, 1.0, MQ, { vol: 0.4 });
    const kays = Math.round(job[1] * 25 * 10) / 10;
    gm.flags['kw-fab-watched'] = (gm.flags['kw-fab-watched'] || 0) + 1;
    await say(gm, 'The fabricator', [F(P(61, FAB_WATCH), { thing: job[0], Thing: cap(job[0]), kg: String(job[1]), kays: String(kays), dinners: String(Math.max(1, Math.round(kays / 0.15))) }), 'Queue on the card: ' + fq.filter((x) => x !== job).slice(0, 3).map((x) => x[0] + ', ' + x[1] + ' kg').join('; ') + '.']);
  } });
  C.interact({ u: at.lathe, q: MQ - 0.8, y: 1.0, radius: 1.4, prompt: 'Look at the lathe', onUse: async (gm) => {
    if (latheLoop && latheLoop.set && !dark) { latheLoop.set({ vol: 0.5 }); setTimeout(() => latheLoop.set({ vol: 0 }), 5000); }
    if (gm.audio) C.sfx(gm, 'brush', at.lathe, 0.9, MQ, { vol: 0.3 });
    await say(gm, 'The lathe', P(71, LATHE).map((l) => F(l)));
  } });
  C.interact({ u: at.mending, q: MQ, y: 0.9, radius: 1.6, prompt: 'Look at the mending', onUse: (gm) => { return say(gm, 'The mending table', [F(P(53, MEND))]); } });
  const lostAt = league ? [uLast - 1.0, 3.0] : [W - 1.3, D - 1.7];
  C.interact({ u: lostAt[0], q: lostAt[1], y: 0.8, radius: 1.3, prompt: 'Look in the lost box', onUse: (gm) => { if (gm.audio) gm.sfx('lid-up', { vol: 0.3 }); return say(gm, 'The lost box', P(81, LOST)); } });
  if (kidsAt) C.interact({ u: kidsAt[0], q: kidsAt[1], y: 0.7, radius: 1.4, wide: true, prompt: tea ? 'Look at the chess table' : 'Read the children\'s slates', onUse: (gm) => say(gm, tea ? 'The chess table' : 'The children\'s table', tea ? ['A game left mid-move under a cloth, with a card: "White to move. White is at the clinic. Do not touch."', 'The pieces are turned ash and weigh almost nothing at half a g; somebody has weighted the kings with washers.'] : P(83, KIDS).map((l) => F(l, { deck: info.d0 }))) });
  // the block's board: rota, petition, the block's pride
  const forN = 120 + (lot.seed % 640), agN = 30 + ((lot.seed >>> 4) % 220);
  C.interact({ u: boardAt[0], q: boardAt[1], y: 1.5, radius: 1.5, prompt: 'Read the block board', onUse: async (gm) => {
    if (gm.audio) gm.sfx('paper', { vol: 0.35 });
    await say(gm, info.name + '\'s board', ['Rota: ' + rota.map((x) => x.replace('|', ', ')).join('; ') + '.', F(P(91, PETITION), { for: fmt(forN), against: fmt(agN) }), info.pride || 'The block\'s board is full and the pins are borrowed.']);
    custom(gm, 'Both counts posted'); if (/41 wanderers/.test(info.pride || '')) find(gm, 'wanderers-home');
  } });
  // the region's own corner
  const ex = P(97, EXTRA[rid]);
  const exAt = rid === 'shed' ? [7.9, D - 1.1] : league ? [W - T - 2.3, D / 2] : rid === 'night' ? [nightShelf || uLast - 2, nightShelf ? 1.3 : D - 1.4] : tea ? [benches[0] || uW0 + 1.5, D - 1.6] : cakeAt ? [cakeAt[0], cakeAt[1]] : [uLast + 1.2, 1.2];
  C.interact({ u: exAt[0], q: exAt[1], y: 1.0, radius: 1.5, prompt: { common: cakeAt ? 'Look at the cake' : 'Look at the notices', shed: 'Look at the supper tins', league: 'Look round the kit room', night: 'Read the crew\'s card', terrace: 'Look at the remaking' }[rid], onUse: (gm) => {
    if (rid === 'league' || rid === 'terrace') custom(gm, 'Big aunt'); if (rid === 'night') custom(gm, 'Rose ribbon');
    const lines = cakeAt ? EXTRA.common[0] : ex; return say(gm, info.hall, lines.map((l) => F(l, { kid: C.given(5), n: String(9 + (lot.seed % 30)) }))); } });
  C.interact({ u: uLast + 1.6, q: 1.0, y: 1.4, radius: 1.3, prompt: 'Look at the coats', onUse: (gm) => { custom(gm, 'Shoes as the deposit'); return say(gm, 'The coat rail', P(141, COATS)); } });
  await tick();
  // ---------------------------------------------------------------- sound, the fabricator's glow, the zone
  const mur = C.loop('murmur', 12, 1.2, 6.5, { vol: 0.35, radius: 24, param: 0.5 });
  const kit = C.loop('kitchen', ct.pc, 1.2, D - 1.0, { vol: 0.18, radius: 8 });
  const wk = dark ? null : C.loop('air', (uW0 + uLast) / 2, 2.6, D - 1.0, { vol: 0.12, radius: 18 });
  const fabBase = fabLight && fabLight.color ? fabLight.color.slice() : null, fabK = [1.0, 0.72, 0.42];
  let acc = 2, tt = 0;
  s.every((dt, gm) => {
    tt += dt;
    if (fabLight && fabLight.color && fabBase) {
      if (fabOn > 0) fabOn -= dt;
      const run = fabOn > 0 ? 1 : (!dark && Math.floor((tt + C.salt) / 9) % 3 === 0 ? 0.55 : 0), fl = run ? run * (1.6 + 0.4 * Math.sin(tt * 23) * Math.sin(tt * 7.3)) : 0;
      fabLight.color[0] = fabK[0] * fl; fabLight.color[1] = fabK[1] * fl; fabLight.color[2] = fabK[2] * fl;
    }
    acc += dt; if (acc < 2) return; acc = 0;
    const hr = gm && gm.clock ? gm.clock.hours : 13, op = counterHours(rid, hr).open;
    const busy = op && ((hr >= 12 && hr < 14) || (hr >= 18 && hr < 20.5) || (hr >= 7 && hr < 9) || rid === 'shed' || rid === 'night');
    const late = rid === 'night' ? hr >= 8 && hr < 16 : hr >= 23 || hr < 6.5;
    if (mur && mur.set) mur.set({ vol: late ? 0.08 : busy ? 0.5 : 0.25, param: late ? 0.1 : busy ? 0.85 : 0.35 });
    if (kit && kit.set) kit.set({ vol: op ? 0.22 : 0.05 });
    if (wk && wk.set) wk.set({ vol: late ? 0.03 : 0.12 });
  });
  void meal; void FH;
  s.zoneBox({ id: lot.id, place: PLACE[rid], box: [lot.x0, -0.5, lot.z0, lot.x1, FH, lot.z1], name: info.hall, sub: (tea ? 'the tea bench · ' : 'the bench · ') + info.name, ambience: 'hall', reverb: 'hall', cell: info.key,
    env: { exposure: 1.0, autoKey: 0.16, warmth: dark ? 0.2 : 0.3, bloom: 0.06 } });
  if (game.params && game.params.citylog) console.log('[kittiwake] ' + lot.id + ' bench/' + rid + ' W ' + W.toFixed(1) + ' ' + Math.round(trisOf(s) - tris0) + ' tris, ' + C.lights + ' lights, ' + seats.length + ' seats, ' + order.join(' ') + ', ' + (performance.now() - T0).toFixed(0) + ' ms');
}

registerLot('centre.bench', buildBench);

// a place record so the file is loaded; it builds nothing itself
export const place = { id: 'kittiwake-lots-centre-bench', name: 'Kittiwake: the bench', order: 2, always: true, build() {} };
