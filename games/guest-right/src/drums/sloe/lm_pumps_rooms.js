// The Pump Hall's smaller places (lm_pumps.js): the two lobbies behind the front wall (cabs, the crew lift, ear wool),
// the Listening Gallery twenty metres up, the Change Desk on the floor below it, the Casing Room off the anti wall and
// Low Pressure, the crews' canteen, off the spinward wall. Plus the people: three crews of twelve, visitors, schools.
import { floor, ceiling, wall, lamp } from '../../world/kit.js';
import { sign } from '../../world/signs.js';
import { PI, HALL, GAL, PUMPS, C, tick, runX, toast, find, hours, dayName, sfx, say, flag, seat, magnets, berth, crewLift, picture, dutySet, wallX } from './lm_pumps_parts.js';
import { W_BRONZE_READ, W_BROTH, W_CASING_BOARD, W_CLOCK, W_DESK_BELL, W_DESK_LOG, W_GALLERY_DOOR, W_LIFT, W_LIFT_READ, W_LIFT_RIDE_DOWN, W_LIFT_RIDE_UP, W_LOWP, W_LOWP_TALK, W_NOODLES, W_PASSPORTS, W_RACK, W_RAIL, W_RAIL_NIGHT, W_SCHOOL, W_SCHOOL_READ, W_SCHOOL_SAT, W_TALLY, W_WAIT, W_WOOL, W_WOOL_OUT, dutyLines } from './lm_pumps_words.js';

const CAPS = "'Barlow Condensed', 'Arial Narrow', sans-serif", HAND = "'Caveat', 'Segoe Script', cursive";
const LOB = { x0: -6, x1: 6, z0: -96, z1: -90.2 };

export async function buildRooms(game, s, f, hall) {
  lobby(game, s, 0, hall); await tick();
  lobby(game, s, GAL.y, hall); await tick();
  gallery(game, s, hall); await tick();
  desk(game, s, hall); await tick();
  casing(game, s); await tick();
  lowPressure(game, s); await tick();
  people(game, s);
}

// ---------------------------------------------------------------------------------------------------------------
// the lobbies: one at the floor, one at the gallery, the same plan; cabs on the back wall, the crew lift beside them
// ---------------------------------------------------------------------------------------------------------------
function lobby(game, s, y, hall) {
  const g = s.g, up = y > 0, top = y + 3.4, clip = [LOB.x0, y - 0.5, LOB.z0, LOB.x1, top + 0.3, LOB.z1 + 0.3];
  floor(s, LOB.x0, LOB.z0, LOB.x1, LOB.z1, y, up ? 'felt' : 'deckplate', up ? C.feltDk : C.deck);
  if (up) s.structure(() => { g.mat('concrete', '#5c5f5a'); g.box(LOB.x0, y - 0.45, LOB.z0, LOB.x1, y - 0.02, LOB.z1); });
  ceiling(s, LOB.x0, LOB.z0, LOB.x1, LOB.z1, top, 'panel', '#3a4146');
  const wo = { mat: 'felt', tint: '#7f8a86', dado: { h: 1.1, mat: 'panel', tint: C.bloom }, skirt: C.black, t: 0.3 };
  wallX(s, LOB.z0 - 0.15, LOB.x0 - 0.3, LOB.x1 + 0.3, y, 3.4, wo, []);
  wall(s, LOB.x0 - 0.15, LOB.z0, LOB.x0 - 0.15, LOB.z1, y, 3.4, wo);
  wall(s, LOB.x1 + 0.15, LOB.z0, LOB.x1 + 0.15, LOB.z1, y, 3.4, wo);
  berth(game, s, { x: -3, y, z: LOB.z0, id: up ? 'sloe-pumps' : 'sloe-pumps-floor', label: 'CABS', sub: up ? 'the Listening Gallery' : 'the floor · the Change Desk' });
  crewLift(game, s, { x: 3, y, z: LOB.z0, label: 'CREW LIFT', sub: up ? 'down to the floor' : 'up to the gallery', prompt: up ? 'Take the crew lift down' : 'Take the crew lift up to the gallery',
    to: { x: 3, y: up ? 0 : GAL.y, z: -94.4, yaw: PI }, ride: up ? W_LIFT_RIDE_DOWN : W_LIFT_RIDE_UP, clip });
  // the ear wool box on the anti wall, and its tin
  const wx = LOB.x0 + 0.02, wz = -93.2;
  s.furniture(() => {
    g.mat('wood', C.bark); g.box(wx, y + 1.0, wz - 0.35, wx + 0.32, y + 1.45, wz + 0.35, { bevel: 0.015 });
    g.mat('felt', '#e6dfcf'); g.box(wx + 0.05, y + 1.45, wz - 0.3, wx + 0.28, y + 1.52, wz + 0.3);
    for (let i = 0; i < 9; i++) { g.mat('felt', i % 3 ? '#efe9dc' : '#d9cfb8'); g.box(wx + 0.06 + (i % 3) * 0.07, y + 1.52, wz - 0.24 + Math.floor(i / 3) * 0.18, wx + 0.12 + (i % 3) * 0.07, y + 1.56, wz - 0.12 + Math.floor(i / 3) * 0.18); }
    g.mat('brushed', '#9a9c98'); g.cyl(wx + 0.16, y + 1.45, wz + 0.5, 0.07, 0.12, { segs: 12 });
  });
  sign(s, { kind: 'label', text: 'EAR WOOL', lines: ['TAKE SOME · PAY THE TIN · GUESTS FREE'] }, wx + 0.01, y + 1.85, wz, { face: 'X', w: 0.9, h: 0.3 });
  s.interact({ x: wx + 0.5, y: y + 1.3, z: wz, radius: 1.3, prompt: () => (hall.wool ? 'Take the ear wool out' : 'Take ear wool (guests free)'), onUse: (gm) => wool(gm, hall) });
  // light: two warm downlights, and the hall's glow through the door
  for (const x of [-2.6, 2.6]) lamp(s, 'panel', x, top - 0.02, -93, { K: 3000, power: 0.5, clip, w: 0.6, d: 0.6 });
  s.ambient({ box: clip, sky: '#9aa39c', ground: '#5d5546', power: 0.08 });
  if (up) {
    // the door plate, the tally and the waiting list
    sign(s, { kind: 'notice', title: 'The Listening Gallery', lines: splitLines(W_GALLERY_DOOR, 4) }, 5.5, y + 1.6, LOB.z1 - 0.01, { face: 'z', w: 0.75, h: 0.9 });
    s.interact({ x: 5.3, y: y + 1.5, z: LOB.z1 - 0.8, radius: 1.0, prompt: 'Read the door plate', onUse: (gm) => say(gm, null, [W_GALLERY_DOOR, 'Under it, smaller: and the answer was no.']) });
    sign(s, { kind: 'board', title: 'The tally', lines: W_TALLY, palette: [C.slate, C.chalk, C.yellow] }, LOB.x1 + 0.01, y + 1.7, -91.9, { face: 'x', w: 1.5, h: 0.9 });
    s.interact({ x: LOB.x1 - 0.7, y: y + 1.5, z: -91.9, radius: 1.2, prompt: 'Read the tally', onUse: (gm) => say(gm, null, [W_TALLY.join(' · ') + '.', 'The first figure is kept in chalk and goes up by one every time the door opens for somebody new. The second has been painted.']) });
    sign(s, { kind: 'notice', title: 'Waiting list', lines: W_WAIT.slice(1).concat(['', 'Saturday: Rowan Street School, 30', 'Saturday: the Felt Mill apprentices, 12', 'Friday 06:00: four names, chalked', 'Thursday 06:00: two names']), hand: true }, LOB.x1 + 0.01, y + 1.55, -94.4, { face: 'x', w: 0.7, h: 0.95 });
    s.interact({ x: LOB.x1 - 0.7, y: y + 1.5, z: -94.4, radius: 1.1, prompt: 'Read the waiting list', onUse: (gm) => say(gm, null, [W_WAIT.join(' · ') + '.', dayName(gm) === 'Saturday' && hours(gm) < 12 ? W_SCHOOL_SAT : 'The Saturday list is full of schools. The 06:00 list has a few names on it every morning, and a chalk tick against each one that came.']) });
    s.zoneBox({ id: 'sloe-pumps-galobby', place: 'sloe-pumps-gallery', box: [LOB.x0, y - 0.5, LOB.z0, LOB.x1, top, LOB.z1], name: 'The gallery lobby', sub: 'The Pump Hall · twenty metres up', ambience: 'station', reverb: 'room', headroom: 3.4 });
  } else {
    sign(s, { kind: 'plate', text: 'THE PUMP HALL', lines: ['ring six · forty-eight pumps · ear wool by the door'] }, 2.6, y + 1.7, LOB.z1 - 0.01, { face: 'z', w: 0.9, h: 0.32 });
    s.zoneBox({ id: 'sloe-pumps-lobby', place: 'sloe-pumps', box: [LOB.x0, y - 0.5, LOB.z0, LOB.x1, top, LOB.z1], name: 'The Pump Hall', sub: 'The Keel · the floor lobby', ambience: 'station', reverb: 'room', headroom: 3.4 });
  }
}
function splitLines(text, n) { const w = text.split(' '), per = Math.ceil(w.length / n), out = []; for (let i = 0; i < w.length; i += per) out.push(w.slice(i, i + per).join(' ')); return out; }

