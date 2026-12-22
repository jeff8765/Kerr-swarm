// Sloe's talkroom (room.talkroom), content/drums/sloe.md section 5: talking with the door shut. Every hushed and night
// block has one, and one wood-and-table block in three, where it is THE QUIET ROOM and used the other way round. Two
// felt doors with a small lock between them, felt on walls and ceiling, a ring of mismatched chairs, a low table, a
// kettle that does not whistle, and a booking slate by the half hour on the outer door. Laid out in the lot's own
// (p, q) frame with the shared rooms kit (src/places/lots_rooms_kit.js).
import { registerLot, say, note } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { door } from '../../world/doors.js';
import { wall } from '../../world/kit.js';
import { local, shell, nearLoop, meter as roomMeter } from '../../places/lots_rooms_kit.js';
import { C, where, hourOf, pickBy, custom, persist, feltOf } from './lots_shops_kit.js';
import { BOOKINGS, BOOKINGS_NIGHT, BOOKINGS_QUIET, INNER_CARD, INNER_CARD_QUIET, BOOK_TOAST, BOOK_TOAST_QUIET, KETTLE, OVERHEARD, OVERHEARD_QUIET, TALK_EMPTY, TALK_CHAIRS } from './lots_rooms_words.js';

// felt panels on the side and back walls of a room in (p, q): quilted squares from y0 to y1
export function feltRoom(L, cols, o = {}) {
  const g = L.g, W = L.W, D = L.D, y0 = o.y0 || 0.35, y1 = o.y1 || 2.85, q0 = o.q0 || 0.4, pw = o.pw || 0.95, nv = Math.max(1, Math.round((y1 - y0) / pw)); let k = 0;
  L.deco(() => {
    const nb = Math.max(1, Math.round((W - 0.4) / pw));
    for (let i = 0; i < nb; i++) for (let j = 0; j < nv; j++) { const a = 0.2 + i * (W - 0.4) / nb, b = a + (W - 0.4) / nb; g.mat('felt', cols[(k++) % cols.length]); L.box(a + 0.015, y0 + j * (y1 - y0) / nv + 0.015, D - 0.21, b - 0.015, y0 + (j + 1) * (y1 - y0) / nv - 0.015, D - 0.165, { bevel: 0.012 }); }
    for (const p of [0.165, W - 0.165]) { const sd = p < 1 ? 1 : -1, ns = Math.max(1, Math.round((D - 0.4 - q0) / pw));
      for (let i = 0; i < ns; i++) for (let j = 0; j < nv; j++) { const a = q0 + i * (D - 0.4 - q0) / ns, b = a + (D - 0.4 - q0) / ns; g.mat('felt', cols[(k++) % cols.length]); L.box(p, y0 + j * (y1 - y0) / nv + 0.015, a + 0.015, p + sd * 0.045, y0 + (j + 1) * (y1 - y0) / nv - 0.015, b - 0.015, { bevel: 0.012 }); } }
    if (o.baffles) { const n = o.baffles; for (let i = 0; i < n; i++) { const q = q0 + 0.6 + i * (D - q0 - 1.2) / Math.max(1, n - 1); g.mat('felt', cols[(i + 1) % cols.length]); L.box(0.4, o.H - 0.5, q - 0.02, W - 0.4, o.H - 0.04, q + 0.02); } }
  });
}

// a felt lock inside the front door: two short walls and an inner wall with a felt door in it. Returns the inner door's q.
export function feltLock(L, dp, H, col, o = {}) {
  const s = L.s, qi = o.q || 2.0, hw = o.hw || 0.95, dw = 1.0, P = L.P;
  for (const p of [dp - hw, dp + hw]) { const a = P(p, 0.2), b = P(p, qi); wall(s, a[0], a[1], b[0], b[1], 0, H, { t: 0.1, mat: 'felt', tint: col }); }
  const a = P(dp - hw, qi), b = P(dp + hw, qi);
  wall(s, a[0], a[1], b[0], b[1], 0, H, { t: 0.1, mat: 'felt', tint: col, openings: [{ at: hw - dw / 2, w: dw, h: 2.1 }] });
  const d = L.dirOf(1, 0), hp = P(dp - dw / 2 + 0.03, qi);
  door(s, { x: hp[0], y: 0, z: hp[1], w: dw - 0.06, h: 2.08, along: L.o.alongX ? 'x' : 'z', dir: Math.sign(L.o.alongX ? d[0] : d[1]) || 1, swing: o.swing || 1, kind: 'hinge', style: 'plain', mat: 'felt', tint: shadeHex(col, 0.85), handle: C.brass, auto: true, label: o.label || 'the inner door' });
  L.deco(() => { L.g.mat('wood', C.bark); L.box(dp - hw, H - 0.06, 0.2, dp + hw, H - 0.02, qi); });
  return qi;
}

