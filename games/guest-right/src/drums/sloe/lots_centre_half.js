// Sloe's centre.halfhall: the hall with two ends (content/drums/sloe.md, section 5), the centre of every wood-and-table
// block, and of every mill block as its shift canteen. One long table down the room, a felt drape hung from a ceiling
// track across it: the end by the court (and its grove) is silent, with slate ledges; the far end talks, with the choir
// board and the children's chalk wall. In mill canteens the drape hangs a third of the way along (the quiet end the
// short one), the hall never shuts, and there is a noodle bench by the pass and ear wool on hooks by the door.
// The room tone is two zones, "quiet" on one side of the drape and "hall" on the other, so it changes as you pass it.
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, placePass, pass, longTable, tableLights, seating, eaten, walkways, zone, scatter, steam, blockBoard, feltPanels, startLog, endLog, say, note, T } from './lots_centre_kit.js';
import { SL } from './lots_centre_props.js';
import { LID_LEAN, DRAPE_SIGN, DRAPE_LABEL, HALF_COOK, HALF_ASK, QUIET_END, LOUD_END, CHOIR, CHALK_WALL, MILL_BOARD, MILL_COOK, MILL_ASK, EAR_HOOKS, MILL_LOUD, HALF_SHUT, CHOOSE_END } from './lots_centre_words.js';

// which meal, whether open, and how full each end is: the quiet end is full at breakfast and nearly empty at supper
function hours(mill, h) {
  if (mill) {
    if (h >= 5.25 && h < 7) return { meal: 'first shift', open: true, q: 0.7, l: 0.9 };
    if (h >= 17.25 && h < 19) return { meal: 'second shift', open: true, q: 0.6, l: 0.95 };
    if (h >= 23.75 || h < 1) return { meal: 'midnight', open: true, q: 0.5, l: 1 };
    if (h >= 12 && h < 13.5) return { meal: 'noon', open: true, q: 0.4, l: 0.6 };
    return { meal: null, open: true, q: 0.12, l: 0.3 };
  }
  if (h >= 6.9 && h < 9) return { meal: 'breakfast', open: true, q: 0.9, l: 0.45 };
  if (h >= 12 && h < 14) return { meal: 'noon', open: true, q: 0.55, l: 0.8 };
  if (h >= 18 && h < 20.5) return { meal: 'supper', open: true, q: 0.15, l: 0.95 };
  const open = !(h >= 22 || h < 6.5);
  return { meal: null, open, q: open ? 0.12 : 0, l: open ? 0.25 : 0 };
}
// cut [a, b] round the gaps [[g0, g1], ...], keeping pieces longer than 3 m
function cut(a, b, gaps) {
  let out = [[a, b]];
  for (const gp of gaps) { const nx = []; for (const x of out) { if (gp[1] <= x[0] || gp[0] >= x[1]) { nx.push(x); continue; } if (gp[0] - x[0] > 3) nx.push([x[0], gp[0]]); if (x[1] - gp[1] > 3) nx.push([gp[1], x[1]]); } out = nx; }
  return out;
}

