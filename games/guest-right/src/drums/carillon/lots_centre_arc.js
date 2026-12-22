// centre.arc: the arc hall of the hand quarters (content/drums/carillon.md, section 5). A U of tables, the arms 5.5 m
// apart, joined by a curved table at the far end and open to the court end. Diners sit on the outside only, facing in,
// so that every face can be seen; servers work inside the U. Lamps low and cool, a slate every eighth seat, a lamp by
// the pass that flashes when food is up. No music and no bell: chairs, cups, laughter. Signed lines are shown, not voiced.
import { registerLot, say } from '../../city/lots.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { centre, shell, passPlan, passAndKitchen, slate, eatAt, custom, CA, T, FH, CH, GLZ, seating, inHall, choose, trisOf, testHook, wrap, signs } from './lots_centre_kit.js';
import { AGAIN, ARC_ASK, ARC_BOARD, ARC_CARD, ARC_SAID, ARC_SIGNED, ARC_SLATE, GUEST } from './lots_centre_words.js';

const HW = 2.75, TD = 0.75, CHAIR = 0.5;          // half the inner width, the table's depth, the chair's set-back

async function buildArc(s, lot, plan, game, tick) {
  const C = centre(s, lot, plan, game), { L, g, W, D, info } = C, qc = D / 2;
  const P = passPlan(C, 3.0) || { pc: Math.min(W - 10, 30), pass: [Math.min(W - 10, 30) - 1.5, Math.min(W - 10, 30) + 1.5], door: null, back: [] };
  const uA = T + 2.6, R1 = HW + TD, uE = W - T - 1.5 - CHAIR - R1 - 0.1;
  const qa0 = qc - R1, qa1 = qc - HW, qb0 = qc + HW, qb1 = qc + R1;        // the two arms' table edges
  const wall = mixHex(C.pal.wall, CA.glove, 0.35);
  shell(C, { back: P.back, wall, ceil: CA.oatmeal, baffle: shadeHex(CA.oatmeal, 0.85), sub: 'sit where you can see the far end',
    dado: { h: 1.0, mat: 'wood', tint: shadeHex(CA.umber, 1.15) }, floor: ['wood', '#9a8a74'] });
  if (tick) await tick();
  if (C.k) await passAndKitchen(C, P, { enamel: CA.slate, tile: CA.glove, kdado: CA.pewter, kfloor: '#6a7078' }, tick);
  else { C.block(P.pass[0], 0, D - 0.75, P.pass[1], 0.94, D - T, 'wood', CA.umber, { bevel: 0.01 }); C.spot('counter', P.pc, 0, D - 0.4, Math.PI, { tags: ['hall', 'cook', 'pass'] }); }
  // the arms: the court-side arm whole, the inner arm broken where the servers cross to the pass
  const top = '#b8a688', body = shadeHex(CA.umber, 1.05);
  const armRuns = [[0, [[uA, uE]]], [1, [[uA, P.pc - 1.3], [P.pc + 1.3, uE]].filter((r) => r[1] - r[0] > 1.2)]];
  for (const [arm, rs] of armRuns) for (const r of rs) {
    const q0 = arm ? qb0 : qa0, q1 = arm ? qb1 : qa1;
    g.mat('wood', top, { rough: -0.1 }); C.box(r[0], 0.72, q0, r[1], 0.76, q1, { bevel: 0.01 });
    g.mat('wood', body); C.box(r[0], 0.1, arm ? q0 + 0.02 : q1 - 0.06, r[1], 0.72, arm ? q0 + 0.06 : q1 - 0.02);
    for (let u = r[0] + 0.15; u < r[1]; u += Math.max(1.2, (r[1] - r[0] - 0.3) / Math.max(1, Math.round((r[1] - r[0]) / 2.4)))) C.box(u - 0.04, 0, q0 + 0.1, u + 0.04, 0.72, q1 - 0.1);
    s.flush({ tier: 's', cast: true }); C.solid(r[0], 0, q0, r[1], 0.76, q1);
  }
  // the curve: ten pieces round the far end
  const N = 10, seg = (i) => -Math.PI / 2 + Math.PI * i / N, at = (r, th) => [C.u2p(uE + r * Math.cos(th)), qc + r * Math.sin(th)];
  for (let i = 0; i < N; i++) {
    const a0 = seg(i), a1 = seg(i + 1), poly = [at(HW, a0), at(R1, a0), at(R1, a1), at(HW, a1)];
    g.mat('wood', top, { rough: -0.1 }); L.prism(poly, 0.72, 0.76);
    g.mat('wood', body); L.prism([at(HW, a0), at(HW + 0.06, a0), at(HW + 0.06, a1), at(HW, a1)], 0.1, 0.72);
    const m = (a0 + a1) / 2, c = at(HW + TD / 2, m); L.box(c[0] - 0.04, 0, c[1] - 0.04, c[0] + 0.04, 0.72, c[1] + 0.04);
  }
  s.flush({ tier: 's', cast: true });
  for (let i = 0; i < N; i++) { const m = seg(i + 0.5), c = at(HW + TD / 2, m); L.solid(c[0] - 0.35, 0, c[1] - 0.35, c[0] + 0.35, 0.76, c[1] + 0.35); }
  if (tick) await tick();
  // chairs on the outside only, a seat every 0.62 m, facing in; a laid place at most; a slate every eighth seat
  const seats = [], chairs = [];
  const add = (u, q, a) => { chairs.push({ u, q, a }); };
  for (const [arm, rs] of armRuns) for (const r of rs) { const n = Math.floor((r[1] - r[0] - 0.1) / 0.62); for (let i = 0; i < n; i++) add(r[0] + (i + 0.5) * (r[1] - r[0]) / n, arm ? qb1 + CHAIR : qa0 - CHAIR, arm ? Math.PI : 0); }
  const Rc = R1 + CHAIR, nc = Math.floor(Math.PI * Rc / 0.62);
  for (let i = 0; i < nc; i++) { const th = -Math.PI / 2 + Math.PI * (i + 0.5) / nc; add(uE + Rc * Math.cos(th), qc + Rc * Math.sin(th), Math.atan2(-Math.cos(th) * C.dir, -Math.sin(th))); }
  let k = 0;
  for (const ch of chairs) {
    const a = ch.a, fx = Math.sin(a), fq = Math.cos(a), du = fx * C.dir;          // the way the diner faces, in (u, q)
    C.prop('lots-halls.chair', ch.u, 0, ch.q, a, { wood: CA.umber });
    const spot = C.spot('sit', ch.u, 0.45, ch.q, a, { tags: ['hall', 'eat', 'table'] });
    seats.push({ u: ch.u, q: ch.q, a, y: 0, spot, standU: ch.u - du * 0.7, standQ: ch.q - fq * 0.7 });
    const tu = ch.u + du * (CHAIR + 0.3), tq = ch.q + fq * (CHAIR + 0.3);
    if (k % 8 === 4) { g.mat('slate', CA.board); C.box(tu - 0.13, 0.76, tq - 0.13, tu + 0.13, 0.775, tq + 0.13); g.mat('paint', CA.glove); C.box(tu + 0.1, 0.775, tq - 0.1, tu + 0.12, 0.785, tq - 0.02); }
    else if ((k * 5 + C.salt) % 9 < 5) C.prop('lots-halls.place', tu, 0.76, tq, a + Math.PI, { mat: CA.glove, glaze: CA.cream, lid: GLZ[(k + C.salt) % GLZ.length] });
    if (k % 12 === 6) C.prop('lots-halls.jug', tu + fq * 0.3, 0.76, tq - du * 0.3, 0, { glaze: CA.glove });
    k++; if (k % 20 === 0 && tick) await tick();
  }
  s.flush({ tier: 'd' });
  // servers inside the U
  for (let u = uA + 3; u < uE - 1; u += 7.5) C.spot('work', u, 0, qc + ((u / 7.5) % 2 > 1 ? 1.2 : -1.2), (u / 7.5) % 2 > 1 ? 0 : Math.PI, { tags: ['hall', 'serve'] });
  if (tick) await tick();
  return { C, P, seats, uA, uE, qc, R1 };
}