// the ear wool: the first twist is given, after that it goes in and out
function wool(game, hall) {
  if (game.inv && !game.inv.has('sloe-ear-wool')) game.inv.give('sloe-ear-wool');
  hall.wool = !hall.wool;
  if (hall.bed) hall.bed.fade = 0.5;
  toast(game, hall.wool ? W_WOOL : W_WOOL_OUT);
  if (game.journal && game.journal.custom) game.journal.custom('Free wool');
}

// ---------------------------------------------------------------------------------------------------------------
// the Listening Gallery: a felt slab on brackets twenty metres up the front wall, three rows of benches, a felt rail
// ---------------------------------------------------------------------------------------------------------------
function gallery(game, s, hall) {
  const g = s.g, y = GAL.y, X0 = GAL.x0, X1 = GAL.x1, Z0 = GAL.z0 + 0.2, Z1 = GAL.z1, clip = [X0 - 0.3, y - 0.6, Z0 - 0.3, X1 + 0.3, HALL.h, Z1 + 0.6];
  floor(s, X0, Z0, X1, Z1, y, 'felt', C.feltDk);
  runX(X0, X1, 9, (a, b) => s.structure(() => {
    g.mat('concrete', '#666a64'); g.box(a, y - 0.5, Z0, b, y - 0.02, Z1, { faces: 'yZ' });
    g.mat('cast', C.brassDk); g.box(a, y - 0.08, Z1 - 0.02, b, y, Z1 + 0.04);
  }));
  // brackets under it, from the wall
  for (let x = X0 + 1; x <= X1 - 1; x += 4.25) s.structure(() => { g.mat('cast', '#30363d'); g.box(x - 0.15, y - 0.5, Z0, x + 0.15, y - 0.3, Z1 - 0.3); g.tube([[x, 15.5, Z0], [x, y - 0.5, Z1 - 0.6]], 0.11, { segs: 6 }); });
  // the parapet and the felt rail, front and both ends
  const rail = (ax, az, bx, bz) => s.furniture(() => {
    const x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), z0 = Math.min(az, bz), z1 = Math.max(az, bz);
    const alongX = x1 - x0 > z1 - z0, L = alongX ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round(L / 1.5));
    g.mat('panel', C.night); g.box(x0 - 0.06, y, z0 - 0.06, x1 + 0.06, y + 0.14, z1 + 0.06);
    for (let i = 0; i <= n; i++) { const u = i / n; const px = alongX ? x0 + (x1 - x0) * u : x0, pz = alongX ? z0 : z0 + (z1 - z0) * u; g.box(px - 0.04, y + 0.14, pz - 0.04, px + 0.04, y + 0.95, pz + 0.04); }
    g.mat('cast', C.brassDk); g.box(x0 - 0.02, y + 0.52, z0 - 0.02, x1 + 0.02, y + 0.56, z1 + 0.02);
    g.mat('felt', C.felt); g.box(x0 - 0.12, y + 0.95, z0 - 0.12, x1 + 0.12, y + 1.08, z1 + 0.12, { bevel: 0.04 });
  });
  runX(X0, X1, 9, (a, b) => rail(a, Z1 - 0.1, b, Z1 - 0.1));
  rail(X0 + 0.1, Z0, X0 + 0.1, Z1 - 0.1); rail(X1 - 0.1, Z0, X1 - 0.1, Z1 - 0.1);
  s.solid(X0, y, Z1 - 0.3, X1, y + 1.1, Z1 + 0.1); s.solid(X0 - 0.2, y, Z0, X0 + 0.25, y + 1.1, Z1); s.solid(X1 - 0.25, y, Z0, X1 + 0.2, y + 1.1, Z1);
  // two rows of benches, the back one on a low riser, an aisle down the middle and one at each end; behind them a
  // cross walk 2 m wide under the boards, so that people coming in through the wide opening spread out along it
  const rows = [{ z: -84.7, h: 0 }, { z: -86.6, h: 0.22 }];
  for (const r of rows) for (const side of [-1, 1]) {
    const xa = side < 0 ? X0 + 1.9 : 1.6, xb = side < 0 ? -1.6 : X1 - 1.9;
    if (r.h) { runX(xa, xb, 8.5, (a, b) => s.structure(() => { g.mat('felt', C.feltDk); g.box(a, y, r.z - 0.95, b, y + r.h, r.z + 0.95); })); s.solid(xa, y, r.z - 0.95, xb, y + r.h, r.z + 0.95, { surf: 'felt' }); }
    runX(xa + 0.2, xb - 0.2, 8, (a, b) => s.furniture(() => {
      const yb = y + r.h;
      g.mat('wood', '#6b5a48', { rough: -0.1 }); g.box(a, yb + 0.42, r.z - 0.2, b, yb + 0.47, r.z + 0.2, { bevel: 0.01 });
      g.mat('felt', C.felt); g.box(a + 0.02, yb + 0.47, r.z - 0.18, b - 0.02, yb + 0.5, r.z + 0.18);
      g.mat('wood', '#6b5a48'); g.box(a, yb + 0.55, r.z - 0.27, b, yb + 0.9, r.z - 0.22);
      g.mat('cast', '#2c3038'); for (let x = a + 0.1; x < b; x += 1.9) g.box(x, yb, r.z - 0.18, x + 0.05, yb + 0.42, r.z + 0.18);
    }));
    for (let x = xa + 0.6; x < xb - 0.3; x += 0.85) s.spot('sit', x, y + r.h + 0.46, r.z, 0, { tags: ['watch', 'listen', 'visitor'] });
  }
  for (let x = X0 + 1.2; x < X1 - 1; x += 1.2) if (Math.abs(x) > 1.3) s.spot('stand', x, y, Z1 - 0.75, 0, { tags: ['watch', 'rail', 'visitor'] });
  // the front bench's seat in the middle for the player (the Gap's own prompt is in lm_pumps_gap.js)
  seat(s, -2.4, y + 0.46, -84.7, 0, 'Sit on the front bench', { eye: 1.15, pitch: -0.32 });
  // the rail: what you see from it
  s.interact({ x: 0, y: y + 1.1, z: Z1 - 0.6, radius: 1.8, prompt: 'Lean on the rail', onUse: (gm) => { const h = hours(gm); say(gm, null, h >= 22 || h < 6 ? W_RAIL.slice(0, 1).concat(W_RAIL_NIGHT) : W_RAIL); } });
  // on the felt wall at the back: the lift board and the school slate
  sign(s, { kind: 'board', title: 'What the water costs', lines: W_LIFT, palette: [C.slate, C.chalk, C.yellow] }, -9, y + 2.1, Z0 + 0.01, { face: 'Z', w: 3.0, h: 2.0 });
  s.interact({ x: -9, y: y + 1.4, z: -88.9, radius: 1.8, prompt: 'Read the lift board', onUse: async (gm) => { await say(gm, null, W_LIFT_READ); find(gm, 'sloe-water-lifted'); } });
  sign(s, { kind: 'chalk', title: W_SCHOOL[0], lines: W_SCHOOL.slice(1).concat(['all ticked', 'a pump, with a face']) }, 9, y + 2.0, Z0 + 0.01, { face: 'Z', w: 1.5, h: 1.9 });
  s.interact({ x: 9, y: y + 1.4, z: -88.9, radius: 1.8, prompt: 'Read the school slate', onUse: (gm) => say(gm, null, W_SCHOOL_READ) });
  // the crew stairs down to the floor, a door in each back corner
  for (const sx of [-1, 1]) {
    const dx = sx * 17.1;
    s.furniture(() => {
      g.mat('cast', C.brassDk); g.box(dx - 0.62, y, Z0 - 0.02, dx + 0.62, y + 2.32, Z0 + 0.06);
      g.mat('wood', '#4f4438'); g.box(dx - 0.52, y, Z0 + 0.06, dx + 0.52, y + 2.2, Z0 + 0.1);
      g.mat('brushed', '#a9a79f'); g.box(dx - sx * 0.38, y + 1.0, Z0 + 0.1, dx - sx * 0.34, y + 1.12, Z0 + 0.16);
    });
    sign(s, { kind: 'plate', text: 'CREW STAIR', lines: ['down to the floor · visitors welcome'] }, dx, y + 2.55, Z0 + 0.02, { face: 'Z', w: 0.9, h: 0.3 });
    // and its door at the foot, on the floor of the hall
    s.furniture(() => {
      g.mat('cast', C.brassDk); g.box(dx - 0.62, 0, -89.82, dx + 0.62, 2.32, -89.74);
      g.mat('wood', '#4f4438'); g.box(dx - 0.52, 0, -89.74, dx + 0.52, 2.2, -89.7);
      g.mat('brushed', '#a9a79f'); g.box(dx - sx * 0.38, 1.0, -89.7, dx - sx * 0.34, 1.12, -89.64);
    });
    sign(s, { kind: 'plate', text: 'CREW STAIR', lines: ['up to the Listening Gallery'] }, dx, 2.55, -89.72, { face: 'z', w: 0.9, h: 0.3 });
  }
  // felt panels between them, and the gallery's own soft light
  s.deco(() => { g.mat('felt', '#6c7b68'); for (let x = X0 + 2; x < X1 - 1; x += 3) if (Math.abs(x + 9) > 2 && Math.abs(x - 9) > 1.2 && Math.abs(x) > 6.3 && Math.abs(x) < 15.4) g.box(x - 1.2, y + 1.2, Z0, x + 1.2, y + 3.4, Z0 + 0.06, { bevel: 0.02 }); });
  for (const x of [-12, 0, 12]) s.light({ at: [x, HALL.h - 0.6, -86.5], color: [1, 0.8, 0.6], power: 1.6, range: 7, clip, radius: 0.15 });
  s.zoneBox({ id: 'sloe-pumps-gallery', place: 'sloe-pumps-gallery', box: [X0, y - 0.5, GAL.z0, X1, HALL.h, Z1 + 0.2], name: 'The Listening Gallery', sub: 'The Pump Hall · twenty metres up', ambience: 'station', reverb: 'hall', headroom: 4 });
}

