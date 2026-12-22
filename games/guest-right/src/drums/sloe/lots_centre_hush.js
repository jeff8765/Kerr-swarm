// Sloe's centre.hushhall: the silent hall (content/drums/sloe.md, section 5). Every hushed block and every night block
// eats here three times a day without a word. Five long tables in a long lot (three rows of shorter ones in a short
// lot), a slate ledge down every table, benches, a felt ceiling at 3.2 m, warm pendants over the tables only and the
// aisles left dim, the pass with its slate rail, lids on numbered hooks, the wanderers' board by the way in.
// Hushed blocks keep the drum's hours (breakfast at seven, the famous one); night blocks keep turned hours (breakfast
// 20:00, dinner 07:30) and are swept and dark at their midday. Nothing is said: the cook chalks, the guests hold up a
// bowl, and the sound is spoons, lids and chalk.
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, placePass, pass, longTable, tableLights, seating, eaten, walkways, zone, scatter, steam, blockBoard, feltPanels, startLog, endLog, say, note, T, FH } from './lots_centre_kit.js';
import { SL } from './lots_centre_props.js';
import { HUSH_RAIL, NIGHT_RAIL, HUSH_PASS, HUSH_AGAIN, HUSH_SHUT, NIGHT_SHUT, HUSH_EAT, LID_LEAN, BOWL_SLATES, NIGHT_SLATES, HOOKS, WB_TITLE, WB_TOAST, DRUM_NAMES, NIGHT_GREET } from './lots_centre_words.js';

// the hall's hours: which meal (or none), and whether it is shut and swept
function hours(night, h) {
  if (night) {
    if (h >= 19.75 && h < 22) return { meal: 'breakfast', open: true };
    if (h >= 0.75 && h < 2.5) return { meal: 'noon', open: true };
    if (h >= 7.25 && h < 9) return { meal: 'dinner', open: true };
    return { meal: null, open: !(h >= 9 && h < 19.5) };
  }
  if (h >= 6.9 && h < 9) return { meal: 'breakfast', open: true };
  if (h >= 12 && h < 14) return { meal: 'noon', open: true };
  if (h >= 18 && h < 20.5) return { meal: 'supper', open: true };
  return { meal: null, open: !(h >= 21.5 || h < 6.5) };
}

