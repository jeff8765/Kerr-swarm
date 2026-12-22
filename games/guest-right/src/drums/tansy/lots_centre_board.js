// Tansy's centre.boardhall (content/drums/tansy.md, section 5): the free Mill table served at the shift changes as well as
// the meals, and a copy of the Board along the whole back wall, a lamp for every line, green while it runs, white while
// it regrows. Line quarters: the shift form, boot racks, the band after the late shift. Packing Rows: the Gate form, the
// right third of the wall the Gate's tally, crate pine, seconds on the tables in the morning.
// What the player does that leaves a record: a meal slip torn twice (the white on the spike), and a mender's slip for a
// dark lamp, which is mended when the player comes back.
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { centre, shell, placePass, pass, tableU, seating, eaten, keepBlue, wrote, walkways, zone, scatter, blockBoard, startLog, endLog,
  say, note, T, crowds, journal, bellAt , noticePairs, frontSpots, wrap } from './lots_centre_kit.js';
import { TS } from './lots_centre_props.js';
import { BOARD_KEEPER, BOARD_AGAIN, LIFERS, URN_RULE, BOOTS, SLIP, LAMP_NOTE, LAMP_MENDED, GATE_NOTE, BAND_NOTE } from './lots_centre_words.js';

export const LINES = 412, BAYS = 96;
// the six white lines today: the same six all over the drum on any one day (five carry over from yesterday)
export function whiteLines(dayN) {
  const pickSix = (d) => { const r = new Rng(0x7a5e + d * 7919), out = []; while (out.length < 6) { const n = r.i(1, LINES); if (!out.includes(n)) out.push(n); } return out; };
  const today = pickSix(dayN), prev = pickSix(dayN - 1);
  return prev.slice(0, 5).concat([today[5]]);
}
const SHIFTS = [5.5, 13.5, 21.5];
function hours(h) {
  for (const s0 of SHIFTS) if (h >= s0 - 0.25 && h < s0 + 0.6) return { meal: 'shift', open: true, share: 0.95, change: true };
  if (h >= 7 && h < 9) return { meal: 'breakfast', open: true, share: 0.55 };
  if (h >= 12 && h < 13.25) return { meal: 'noon', open: true, share: 0.6 };
  if (h >= 18 && h < 20) return { meal: 'supper', open: true, share: 0.75 };
  if (h >= 22.1 && h < 23.6) return { meal: null, open: true, share: 0.35, band: true };
  return { meal: null, open: true, share: h >= 0.5 && h < 4.8 ? 0.06 : 0.25 };        // a boardhall never shuts: the lines never stop
}