// ---------------------------------------------------------------------------------------------------------------
// the Change Desk: a dais at the front of the floor under the gallery; the duty board, the clock, the bell, the log
// ---------------------------------------------------------------------------------------------------------------
function desk(game, s, hall) {
  const g = s.g, dy = 0.3, top = 1.05, clip = [-6, -0.5, HALL.z0, 6, 7, -79];
  s.structure(() => { g.mat('planks', '#5f5044'); g.box(-3.2, 0, -85.5, 3.2, dy, -81.5, { bevel: 0.02, aoBottom: 0.6 }); g.mat('cast', C.brassDk); g.box(-3.22, dy - 0.04, -81.52, 3.22, dy, -81.48); });
  s.solid(-3.2, 0, -85.5, 3.2, dy, -81.5, { surf: 'wood' });
  s.furniture(() => {
    g.mat('wood', '#4a3d32', { rough: -0.1 }); g.box(-2.7, dy, -83.3, 2.7, top - 0.05, -82.5, { bevel: 0.02 });
    g.mat('slate', C.slate); g.box(-2.8, top - 0.05, -83.5, 2.8, top, -82.35, { bevel: 0.01 });
    g.mat('wood', '#6b5a48'); g.box(-0.35, dy, -84.7, 0.35, dy + 0.75, -84.1, { bevel: 0.02 });
    // the log, open
    g.mat('paper', '#e8e0cc'); g.box(-1.75, top, -83.15, -1.35, top + 0.025, -82.75); g.box(-1.33, top, -83.15, -0.93, top + 0.025, -82.75);
    g.mat('weave', C.red); g.box(-1.78, top - 0.002, -83.18, -0.9, top + 0.012, -82.72);
    // the hand bell: brass on a turned handle
    g.mat('cast', C.brass, { rough: -0.3 }); g.lathe(1.6, -83.0, [[0.11, top], [0.1, top + 0.03], [0.07, top + 0.1], [0.045, top + 0.15], [0.02, top + 0.16]], { segs: 18 });
    g.mat('wood', '#2a2420'); g.cyl(1.6, top + 0.16, -83.0, 0.02, 0.12, { segs: 8 }); g.lathe(1.6, -83.0, [[0.03, top + 0.28], [0.035, top + 0.31], [0, top + 0.33]], { segs: 8 });
    // a desk lamp with a green shade
    g.mat('cast', '#2c3038'); g.cyl(2.3, top, -83.1, 0.08, 0.02, { segs: 10 }); g.tube([[2.3, top + 0.02, -83.1], [2.3, top + 0.4, -83.1], [2.15, top + 0.48, -82.95]], 0.012, { segs: 5 });
    g.mat('paint', '#2f5a3e'); g.lathe(2.15, -82.95, [[0.11, top + 0.38], [0.05, top + 0.5]], { segs: 12, capBottom: false });
  });
  lamp(s, 'bare', 2.15, top + 0.42, -82.95, { K: 2700, power: 0.35, clip });
  s.solid(-2.8, dy, -83.5, 2.8, top, -82.35);
  s.spot('counter', 0, dy, -84.3, 0, { who: 'goran', tags: ['desk', 'pump'] });
  s.spot('work', -2.0, dy, -84.2, 0, { tags: ['desk', 'pump'] });
  s.interact({ x: 0, y: 1.3, z: -81.6, radius: 1.7, kind: 'talk', prompt: 'Talk to the keeper of the Change Desk', onUse: (gm) => gm.story && gm.story.talk('goran') });
  s.interact({ x: 1.6, y: 1.2, z: -81.9, radius: 1.0, prompt: 'Look at the hand bell', onUse: (gm) => say(gm, null, W_DESK_BELL) });
  s.interact({ x: -1.4, y: 1.2, z: -81.9, radius: 1.0, prompt: 'Read the duty log', onUse: (gm) => say(gm, null, W_DESK_LOG) });
  // the duty board on the front wall, chalked: it is redrawn when the set changes
  const zf = HALL.z0 + 0.21;
  sign(s, { kind: 'letters', text: 'THE CHANGE DESK', font: 'caps', palette: [C.chalk] }, 0, 6.2, zf + 0.01, { face: 'Z', w: 9, h: 1.1 });
  sign(s, { kind: 'letters', text: 'SET A OUTBOARD · SET B INBOARD · CHANGE AT 06:00', font: 'caps', palette: ['#c9c4b4'] }, 0, 5.2, zf + 0.01, { face: 'Z', w: 10, h: 0.45 });
  const paintDuty = (set) => (ctx, w, h) => {
    ctx.fillStyle = C.slate; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = w * 0.02; ctx.strokeRect(0, 0, w, h);
    ctx.fillStyle = C.chalk; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const L = dutyLines(set); ctx.font = '600 ' + Math.round(h * 0.26) + 'px ' + CAPS; ctx.fillText(L[0], w / 2, h * 0.24);
    ctx.font = '500 ' + Math.round(h * 0.13) + 'px ' + CAPS; ctx.fillText(L[1], w / 2, h * 0.5);
    ctx.fillStyle = '#f6d27a'; ctx.font = '500 ' + Math.round(h * 0.12) + 'px ' + HAND; ctx.fillText(L[2], w / 2, h * 0.72);
    ctx.fillStyle = C.chalk; ctx.font = '500 ' + Math.round(h * 0.09) + 'px ' + CAPS; ctx.fillText('CREWS 06 TO 14 · 14 TO 22 · 22 TO 06 · TWELVE A CREW', w / 2, h * 0.9);
  };
  hall.duty = picture(s, game, 2.8, 1.7, 160, paintDuty(hall.set), 'sloe-pumps-duty-' + hall.set, -4.8, 3.4, zf, 'Z');
  hall.paintDuty = paintDuty;
  s.interact({ x: -4.8, y: 1.6, z: -88.6, radius: 1.8, prompt: 'Read the duty board', onUse: (gm) => say(gm, null, [dutyLines(hall.set).join(' · ') + '.', 'Set A is the motors on the outer ends of the shafts, set B the inner. Each lamp over a motor is lit while its set has the main.']) });
  // the clock, redrawn as the minutes go
  const paintClock = (hh) => (ctx, w, h) => {
    const cx = w / 2, cy = h / 2, R = w * 0.47;
    ctx.fillStyle = C.wall; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#1b1e22'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.fillStyle = '#ece6d6'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, 0, 7); ctx.fill();
    ctx.strokeStyle = '#1b1e22'; for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, r0 = i % 5 ? R * 0.84 : R * 0.76; ctx.lineWidth = i % 5 ? 1.5 : 5; ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0); ctx.lineTo(cx + Math.sin(a) * R * 0.88, cy - Math.cos(a) * R * 0.88); ctx.stroke(); }
    ctx.fillStyle = '#1b1e22'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '600 ' + Math.round(R * 0.13) + 'px ' + CAPS; ctx.fillText('RING SIX', cx, cy + R * 0.38);
    const hand = (a, len, wd, col) => { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - Math.sin(a) * len * 0.15, cy + Math.cos(a) * len * 0.15); ctx.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); ctx.stroke(); };
    hand(((hh % 12) / 12) * PI * 2, R * 0.5, 9, '#1b1e22'); hand(((hh % 1)) * PI * 2, R * 0.75, 6, '#1b1e22');
    hand((((hh * 60) % 1)) * PI * 2, R * 0.8, 2, C.red);
    ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.fill();
  };
  let shown = -1, acc = 0;
  const clock = picture(s, game, 1.3, 1.3, 180, paintClock(hours(game)), null, 4.8, 3.6, zf, 'Z');
  s.structure(() => { g.mat('cast', C.brassDk); g.push(); g.move(4.8, 3.6, zf); g.rotX(PI / 2); g.lathe(0, 0, [[0.62, 0.0], [0.68, 0.0], [0.68, 0.07], [0.62, 0.07], [0.62, 0.0]], { segs: 28, capTop: false, capBottom: false }); g.pop(); });
  s.every((dt, gm) => {
    acc += dt; if (acc < 1.5) return; acc = 0;
    if (gm.player.frame !== s.frame) return;
    const hh = hours(gm), m = Math.floor(hh * 60);
    if (m !== shown) { shown = m; clock.redraw(paintClock(hh)); }
  });
  const label = () => { const hh = hours(game); return String(Math.floor(hh)).padStart(2, '0') + ':' + String(Math.floor((hh % 1) * 60)).padStart(2, '0'); };
  s.interact({ x: 4.8, y: 1.6, z: -88.6, radius: 1.8, prompt: 'Read the clock', onUse: (gm) => say(gm, null, W_CLOCK(label())) });
  s.zoneBox({ id: 'sloe-pumps-desk', place: 'sloe-pumps-desk', box: [-6.5, -0.5, HALL.z0, 6.5, 6, -80], name: 'The Change Desk', sub: 'The Pump Hall · the floor', ambience: 'station', reverb: 'hall', headroom: 20 });
  s.light({ at: [0, 5.5, -84], color: [1, 0.82, 0.6], power: 2.2, range: 9, clip, radius: 0.12 });
  s.light({ at: [0, 18.8, -86.5], type: 'spot', dir: [0, -1, 0.15], cone: [40, 20], color: [1, 0.85, 0.66], power: 5, range: 22, clip });
  void dutySet; void flag; void sfx;
}

