// Sloe's day room (room.dayroom), content/drums/sloe.md section 5: the children of night workers minded quietly between
// school and five (and all day in the holidays), because their parents are asleep above. Every night block, half the
// mill blocks (where the shifts set the hours). Felt floor, nap mats in a row, a shelf of quiet games, a low table, a
// reading corner, the minder's chair by the door; the day's slate, the rota, and children who hold up slates.
import { registerLot, say, note } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, shell, nearLoop, meter as roomMeter } from '../../places/lots_rooms_kit.js';
import { C, where, hourOf, pickBy, custom, persist, feltOf } from './lots_shops_kit.js';
import { feltRoom } from './lots_rooms.js';
import { DAY_SLATE, MINDERS, CHILD_SLATES, GAMES_SHELF, MINDER_LINES, DAY_HOURS, DAY_CLOSED } from './lots_rooms_words.js';

const DAYS = ['MON', 'TUE', 'WED', 'THU'];
function minderName(rota, gm) {
  const n = rota[((gm.clock ? gm.clock.day : 1) + 3) % 4].replace(' AGAIN', '');
  return /WHOEVER|PARENT|MOTHER/.test(n) ? 'The minder' : n.charAt(0) + n.slice(1).toLowerCase();
}
function minded(rid, h) { return rid === 'mill' ? (h >= 5.5 && h < 8.5) || (h >= 14 && h < 18) : h >= 15 && h < 17; }

