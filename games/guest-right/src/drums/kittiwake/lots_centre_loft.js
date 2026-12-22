// Kittiwake's centre.loft: the loft quarters' centre (content/drums/kittiwake.md, section 5, loft). A broth counter at
// the court end; long cutting tables down the room with the cutters on the far side and bolts behind them; the hire rail
// along the back wall, forty-odd pairs hung by the wrists, grey side out (gaps in the evening, when the Spindle is busy);
// lining shelves along the blind front; at the end the fitting bay with its padded frame, where you are measured lying
// down, wrist to hip, and the returns counter for turned linings.
import { registerLot, say } from '../../city/lots.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, counter, eatAt, fmt, bulbs, T, FH, CH } from './lots_centre_kit.js';
import { KW, BIRDS } from './lots_centre_props.js';
import { LOFT_ASK, AGAIN, LID, LOFT_PRICES, FRAME_CARD, FRAME_SAY, HIRE, RETURNS, CUTTER, CLASS_BOARD, LININGS_SAY } from './lots_centre_words.js';

function trisOf(s) { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }
const LININGS = [KW.kingfisher, KW.goldfinch, KW.robin, KW.jay, KW.greenfinch, KW.rose, KW.red];

async function buildLoft(s, lot, plan, game, tick) {
  const T0 = performance.now(), log = !!(game.params && game.params.citylog), tris0 = log ? trisOf(s) : 0;
  const C = centre(s, lot, plan, game), { L, g, W, D, info } = C;
  const evening = C.hr >= 17.5 && C.hr < 23, open = C.hr >= 7 && C.hr < 23;
  // ---------------------------------------------------------------- the shell
  const sh = shell(C, { floorEnd: [0, 6.4, 'tile', mixHex(KW.pale, KW.kingfisher, 0.1)], sub: 'cutting · fitting · the hire rail', band: KW.kingfisher, floor: mixHex(KW.ash, '#ffffff', 0.12) });
  const uLast = W - 7.2, uOpen = Math.max(9, C.uOpen);
  await tick();
  // ---------------------------------------------------------------- the broth counter
  const ct = counter(C, 0.6, 5.6, { kind: 'broth', open });
  for (let k = 0; k < 3; k++) bulbs(C, 0.9 + k * 1.6, 0.94, D - 1.62, 6);
  C.prop('plant', 0.6, 0, 1.0, 0, { kind: 'broad', size: 1.1, pot: KW.kingfisher });
  C.spot('counter', ct.pc, 0, D - 0.55, Math.PI, { tags: ['hall', 'cook'] });
  for (let j = 0; j < 3; j++) C.spot('queue', ct.pc + 1.0 - j * 0.9, 0, ct.q - 0.7, 0, { tags: ['hall', 'pass'] });
  // the prices on the back wall by the counter, the Class Nights board beside them
  C.sign({ kind: 'board', title: 'PRICES IN KAYS', lines: ['Remade sleeves|from 18', 'Linings turned|5', 'Let out, taken in|2', 'Hire, by the turn|0.5', 'Deposit|your shoes'], palette: [KW.wingtip, KW.under, KW.goldfinch] }, 6.8, 1.65, D - T - 0.02, -1, { w: 1.2, h: 0.95 });
  const total = 180 + (lot.seed % 700), forN = total - (12 + lot.seed % 40), agN = total - forN;
  C.sign({ kind: 'board', title: 'CLASS NIGHTS', lines: ['for|' + fmt(forN), 'against|' + fmt(agN), 'the Spindle\'s core|18:30 to 21:00', 'two nights a week|for children'], palette: [KW.slate, KW.under, KW.rose] }, 8.4, 1.65, D - T - 0.02, -1, { w: 1.1, h: 0.85 });
  // a few tables by the court bays for broth and fittings talked over
  const seats = [];
  for (let u = 8.2; u + 1 < uOpen - 0.3; u += 3.6) {
    C.prop('table', u, 0, 3.0, 0, { w: 1.6, d: 0.8, h: 0.74, wood: KW.ash, top: KW.ash });
    for (const sg of [-1, 1]) for (const du of [-0.45, 0.45]) { const uu = u + du, qq = 3.0 + sg * 0.66, a = sg < 0 ? 0 : Math.PI; C.prop('kittiwake.ctr-chair', uu, 0, qq, a, { seat: LININGS[(Math.round(u) + (du > 0 ? 1 : 0)) % LININGS.length] }, { noSpots: true }); seats.push({ u: uu, q: qq, a, spot: C.spot('sit', uu, 0.46, qq, a, { tags: ['hall', 'eat'] }) }); }
    C.prop('bowl', u, 0.74, 3.0, 0, { glaze: KW.under, lid: KW.kingfisher, r: 0.07 }, { noCollide: true });
    C.prop('kittiwake.ctr-shade', u, CH, 3.0, 0, { col: KW.kingfisher, drop: 1.0 });
  }
  await tick();
  // ---------------------------------------------------------------- the cutting tables, the cutters, the bolts
  const CQ = 6.6, cuts = [];
  for (let u = Math.max(uOpen + 1.0, 10.5); u + 6 <= uLast - 0.8; u += 7.2) {
    const uc = u + 3, i = cuts.length; cuts.push(uc);
    C.prop('kittiwake.ctr-cut', uc, 0, CQ, Math.PI, { len: 6, cloth: i % 3 === 2 ? LININGS[(i + C.salt) % LININGS.length] : KW.grey, chalk: KW.under });
    for (const du of [-1.8, 0.4, 2.2]) C.spot('work', uc + du, 0, CQ + 1.25, Math.PI, { tags: ['sew', 'hall'] });
    C.spot('chat', uc - 0.6, 0, CQ - 1.3, 0, { tags: ['hall', 'fitting'] });
    if (i % 2 === 0) { C.prop('kittiwake.ctr-stool', uc + 2.6, 0, CQ - 1.15, 0, { h: 0.62, seat: KW.kingfisher }, { noSpots: true }); C.spot('sit', uc + 2.6, 0.62, CQ - 1.15, 0, { tags: ['kids', 'sew'] }); }
    C.prop('kittiwake.ctr-strip', uc - 1.5, CH, CQ, -C.aU, { len: 2.6 }, { noCollide: true });
    C.prop('kittiwake.ctr-strip', uc + 1.5, CH, CQ, -C.aU, { len: 2.6 }, { noCollide: true });
    for (const du of [-2.2, 0.4, 3.0]) if (u + 3 + du < uLast - 1.4) C.prop('kittiwake.ctr-boltrack', uc + du, 0, CQ + 2.75, Math.PI, { w: 2.0, rows: 3, cols: [KW.grey, KW.slate, LININGS[(i + Math.round(du)) % LININGS.length], KW.charcoal, LININGS[(i + 3) % LININGS.length]] });
    if (i % 2 === 1) await tick();
  }
  await tick();
  // ---------------------------------------------------------------- the hire rail on the back wall
  const r0 = Math.max(10, uOpen + 0.5), r1 = Math.min(uLast - 0.5, r0 + 18), slots = [];
  g.mat('cast', KW.wingtip); C.tube([[r0, 2.12, D - T - 0.32], [r1, 2.12, D - T - 0.32]], 0.018, { segs: 6 });
  for (let u = r0; u <= r1 + 0.01; u += 3) { C.box(u - 0.02, 2.1, D - T - 0.34, u + 0.02, 2.14, D - T); }
  s.flush({ tier: 's' });
  for (let u = r0 + 0.25, j = C.salt; u < r1 - 0.2; u += 0.4, j++) {
    const gap = evening ? (j * 7) % 10 < 6 : (j * 7) % 10 === 0;
    slots.push(u); if (gap) continue;
    C.prop('kittiwake.ctr-sleeves', u, 2.12, D - T - 0.32, Math.PI, { lining: LININGS[j % LININGS.length], grey: j % 5 === 0 ? KW.charcoal : KW.grey, len: j % 6 === 0 ? 0.75 : 1.05, tag: j % 2 ? KW.robin : KW.goldfinch }, { noCollide: true });
  }
  C.solid(r0, 0.9, D - T - 0.5, r1, 2.15, D - T);
  C.sign({ kind: 'chalk', title: 'The hire rail', lines: [evening ? 'busy tonight' : 'most pairs in', 'by the turn: 0.5', 'shoes as the deposit'] }, r0 - 0.6, 1.6, D - T - 0.02, -1, { w: 0.6, h: 0.5 });
  // shoes, the deposits, in pairs on a low shelf under the rail's start
  g.mat('paint', KW.wingtip); for (let k = 0; k < (evening ? 14 : 4); k++) { const u = r0 + 0.2 + k * 0.32; C.box(u, 0, D - T - 0.5, u + 0.1, 0.09, D - T - 0.24); C.box(u + 0.13, 0, D - T - 0.5, u + 0.23, 0.09, D - T - 0.24); } s.flush({ tier: 'd' });
  // past the rail: remade pairs waiting, folded on the back wall's shelves
  for (let u = r1 + 1.6; u + 1 < uLast - 0.4; u += 2.4) C.prop('kittiwake.ctr-linings', u, 0, D - T - 0.22, Math.PI, { w: 2.0, cols: [KW.grey, LININGS[Math.round(u) % LININGS.length], KW.slate, LININGS[(Math.round(u) + 2) % LININGS.length], KW.grey] });
  await tick();
  // ---------------------------------------------------------------- lining shelves along the blind front, a mirror
  const shelves = [];
  for (let u = Math.max(uOpen + 0.8, 9.5); u + 2 < uLast - 0.3; u += 2.6) { shelves.push(u + 1); C.prop('kittiwake.ctr-linings', u + 1, 0, T + 0.22, 0, { w: 2.2, cols: LININGS.slice((shelves.length) % 3).concat(LININGS).slice(0, 5) }); }
  for (let k = 0; k < shelves.length; k += 3) C.spot('browse', shelves[k], 0, T + 1.1, Math.PI, { tags: ['hall', 'shelf'] });
  await tick();
  // ---------------------------------------------------------------- the fitting bay: a screen, the frame, the card, returns
  g.mat('paint', mixHex(C.pal.wall || KW.pale, KW.kingfisher, 0.25));
  C.box(uLast, 0, T, uLast + 0.1, 2.3, D / 2 - 1.2); C.box(uLast, 0, D / 2 + 1.2, uLast + 0.1, 2.3, D - T); s.flush({ tier: 's' });
  C.solid(uLast, 0, T, uLast + 0.1, 2.3, D / 2 - 1.2); C.solid(uLast, 0, D / 2 + 1.2, uLast + 0.1, 2.3, D - T);
  g.mat('weave', KW.kingfisher); C.box(uLast + 0.11, 0.3, D / 2 + 1.25, uLast + 0.13, 2.25, D - T - 0.3, { faces: 'x' }); s.flush({ tier: 'd' });
  const fu = W - 3.6, fq = D / 2;
  C.prop('kittiwake.ctr-frame', fu, 0, fq, C.aU, { pad: KW.kingfisher });
  C.prop('kittiwake.ctr-shade', fu, CH, fq, 0, { col: KW.goldfinch, drop: 0.7 });
  g.mat('brushed', '#dfe6ea', { rough: -0.45 }); C.box(W - T - 0.02, 0.4, fq - 0.6, W - T, 2.1, fq + 0.6, { faces: 'x' }); g.mat('wood', KW.ash); C.box(W - T - 0.04, 0.35, fq - 0.66, W - T, 0.4, fq + 0.66); C.box(W - T - 0.04, 2.1, fq - 0.66, W - T, 2.15, fq + 0.66); s.flush({ tier: 's' });
  C.signU({ kind: 'chalk', title: 'Wrist to hip', lines: ['measured lying down', 'arms out', 'breathe'] }, W - T - 0.01, 1.5, fq + 1.4, -1, { w: 0.6, h: 0.5 });
  C.spot('work', fu - 0.4, 0, fq + 1.0, Math.PI, { tags: ['sew', 'fitting'] });
  C.spot('chat', fu + 1.6, 0, fq - 1.2, -C.aU, { tags: ['fitting'] });
  // the returns counter on the front wall of the bay, the waiting chairs by the screen
  C.prop('kittiwake.ctr-workbench', W - 2.6, 0, T + 0.5, 0, { len: 2.6, top: KW.ash, body: KW.kingfisher });
  for (let k = 0; k < 5; k++) { g.mat('weave', LININGS[(k + C.salt) % LININGS.length]); C.box(W - 3.7 + k * 0.45, 0.9, T + 0.3, W - 3.35 + k * 0.45, 0.96 + (k % 2) * 0.05, T + 0.7, { bevel: 0.01 }); } s.flush({ tier: 'd' });
  C.spot('counter', W - 2.6, 0, T + 1.3, Math.PI, { tags: ['stall', 'sew'] });
  for (const q of [D - 2.2, D - 1.5]) { C.prop('kittiwake.ctr-chair', uLast + 0.6, 0, q, C.aU, { seat: KW.rose }, { noSpots: true }); C.spot('sit', uLast + 0.6, 0.46, q, C.aU, { tags: ['wait', 'hall'] }); }
  await tick();
  // ---------------------------------------------------------------- light
  const cA = cuts.length ? cuts[0] - 3 : uOpen, cB = cuts.length ? cuts[cuts.length - 1] + 3 : uLast - 1, cm = (cA + cB) / 2;
  C.light(cA, 2.9, CQ, { type: 'tube', to: [cm, 2.9, CQ], K: 4200, power: 4.2, range: 6.5, radius: 0.5 });
  C.light(cm, 2.9, CQ, { type: 'tube', to: [cB, 2.9, CQ], K: 4200, power: 4.2, range: 6.5, radius: 0.5 });
  C.light(r0, 2.75, D - 1.3, { type: 'tube', to: [uLast - 0.5, 2.75, D - 1.3], K: 3300, power: 2.6, range: 5, radius: 0.3 });
  if (shelves.length) C.light(shelves[0] - 1, 2.7, 1.4, { type: 'tube', to: [shelves[shelves.length - 1] + 1, 2.7, 1.4], K: 3200, power: 2.0, range: 4.5, radius: 0.3 });
  C.light(8.0, 2.7, 3.0, { type: 'tube', to: [Math.max(8.5, uOpen - 0.6), 2.7, 3.0], K: 2900, power: 2.4, range: 5, radius: 0.4 });
  C.light(uLast + 1.0, 2.8, 1.4, { type: 'tube', to: [uLast + 1.0, 2.8, D - 1.4], K: 3100, power: 2.6, range: 5.5, radius: 0.3 });
  const fitL = C.light(fu, 2.4, fq, { K: 3000, power: 1.6, range: 4, radius: 0.15 });
  const fitBase = fitL && fitL.color ? fitL.color.slice() : null;
  // paths: in through the bays, along the front, between the cutting tables and the racks, down the back aisle, to the frame
  for (const m of sh.mids) C.L.path([[m, -0.8], [m, 1.4]], { width: 1.3 });
  C.path([[1.2, 1.5], [uOpen, 1.5], [uLast - 0.3, 1.5], [uLast + 0.6, D / 2], [fu - 1.6, D / 2]], { width: 1.2 });
  C.path([[ct.pc, ct.q - 0.6], [r0 - 1, D - 1.6], [uLast - 0.4, D - 1.6], [uLast + 0.6, D / 2]], { width: 1.0 });
  C.path([[uOpen - 0.3, 4.6], [uLast - 0.6, 4.6]], { width: 1.0 });
  C.path([[uOpen - 0.3, 8.2], [uLast - 0.6, 8.2]], { width: 0.9 });
  for (const u of [uOpen - 0.3, ...cuts.map((x) => x + 3.6), uLast - 0.6]) C.path([[u, 1.5], [u, D - 1.6]], { width: 0.9 });
  C.path([[W - 1.4, 1.6], [W - 1.4, D - 1.6]], { width: 0.9 });
  for (let j = 0; j < 3; j++) { const a = j / 3 * Math.PI * 2 + C.salt; C.spot('chat', 3.0 + Math.sin(a) * 0.6, 0, 2.4 + Math.cos(a) * 0.6, a + Math.PI, { tags: ['hall', 'door'] }); }
  C.spot('board', 7.6, 0, D - 1.0, 0, { tags: ['read', 'board'] });
  await tick();
  // ---------------------------------------------------------------- things to do
  const F = C.F, P = C.pick, find = (gm, id) => { if (gm.journal && gm.journal.find) gm.journal.find(id); };
  const custom = (gm, t) => { if (gm.journal && gm.journal.custom) gm.journal.custom(t); };
  let seated = null, fitT = 0;
  const isSeated = (gm) => !!(seated && gm.player && gm.player.seat && gm.player.seat.hall === lot.id);
  const sitAt = (gm, st) => {
    const pl = gm.player; if (!pl || !pl.sit) return false;
    if (pl.seat) pl.stand();
    const c = L.P(C.u2p(st.u), st.q);
    pl.sit({ x: c[0], y: st.y || 0, z: c[1], yaw: L.yaw(st.a), eye: st.eye || 1.16, hall: lot.id });
    pl.yaw = L.pyaw(st.a); pl.pitch = st.pitch || -0.3; seated = st;
    if (gm.audio) C.sfx(gm, 'clunk', st.u, 0.4, st.q, { vol: 0.25 });
    return true;
  };
  const standUp = (gm) => { const st = seated; seated = null; fitT = 0; const pl = gm.player; if (!pl) return; pl.stand();
    if (st) { const c = L.P(C.u2p(st.back ? st.back[0] : st.u) - (st.back ? 0 : Math.sin(st.a) * 0.85), st.back ? st.back[1] : st.q - Math.cos(st.a) * 0.85); pl.place(s.frame, c[0], 0, c[1], L.pyaw(st.a), 0); } };
  const freeSeat = (st) => !st.spot || (!st.spot.taken && !(st.spot.pp && st.spot.pp.blocked));
  const nearSeat = (gm) => { const pl = gm.player; if (!pl || pl.frame !== s.frame) return null;
    const tx = pl.pos.x + Math.sin(pl.yaw) * 0.9, tz = pl.pos.z - Math.cos(pl.yaw) * 0.9, lp = L.inv(tx, tz), lu = C.p2u(lp[0]);
    let best = null, bd = 1.3; for (const st of seats) { const d = Math.hypot(st.u - lu, st.q - lp[1]); if (d < bd && freeSeat(st)) { bd = d; best = st; } } return best; };
  const key = 'hall:' + info.key;
  C.interact({ u: ct.pc, q: D - 1.3, y: 1.15, radius: 1.9, kind: 'talk', prompt: 'Ask at the broth counter', onUse: async (gm) => {
    custom(gm, 'Guest-right'); custom(gm, 'Lids');
    const eaten = gm.flags[key];
    await say(gm, C.V.first, eaten ? [F(P(41, AGAIN))] : [F(P(11, LOFT_ASK)), info.dish[0] === 'broth in a bulb' ? F(P(13, LID)) : 'Today it\'s ' + info.dish[0] + ' as well. ' + info.dish[1]]);
    eatAt(gm, C, 'A bulb of broth at ' + info.hall + ', ' + info.name + '.');
  } });
  s.interact({ radius: 1.3, prompt: 'Sit down', wide: true, enabled: (gm) => !isSeated(gm),
    pos: (gm) => { const st = nearSeat(gm); if (!st) return null; const c = L.P(C.u2p(st.u), st.q); return [c[0], 0.85, c[1]]; },
    onUse: (gm) => { const st = nearSeat(gm); if (st) sitAt(gm, st); } });
  s.interact({ radius: 1.1, priority: 0.8, prompt: () => (seated && seated.frame ? 'Get up off the frame' : 'Stand up'), wide: true, enabled: isSeated,
    pos: (gm) => { if (!isSeated(gm)) return null; const pl = gm.player, c = L.P(C.u2p(seated.u), seated.q); return [c[0] + Math.sin(pl.yaw) * 0.7, (seated.y || 0) + 1.0, c[1] - Math.cos(pl.yaw) * 0.7]; },
    onUse: (gm) => standUp(gm) });
  C.interact({ u: 6.8, q: D - 1.0, y: 1.6, radius: 1.3, prompt: 'Read the prices', onUse: (gm) => say(gm, info.hall, LOFT_PRICES.concat(['"Remade sleeves: 0.3 kg of new cloth at 25 a kilo, and three and a half hours of a cutter at about 3. Eighteen. Ask the cutter if you do not believe it."'])) });
  C.interact({ u: 8.4, q: D - 1.0, y: 1.6, radius: 1.3, prompt: 'Read the Class Nights board', onUse: (gm) => { custom(gm, 'Both counts posted'); return say(gm, 'Class Nights', [F(P(91, CLASS_BOARD), { total: fmt(total), for: fmt(forN), against: fmt(agN) })]); } });
  if (cuts.length) C.interact({ u: cuts[0] + 0.4, q: CQ - 0.9, y: 1.1, radius: 1.8, kind: 'talk', prompt: 'Talk to the cutter', onUse: async (gm) => {
    if (gm.audio) C.sfx(gm, 'scissors', cuts[0] + 2, 0.95, CQ, { vol: 0.4 });
    await say(gm, C.person(17), [F(P(101, CUTTER)), '"Remade sleeves are eighteen. Point three of a kilo of new cloth, that\'s seven and a half. Three and a half hours of me, that\'s ten and a half. Eighteen."']);
    find(gm, 'eighteen'); custom(gm, 'Paid in turns'); custom(gm, 'Big aunt');
  } });
  C.interact({ u: (r0 + r1) / 2, q: D - 1.2, y: 1.5, radius: 2.2, wide: true, prompt: 'Read the tags on the hire rail', onUse: (gm) => {
    custom(gm, 'Shoes as the deposit'); const hr = gm.clock ? gm.clock.hours : C.hr, ev = hr >= 17.5 && hr < 23;
    const t = P(111, HIRE).map((l) => F(l, { t1: String(100 + (lot.seed % 300)), t2: String(101 + (lot.seed % 300)), t3: String(140 + (lot.seed % 300)) }));
    return say(gm, 'The hire rail', [...t, ev ? 'Half the hooks are empty: the evening\'s pairs are out in the Spindle, and a row of shoes waits under the rail for them.' : 'Most hooks full. By half past five there will be gaps.']); } });
  // the fitting frame: lie on it, arms out; the lamp comes up and the cutter reads the tape
  const frameSeat = { u: fu, q: fq, a: C.aU, y: 0.55, eye: 0.62, pitch: -1.1, frame: true, back: [fu - 1.6, fq] };
  C.interact({ u: fu, q: fq, y: 1.0, radius: 1.6, prompt: 'Lie on the fitting frame', enabled: (gm) => !isSeated(gm), onUse: async (gm) => {
    if (!sitAt(gm, frameSeat)) return; fitT = 6; custom(gm, 'Big aunt');
    const wh = gm.flags['kw-wrist-hip'] || (66 + (Math.floor((gm.time || 0) * 7) % 17));
    await say(gm, C.person(23), ['"Arms out. Face down. Breathe."', 'The tape goes from your wrist across your back to your hip. "' + wh + ' centimetres, wrist to hip."', F(P(121, FRAME_SAY))]);
    if (!gm.flags['kw-wrist-hip']) { gm.flags['kw-wrist-hip'] = wh; if (gm.ui) gm.ui.toast('Wrist to hip: ' + wh + ' cm, written on a card in ' + info.hall + '.', { kind: 'gain', dur: 6 }); if (gm.story && gm.story.persist) gm.story.persist(); }
  } });
  C.interact({ u: W - T - 0.6, q: fq + 1.4, y: 1.5, radius: 1.2, prompt: 'Read the card by the frame', onUse: (gm) => say(gm, 'By the frame', [F(P(123, FRAME_CARD))]) });
  C.interact({ u: W - 2.6, q: T + 1.0, y: 1.0, radius: 1.5, prompt: 'Look at the returns counter', onUse: (gm) => say(gm, 'Returns', P(131, RETURNS)) });
  if (shelves.length) C.interact({ u: shelves[0], q: T + 0.9, y: 1.2, radius: 1.4, prompt: 'Look at the linings', onUse: (gm) => say(gm, 'Linings', P(141, LININGS_SAY)) });
  await tick();
  // ---------------------------------------------------------------- sound, the fitting lamp, the zone
  const mur = C.loop('murmur', 10, 1.2, 5, { vol: 0.3, radius: 22, param: 0.45 });
  let acc = 2;
  s.every((dt, gm) => {
    if (fitL && fitL.color && fitBase) { if (fitT > 0) fitT -= dt; const k = seated && seated.frame ? 3.2 : fitT > 0 ? 2.2 : 1; for (let i = 0; i < 3; i++) fitL.color[i] += (fitBase[i] * k - fitL.color[i]) * Math.min(1, dt * 3); }
    acc += dt; if (acc < 2) return; acc = 0;
    const hr = gm && gm.clock ? gm.clock.hours : 13, late = hr >= 23 || hr < 6.5, busy = hr >= 16 && hr < 20;
    if (mur && mur.set) mur.set({ vol: late ? 0.06 : busy ? 0.42 : 0.25, param: late ? 0.1 : busy ? 0.7 : 0.35 });
  });
  void FH; void shadeHex; void BIRDS;
  s.zoneBox({ id: lot.id, place: 'kittiwake-loft', box: [lot.x0, -0.5, lot.z0, lot.x1, FH, lot.z1], name: info.hall, sub: 'the loft · ' + info.name, ambience: 'hall', reverb: 'felt', cell: info.key,
    env: { exposure: 1.0, autoKey: 0.16, warmth: 0.26, bloom: 0.06 } });
  if (log) console.log('[kittiwake] ' + lot.id + ' loft W ' + W.toFixed(1) + ' ' + Math.round(trisOf(s) - tris0) + ' tris, ' + C.lights + ' lights, ' + cuts.length + ' cutting tables, ' + slots.length + ' hooks, ' + (performance.now() - T0).toFixed(0) + ' ms');
}

registerLot('centre.loft', buildLoft);

// a place record so the file is loaded; it builds nothing itself
export const place = { id: 'kittiwake-lots-centre-loft', name: 'Kittiwake: the loft', order: 2, always: true, build() {} };
