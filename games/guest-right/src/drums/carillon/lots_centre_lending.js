// centre.lending: the lending hall of the lending quarters (content/drums/carillon.md, section 5). The block's hall and
// its lending house in one room: facing stalls along the court side, shelves 3 m tall down the whole inner wall with
// the block's ladders, pots, folding tables, lamps, blankets, books, sewing machines and toys on numbered tags, the pass
// and the loans counter side by side (one hatch for lids, one for loans), six slanted copy desks at the far end, the
// lid wall at the near end. Treacleloft, the home block, is one: Dorota cooks there.
import { registerLot, say } from '../../city/lots.js';
import { FELT } from '../../places/street_parts.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, passPlan, passAndKitchen, stallRun, lidWall, eatAt, custom, find, fmt, bellAt, CA, ST, T, FH, CH, GLZ, seating, inHall, choose, trisOf, testHook, runs, freeOf, signs } from './lots_centre_kit.js';
import { AGAIN, ASK, COPY, FORTY, GUEST, LATE, LEND_BOARD, LEND_RULE, LENT, LIDS, LOANS, TERRACES, THINGS } from './lots_centre_words.js';

const SH = 0.62;                    // the shelves' depth
const DOROTA = [
  'Today it is pepper broth and barley bread. You’ll want it; everyone wants it.',
  'Guest. Good. Free on guest-right. Sit in the far stall, it gets the court.',
  'Lid on, broth. In this air it’s cold before you’ve said thank you.',
  'EAT: fingers to the mouth, like that. THANK YOU: a flat hand from the chin. There, you can be fed anywhere in Carillon now.',
];
const DOROTA_AGAIN = [
  'This drum is its halls. Four hundred lids on that wall, all home every night. That’s the famous thing, if you ask me. Nobody asks me.',
  'Our choir is Tuesdays. It is not very good. We all know. It is still Tuesdays.',
  'Nobody sings on an empty stomach. Write that on a board. I have.',
  'Thursday is spinball. We are ninth. Ninth is a place.',
  'Teodor came here once, for a naming, and sent the broth back for more pepper. I liked him at once.',
];

async function buildLending(s, lot, plan, game, tick) {
  const C = centre(s, lot, plan, game), { L, g, W, D, info } = C;
  const f0 = FELT[0] || CA.oatmeal, f1 = FELT[1 % FELT.length] || CA.primrose, f2 = FELT[2 % FELT.length] || CA.slate;
  const P = passPlan(C, 2.4) || { pc: Math.min(W - 12, 28), pass: [Math.min(W - 12, 28) - 1.2, Math.min(W - 12, 28) + 1.2], door: null, back: [] };
  // the loans counter beside the pass, on the side away from the court end, standing out from the shelves
  const cu0 = P.pass[1] + 0.5, cu1 = cu0 + 3.0, cq1 = D - T - SH - 0.75, cq0 = cq1 - 0.62;
  const desksU0 = W - T - 5.0, startU = T + 1.5, endU0 = W - T - 0.6, endU1 = desksU0 - 0.8;
  const side0 = runs(startU, endU0 - 0.4, 12.4, 1.4);
  const busy1 = [[P.pass[0] - 1.4, cu1 + 1.2]]; if (P.door !== null) busy1.push([P.door - 1.2, P.door + 1.2]);
  const side1 = []; for (const f of freeOf(busy1, startU, endU1)) side1.push(...runs(f[0], f[1], 12.4, 1.6));
  const gaps = [startU - 0.7]; for (let i = 1; i < side0.length; i++) gaps.push((side0[i - 1][1] + side0[i][0]) / 2);
  shell(C, { rail: true, gaps, back: P.back, ceil: CA.oatmeal, baffle: shadeHex(f0, 0.85), sub: 'lids to the left, loans to the right',
    dado: { h: 1.0, mat: 'wood', tint: shadeHex(CA.umber, 1.1) }, floor: ['wood', '#a08a6c'] });
  if (tick) await tick();
  if (C.k) await passAndKitchen(C, P, { enamel: CA.slate, tile: CA.cream, kdado: CA.primrose, kfloor: '#5a6470' }, tick);
  else { C.block(P.pass[0], 0, D - 0.75, P.pass[1], 0.94, D - T, 'wood', CA.umber, { bevel: 0.01 }); C.spot('counter', P.pc, 0, D - 0.4, Math.PI, { tags: ['hall', 'cook', 'pass'] }); }
  const so = { wood: CA.umber, top: '#ad9272', cushion: f1, set: 0.3, mat: CA.oatmeal };
  for (const rn of side0) await stallRun(C, 0, rn[0], rn[1], so, tick);
  for (const rn of side1) await stallRun(C, 1, rn[0], rn[1], Object.assign({ tiers: [1] }, so), tick);
  const lids = lidWall(C, { rows: 9, q0: 1.0, q1: D - SH - 1.0 });
  if (tick) await tick();
  return { C, P, side0, side1, lids, cu0, cu1, cq0, cq1, desksU0, startU, f0, f1, f2 };
}

