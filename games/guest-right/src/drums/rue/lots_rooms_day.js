// Rue's day room (room.dayroom): a felt-hung dormitory for the people who work by night (content/drums/rue.md, section 5
// Rooms). Bunks two high, each with a curtain and a wake lamp; lockers; the wake slate; the ear-plug tin; the keeper's
// chair. From seven it fills; from nine to three it is full and asleep, curtains drawn, the room dim and hushed (the
// keeper whispers, and three bunks say Shh); at 14:40 the wake lamps come up over twenty minutes; at three the bunks are
// aired and empty; at midnight every bed is made and the curtains are tied back. The player can pay 0.12 and sleep till
// three. The Shifts' day rooms are the street's spare bedroom (plum felt, people in some bunks, by people.shift); the
// Lodgings' are where the Thirds who drew the night sleep (denim felt, chalked names).
import { registerLot, say } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { frameOf, shell } from '../../places/lots_shops_food_kit.js';
import { RUE, where, palOf, pickBy, givenOf, fill, hourOf, within, hhmm, custom, persist, tally, sfxAt, speaker, hush, mover, dimmer, meter } from './lots_shops_kit.js';
import { feltPanels } from './lots_shops_parts.js';
import { DAY_HOURS, DAY_CARD, DAY_KEEPER, DAY_KEEPER_REGION, DAY_NIGHT, WAKE, DAY_BUNK, DAY_SUM, SHH } from './lots_rooms_words.js';
import { ROOM_PROPS } from './lots_rooms_props.js';

const FELT = { shifts: [RUE.plum, '#4a2c48', '#8a5a80'], lodgings: [RUE.denim, '#3e4a62', '#7c88a0'], kitchens: [RUE.deep, '#2e4640', '#6a8a80'] };
const BLANK = { shifts: [RUE.plum, '#8a5a80', RUE.pink, '#4a2c48'], lodgings: [RUE.denim, RUE.flower, '#7c88a0', RUE.leaf], kitchens: [RUE.deep, RUE.leaf, RUE.cream, '#6a8a80'] };

// Where the bunks go: rows along the back wall and back to back down the middle (a wide room), or along both side walls
// (a deep one). Each: { lx, q, ly } with ly the way the open side faces; and the aisle points for the paths.
function bunkPlan(F, doorLx, cap) {
  const iw = F.iw, bq = F.bq, out = [];
  if (2 * iw >= F.D - 1) {
    const n = Math.min(Math.floor((2 * iw - 0.6) / 2.05), 8), x0 = -(n * 2.05) / 2 + 1.02;
    const rows = [[bq - 0.47, Math.PI], [bq - 3.0, 0], [bq - 3.92, Math.PI]];
    if (bq - 3.92 - 0.45 < 3.2) rows.length = 1;
    for (const [q, ly] of rows) for (let i = 0; i < n; i++) out.push({ lx: x0 + i * 2.05, q, ly });
  } else {
    const n = Math.min(Math.floor((bq - 3.0) / 2.05), 6);
    for (const sd of [-1, 1]) for (let i = 0; i < n; i++) out.push({ lx: sd * (iw - 0.47), q: bq - 1.03 - i * 2.05, ly: -sd * Math.PI / 2 });
  }
  return out.slice(0, cap);
}