// Lamps low and cool over the tables, the pass lamp that flashes, the three small signs.
function dress(X) {
  const { C, P, uA, uE, qc, R1 } = X, { L, g, s, W, D } = C;
  // a pendant low over the table every 2.5 m, at 2 m, pewter shades; tube lights along each arm and one over the curve
  for (const arm of [0, 1]) for (let u = uA + 1.0; u < uE; u += 2.5) { if (arm && Math.abs(u - P.pc) < 1.4) continue; C.prop('lots-halls.pendant', u, CH, arm ? qc + HW + TD / 2 : qc - HW - TD / 2, 0, { drop: 1.2, shade: CA.pewter }); }
  for (let i = 0; i < 7; i++) { const th = -Math.PI / 2 + Math.PI * (i + 0.5) / 7; C.prop('lots-halls.pendant', uE + (HW + TD / 2) * Math.cos(th), CH, qc + (HW + TD / 2) * Math.sin(th), 0, { drop: 1.2, shade: CA.pewter }); }
  const len = uE - uA, n = Math.max(1, Math.ceil(len / 20)), sl = len / n;
  for (const q of [qc - HW - 0.4, qc + HW + 0.4]) for (let i = 0; i < n; i++) C.light(uA + i * sl + 0.5, 2.2, q, { to: [uA + (i + 1) * sl - 0.5, 2.2, q], type: 'tube', K: 4000, power: 1.3, range: 5.5, radius: 0.6 });
  C.light(uE + 1.2, 2.2, qc, { K: 4000, power: 1.4, range: 6, type: 'point' });
  L.ambient(0, 0, 0, W, CH, D, { sky: '#eef0f2', ground: '#8a8478', power: 0.16, lamp: true, soft: 3 });
  // the pass lamp: an amber globe in a bronze cage on a bracket, and the light that flashes when food is up
  const lu = P.pass[0] - 0.55;
  g.mat('cast', CA.bronze, { rough: -0.2 }); C.box(lu - 0.03, 2.0, D - T - 0.25, lu + 0.03, 2.04, D - T); s.flush({ tier: 's' });
  g.mat('diffuser', '#ffb860', { emissive: 2.0, lamp: true }); C.L.ball(C.u2p(lu), 1.92, D - T - 0.22, 0.09, 0.09, 0.09, { segs: 10, rings: 6 }); s.flush({ tier: 's' });
  X.flash = C.light(lu, 1.85, D - T - 0.4, { color: '#ffb060', power: 0.01, range: 9, type: 'point', lamp: false });
  X.flashBase = X.flash && X.flash.color ? [1, 0.62, 0.3] : null;
  // the board on the near end wall, the slate at the open end, the interpreter's card by the pass
  C.signU({ kind: 'board', title: 'Sit where you can see the far end', lines: ['Wave to be served.', 'Do not stand in the middle.'], palette: [CA.board, CA.glove, CA.violet] }, T + 0.04, 1.7, qc - HW - 2.0 < 1.2 ? 1.6 : qc - HW - 1.6, 1, { w: 1.3, h: 0.8 });
  slate(C, uA - 0.9, qc, 1, ['Hello. I am deaf.', 'Write, or point, or learn one sign: THANK YOU (a flat hand from the chin).'], true);
  C.sign({ kind: 'plate', text: 'The interpreter, Tuesdays 18:30', lines: ['Free. Sit by me.'] }, P.pass[1] + 0.7, 1.55, D - T - 0.03, -1, { w: 0.8, h: 0.22 });
  void R1;
}