// The shelves: uprights every 1.2 m, five boards, a numbered tag on every bay, and a different kind of thing in each run.
const KINDS = ['ladders', 'pots', 'tables', 'lamps', 'blankets', 'books', 'sewing', 'toys'];
async function shelves(X, tick) {
  const { C, P } = X, { g, s, W, D } = C, q1 = D - T, q0 = q1 - SH, H = 3.0, boards = [0.08, 0.68, 1.28, 1.88, 2.48];
  const skip = [[P.pass[0] - 0.15, P.pass[1] + 0.15]]; if (P.door !== null) skip.push([P.door - 0.75, P.door + 0.75]);
  const stretches = freeOf(skip, T + 0.05, W - T - 0.05).filter((r) => r[1] - r[0] > 1.0);
  let bay = 0; const bays = [];
  g.mat('wood', shadeHex(CA.umber, 0.92));
  for (const r of stretches) {
    const n = Math.max(1, Math.round((r[1] - r[0]) / 1.2)), bw = (r[1] - r[0]) / n;
    for (let i = 0; i <= n; i++) { const u = r[0] + i * bw; C.box(u - 0.025, 0, q0, u + 0.025, H, q1); }
    for (const y of boards) C.box(r[0], y, q0, r[1], y + 0.03, q1);
    C.box(r[0], H - 0.04, q0 - 0.04, r[1], H, q1);
    for (let i = 0; i < n; i++) bays.push({ u0: r[0] + i * bw, u1: r[0] + (i + 1) * bw, n: ++bay });
    C.solid(r[0], 0, q0, r[1], H, q1);
    s.flush({ tier: 's', cast: true }); if (tick) await tick(); g.mat('wood', shadeHex(CA.umber, 0.92));
  }
  s.flush({ tier: 's', cast: true });
  // the tags: a cream card on the front edge of the second board of every bay
  g.mat('paper', CA.cream); for (const b of bays) { const u = (b.u0 + b.u1) / 2; C.box(u - 0.06, 0.6, q0 - 0.012, u + 0.06, 0.66, q0 - 0.004); } s.flush({ tier: 'd' });
  if (tick) await tick();
  // what is on them: each run of four bays holds one kind
  const r = C.r, put = [];
  for (const b of bays) {
    const kind = KINDS[(Math.floor((b.n - 1) / 4) + C.salt) % KINDS.length], bw = b.u1 - b.u0;
    for (let k = 0; k < 4; k++) {
      const y = boards[k] + 0.03, top = boards[k + 1] - 0.05, um = (b.u0 + b.u1) / 2;
      if (kind === 'books') { let u = b.u0 + 0.06; while (u < b.u1 - 0.08) { const w = r.f(0.045, 0.09), h = r.f(0.2, 0.32); put.push(['paper', GLZ[Math.floor(r.f(0, GLZ.length))], [u, y, q0 + 0.12, u + w, y + h, q0 + 0.36]]); u += w + 0.006; } }
      else if (kind === 'blankets') { for (let j = 0; j < 3; j++) put.push(['felt', [X.f0, X.f1, X.f2, CA.cream][(j + k + b.n) % 4], [b.u0 + 0.08, y + j * 0.11, q0 + 0.08, b.u1 - 0.08, y + j * 0.11 + 0.1, q1 - 0.08]]); }
      else if (kind === 'tables') { for (let j = 0; j < 5; j++) put.push(['wood', shadeHex(CA.umber, 1.2 + (j % 2) * 0.1), [b.u0 + 0.05, y + j * 0.06, q0 + 0.05, b.u1 - 0.05, y + j * 0.06 + 0.045, q1 - 0.05]]); }
      else if (kind === 'sewing') { if (k % 2 === 0) { put.push(['paint', CA.ink, [um - 0.22, y, q0 + 0.12, um + 0.22, y + 0.12, q0 + 0.42]]); put.push(['paint', CA.ink, [um + 0.1, y + 0.12, q0 + 0.2, um + 0.18, y + 0.3, q0 + 0.34]]); put.push(['paint', CA.ink, [um - 0.2, y + 0.26, q0 + 0.22, um + 0.18, y + 0.32, q0 + 0.32]]); } else put.push(['wood', CA.umber, [b.u0 + 0.1, y, q0 + 0.1, b.u1 - 0.1, y + 0.36, q1 - 0.1]]); }
      else if (kind === 'toys') { for (let j = 0; j < 4; j++) { const u = b.u0 + 0.12 + j * (bw - 0.24) / 3, w = r.f(0.1, 0.22); put.push(['paint', [CA.primrose, CA.rose, CA.slate, CA.violet, CA.cream][(j + k) % 5], [u - w / 2, y, q0 + 0.15, u + w / 2, y + r.f(0.1, Math.min(0.4, top - y)), q0 + 0.15 + w]]); } }
      else if (kind === 'lamps') { for (let j = 0; j < 3; j++) { const u = b.u0 + 0.2 + j * (bw - 0.4) / 2; put.push(['cast', CA.bronze, [u - 0.03, y, q0 + 0.27, u + 0.03, y + 0.25, q0 + 0.33]]); put.push(['paper', CA.cream, [u - 0.09, y + 0.22, q0 + 0.21, u + 0.09, y + 0.36, q0 + 0.39]]); } }
      else if (kind === 'pots') { if (k < 3) for (let j = 0; j < 2; j++) C.prop('lots-halls.pot', b.u0 + bw * (0.28 + j * 0.44), y, q0 + 0.3, 0, { r: k === 0 ? 0.2 : 0.14, h: k === 0 ? 0.36 : 0.24 }); }
      else if (kind === 'ladders' && k === 0) { for (let j = 0; j < 3; j++) { const u = b.u0 + 0.2 + j * 0.35; put.push(['wood', shadeHex(CA.umber, 1.25), [u, 0.11, q0 + 0.1, u + 0.05, 2.4, q0 + 0.16]]); put.push(['wood', shadeHex(CA.umber, 1.25), [u, 0.11, q1 - 0.16, u + 0.05, 2.4, q1 - 0.1]]); for (let yy = 0.35; yy < 2.4; yy += 0.3) put.push(['wood', shadeHex(CA.umber, 1.1), [u + 0.01, yy, q0 + 0.16, u + 0.04, yy + 0.03, q1 - 0.16]]); } }
    }
  }
  const byMat = new Map(); for (const p of put) { const k = p[0] + '|' + p[1]; if (!byMat.has(k)) byMat.set(k, []); byMat.get(k).push(p[2]); }
  let nb = 0; for (const [k, list] of byMat) { const [m, tint] = k.split('|'); g.mat(m, tint); for (const b of list) C.box(b[0], b[1], b[2], b[3], b[4], b[5]); s.flush({ tier: 'd' }); nb += list.length; if (nb > 400 && tick) { nb = 0; await tick(); } }
  X.bays = bays;
  if (tick) await tick();
}

