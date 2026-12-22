// The Pump Hall: the Keel, Ring Six, floor on deck 5, ceiling at deck 11 (content/drums/sloe.md, section 6).
//
// One hall 180 m along the axis, 44 m round the drum and 24 m tall. Forty-eight pumps in two rows of twenty-four, casings
// three metres tall in night-blue with brass plates, each on one shaft between two motors (set A outboard, set B
// inboard) with a flywheel that turns, and a riser from every pump up into a single main as wide as a room that runs the
// length of the hall. Every pump is turning, and the whole hall is one deep note. At 06:00 the sets change over: the Gap.
//
// The cab sets you down in the gallery lobby, twenty metres up the front wall; six paces on is the Listening Gallery's
// felt rail and the whole hall below. Smaller places (lm_pumps_rooms.js): the gallery itself, the Change Desk on the
// floor at the front end (Goran Takeda's), the Casing Room with the bronze drawer, and Low Pressure, the crews' canteen.
// The Gap and the rods (lm_pumps_gap.js). Words: lm_pumps_words.js. Shared parts: lm_pumps_parts.js.
import { floor, ceiling, wall } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { deckRadius } from '../../core/drum.js';
import { PI, REGION, HALL, GAL, MAIN, PUMPS, C, ENV, tick, runZ, runX, lineZ, ownMesh, instancesX, drawFlywheel, figures, hallBed, dutySet, hours, wallX } from './lm_pumps_parts.js';
import { buildRooms } from './lm_pumps_rooms.js';
import { buildGap } from './lm_pumps_gap.js';

export const place = {
  id: 'sloe-lm-pumps', name: 'The Pump Hall', order: 10,
  region: REGION,
  stops: [
    { id: 'sloe-pumps', name: 'The Pump Hall', sub: 'the Keel · deck 5 · Ring Six · the Listening Gallery', group: 'The Keel', spawn: 'sloe-pumps', deck: 10, zd: 2292 },
    { id: 'sloe-pumps-floor', name: 'The Pump Hall, the floor', sub: 'the Keel · deck 5 · Ring Six · the Change Desk', group: 'The Keel', spawn: 'sloe-pumps-floor', deck: 5, zd: 2292 },
  ],
  async build(game) {
    const t0 = performance.now(), ms = [];
    const lap = () => { ms.push(Math.round(performance.now() - t0)); };
    const W = game.world;
    const f = W.frame('sloe-pumps', deckRadius(5), 0.9, (6 - 0.5) * 416.67);
    const s = W.scope('sloe-pumps', f);
    const hall = { speed: 1, drive: null, angle: 0, set: dutySet(game), gap: false, wool: false, f, s };

    shell(s); lap();
    await tick();
    theMain(s);
    await tick();
    for (let i = 0; i < PUMPS.length; i++) { pumpAt(s, PUMPS[i]); if (i % 8 === 7) await tick(); }
    lap();
    moving(s, game, hall); lap();
    await tick();
    hallLight(s);
    await buildRooms(game, s, f, hall); lap();
    buildGap(game, s, f, hall); lap();

    // the hall's own bed: the pumps' note, Low Pressure's shouting, the Casing Room's muffled note, the Gap's silence
    hall.bed = hallBed(s, game, ['sloe-pumps-hall', 'sloe-pumps-gallery', 'sloe-pumps-desk', 'sloe-pumps-lobby', 'sloe-pumps-galobby', 'sloe-pumps-casing', 'sloe-pumps-lowpressure'], BEDS, (gm, z) => {
      if (hall.gap) return 'gap';
      if (z.id === 'sloe-pumps-lowpressure') return hall.wool ? 'lowpWool' : 'lowp';
      if (z.id === 'sloe-pumps-casing') return 'room';
      return hall.wool ? 'wool' : 'hall';
    });
    s.zoneBox({ id: 'sloe-pumps-hall', place: 'sloe-pumps', box: [HALL.x0, -0.5, HALL.z0, HALL.x1, HALL.h, HALL.z1], name: 'The Pump Hall', sub: 'The Keel · Ring Six · deck 5', ambience: 'station', reverb: 'hall', headroom: 24, env: ENV });
    for (let z = -60; z <= 75; z += 45) s.loop('air', 0, 21, z, { vol: 0.24, radius: 50 });

    let left = s.finish(40);
    while (left) { await tick(); left = s.finish(40); }
    game.spawns['sloe-pumps'] = { frame: f, x: 0, y: GAL.y, z: -93.2, yaw: PI };
    game.spawns['sloe-pumps-floor'] = { frame: f, x: -2.6, y: 0, z: -93.4, yaw: PI };
    console.log('[sloe-lm-pumps] built in ' + (performance.now() - t0).toFixed(0) + ' ms (shell ' + ms[0] + ', pumps ' + ms[1] + ', moving ' + ms[2] + ', rooms ' + ms[3] + ', gap ' + ms[4] + ')');
  },
};

