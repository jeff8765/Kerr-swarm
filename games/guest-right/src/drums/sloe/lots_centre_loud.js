// Sloe's centre.loudtable: the loud table of the unsigned quarters (content/drums/sloe.md, section 3: Chervil's hall
// re-dressed). A stage of freight boards at the far end with the band's chairs in a crescent, a horn rack down the
// wall, the league table chalked by the pass, strings of bulbs over three rows of tables under bare whitewash, and the
// dishes shouted from the pass: the player reads the shouts as they come. On Friday from 20:00 to one the band plays
// on the stage, with pitched horns; the rest of the week a horn is tried now and then after supper.
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { shadeHex } from '../../core/util.js';
import { centre, shell, placePass, pass, longTable, tableLights, seating, eaten, walkways, zone, scatter, blockBoard, startLog, endLog, say, note, T } from './lots_centre_kit.js';
import { SL } from './lots_centre_props.js';
import { SHOUTS, LOUD_ASK, LOUD_COOK, LOUD_RAIL, SCORES, HORN_RACK, STAGE, LOUD_OVER, LOUD_SHUT } from './lots_centre_words.js';

function hours(h) {
  if (h >= 6.9 && h < 9) return { meal: 'breakfast', open: true, share: 0.7 };
  if (h >= 12 && h < 14) return { meal: 'noon', open: true, share: 0.85 };
  if (h >= 18 && h < 21) return { meal: 'supper', open: true, share: 1 };
  const open = !(h >= 1 && h < 6.5);
  return { meal: null, open, share: open ? (h >= 21 || h < 1 ? 0.55 : 0.3) : 0 };
}
const bandNight = (day, h) => (day === 'Friday' && h >= 20) || (day === 'Saturday' && h < 1);