// The Board copy: lamps in rows of twenty, line numbers stencilled under each row, groups stacked down the wall.
async function boardCopy(C, segs, o, tick) {
  const { g, s, D } = C, white = o.white, dark = o.dark, own = o.own || [0, 0];
  const groups = []; for (let a = 1; a <= LINES; a += 20) groups.push({ a, b: Math.min(LINES, a + 19), rack: false });
  for (let a = 1; a <= BAYS; a += 20) groups.push({ a, b: Math.min(BAYS, a + 19), rack: true });
  let total = 0; for (const sg of segs) total += sg[1] - sg[0];
  // three tiers of groups down the wall (two on a very long wall, four on a short one); then narrow the columns until every one finds a place
  const wOf = (n) => total / (Math.ceil(groups.length / n) + segs.length * 0.3);
  let rows = wOf(3) > 5.4 ? 2 : wOf(3) < 2.6 ? 4 : 3;
  const cols = Math.ceil(groups.length / rows), fit = (w) => { const out = []; for (const sg of segs) { let u = sg[0] + 0.2; while (u + w <= sg[1] + 0.01 && out.length < cols) { out.push(u); u += w; } } return out; };
  let colW = Math.min(5.4, Math.max(2.2, total / (cols + segs.length * 0.3))), slots = fit(colW);
  for (let k = 0; k < 30 && slots.length < cols && colW > 1.6; k++) { colW *= 0.95; slots = fit(colW); }
  const y0 = 2.62, rh = (1.62 - 0.08) / rows, q = D - T - 0.02;
  // the backing, dark, one panel per run of slots
  g.mat('paint', '#1d2326'); for (const sg of segs) { const us = slots.filter((u) => u >= sg[0] && u < sg[1]); if (!us.length) continue; C.box(us[0] - 0.1, 0.96, q - 0.04, us[us.length - 1] + colW - 0.1, 2.7, q, { faces: 'qpPyY' }); }
  s.flush({ tier: 's' });
  const lamps = { green: [], white: [], rack: [], off: [], own: [] };
  for (let gi = 0; gi < groups.length; gi++) {
    const gr = groups[gi];
    if (tick && gi % 6 === 5) await tick();
    const c = Math.floor(gi / rows), r = gi % rows; if (c >= slots.length) continue;
    const u0 = slots[c] + 0.1, yy = y0 - r * rh, pitch = (colW - 0.4) / 20;
    for (let n = gr.a; n <= gr.b; n++) {
      const u = u0 + (n - gr.a) * pitch + pitch / 2, key = gr.rack ? 'rack' : (n === dark ? 'off' : white.includes(n) ? 'white' : 'green');
      lamps[key].push(u + ',' + yy);
      if (!gr.rack && n >= own[0] && n <= own[1]) lamps.own.push(u + ',' + yy);
    }
    C.sign({ kind: 'label', text: Array.from({ length: gr.b - gr.a + 1 }, (v, i) => gr.a + i).join('  '), palette: [gr.rack ? '#e7b22b' : '#d9ddd6'] }, u0 + (colW - 0.4) / 2, yy - 0.12, q - 0.045, [0, -1], { w: colW - 0.4, h: 0.075, board: false });
    if (gr.a === 1) C.sign({ kind: 'label', text: gr.rack ? 'RACK BAYS' : 'LINES', palette: [gr.rack ? '#e7b22b' : '#d9ddd6'] }, u0 + 0.5, yy + 0.16, q - 0.045, [0, -1], { w: 0.9, h: 0.09, board: false });
  }
  const draw = (list, col, em, sz) => { if (!list.length) return; g.mat('glaze', col, em ? { emissive: em, lamp: true } : {}); for (const k of list) { const [u, yy] = k.split(',').map(Number); C.box(u - sz, yy - sz, q - 0.07, u + sz, yy + sz, q - 0.045, { faces: 'q' }); } s.flush({ tier: 's' }); };
  const sz = Math.min(0.05, (colW - 0.4) / 20 * 0.32);
  draw(lamps.green, '#62d08a', 2.2, sz); draw(lamps.white, '#f4f6f2', 3.0, sz * 1.12); draw(lamps.rack, '#e7b22b', 1.8, sz); draw(lamps.off, '#3a3e3a', 0, sz);
  // the hall's own ring's lines underlined in gold
  if (lamps.own.length) { g.mat('paint', TS.gold); for (const k of lamps.own) { const [u, yy] = k.split(',').map(Number); C.box(u - sz, yy - sz - 0.03, q - 0.05, u + sz, yy - sz - 0.018, q - 0.045, { faces: 'q' }); } s.flush({ tier: 's' }); }
  const darkAt = lamps.off.length ? lamps.off[0].split(',').map(Number) : null;
  return { slots, colW, darkAt, rows };
}