// The loans counter, the six copy desks, the lamps, the three signs.
async function dress(X, tick) {
  const { C, P, cu0, cu1, cq0, cq1, desksU0 } = X, { L, g, s, W, D } = C, qm = 6.9;
  // the counter: a body in slate, a pewter top, the stamp, the card box, the keeper's hand bell, the day's ledger
  C.block(cu0, 0, cq0, cu1, 0.98, cq1, 'wood', CA.slate, { bevel: 0.01 });
  g.mat('brushed', CA.pewter, { rough: 0.3 }); C.box(cu0 - 0.03, 0.98, cq0 - 0.05, cu1 + 0.03, 1.02, cq1 + 0.02, { bevel: 0.006 });
  g.mat('wood', CA.umber); C.box(cu0 + 0.3, 1.02, cq0 + 0.15, cu0 + 0.62, 1.12, cq0 + 0.4); C.box(cu1 - 0.9, 1.02, cq0 + 0.08, cu1 - 0.45, 1.05, cq0 + 0.4);
  g.mat('paper', CA.cream); C.box(cu1 - 0.88, 1.05, cq0 + 0.1, cu1 - 0.47, 1.056, cq0 + 0.38);
  g.mat('cast', CA.bronze, { rough: -0.25 }); C.cyl(cu0 + 1.2, 1.02, cq0 + 0.25, 0.04, 0.06, { segs: 8 }); C.cyl(cu0 + 1.2, 1.08, cq0 + 0.25, 0.012, 0.09, { segs: 5 }); C.cyl(cu0 + 1.6, 1.02, cq0 + 0.25, 0.022, 0.07, { segs: 6 });
  s.flush({ tier: 's', cast: true });
  C.spot('counter', (cu0 + cu1) / 2, 0, cq1 + 0.35, Math.PI, { tags: ['hall', 'stall', 'write'] });
  for (let j = 0; j < 2; j++) C.spot('queue', (cu0 + cu1) / 2 + 0.8 - j * 0.9, 0, cq0 - 0.6 - j * 0.1, 0, { tags: ['hall', 'pass'] });
  // the six copy desks: slanted tops, a stool and a lamp each, two rows of three facing the court end
  const du = [desksU0 + 1.0, desksU0 + 3.0], dq = [2.6, 6.75, 10.9];
  X.desks = [];
  for (let i = 0; i < 6; i++) {
    const u = du[i % 2], q = dq[Math.floor(i / 2)] + (i % 2 ? 0.4 : -0.4);
    g.mat('wood', shadeHex(CA.umber, 1.15));
    for (const e of [-0.5, 0.5]) { C.box(u - 0.04, 0, q + e - 0.03, u + 0.04, 0.74, q + e + 0.03); C.box(u + 0.36, 0, q + e - 0.03, u + 0.44, 0.92, q + e + 0.03); }
    C.sheet([u - 0.06, 0.76, q - 0.56], [u + 0.48, 0.96, q - 0.56], [u + 0.48, 0.96, q + 0.56], [u - 0.06, 0.76, q + 0.56], { nu: 1, nv: 1 });
    C.box(u + 0.4, 0.96, q - 0.56, u + 0.56, 0.99, q + 0.56);
    s.flush({ tier: 's', cast: true }); C.solid(u - 0.06, 0, q - 0.56, u + 0.56, 0.96, q + 0.56);
    g.mat('paper', i % 3 === 1 ? CA.primrose : CA.cream); C.sheet([u + 0.02, 0.795, q - 0.2], [u + 0.36, 0.925, q - 0.2], [u + 0.36, 0.925, q + 0.2], [u + 0.02, 0.795, q + 0.2], { nu: 1, nv: 1 }); s.flush({ tier: 'd' });
    C.prop('lots-halls.tablelamp', u + 0.48, 0.99, q + 0.38, 0, { shade: CA.primrose });
    C.prop('lots-halls.stool', u - 0.42, 0, q, 0, { h: 0.6, wood: CA.umber });
    const tags = i === 0 ? ['hall', 'write'] : i < 3 ? ['hall', 'read', 'focus'] : ['hall', 'read', 'kids'];
    C.spot('sit', u - 0.42, 0.6, q, -C.aU, { tags });
    X.desks.push({ u: u - 0.42, q, a: -C.aU, y: 0.15, standU: u - 1.0, standQ: q });
  }
  C.light(desksU0 + 2.0, 2.4, 6.75, { K: 3600, power: 1.2, range: 6.5, type: 'point' });
  if (tick) await tick();
  // lamps: pendants in primrose over the stalls, tube lights down the middle and along the shelves
  for (const rn of X.side0) for (let u = rn[0] + 1.2; u < rn[1] - 0.4; u += 3.1) for (const t of [0, 1]) { const tq = t ? ST.fTable : ST.bTable; C.prop('lots-halls.pendant', u + t * 1.24, CH, C.q(0, (tq[0] + tq[1]) / 2), 0, { drop: 0.85, shade: CA.primrose }); }
  for (const rn of X.side1) for (let u = rn[0] + 1.2; u < rn[1] - 0.4; u += 3.72) C.prop('lots-halls.pendant', u, CH, C.q(1, (ST.fTable[0] + ST.fTable[1]) / 2), 0, { drop: 0.85, shade: CA.primrose });
  const segs = []; { const len = desksU0 - 1.5, n = Math.max(1, Math.ceil(len / 16)); for (let i = 0; i < n; i++) segs.push([1.5 + i * len / n, 1.5 + (i + 1) * len / n]); }
  for (const sg of segs) C.light(sg[0] + 0.6, 2.5, qm, { to: [sg[1] - 0.6, 2.5, qm], type: 'tube', K: 3300, power: 1.8, range: 7.5, radius: 1.0 });
  L.ambient(0, 0, 0, W, CH, D, { sky: '#f2ead8', ground: '#8a7a64', power: 0.18, lamp: true, soft: 3 });
  // the signs: the lending board over the counter, the counter's rule at the hatches, the late list on the shelf end
  const out = 900 + (C.lot.seed % 600), due = 30 + ((C.lot.seed >>> 3) % 60), late = 3 + ((C.lot.seed >>> 6) % 14), lidsHome = Math.min(400, 388 + ((C.lot.seed >>> 9) % 13));
  X.board = { out, due, late, lidsHome };
  C.sign({ kind: 'board', title: 'The lending board', lines: C.F(LEND_BOARD, { out: fmt(out), due: String(due), late: String(late), lids: String(lidsHome) }).split(' · '), palette: [CA.board, CA.cream, CA.primrose] }, (cu0 + cu1) / 2, 2.35, D - T - SH - 0.02, -1, { w: 1.5, h: 0.9 });
  C.sign({ kind: 'plate', text: 'Lids to the left hatch, loans to the right', lines: ['Pots count as loans until they are washed'] }, (P.pass[1] + cu0) / 2, 1.5, D - T - SH - 0.03, -1, { w: 1.0, h: 0.24 });
  X.lateWho = [THINGS[C.lot.seed % THINGS.length], C.given(91), TERRACES[(C.lot.seed >>> 2) % TERRACES.length]];
  X.lateU = desksU0 - 0.9; C.sign({ kind: 'notice', title: 'Overdue, and named with love', lines: ['One ' + X.lateWho[0] + ', ' + X.lateWho[1] + ',', X.lateWho[2] + ' terrace.'] }, X.lateU, 1.55, D - T - SH - 0.02, -1, { w: 0.5, h: 0.62 });
  if (tick) await tick();
}

