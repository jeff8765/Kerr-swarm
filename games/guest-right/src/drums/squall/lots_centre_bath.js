// Squall's Long Bath (content/drums/squall.md 5.2): the Calms' centre. A long warm bath in lanes under a fog-grey ceiling,
// sea-glass tile below the water and fog above, a slate deck; robes and broth at the court end, a dim float bay behind a
// low wall at the far end, the keeper's high chair and long hook, the lengths slate, and a plate that says which length is
// heavy. Swimmers by the hour: float hour from six, lengths before work and after, the old slow swimmers through the day,
// the children's lesson at four. The player can swim lengths (in real time, a length at a time) or float with ears under.
import { registerLot } from '../../city/lots.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, timer, strips, SQ, T, FH, within, heavyPct, cap, rngOf } from './lots_centre_kit.js';
import { pool } from './lots_centre_parts.js';
import { swimmers, bathUse } from './lots_centre_bath_use.js';
import { PROPS } from './lots_centre_props.js';
import { CLUBS, PLATE_ROUND, PLATE_AXIS, FLOAT_CARD } from './lots_centre_words.js';

const NAMES = ['Aino', 'Bram', 'Odile', 'Pell', 'Ysolde', 'Juno', 'Rasa', 'Tamsin', 'Ilari', 'Mette', 'Kofi', 'Ines', 'Teodor', 'Senna', 'Lorcan', 'Ansa'];