// the beds by name (region sound fields laid over the zone's bed: src/drums/README.md, "Sound")
const PUMP_NOTE = { kind: 'machine', machine: 'pump', level: 2.4, lp: 320 };
const DRONE = { kind: 'drone', notes: [33, 45, 52], level: 1.3 };
const FAN = { kind: 'machine', machine: 'fan', level: 0.55 };
const BEDS = {
  hall: { bed: 'station', sound: { crowd: 0.12, talk: 0.12, steps: 0.6, events: 0.35, hum: 0.6, air: 0.5, bright: -0.45, add: [PUMP_NOTE, DRONE, FAN] } },
  wool: { bed: 'station', sound: { crowd: 0.05, talk: 0.05, steps: 0.3, events: 0.2, hum: 0.3, air: 0.3, bright: -1, level: 0.38, add: [PUMP_NOTE, DRONE] } },
  gap: { bed: 'quiet', sound: { crowd: 0, talk: 0, kids: 0, steps: 0, events: 0, hum: 0, air: 0.35, tunes: 0, add: [{ kind: 'machine', machine: 'fan', level: 0.4 }, { kind: 'water', water: 'swell', level: 0.3, lp: 420 }] } },
  lowp: { bed: 'feast', sound: { crowd: 1.3, talk: 1.45, tunes: 0, kids: 0, bright: 0.1, add: [{ kind: 'machine', machine: 'pump', level: 0.7, lp: 200 }] } },
  lowpWool: { bed: 'feast', sound: { crowd: 1.0, talk: 1.1, tunes: 0, kids: 0, bright: -1, level: 0.45, add: [{ kind: 'machine', machine: 'pump', level: 0.5, lp: 200 }] } },
  room: { bed: 'shop', sound: { crowd: 0.2, talk: 0.2, tunes: 0, add: [{ kind: 'machine', machine: 'pump', level: 1.1, lp: 220 }, { kind: 'drone', notes: [33, 45], level: 0.6 }] } },
};