async function buildBoard(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info, rid } = C;
  startLog(C); const tick = C.tk(tick0);
  const gate = rid === 'packing', hh = hours(C.hr), meal = hh.meal, place = 'tansy-boardhall';
  const white = whiteLines(C.dayN), r = new Rng((info.seed ^ 0xb0a7d) >>> 0), darkN = r.i(1, LINES), mended = wrote(C, game, 'lamp');
  const wallT = gate ? '#c9c2b4' : C.shop.wall || TS.cream, tileT = gate ? '#b8956a' : '#dfe6e2', deep = gate ? '#7a5a3a' : TS.calyx;
  placePass(C, 6.0);
  await shell(C, { floor: ['deckplate', gate ? '#7d7a72' : '#8a8f8c'], ceil: ['panel', '#e6e6de'], H: 3.4, wall: { mat: gate ? 'block' : 'tile', tint: gate ? wallT : tileT }, dado: { h: 1.0, mat: 'tile', tint: deep },
    front: C.fin.tint || wallT, bay: { w: 3.4, gap: 0.7, h: 2.7 }, post: gate ? '#5b6266' : TS.gantry, band: gate ? TS.red : TS.calyx,
    fascia: { text: info.hall.toUpperCase(), sub: gate ? 'the Gate boardhall · open all hours' : 'shift tables at the front · open all hours', palette: [gate ? '#5b6266' : TS.fern, TS.white, gate ? TS.red : '#62d08a'] } }, tick);

  C.lap('shell');
  // ---- tables along the room in bays of twelve, benches either side; shift tables at the court end, guests at the far end
  const runs = [], gaps = [], seats = [], uA = 4.4, uB = W - (C.rid === 'lines' ? 6.8 : 3.2);
  for (let a = uA; a < uB - 4; a += 12) { const b = Math.min(uB, a + 10.6); runs.push([a, b]); if (b < uB - 4) gaps.push(b + 0.7); }
  for (const q of [3.7, 7.5]) for (let i = 0; i < runs.length; i++) {
    const shift = runs[i][0] < W * 0.5;
    const st = await tableU(C, runs[i][0], runs[i][1], q, { top: gate ? '#b8956a' : '#a89a84', bench: gate ? '#9a7650' : '#7a6a58', pitch: 0.66, laid: meal ? 0.6 : 0.2, sitShare: 0.92, mat: gate ? '#e8dcc0' : '#dfe3ea', tags: shift ? ['shift', 'hands'] : ['guests'] }, tick);
    for (const x of st) { x.shift = shift; seats.push(x); }
  }
  // seconds on the Gate tables in the morning: a punnet a table, twelve berries
  if (gate && C.hr >= 5 && C.hr < 11) for (let i = 0; i < runs.length; i++) for (const q of [3.7, 7.5]) C.prop('tansy.punnet', (runs[i][0] + runs[i][1]) / 2 + (q > 5 ? 1.2 : -0.8), 0.75, q, i, { n: 12 }, { noCollide: true });
  await tick();

  // ---- the Board copy along the back wall, round the hatch and the kitchen door; in the Gate form the right third is the Gate's tally
  const busy = [[C.pass[0] - 0.4, C.pass[1] + 0.4]].concat(C.door !== null && C.door !== undefined ? [[C.door - 0.9, C.door + 0.9]] : []).sort((a, b) => a[0] - b[0]);
  const end = gate ? W * 0.66 : W - 1.2, segs = []; let u = 1.2;
  for (const b of busy) { if (b[0] > u + 2) segs.push([u, Math.min(b[0], end)]); u = Math.max(u, b[1]); }
  if (end > u + 2) segs.push([u, end]);
  const ring = info.ring || 1, own = [((ring - 1) * 41) % LINES + 1, ((ring - 1) * 41) % LINES + 20];
  C.lap('tables'); await tick();
  const bc = await boardCopy(C, segs.filter((x) => x[1] > x[0] + 2), { white, dark: mended ? -1 : darkN, own }, tick); C.lap('copy');
  const head = 'LINES ' + LINES + ' · RUNNING ' + (LINES - 6) + ' · REGROWING 6';
  const hu = segs.length ? segs[0][0] + 1.6 : 2;
  C.sign({ kind: 'label', text: head, palette: [TS.white] }, hu + 1.2, 2.86, D - T - 0.05, [0, -1], { w: 3.6, h: 0.16, board: false });
  C.light({ at: [segs.length ? segs[0][0] : 2, 2.95, D - 0.9], to: [end, 2.95, D - 0.9], type: 'tube', color: '#d9f0e0', power: 1.4, range: 4, lamp: true, radius: 0.1, clip: C.clip });
  if (gate) {
    const gq = GATE_NOTE[0].split(' · '), gu = W * 0.66 + 1.2;
    const bw = Math.min(4.2, W - 1.0 - gu - 0.6), bu = gu + 0.3 + bw / 2;
    g.mat('paint', '#2a2d2c'); C.box(bu - bw / 2 - 0.3, 0.96, D - T - 0.04, bu + bw / 2 + 0.3, 2.7, D - T, { faces: 'qpPyY' }); s.flush({ tier: 's' });
    C.sign({ kind: 'board', title: gq[0], lines: gq.slice(1).map((x) => { const m = x.match(/^(.*?) (\d[\d,]*.*)$/); return m ? m[1] + '|' + m[2] : x; }), palette: ['#2a2d2c', TS.white, TS.red] }, bu, 1.85, D - T - 0.05, [0, -1], { w: bw, h: 1.5, board: false });
    for (let i = 0; i < 6; i++) { g.mat('glaze', TS.red, { emissive: i < 2 ? 2.4 : 0.6, lamp: true }); C.box(bu - 1.1 + i * 0.4, 2.52, D - T - 0.08, bu - 0.98 + i * 0.4, 2.62, D - T - 0.05, { faces: 'q' }); }
    s.flush({ tier: 's' });
    // the seconds tally by shift, chalked beside the Gate's board, a carbon pinned under it
    const sd = (info.seed >>> 3) % 1000, tw = Math.min(3.0, W - 1.2 - (bu + bw / 2 + 0.6));
    if (tw > 1.4) {
      const tu = bu + bw / 2 + 0.6 + tw / 2;
      C.sign({ kind: 'chalk', title: 'Seconds by the shift', lines: ['Early  ' + (140 + sd % 90) + ' crates', 'Day  ' + (180 + (sd >> 2) % 110) + ' crates', 'Late  ' + (90 + (sd >> 4) % 70) + ' crates', 'Kept back for the Hours  ' + (12 + sd % 17)] }, tu, 1.75, D - T - 0.05, [0, -1], { w: tw, h: 1.3 });
      C.sign({ kind: 'notice', title: 'Copy', lines: ['Seconds by the shift', 'as chalked, signed at the change'], paper: 'copy', palette: ['copy'] }, tu, 0.82, D - T - 0.04, [0, -1], { w: 0.42, h: 0.56 });
    }
    C.light({ at: [end + 0.4, 2.95, D - 0.9], to: [W - 1.2, 2.95, D - 0.9], type: 'tube', color: '#f2ead9', power: 1.2, range: 4, lamp: true, radius: 0.1, clip: C.clip });
    C.light({ at: [bu, 2.95, D - 1.6], type: 'spot', to: [bu + 1.2, 1.6, D - T], cone: 1.1, color: '#f2ead9', power: 2.2, range: 5, lamp: true, clip: C.clip });
    C.prop('crate', W - 2.6, 0, D - 1.3, 0.2, {}); C.prop('crate', W - 2.6, 0.42, D - 1.3, 0.5, {});
  }
  // the lamp that has gone, with a slip box under the board
  const lampAt = bc.darkAt || (bc.slots.length ? [bc.slots[0] + 1, 2.2] : [3, 2.2]);
  C.prop('counter', lampAt[0], 0, D - T - 0.3, Math.PI, { w: 0.6, d: 0.32, h: 0.9, body: TS.gantry, top: '#8a8f8c' });
  C.prop('tansy.spike', lampAt[0] - 0.1, 0.9, D - T - 0.3, 0, { n: 3 }, { noCollide: true });
  C.sign({ kind: 'notice', title: mended ? 'Mended' : 'Lamp ' + darkN, lines: wrap(C.F((mended ? LAMP_MENDED : LAMP_NOTE)[info.seed % 2].replace('{n}', darkN)), 20), hand: true }, lampAt[0] + 0.32, 1.25, D - T - 0.04, [0, -1], { w: 0.28, h: 0.36 });
  await tick();
  return { C, seats, runs, gaps, hh, meal, place, gate, white, darkN, mended, lampAt, own, ring };
}