// Eat at the left hatch, borrow at the right, the forty-hands sheet, the late list, the copy desks, the lid wall; and at
// Treacleloft, the lid you may knock off the table.
function uses(X) {
  const { C, P, cu0, cu1, cq0, lids } = X, { s, D, W, info, lot } = C, F = C.F, pk = C.pick, key = 'hall:' + info.key;
  const dorota = /^Dorota/.test(info.cook), home = info.key === '0:0:3' || dorota;
  const sit = seating(C, C.seats.concat(X.desks), {});
  for (const st of C.seats) st.standQ = st.side ? 8.3 : 5.4;
  const guestSeat = () => sit.pick((st) => (st.side === 0 ? 0 : 4) + Math.abs(st.u - P.pc) * 0.35 + (st.tier === 0 ? 0 : 0.8) + (st.y > 0.1 && st.y < 0.2 ? 99 : 0));
  // the left hatch: supper
  C.interact({ u: P.pc, q: D - 1.25, y: 1.15, radius: 1.8, kind: 'talk', prompt: 'Ask at the pass', onUse: async (gm) => {
    const eaten = gm.flags[key];
    const lines = dorota ? (eaten ? [pk(43 + (gm.flags.halls_eaten || 0), DOROTA_AGAIN)] : DOROTA.slice(0, 4)) : (eaten ? [pk(41, AGAIN)] : [F(pk(11, ASK.lending)), pk(13, GUEST)]);
    await say(gm, C.V.first, lines);
    eatAt(gm, C, 'You lift the lid at ' + info.hall + ', ' + info.name + '.');
    custom(gm, 'Guest-right'); custom(gm, 'Lids');
    if (dorota && !gm.flags['carillon-thanks']) { gm.flags['carillon-thanks'] = true; signs(gm); if (gm.ui) gm.ui.toast('You can sign EAT and THANK YOU.', { kind: 'gain', dur: 5 }); }
    const st = guestSeat(); if (st) sit.sitAt(gm, st);
  } });
  // the right hatch: borrow something, or bring it back; the forty-hands sheet
  C.interact({ u: (cu0 + cu1) / 2, q: cq0 - 0.55, y: 1.15, radius: 1.7, kind: 'talk', prompt: 'Ask at the loans counter', onUse: async (gm) => {
    const keeper = C.given(95);
    if (gm.audio) C.sfx(gm, 'paper', (cu0 + cu1) / 2, 1.05, cq0 + 0.2, { vol: 0.35 });
    const opts = [];
    if (gm.inv && !gm.inv.has('forty-sheet')) opts.push({ label: 'The forty hands', sub: 'the sheet guests are lent', value: 'forty' });
    if (gm.inv && gm.inv.has('forty-sheet')) opts.push({ label: 'Bring back the forty hands', sub: 'when they are in your hands', value: 'back' });
    const lent = gm.flags['carillon-lent'] || null;
    if (lent) opts.push({ label: 'Bring back the ' + lent, value: 'return' });
    else for (const l of LOANS.slice(0, 4).concat(LOANS[4 + (lot.seed % 3)])) opts.push({ label: l[1], sub: l[2], value: 'l:' + l[0] });
    opts.push({ label: 'Just looking', value: '' });
    const v = await choose(gm, keeper + ', the keeper', 'Card, please. What will it be?', opts);
    if (!v) return;
    if (gm.audio) C.sfx(gm, 'clunk', cu0 + 0.45, 1.05, cq0 + 0.27, { vol: 0.4 });          // the stamp
    if (v === 'forty') { await say(gm, keeper, [FORTY, 'Stamped. Back by Sunday, or when they are in your hands. Whichever is sooner, which is never.']); gm.inv.give('forty-sheet'); custom(gm, 'The forty hands'); custom(gm, 'Lent things come back'); return; }
    if (v === 'back') { const k = await choose(gm, keeper, 'Are they in your hands?', [{ label: 'Yes', value: 'y' }, { label: 'Not yet', value: '' }]); if (k) { gm.inv.take('forty-sheet'); await say(gm, keeper, ['Show me THANK YOU, then. Good. Back on the shelf it goes, for the next guest.']); custom(gm, 'Lent things come back'); } return; }
    if (v === 'return') { gm.flags['carillon-lent'] = null; await say(gm, keeper, ['Back, and before Sunday. The board goes down by one. You would be surprised how much that pleases everybody.']); custom(gm, 'Lent things come back'); return; }
    const l = LOANS.find((x) => 'l:' + x[0] === v); if (!l) return;
    gm.flags['carillon-lent'] = l[1].replace(/^(A|An|The) /, '').toLowerCase();
    await say(gm, keeper, [pk(97, LENT), l[2]]);
    custom(gm, 'Lent things come back'); custom(gm, 'Nobody is selling');
  } });
  // the board, the late list, the shelves, the copy desks, the lid wall
  C.interact({ u: (cu0 + cu1) / 2 + 2.2, q: cq0 - 0.6, y: 2.0, radius: 1.6, prompt: 'Read the lending board', onUse: (gm) => say(gm, 'The lending board', [C.F(LEND_BOARD, { out: fmt(X.board.out), due: String(X.board.due), late: String(X.board.late), lids: String(X.board.lidsHome) }), 'About 1,800 things on these shelves at three kilograms or so, five tonnes and more. New, that is 135 MWh of things that nobody in the block has to own.', LEND_RULE]) });
  C.interact({ u: X.lateU, q: D - T - SH - 0.9, y: 1.5, radius: 1.4, prompt: 'Read the late list', onUse: (gm) => say(gm, 'The late list', [F(LATE[0], { thing: X.lateWho[0], who: X.lateWho[1], terrace: X.lateWho[2] }), LATE[1]]) });
  const b = X.bays[(lot.seed >>> 2) % X.bays.length];
  C.interact({ u: (b.u0 + b.u1) / 2, q: D - T - SH - 0.7, y: 1.3, radius: 1.5, prompt: 'Look at the shelves', onUse: (gm) => say(gm, 'The shelves', ['Every thing on a numbered tag, every tag in the keeper’s book. Bay ' + b.n + ': ' + pk(b.n, ['two step ladders and a note: "the tall one is out to the Fiadh naming"', 'the big pots, nested, the biggest out till Friday as usual', 'blankets mended in four places and warm in all of them', 'folding tables for namings, ten seats each', 'hand lamps on a rail, charged, a tag on each', 'toys too big for the toy library: a rocking horse, a spinball net, a theatre with felt curtains']) + '.']) });
  C.interact({ u: X.desksU0 + 2.0, q: 6.75, y: 1.0, radius: 2.2, wide: true, prompt: 'Look at the copy desks', onUse: (gm) => { const i = (lot.seed >>> 5) % COPY.length; return say(gm, 'The copy desks', [COPY[i], COPY[(i + 1) % COPY.length]]); } });
  C.interact({ u: T + 0.9, q: D / 2 - 0.4, y: 1.6, radius: 2.4, wide: true, prompt: 'Count the lids', onUse: async (gm) => {
    if (gm.audio) gm.sfx('lid-down', { vol: 0.4 });
    await say(gm, 'The lid wall', [F(LIDS[0], { pegs: fmt(lids.pegs) }), F(LIDS[1], { home: fmt(lids.home) })]);
    custom(gm, 'Lids home'); custom(gm, 'Lids');
  } });
  // Treacleloft: a cup knocked off a 0.75 m table lands back towards anti
  if (home) {
    const st = C.seats.find((x) => x.side === 0 && x.tier === 1 && Math.abs(x.u - P.pc) < 6) || C.seats[0];
    if (st) C.interact({ u: st.u, q: st.q + 0.62, y: 0.9, radius: 1.1, prompt: 'Knock your lid off. Gently.', onUse: async (gm) => {
      if (gm.audio) { C.sfx(gm, 'lid-down', st.u, 0.3, st.q + 0.62, { vol: 0.5 }); C.sfx(gm, 'clunk', st.u, 0.1, st.q + 0.62, { vol: 0.3, delay: 0.35 }); }
      await say(gm, 'Your lid', ['It drops off the edge of the table and lands a finger’s width short of where you would have sworn it would, back towards anti.', 'A child across the stall nods, unimpressed: “1.1 centimetres at deck sixteen. The floor runs on while it falls. Everybody knows that.”']);
      find(gm, 'cup-lands-back');
    } });
  }
  return { sit, home };
}

