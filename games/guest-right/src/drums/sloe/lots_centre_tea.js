// Sloe's centre.longtea: the long tea of the talking quarters (content/drums/sloe.md, section 3: Chervil's hall
// re-dressed). Where the retired wardens and rakers of the hushed quarters went to talk. One long table down the
// room with teapots on it, armchairs and high-backed settles in rings along the walls, a tea counter by the pass with
// the urn and the pots, a box of old slates by the door that nobody uses any more, and the talking ride's petition.
// Tea from 14:00 to 18:00 (a pot 0.15 kWh, the first one free to a guest), supper after, talking throughout.
import { registerLot } from '../../city/lots.js';
import { warm } from '../../world/kit.js';
import { centre, shell, placePass, pass, longTable, tableLights, seating, eaten, walkways, zone, scatter, steam, blockBoard, petition, feltPanels, startLog, endLog, say, note, T } from './lots_centre_kit.js';
import { SL } from './lots_centre_props.js';
import { TEA_RAIL, TEA_ASK, TEA_COOK, TEA_OVER, SLATE_BOX, TEA_SHUT } from './lots_centre_words.js';

function hours(h) {
  if (h >= 7 && h < 9) return { meal: 'breakfast', open: true, share: 0.45 };
  if (h >= 12 && h < 14) return { meal: 'noon', open: true, share: 0.6 };
  if (h >= 14 && h < 18) return { meal: 'tea', open: true, share: 0.95 };
  if (h >= 18 && h < 20.5) return { meal: 'supper', open: true, share: 0.85 };
  const open = !(h >= 22.5 || h < 6.5);
  return { meal: null, open, share: open ? 0.3 : 0 };
}
const GLZ = ['#6b4a32', '#4a4f6b', '#55624c', '#cf452c', '#c9a23e', '#e8e4d8'];