// the urns at both ends, the rule painted over them, the boot racks by the court door, the band's corner
async function ends(R, tick) {
  const { C, gate } = R, { g, s, W, D } = C;
  for (const [u, a] of [[0.75, Math.PI / 2], [W - 0.75, -Math.PI / 2]]) {
    C.prop('counter', u, 0, D / 2 + 1.4, a, { w: 1.6, d: 0.6, h: 0.9, body: gate ? '#7a5a3a' : TS.fern, top: '#b9bcbc' });
    C.prop('tansy.urn', u, 0.9, D / 2 + 1.0, a, {});
    for (let i = 0; i < 4; i++) C.prop('cup', u + (u < 2 ? 0.05 : -0.05), 0.9, D / 2 + 1.5 + i * 0.13, 0, {}, { noCollide: true });
    C.spot('stand', u + (u < 2 ? 1.0 : -1.0), 0, D / 2 + 1.2, a + Math.PI, { tags: ['hall', 'tea', 'urn', 'lifers'] });
  }
  const rule = C.pick(211, URN_RULE);
  C.sign({ kind: 'banner', text: 'No vat talk after the bell', palette: [TS.cream, TS.red] }, T + 0.03, 2.35, D / 2 + 1.2, [1, 0], { w: 2.6, h: 0.42 });
  C.sign({ kind: 'notice', title: 'In another hand', lines: wrap(rule[1] || 'Unless it\'s line six.', 18).slice(0, 6), hand: true }, T + 0.03, 1.9, D / 2 + 2.2, [1, 0], { w: 0.3, h: 0.34 });
  C.sign({ kind: 'banner', text: 'No vat talk after the bell', palette: [TS.cream, TS.red] }, W - T - 0.03, 2.35, D / 2 + 1.2, [-1, 0], { w: 2.6, h: 0.42 });
  R.rule = rule;
  // boot racks along the court-end wall and between the first bays
  for (let i = 0; i < 3; i++) C.prop('tansy.bootrack', T + 0.2, 0, 1.4 + i * 1.75, Math.PI / 2, { w: 1.6, seed: C.salt + i, chalk: TS.cream });
  g.mat('cast', TS.gantry); for (let i = 0; i < 8; i++) C.box(T + 0.02, 1.5, 1.0 + i * 0.6, T + 0.06, 1.56, 1.04 + i * 0.6); s.flush({ tier: 's' });
  for (let i = 0; i < 5; i++) { g.mat('weave', i % 2 ? '#e9ece8' : '#d9ddd6'); C.box(T + 0.06, 0.95, 1.0 + i * 1.1, T + 0.14, 1.5, 1.3 + i * 1.1, { bevel: 0.02 }); }
  s.flush({ tier: 's' });
  C.solid(T, 0, 0.6, T + 0.55, 0.6, 6.0);
  // the band corner at the far end (Line quarters): stools, stands, a fiddle case
  if (C.rid !== 'packing') {
    const bu = W - 3.2;
    for (let i = 0; i < 4; i++) { const q = 2.0 + i * 1.3; C.prop('tansy.stool', bu + (i % 2) * 0.5, 0, q, 0, { wood: '#6b4a32' }); C.prop('tansy.musicstand', bu - 0.7 + (i % 2) * 0.5, 0, q, -Math.PI / 2, {}); if (R.hh.band) C.spot('perform', bu + (i % 2) * 0.5, 0.6, q, -Math.PI / 2, { tags: ['band', 'reels'] }); }
    g.mat('wood', '#4a2a1a'); C.box(bu + 0.9, 0, 6.8, bu + 1.7, 0.12, 7.1, { bevel: 0.03 }); s.flush({ tier: 's' });
    C.sign({ kind: 'notice', title: 'The band', lines: wrap(C.pick(217, BAND_NOTE), 20) }, W - T - 0.03, 1.6, 4.0, [-1, 0], { w: 0.32, h: 0.42 });
    R.band = bu;
  }
  await tick();
}