async function buildDay(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'room.dayroom', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'shifts'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, seed = lot.seed >>> 0, shifts = rid === 'shifts';
  const h0 = hourOf(game), day = within(h0, DAY_HOURS), filling = h0 >= 7 && h0 < 8.5, airing = h0 >= 15 && h0 < 16;
  const felt = FELT[rid] || FELT.lodgings, blank = BLANK[rid] || BLANK.lodgings;
  const keeper = speaker(givenOf(seed, 'keeper', W), rid);
  const SH = shell(s, F, lot, {
    floor: ['planks', shifts ? '#6a5848' : '#8c7258'], wall: '#d8d0c4', wallMat: 'plaster', dado: { h: 0.9, mat: 'planks', tint: '#7a5d42' },
    frame: shifts ? RUE.plum : pal.frame, plinth: pal.plinth, awning: pal.awning, sign: shifts ? [RUE.plum, RUE.white, RUE.pink] : [RUE.navy, RUE.white, RUE.flower], emblem: 'star',
    doorLx: (r.chance(0.5) ? -1 : 1) * (iw - 1.3), beam: '#5a4634', awningOn: false,
    glow: { sky: day ? '#8a6a50' : '#c8c0b4', ground: '#5a4a3c', power: day ? 0.14 : 0.2 },
  });
  const clip = SH.clip, doorLx = SH.doorLx;
  await tick();

  // ---- felt: drapes behind the glass, panels down the walls, a baffle inside the door ----
  F.draw(s, 'deco', (g) => {
    let k = 0;
    for (const [l0, l1] of SH.beds) { g.mat('felt', felt[k % felt.length], { sway: 0.05 }); g.sheet([l0, H - 0.15, 0.3], [l1, H - 0.15, 0.3], [l1, 0.05, 0.34], [l0, 0.05, 0.34], { nu: Math.max(3, Math.round((l1 - l0) * 3)), nv: 2, ripple: 0.04, rippleN: Math.round((l1 - l0) * 4) }); k++; }
    g.mat('cast', '#8b8476'); g.box(-iw, H - 0.16, 0.26, iw, H - 0.13, 0.29, { faces: 'yYzZ' });
  });
  feltPanels(s, F, -1, 1.2, bq, felt, 0.95, H - 0.2);
  feltPanels(s, F, 1, 1.2, bq, [felt[1], felt[0], felt[2]], 0.95, H - 0.2);
  const bfx = doorLx - Math.sign(doorLx) * 0.9, bfq = 1.7;
  F.draw(s, 'deco', (g) => { g.mat('felt', felt[0], { sway: 0.08 }); g.sheet([bfx - 0.9, H - 0.05, bfq], [bfx + 0.9, H - 0.05, bfq], [bfx + 0.9, 0.12, bfq + 0.02], [bfx - 0.9, 0.12, bfq + 0.02], { nu: 6, nv: 3, ripple: 0.05, rippleN: 6 }); g.mat('cast', '#8b8476'); g.box(bfx - 1.0, H - 0.08, bfq - 0.02, bfx + 1.0, H - 0.04, bfq + 0.02); });
  F.solid(s, bfx - 0.9, 0, bfq - 0.04, bfx + 0.9, H - 0.05, bfq + 0.06);
  await tick();

  // ---- the bunks ----
  const ds0 = doorLx > 0 ? 1 : -1;
  const B = bunkPlan(F, doorLx, 18), nB = B.length, frameCol = shifts ? '#4a4048' : '#5c6570';
  const spotBunks = new Set();
  if (shifts && day && !filling) for (let i = 0; i < nB; i += 3) spotBunks.add(i);
  for (let i = 0; i < nB; i++) {
    const b = B[i]; F.prop(s, 'rue.bunk', b.lx, 0, b.q, b.ly, { frame: frameCol, felt: felt[(i + seed) % felt.length], a: blank[(i + seed) % blank.length], b: blank[(i + seed + 2) % blank.length] }, spotBunks.has(i) ? {} : { noSpots: true });
    if (i % 4 === 3) await tick();
  }
  // asleep: curtains drawn and a sleeper under each blanket; early: about two thirds; the wake lamps lit, as a third set
  const toL = (b, x, z) => { const c = Math.cos(b.ly), sn = Math.sin(b.ly); return [b.lx + c * x + sn * z, b.q - sn * x + c * z]; };
  const curtain = (g, b, yy, col, part) => { const a = toL(b, part ? -0.98 : -0.98, 0.5), c = toL(b, part ? -0.25 : 0.98, 0.5); g.mat('felt', col, { sway: 0.06 }); g.sheet([a[0], yy + 0.84, a[1]], [c[0], yy + 0.84, c[1]], [c[0], yy + 0.02, c[1]], [a[0], yy + 0.02, a[1]], { nu: 7, nv: 2, ripple: 0.035, rippleN: 9 }); };
  const hump = (g, b, yy, k) => { const p = toL(b, 0.25 + (k % 3) * 0.05, -0.02), h = toL(b, -0.72, 0.0); g.mat('felt', blank[k % blank.length]); g.ball(p[0], yy + 0.17, p[1], b.ly % Math.PI === 0 ? 0.62 : 0.24, 0.13, b.ly % Math.PI === 0 ? 0.24 : 0.62, { segs: 9, rings: 4, bottom: 0.3 }); g.mat('plain', ['#3a2a20', '#d8c0a0', '#8a6040', '#24221f', '#c8a080'][(k + seed) % 5]); g.ball(h[0], yy + 0.27, h[1], 0.1, 0.09, 0.1, { segs: 7, rings: 4 }); };
  const setA = [], setB = [];
  for (let i = 0; i < nB; i++) for (const lv of [0, 1]) { const k = i * 2 + lv; if (spotBunks.has(i) && lv === 0) continue; if ((k * 7 + seed) % 10 === 0) continue; ((k * 5 + seed) % 3 === 0 ? setB : setA).push([i, lv, k]); }
  const drawSet = (set) => (g) => { for (const [i, lv, k] of set) {
    const b = B[i], yy = lv ? 1.32 : 0.36, part = (k + seed) % 3 === 0; hump(g, b, yy, k); curtain(g, b, yy, felt[(i + lv) % felt.length], part);
    if (!lv) { const f = toL(b, 0.75, 0.72); g.mat('plain', ['#2b2622', '#e8e2d0', '#3a3028', '#6e2c5a'][(k + seed) % 4]); for (const d of [-0.07, 0.07]) { const ff = toL(b, 0.75 + d, 0.72); g.box(ff[0] - 0.05, 0, ff[1] - 0.05, ff[0] + 0.05, 0.09, ff[1] + 0.05); } void f; }
  } };
  const R = Math.max(F.W, D);
  const mA = mover(s, F, 0, 0, 0, drawSet(setA), { radius: R, hidden: !day });
  const mB = mover(s, F, 0, 0, 0, drawSet(setB), { radius: R, hidden: !(day && !filling) });
  const mL = mover(s, F, 0, 0, 0, (g) => { g.mat('diffuser', '#ffe2b0', { emissive: 4 }); for (let i = 0; i < nB; i++) for (const lv of [0, 1]) { const b = B[i], yy = lv ? 1.32 : 0.36, a = toL(b, -0.96, -0.1), c = toL(b, -0.96, 0.1); g.box(Math.min(a[0], c[0]) - 0.003, yy + 0.32, Math.min(a[1], c[1]) - 0.003, Math.max(a[0], c[0]) + 0.003, yy + 0.4, Math.max(a[1], c[1]) + 0.003); } }, { radius: R, hidden: true });
  await tick();

  // ---- the keeper's corner by the door: chair, small table with the ear-plug tin, lamp; lockers at the end ----
  const kx = doorLx + (doorLx > 0 ? -1.9 : 1.9) * (Math.abs(bfx - doorLx) > 0 ? 1 : 1), kq = 2.6;
  F.prop(s, 'chair', kx, 0, kq, doorLx > 0 ? Math.PI / 2 : -Math.PI / 2, { wood: '#6e4e3a', cushion: felt[0] }, { noSpots: true });
  if (day || airing) F.spot(s, 'sit', kx, 0.45, kq, doorLx > 0 ? Math.PI / 2 : -Math.PI / 2, { tags: ['room', 'dayroom', 'keeper'] });
  const tx = kx + (doorLx > 0 ? -0.55 : 0.55);
  F.prop(s, 'table', tx, 0, kq, 0, { round: true, w: 0.45, h: 0.6, wood: '#6e4e3a', legs: 'pedestal' });
  F.draw(s, 'detail', (g) => { g.mat('brushed', '#b8a878', { rough: -0.2 }); g.cyl(tx + 0.08, 0.6, kq, 0.06, 0.05, { segs: 10 }); g.mat('plain', '#e8d870'); for (let i = 0; i < 4; i++) g.ball(tx - 0.06 + i * 0.025, 0.61, kq + 0.08, 0.008, 0.012, 0.008, { segs: 4, rings: 3 }); g.mat('paper', '#ede6d6'); g.box(tx - 0.12, 0.6, kq - 0.14, tx + 0.02, 0.605, kq - 0.04); });
  // a big room: a double run of lockers and two benches in the free floor in front of the bunks
  const frontRow = B.reduce((m, b) => Math.min(m, b.q - (b.ly === Math.PI || b.ly === 0 ? 0.47 : 1.03)), bq);
  if (frontRow - 3.6 > 2.6 && 2 * iw > 9) {
    const lq = (3.4 + frontRow - 1.2) / 2, nl = Math.min(6, Math.floor((2 * iw - 6) / 0.4));
    for (const sgn of [-1, 1]) F.prop(s, 'rue.lockers', -ds0 * 0.5, 0, lq + sgn * 0.23, sgn > 0 ? 0 : Math.PI, { n: nl, body: shifts ? '#4a4048' : '#5c6570', seed: seed + sgn });
    for (const sgn of [-1, 1]) F.prop(s, 'bench', -ds0 * 0.5, 0, lq + sgn * 1.05, 0, { w: +(nl * 0.4 - 0.4).toFixed(1), back: false, wood: '#7a5d42' }, day ? { noSpots: true } : {});
  }
  const lockX = doorLx > 0 ? -iw + 0.24 : iw - 0.24, lockQ = 1.9;
  if (Math.abs(lockX - bfx) > 1.2) F.prop(s, 'rue.lockers', lockX, 0, lockQ + 0.8, doorLx > 0 ? Math.PI / 2 : -Math.PI / 2, { n: 4, body: shifts ? '#4a4048' : '#5c6570', seed });
  // the cards: on the baffle, facing the door, and the wake slate by the keeper
  F.sign(s, { kind: 'notice', title: 'Day room', lines: ['0.12 the half day', 'ear plugs 0.02', 'do not knock', 'do not whisper', 'do not hum'] }, bfx, 1.45, bfq - 0.02, Math.PI, { w: 0.5, h: 0.62 });
  F.sign(s, { kind: 'label', text: day ? 'ASLEEP · 07:00 TO 15:00' : 'BEDS AIRED 15:00 · OPEN 07:00', palette: shifts ? [RUE.plum, RUE.white, RUE.pink] : [RUE.navy, RUE.white, RUE.flower] }, bfx, 2.05, bfq - 0.02, Math.PI, { w: 0.9, h: 0.16, glow: day ? 1.2 : 0.3 });
  const wakes = [WAKE[0]].concat([1, 2, 3].map((k) => WAKE[1 + (seed + k * 3) % (WAKE.length - 1)]));
  const sx = doorLx > 0 ? iw - 0.01 : -iw + 0.01;
  F.sign(s, { kind: 'chalk', title: 'Wake slate', lines: wakes.map((w) => 'Bunk ' + w[0] + '|' + hhmm(w[1]) + ' ' + w[2]) }, sx, 1.55, kq + 0.9, doorLx > 0 ? -Math.PI / 2 : Math.PI / 2, { w: 0.6, h: 0.55 });
  await tick();

  // ---- lamps: the keeper's low lamp; a night light along the aisle; the wake glow ----
  const dim = day ? 0.5 : airing ? 0.85 : 0.55;
  F.lamp(s, 'lantern', kx, 1.5, kq, { tint: '#e8b878', power: day ? 0.7 : 0.8, clip, range: 3.5, drop: H - 1.65 });
  const aq = B.length && 2 * iw >= D - 1 ? bq - 1.75 : D * 0.55;
  F.lamp(s, 'strip', -iw * 0.6, 0.22, aq, { to: [iw * 0.6, 0.22, aq], K: 2400, power: dim * 0.5, clip, range: 4 });
  F.lamp(s, 'globe', 0, H, aq, { drop: 0.5, r: 0.2, K: 2100, power: day ? 0.3 : 1.0, clip, range: Math.max(6, iw * 1.4) });
  const wl = dimmer(F.light(s, 0, 1.0, aq, { color: '#ffd8a0', power: 2.4, range: Math.max(6, iw * 1.4), clip }));
  wl.set(0);
  await tick();

  // ---- people and paths ----
  F.path(s, [[doorLx, -0.7], [doorLx, 1.0], [doorLx + (doorLx > 0 ? -1.0 : 1.0), 2.1], [kx + (doorLx > 0 ? -0.6 : 0.6), aq]], { width: 0.9 });
  F.path(s, [[-iw + 1.0, aq], [iw - 1.0, aq]], { width: 0.9 });

  // ---- what changes by the clock while the player is here ----
  let lastH = -1;
  s.every((dt, gm) => {
    const h = hourOf(gm || game); if (Math.abs(h - lastH) < 1 / 120) return; lastH = h;
    const asleep = within(h, DAY_HOURS), full = asleep && h >= 8.5;
    if (mA) mA.hide(!asleep); if (mB) mB.hide(!full);
    const wk = h >= 14.667 && h < 15 ? (h - 14.667) / 0.333 : 0;
    if (mL) mL.hide(wk <= 0.05); wl.set(wk * wk);
  });
  s.loop('air', F.L(0, D * 0.5)[0], 2.5, F.L(0, D * 0.5)[1], { vol: 0.05, radius: 8 });

  // ---- things to do ----
  const awake = () => !within(hourOf(game), DAY_HOURS);
  const kl = DAY_KEEPER, krl = DAY_KEEPER_REGION[rid] || DAY_KEEPER_REGION.lodgings;
  F.interact(s, kx, 1.3, kq, { radius: 1.3, kind: 'talk', prompt: () => (awake() ? 'Talk to ' + keeper.name : 'Whisper to ' + keeper.name), onUse: async (gm) => {
    const h = hourOf(gm), k = tally(gm, 'rue_dayroom_t', 1);
    if (!awake()) { const ln = hush([kl[(seed + k) % kl.length], krl[(seed + k) % krl.length]]); if (h >= 14.4) ln.push('(whispered) Lamps in ' + Math.max(1, Math.round((14.667 - h) * 60)) + ' minutes. Then the room is yours to look at.'); await say(gm, keeper, ln); if (k % 2 === 1) await say(gm, { name: 'The bunks', colour: '#b0a8c0' }, [SHH]); return; }
    await say(gm, keeper, [h >= 15 && h < 16 ? 'We air them at three. You can smell three o\'clock. Felt and warm wool and the window open.' : pickBy(seed + k, 'kn', DAY_NIGHT), krl[(seed + k + 1) % krl.length], 'It fills at seven. By nine every bunk\'s taken.']);
  } });
  F.interact(s, tx, 0.9, kq, { radius: 1.0, priority: -0.05, prompt: () => (awake() ? 'The ear-plug tin' : 'Take a bunk or ear plugs'), onUse: async (gm) => {
    const h = hourOf(gm);
    if (!gm.ui || !gm.ui.choose) return;
    const canSleep = h >= 7 && h < 14.4;
    const opts = [{ label: 'Ear plugs from the tin', cost: 0.02, value: 'plugs' }, { label: 'Half a day in a bunk, till three', cost: 0.12, value: 'sleep', disabled: canSleep ? false : (h >= 14.4 && h < 15 ? 'too near three' : 'opens at seven') }, { label: 'Leave it', value: null }];
    gm.busy++; let v = null; try { v = await gm.ui.choose(keeper, awake() ? 'The tin, the slate, the bunks.' : '(whispered) Plugs or a bunk.', opts); } finally { gm.busy--; }
    if (v === 'plugs') { if (gm.wallet && !gm.wallet.spend(0.02, 'Ear plugs')) return; tally(gm, 'rue_dayroom_plugs', 1); sfxAt(gm, s, 'lid-up', F.L(tx, kq)[0], 0.7, F.L(tx, kq)[1], { vol: 0.2 }); await say(gm, keeper, hush(['Wax and wool. Roll them warm. Nobody here hears anything they would rather not.'])); persist(gm); return; }
    if (v !== 'sleep' || !canSleep) return;
    if (gm.wallet && !gm.wallet.spend(0.12, 'A bunk in the day room')) return;
    const free = B.findIndex((b, i) => !spotBunks.has(i) && !setA.concat(setB).some((x) => x[0] === i && x[1] === 0)) ;
    const b = B[free >= 0 ? free : 0], p = toL(b, 0.1, 0.0);
    await say(gm, keeper, hush([free >= 0 ? 'Bunk ' + (free + 1) + '\'s free till three.' : 'Bunk four\'s free till three.', 'Shoes at the foot. Curtain closed. The lamp will wake you.']));
    if (gm.player && gm.player.sit) { const w = F.L(p[0], p[1]); gm.player.sit({ x: w[0], y: 0.36, z: w[1], yaw: F.th + b.ly, eye: 0.32 }); gm.player.pitch = 0.5; }
    await say(gm, 'The day room', ['The curtain falls to. Felt on three sides, the blanket heavier than it looks. Somebody two bunks along turns over. Then nothing at all.']);
    if (gm.clock && gm.clock.set) gm.clock.set(gm.clock.day, 14.67);
    sfxAt(gm, s, 'lamp-click', F.L(p[0], p[1])[0], 0.8, F.L(p[0], p[1])[1], { vol: 0.15 });
    await say(gm, 'The day room', ['A warm square of light at your head, coming up so slowly you cannot say when it started. Twenty minutes later the curtain is orange and you are awake.', DAY_SUM]);
    if (gm.clock && gm.clock.set) gm.clock.set(gm.clock.day, 15.0);
    if (gm.player && gm.player.stand) gm.player.stand();
    tally(gm, 'rue_dayroom_slept', 1); persist(gm);
    await say(gm, keeper, ['Three o\'clock. Up you get. We air them now. You can smell three o\'clock.']);
  } });
  F.interact(s, sx - Math.sign(sx) * 0.6, 1.4, kq + 0.9, { radius: 1.0, priority: -0.1, prompt: 'Read the wake slate', onUse: (gm) => say(gm, 'The day room', ['The wake slate, in a careful round hand: ' + wakes.map((w) => 'Bunk ' + w[0] + ', wake ' + hhmm(w[1]) + ', ' + w[2]).join('; ') + '.', awake() ? 'Rubbed half out: they are all awake now, and gone.' : 'The keeper checks it against the clock every few minutes without seeming to.']) });
  F.interact(s, bfx, 1.4, bfq - 0.6, { radius: 1.1, priority: -0.12, prompt: 'Read the card on the felt', onUse: (gm) => say(gm, 'The day room', [DAY_CARD + '.', awake() ? 'Under it, smaller: "Bunks aired at 15:00. Open 07:00."' : 'Under it, in pencil: "ASLEEP · 07:00 to 15:00 · Knock and I will remember your face."']) });
  const nb = B[Math.min(B.length - 1, 3)];
  if (nb) { const p = toL(nb, 0.0, 0.9); F.interact(s, p[0], 1.0, p[1], { radius: 1.1, priority: -0.14, prompt: () => (awake() ? 'Look at a made bunk' : 'Look at a curtained bunk'), onUse: async (gm) => {
    if (awake()) { await say(gm, 'The day room', ['A bunk made tight: blanket squared, pillow plumped, the felt curtain tied back at the foot post. The wake lamp at the head is dark.', DAY_SUM]); return; }
    const k = tally(gm, 'rue_dayroom_b', 1); await say(gm, 'The day room', [fill(DAY_BUNK[(seed + k) % DAY_BUNK.length], { a: givenOf(seed + k, 'bk', W) })]);
  } }); }
  if (Math.abs(lockX - bfx) > 1.2) F.interact(s, lockX + (doorLx > 0 ? 0.6 : -0.6), 1.2, lockQ + 0.8, { radius: 1.0, priority: -0.16, prompt: 'Look at the lockers', onUse: (gm) => say(gm, 'The day room', [awake() ? 'Lockers, open and empty, the keys in the doors. A card in one: "Mine from seven. ' + givenOf(seed, 'lk', W) + '."' : 'Lockers, shut, with a name card in each: day clothes, a lunch box, a pair of shoes that are not white boots.']) });

  s.zoneBox({ id: lot.id, place: 'rue-dayroom', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (day ? 'asleep · 07:00 to 15:00' : 'felt-hung · 0.12 the half day'), ambience: 'quiet', reverb: 'felt', cell: info.key, trade: lot.trade || lot.use, front: lot.front });
  M.done(rid + ' bunks ' + nB + (day ? ' asleep' : ' aired') + ' signs ' + F.signMs.toFixed(1) + ' ms');
  void ROOM_PROPS; void custom;
}

registerLot('room.dayroom', buildDay);
export const place = { id: 'rue-lots-rooms-day', name: 'Rue: the day room', order: 2, always: true, build() {} };