registerLot('centre.longbath', async (s, lot, plan, game, tick0) => {
  const tm = timer(tick0, s), tick = tm.tick;
  const C = centre(s, lot, plan, game), { g, W, D, info } = C, h = C.hr;
  const open = within(h, 6, 22); C.open = open;
  C.phase = !open ? 'shut' : h < 7 ? 'float' : h < 9 ? 'lengths' : h < 15.5 ? 'slow' : h < 17.5 ? 'lesson' : h < 21 ? 'lengths' : 'late';
  const lit = open ? 1 : 0.08;
  // where things are: the bath, the float bay, the decks
  const uC0 = C.uC[0], uC1 = C.uC[1];
  const ba = 5.4, fb = W - 1.3, fa = W - 7.8, bb = fa - 1.8, q0 = 2.8, q1 = 8.8;
  C.bath = { ba, bb, q0, q1, fa, fb, water: -0.12, bottom: -1.4, lanes: [3.8, 5.8, 7.8], ropes: [4.8, 6.8] };
  // the plate's arrow: which way the heavy length runs, as a viewer facing the back wall sees it
  C.pct = heavyPct(info, 1.5);
  if (C.uSpin) {
    const a = C.xz(10, 5), b = C.xz(10, 6), fx = b[0] - a[0], fz = b[1] - a[1], rightX = -fz;
    C.arrowRight = (rightX > 0) === true; void fx;
  }
  // ---- the shell: slate deck around the bath, fog-grey ceiling, sea-glass tile to the dado and fog above it
  const deck = ['stone', mixHex(SQ.slate, SQ.fog, 0.25)];
  const fl = (a, qa, b, qb) => { if (b - a > 0.05 && qb - qa > 0.05) C.floor(a, qa, b, qb, 0, deck[0], deck[1], { surf: 'stone' }); };
  fl(0, 0, W, q0 - 0.3); fl(0, q1 + 0.3, W, D); fl(0, q0 - 0.3, ba - 0.3, q1 + 0.3); fl(bb + 0.3, q0 - 0.3, fa - 0.3, q1 + 0.3); fl(fb + 0.3, q0 - 0.3, W, q1 + 0.3);
  C.ceiling(0, 0, W, D, FH, 'paint', mixHex(SQ.fog, '#ffffff', 0.25));
  const bw = 3.0, gap = 0.7, ua = uC0 + 0.6, ub = uC1 - 0.6;
  const nb = Math.max(1, Math.floor((ub - ua + gap) / (bw + gap))), w = (ub - ua + gap) / nb - gap;
  const bays = []; for (let i = 0; i < nb; i++) { const u0 = ua + i * (w + gap); bays.push({ u0, u1: u0 + w, um: u0 + w / 2 }); }
  C.bays = bays; C.hatch = bays[0];
  const wallO = { t: T, tint: SQ.fog, mat: 'tile', dado: { h: 1.25, mat: 'tile', tint: SQ.glass } };
  C.wallU(T / 2, 0, W, 0, FH, Object.assign({}, wallO, { openings: bays.map((b, i) => (i === 0 ? { at: b.u0, w: b.u1 - b.u0, h: 1.2, sill: 0.95 } : { at: b.u0, w: b.u1 - b.u0, h: 2.8 })), outer: { mat: 'plaster', tint: mixHex(C.fin.tint || SQ.salt, SQ.fog, 0.3) } }));
  const kU = C.kU, pw = kU ? [kU[0] + (kU[1] - kU[0]) / 2 - 1.6, kU[0] + (kU[1] - kU[0]) / 2 + 1.6] : null;
  C.pumpU = pw;
  C.wallU(D - T / 2, 0, W, 0, FH, Object.assign({}, wallO, { openings: pw ? [{ at: pw[0], w: pw[1] - pw[0], h: 1.0, sill: 1.1 }] : [] }));
  for (const u of [T / 2, W - T / 2]) C.wallQ(u, T, D - T, 0, FH, wallO);
  for (const b of bays) {
    g.mat('paint', SQ.harbour); C.box(b.u0 - 0.16, 0, -0.05, b.u0, 2.8, T + 0.05, { bevel: 0.012 }); C.box(b.u1, 0, -0.05, b.u1 + 0.16, 2.8, T + 0.05, { bevel: 0.012 });
    g.mat('paint', SQ.slate); C.box(b.u0 - 0.22, 2.8, -0.07, b.u1 + 0.22, 3.02, T + 0.07, { bevel: 0.015 });
    s.flush({ tier: 's', cast: true });
    C.solid(b.u0 - 0.16, 0, -0.05, b.u0, 2.8, T + 0.05); C.solid(b.u1, 0, -0.05, b.u1 + 0.16, 2.8, T + 0.05);
  }
  { const hb = C.hatch; g.mat('stone', SQ.slate); C.box(hb.u0, 0.92, -0.2, hb.u1, 0.97, T + 0.3, { bevel: 0.01 }); s.flush({ tier: 's', cast: true }); C.solid(hb.u0, 0, -0.2, hb.u1, 0.97, T + 0.3); }
  const club = C.pick(70, CLUBS).replace('{BLOCK}', String(info.name).toUpperCase()).replace('{AVENUE}', String(info.avenue || info.name).toUpperCase());
  C.club = club;
  { const m = bays[Math.min(bays.length - 1, Math.max(1, Math.floor(bays.length / 2)))]; C.sign({ kind: 'fascia', text: info.hall, sub: club, palette: [SQ.glass, SQ.deep, SQ.harbour] }, m.um, 3.12, -0.08, [0, -1], { w: Math.min(3.8, m.u1 - m.u0 + 0.8), h: 0.32, glow: 0.7 }); }
  await tick();
  // ---- the bath and the float bay
  pool(C, ba, q0, bb, q1, { water: -0.12, bottom: -1.4, lanes: C.bath.lanes, below: SQ.glass, above: SQ.fog, line: SQ.harbour, tint: '#5fb0bc', opacity: 0.58 });
  await tick();
  pool(C, fa, q0, fb, q1, { water: -0.12, bottom: -1.0, below: mixHex(SQ.glass, SQ.harbour, 0.35), above: SQ.fog, tint: '#3f8f9a', opacity: 0.66 });
  // a ledge round the float bay to lie back from, and a low wall between it and the lengths
  g.mat('tile', shadeHex(SQ.glass, 0.85)); C.box(fa, -1.0, q0, fb, -0.55, q0 + 0.45, { faces: 'yYqQ' }); C.box(fa, -1.0, q1 - 0.45, fb, -0.55, q1, { faces: 'yYqQ' }); s.flush({ tier: 's' });
  C.solid(fa, -1.0, q0, fb, -0.55, q0 + 0.45, { surf: 'water' }); C.solid(fa, -1.0, q1 - 0.45, fb, -0.55, q1, { surf: 'water' });
  g.mat('tile', SQ.fog); C.box(fa - 1.0, 0, q0 - 0.3, fa - 0.7, 1.05, q1 + 0.3, { bevel: 0.02 }); g.mat('stone', SQ.slate); C.box(fa - 1.04, 1.05, q0 - 0.34, fa - 0.66, 1.1, q1 + 0.34, { bevel: 0.01 });
  s.flush({ tier: 's', cast: true }); C.solid(fa - 1.0, 0, q0 - 0.3, fa - 0.7, 1.1, q1 + 0.3);
  // steps down at the court end of lane one, a ladder at the far end
  for (let k = 0; k < 3; k++) { const top = -0.44 - 0.32 * k, len = 0.36 * (k + 1); g.mat('tile', k % 2 ? SQ.glass : shadeHex(SQ.glass, 0.9)); C.box(ba, -1.4, q0, ba + len, top, q0 + 1.5); C.solid(ba, -1.4, q0, ba + len, top, q0 + 1.5, { surf: 'water' }); }
  s.flush({ tier: 's' });
  g.mat('brushed', '#d8dcd8', { rough: -0.2 });
  for (const dq of [0.05, 1.45]) C.tube([[ba - 0.15, 0.95, q0 + dq], [ba + 0.25, 0.95, q0 + dq], [ba + 0.9, -0.6, q0 + dq]], 0.022, { segs: 6 });
  for (const dq of [-0.3, 0.3]) C.tube([[bb + 0.2, 0.9, C.bath.lanes[2] + dq], [bb - 0.08, 0.9, C.bath.lanes[2] + dq], [bb - 0.08, -1.2, C.bath.lanes[2] + dq]], 0.02, { segs: 6 });
  s.flush({ tier: 's' });
  // lane ropes: coral and salt floats on a line, bent with the drum
  for (const rq of C.bath.ropes) {
    for (let u = ba + 0.2; u < bb - 0.2; u += 0.5) { const k = Math.floor((u - ba) / 0.5); g.mat('glaze', (u - ba < 5 || bb - u < 5) ? SQ.coral : (k % 2 ? SQ.salt : SQ.keep), { rough: -0.3 }); C.box(u - 0.08, -0.15, rq - 0.055, u + 0.08, -0.05, rq + 0.055, { faces: 'xXyzZ' }); }
    s.flush({ tier: 's', cast: false });
  }
  // the heavy length's chevrons on the far wall of the bath above the water, if the bath runs round the drum
  if (C.uSpin) {
    const toHigh = C.uSpin > 0, ue = toHigh ? bb - 0.01 : ba + 0.01;
    g.mat('tile', SQ.coral); for (const lq of C.bath.lanes) C.box(ue - 0.005, -0.08, lq - 0.25, ue + 0.005, 0.0, lq + 0.25);
    s.flush({ tier: 's' });
  }
  await tick();
  // ---- the decks: benches and lockers on the back deck, the keeper's chair and hook, robes and broth at the court end
  await decks(C, tick);
  // ---- signs: the lengths slate, the plate, the float card
  const r = rngOf(lot.seed, 71), top = []; for (let i = 0; i < 3; i++) top.push([NAMES[(C.salt + i * 5) % NAMES.length], r.i(9, 91), r.i(40, 260)]);
  top.sort((x, y) => y[2] - x[2]); C.top = top; C.total = top.reduce((a, x) => a + x[2], 0) * 7 + r.i(0, 400);
  C.slateU = ba + 3.2;
  C.sign({ kind: 'chalk', title: 'Lengths this week', lines: top.map((x) => x[0] + ', ' + x[1] + ' · ' + x[2]).concat(['club total ' + C.total.toLocaleString('en-GB')]) }, C.slateU, 1.75, D - T - 0.02, [0, 1], { w: 1.1, h: 1.3 });
  C.plateText = C.uSpin ? (C.arrowRight ? PLATE_ROUND : '← HEAVY LENGTH') : PLATE_AXIS;
  C.sign({ kind: 'plate', text: C.plateText, sub: C.uSpin ? Math.round(C.pct) + ' in a hundred at a length\'s pace' : 'this bath runs along the axis' }, ba + 1.0, 2.0, D - T - 0.02, [0, 1], { w: 0.9, h: 0.2 });
  C.sign({ kind: 'plate', text: FLOAT_CARD.split(' · ')[0], sub: 'no lengths · no talking · ears under' }, fa - 0.4, 1.6, q1 + 0.6, [0, 1], { w: 1.0, h: 0.2 });
  await tick();
  // ---- light: strips over the lanes, a dim warm lamp over the float bay, a glow for the steam
  strips(C, [[ba, bb, (q0 + q1) / 2], [ba, bb, D - 2.2]], { y: 2.95, top: FH - 0.05, color: '#eaf6f4', power: 2.4 * lit, range: 6.5, seg: 30, fixture: 4.2, glow: '#f0fbfa' });
  C.light({ at: [(fa + fb) / 2, 2.6, (q0 + q1) / 2], type: 'point', color: '#ffd9a8', power: open ? 1.6 : 0.4, range: 6, lamp: true, clip: C.clip });
  C.light({ at: [1.2, 2.8, 1.6], to: [4.4, 2.8, 1.6], type: 'tube', color: '#fff2dc', power: 1.6 * lit, range: 4, radius: 0.5, lamp: true, clip: C.clip });
  C.glowBox(0, -1.4, 0, W, FH, D, { sky: mixHex(SQ.fog, '#ffffff', 0.4), ground: '#6fb8c2', power: 0.3 + 0.32 * lit });
  // ---- the swimmers by the hour, the people, the prompts, the sound, the zone
  swimmers(C);
  bathUse(C);
  C.loop('water-lap', (ba + bb) / 2, 0, (q0 + q1) / 2, { vol: open ? 0.35 : 0.15, radius: 26 });
  C.loop('steam', 1.5, 1.0, 1.0, { vol: open ? 0.22 : 0.05, radius: 7 });
  C.loop('murmur', W / 2, 1.2, D / 2, { vol: open ? (C.phase === 'lesson' ? 0.4 : 0.16) : 0.03, radius: 26, param: 0.3 });
  if (C.phase === 'lesson') C.loop('kids', ba + 6, 0.5, q0 + 1, { vol: 0.3, radius: 16 });
  C.zone(0, W, { place: 'squall-longbath', name: cap(info.hall), sub: titled(club) + ' · ' + info.name, bed: 'baths', reverb: 'hall' });
  tm.log('centre.longbath', { cell: info.key, rid: C.rid, W: Math.round(W), phase: C.phase, along: C.uSpin ? 'round' : 'axis' });
  void PROPS;
});