// ---------------------------------------------------------------------------------------------------------------
// the shell: floor, aisles, roof and beams, the long walls, the front wall (with the gallery's door twenty metres up),
// the far wall in lamp glow, the crane rails and the parked crane
// ---------------------------------------------------------------------------------------------------------------
function shell(s) {
  const g = s.g, X0 = HALL.x0, X1 = HALL.x1, Z0 = HALL.z0, Z1 = HALL.z1, H = HALL.h;
  floor(s, X0, Z0, X1, Z1, 0, 'concrete', C.concrete, { matOpts: { rough: -0.2 } });
  runZ(Z0, Z1, 12, (a, b, i) => s.structure(() => {
    // the middle aisle in deckplate, the side walks too, yellow lines along the plinths, a drain every other bay
    g.mat('deckplate', C.deck); g.box(-4.6, 0, a, 4.6, 0.008, b, { faces: 'Y' });
    for (const sx of [-1, 1]) g.box(sx * 16.4, 0, a, sx * 21.6, 0.008, b, { faces: 'Y' });
    g.mat('paint', C.yellow, { rough: -0.2 }); for (const x of [-4.75, 4.75, -16.25, 16.25]) g.box(x - 0.06, 0, a, x + 0.06, 0.011, b, { faces: 'Y' });
    if (i % 2) { g.mat('cast', '#2c2a28'); g.box(-0.6, 0, a + 4, 0.6, 0.012, a + 4.5, { faces: 'Y' }); }
  }));
  ceiling(s, X0, Z0, X1, Z1, H, 'panel', '#262b31');
  // roof beams across the hall between the pumps, and purlins along it
  for (let z = Z0 + 3.75; z < Z1; z += 7.5) runX(X0, X1, 11, (a, b) => s.structure(() => {
    g.mat('cast', '#30363d'); g.box(a, H - 1.1, z - 0.18, b, H - 0.95, z + 0.18); g.box(a, H - 0.95, z - 0.04, b, H - 0.15, z + 0.04); g.box(a, H - 0.15, z - 0.18, b, H, z + 0.18);
  }));
  runZ(Z0, Z1, 15, (a, b) => s.structure(() => { g.mat('cast', '#2a2f35'); for (const x of [-15, -5, 5, 15]) g.box(x - 0.1, H - 0.6, a, x + 0.1, H - 0.15, b); }));
  // the long walls: concrete dado to 3 m, panelled above in lichen grey, openings for the Casing Room and Low Pressure
  const dado = { h: 3.0, mat: 'concrete', tint: '#6e706a' };
  const wallO = { mat: 'panel', tint: C.wall, dado, skirt: '#2c3038', t: 0.4 };
  longWall(s, X0, Z0, Z1, H, wallO, [{ at: -80.5, w: 3.2, h: 3.0 }]);
  longWall(s, X1, Z0, Z1, H, wallO, [{ at: -80.5, w: 3.2, h: 3.0 }]);
  // pilasters on the long walls at every pump, and a painted band where the dado stops
  for (let z = Z0 + 3.75; z < Z1; z += 7.5) for (const sx of [-1, 1]) s.structure(() => {
    g.mat('panel', '#465250'); g.box(sx > 0 ? X1 - 0.65 : X0 + 0.2, 0, z - 0.4, sx > 0 ? X1 - 0.2 : X0 + 0.65, H - 1.1, z + 0.4, { bevel: 0.02 });
    g.mat('cast', '#30363d'); g.box(sx > 0 ? X1 - 0.95 : X0 + 0.2, 18.6, z - 0.5, sx > 0 ? X1 - 0.2 : X0 + 0.95, 19.0, z + 0.5);
  });
  runZ(Z0, Z1, 12, (a, b) => s.structure(() => { g.mat('paint', C.lichen); for (const sx of [-1, 1]) g.box(sx > 0 ? X1 - 0.23 : X0 + 0.2, 3.0, a, sx > 0 ? X1 - 0.2 : X0 + 0.23, 3.25, b); }));
  // the crane rails on the corbels, both walls, and the crane parked toward the back
  runZ(Z0 + 1, Z1 - 1, 12, (a, b) => s.structure(() => { g.mat('cast', '#3a3f45'); for (const sx of [-1, 1]) { const x = sx * (HALL.x1 - 0.7); g.box(x - 0.3, 19.0, a, x + 0.3, 19.5, b); g.mat('brushed', '#8a8e92'); g.box(x - 0.06, 19.5, a, x + 0.06, 19.62, b); g.mat('cast', '#3a3f45'); } }));
  { const zc = 64; runX(X0 + 0.8, X1 - 0.8, 11, (a, b) => s.structure(() => { g.mat('paint', C.yellow, { rough: -0.1 }); g.box(a, 19.7, zc - 0.7, b, 20.9, zc - 0.35); g.box(a, 19.7, zc + 0.35, b, 20.9, zc + 0.7); g.mat('cast', '#2c3038'); g.box(a, 20.9, zc - 0.7, b, 21.0, zc + 0.7); }));
    s.furniture(() => {
      g.mat('cast', '#2c3038'); g.box(-6.5, 19.2, zc - 0.9, -4.5, 20.6, zc + 0.9, { bevel: 0.03 });
      g.mat('brushed', '#5a5e62'); for (const dz of [-0.3, 0.3]) g.tube([[-5.5, 19.2, zc + dz], [-5.5, 11.5, zc + dz]], 0.025, { segs: 4 });
      g.mat('paint', C.red); g.box(-5.9, 11.0, zc - 0.25, -5.1, 11.5, zc + 0.25, { bevel: 0.03 });
      g.mat('cast', '#3a3f45'); g.tube([[-5.5, 11.0, zc], [-5.5, 10.5, zc], [-5.2, 10.2, zc], [-5.0, 10.5, zc]], 0.06, { segs: 6 });
      g.mat('felt', C.feltDk); g.box(-5.15, 9.7, zc - 0.12, -4.95, 10.4, zc - 0.02); g.box(-5.15, 9.7, zc + 0.02, -4.95, 10.4, zc + 0.12);
    });
    sign(s, { kind: 'plate', text: 'CRANE · 40 T', lines: ['last lift: pump 12, motor B'] }, 0, 20.3, zc - 0.72, { face: 'z', w: 2.4, h: 0.5 });
  }
  // the front wall: the floor lobby's door, and the gallery lobby's door twenty metres up
  const fw = { mat: 'panel', tint: C.wall, dado, skirt: '#2c3038', t: 0.4 };
  wallX(s, Z0, X0, X1, 0, GAL.y, fw, [{ x0: -2, x1: 2, h: 2.9 }]);
  wallX(s, Z0, X0, X1, GAL.y, H - GAL.y, { mat: 'felt', tint: C.felt, skirt: false, t: 0.4 }, [{ x0: -5, x1: 5, h: 3.1 }]);
  // the far wall: pale plaster in lamp glow, the hall's name, and the main going through it
  wallX(s, Z1, X0, X1, 0, H, { mat: 'plaster', tint: '#d8d2c2', dado: { h: 3.0, mat: 'concrete', tint: '#7a7c76' }, skirt: '#2c3038', t: 0.4 }, []);
  sign(s, { kind: 'letters', text: 'THE PUMP HALL', font: 'caps', palette: ['#2e3438'] }, 0, 19.2, Z1 - 0.25, { face: 'z', w: 22, h: 2.6 });
  sign(s, { kind: 'letters', text: 'RING SIX · FORTY-EIGHT PUMPS · TWO SETS · ONE MAIN', font: 'caps', palette: ['#4a4f6b'] }, 0, 8.2, Z1 - 0.25, { face: 'z', w: 26, h: 1.0 });
  s.ambient({ box: [X0, 0, Z0, X1, H, Z1], sky: '#b7c2c4', ground: '#6a6458', power: 0.34, soft: 2, spec: 0.4 });
}