registerLot('centre.boardhall', async (s, lot, plan, game, tick0) => {
  const R = await buildBoard(s, lot, plan, game, tick0), tick = R.C.tk(tick0), C = R.C;
  await ends(R, tick);
  blockBoard(C, { u: 2.2, q: D0(C), face: [0, -1], role: 'hall keeper', palette: [R.gate ? '#5b6266' : TS.fern, TS.white, TS.gold] });
  const rail = [R.meal === 'shift' ? 'Shift change' : 'Today', C.info.dish[0], R.gate ? 'first glide 05:12' : 'shift tables at the front', 'lids on'];
  await pass(C, { panel: R.gate ? '#5b6266' : TS.fern, enamel: R.gate ? '#5b6266' : TS.fern, ktile: '#e9ece8', kdado: R.gate ? TS.red : TS.calyx, kfloor: '#7d7a72', bed: 'hall', place: R.place, rail, lidracks: false }, tick);
  C.prop('tansy.spike', C.pass[1] - 0.25, 0.95, C.D - 0.45, 0, { n: 14 }, { noCollide: true });
  life(R);
});
function D0(C) { return C.D - T - 0.02; }

function life(R) {
  const { C, seats, gaps, hh, meal, place, gate, white, darkN, mended, lampAt } = R, { s, W, D, info } = C;
  const V = { w0: white[0], w1: white[5], w2: white[2] };
  const S = seating(C, seats, { eye: 1.14,
    onSit: (gm, st) => { if (meal) say(gm, st.shift ? 'At a shift table' : 'At a back table', [C.turn(gm, 223, st.shift ? ['The hands either side of you eat fast and say nothing until the bowl is empty. Then they say a great deal.', 'A hand in line whites moves up the bench for you without looking.', '"Six white." "Same six as yesterday?" "Five of them."'] : ['The back tables: guests, the old, the off-shift, a child doing sums on the back of a slip.', 'Two lifers at the end of the bench are arguing about pump three on line ' + V.w2 + ', which is not running, which is the point.'])]); },
    onLid: (gm, st, up) => { if (up) note(gm, C.turn(gm, 227, ['Steam, and ' + info.dish[0] + ', and the bench creaking as thirty people sit down at once.', 'Under the lid, ' + info.dish[0] + '. The hand beside you has finished already.'])); } });
  const slipKey = 'slip';
  C.interact({ u: C.pc, q: D - 1.5, y: 1.15, radius: 1.9, kind: 'talk', prompt: 'Talk to the hall keeper', onUse: async (gm) => {
    const first = !gm.flags['hall:' + info.key];
    if (!first) return say(gm, info.cook, [C.turn(gm, 229, BOARD_AGAIN)]);
    await say(gm, info.cook, C.pick(233, BOARD_KEEPER).map(C.F));
    await say(gm, 'The hatch', [C.F(C.pick(239, SLIP))]);
    keepBlue(C, gm, slipKey, 'a meal slip from ' + info.hall);
    eaten(C, gm, 'You eat at ' + info.hall + ', ' + info.name + ', at the back tables.');
    const st = S.guestSeat((x) => (x.shift ? 50 : 0) + Math.abs(x.u - C.pc));
    if (st) S.sitAt(gm, st);
  } });
  // the Board copy itself: read it, and hear a lifer on it
  const bu = R.lampAt[0];
  C.interact({ u: Math.min(W - 3, bu + 3), q: D - 1.6, y: 1.8, radius: 2.4, prompt: 'Read the Board copy', onUse: async (gm) => {
    await say(gm, 'The Board copy', ['LINES ' + LINES + ' · RUNNING ' + (LINES - 6) + ' · REGROWING 6. White today: ' + white.slice().sort((a, b) => a - b).join(', ') + '. The rest green. The ' + BAYS + ' rack bays under them in gold.',
      'Lines ' + R.own[0] + ' to ' + R.own[1] + ' are underlined in gold: the ring\'s own, the ones this hall\'s hands work.', 'Under the board, stencilled: 508 LAMPS × HALF A WATT. IT COSTS THE BLOCK TWO THOUSANDTHS OF A KAY A HEAD TO SEE THE LINES.']);
    say(gm, 'A lifer, reading it', [C.turn(gm, 241, LIFERS).replace(/\{(w\d)\}/g, (m, k) => V[k])]);
    journal(gm, 'green-white', null);
  } });
  // the dark lamp: write the mender a slip
  C.interact({ u: lampAt[0], q: D - 0.9, y: 1.2, radius: 1.3, prompt: (gm) => (mended || wrote(C, gm, 'lamp') ? 'Read the mender\'s note' : 'Write the mender a slip'), onUse: async (gm) => {
    if (mended) return say(gm, 'Under the Board', [C.F(LAMP_MENDED[info.seed % 2]).replace('{n}', darkN)]);
    if (wrote(C, gm, 'lamp')) return say(gm, 'Under the Board', ['Your slip is on the spike, the white of it. Lamp ' + darkN + ' is still dark. The mender comes when the mender comes.']);
    await say(gm, 'Under the Board', ['Lamp ' + darkN + ' is dark: not white, dark. Not the line; the lamp.', 'A slip book on a string: LAMP ' + darkN + ' · DARK · SEEN BY ' + (gm.travel && gm.travel.cameFrom ? 'A GUEST' : 'A GUEST, WALKING') + '. You press hard enough for the carbon.']);
    keepBlue(C, gm, 'lamp', 'a mender\'s slip for lamp ' + darkN + ' at ' + info.hall);
  } });
  C.interact({ u: 0.9, q: D / 2 + 1.2, y: 1.8, radius: 1.8, prompt: 'Read the rule over the urn', onUse: (gm) => { journal(gm, null, 'No vat talk after the bell'); return say(gm, 'Over the urn', R.rule); } });
  C.interact({ u: 0.9, q: 3.2, y: 0.8, radius: 1.6, prompt: 'Look at the boot racks', onUse: (gm) => say(gm, 'The boot racks', [C.pick(243, BOOTS).replace('{w0}', V.w0)]) });
  if (gate) C.interact({ u: W * 0.83, q: D - 1.6, y: 1.8, radius: 2.4, prompt: 'Read the Gate\'s tally', onUse: (gm) => { journal(gm, null, 'The Board'); return say(gm, 'The Gate', [GATE_NOTE[0], C.turn(gm, 247, GATE_NOTE.slice(1))]); } });
  if (R.band) C.interact({ u: R.band, q: 4.0, y: 1.2, radius: 2, prompt: 'Look at the band corner', onUse: (gm) => say(gm, 'The band corner', [C.pick(217, BAND_NOTE)].concat(hh.band ? ['They are playing now: a fiddle, a squeezebox, a drum, and the hands from the late shift on their feet, still in their whites.'] : [])) });
  // the shift bell: three strokes at ten to the hour of each change
  let last = -1;
  s.every((dt, gm) => {
    if (!gm.clock) return; const h = gm.clock.hours, i = [5.833, 13.833, 21.833].findIndex((b) => h >= b && h < b + 0.03);
    if (i < 0 || i === last) return; last = i;
    const w = C.where(gm); if (!w || w[1] < -8 || w[1] > D + 4) return;
    for (let k = 0; k < 3; k++) setTimeout(() => bellAt(C, gm, 'E5', C.W / 2, 3.0, D / 2, { vol: 0.9, radius: 14 }), k * 900);
  });
  if (hh.change) for (let j = 0; j < 6; j++) C.spot('queue', C.pc - 2.5 + j * 1.0, 0, D - 2.4 - (j % 2) * 0.5, 0, { tags: ['hall', 'shift', 'hands'] });
  for (let j = 0; j < 3; j++) C.spot('stand', Math.min(W - 3, bu + 1 + j * 2.2), 0, D - 1.8, 0, { tags: ['lifers', 'board', 'read'] });
  C.spot('work', C.pass[1] + 1.5, 0, D - 1.6, Math.PI / 2, { tags: ['hall', 'serve', 'lids'] });
  C.light({ at: [C.uC[0] + 0.8, 2.6, 1.0], to: [C.uC[1] - 0.8, 2.6, 1.0], type: 'tube', color: '#eef2ee', power: 1.6, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  const lit = !hh.meal && (C.hr < 4.8 || C.hr > 23.6) ? 0.8 : hh.meal ? 3.0 : 2.0;
  for (const q of [3.7, 7.5]) { const a = R.runs[0][0], b = R.runs[R.runs.length - 1][1], n = Math.max(1, Math.ceil((b - a) / 36)), l = (b - a) / n; for (let k = 0; k < n; k++) C.light({ at: [a + k * l, 2.3, q], to: [a + (k + 1) * l, 2.3, q], type: 'tube', color: gate ? '#f2ead9' : '#eef3ef', power: lit, range: 6, lamp: true, radius: 0.3, clip: C.clip }); }
  for (const rn of R.runs) for (const q of [3.7, 7.5]) for (let u = rn[0] + 1.4; u < rn[1] - 0.8; u += 3.2) C.prop('lots-halls.pendant', u, 3.4, q, 0, { drop: 1.05, shade: gate ? '#5b6266' : TS.calyx });
  C.glowBox(0, 0, 0, W, 3.4, D, { sky: '#eef0ea', ground: '#8a8f8c', power: 0.15 });
  walkways(C, [1.5, D - 2.5], 2.6, W - 2.0, gaps);
  scatter(C, { names: hh.change ? ['lid-down', 'clunk', 'cutlery', 'lid-up', 'door', 'laugh'] : ['lid-down', 'cup', 'cutlery', 'lid-up', 'laugh'], every: hh.change ? [0.35, 0.9] : meal ? [0.8, 2] : [2.5, 6], vol: hh.change ? 0.36 : 0.26, near: 22, at: () => { const st = seats[Math.floor(Math.random() * seats.length)]; return [st.u, 0.9, st.q]; } });
  if (hh.band && R.band) C.loop('murmur', R.band, 1.4, 4.5, { vol: 0.4, radius: 16 });
  const sub = hh.change ? 'the shift change · thirty in, thirty out' : hh.band ? 'reels after the late shift' : meal ? 'the Mill table · ' + meal : gate ? 'the Gate boardhall · open all hours' : 'the boardhall · open all hours';
  zone(C, 0, W, { place, sub, bed: 'hall', reverb: 'tile', env: { exposure: 1.0, autoKey: 0.14, warmth: 0.22, bloom: 0.07 } });
  noticePairs(C, frontSpots(C, 4, W - 7), 5);
  crowds(C, [{ hours: [5.25, 6.1], tag: 'eat', share: 0.95, k: 6 }, { hours: [13.25, 14.1], tag: 'eat', share: 0.95, k: 6 }, { hours: [21.25, 22.1], tag: 'eat', share: 0.95, k: 6 }, { hours: [7, 9], tag: 'eat', share: 0.9, k: 3 }, { hours: [12, 13.25], tag: 'eat', share: 0.9, k: 3 }, { hours: [18, 20], tag: 'eat', share: 0.9, k: 3 }, { hours: [22.1, 23.6], tag: 'eat', share: 0.8, k: 1.5 }, { hours: [9, 12], tag: 'eat', share: 0.8, k: 1 }, { hours: [14.1, 18], tag: 'eat', share: 0.8, k: 1 }]);
  endLog(C, 'boardhall', seats.length + ' seats, ' + (gate ? 'gate' : 'shift') + ' form, white ' + white.join('/') + ', ' + (meal || 'between'));
}

export const place = { id: 'tansy-lots-centre-board', name: 'Tansy: the boardhall', order: 3, always: true, build() {} };