async function buildHush(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info, r } = C, night = C.rid === 'night';
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(night, C.hr), meal = hh.meal, open = hh.open;
  const place = 'sloe-hushhall';
  // ---- colours from the region's look: the hushed quarters' birch, lichen, yew and slate; the night quarters' yew and night
  const wallT = night ? shadeHex(C.fin.tint || '#3a4640', 1.1) : (C.shop.wall || SL.birch);
  const dado = C.fin.dado ? { h: 1.15, mat: C.fin.dado.mat === 'wood' ? 'wood' : 'slate', tint: night ? SL.night : (C.fin.dado.tint || SL.slate) } : { h: 1.15, mat: 'slate', tint: SL.slate };
  const ceilT = night ? '#2a332e' : mixHex(C.felt[1] || SL.lichen, SL.birch, 0.25), floorT = night ? '#4a443a' : SL.grit;
  placePass(C, 7);
  await shell(C, { floor: [night ? 'speckle' : 'terrazzo', floorT], ceil: ['felt', ceilT], H: 3.2, wall: { mat: 'plaster', tint: wallT }, dado, front: C.fin.tint || wallT,
    bay: { w: 2.8, gap: 1.0, h: 2.55 }, post: night ? SL.night : SL.yew, hang: C.felt, baffles: night ? [SL.night, '#1f2622'] : C.felt, baffleStep: 2.4,
    fascia: { text: info.hall.toUpperCase(), sub: night ? 'breakfast 20:00 · dinner 07:30' : 'no sound but spoons', palette: [SL.slate, SL.chalk, night ? '#c9a23e' : SL.lichen] } }, tick);
  await tick();

  C.lap('shell');
  // ---- the tables: five long ones in a long lot, three rows of shorter ones in a short lot
  const two = W >= 76, rows = [], seats = [], gaps = [];
  const pa = C.pass[0] - 1.3, pb = C.pass[1] + 1.3, u0 = 4.2, u1 = W - 2.4;
  const qs = two ? [4.2, 9.4] : [2.95, 6.6, 10.25];
  const laid = !open ? 0.04 : meal ? 0.85 : 0.3;
  const runs = [];
  if (two) {
    const len = (u1 - u0 - 2 * 1.4) / 3; for (let i = 0; i < 3; i++) runs.push([u0 + i * (len + 1.4), u0 + i * (len + 1.4) + len, qs[0]]);
    for (const rr of [[u0, pa], [pb, u1]]) if (rr[1] - rr[0] > 4) runs.push([rr[0], rr[1], qs[1]]);
    gaps.push(u0 + len + 0.7, u0 + 2 * len + 2.1);
  } else {
    const n = Math.max(1, Math.round((u1 - u0) / 24)), len = (u1 - u0 - (n - 1) * 1.4) / n;
    for (const q of [qs[0], qs[1]]) for (let i = 0; i < n; i++) runs.push([u0 + i * (len + 1.4), u0 + i * (len + 1.4) + len, q]);
    for (let i = 1; i < n; i++) gaps.push(u0 + i * (len + 1.4) - 0.7);
    for (const rr of [[u0, pa], [pb, u1]]) if (rr[1] - rr[0] > 4) runs.push([rr[0], rr[1], qs[2]]);
  }
  // about three hundred places laid at a meal, whatever the size of the room (the budget is in the bowls)
  const est = runs.reduce((n, rn) => n + 2 * Math.floor((rn[1] - rn[0] - 0.15) / 0.64), 0), laidF = Math.min(laid, 230 / Math.max(1, est));
  for (const rn of runs) {
    const st = await longTable(C, rn[0], rn[1], rn[2], { top: night ? '#4a3e34' : SL.bark, bench: night ? '#3a3229' : '#6b5a4b', slate: true, pitch: 0.64, laid: laidF, sitShare: !open ? 0 : meal ? 0.95 : 0.3, mats: night ? ['#3a3a34', '#4a4f6b'] : [SL.oat, '#b8b8a8'], tags: night ? ['night'] : ['hush'], props: open ? 5 : 0 }, tick);
    for (const x of st) seats.push(x);
    rows.push(rn);
  }
  C.lap('tables');
  // a child's slate held up across one table, the elder alone at the end of another
  if (open && seats.length > 20) {
    const kid = seats[(C.salt * 3) % Math.min(60, seats.length)];
    C.prop('sloe.slateup', kid.u, 0.805, kid.q - kid.side * 0.72, kid.side < 0 ? 0 : Math.PI, { w: 0.34, h: 0.24 }, { noCollide: true });
    C.spot('sit', kid.u, 0.45, kid.q, kid.side < 0 ? 0 : Math.PI, { tags: ['hall', 'eat', 'kids'] });
    const end = rows[rows.length - 1]; C.spot('sit', end[1] - 0.3, 0.45, end[2] + 0.78, Math.PI, { tags: ['hall', 'eat', 'elders', 'alone'] });
  }
  await tick();
  // pendants over the tables only, warm; their light from tubes along each run
  let pi = C.salt;
  for (const rn of rows) for (let u = rn[0] + 1.2; u < rn[1] - 0.6; u += 2.4, pi++) C.prop('sloe.pendant', u, 3.2, rn[2], 0, { drop: 0.95, shade: night ? SL.night : C.felt[pi % C.felt.length], glow: open ? '#ffcf94' : '#4a3e30' });
  tableLights(C, rows, { color: warm(2700), power: !open ? 0.7 : meal ? 3.4 : 2.4, range: 5.0, seg: 26, y: 2.0 });
  await tick();

  C.lap('lights');
  // ---- the pass, the kitchen behind it, the slate rail
  const RAIL = night ? NIGHT_RAIL : HUSH_RAIL, rail = C.pick(11, RAIL).map(C.F);
  await pass(C, { panel: night ? SL.night : SL.yew, enamel: night ? '#1f2622' : SL.yew, ktile: night ? '#8a9284' : SL.birch, kdado: SL.slate, kfloor: night ? '#3a3229' : SL.bark, quiet: true, bed: 'quiet', place, rail: open ? rail : ['SHUT', night ? 'BREAKFAST 20:00' : 'BREAKFAST 07:00', 'NO SOUND BUT SPOONS'] }, tick);
  if (open) { steam(C, C.pc - 1.6, 1.0, D + 0.25, {}); steam(C, C.pc + 1.1, 1.0, D + 0.25, { n: 3 }); }
  // two volunteers with lidded pots in the aisles; readers by the court
  const aisles = two ? [1.9, (qs[0] + qs[1]) / 2 + 0.05, D - 1.75] : [1.25, (qs[0] + qs[1]) / 2, (qs[1] + qs[2]) / 2, D - 1.55];
  if (open) for (let j = 0; j < 4; j++) C.spot('work', W * (0.25 + j * 0.17), 0, aisles[j % aisles.length], j % 2 ? 0 : Math.PI, { tags: ['hall', 'serve', 'lids'] });
  // the lids on their numbered hooks, beside the pass
  const nh = 14 + (C.salt % 3) * 4, empt = !open ? 0 : meal ? Math.round(nh * 0.6) : Math.round(nh * 0.2), hu = C.pass[0] - 1.9;
  C.prop('sloe.hooks', hu, 1.15, D - T - 0.01, Math.PI, { n: Math.min(10, nh), seed: open ? (meal ? 2 : 7) : 99 }, { noCollide: true });
  C.prop('sloe.hooks', hu, 1.75, D - T - 0.01, Math.PI, { n: Math.min(10, nh), seed: open ? (meal ? 4 : 9) : 99 }, { noCollide: true });
  C.lap('pass');
  // felt on both long walls above the dado; low sideboards along the back with the bowls stacked and a pot of tea
  const fcols = night ? [SL.night, '#26302b', SL.yew] : C.felt;
  feltPanels(C, T, C.bays.map((b) => [b.u0 - 0.3, b.u1 + 0.3]), { cols: fcols, batten: night ? SL.night : SL.yew });
  const backBusy = [[C.pass[0] - 0.4, C.pass[1] + 0.4], [hu - 1.2, hu + 1.2], [0, 1.0]].concat(C.door !== null ? [[C.door - 0.9, C.door + 0.9]] : []);
  feltPanels(C, D - T, backBusy, { cols: fcols, batten: night ? SL.night : SL.yew });
  { let j = C.salt; for (let u = 5; u < W - 3; u += 8.5, j++) { if (backBusy.some((b) => u > b[0] - 1.3 && u < b[1] + 1.3)) continue;
    C.prop('counter', u, 0, D - T - 0.25, Math.PI, { w: 2.0, d: 0.45, h: 0.86, body: night ? SL.night : SL.yew, top: SL.slate, topMat: 'slate' }, { noSpots: true });
    C.prop('lots-halls.stack', u - 0.6, 0.86, D - T - 0.28, 0, { n: 8, glaze: ['#cfc6b0', '#8a9a84', '#4a4f6b'][j % 3] }, { noCollide: true });
    C.prop('lots-halls.stack', u - 0.3, 0.86, D - T - 0.28, 0, { n: 6, glaze: '#e4e2d6', r: 0.11 }, { noCollide: true });
    C.prop('sloe.teapot', u + 0.4, 0.86, D - T - 0.28, Math.PI, { glaze: ['#6b4a32', '#4a4f6b', '#55624c'][j % 3] }, { noCollide: true });
    C.prop('sloe.cup', u + 0.75, 0.86, D - T - 0.3, 0, { glaze: '#cfc6b0' }, { noCollide: true }); } }
  await tick();

  C.lap('walls');
  // ---- the way in: the wanderers' board and the block board on the court-end wall, soft soles in pairs by the door
  const wbKey = 'sloe.wb:' + info.key, iwb = 3.2;
  const chalked = (gm) => !!(gm.flags && gm.flags[wbKey]);
  const names = []; { let j = C.salt; for (let i = 0; i < 6; i++, j += 5) names.push(DRUM_NAMES[j % DRUM_NAMES.length].toUpperCase()); }
  names.splice(1 + (C.salt % 3), 0, C.V.FROM); names.splice(4, 0, C.V.FROM);
  if (chalked(game)) names.push(C.V.FROM + '  (yours)');
  g.mat('wood', SL.frame); C.box(T, 0.84, iwb - 0.56, T + 0.05, 2.26, iwb + 0.56, { bevel: 0.01 }); s.flush({ tier: 's' });
  C.sign({ kind: 'board', title: C.pick(13, WB_TITLE), lines: names.slice(-7), palette: [SL.slate, SL.chalk, SL.chalk] }, T + 0.06, 1.55, iwb, [1, 0], { w: 1.0, h: 1.3 });
  C.prop('sloe.chalktin', 0.55, 0.9, iwb + 0.85, 0, {}, { noCollide: true });
  g.mat('wood', SL.yew); C.box(T + 0.02, 0.86, iwb + 0.65, T + 0.45, 0.9, iwb + 1.05); s.flush({ tier: 's' });
  C.interact({ u: T + 0.8, q: iwb, y: 1.4, radius: 1.5, prompt: (gm) => (chalked(gm) ? 'Read the wanderers\' board' : 'Chalk your drum'), onUse: (gm) => {
    if (gm.journal) gm.journal.custom("The wanderers' board");
    if (chalked(gm)) return say(gm, 'The wanderers\' board', ['A slate column of drums, chalked by guests in every size of hand: ' + names.slice(0, -1).join(', ') + '. And yours, at the bottom.']);
    gm.flags[wbKey] = true; if (gm.audio) C.sfx(gm, 'chalk', T + 0.1, 1.4, iwb, { vol: 0.5 });
    note(gm, C.F(C.pick(17, WB_TOAST)), 'gain');
  } });
  blockBoard(C, { u: T + 0.06, q: D - 2.2, face: [1, 0], palette: [SL.slate, SL.chalk, night ? '#c9a23e' : SL.lichen] });
  // soft soles in pairs along the court-end wall, between the two boards
  for (let i = 0; i < 7; i++) { const q = 4.6 + i * 0.34; const c = [SL.bark, '#3a3a34', '#8a7a62', SL.moss][(i + C.salt) % 4]; g.mat('felt', c); for (const du of [0.32, 0.46]) C.box(du, 0, q - 0.05, du + 0.12, 0.06, q + 0.05, { bevel: 0.02 }); }
  s.flush({ tier: 'd' });
  await tick();

  C.lap('boards');
  // ---- things to do
  const S = seating(C, seats, { eye: 1.14,
    onSit: (gm) => { if (open) note(gm, C.F(C.pick(19 + Math.floor((gm.time || 0) / 7), HUSH_EAT))); },
    onLid: (gm, st, up) => { if (!up) return; note(gm, C.F(C.pick(23 + Math.floor((gm.time || 0) / 5), LID_LEAN))); if (gm.journal) { gm.journal.find('sloe-steam-leans'); gm.journal.custom('Lids on hooks'); } } });
  C.interact({ u: C.pc, q: D - 1.4, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? (meal ? 'Hold up your bowl' : 'Hold up your bowl at the pass') : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The pass', C.pick(29, night ? NIGHT_SHUT : HUSH_SHUT));
    if (gm.journal) gm.journal.custom('The hush');
    const first = !gm.flags['hall:' + info.key];
    if (gm.audio) gm.sfx('chalk', { vol: 0.35 });
    await say(gm, C.V.first + ', on the slate', (first ? C.pick(31, HUSH_PASS) : C.pick(37, HUSH_AGAIN)).map(C.F));
    if (first) eaten(C, gm, 'You hold up your bowl at ' + info.hall + ', ' + info.name + '. Nobody says a word.');
    if (gm.audio) gm.sfx('lid-up', { vol: 0.25 });
    // night morning: the right greeting for the hour gets a second cup
    if (night && (meal === 'breakfast' || meal === 'dinner') && gm.ui && !gm.flags['sloe.nightgreet:' + info.key]) {
      const want = meal === 'breakfast' ? 'GOOD MORNING' : 'GOOD NIGHT';
      const pickd = await gm.ui.choose('Your slate', 'Chalk a greeting for the cook', [{ label: 'GOOD MORNING', value: 'GOOD MORNING' }, { label: 'GOOD EVENING', value: 'GOOD EVENING' }, { label: 'GOOD NIGHT', value: 'GOOD NIGHT' }]);
      if (pickd) { gm.flags['sloe.nightgreet:' + info.key] = true; if (gm.journal) gm.journal.custom('Night morning'); await say(gm, C.V.first, [pickd === want ? NIGHT_GREET.right[C.salt % 2] : NIGHT_GREET.wrong[C.salt % 2]]); }
    }
    const st = S.guestSeat((x) => Math.abs(x.u - C.pc) + 0.7 * (D - x.q));
    if (st) S.sitAt(gm, st);
  } });
  C.interact({ u: C.pc, q: D - 0.9, y: 2.6, radius: 2.0, wide: true, priority: -0.2, prompt: 'Read the slate over the pass', onUse: (gm) => {
    if (gm.audio) gm.sfx('chalk', { vol: 0.3 });
    if (gm.ui) gm.ui.card({ kicker: info.hall, title: (open ? rail : ['SHUT'])[0], text: (open ? rail.slice(1).join(' · ') + '. ' + info.dish[1] : (night ? 'Breakfast at 20:00, dinner at 07:30: the night quarters eat on turned hours.' : 'Breakfast at seven, the famous one. Without a word.')), dur: 7 });
  } });
  const SL8 = night ? NIGHT_SLATES : BOWL_SLATES, four = [0, 1, 2, 3].map((i) => SL8[(C.salt + i * 3) % SL8.length]);
  const near0 = rows[0];
  C.interact({ u: near0[0] + 1.6, q: near0[2] - 0.95, y: 0.95, radius: 1.5, prompt: 'Read the slates by the bowls', onUse: (gm) => { if (gm.journal) gm.journal.custom('A held slate'); return say(gm, 'Slates by the bowls', [four.join(' · '), open ? 'Each is propped against the ledge facing across the table, so the person opposite can read it. A slate held up is read before anybody answers.' : 'The slates are wiped and stacked at the end of the ledge, the chalk in its tin.']); } });
  C.interact({ u: hu, q: D - 0.8, y: 1.5, radius: 1.4, prompt: 'Look at the lid hooks', onUse: (gm) => { if (gm.journal) gm.journal.custom('Lids on hooks'); const n = Math.min(10, nh) * 2; return say(gm, 'The lid hooks', [C.F(C.pick(41, HOOKS)).replace(/\{n\}/g, n).replace(/\{e\}/g, Math.min(n, empt)).replace(/\{k\}/g, 3 + C.salt % 17)]); } });

  C.lap('uses');
  // ---- light, sound, walkways, the zone
  C.light({ at: [C.uC[0] + 0.8, 2.4, 0.9], to: [C.uC[1] - 0.8, 2.4, 0.9], type: 'tube', color: night ? '#c8b8a0' : '#e8ecdc', power: night && !open ? 0.6 : 1.6, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  C.lamp('sconce', W - 0.5, 2.3, D / 2, { face: [-1, 0], K: 3000, power: 0.5, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.2, D, { sky: night ? '#9a8a74' : '#e8e4d0', ground: floorT, power: open ? 0.12 : 0.06 });
  walkways(C, aisles, 2.4, W - 1.2, gaps);
  if (open) scatter(C, { names: ['cutlery', 'cutlery', 'lid-down', 'lid-up', 'chalk', 'cup'], every: meal ? [0.5, 1.6] : [2.5, 6], vol: 0.22, near: 20, at: () => { const rn = rows[Math.floor(Math.random() * rows.length)]; return [rn[0] + Math.random() * (rn[1] - rn[0]), 0.8, rn[2]]; } });
  zone(C, 0, W, { place, sub: night ? 'a silent hall · breakfast 20:00 · dinner 07:30' : 'a silent hall · no sound but spoons', bed: night ? 'quiet' : 'hall', reverb: 'felt', sound: { babble: 0 }, env: { exposure: 1.0, autoKey: night ? 0.11 : 0.13, warmth: 0.32, bloom: 0.06 } });
  endLog(C, 'hushhall', seats.length + ' seats, ' + (open ? meal || 'open' : 'shut'));
  void FH; void r;
}

registerLot('centre.hushhall', buildHush);

export const place = { id: 'sloe-lots-centre-hush', name: 'Sloe: the silent hall', order: 3, always: true, build() {} };