async function buildTalk(s, lot, plan, game, tick) {
  const log = game.params && game.params.citylog, t0 = performance.now(), m0 = log ? roomMeter(s) : null; let waited = 0;
  const T = async () => { const a = performance.now(); await tick(); waited += performance.now() - a; };
  const L = local(s, lot, T), g = L.g, W = L.W, D = L.D, H = 3.2, r = new Rng(lot.seed), Wh = where(plan), info = Wh.info, rid = Wh.rid;
  const quiet = rid === 'woodtable', night = rid === 'night', felt = feltOf(r, 4);
  const dp = r.chance(0.5) ? r.f(1.6, Math.min(3.2, W * 0.3)) : W - r.f(1.6, Math.min(3.2, W * 0.3)), side = dp < W / 2 ? 1 : -1;
  const winP = side > 0 ? Math.min(W - 2.6, dp + 2.2) : Math.max(0.8, dp - 2.2 - 1.6);
  const clip = await shell(L, info, { H, floor: ['felt', shadeHex(felt[0], 0.95)], ceil: ['felt', shadeHex(felt[1], 1.15)], wall: { mat: 'felt', tint: felt[2], skirt: C.bark },
    glow: { sky: night ? '#d8c8b0' : '#efe2c8', ground: '#7a6a58', power: night ? 0.16 : 0.22 },
    front: { door: { p: dp, w: 1.2 }, windows: W > 8 ? [{ p: winP, w: 1.6, h: 1.1, sill: 1.1 }] : [], doorTint: shadeHex(felt[1], 0.8), sign: { palette: [C.slate, C.chalk] } } });
  // ---- the lock, felt walls and baffles ----
  const qi = feltLock(L, dp, H, felt[3], { label: quiet ? 'the quiet room' : 'the talkroom', swing: lot.front === 'n' || lot.front === 'w' ? -1 : 1 });
  feltRoom(L, felt, { q0: 0.4, H, baffles: Math.max(2, Math.round(D / 3)) });
  await T();
  // the window's felt curtain, drawn when the room is booked
  if (W > 8) L.deco(() => { g.mat('felt', felt[1]); L.box(winP - 0.1, 1.0, 0.25, winP + 0.7, 2.35, 0.3); g.mat('wood', C.bark); L.box(winP - 0.15, 2.36, 0.24, winP + 1.75, 2.4, 0.3); });

  // ---- the ring: mismatched chairs round a low table; in the quiet room, armchairs facing the walls ----
  const rings = W > 15 ? 2 : 1, cq = Math.max(qi + 2.2, (qi + D) / 2 + 0.2), outs = [];
  for (let k = 0; k < rings; k++) {
    const cx = rings === 1 ? (side > 0 ? Math.max(W / 2, dp + 2.6) : Math.min(W / 2, dp - 2.6)) : (k === 0 ? W * 0.32 : W * 0.7), rad = Math.min(1.7, (D - qi - 1.2) / 2, W / 4);
    const cqk = rings === 1 ? cq : (k === 0 ? cq : Math.max(qi + 1.8, cq - 0.4));
    outs.push([cx, cqk, rad]);
    if (!quiet) { L.prop('table', cx, 0, cqk, 0, { w: 0.9, d: 0.9, h: 0.42, round: true, wood: C.birchWood });
      L.furniture(() => { g.mat('glaze', C.oat); for (let i = 0; i < 4; i++) { const a = i * 1.7 + 0.3; L.cyl(cx + Math.cos(a) * 0.25, 0.42, cqk + Math.sin(a) * 0.25, 0.035, 0.08, { segs: 8 }); }
        if (k === 0) { g.mat('knit', C.vermilion); L.box(cx - 0.12, 0.42, cqk - 0.1, cx + 0.12, 0.47, cqk + 0.1, { bevel: 0.01 }); } }); }
    const n = Math.max(4, Math.min(8, Math.round(rad * 4)));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r.f(-0.15, 0.15), px = cx + Math.sin(a) * rad, pq = cqk + Math.cos(a) * rad, look = quiet ? a : a + Math.PI, kind = (i + lot.seed) % 4;
      if (quiet || kind === 0) L.prop('sloe.sh-armchair', px, 0, pq, look, { felt: felt[i % 4], wood: C.bark, low: i % 2 === 0 }, { noSpots: true });
      else if (kind === 1) L.prop('chair', px, 0, pq, look, { wood: [C.bark, C.birchWood, '#6a4a34'][i % 3] }, { noSpots: true });
      else if (kind === 2) L.prop('sloe.sh-armchair', px, 0, pq, look, { felt: felt[(i + 1) % 4], wood: C.birchWood, low: true }, { noSpots: true });
      else L.prop('chair', px, 0, pq, look, { wood: C.yew, seat: felt[(i + 2) % 4] }, { noSpots: true });
      L.spot(quiet ? 'sit' : 'sittalk', px, kind === 0 || kind === 2 || quiet ? 0.44 : 0.46, pq, look, { tags: ['room', 'talkroom', quiet ? 'quiet' : 'chat'] });
    }
    if (quiet) { L.prop('plant', cx, 0, cqk, 0, { kind: 'fern', size: 1.1, pot: C.yew }); }
    L.lamp('bulb', cx, H - 0.7, cqk, { clip, lampFlag: !night, power: night ? 0.45 : 0.75, K: 2800, range: Math.max(3.2, rad * 2.2) });
    L.furniture(() => { g.mat('cast', C.black); L.cyl(cx, H - 0.72, cqk, 0.2, 0.06, { segs: 12, r1: 0.06 }); g.mat('felt', felt[k + 1]); L.cyl(cx, H - 0.76, cqk, 0.22, 0.04, { segs: 12 }); });
  }
  await T();
  // ---- the kettle on a side table by the wall, with its label; a shelf of cups ----
  const kp = side > 0 ? W - 0.55 : 0.55, kq = Math.min(D - 1.2, qi + 1.3);
  L.prop('table', kp - side * 0.05, 0, kq, side > 0 ? -Math.PI / 2 : Math.PI / 2, { w: 1.1, d: 0.5, wood: C.bark });
  L.prop('flats.kettle', kp, 0.74, kq - 0.2, side > 0 ? -Math.PI / 2 : Math.PI / 2, { metal: '#b8b4ac' });
  L.furniture(() => { g.mat('glaze', '#e8e2d4'); for (let i = 0; i < 5; i++) L.cyl(kp + side * 0.08 * 0, 0.74, kq + 0.05 + i * 0.09, 0.035, 0.085, { segs: 8 }); g.mat('wood', C.bark); L.box(kp - 0.2, 0.74, kq + 0.3, kp + 0.2, 0.76, kq + 0.48); });
  L.sign({ kind: 'label', text: KETTLE, palette: [C.oat, C.black] }, side > 0 ? W - 0.2 : 0.2, 1.35, kq, [-side, 0], { w: 0.75, h: 0.1 });
  L.lamp('bulb', kp - side * 0.4, H - 0.5, kq, { clip, power: 0.3, K: 2700, range: 2.4 });
  // ---- signs: the booking slate outside by the door, the card over the inner door ----
  const day = game.clock ? game.clock.day : 1, set = (night ? BOOKINGS_NIGHT : quiet ? BOOKINGS_QUIET : BOOKINGS), book = set[(lot.seed + day) % set.length];
  const bp = dp + side * 1.05;
  L.sign({ kind: 'chalk', title: quiet ? 'THE QUIET ROOM' : night ? 'TALKROOM · NIGHTS' : 'TALKROOM', lines: book }, bp, 1.55, -0.03, [0, -1], { w: 0.55, h: 0.75 });
  const card = pickBy(lot.seed, 'card', quiet ? INNER_CARD_QUIET : INNER_CARD);
  L.sign({ kind: 'plate', text: quiet ? 'THE QUIET ROOM' : 'INSIDE', lines: [card] }, dp, 2.42, qi - 0.07, [0, -1], { w: 1.3, h: 0.26 });
  L.lamp('bulb', dp, H - 0.3, qi * 0.55, { clip, power: 0.18, K: 2600, range: 1.6 });
  await T();

  // ---- people and paths ----
  const booked = (h) => { const hh = night ? (h + 12) % 24 : h; return quiet ? within2(hh, 8, 19) && (Math.floor(hh * 2) + lot.seed) % 3 !== 0 : within2(hh, 8, 21) && (Math.floor(hh * 2) + lot.seed) % 4 !== 1; };
  const nowBooked = booked(hourOf(game));
  if (!nowBooked && !quiet && r.chance(0.4)) { const o = outs[0]; L.spot('stand', o[0], 0, Math.min(D - 0.9, o[1] + o[2] + 0.9), 0, { tags: ['room', 'talkroom', 'rehearse'] }); }
  L.path([[dp, -0.7], [dp, qi + 0.8]], { width: 1.0 });
  for (const o of outs) L.path([[dp, qi + 0.8], [o[0] - side * (o[2] + 0.5), o[1]]], { width: 0.9 });
  L.path([[dp, qi + 0.8], [kp - side * 0.7, kq]], { width: 0.9 });

  // ---- things to do ----
  const who = quiet ? 'The quiet room' : 'The talkroom';
  L.interact({ p: bp, q: -0.4, y: 1.4, radius: 1.1, prompt: 'Read the booking slate', onUse: async (gm) => {
    await say(gm, lot.name, [book.join(' · ')]);
    if (!gm.ui) return;
    gm.busy++; let v = null; try { v = await gm.ui.choose({ name: who, colour: '#c8c0b0' }, 'There is chalk on a string. Book a half hour?', [{ label: 'Chalk your name at 16:00', sub: 'free', value: 'book' }, { label: 'Leave it', value: 'no' }]); } finally { gm.busy--; }
    if (v !== 'book') return;
    custom(gm, 'A held slate'); gm.flags['sloe.booked'] = (gm.flags['sloe.booked'] || 0) + 1; persist(gm);
    if (gm.sfxAt) { const c = L.P(bp, -0.05); gm.sfxAt('chalk', s.frame, c[0], 1.5, c[1]); }
    note(gm, quiet ? BOOK_TOAST_QUIET : BOOK_TOAST);
  } });
  L.interact({ p: dp, q: qi - 0.5, y: 1.8, radius: 1.0, priority: -0.2, prompt: 'Read the card on the inner door', onUse: async (gm) => { await say(gm, lot.name, [card]); } });
  L.interact({ p: kp - side * 0.4, q: kq, y: 1.0, radius: 1.0, prompt: 'Make tea with the kettle', onUse: async (gm) => {
    if (gm.sfxAt) { const c = L.P(kp, kq); gm.sfxAt('pour', s.frame, c[0], 0.9, c[1]); }
    await say(gm, lot.name, [KETTLE + ' It comes to the boil with a long sigh instead, and switches itself off with a click you feel more than hear.']);
  } });
  for (const o of outs) L.interact({ p: o[0], q: o[1], y: 1.0, radius: o[2] + 0.4, priority: -0.3, prompt: quiet ? 'Sit in the quiet' : 'Listen at the ring', onUse: async (gm) => {
    const h = hourOf(gm);
    if (!booked(h)) { await say(gm, lot.name, [pickBy(lot.seed + Math.floor(h), 'empty', TALK_EMPTY), TALK_CHAIRS]); return; }
    const set2 = (quiet ? OVERHEARD_QUIET : OVERHEARD)[(lot.seed + Math.floor(h * 2)) % (quiet ? OVERHEARD_QUIET : OVERHEARD).length];
    for (const [nm, line] of set2) await say(gm, { name: nm, colour: '#d0c0a8' }, [line]);
  } });

  s.zoneBox({ id: lot.id, place: 'sloe-talkroom', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · ' + (quiet ? 'the quiet room · for being quiet in' : 'the talkroom · book on the door'), ambience: 'quiet', reverb: 'felt', cell: info.key });
  if (!quiet) for (const o of outs) nearLoop(L, 'murmur', o[0], 1.2, o[1], (h) => (booked(h) ? 0.4 : 0), { radius: 5 });
  if (log) { const m1 = roomMeter(s); console.log('[sloe-shops] ' + lot.id + ' room.talkroom front ' + lot.front + ' ' + (lot.x1 - lot.x0).toFixed(1) + 'x' + (lot.z1 - lot.z0).toFixed(1) + ': ' + Math.round(m1.tris - m0.tris) + ' triangles, ' + (m1.lights - m0.lights) + ' lights, ' + (performance.now() - t0 - waited).toFixed(1) + ' ms'); }
}
function within2(h, a, b) { return h >= a && h < b; }

registerLot('room.talkroom', buildTalk);

export const place = { id: 'sloe-lots-rooms', name: 'Sloe: the talkroom', order: 2, always: true, build() {} };