async function buildTea(s, lot, plan, game, tick0) {
  const C = centre(s, lot, plan, game), { g, W, D, info } = C;
  startLog(C); const tick = C.tk(tick0);
  const hh = hours(C.hr), open = hh.open, meal = hh.meal, place = 'sloe-longtea';
  const wallT = C.shop.wall || '#e6dcc4', warmT = C.cloth[0] || SL.bloom;
  placePass(C, 7);
  await shell(C, { floor: ['carpet', '#7a5a4a'], ceil: ['plaster', '#efe6d2'], H: 3.2, wall: { mat: 'plaster', tint: wallT }, dado: { h: 0.95, mat: 'wood', tint: '#6b4a32' },
    front: C.fin.tint || wallT, bay: { w: 3.0, gap: 1.0, h: 2.55 }, post: '#6b4a32', hang: C.cloth, baffles: null,
    fascia: { text: info.hall.toUpperCase(), sub: 'tea from two · talk until asked to stop', palette: [warmT, '#f6ecd6', SL.brass] } }, tick);

  // ---- the one long table, laid for tea in the afternoon and supper after, teapots down it
  const q0 = 5.4, u0 = 4.2, u1 = W - 6.5, gaps = [], runs = [];
  const n = Math.max(1, Math.round((u1 - u0) / 26)), len = (u1 - u0 - (n - 1) * 1.6) / n;
  for (let i = 0; i < n; i++) runs.push([u0 + i * (len + 1.6), u0 + i * (len + 1.6) + len, q0]);
  for (let i = 1; i < n; i++) gaps.push(u0 + i * (len + 1.6) - 0.8);
  const seats = [];
  for (const rn of runs) {
    const st = await longTable(C, rn[0], rn[1], rn[2], { top: '#7a5236', bench: '#5a3a26', pitch: 0.8, laid: meal && meal !== 'tea' ? 0.7 : 0.15, sitShare: hh.share, runner: '#efe6d2', runnerMat: 'weave', cushions: C.cloth, mats: ['#f6ecd6'], tags: ['talk', 'elders', 'tea'] }, tick);
    for (const x of st) seats.push(x);
    if (open) { let k = C.salt; for (let u = rn[0] + 0.8; u < rn[1] - 0.4; u += 1.6, k++) { C.prop('sloe.teapot', u, 0.754, q0 + (k % 2 ? 0.12 : -0.12), k, { glaze: GLZ[k % GLZ.length] }, { noCollide: true }); if (meal === 'tea') { C.prop('sloe.cup', u + 0.35, 0.754, q0 - 0.3, 0, { glaze: GLZ[(k + 2) % GLZ.length] }, { noCollide: true }); C.prop('sloe.cup', u - 0.3, 0.754, q0 + 0.3, 0, { glaze: GLZ[(k + 4) % GLZ.length] }, { noCollide: true }); } } }
  }
  await tick();
  // pendants with cloth shades over the table; the light from two tubes
  let pi = C.salt;
  for (const rn of runs) for (let u = rn[0] + 1.3; u < rn[1] - 0.6; u += 2.6, pi++) C.prop('sloe.pendant', u, 3.2, q0, 0, { drop: 1.0, shade: C.cloth[pi % C.cloth.length], glow: '#ffd8a0' });
  tableLights(C, runs, { color: warm(2900), power: open ? 2.4 : 0.8, range: 5.5, seg: 30, y: 2.05 });

  // ---- armchairs in rings of three or four along the back wall, high-backed settles at the far end
  const busy = [[C.pass[0] - 3.4, C.pass[1] + 0.6]].concat(C.door !== null ? [[C.door - 1.0, C.door + 1.0]] : []);
  const chairs = [];
  for (let u = 3.5, k = 0; u < W - 8; u += 5.2, k++) {
    if (busy.some((b) => u + 1.6 > b[0] && u - 1.6 < b[1])) continue;
    const cq = D - 2.3;
    g.mat('wood', '#6b4a32'); C.box(u - 0.35, 0, cq - 0.35, u + 0.35, 0.45, cq + 0.35, { bevel: 0.02 }); s.flush({ tier: 's' });
    C.solid(u - 0.35, 0, cq - 0.35, u + 0.35, 0.45, cq + 0.35);
    C.prop('sloe.teapot', u, 0.45, cq, k, { glaze: GLZ[(k + C.salt) % GLZ.length] }, { noCollide: true });
    for (let j = 0; j < (k % 2 ? 3 : 4); j++) {
      const a = j * Math.PI * 2 / (k % 2 ? 3 : 4) + 0.4, cu = u + Math.sin(a) * 1.15, qq = cq + Math.cos(a) * 1.0;
      if (qq > D - T - 0.5) continue;
      const yaw = Math.atan2(u - cu, cq - qq);
      C.prop('sloe.armchair', cu, 0, qq, yaw, { cloth: C.cloth[(j + k + C.salt) % C.cloth.length], wood: '#5a3a26' }, {});
      chairs.push({ u: cu, q: qq, a: yaw });
      if (open && (j + k) % 4 !== 3) C.spot('sit', cu, 0.42, qq, yaw, { tags: ['talk', 'elders', 'tea', 'armchair'] });
    }
    if (tick && k % 2) await tick();
  }
  // settles along the far wall facing into the room
  for (let q = 2.0; q < D - 2.0; q += 2.4) {
    const su = W - T - 0.45;
    g.mat('wood', '#5a3a26'); C.box(su - 0.25, 0.42, q - 1.0, su + 0.25, 0.47, q + 1.0, { bevel: 0.01 }); C.box(su + 0.18, 0.47, q - 1.0, su + 0.25, 1.55, q + 1.0, { bevel: 0.01 });
    for (const e of [-1, 1]) C.box(su - 0.25, 0, q + e * 0.95 - 0.04, su + 0.25, 0.75, q + e * 0.95 + 0.04);
    g.mat('weave', C.cloth[(q * 3 | 0) % C.cloth.length]); C.box(su - 0.22, 0.47, q - 0.95, su + 0.16, 0.53, q + 0.95, { bevel: 0.02 });
    s.flush({ tier: 's', cast: true });
    C.solid(su - 0.25, 0, q - 1.0, su + 0.25, 0.53, q + 1.0);
    if (open) for (const dq of [-0.5, 0.5]) C.spot('sit', su - 0.05, 0.5, q + dq, -Math.PI / 2, { tags: ['talk', 'elders', 'settle'] });
  }
  await tick();

  // ---- the tea counter beside the pass: the urn, pots on a shelf, cups hung
  const tu = C.pass[0] - 2.0;
  C.prop('counter', tu, 0, D - T - 0.35, Math.PI, { w: 2.6, d: 0.6, h: 0.92, body: '#6b4a32', top: '#8a6240' }, { noSpots: true });
  g.mat('brushed', '#b8a888'); C.cyl(tu - 0.6, 0.92, D - T - 0.35, 0.2, 0.55, { segs: 14 }); g.mat('cast', SL.black); C.cyl(tu - 0.6, 1.47, D - T - 0.35, 0.08, 0.06, { segs: 8 });
  g.mat('wood', '#6b4a32'); C.box(tu - 1.3, 1.65, D - T - 0.22, tu + 1.3, 1.69, D - T); s.flush({ tier: 's' });
  for (let i = 0; i < 6; i++) C.prop('sloe.teapot', tu - 1.05 + i * 0.42, 1.69, D - T - 0.12, Math.PI, { glaze: GLZ[(i + C.salt) % GLZ.length], r: 0.07 }, { noCollide: true });
  if (open && meal === 'tea') steam(C, tu - 0.6, 1.53, D - T - 0.35, { n: 3, rise: 0.6 });
  C.spot('counter', tu, 0, D - T - 1.0, 0, { tags: ['tea', 'serve'] });
  // ---- the box of old slates by the door, the petition and the block board on the court-end wall
  g.mat('wood', '#8a6240'); C.box(T + 0.1, 0, 2.6, T + 0.6, 0.45, 3.4, { bevel: 0.01 }); s.flush({ tier: 's' });
  C.solid(T + 0.1, 0, 2.6, T + 0.6, 0.45, 3.4);
  for (let i = 0; i < 5; i++) C.prop('sloe.slate', T + 0.2 + i * 0.07, 0.45, 3.0, Math.PI / 2, { k: (i + C.salt) % 6, w: 0.3, h: 0.22, lean: 0.5 }, { noCollide: true });
  const pt = petition(C);
  C.sign({ kind: 'board', title: 'TALKING RIDE', lines: [C.day === 'Thursday' ? 'FOR 8,402,118' : 'FOR 8,451,906', C.day === 'Thursday' ? 'AGAINST 8,377,640' : 'AGAINST 8,410,233', 'NEEDED 8,500,000', 'GUESTS MAY READ'], palette: [SL.slate, SL.chalk, warmT] }, T + 0.06, 1.6, 5.4, [1, 0], { w: 1.2, h: 0.9 });
  blockBoard(C, { u: T + 0.06, q: D - 2.3, face: [1, 0], palette: [warmT, '#f6ecd6', SL.brass] });
  feltPanels(C, T, C.bays.map((b) => [b.u0 - 0.3, b.u1 + 0.3]), { cols: C.cloth, batten: '#6b4a32', y0: 1.15, y1: 2.6 });
  await tick();
  const rail = C.pick(137, TEA_RAIL).map(C.F);
  await pass(C, { panel: '#6b4a32', enamel: '#55624c', ktile: '#efe6d2', kdado: '#6b4a32', kfloor: '#7a5a4a', quiet: false, bed: 'hall', place, rail: open ? rail : ['SHUT', 'TEA FROM TWO', 'TALK UNTIL ASKED TO STOP'] }, tick);
  return { C, seats, chairs, runs, gaps, hh, open, meal, place, pt, tu, q0 };
}