// ---------------------------------------------------------------------------------------------------------------
// the Casing Room, through the anti wall: racks of worn parts, each with its passport, and the bronze drawer
// ---------------------------------------------------------------------------------------------------------------
const CR = { x0: -36, x1: -22.2, z0: -86, z1: -70, h: 5 };
function casing(game, s) {
  const g = s.g, clip = [CR.x0, -0.5, CR.z0, CR.x1 + 0.2, CR.h + 0.3, CR.z1];
  floor(s, CR.x0, CR.z0, CR.x1, CR.z1, 0, 'concrete', '#7a7c76');
  ceiling(s, CR.x0, CR.z0, CR.x1, CR.z1, CR.h, 'panel', '#33393f');
  const wo = { mat: 'panel', tint: '#4d5a56', dado: { h: 1.2, mat: 'concrete', tint: '#6a6c66' }, skirt: '#2c3038', t: 0.3 };
  wallX(s, CR.z0 - 0.15, CR.x0 - 0.3, CR.x1, 0, CR.h, wo, []); wallX(s, CR.z1 + 0.15, CR.x0 - 0.3, CR.x1, 0, CR.h, wo, []);
  wall(s, CR.x0 - 0.15, CR.z0, CR.x0 - 0.15, CR.z1, 0, CR.h, wo);
  // racks along the back wall: impellers, seal rings, shafts, a card wired to each
  for (let k = 0; k < 4; k++) {
    const z0 = -84.5 + k * 3.6, z1 = z0 + 3.0, xr = CR.x0 + 0.1;
    s.furniture(() => {
      g.mat('cast', '#3a4048'); for (const z of [z0, z1]) g.box(xr, 0, z - 0.04, xr + 0.9, 3.6, z + 0.04);
      for (const y of [0.15, 1.2, 2.25, 3.3]) g.box(xr, y, z0, xr + 0.9, y + 0.05, z1);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        const y = 0.2 + j * 1.05, z = z0 + 0.5 + i * 1.0, age = (k * 3 + i + j * 2) % 5;
        g.mat('cast', ['#8a6d3a', '#7a6034', '#6a5a38', '#5c6a4c', '#58705e'][age], { rough: 0.1 });
        if ((i + j + k) % 3 === 0) { g.push(); g.move(xr + 0.45, y + 0.42, z); g.rotZ(PI / 2); g.lathe(0, 0, [[0.06, -0.06], [0.4, -0.03], [0.4, 0.03], [0.06, 0.06]], { segs: 7 }); g.pop(); }
        else if ((i + j + k) % 3 === 1) { g.push(); g.move(xr + 0.45, y + 0.4, z); g.rotZ(PI / 2); g.lathe(0, 0, [[0.3, -0.04], [0.38, -0.04], [0.38, 0.04], [0.3, 0.04], [0.3, -0.04]], { segs: 16 }); g.pop(); }
        else g.tube([[xr + 0.45, y + 0.12, z - 0.42], [xr + 0.45, y + 0.12, z + 0.42]], 0.08, { segs: 8 });
        g.mat('paper', '#e8dcc0'); g.box(xr + 0.88, y + 0.12, z - 0.06, xr + 0.9, y + 0.24, z + 0.06);
      }
    });
  }
  s.interact({ x: CR.x0 + 1.6, y: 1.5, z: -82.8, radius: 1.8, prompt: 'Look at the racks', onUse: (gm) => say(gm, null, W_RACK) });
  s.interact({ x: CR.x0 + 1.6, y: 1.5, z: -76.6, radius: 1.8, prompt: 'Read the passports', onUse: (gm) => say(gm, null, W_PASSPORTS) });
  // the drawer cabinet on the front wall: nine drawers, bronze in the bottom one
  const dx = -29, dz = CR.z0 + 0.05;
  s.furniture(() => {
    g.mat('cast', '#4a5560'); g.box(dx - 0.9, 0, dz, dx + 0.9, 1.75, dz + 0.65, { bevel: 0.02 });
    for (let i = 0; i < 9; i++) { const y = 0.08 + i * 0.185; g.mat('cast', i === 0 ? '#5d6a72' : '#56636c'); g.box(dx - 0.84, y, dz + 0.65, dx + 0.84, y + 0.165, dz + 0.68); g.mat('cast', C.brass, { rough: -0.2 }); g.box(dx - 0.15, y + 0.06, dz + 0.68, dx + 0.15, y + 0.1, dz + 0.71); }
    g.mat('cast', '#c8a45e', { rough: -0.35 }); g.box(dx - 0.84, 0.08, dz + 0.68, dx + 0.84, 0.095, dz + 0.69);
  });
  sign(s, { kind: 'label', text: 'BRONZE', lines: ['BOTTOM DRAWER'] }, dx, 1.95, dz + 0.02, { face: 'Z', w: 0.7, h: 0.22 });
  s.interact({ x: dx, y: 0.9, z: dz + 1.3, radius: 1.3, prompt: 'Open the bronze drawer', onUse: async (gm) => { sfx(gm, 'lid-up', s.frame, dx, 0.2, dz + 0.7); await say(gm, null, W_BRONZE_READ); sfx(gm, 'lid-down', s.frame, dx, 0.2, dz + 0.7); } });
  // the workbench, and motor B of pump 12 on a stand for rewinding (the crane's last lift)
  s.furniture(() => {
    g.mat('wood', '#6b5a48'); g.box(-27.5, 0.85, CR.z1 - 1.0, -23.0, 0.92, CR.z1 - 0.15); g.mat('cast', '#2c3038'); for (const x of [-27.4, -23.1]) g.box(x - 0.05, 0, CR.z1 - 0.95, x + 0.05, 0.85, CR.z1 - 0.2);
    g.mat('cast', '#3a5a8a'); g.box(-26.8, 0.92, CR.z1 - 0.7, -26.5, 1.12, CR.z1 - 0.45);
    g.mat('cast', '#2c3038'); g.box(-32.2, 0, -78.6, -29.8, 0.7, -77.4, { bevel: 0.02 });
    g.mat('panel', '#2f3a4e'); axXr(g, -31, 1.5, -78); g.lathe(0, 0, [[0, -1.0], [0.7, -1.0], [0.78, -0.88], [0.78, 0.88], [0.7, 1.0], [0, 1.0]], { segs: 20 }); g.pop();
    g.mat('weave', '#b56a3a'); for (let i = 0; i < 5; i++) { g.push(); g.move(-31.9 + i * 0.4, 1.5, -78); g.rotZ(PI / 2); g.lathe(0, 0, [[0.79, -0.04], [0.83, -0.04], [0.83, 0.04], [0.79, 0.04], [0.79, -0.04]], { segs: 20 }); g.pop(); }
  });
  s.solid(-32.2, 0, -78.8, -29.8, 2.3, -77.2); s.solid(-27.5, 0, CR.z1 - 1.0, -23.0, 0.92, CR.z1 - 0.15);
  sign(s, { kind: 'label', text: 'PUMP 12 · MOTOR B', lines: ['REWIND · BACK IN ON TUESDAY'] }, -31, 0.45, -77.39, { face: 'Z', w: 0.9, h: 0.24 });
  sign(s, { kind: 'notice', title: W_CASING_BOARD[0], lines: W_CASING_BOARD.slice(1) }, -22.7, 1.7, -82.2, { face: 'x', w: 0.6, h: 0.8 });
  s.spot('work', -25.2, 0, CR.z1 - 1.4, PI, { tags: ['pump', 'casing'] }); s.spot('work', -31, 0, -79.4, 0, { tags: ['pump', 'casing'] }); s.spot('browse', CR.x0 + 1.4, 0, -80.6, -PI / 2, { tags: ['pump', 'casing'] });
  for (const z of [-82, -74]) lamp(s, 'globe', -29, CR.h - 1.2, z, { K: 3400, power: 2.6, range: 11, clip, drop: 1.2, r: 0.2 });
  s.ambient({ box: clip, sky: '#a4aca6', ground: '#5d5546', power: 0.2 });
  s.light({ at: [CR.x0 + 2.2, 3.2, -78], color: [1, 0.86, 0.7], power: 3, range: 8, clip });
  s.zoneBox({ id: 'sloe-pumps-casing', place: 'sloe-pumps-casing', box: [CR.x0, -0.5, CR.z0, CR.x1, CR.h, CR.z1], name: 'The Casing Room', sub: 'The Pump Hall · every piece has a passport', ambience: 'shop', reverb: 'room', headroom: CR.h });
}
function axXr(g, x, y, z) { g.push(); g.move(x, y, z); g.rotZ(-PI / 2); return g; }