async function buildHalf(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info } = C, mill = C.rid === 'mill';
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(mill, C.hr), open = hh.open, meal = hh.meal, place = mill ? 'sloe-canteen' : 'sloe-halfhall';
  const uD = mill ? W / 3 + (C.salt % 3 - 1) * 1.5 : W * (0.44 + (C.salt % 5) * 0.03);     // where the drape hangs
  const wallT = C.shop.wall || SL.birch, dado = C.fin.dado ? { h: C.fin.dado.h || 1.05, mat: C.fin.dado.mat === 'felt' ? 'felt' : C.fin.dado.mat === 'tile' ? 'tile' : 'wood', tint: C.fin.dado.tint || SL.bark } : { h: 1.05, mat: 'wood', tint: SL.bark };
  const post = C.fin.trim && !mill ? C.fin.trim : mill ? '#55605a' : SL.yew;
  placePass(C, 7);
  await shell(C, { floor: mill ? ['tile', '#9a9488'] : ['planks', '#8a6a4c'], ceil: mill ? ['plaster', '#c9c6ba'] : ['felt', mixHex(C.felt[(C.salt + 2) % C.felt.length], '#d8ccb4', 0.72)], H: 3.2,
    wall: { mat: 'plaster', tint: wallT }, dado, front: C.fin.tint || wallT, bay: { w: 2.9, gap: 1.0, h: 2.55 }, post, hang: mill ? null : C.felt,
    baffles: mill ? null : C.felt, baffleStep: 4.8,
    fascia: { text: info.hall.toUpperCase(), sub: mill ? 'canteen · all hours' : 'quiet end by the trees · talking end by the door', palette: (C.shop.sign || [SL.slate, SL.chalk, SL.lichen]) } }, tick);

  // ---- the long table: two rows, broken at the drape and round the pass (and the noodle bench in a canteen)
  const qs = [4.05, 8.85], pa = C.pass[0], pb = C.pass[1], gapD = [uD - 1.0, uD + 1.0], u0 = 3.6, u1 = W - 2.6;
  const benchU = mill ? [pb + 0.5, Math.min(W - 3, pb + 5.0)] : null;
  const runs = [], seats = [], quiet = [], loud = [];
  for (const q of qs) {
    const gaps = [gapD]; if (q === qs[1]) gaps.push([pa - 1.3, (benchU ? benchU[1] : pb) + 1.3]);
    for (const x of cut(u0, u1, gaps)) { const n = Math.max(1, Math.round((x[1] - x[0]) / 22)), len = (x[1] - x[0] - (n - 1) * 1.4) / n; for (let i = 0; i < n; i++) runs.push([x[0] + i * (len + 1.4), x[0] + i * (len + 1.4) + len, q]); }
  }
  for (const rn of runs) {
    const qe = (rn[0] + rn[1]) / 2 < uD, share = qe ? hh.q : hh.l;
    const o = qe ? { top: mill ? '#7a6a58' : SL.bark, bench: '#6b5a4b', slate: true, pitch: 0.66, laid: Math.min(0.8, share + 0.05), sitShare: share, mats: [SL.oat, '#b8b8a8'], tags: ['quiet'], props: 6 }
      : { top: mill ? '#8a7a62' : '#9a7a58', bench: mill ? '#55605a' : '#7a5e44', pitch: 0.72, laid: Math.min(0.8, share), sitShare: share, runner: mill ? '#c9c4b4' : C.cloth[C.salt % C.cloth.length], runnerMat: mill ? 'paint' : 'weave', cushions: mill ? null : C.cloth, mats: [C.cloth[0], SL.oat], tags: ['loud', 'family'] };
    const st = await longTable(C, rn[0], rn[1], rn[2], o, tick);
    for (const x of st) { x.quiet = qe; seats.push(x); (qe ? quiet : loud).push(x); }
  }
  // children at the talking end: two high chairs at a table end, a slate scrawled over with drawings
  if (loud.length && open) {
    const rn = runs.filter((x) => x[0] > uD)[0];
    if (rn) for (let i = 0; i < 2; i++) { C.prop('toys.chair', rn[1] + 0.45, 0, rn[2] - 0.3 + i * 0.6, -Math.PI / 2, {}, {}); C.spot('sit', rn[1] + 0.45, 0.4, rn[2] - 0.3 + i * 0.6, -Math.PI / 2, { tags: ['hall', 'eat', 'kids'] }); }
  }
  await tick();
  // pendants: felt shades at the quiet end, the region's cloth at the talking end; enamel in a canteen
  let pi = C.salt;
  for (const rn of runs) for (let u = rn[0] + 1.4; u < rn[1] - 0.6; u += 2.8, pi++) {
    const qe = u < uD; C.prop('sloe.pendant', u, 3.2, rn[2], 0, { drop: qe ? 1.0 : 0.85, shade: mill ? '#55605a' : qe ? C.felt[pi % C.felt.length] : C.cloth[pi % C.cloth.length], glow: mill ? '#fff2dc' : '#ffd29a' });
  }
  const rowsL = [[u0, u1, qs[0]], [u0, Math.max(u0 + 4, pa - 1.3), qs[1]]].concat(u1 - pb > 6 ? [[pb + 1.3, u1, qs[1]]] : []);
  tableLights(C, rowsL, { color: warm(mill ? 4200 : 3100), power: !open ? 0.8 : mill ? 3.8 : meal ? 3.4 : 2.6, range: 5.5, seg: 30, y: 2.05 });
  await tick();

  // ---- the drape: a ceiling track across the room at uD, felt in pleats, drawn back at each aisle
  const aisles = [1.75, (qs[0] + qs[1]) / 2, D - 1.75], dcol = C.felt[(C.salt + 1) % C.felt.length];
  g.mat('brushed', '#6b665c'); C.box(uD - 0.04, 3.12, 0.3, uD + 0.04, 3.18, D - 0.3); s.flush({ tier: 's' });
  const spans = []; { let a = 0.35; for (const q of aisles) { if (q - 0.7 - a > 0.5) spans.push([a, q - 0.7]); a = q + 0.7; } if (D - 0.35 - a > 0.5) spans.push([a, D - 0.35]); }
  let pk = 0;
  for (const sp of spans) {
    for (let q = sp[0]; q < sp[1] - 0.01; q += 0.24, pk++) { const o = pk % 2 ? 0.05 : -0.05; g.mat('felt', pk % 2 ? dcol : shadeHex(dcol, 0.78)); C.box(uD - 0.03 + o, 0.05, q, uD + 0.03 + o, 3.1, Math.min(sp[1], q + 0.25)); }
    g.mat('felt', shadeHex(dcol, 0.85)); for (const e of [sp[0], sp[1]]) C.box(uD - 0.11, 0.05, e - 0.12, uD + 0.11, 3.1, e + 0.12, { bevel: 0.04 });
    s.flush({ tier: 's', cast: true });
    C.solid(uD - 0.08, 0, sp[0], uD + 0.08, 3.1, sp[1]);
  }
  const dsign = C.pick(43, DRAPE_SIGN), dsp = spans[1] || spans[0], dq = (dsp[0] + dsp[1]) / 2, cut2 = dsign.indexOf('. ');
  const dspec = { kind: 'chalk', title: cut2 > 0 ? dsign.slice(0, cut2 + 1) : dsign, lines: cut2 > 0 ? [dsign.slice(cut2 + 2)] : [] };
  g.mat('slate', SL.slate); C.box(uD - 0.13, 1.4, dq - 0.65, uD + 0.13, 2.05, dq + 0.65, { bevel: 0.01 }); s.flush({ tier: 's' });
  for (const e of [-1, 1]) C.sign(dspec, uD + e * 0.14, 1.72, dq, [e, 0], { w: 1.2, h: 0.55 });
  C.interact({ u: uD - 0.6, q: dq, y: 1.6, radius: 1.6, prompt: 'Read the drape', onUse: (gm) => say(gm, 'The drape', [dsign, 'Sewn on at the hem, a cloth label: ' + C.pick(47, DRAPE_LABEL)]) });
  C.interact({ u: uD + 0.6, q: dq, y: 1.6, radius: 1.6, prompt: 'Read the drape', onUse: (gm) => say(gm, 'The drape', [dsign, 'Sewn on at the hem, a cloth label: ' + C.pick(47, DRAPE_LABEL)]) });
  await tick();

  // ---- the pass and the kitchen: talking, so the kitchen keeps its clatter; a noodle bench beside it in a canteen
  const rail = mill ? ['CANTEEN · ALL HOURS', 'TODAY: ' + C.V.DISH, 'NOODLES AT THE BENCH'] : C.pick(51, [['TODAY: ' + C.V.DISH, 'SAME BOTH ENDS', 'GUESTS EAT FREE'], ['TODAY', C.V.DISH, 'SECONDS: HOLD UP YOUR BOWL OR SHOUT'], [C.V.DISH, 'COOK: ' + info.cook.toUpperCase(), 'BOTH ENDS'], ['GUESTS EAT FREE', 'TODAY: ' + C.V.DISH, 'QUIET END BY THE TREES']]);
  await pass(C, { panel: post, enamel: mill ? '#55605a' : SL.yew, ktile: mill ? '#d8d4c8' : SL.birch, kdado: mill ? '#55605a' : SL.slate, kfloor: SL.bark, quiet: false, bed: 'hall', place, rail: open ? rail : ['SHUT', 'BREAKFAST 07:00', 'BOTH ENDS'] }, tick);
  if (open && meal) steam(C, C.pc + 1.2, 1.0, D + 0.25, {});
  if (benchU) {
    C.prop('counter', (benchU[0] + benchU[1]) / 2, 0, D - T - 0.35, Math.PI, { w: benchU[1] - benchU[0], d: 0.6, h: 1.0, body: '#55605a', top: '#9a9488', topMat: 'stone' }, { noSpots: true });
    let k = 0; for (let u = benchU[0] + 0.45; u < benchU[1] - 0.3; u += 0.75, k++) {
      C.prop('stool', u, 0, D - T - 1.15, 0, { h: 0.74 }, {}); C.spot('sit', u, 0.74, D - T - 1.15, 0, { tags: ['hall', 'eat', 'noodles', 'shift'] });
      if (k % 2 === 0 && open) { C.prop('lots-halls.bowl', u, 1.0, D - T - 0.5, k, { glaze: '#cfc6b0', lid: null }); steam(C, u, 1.08, D - T - 0.5, { n: 3, rise: 0.6 }); }
    }
    C.sign({ kind: 'chalk', title: 'NOODLES', lines: ['AT ANY HOUR', 'WILD GARLIC: ASK'] }, (benchU[0] + benchU[1]) / 2, 2.3, D - T - 0.02, [0, -1], { w: 1.4, h: 0.5 });
  }
  await tick();

  // ---- the talking end's far wall: the choir board (the shift board in a canteen) and the children's chalk wall
  const fw = W - T - 0.02;
  if (mill) { const mb = C.pick(53, MILL_BOARD); C.sign({ kind: 'board', title: mb[0], lines: mb.slice(1), palette: [SL.slate, SL.chalk, '#e0a040'] }, fw, 1.6, D - 3.2, [-1, 0], { w: 1.5, h: 1.0 }); }
  else { const cb = C.pick(53, CHOIR); C.sign({ kind: 'board', title: cb[0], lines: cb.slice(1), palette: [SL.slate, SL.chalk, SL.bloom] }, fw, 1.6, D - 3.2, [-1, 0], { w: 1.3, h: 0.95 }); }
  C.interact({ u: fw - 0.8, q: D - 3.2, y: 1.5, radius: 1.5, prompt: mill ? 'Read the shift board' : 'Read the choir board', onUse: (gm) => { const b = C.pick(53, mill ? MILL_BOARD : CHOIR); return say(gm, b[0], [b.slice(1).join(' · ') + '.']); } });
  if (!mill) {
    g.mat('slate', SL.slate); C.box(fw - 0.03, 0.25, 1.3, fw + 0.02, 1.55, 6.6, { bevel: 0.005 }); s.flush({ tier: 's' });
    g.mat('paint', SL.chalk, { emissive: 0.05 }); const r = C.r;
    for (let i = 0; i < 9; i++) { const q0 = 1.6 + r.f(0, 4.4), y0 = 0.4 + r.f(0, 0.8), w = r.f(0.15, 0.55), h = r.f(0.02, 0.5); C.box(fw - 0.04, y0, q0, fw - 0.03, y0 + 0.018, Math.min(6.4, q0 + w)); C.box(fw - 0.04, y0, q0, fw - 0.03, y0 + h, q0 + 0.018); }
    for (let i = 0; i < 6; i++) C.box(fw - 0.04, 0.32 + i * 0.16, 5.6, fw - 0.03, 0.335 + i * 0.16, 6.2);
    s.flush({ tier: 'd' });
    C.sign({ kind: 'label', text: "CHILDREN'S CHALK WALL · ADULTS MAY ADMIRE", ink: SL.chalk }, fw, 1.68, 3.9, [-1, 0], { w: 1.6, h: 0.14 });
    C.prop('sloe.chalktin', fw - 0.25, 0, 2.2, 0, {}, { noCollide: true });
    C.interact({ u: fw - 0.9, q: 3.9, y: 0.9, radius: 1.8, prompt: 'Look at the chalk wall', onUse: (gm) => say(gm, 'The chalk wall', C.pick(57, CHALK_WALL)) });
    C.spot('stand', fw - 0.6, 0, 3.2, Math.PI / 2, { tags: ['kids', 'play', 'hall'] }); C.spot('stand', fw - 0.6, 0, 4.8, Math.PI / 2, { tags: ['kids', 'play', 'hall'] });
  } else {
    // ear wool on pegs on the court-end wall by the way in, an apron rail beside them
    const eq = 2.4, w0 = T;
    C.prop('sloe.earwool', w0 + 0.13, 1.3, eq, Math.PI / 2, { box: true }, { noCollide: true });
    g.mat('wood', '#55605a'); C.box(w0, 1.26, eq - 0.3, w0 + 0.26, 1.3, eq + 0.35); C.box(w0, 1.62, eq + 0.6, w0 + 0.06, 1.66, eq + 1.9);
    g.mat('brushed', '#a9a39a'); for (let i = 0; i < 6; i++) C.box(w0, 1.5, eq - 0.3 + i * 0.13, w0 + 0.08, 1.52, eq - 0.28 + i * 0.13);
    g.mat('knit', '#e6e0d0'); for (let i = 0; i < 6; i += 1 + (i % 2)) C.box(w0 + 0.05, 1.4, eq - 0.32 + i * 0.13, w0 + 0.09, 1.5, eq - 0.26 + i * 0.13);
    g.mat('weave', '#5f5044'); for (let i = 0; i < 4; i++) C.box(w0 + 0.04, 0.8, eq + 0.7 + i * 0.3, w0 + 0.08, 1.62, eq + 0.92 + i * 0.3);
    s.flush({ tier: 's' });
    C.sign({ kind: 'chalk', title: 'EAR WOOL', lines: ['FREE TO GUESTS'] }, w0 + 0.02, 1.85, eq, [1, 0], { w: 0.6, h: 0.32 });
    C.interact({ u: w0 + 0.8, q: eq, y: 1.3, radius: 1.4, prompt: 'Look at the ear wool', onUse: (gm) => say(gm, 'Ear wool', C.pick(59, EAR_HOOKS)) });
  }
  blockBoard(C, { u: T + 0.06, q: D - 2.4, face: [1, 0], palette: [SL.slate, SL.chalk, mill ? '#e0a040' : SL.lichen] });
  feltPanels(C, T, C.bays.map((b) => [b.u0 - 0.3, b.u1 + 0.3]).concat([[uD - 2, W]]), { cols: C.felt, batten: post, y0: 1.2, y1: 2.8 });
  await tick();
  return { C, uD, seats, quiet, loud, hh, mill, place, aisles, runs, open, meal };
}