export const place = { id: 'squall-lots-centre-bath', name: 'Squall: the Long Bath', order: 2, always: true, build() {} };

// The decks: the back deck (benches, lockers, the keeper's chair and hook, the pump room window), the court end (the
// robe bay on the end wall, the broth hatch to the court) and the deck strip between the bath and the float bay.
async function decks(C, tick) {
  const { g, s, W, D, bath } = C, { ba, bb, q1 } = bath, bq = D - T - 0.3;
  // lockers along the back wall, in runs between the benches
  const runs = [];
  for (let u = ba + 5.5; u < bb - 3; u += 9) runs.push(u);
  for (const u of runs) {
    if (C.pumpU && u + 3.2 > C.pumpU[0] - 0.4 && u < C.pumpU[1] + 0.4) continue;
    g.mat('paint', SQ.harbour); C.box(u, 0, D - T - 0.5, u + 3.2, 1.9, D - T, { bevel: 0.01 });
    g.mat('paint', shadeHex(SQ.harbour, 0.78)); for (let k = 1; k < 8; k++) C.box(u + k * 0.4 - 0.008, 0.05, D - T - 0.505, u + k * 0.4 + 0.008, 1.85, D - T - 0.5); C.box(u, 0.94, D - T - 0.505, u + 3.2, 0.96, D - T - 0.5);
    s.flush({ tier: 's', cast: true }); C.solid(u, 0, D - T - 0.5, u + 3.2, 1.9, D - T);
    C.prop('squall.bench', u + 6.0, 0, bq - 0.1, Math.PI, { len: 2.6, seat: SQ.rope, frame: SQ.zinc, back: true }, { noSpots: true });
  }
  C.benchU = runs.map((u) => u + 6.0).filter((u) => u < bb - 1);
  await tick();
  // the keeper's high chair on the back deck by the middle of the bath, the long hook on brackets above the lockers
  const ku = (ba + bb) / 2 + 2, kq = q1 + 0.9; C.keeperAt = [ku, kq];
  g.mat('paint', SQ.salt); for (const du of [-0.3, 0.3]) for (const dq of [-0.25, 0.25]) C.box(ku + du - 0.03, 0, kq + dq - 0.03, ku + du + 0.03, 1.5, kq + dq + 0.03);
  g.mat('wood', SQ.rope); C.box(ku - 0.35, 1.5, kq - 0.3, ku + 0.35, 1.56, kq + 0.3); C.box(ku - 0.35, 1.56, kq + 0.24, ku + 0.35, 2.1, kq + 0.3);
  for (let k = 1; k < 5; k++) C.box(ku - 0.33, k * 0.3, kq - 0.33, ku + 0.33, k * 0.3 + 0.04, kq - 0.29);
  s.flush({ tier: 's', cast: true }); C.solid(ku - 0.35, 0, kq - 0.3, ku + 0.35, 2.1, kq + 0.3);
  g.mat('brushed', SQ.zinc); for (const du of [-2, 2]) C.box(ku + du - 0.03, 2.25, D - T - 0.16, ku + du + 0.03, 2.33, D - T);
  g.mat('wood', '#c8b088'); C.tube([[ku - 2.6, 2.36, D - T - 0.1], [ku + 2.6, 2.36, D - T - 0.1]], 0.025, { segs: 6 }); g.mat('brushed', SQ.zinc); C.tube([[ku + 2.6, 2.36, D - T - 0.1], [ku + 2.9, 2.36, D - T - 0.1], [ku + 2.95, 2.2, D - T - 0.1]], 0.02, { segs: 5 });
  s.flush({ tier: 's' });
  // the pump room through the window: two pumps, a gauge, a green light
  if (C.pumpU && C.kp) {
    const pa = C.pumpU[0], pb = C.pumpU[1], k1 = C.kp.q1;
    const pc = C.cl(pa - 1, -0.1, D, pb + 1, FH, Math.min(k1, D + 4), 0.05);
    C.floor(pa - 1, D, pb + 1, Math.min(k1, D + 4), 0, 'concrete', '#7f878b'); C.ceiling(pa - 1, D, pb + 1, Math.min(k1, D + 4), FH, 'paint', '#5c6a72');
    const wo = { t: T, mat: 'block', tint: '#5c6a72' }; C.wallU(Math.min(k1, D + 4) - T / 2, pa - 1, pb + 1, 0, FH, wo); C.wallQ(pa - 1 + T / 2, D, Math.min(k1, D + 4) - T, 0, FH, wo); C.wallQ(pb + 1 - T / 2, D, Math.min(k1, D + 4) - T, 0, FH, wo);
    g.mat('brushed', '#2f72b3', { rough: 0.15 }); for (const f of [0.3, 0.7]) C.cyl(pa + (pb - pa) * f, 0, D + 2, 0.45, 1.1, { segs: 12 });
    g.mat('brushed', SQ.zinc); C.tube([[pa + (pb - pa) * 0.3, 1.0, D + 2], [pa + (pb - pa) * 0.3, 1.9, D + 2], [pa + (pb - pa) * 0.7, 1.9, D + 2], [pa + (pb - pa) * 0.7, 1.0, D + 2]], 0.08, { segs: 8 });
    g.mat('diffuser', '#9fffb0', { emissive: 3, lamp: true }); C.box(pa + 0.4, 1.4, D + 0.3, pa + 0.5, 1.5, D + 0.32);
    s.flush({ tier: 's' });
    C.glass(pa, 1.1, D - T / 2, pb, 2.1, D - T / 2, { tint: '#dff2f2', opacity: 0.14 });
    C.light({ at: [(pa + pb) / 2, FH - 0.3, D + 2], type: 'point', color: '#cfe8ff', power: 2.0, range: 5, lamp: true, clip: pc });
    C.loop('hum-lamp', (pa + pb) / 2, 1, D + 1.5, { vol: 0.25, radius: 9 });
  }
  await tick();
  // the court end: the robe bay on the end wall, towels on a slatted shelf, the broth hatch with its urn and cups
  const u = T + 0.02;
  for (let i = 0; i < 8; i++) C.prop('squall.robe', u + 0.04, 0.2, 3.0 + i * 0.75, Math.PI / 2, { col: [SQ.fog, SQ.salt, SQ.glass, SQ.fog][i % 4] }, { noCollide: true });
  g.mat('wood', '#c8b088'); for (const y of [0.5, 0.95, 1.4]) for (let k = 0; k < 5; k++) C.box(u, y, 9.4 + k * 0.12, u + 0.5, y + 0.025, 9.48 + k * 0.12);
  g.mat('weave', SQ.salt); for (const y of [0.53, 0.98]) for (let k = 0; k < 3; k++) C.box(u + 0.05, y, 9.45 + k * 0.2, u + 0.45, y + 0.12, 9.62 + k * 0.2, { bevel: 0.03 });
  s.flush({ tier: 's', cast: false });
  C.robeAt = [u + 0.8, 5.5];
  const hb = C.hatch;
  C.prop('lots-halls.pot', hb.um - 0.5, 0.97, T + 0.12, 0, { r: 0.2, h: 0.38 }, { noCollide: true });
  for (let k = 0; k < 6; k++) C.prop('squall.bowl', hb.um + 0.1 + (k % 3) * 0.2, 0.97, T + 0.05 + Math.floor(k / 3) * 0.18, 0, { glaze: [SQ.salt, SQ.glass, SQ.fog][k % 3] }, { noCollide: true });
  C.brothAt = [hb.um, 0.9];
  // benches on the court deck under the bays' piers, facing the water
  C.frontBench = [];
  for (let bu = C.uC[1] + 1.8; bu < bb - 1.5; bu += 6) { C.prop('squall.bench', bu, 0, T + 0.4, 0, { len: 2.6, seat: SQ.rope, frame: SQ.zinc, back: true }, { noSpots: true }); C.frontBench.push(bu); }
  await tick();
}

// 'THE CREEKNESS FLOATERS AND SWIMMERS' -> 'The Creekness Floaters and Swimmers'
function titled(t) { return String(t).toLowerCase().split(' ').map((w, i) => (i > 0 && (w === 'and' || w === 'the' || w === 'of') ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' '); }