// ---------------------------------------------------------------------------------------------------------------
// Low Pressure, through the spinward wall: the crews' canteen, where everybody shouts
// ---------------------------------------------------------------------------------------------------------------
const LP = { x0: 22.2, x1: 38, z0: -86, z1: -68, h: 4 };
function lowPressure(game, s) {
  const g = s.g, clip = [LP.x0 - 0.2, -0.5, LP.z0, LP.x1, LP.h + 0.3, LP.z1];
  floor(s, LP.x0, LP.z0, LP.x1, LP.z1, 0, 'tile', '#8a8270');
  ceiling(s, LP.x0, LP.z0, LP.x1, LP.z1, LP.h, 'plaster', '#cfc6b0');
  const wo = { mat: 'plaster', tint: '#d6c9a8', dado: { h: 1.2, mat: 'tile', tint: '#3d5a52' }, skirt: '#2c3038', t: 0.3 };
  wallX(s, LP.z0 - 0.15, LP.x0, LP.x1 + 0.3, 0, LP.h, wo, []); wallX(s, LP.z1 + 0.15, LP.x0, LP.x1 + 0.3, 0, LP.h, wo, []);
  wall(s, LP.x1 + 0.15, LP.z0, LP.x1 + 0.15, LP.z1, 0, LP.h, wo);
  // the counter along the back, the pot and the urn
  s.furniture(() => {
    g.mat('wood', '#5f5044'); g.box(35.6, 0, -84, 36.4, 1.0, -72); g.mat('slate', C.slate); g.box(35.5, 1.0, -84.1, 36.5, 1.05, -71.9);
    g.mat('brushed', '#a8aaa6', { rough: -0.2 }); g.cyl(36, 1.05, -80, 0.32, 0.45, { segs: 18 }); g.cyl(36, 1.5, -80, 0.34, 0.03, { segs: 18 });
    g.mat('cast', C.brass, { rough: -0.2 }); g.cyl(36, 1.05, -76, 0.2, 0.55, { segs: 14 }); g.tube([[35.82, 1.2, -76], [35.7, 1.2, -76]], 0.02, { segs: 5 });
    g.mat('glaze', '#e8e2d4'); for (let i = 0; i < 8; i++) g.cyl(36.1, 1.05 + Math.floor(i / 4) * 0.08, -74 + (i % 4) * 0.22, 0.08, 0.07, { segs: 10 });
  });
  s.solid(35.5, 0, -84.1, 36.5, 1.05, -71.9);
  s.loop('sizzle', 36, 1.3, -80, { vol: 0.35, radius: 9 }); s.loop('steam', 36, 1.5, -76, { vol: 0.2, radius: 6 });
  sign(s, { kind: 'board', title: 'Low Pressure', lines: W_LOWP, palette: [C.black, C.chalk, '#cf452c'] }, LP.x1 - 0.01, 2.6, -78, { face: 'x', w: 2.6, h: 1.4 });
  s.interact({ x: 35.0, y: 1.3, z: -80, radius: 1.4, prompt: 'Noodles in broth, 0.96', onUse: (gm) => { if (gm.wallet && gm.wallet.spend(0.96, 'Noodles, Low Pressure')) toast(gm, W_NOODLES); } });
  s.interact({ x: 35.0, y: 1.3, z: -76, radius: 1.2, prompt: 'A cup of broth (free)', onUse: (gm) => { sfx(gm, 'cup', s.frame, 36, 1.2, -76); toast(gm, W_BROTH); } });
  s.spot('counter', 36.9, 0, -78, -PI / 2, { tags: ['cook', 'lowpressure'] });
  // long tables with benches, crews along them
  for (let k = 0; k < 3; k++) {
    const z = -83 + k * 5;
    s.furniture(() => {
      g.mat('wood', '#7a6650', { rough: -0.1 }); g.box(24.5, 0.72, z - 0.45, 33.5, 0.77, z + 0.45, { bevel: 0.01 }); g.mat('cast', '#2c3038'); for (const x of [25, 33]) g.box(x - 0.05, 0, z - 0.35, x + 0.05, 0.72, z + 0.35);
      g.mat('wood', '#6b5a48'); for (const sz of [-1, 1]) { g.box(24.5, 0.42, z + sz * 0.8 - 0.17, 33.5, 0.46, z + sz * 0.8 + 0.17); for (const x of [25, 33]) g.box(x - 0.04, 0, z + sz * 0.8 - 0.12, x + 0.04, 0.42, z + sz * 0.8 + 0.12); }
      g.mat('glaze', '#e8e2d4'); for (let x = 25.5; x < 33; x += 1.6) g.cyl(x + (k % 2) * 0.4, 0.77, z + ((x * 7) % 2 > 1 ? 0.2 : -0.2), 0.11, 0.06, { segs: 10 });
    });
    s.solid(24.5, 0, z - 0.45, 33.5, 0.77, z + 0.45);
    for (let x = 25.3; x < 33.2; x += 0.9) for (const sz of [-1, 1]) s.spot('sit', x, 0.46, z + sz * 0.8, sz < 0 ? 0 : PI, { tags: ['pump', 'eat', 'lowpressure'] });
  }
  s.interact({ x: 29, y: 1.2, z: -78, radius: 2.4, prompt: 'Listen to the next table', onUse: (gm) => say(gm, null, W_LOWP_TALK) });
  for (const z of [-82, -76, -70.5]) s.loop('murmur', 29, 1.4, z, { vol: 0.65, radius: 12 });
  for (const z of [-83, -78, -73]) lamp(s, 'globe', 29, LP.h - 0.9, z, { K: 2900, power: 2.4, range: 10, clip, drop: 0.9, r: 0.2 });
  s.ambient({ box: clip, sky: '#c9b89a', ground: '#6a5a44', power: 0.24 });
  s.light({ at: [35, 2.6, -78], color: [1, 0.8, 0.55], power: 3, range: 7, clip });
  s.zoneBox({ id: 'sloe-pumps-lowpressure', place: 'sloe-pumps-lowpressure', box: [LP.x0, -0.5, LP.z0, LP.x1, LP.h, LP.z1], name: 'Low Pressure', sub: 'The Pump Hall · the crews\' canteen', ambience: 'feast', reverb: 'room', headroom: LP.h });
}