// What a guest can do: wave to be served, read the slate and learn a sign, read the board and the card.
function uses(X) {
  const { C, P, seats, uA, uE, qc } = X, { s, D, W, info } = C, F = C.F, pk = C.pick, key = 'hall:' + info.key;
  const sit = seating(C, seats, { onSit: async (gm) => { if (!gm.flags['carillon-arc-sat']) { gm.flags['carillon-arc-sat'] = true; await say(gm, 'Across the U', ['Every face in the hall is turned in, and every one of them can see you. Somebody across the gap catches your eye, smiles, and makes a small flat-handed wave: hello.']); } } });
  const guestSeat = () => sit.pick((st) => Math.abs(st.u - (uA + uE) / 2) * 0.2 + (st.q > qc ? 0 : 0.5));
  const serve = async (gm) => {
    const eaten = gm.flags[key];
    X.flashFor(4.5);
    if (gm.audio) { C.sfx(gm, 'plate', P.pc, 1.0, D - 0.6, { vol: 0.35 }); C.sfx(gm, 'cutlery', P.pc, 1.0, D - 0.6, { vol: 0.3, delay: 0.4 }); }
    await say(gm, C.V.first + ', signing, and writing it on the slate for you', eaten ? [pk(41, AGAIN)] : [F(pk(17, ARC_ASK)), pk(13, GUEST)]);
    eatAt(gm, C, 'The lamp by the pass flashes and a bowl comes down the U to you at ' + info.hall + ', ' + info.name + '.');
    custom(gm, 'Guest-right'); custom(gm, 'Lids');
  };
  // seated: wave
  s.interact({ radius: 1.2, priority: 0.9, prompt: 'Wave to be served', wide: true, enabled: (gm) => sit.isSeated(gm),
    pos: (gm) => { const st = sit.seated; if (!st) return null; const c = C.L.P(C.u2p(st.u + Math.sin(st.a) * C.dir * 0.8), st.q + Math.cos(st.a) * 0.8); return [c[0], 0.9, c[1]]; },
    onUse: (gm) => serve(gm) });
  // at the pass: you are shown to a seat and served
  C.interact({ u: P.pc, q: D - 1.4, y: 1.15, radius: 2.0, kind: 'talk', prompt: 'Ask at the pass', onUse: async (gm) => {
    await say(gm, C.V.first, ['(written on a pad, held up) ' + ARC_BOARD, pk(19, ARC_SAID)]);
    const st = guestSeat(); if (st) sit.sitAt(gm, st);
    await serve(gm);
  } });
  // the slate at the open end: learn THANK YOU
  C.interact({ u: uA - 0.9, q: qc, y: 1.2, radius: 1.6, prompt: 'Read the slate', onUse: async (gm) => {
    if (gm.audio) gm.sfx('chalk', { vol: 0.3 });
    await say(gm, 'The slate', [ARC_SLATE]);
    if (gm.flags['carillon-thanks']) return;
    const v = await choose(gm, 'The slate', 'Learn the sign?', [{ label: 'Learn THANK YOU', value: 'y' }, { label: 'Not now', value: '' }]);
    if (v) { gm.flags['carillon-thanks'] = true; signs(gm, ['thank_you']); await say(gm, 'Somebody at the end seat, signing', ['A flat hand, fingertips to the chin, then out and down towards the person you thank. She does it slowly twice, then watches you do it, and nods once: near enough.']); if (gm.ui) gm.ui.toast('You can sign THANK YOU.', { kind: 'gain', dur: 5 }); custom(gm, 'The forty hands'); }
  } });
  C.interact({ u: T + 0.9, q: qc - HW - 1.6, y: 1.6, radius: 1.8, prompt: 'Read the board', onUse: (gm) => say(gm, info.hall, [ARC_BOARD, 'Underneath, smaller: "The bowl is ' + C.V.dish + ' today. ' + C.V.line + '"', 'And smaller still, in pencil: "2.3 kW of lamps, 13.7 kWh a day, 0.005 kWh a head. We counted."']) });
  C.interact({ u: P.pass[1] + 0.7, q: D - 1.0, y: 1.5, radius: 1.4, prompt: 'Read the card', onUse: (gm) => say(gm, 'The interpreter’s card', [ARC_CARD, 'On the back: "Any other night, write on the slates. Somebody will always read it back."']) });
  return { sit };
}