registerLot('centre.halfhall', async (s, lot, plan, game, tick) => {
  const R = await buildHalf(s, lot, plan, game, tick);
  await halfLife(R);
});

// the people, the cook, the ends, the sound
async function halfLife(R) {
  const { C, uD, seats, hh, mill, place, aisles, open, meal } = R, { W, D, info } = C;
  const S = seating(C, seats, { eye: 1.14,
    prompt: (st) => (st.quiet ? 'Sit at the quiet end' : 'Sit at the talking end'),
    onSit: (gm, st) => {
      const n = Math.floor((gm.time || 0) / 6);
      if (st.quiet) { if (gm.journal) gm.journal.custom('A held slate'); note(gm, 'A slate across the table: ' + C.pick(61 + n, QUIET_END)); }
      else say(gm, mill ? 'At the long end' : 'At the talking end', [C.F(C.pick(67 + n, mill ? MILL_LOUD : LOUD_END))]);
    },
    onLid: (gm, st, up) => { if (up && st.quiet) { note(gm, C.F(C.pick(71, LID_LEAN))); if (gm.journal) gm.journal.find('sloe-steam-leans'); } } });
  C.interact({ u: C.pc, q: D - 1.4, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? 'Talk to the cook' : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The pass', C.pick(73, HALF_SHUT));
    const first = !gm.flags['hall:' + info.key];
    if (!first) return say(gm, info.cook, [C.F(C.pick(79 + Math.floor((gm.time || 0) / 9), mill ? MILL_COOK : HALF_COOK))]);
    await say(gm, info.cook, C.pick(83, mill ? MILL_ASK : HALF_ASK).map(C.F));
    eaten(C, gm, 'You eat at ' + info.hall + ', ' + info.name + '.');
    let end = 'loud';
    if (gm.ui && gm.ui.choose) end = (await gm.ui.choose(info.cook, C.pick(89, CHOOSE_END), [{ label: 'Sit at the quiet end', value: 'quiet' }, { label: 'Sit at the talking end', value: 'loud' }])) || 'loud';
    const st = S.guestSeat((x) => (x.quiet === (end === 'quiet') ? 0 : 100) + Math.abs(x.u - (end === 'quiet' ? uD - 3 : uD + 3)));
    if (st) S.sitAt(gm, st);
  } });
  // volunteers in the aisles at a meal, readers at the quiet end, children at the talking end
  if (open) for (let j = 0; j < 4; j++) C.spot('work', j < 2 ? uD - 4 - j * 6 : uD + 4 + (j - 2) * 8, 0, aisles[j % 3], j % 2 ? 0 : Math.PI, { tags: ['hall', 'serve'] });
  if (mill) { let last; C.s.every((dt, gm) => { const h = gm && gm.clock ? gm.clock.hours : null; if (h === null) return; if (last !== undefined && ((last < 6 && h >= 6) || (last < 18 && h >= 18)) && gm.audio) C.sfx(gm, 'gong', C.pc, 2.2, D - 0.5, { vol: 0.7 }); last = h; }); }
  C.light({ at: [C.uC[0] + 0.8, 2.4, 0.9], to: [C.uC[1] - 0.8, 2.4, 0.9], type: 'tube', color: mill ? '#eef0ea' : '#ece6d4', power: open ? 1.6 : 0.6, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.2, D, { sky: mill ? '#e4e6e0' : '#e8dcc4', ground: '#6b5a4b', power: open ? 0.13 : 0.06 });
  walkways(C, aisles, 2.4, W - 1.4, [uD]);
  if (open) scatter(C, { names: ['cutlery', 'lid-down', 'chalk', 'cup'], every: meal ? [1.0, 2.5] : [4, 8], vol: 0.2, near: 14, at: () => { const st = R.quiet[Math.floor(Math.random() * Math.max(1, R.quiet.length))] || seats[0]; return [st.u, 0.8, st.q]; } });
  if (open && meal) scatter(C, { names: ['laugh', 'cutlery', 'plate', 'pour', 'laugh'], every: [0.8, 2.2], vol: 0.3, near: 18, at: () => { const st = R.loud[Math.floor(Math.random() * Math.max(1, R.loud.length))] || seats[0]; return [st.u, 1.0, st.q]; } });
  zone(C, 0, uD, { id: 'quiet', place, sub: mill ? 'the quiet end · the short one' : 'the quiet end · spoons only past the curtain', bed: 'quiet', reverb: 'felt', sound: { babble: 0 }, env: { exposure: 1.0, autoKey: 0.13, warmth: 0.28, bloom: 0.05 } });
  zone(C, uD, W, { id: 'loud', place, sub: mill ? 'the canteen · all hours' : 'the talking end', bed: 'hall', reverb: 'room', env: { exposure: 1.0, autoKey: 0.14, warmth: mill ? 0.12 : 0.26, bloom: 0.05 } });
  endLog(C, mill ? 'canteen' : 'halfhall', seats.length + ' seats, ' + (open ? meal || 'open' : 'shut'));
  void hh;
}

export const place = { id: 'sloe-lots-centre-half', name: 'Sloe: the hall with two ends', order: 3, always: true, build() {} };