async function buildLoud(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info } = C;
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(C.hr), open = hh.open, meal = hh.meal, band = bandNight(C.day, C.hr), place = 'sloe-loudtable';
  const verm = SL.vermilion, brass = SL.brass, wallT = C.shop.wall || '#ece6d6';
  const SU = W - 6.8;                                                       // the stage runs from SU to the far wall
  placePass(C, 7);
  await shell(C, { floor: ['planks', '#9a7048'], ceil: ['plaster', '#e8e2d2'], H: 3.3, wall: { mat: 'plaster', tint: wallT }, dado: { h: 1.0, mat: 'wood', tint: verm },
    front: C.fin.tint || wallT, bay: { w: 3.1, gap: 0.9, h: 2.6 }, post: brass, hang: null, baffles: null,
    fascia: { text: info.hall.toUpperCase(), sub: band ? 'band night · come in' : 'quiet is a choice · so is this', palette: [verm, '#f4ecd8', brass], glow: 0.9 } }, tick);
  // banners down the walls, painted baffles with holes cut in them (the Din's joke on Sloe's felt)
  for (let u = 6, i = 0; u < SU - 2; u += 7.5, i++) {
    if (C.bays.some((b) => u > b.u0 - 0.8 && u < b.u1 + 0.8)) continue;
    g.mat('weave', i % 2 ? verm : brass); C.box(u - 0.5, 1.3, T, u + 0.5, 3.0, T + 0.03);
    g.mat('cast', SL.black); C.box(u - 0.6, 3.0, T, u + 0.6, 3.04, T + 0.06);
  }
  s.flush({ tier: 's' });
  await tick();

  // ---- three rows of tables with a vermilion runner; aunts at the ends
  const qs = [2.95, 6.6, 10.25], pa = C.pass[0] - 1.3, pb = C.pass[1] + 1.3, u0 = 3.6, u1 = SU - 1.6, runs = [], seats = [], gaps = [];
  const n = Math.max(1, Math.round((u1 - u0) / 16)), len = (u1 - u0 - (n - 1) * 1.4) / n;
  for (const q of qs.slice(0, 2)) for (let i = 0; i < n; i++) runs.push([u0 + i * (len + 1.4), u0 + i * (len + 1.4) + len, q]);
  for (let i = 1; i < n; i++) gaps.push(u0 + i * (len + 1.4) - 0.7);
  for (const rr of [[u0, pa], [pb, u1]]) if (rr[1] - rr[0] > 4) runs.push([rr[0], rr[1], qs[2]]);
  const est = runs.reduce((m, rn) => m + 2 * Math.floor((rn[1] - rn[0] - 0.15) / 0.7), 0);
  for (const rn of runs) {
    const st = await longTable(C, rn[0], rn[1], rn[2], { top: '#9a6a44', bench: '#7a4e34', pitch: 0.7, laid: Math.min(meal ? 0.85 : 0.35, 260 / Math.max(1, est)), sitShare: hh.share,
      runner: verm, runnerMat: 'weave', cushions: [verm, brass, SL.bloom], mats: ['#f4ecd8', '#e8d8b8'], tags: ['loud', 'family'] }, tick);
    for (const x of st) seats.push(x);
    if (open) C.spot('sit', rn[1] + 0.45, 0.45, rn[2], -Math.PI / 2, { tags: ['hall', 'eat', 'elders', 'aunts'] });
  }
  await tick();
  // strings of bulbs over each row (no lights of their own; the tubes above light the tables)
  g.mat('cast', SL.black);
  for (const rn of runs) C.tube([[rn[0], 2.7, rn[2]], [(rn[0] + rn[1]) / 2, 2.45, rn[2]], [rn[1], 2.7, rn[2]]], 0.006, { segs: 3 });
  s.flush({ tier: 's' });
  g.mat('diffuser', '#ffd59a', { emissive: open ? 4 : 0.4, lamp: true });
  for (const rn of runs) for (let u = rn[0] + 0.5; u < rn[1]; u += 0.9) { const t = (u - rn[0]) / (rn[1] - rn[0]), y = 2.7 - 0.25 * (1 - Math.pow(2 * t - 1, 2)) - 0.07; C.box(u - 0.03, y - 0.05, rn[2] - 0.03, u + 0.03, y + 0.01, rn[2] + 0.03); }
  s.flush({ tier: 'd' });
  tableLights(C, runs.length > 4 ? [[u0, u1, qs[0]], [u0, u1, qs[1]], [u0, Math.max(u0 + 3, pa), qs[2]], [Math.min(u1 - 3, pb), u1, qs[2]]] : runs, { color: warm(2700), power: !open ? 0.8 : 3.0, range: 5.5, seg: 30, y: 2.25 });
  await tick();

  // ---- the stage at the far end: freight boards, steps, the band's crescent, a tuba, a drum, the banner
  g.mat('wood', '#6b4a32'); C.box(SU, 0, 0.6, W - T, 0.6, D - 0.6, { bevel: 0.01 });
  g.mat('wood', '#8a6240'); for (let q = 0.7; q < D - 0.7; q += 0.3) C.box(SU - 0.004, 0.08, q, SU, 0.56, q + 0.27);
  g.mat('wood', '#7a5236'); for (let i = 0; i < 3; i++) C.box(SU - 0.3 * (i + 1), 0, 2.0, SU - 0.3 * i, 0.6 - 0.2 * (i + 1) + 0.2, 3.2);
  s.flush({ tier: 's', cast: true });
  C.solid(SU, 0, 0.6, W - T, 0.6, D - 0.6);
  g.mat('weave', verm); C.box(W - T - 0.03, 1.0, 2.0, W - T, 3.1, D - 2.0); s.flush({ tier: 's' });
  C.sign({ kind: 'banner', text: 'BAND NIGHT · FRIDAYS', palette: [verm, '#f6ead0'] }, W - T - 0.05, 2.5, D / 2, [-1, 0], { w: 3.6, h: 0.7 });
  const cx = W - 3.6, cq = D / 2;
  for (let i = 0; i < 6; i++) {
    const a = -1.0 + i * 0.4, u = cx + Math.cos(a) * 2.4 - 1.2, q = cq + Math.sin(a) * 3.2, yaw = Math.atan2(cx - 3 - u, cq - q);
    C.prop('chair', u, 0.6, q, yaw, { wood: '#5a3a26' }, { noSpots: true });
    C.prop('sloe.stand', u + Math.sin(yaw) * 0.55, 0.6, q + Math.cos(yaw) * 0.55, yaw + Math.PI, {}, { noCollide: true });
    if (open && (band || i % 2 === 0)) C.spot('sit', u, 1.05, q, yaw, { tags: band ? ['band', 'music', 'play'] : ['rest'] });
  }
  C.prop('sloe.tuba', cx + 0.4, 0.6, cq + 2.6, 0.4, {}, { noCollide: true });
  g.mat('paint', verm); C.cyl(cx + 1.1, 0.6, cq - 0.4, 0.32, 0.45, { segs: 14 }); g.mat('leather', '#e8dcc0'); C.cyl(cx + 1.1, 1.05, cq - 0.4, 0.31, 0.01, { segs: 14 }); s.flush({ tier: 's' });
  await tick();

  // ---- the horn rack down the back wall beyond the kitchen, the league table by the pass
  const ru0 = C.kU ? Math.max(C.kU[1] + 1.0, (C.door || 0) + 1.2) : C.pass[1] + 2, ru1 = Math.min(SU - 0.6, ru0 + 5.5);
  if (ru1 - ru0 > 2.5) {
    g.mat('wood', '#5a3a26'); C.box(ru0, 1.0, D - T - 0.06, ru1, 2.6, D - T); s.flush({ tier: 's' });
    let k = 0; for (let y = 1.25; y < 2.5; y += 0.42, k++) C.prop('sloe.horn', ru0 + 0.2 + (k % 2) * 0.3, y, D - T - 0.16, 0, { len: Math.min(ru1 - ru0 - 0.5, 1.8 + k * 0.5), bell: 0.12 + k * 0.03 }, { noCollide: true });
    C.interact({ u: (ru0 + ru1) / 2, q: D - 1.0, y: 1.6, radius: 1.8, prompt: 'Look at the horn rack', onUse: (gm) => say(gm, 'The horn rack', C.pick(97, HORN_RACK)) });
  }
  const sc = C.pick(101, SCORES), su = Math.max(2.5, C.pass[0] - 2.2);
  C.sign({ kind: 'board', title: sc[0], lines: sc.slice(1), palette: [SL.slate, SL.chalk, verm] }, su, 1.6, D - T - 0.02, [0, -1], { w: 1.4, h: 1.0 });
  C.interact({ u: su, q: D - 1.0, y: 1.5, radius: 1.5, prompt: 'Read the league table', onUse: (gm) => say(gm, sc[0], [sc.slice(1).join(' · ') + '.']) });
  C.interact({ u: SU - 0.8, q: D / 2, y: 1.0, radius: 2.0, prompt: 'Look at the stage', onUse: (gm) => say(gm, 'The stage', C.pick(103, STAGE)) });
  blockBoard(C, { u: T + 0.06, q: D - 2.4, face: [1, 0], palette: [verm, '#f4ecd8', brass] });

  // ---- the pass, loud: the kitchen keeps its clatter
  const rail = C.pick(107, LOUD_RAIL).map(C.F);
  await pass(C, { panel: verm, enamel: '#8a2a1c', ktile: '#f4ecd8', kdado: verm, kfloor: '#6b4a32', quiet: false, bed: 'hall', place, rail: open ? rail : ['SHUT', 'BACK AT SEVEN', 'LOUDLY'] }, tick);
  return { C, seats, runs, qs, gaps, hh, open, meal, band, place, SU, cx, cq };
}