// The room by the hour: a low murmur, chairs and cups and laughter near you, no music, no bell. Stand too long in the
// middle of the U and somebody tells you so, with their hands.
function sound(X, U) {
  const { C, P, uA, uE, qc } = X, { s, D } = C, pk = C.pick;
  const mur = C.loop('murmur', (uA + uE) / 2, 1.1, qc, { vol: 0.2, radius: 28, param: 0.3 });
  const kit = C.loop('kitchen', P.pc, 1.2, D - 1.0, { vol: 0.12, radius: 8 });
  let acc = 2, tt = 0, inMid = 0, nextSfx = 6, told = 0, signedN = 0;
  const SFX = ['cup', 'cutlery', 'clunk', 'laugh', 'cup', 'plate', 'pour'];
  s.every((dt, gm) => {
    tt += dt;
    // the flash: three pulses a second while food is up, and now and then for somebody else's bowl
    if (X.flash && X.flash.color && X.flashBase) {
      const fl = X._ft > 0 ? (Math.sin(tt * 18) > 0 ? 3.2 : 0) : 0; if (X._ft > 0) X._ft -= dt;
      X.flash.color[0] = X.flashBase[0] * fl; X.flash.color[1] = X.flashBase[1] * fl; X.flash.color[2] = X.flashBase[2] * fl;
    }
    acc += dt; if (acc < 1) return; acc = 0;
    const hr = gm && gm.clock ? gm.clock.hours : 13, meal = (hr >= 12 && hr < 14) || (hr >= 18 && hr < 20.5), late = hr >= 23 || hr < 6.5;
    if (mur && mur.set) mur.set({ vol: late ? 0.05 : meal ? 0.3 : 0.18, param: late ? 0.05 : meal ? 0.45 : 0.25 });
    if (kit && kit.set) kit.set({ vol: late ? 0.04 : 0.12 });
    if (!late && meal && Math.floor(tt) % (17 + (C.salt % 9)) === 0) X.flashFor(2.5);
    const w = C.where(gm), inside = inHall(gm, C);
    if (!inside || !w) { inMid = 0; return; }
    nextSfx -= 1;
    if (nextSfx <= 0 && !late && gm.audio) { nextSfx = 3 + ((tt * 7) % 5); const pu = C.p2u(w[0]) + ((tt * 13) % 6) - 3, pq = w[1] + ((tt * 5) % 4) - 2; C.sfx(gm, SFX[Math.floor(tt) % SFX.length], pu, 0.8, pq, { vol: 0.18 }); }
    // standing in the middle of the U
    const u = C.p2u(w[0]), mid = u > uA + 0.5 && u < uE && Math.abs(w[1] - qc) < HW - 0.4 && !U.sit.isSeated(gm);
    inMid = mid ? inMid + 1 : 0;
    if (inMid >= 6 && tt - told > 60 && !gm.busy) { told = tt; inMid = 0; say(gm, 'A server, signing', [pk(23 + signedN++, ARC_SIGNED.slice(0, 1).concat(['Go round. The middle is ours.', 'You are standing in everybody’s view of everybody.']))]); }
    // seated, now and then a signed line across the U
    if (U.sit.isSeated(gm) && !gm.busy && meal && Math.floor(tt) % 45 === 0 && gm.ui) gm.ui.toast('Across the U, signed: ' + ARC_SIGNED[(Math.floor(tt / 45) + C.salt) % ARC_SIGNED.length], { kind: 'info', dur: 6 });
  });
}