// The counter's stamp and paper, lids at the hatch, children at the desks in the afternoon; a murmur by the hour.
function sound(X, U) {
  const { C, P, cu0, cu1, cq0, desksU0 } = X, { s, D } = C;
  const mur = C.loop('murmur', (desksU0 + 2) / 2, 1.2, 4.0, { vol: 0.3, radius: 30, param: 0.5 });
  const kit = C.loop('kitchen', P.pc, 1.2, D - 1.0, { vol: 0.15, radius: 9 });
  const kids = C.loop('kids', desksU0 + 2.0, 1.0, 6.75, { vol: 0, radius: 10 });
  let acc = 2, tt = 0, next = 8;
  s.every((dt, gm) => {
    tt += dt; acc += dt; if (acc < 1) return; acc = 0;
    const hr = gm && gm.clock ? gm.clock.hours : 13, meal = (hr >= 12 && hr < 14) || (hr >= 18 && hr < 20.5), late = hr >= 21 || hr < 6, school = hr >= 15.5 && hr < 18.5;
    if (mur && mur.set) mur.set({ vol: late ? 0.05 : meal ? 0.5 : 0.26, param: late ? 0.05 : meal ? 0.8 : 0.35 });
    if (kit && kit.set) kit.set({ vol: late ? 0.03 : 0.15 });
    if (kids && kids.set) kids.set({ vol: school ? 0.2 : 0 });
    if (late || !inHall(gm, C)) return;
    if (--next <= 0) {
      next = 5 + Math.floor((tt * 7) % 6);
      const k = Math.floor(tt) % 5;
      if (k === 0 || k === 3) C.sfx(gm, 'clunk', cu0 + 0.45, 1.05, cq0 + 0.27, { vol: 0.25 });                        // the stamp
      else if (k === 1) C.sfx(gm, 'paper', (cu0 + cu1) / 2, 1.05, cq0 + 0.2, { vol: 0.22 });
      else if (k === 2) C.sfx(gm, Math.floor(tt) % 2 ? 'lid-up' : 'lid-down', P.pc, 1.0, D - 0.5, { vol: 0.25 });
      else if (hr > 9 && hr < 20 && Math.floor(tt) % 3 === 0) bellAt(gm, C, cu0 + 1.6, 1.1, cq0 + 0.25, 84, { size: 'hand', vol: 0.18 });
    }
  });
  void U;
}