async function buildDay(s, lot, plan, game, tick) {
  const log = game.params && game.params.citylog, t0 = performance.now(), m0 = log ? roomMeter(s) : null; let waited = 0;
  const T = async () => { const a = performance.now(); await tick(); waited += performance.now() - a; };
  const L = local(s, lot, T), g = L.g, W = L.W, D = L.D, H = 3.2, r = new Rng(lot.seed), Wh = where(plan), info = Wh.info, rid = Wh.rid === 'mill' ? 'mill' : 'night';
  const felt = feltOf(r, 4), openNow = minded(rid, hourOf(game)), open = () => minded(rid, hourOf(game));
  const dp = r.f(1.4, 2.4), wins = [];
  for (let p = dp + 1.6; p + 1.8 < W - 0.6 && wins.length < 3; p += 3.4) wins.push({ p, w: 1.8, h: 1.2, sill: 1.0 });
  const clip = await shell(L, info, { H, floor: ['felt', mixHex(felt[0], C.oat, 0.55)], ceil: ['paint', rid === 'night' ? '#e4e2ea' : '#eeeae0'], wall: { mat: 'plaster', tint: rid === 'night' ? '#d8dce4' : '#e4dccb', dado: { h: 1.0, mat: 'felt', tint: mixHex(felt[1], C.oat, 0.3) }, skirt: C.bark },
    glow: { sky: rid === 'night' ? '#d0d4e8' : '#efe6d4', ground: '#8a7a68', power: openNow ? 0.42 : 0.14 }, front: { door: { p: dp, w: 1.2 }, windows: wins, doorTint: shadeHex(felt[2], 0.8), sign: { palette: [C.night, C.oat] } } });
  feltRoom(L, felt.map((c) => mixHex(c, C.oat, 0.35)), { y0: 2.35, y1: 3.0, q0: 0.4, pw: 0.65, H, baffles: Math.max(2, Math.round(D / 3.5)) });
  // blinds down in every window: the flats above are asleep
  L.deco(() => { for (const wn of wins) { g.mat('felt', rid === 'night' ? C.night : felt[3]); L.box(wn.p + 0.02, 1.0 + (rid === 'night' ? 0.05 : 0.5), 0.24, wn.p + wn.w - 0.02, 2.2, 0.27); g.mat('wood', C.bark); L.box(wn.p - 0.05, 2.2, 0.22, wn.p + wn.w + 0.05, 2.26, 0.29); } });
  await T();

  // ---- the nap mats in a row along the back wall; one child asleep ----
  const nMats = Math.max(4, Math.min(12, Math.floor((W - 3.4) / 0.85))), mq = D - 1.0, mp0 = W - 0.6 - nMats * 0.82;
  for (let i = 0; i < nMats; i++) {
    const p = mp0 + 0.41 + i * 0.82;
    if (openNow || i < 2) L.prop('sloe.sh-mat', p, 0, mq, Math.PI, { col: felt[i % 4], blanket: i % 3 === 0 ? [C.oat, C.lichen, C.bloom][i % 3 === 0 ? (i / 3) % 3 : 0] : undefined });
  }
  if (!openNow) L.furniture(() => { for (let k = 0; k < nMats - 2; k++) { g.mat('felt', felt[k % 4]); L.box(mp0 + 1.9, k * 0.045, mq - 0.65, mp0 + 2.55, k * 0.045 + 0.04, mq + 0.65, { bevel: 0.01 }); } });
  if (openNow) { const sp = mp0 + 0.41 + 0.82 * (lot.seed % nMats);
    L.furniture(() => { g.mat('knit', C.oat); L.box(sp - 0.2, 0.04, mq - 0.3, sp + 0.2, 0.17, mq + 0.45, { bevel: 0.06 }); g.mat('plain', ['#e0b898', '#a0704a', '#5a3a28', '#c89070'][lot.seed % 4]); g.push(); L.at(sp, 0.12, mq - 0.42, 0); g.ball(0, 0, 0, 0.08, 0.075, 0.09, { segs: 10, rings: 6 }); g.pop();
      g.mat('knit', ['#3a2a20', '#1a1410', '#8a5a30', '#d8c088'][(lot.seed >>> 2) % 4]); g.push(); L.at(sp, 0.15, mq - 0.45, 0); g.ball(0, 0, 0, 0.085, 0.05, 0.08, { segs: 10, rings: 5, bottom: 0 }); g.pop();
      g.mat('felt', C.yew); L.box(sp + 0.12, 0.17, mq - 0.2, sp + 0.2, 0.2, mq - 0.12); });
    L.spot('bed', sp, 0.06, mq, Math.PI, { tags: ['room', 'dayroom', 'child', 'asleep'] }); }
  await T();

  // ---- the quiet-games shelf and the low table with small chairs ----
  const gsW = Math.min(2.4, D - 4.5);
  L.prop('sloe.sh-games', 0.34, 0, (2.2 + gsW / 2 + 0.6), Math.PI / 2, { w: +gsW.toFixed(1), cols: felt.join(','), seed: lot.seed % 9 });
  const tp = Math.max(3.6, W * 0.42), tq = Math.min(D - 3.0, Math.max(3.6, D * 0.45)), tw = Math.min(2.4, W * 0.18);
  L.prop('table', tp, 0, tq, 0, { w: tw, d: 0.8, h: 0.46, wood: C.birchWood });
  L.furniture(() => { for (let k = 0; k < 6; k++) { const pp = tp - tw / 2 + 0.25 + (k % 3) * (tw - 0.5) / 2, qq = tq + (k < 3 ? -0.18 : 0.18); g.push(); L.at(pp, 0.465, qq, 0); g.mat('slate', C.slate); g.box(-0.1, 0, -0.075, 0.1, 0.012, 0.075); g.mat('wood', C.birchWood); g.box(-0.11, 0, -0.085, 0.11, 0.008, 0.085, { faces: 'xXzZ' }); g.pop(); }
    g.mat('felt', felt[2]); for (let k = 0; k < 8; k++) L.box(tp - 0.4 + k * 0.1, 0.465, tq - 0.02 + (k % 2) * 0.05, tp - 0.34 + k * 0.1, 0.48, tq + 0.03 + (k % 2) * 0.05); });
  const kids = [];
  for (let k = 0; k < 6; k++) { const pp = tp - tw / 2 + 0.3 + (k % 3) * (tw - 0.6) / 2, qq = tq + (k < 3 ? -0.7 : 0.7), a = k < 3 ? 0 : Math.PI;
    L.prop('stool', pp, 0, qq, a, { h: 0.3, wood: [C.lichen, C.bloom, C.oat][k % 3] }, { noSpots: true }); kids.push([pp, qq, a]); }
  await T();

  // ---- a big room: a felt square on the floor where the soft blocks are built into a yew, or an aunt ----
  if (W > 12 && D > 11) { const bp = 2.4, bqq = Math.min(D - 2.8, tq + 1.5);
    L.furniture(() => { g.mat('felt', mixHex(felt[2], C.oat, 0.2)); L.box(bp - 0.9, 0.004, bqq - 0.9, bp + 0.9, 0.02, bqq + 0.9, { bevel: 0.01 });
      const rr = new Rng(lot.seed ^ 77); for (let k = 0; k < 14; k++) { const s2 = rr.f(0.08, 0.14), x = bp + rr.f(-0.6, 0.6), z = bqq + rr.f(-0.6, 0.6), h = k < 5 ? k * s2 : 0;
        g.mat('felt', [C.lichen, C.moss, C.oat, C.bloom, C.vermilion][k % 5]); if (k < 5) L.box(bp - s2 / 2, 0.02 + h, bqq - s2 / 2, bp + s2 / 2, 0.02 + h + s2, bqq + s2 / 2, { bevel: 0.02 }); else L.box(x - s2 / 2, 0.02, z - s2 / 2, x + s2 / 2, 0.02 + s2, z + s2 / 2, { bevel: 0.02 }); } });
    if (openNow) for (const [dx, dz, a2] of [[-0.75, 0, Math.PI / 2], [0.75, 0, -Math.PI / 2], [0, 0.75, Math.PI]]) L.spot('sitfloor', bp + dx, 0.02, bqq + dz, a2, { tags: ['room', 'dayroom', 'child', 'quiet'] }); }

  // ---- the reading corner: a rug, cushions, a low shelf of books, an armchair for the minder to read aloud from ----
  const rp = W - 2.0, rq = Math.max(2.4, Math.min(D - 3.4, 3.0));
  L.furniture(() => { g.mat('knit', felt[3]); L.box(rp - 1.3, 0.004, rq - 1.0, rp + 1.3, 0.018, rq + 1.0, { bevel: 0.01 }); for (let k = 0; k < 5; k++) { g.mat('felt', [C.oat, felt[0], C.lichen, felt[1], C.bloom][k]); L.cyl(rp - 0.9 + k * 0.45, 0.018, rq + 0.55 - (k % 2) * 0.3, 0.2, 0.1, { segs: 10 }); } });
  L.prop('sloe.sh-armchair', W - 0.7, 0, rq - 0.3, -Math.PI / 2, { felt: felt[1], wood: C.bark }, { noSpots: true });
  L.prop('shelving', W - 0.35, 0, rq + 1.4, -Math.PI / 2, { w: 1.2, h: 1.0, d: 0.3 });
  await T();

  // ---- the minder's chair by the door, coats on pegs, the rota and the day's slate; the hours outside ----
  const mcp = dp + 1.3, mcq = 1.2;
  L.prop('chair', mcp, 0, mcq, Math.PI * 0.85, { wood: C.bark, seat: felt[0] }, { noSpots: true });
  L.furniture(() => { g.mat('wood', C.bark); L.box(0.17, 1.35, 0.6, 0.21, 1.4, 2.0); for (let k = 0; k < 7; k++) { const q = 0.7 + k * 0.2; g.mat('cast', C.brass); L.box(0.2, 1.3, q - 0.01, 0.26, 1.33, q + 0.01);
    if ((k + lot.seed) % 3 !== 0) { g.mat('felt', [C.vermilion, C.lichen, C.bloom, C.oat][k % 4]); L.box(0.21, 0.95, q - 0.08, 0.3, 1.3, q + 0.08, { bevel: 0.02 }); } } });
  const rota = MINDERS[lot.seed % MINDERS.length];
  L.sign({ kind: 'board', title: 'Minders', lines: rota.map((n, i) => DAYS[i] + '|' + n), palette: [C.slate, C.chalk, '#c9b88a'] }, 0.18, 1.85, 2.6, [1, 0], { w: 0.75, h: 0.62 });
  const today = DAY_SLATE[(lot.seed + (game.clock ? game.clock.day : 1)) % DAY_SLATE.length];
  L.sign({ kind: 'chalk', title: 'TODAY', lines: [today.replace(/^TODAY:? ?/, '')] }, Math.min(W - 3.4, tp), 1.7, D - 0.17, [0, -1], { w: 0.95, h: 0.7 });
  L.sign({ kind: 'chalk', title: 'DAY ROOM', lines: DAY_HOURS[rid].replace('DAY ROOM: ', '').split(', ') }, dp - 1.1 < 0.4 ? dp + 1.1 : dp - 1.1, 1.5, -0.03, [0, -1], { w: 0.55, h: 0.7 });
  for (const [p, q] of [[tp, tq], [rp, rq], [mp0 + nMats * 0.41, mq - 1.0], [1.3, 2.2 + gsW / 2 + 0.6], [dp + 0.6, 1.6]].slice(0, W > 12 ? 5 : 4)) {
    L.lamp('bulb', p, H - 0.65, q, { clip, power: openNow ? 0.95 : 0.3, K: rid === 'night' ? 2600 : 3100, range: 4.6, lampFlag: !openNow });
    L.furniture(() => { g.mat('felt', felt[2]); L.cyl(p, H - 0.7, q, 0.28, 0.12, { segs: 12, r1: 0.12 }); g.mat('cast', C.black); L.tube([[p, H - 0.58, q], [p, H, q]], 0.006, { segs: 4 }); }); }
  await T();

  // ---- people and paths ----
  if (openNow) {
    L.spot('counter', mcp + 0.05, 0, mcq + 0.1, Math.PI * 0.85, { tags: ['room', 'dayroom', 'minder', 'counter'] });
    for (const [p, q, a] of kids) L.spot('sit', p, 0.3, q, a, { tags: ['room', 'dayroom', 'child', 'quiet'] });
    for (let k = 0; k < 4; k++) L.spot('sitfloor', rp - 0.9 + k * 0.55, 0.02, rq + 0.15, Math.PI, { tags: ['room', 'dayroom', 'child', 'play', 'quiet'] });
    L.spot('read', W - 0.75, 0.46, rq - 0.3, -Math.PI / 2, { tags: ['room', 'dayroom', 'minder', 'read'] });
    L.spot('play', 1.2, 0, 2.2 + gsW / 2 + 0.6, -Math.PI / 2, { tags: ['room', 'dayroom', 'child', 'play', 'quiet'] });
  }
  L.path([[dp, -0.7], [dp, 1.4], [tp - tw / 2 - 0.8, tq - 1.3], [tp - tw / 2 - 0.8, tq + 1.2]], { width: 1.0 });
  L.path([[dp, 1.4], [1.2, 2.2 + gsW / 2 + 0.6]], { width: 0.9 });
  L.path([[dp, 1.4], [rp - 1.6, rq - 1.2], [rp, rq - 1.2]], { width: 0.9 });
  L.path([[tp - tw / 2 - 0.8, tq + 1.2], [mp0 + nMats * 0.41, mq - 1.0]], { width: 0.9 });

  // ---- things to do ----
  L.interact({ p: 0.5, q: 2.6, y: 1.7, radius: 1.1, priority: -0.2, prompt: 'Read the rota', onUse: async (gm) => { await say(gm, lot.name, ['MINDERS: ' + rota.map((n, i) => DAYS[i] + ' ' + n).join(' · ')]); } });
  L.interact({ p: Math.min(W - 3.4, tp), q: D - 0.8, y: 1.5, radius: 1.3, priority: -0.2, prompt: 'Read the day\'s slate', onUse: async (gm) => { await say(gm, lot.name, [today]); } });
  L.interact({ p: 0.8, q: 2.2 + gsW / 2 + 0.6, y: 1.0, radius: 1.2, prompt: 'Look at the quiet-games shelf', onUse: async (gm) => {
    if (gm.sfxAt) { const c = L.P(0.5, 2.8); gm.sfxAt('cup', s.frame, c[0], 0.6, c[1], { vol: 0.2 }); }
    await say(gm, lot.name, ['Soft blocks, felt pieces in baskets, a stack of slates and a tin of chalk.', GAMES_SHELF]);
  } });
  L.interact({ p: tp, q: tq, y: 0.9, radius: tw / 2 + 0.9, prompt: () => (open() ? 'Sit with the children' : 'The low table'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed, 'cl', DAY_CLOSED)]); return; }
    const k = (lot.seed + Math.floor(hourOf(gm) * 4) + (gm.flags['sloe.dayroom'] || 0)) % CHILD_SLATES.length;
    await say(gm, lot.name, ['A child looks up from the low table, writes, and holds up the slate: ' + CHILD_SLATES[k] + '.']);
    if (gm.ui) {
      gm.busy++; let v = null; try { v = await gm.ui.choose({ name: 'A child, by slate', colour: '#d8c8b0' }, CHILD_SLATES[k], [{ label: 'Nod', value: 'nod' }, { label: 'Write back on your slate', sub: 'quietly', value: 'write' }, { label: 'Whisper', sub: 'the flats are sleeping', value: 'whisper' }]); } finally { gm.busy--; }
      if (v === 'write') { custom(gm, 'A held slate'); note(gm, 'You write YES, SORT OF on the lent slate. The child reads it, nods seriously, and writes it down too, for later.'); }
      else if (v === 'whisper') await say(gm, { name: 'The minder', colour: '#c8b8a8' }, ['Whisper, love. ' + MINDER_LINES[0]]);
      else if (v === 'nod') note(gm, 'You nod. The child nods back, satisfied, and wipes the slate with a sleeve.');
    }
    gm.flags['sloe.dayroom'] = (gm.flags['sloe.dayroom'] || 0) + 1; persist(gm);
  } });
  L.interact({ p: mcp + 0.3, q: mcq + 0.5, y: 1.4, radius: 1.1, kind: 'talk', prompt: () => (open() ? 'Talk to the minder, quietly' : 'The minder\'s chair'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [pickBy(lot.seed + 1, 'cl', DAY_CLOSED), DAY_HOURS[rid]]); return; }
    await say(gm, { name: minderName(rota, gm), colour: '#c8b8a8' }, [MINDER_LINES[(lot.seed + Math.floor(hourOf(gm) * 2)) % MINDER_LINES.length]]);
  } });
  L.interact({ p: mp0 + nMats * 0.41, q: mq - 0.6, y: 0.6, radius: 1.4, priority: -0.3, prompt: 'The nap mats', onUse: async (gm) => {
    await say(gm, lot.name, [open() ? 'A row of nap mats, a rolled end for a pillow. One child is asleep, a felt yew still in one fist.' : 'The mats are rolled and stacked by the wall. The felt floor has been brushed.']);
  } });

  s.zoneBox({ id: lot.id, place: 'sloe-dayroom', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · the day room · ' + (rid === 'mill' ? 'minded for the shifts' : 'minded till five'), ambience: 'quiet', reverb: 'felt', cell: info.key });
  nearLoop(L, 'kids', tp, 0.8, tq, (h) => (minded(rid, h) ? 0.12 : 0), { radius: 7 });
  if (log) { const m1 = roomMeter(s); console.log('[sloe-shops] ' + lot.id + ' room.dayroom front ' + lot.front + ' ' + (lot.x1 - lot.x0).toFixed(1) + 'x' + (lot.z1 - lot.z0).toFixed(1) + ': ' + Math.round(m1.tris - m0.tris) + ' triangles, ' + (m1.lights - m0.lights) + ' lights, ' + (performance.now() - t0 - waited).toFixed(1) + ' ms'); }
}

registerLot('room.dayroom', buildDay);

export const place = { id: 'sloe-lots-rooms-b', name: 'Sloe: the day room', order: 2, always: true, build() {} };