registerLot('centre.longtea', async (s, lot, plan, game, tick) => { const R = await buildTea(s, lot, plan, game, tick); teaLife(R); });

function teaLife(R) {
  const { C, seats, gaps, open, meal, place, pt, tu, q0 } = R, { W, D, info } = C;
  const S = seating(C, seats, { eye: 1.14,
    onSit: (gm) => { if (open) say(gm, 'At the long table', [C.F(C.pick(139 + Math.floor((gm.time || 0) / 6), TEA_OVER))]); },
    onLid: (gm, st, up) => { if (up) note(gm, 'Steam, and three people at once telling you it leans spinward, and why, and that they knew a woman who measured it.'); } });
  C.interact({ u: C.pc, q: D - 1.4, y: 1.15, radius: 1.9, kind: 'talk', prompt: open ? 'Talk to the cook' : 'Read the shutter', onUse: async (gm) => {
    if (!open) return say(gm, 'The pass', C.pick(149, TEA_SHUT));
    const first = !gm.flags['hall:' + info.key];
    if (!first) return say(gm, info.cook, [C.F(C.pick(151 + Math.floor((gm.time || 0) / 9), TEA_COOK))]);
    await say(gm, info.cook, C.pick(157, TEA_ASK).map(C.F));
    eaten(C, gm, 'You eat at ' + info.hall + ', ' + info.name + ', and are talked to the whole time.');
    const st = S.guestSeat((x) => Math.abs(x.u - C.pc)); if (st) S.sitAt(gm, st);
  } });
  // a pot of tea at the counter: the first one free to a guest, 0.15 after
  const potKey = 'sloe.tea:' + info.key;
  C.interact({ u: tu, q: D - 1.3, y: 1.1, radius: 1.6, prompt: (gm) => (!open ? 'Look at the tea counter' : gm.flags[potKey] ? 'A pot of tea (0.15 kWh)' : 'A pot of tea (the first is free)'), onUse: async (gm) => {
    if (!open) return say(gm, 'The tea counter', ['The pots are upside down on the shelf and the urn is cold.']);
    const h = gm.clock ? gm.clock.hours : 15;
    if (h < 14 || h >= 18) return say(gm, 'The tea counter', ['A slate on the urn: TEA FROM TWO TO SIX. BEFORE THAT, WATER, AND CONVERSATION.']);
    if (gm.flags[potKey] && gm.wallet && !gm.wallet.spend(0.15, 'A pot of tea')) return say(gm, 'The tea counter', ['Short? Have it anyway. Pay me in a story.']);
    gm.flags[potKey] = true; if (gm.audio) { gm.sfx('pour', { vol: 0.5 }); gm.sfx('cup', { vol: 0.3 }); }
    note(gm, C.pick(161 + Math.floor((gm.time || 0) / 7), ['A pot of strong tea, a cup with a chip in the right place, and two people already asking where you are from.', 'Milk tea, in a pot shaped like a hen. The hen is older than you.', 'Sloe tea, sharp and red, and an old raker who tells you how to drink it, and then tells you about the year the lemons failed, at length.', 'A pot and three cups, because at a long tea nobody drinks alone for long.']), 'gain');
  } });
  C.interact({ u: T + 0.9, q: 3.0, y: 0.6, radius: 1.4, prompt: 'Look in the box of old slates', onUse: (gm) => { if (gm.journal) gm.journal.custom('A held slate'); return say(gm, 'Old slates', C.pick(163, SLATE_BOX)); } });
  C.interact({ u: T + 0.8, q: 5.4, y: 1.5, radius: 1.5, prompt: 'Read the petition', onUse: (gm) => { if (gm.journal) gm.journal.custom('The talking ride'); return say(gm, 'The talking ride', [pt, 'Under it, smaller, in a shaking hand: WE WERE ALL QUIET ONCE. WE SIGNED FOR THE GRANDCHILDREN.']); } });
  if (open) for (let j = 0; j < 3; j++) C.spot('work', W * (0.25 + j * 0.2), 0, j % 2 ? q0 - 1.6 : q0 + 1.6, j % 2 ? 0 : Math.PI, { tags: ['hall', 'serve', 'tea'] });
  C.light({ at: [C.uC[0] + 0.8, 2.4, 0.9], to: [C.uC[1] - 0.8, 2.4, 0.9], type: 'tube', color: '#f4e8d0', power: open ? 1.6 : 0.5, range: 6, lamp: true, radius: 0.8, clip: C.clip });
  C.light({ at: [6, 2.3, D - 2.3], to: [W - 8, 2.3, D - 2.3], type: 'tube', color: warm(2800), power: open ? 1.8 : 0.4, range: 4.5, lamp: true, radius: 0.3, clip: C.clip });
  C.glowBox(0, 0, 0, W, 3.2, D, { sky: '#f4e6cc', ground: '#7a5a4a', power: open ? 0.14 : 0.06 });
  walkways(C, [1.25, 8.5], 2.4, W - 1.6, gaps);
  if (open) scatter(C, { names: ['laugh', 'cup', 'pour', 'laugh', 'cutlery'], every: meal ? [0.8, 2.0] : [2, 5], vol: 0.3, near: 20, at: () => { const st = seats[Math.floor(Math.random() * seats.length)]; return [st.u, 1.0, st.q]; } });
  zone(C, 0, W, { place, sub: !open ? 'the long tea · shut until morning' : meal === 'tea' ? 'the long tea · tea until six' : 'the long tea · talking throughout', bed: 'hall', reverb: 'room', env: { exposure: 1.0, autoKey: 0.14, warmth: 0.34, bloom: 0.06 } });
  endLog(C, 'longtea', seats.length + ' seats, ' + R.chairs.length + ' armchairs, ' + (open ? meal || 'open' : 'shut'));
}

export const place = { id: 'sloe-lots-centre-tea', name: 'Sloe: the long tea', order: 3, always: true, build() {} };