registerLot('centre.loudtable', async (s, lot, plan, game, tick) => { const R = await buildLoud(s, lot, plan, game, tick); loudLife(R); });

function loudLife(R) {
  const { C, seats, qs, gaps, open, meal, place, SU, cx, cq } = R, { W, D, info, game } = C;
  const S = seating(C, seats, { eye: 1.14,
    onSit: (gm) => { if (open) say(gm, 'At the table', [C.F(C.pick(109 + Math.floor((gm.time || 0) / 6), LOUD_OVER))]); },
    onLid: (gm, st, up) => { if (up) note(gm, 'Steam, and somebody across the table shouting that it is hot. It is.'); } });
  C.interact({ u: C.pc, q: D - 1.4, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? 'Shout for a bowl' : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The pass', C.pick(113, LOUD_SHUT));
    if (gm.audio) gm.sfx('bell', { vol: 0.4 });
    const first = !gm.flags['hall:' + info.key];
    if (!first) return say(gm, info.cook, [C.F(C.pick(127 + Math.floor((gm.time || 0) / 9), LOUD_COOK))]);
    await say(gm, info.cook, C.pick(131, LOUD_ASK).map(C.F));
    eaten(C, gm, 'You shout for a bowl at ' + info.hall + ', ' + info.name + ', and get one.');
    const st = S.guestSeat((x) => Math.abs(x.u - C.pc) + 0.5 * (D - x.q)); if (st) S.sitAt(gm, st);
  } });
  // the dishes shouted from the pass, read as they come while the player is in the room at a meal
  let wait = 8 + C.r.f(0, 10), si = C.salt;
  C.s.every((dt, gm) => {
    if (!open || !gm) return; wait -= dt; if (wait > 0) return; wait = 35 + Math.random() * 30;
    const w = C.where(gm); if (!w || w[0] < 0 || w[0] > W || w[1] < 0 || w[1] > D) return;
    const h = gm.clock ? gm.clock.hours : 13; if (!hours(h).meal) return;
    if (gm.audio) C.sfx(gm, 'bell', C.pc, 1.4, D - 0.4, { vol: 0.5 });
    if (gm.ui && gm.ui.toast) gm.ui.toast('From the pass: ' + C.F(SHOUTS[si++ % SHOUTS.length]));
  });
  // the band: Friday 20:00 to one, a tune in turns on the stage; after supper on other nights, somebody tries a horn
  const TUNE = [[57, 0.6], [60, 0.6], [64, 1.2], [62, 0.6], [60, 0.6], [57, 1.4], [55, 0.6], [57, 0.6], [60, 1.8]];
  let bt = 4, ni = 0;
  C.s.every((dt, gm) => {
    if (!gm || !gm.audio || !gm.audio.horn || !gm.clock) return; bt -= dt; if (bt > 0) return;
    const h = gm.clock.hours, bandOn = bandNight(gm.clock.dayName(), h), tryOn = !bandOn && h >= 20.5 && h < 22.5;
    if (!bandOn && !tryOn) { bt = 10; return; }
    const w = C.where(gm); if (!w || Math.hypot(w[0] - cx, w[1] - cq) > 45) { bt = 4; return; }
    const xz = C.xz(cx - 1, cq), f = C.s.frame, pos = () => gm.toListener(f, xz[0], 1.6, xz[1]);
    const nt = TUNE[ni % TUNE.length]; ni++;
    gm.audio.horn(nt[0], { pos, length: nt[1] * 1.1, kind: ni % 3 === 0 ? 'slide' : 'horn', vol: bandOn ? 0.8 : 0.45 });
    if (bandOn) gm.audio.horn(nt[0] - 12, { pos, length: nt[1], kind: 'slide', vol: 0.5 });
    bt = bandOn ? nt[1] : (ni % TUNE.length === 0 ? 40 + Math.random() * 40 : nt[1]);
    if (bandOn && ni % TUNE.length === 0) { bt = 3; if (gm.audio) C.sfx(gm, 'applause', cx - 6, 1.2, cq, { vol: 0.6 }); }
  });
  if (open) for (let j = 0; j < 4; j++) C.spot('work', W * (0.2 + j * 0.15), 0, j % 2 ? 4.8 : 8.45, j % 2 ? 0 : Math.PI, { tags: ['hall', 'serve'] });
  C.light({ at: [SU + 0.6, 3.0, 1.2], to: [SU + 0.6, 3.0, D - 1.2], type: 'tube', color: warm(2600), power: open ? 2.2 : 0.4, range: 6, lamp: true, radius: 0.4, clip: C.clip });
  C.light({ at: [C.uC[0] + 0.8, 2.5, 0.9], to: [C.uC[1] - 0.8, 2.5, 0.9], type: 'tube', color: '#f4e8d0', power: open ? 1.8 : 0.6, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.3, D, { sky: '#f0e4cc', ground: '#8a6240', power: open ? 0.15 : 0.06 });
  const aisles = [1.25, (qs[0] + qs[1]) / 2, (qs[1] + qs[2]) / 2, D - 1.55];
  walkways(C, aisles, 2.4, SU - 0.8, gaps);
  if (open) scatter(C, { names: ['laugh', 'cutlery', 'plate', 'laugh', 'cheer', 'pour'], every: meal ? [0.5, 1.4] : [2, 5], vol: 0.35, near: 22, at: () => { const st = seats[Math.floor(Math.random() * seats.length)]; return [st.u, 1.1, st.q]; } });
  zone(C, 0, W, { place, sub: R.band ? 'the loud table · band night' : 'the loud table · dishes shouted from the pass', bed: 'hall', reverb: 'room', env: { exposure: 1.05, autoKey: 0.15, warmth: 0.3, bloom: 0.08 } });
  endLog(C, 'loudtable', seats.length + ' seats, ' + (open ? meal || 'open' : 'shut') + (R.band ? ', band' : ''));
  void game; void shadeHex;
}

export const place = { id: 'sloe-lots-centre-loud', name: 'Sloe: the loud table', order: 3, always: true, build() {} };