async function build(s, lot, plan, game, tick) {
  const T0 = performance.now(), log = game.params && game.params.citylog, tris0 = log ? trisOf(s) : 0;
  let work = 0, worst = 0, mark = performance.now();
  const tk = async () => { const d = performance.now() - mark; work += d; worst = Math.max(worst, d); if (tick) await tick(); mark = performance.now(); };
  const X = await buildArc(s, lot, plan, game, tk);
  dress(X);
  X._ft = 0; X.flashFor = (sec) => { X._ft = Math.max(X._ft, sec); };
  const U = uses(X);
  sound(X, U);
  const { C } = X, info = C.info;
  testHook(C, { pc: X.P.pc, uA: X.uA, uE: X.uE, mq: X.qc });
  s.zoneBox({ id: lot.id, place: 'carillon-hall-arc', box: [lot.x0, -0.5, lot.z0, lot.x1, FH, lot.z1], name: info.hall, sub: 'an arc hall · ' + info.name,
    ambience: 'hall', reverb: 'felt', cell: info.key, env: { exposure: 1.0, autoKey: 0.16, warmth: 0.12, bloom: 0.05 } });
  if (log) console.log('[carillon] ' + lot.id + ' arc W ' + C.W.toFixed(1) + ' ' + Math.round(trisOf(s) - tris0) + ' tris, ' + C.lights + ' lights, ' + X.seats.length + ' seats, ' + (work + performance.now() - mark).toFixed(0) + ' ms work (worst slice ' + Math.max(worst, performance.now() - mark).toFixed(1) + ') over ' + (performance.now() - T0).toFixed(0) + ' ms');
}

registerLot('centre.arc', build);

export const place = { id: 'carillon-lots-centre-arc', name: 'Carillon: the arc hall', order: 2, always: true, build() {} };