// ---------------------------------------------------------------------------------------------------------------
// people: a crew of twelve on the floor at every hour (walking the rows, at rods, at the desk), visitors in the
// gallery from 07 to 21, schools on Saturday morning, and Low Pressure full after each change of crew
// ---------------------------------------------------------------------------------------------------------------
function people(game, s) {
  // the crew's spots: at the rods of every fourth pump, and walking the side walks
  for (const p of PUMPS) if (p.k % 4 === (p.sx < 0 ? 1 : 3)) s.spot('work', p.sx * 15.6, 0, p.z + 0.9, p.sx < 0 ? PI / 2 : -PI / 2, { tags: ['pump', 'crew', 'rod'] });
  for (let z = -78; z < 86; z += 22) { s.spot('stand', -2.2, 0, z, PI / 2, { tags: ['pump', 'crew'] }); s.spot('chat', 2.2, 0, z + 9, -PI / 2, { tags: ['pump', 'crew'] }); }
  s.path([[0, -80], [0, 88]], { width: 3 }); s.path([[-19, -80], [-19, 88]], { width: 2 }); s.path([[19, -80], [19, 88]], { width: 2 });
  s.path([[0, -80], [-19, -80], [-22.5, -78.9], [-29, -78.9]]); s.path([[0, -80], [19, -80], [22.5, -78.9], [29, -78.9]]);
  s.path([[0, -80], [0, -88.5], [0, -92]]); const gy = { y: GAL.y };
  // the lobbies' walks are loops, so that nobody comes or goes by the cab: the gallery's people come and go by the
  // crew stairs in its two back corners, and the floor's by the far end of the hall
  s.path([[0, -92], [-2.5, -93.6], [2.5, -93.6], [0, -92]]);
  s.path([[-3, -93.4], [3, -93.4]], gy);
  s.path([[-3, -93.4], [-3.2, -88.6], [-16.9, -88.6], [-17.2, -89.5]], gy); s.path([[3, -93.4], [3.2, -88.6], [16.9, -88.6], [17.2, -89.5]], gy);
  s.path([[-16.9, -88.6], [-16.9, -83.6], [-1.4, -83.6], [0, -83.6], [1.4, -83.6], [16.9, -83.6], [16.9, -88.6]], gy);
  s.path([[-3.2, -88.6], [0, -88.6], [3.2, -88.6]], gy);           // (no walk down the middle aisle: that is the way to the rail, kept clear)
  // the crew stairs: from each gallery door down inside the front wall to the floor door, and on to the side walk
  for (const sx of [-1, 1]) s.path([[sx * 17.2, GAL.y, -89.5], [sx * 17.2, GAL.y, -90.7], [sx * 17.2, 0, -90.7], [sx * 17.2, 0, -89.2], [sx * 19, 0, -80]]);
  gapCrowd(game, s);
  magnets(game, s, [
    { day: 0, from: 5.5, to: 6.3, place: 'sloe-pumps-gallery', k: 0.3 },
    { day: 3, from: 9, to: 12, place: 'sloe-pumps-gallery', k: 0.35 },
    { day: 0, from: 6.0, to: 7.0, place: 'sloe-pumps-lowpressure', k: 0.55 },
    { day: 0, from: 14.0, to: 15.0, place: 'sloe-pumps-lowpressure', k: 0.55 },
    { day: 0, from: 22.0, to: 23.0, place: 'sloe-pumps-lowpressure', k: 0.55 },
    { day: 0, from: 8, to: 20, place: 'sloe-pumps-gallery', k: 0.05 },
  ]);
}