// A wall along z at x = xc, cut into pieces short enough to bend; openings [{ at (frame z), w, h }]
function longWall(s, xc, z0, z1, h, o, openings) {
  let z = z0;
  const solid = (u0, u1) => runZ(u0, u1, 12, (a, b) => wall(s, xc, a, xc, b, 0, h, o));
  for (const op of openings) {
    if (op.at > z + 0.01) solid(z, op.at);
    wall(s, xc, op.at, xc, op.at + op.w, 0, h, Object.assign({}, o, { openings: [{ at: 0, w: op.w, h: op.h }] }));
    z = op.at + op.w;
  }
  if (z < z1 - 0.01) solid(z, z1);
}

// ---------------------------------------------------------------------------------------------------------------
// the main: one pipe as wide as a room down the middle of the hall, flanged every twelve metres, hung from the roof
// ---------------------------------------------------------------------------------------------------------------
function axZ(g, x, y, z) { g.push(); g.move(x, y, z); g.rotX(PI / 2); return g; }
function theMain(s) {
  const g = s.g, y = MAIN.y, r = MAIN.r, za = HALL.z0 + 5.5, zb = HALL.z1;
  runZ(za, zb, 12, (a, b) => s.structure(() => {
    g.mat('panel', '#33394a', { rough: -0.15 }); g.tube(lineZ(0, y, a, b, 3), r, { segs: 28, caps: false });
    g.mat('cast', C.brassDk); axZ(g, 0, y, a); g.lathe(0, 0, [[r, -0.22], [r + 0.18, -0.2], [r + 0.18, 0.2], [r, 0.22]], { segs: 28 }); g.pop();
    g.mat('cast', C.brass, { rough: -0.2 }); for (let i = 0; i < 20; i++) { const t = i / 20 * PI * 2; g.box(Math.cos(t) * (r + 0.12) - 0.06, y + Math.sin(t) * (r + 0.12) - 0.06, a - 0.28, Math.cos(t) * (r + 0.12) + 0.06, y + Math.sin(t) * (r + 0.12) + 0.06, a + 0.28); }
    // a saddle and two hangers to the roof beam
    g.mat('cast', '#2c3038'); for (const sx of [-1, 1]) g.tube([[sx * 1.5, y + 1.3, (a + b) / 2], [sx * 1.8, HALL.h - 1.0, (a + b) / 2]], 0.07, { segs: 6 });
    g.box(-1.9, y + 1.2, (a + b) / 2 - 0.25, 1.9, y + 1.45, (a + b) / 2 + 0.25);
  }));
  // its blind front end, domed, under the gallery
  s.structure(() => { g.mat('panel', '#33394a', { rough: -0.15 }); axZ(g, 0, y, za); g.lathe(0, 0, [[r, 0], [r * 0.95, -0.5], [r * 0.75, -1.1], [r * 0.4, -1.5], [0, -1.62]], { segs: 28 }); g.pop(); });
  // the stencil and the flow arrows, both sides
  for (const sx of [-1, 1]) sign(s, { kind: 'letters', text: 'THE MAIN · TO THE RISERS', font: 'caps', palette: [C.chalk] }, sx * (r + 0.02), y + 0.1, -40, { face: sx > 0 ? 'X' : 'x', w: 14, h: 0.9 });
  s.deco(() => { g.mat('paint', C.chalk); for (const sx of [-1, 1]) for (const zc of [-20, 20, 60]) { const x = sx * (r + 0.015); g.box(x - 0.01, y - 0.12, zc - 3, x + 0.01, y + 0.12, zc + 1.2); for (let k = 0; k < 6; k++) { const d = k * 0.12; g.box(x - 0.01, y - 0.7 + d, zc + 1.2 + d, x + 0.01, y - 0.56 + d, zc + 1.36 + d); g.box(x - 0.01, y + 0.56 - d, zc + 1.2 + d, x + 0.01, y + 0.7 - d, zc + 1.36 + d); } } });
}