async function build(s, lot, plan, game, tick) {
  const T0 = performance.now(), log = game.params && game.params.citylog, tris0 = log ? trisOf(s) : 0;
  let work = 0, worst = 0, mark = performance.now();
  const tk = async () => { const d = performance.now() - mark; work += d; worst = Math.max(worst, d); if (tick) await tick(); mark = performance.now(); };
  const X = await buildLending(s, lot, plan, game, tk);
  await shelves(X, tk);
  await dress(X, tk);
  const U = uses(X); sound(X, U);
  const { C } = X, info = C.info;
  testHook(C, { pc: X.P.pc, mq: 6.9, desksU0: X.desksU0, cu0: X.cu0 });
  s.zoneBox({ id: lot.id, place: 'carillon-hall-lending', box: [lot.x0, -0.5, lot.z0, lot.x1, FH, lot.z1], name: info.hall, sub: 'a lending hall · ' + info.name,
    ambience: 'hall', reverb: 'room', cell: info.key, env: { exposure: 1.0, autoKey: 0.16, warmth: 0.3, bloom: 0.06 } });
  if (log) console.log('[carillon] ' + lot.id + ' lending W ' + C.W.toFixed(1) + ' ' + Math.round(trisOf(s) - tris0) + ' tris, ' + C.lights + ' lights, ' + C.seats.length + ' seats, ' + X.bays.length + ' bays, ' + (U.home ? 'home, ' : '') + (work + performance.now() - mark).toFixed(0) + ' ms work (worst slice ' + Math.max(worst, performance.now() - mark).toFixed(1) + ') over ' + (performance.now() - T0).toFixed(0) + ' ms');
}

registerLot('centre.lending', build);

export const place = { id: 'carillon-lots-centre-lending', name: 'Carillon: the lending hall', order: 2, always: true, build() {} };