// The Gap's audience: the town is asleep before half past six, so the people who come up for the change at 06:00 are
// a crowd of their own, set on the gallery's benches and along its rail. They are set while the player is not in the
// gallery (or when the clock jumps, as the bench's wait does behind a fade), and cleared after the change once the
// player has gone.
function gapCrowd(game, s) {
  const st = { ids: null, t: 0, lastH: -1 };
  const inGallery = (gm) => !!(gm.zone && gm.zone.place === 'sloe-pumps-gallery');
  const clear = (gm) => { const P = gm.people; if (st.ids && P && P.byId) for (const id of st.ids) { const hd = P.byId(id); if (hd && hd.hide) hd.hide(); } st.ids = null; };
  s.every((dt, gm) => {
    st.t -= dt; if (st.t > 0) return; st.t = 1;
    const h = hours(gm), jumped = st.lastH >= 0 && Math.abs(h - st.lastH) > 0.2; st.lastH = h;
    const P = gm.people; if (!P || !P.spawnCrowd) return;
    const on = h >= 5.6 && h < 6.25;
    if (on && !st.ids && (jumped || !inGallery(gm))) { const ids = P.spawnCrowd(s.frame, 'sloe-pumps-gallery', 40); st.ids = ids && ids.length ? ids : null; }
    else if (!on && st.ids && (h >= 6.4 || h < 5.5) && (jumped || !inGallery(gm))) clear(gm);
  });
  s.onDispose(() => clear(game));
}