// ---------------------------------------------------------------------------------------------------------------
// one pump: the stamped unit, its brass plates front and back, and its number painted large on the aisle floor
// ---------------------------------------------------------------------------------------------------------------
function pumpAt(s, p) {
  const g = s.g;
  prop(s, 'sloe.pump', p.x, 0, p.z, p.sx > 0 ? 0 : PI, {});
  const txt = String(p.n);
  s.detail(() => {
    for (const d of [-1, 1]) {
      const zf = p.z + d * 1.11;
      g.mat('cast', C.brass, { rough: -0.25 }); g.box(p.x - 0.42, 0.6, d > 0 ? zf : zf - 0.03, p.x + 0.42, 1.12, d > 0 ? zf + 0.03 : zf, { bevel: 0.008 });
      g.mat('cast', '#1a1c20'); figures(g, txt, p.x, 0.68, d > 0 ? zf + 0.03 : zf - 0.03, 0.36, d, { d: 0.012 });
    }
  });
  // the number on the floor in the middle aisle, read from the gallery
  s.deco(() => { g.mat('paint', C.chalk, { rough: -0.1 }); floorFigures(g, txt, p.sx * 3.0, p.z, 1.4); });
}
// figures lying on the floor, upright for somebody looking toward +z
function floorFigures(g, text, x, z, h) {
  const cw = h * 0.5, gap = h * 0.22, t = h * 0.13, n = text.length, w = n * cw + (n - 1) * gap;
  const SEG = { a: [0, 2, 1, 2, 'h'], b: [1, 1, 1, 2, 'v'], c: [1, 0, 1, 1, 'v'], d: [0, 0, 1, 0, 'h'], e: [0, 0, 0, 1, 'v'], f: [0, 1, 0, 2, 'v'], g: [0, 1, 1, 1, 'h'] };
  const DIG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  let cx = -w / 2;
  for (const ch of text) {
    const dd = ch.charCodeAt(0) - 48;
    for (const k of DIG[dd] || '') {
      const q = SEG[k];
      const u0 = q[4] === 'h' ? q[0] * cw + t * 0.6 : q[0] * cw - t / 2, u1 = q[4] === 'h' ? q[2] * cw - t * 0.6 : q[0] * cw + t / 2;
      const v0 = q[4] === 'h' ? q[1] * h / 2 - t / 2 : q[1] * h / 2 + t * 0.6, v1 = q[4] === 'h' ? q[1] * h / 2 + t / 2 : q[3] * h / 2 - t * 0.6;
      // reading toward +z from the front: right is -x, up the figure is +z
      g.box(x - (cx + u1), 0.009, z - h / 2 + v0, x - (cx + u0), 0.014, z - h / 2 + v1, { faces: 'Y' });
    }
    cx += cw + gap;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// what moves: the forty-eight flywheels, and the duty lamps of set A and set B
// ---------------------------------------------------------------------------------------------------------------
function moving(s, game, hall) {
  const list = PUMPS.map((p) => ({ x: p.sx * (10 - 2.2), y: 1.72, z: p.z }));
  hall.wheels = instancesX(s, drawFlywheel, list, { center: [0, 2, 0], radius: 100 });
  const lamps = (tag) => ownMesh(s, (G) => {
    for (const p of PUMPS) {
      const mx = p.sx * (tag === 'A' ? 13.3 : 6.0);
      G.mat('diffuser', tag === 'A' ? '#ffcf7a' : '#ffe2a8', { emissive: 4.5 }); G.box(mx - 0.09, 2.86, p.z - 0.09, mx + 0.09, 3.02, p.z + 0.09);
    }
  }, [0, 0, 0], { center: [0, 3, 0], radius: 100, far: 200 });
  hall.lampA = lamps('A'); hall.lampB = lamps('B');
  // the same lamps, dark, always there (so a lamp that is off still shows as a lamp)
  s.deco(() => { const g = s.g; g.mat('cast', '#3a3530'); for (const p of PUMPS) for (const mx of [p.sx * 13.3, p.sx * 6.0]) g.box(mx - 0.1, 2.85, p.z - 0.1, mx + 0.1, 2.86, p.z + 0.1); });
  const showSet = () => { if (hall.lampA) hall.lampA.userData.hidden = hall.set !== 'A'; if (hall.lampB) hall.lampB.userData.hidden = hall.set !== 'B'; };
  showSet(); hall.showSet = showSet;
  const RATE = 2 * PI * 1.6;        // radians a second at full speed (about 96 turns a minute)
  s.every((dt, gm) => {
    if (hall.drive) hall.speed = hall.drive(dt);
    hall.angle = (hall.angle + RATE * hall.speed * dt) % (PI * 2);
    if (gm.player.frame === s.frame) { for (let i = 0; i < list.length; i++) hall.wheels.set(i, hall.angle + i * 0.37); hall.wheels.flush(); }
  });
}

// ---------------------------------------------------------------------------------------------------------------
// the light: high-bay lamps over the rows, the far wall washed warm so the end of the hall is lost in its glow
// ---------------------------------------------------------------------------------------------------------------
function hallLight(s) {
  const g = s.g, clip = [HALL.x0 - 0.5, -1, HALL.z0 - 0.5, HALL.x1 + 0.5, HALL.h + 0.5, HALL.z1 + 0.5];
  for (let z = HALL.z0 + 11.25; z < HALL.z1; z += 15) for (const x of [-11.5, 11.5]) {
    s.deco(() => {
      g.mat('cast', '#2a2f35'); g.tube([[x, HALL.h - 1.0, z], [x, 21.6, z]], 0.03, { segs: 4 });
      g.mat('cast', '#3a4048'); g.lathe(x, z, [[0.12, 21.6], [0.55, 21.1], [0.62, 20.95], [0.58, 20.9]], { segs: 14, capBottom: false });
      g.mat('diffuser', '#fff1d6', { emissive: 5 }); g.lathe(x, z, [[0.5, 20.95], [0, 20.93]], { segs: 14, capTop: false });
    });
    s.light({ at: [x, 20.6, z], color: [1, 0.88, 0.72], power: 46, range: 30, clip, radius: 0.3 });
  }
  // the far wall: three wall-washers from the roof and a warm glow card, the end of the view
  for (const x of [-12, 0, 12]) s.light({ at: [x, 22, HALL.z1 - 9], type: 'spot', dir: [0, -0.5, 1], cone: [62, 30], color: [1, 0.78, 0.52], power: 40, range: 32, clip });
  s.glowCard(0, 12, HALL.z1 - 0.4, { face: 'z', color: '#ffd6a0', size: 30, strength: 0.18, follow: 'always' });
  // under the main, a line of small lamps along the aisle
  for (let z = HALL.z0 + 22; z < HALL.z1; z += 22.5) s.light({ at: [0, 12.2, z], color: [1, 0.82, 0.62], power: 7, range: 15, clip, radius: 0.1 });
}
