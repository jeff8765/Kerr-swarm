// The shells of the Glide station kit (station_kit.js): four plans that feel different, all in the frame 'station'
// (deck 1, the rim, a full g, under z = 625: the same frame as Chervil's Station Ring 2).
//
// Every plan shares one convention, so the kit can fit out any of them the same way:
//   - the berth line runs along x at z = 0 (ZE); the glide berths lie beyond it toward lower z, back to z = ZB (-7.4);
//   - the platform floor is z >= 0; its far side is a straight wall (the "back wall") through which the cab lobby opens;
//   - x = 0 is the middle: the arrival berth stands there, and you step out facing the departures board.
// A plan draws its own floor (not the berth zone's: the kit lays that round the pits), walls, ceiling, the lamps that
// give it its character, its benches and planters, and returns where the kit should put the rest (see `layout` below).
import { floor, ceiling, wall, lamp, roomGlow, stairs } from '../world/kit.js';
import { railing, planter, column } from '../world/kit2.js';
import { prop } from '../world/props.js';
import { shadeHex } from '../core/util.js';
import { runX, makeVault, vaultSkin, vaultRib, seatOnBench } from './lm_ring_parts.js';

export const ZB = -7.4, ZE = 0;
const PI = Math.PI;

// ---------------------------------------------------------------------------------------------------------------
// small shared pieces
// ---------------------------------------------------------------------------------------------------------------
// A bench you can sit on (its sit spots come with the prop). yaw: the way the sitter faces.
export function kitBench(s, K, x, z, yaw, w, y, level) {
  w = w || 2.2; y = y || 0;
  prop(s, 'bench', x, y, z, yaw, { w, back: true, wood: K.pal.wood, metal: K.pal.dark }, { level });
  if (!y) { seatOnBench(s, x, z, yaw, w, 'stk' + x.toFixed(1) + ',' + z.toFixed(1)); return; }
  // on an upper deck: the same, standing on y
  const key = 'stk' + x.toFixed(1) + ',' + y + ',' + z.toFixed(1), fx = Math.sin(yaw), fz = Math.cos(yaw), ax = Math.cos(yaw), az = -Math.sin(yaw);
  s.interact({ x: x + fx * 0.25, y: y + 0.55, z: z + fz * 0.25, radius: 1.3, wide: true, prompt: (gm) => (gm.player.seat && gm.player.seat.ringKey === key ? 'Get up' : 'Sit on the bench'), onUse: (gm) => {
    const Pl = gm.player; if (!Pl || !Pl.sit) return;
    if (Pl.seat && Pl.seat.ringKey === key) { Pl.stand(); return; }
    const p = Pl.pos; let u = (p.x - x) * ax + (p.z - z) * az; u = Math.max(-w / 2 + 0.35, Math.min(w / 2 - 0.35, u));
    Pl.sit({ x: x + ax * u + fx * 0.04, y, z: z + az * u + fz * 0.04, yaw, eye: 1.12, ringKey: key }); Pl.yaw = PI - yaw; Pl.pitch = -0.05;
  } });
}
// A lamp standard in a planter, with its light. The planter's plants come from K.plants (false: a plain plinth).
export function kitStandard(s, K, x, z, h, o = {}) {
  const ph = 0.46;
  if (K.plants !== false) planter(s, x, 0, z, { w: 2.0, d: 1.0, h: ph, mat: 'panel', tint: K.pal.main, plants: o.plants || K.plantKinds[Math.abs(Math.round(x / 4)) % K.plantKinds.length], seed: x * 7 + z });
  else s.furniture((g) => { g.mat('panel', K.pal.dark); g.box(x - 0.5, 0, z - 0.5, x + 0.5, ph, z + 0.5, { bevel: 0.03 }); });
  if (K.plants === false) s.solid(x - 0.5, 0, z - 0.5, x + 0.5, ph, z + 0.5);
  prop(s, 'platform.standard', x, ph, z, o.yaw || 0, { h, metal: K.pal.main });
  s.light({ at: [x, ph + h - 0.2, z], color: K.lampCol, power: 7 * K.lamp.power, range: 13, clip: K.clip, shadow: !!o.shadow, lamp: true, radius: 0.3 });
}
// A hanging lamp of the drum's kind ('globe' | 'lantern' | 'panel' | 'standard' falls back to globe here).
export function kitHang(s, K, x, y, z, o = {}) {
  const kind = K.lamp.kind === 'lantern' ? 'lantern' : K.lamp.kind === 'panel' ? 'panel' : 'globe';
  const P = (o.power || 1.6) * K.lamp.power;
  if (kind === 'lantern') lamp(s, 'lantern', x, y, z, { clip: K.clip, color: K.lamp.color, K: K.lamp.K, power: P, tint: K.lamp.tint || '#f2b56b', drop: o.drop || 1.2, r: 0.26, hh: 0.4, range: o.range || 8, level: o.level });
  else if (kind === 'panel') lamp(s, 'panel', x, y, z, { clip: K.clip, color: K.lamp.color, K: K.lamp.K, power: P * 0.8, w: 1.6, d: 0.4, range: o.range || 9, level: o.level });
  else lamp(s, 'globe', x, y, z, { clip: K.clip, color: K.lamp.color, K: K.lamp.K, power: P, r: 0.24, drop: o.drop || 1.4, range: o.range || 8, level: o.level });
}
// Walls a polyline would make if it ran on the axes only: the kit's wall() for a straight run, in 16 m pieces.
function longWall(s, ax, az, bx, bz, h, look, openings) {
  const alongX = Math.abs(bx - ax) > Math.abs(bz - az), len = alongX ? Math.abs(bx - ax) : Math.abs(bz - az);
  if (openings && openings.length) { wall(s, ax, az, bx, bz, 0, h, Object.assign({}, look, { openings })); return; }
  const n = Math.max(1, Math.ceil(len / 16));
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    wall(s, ax + (bx - ax) * t0, az + (bz - az) * t0, ax + (bx - ax) * t1, az + (bz - az) * t1, 0, h, look);
  }
}
// A straight wall at any angle (the round hall's facets): drawn turned, collided as a row of small boxes.
function slantWall(s, K, ax, az, bx, bz, h, look) {
  const g = s.g, dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz); if (len < 0.05) return;
  const yaw = Math.atan2(-dz / len, dx / len), t = look.t || 0.3, dh = look.dado ? look.dado.h : 0;
  s.structure(() => {
    g.at((ax + bx) / 2, 0, (az + bz) / 2, yaw);
    if (dh) { g.mat(look.dado.mat || 'panel', look.dado.tint, {}); g.box(-len / 2, 0, -t / 2, len / 2, dh, t / 2, { aoBottom: 0.72 }); }
    g.mat(look.mat || 'plaster', look.tint); g.box(-len / 2, dh, -t / 2, len / 2, h, t / 2);
    if (look.skirt !== false) { g.mat('wood', look.skirt || '#2a2522'); g.box(-len / 2, 0, -t / 2 - 0.02, len / 2, 0.11, t / 2 + 0.02); }
    g.pop();
  });
  const n = Math.max(1, Math.ceil(len / 0.45));
  for (let i = 0; i <= n; i++) { const px = ax + dx * i / n, pz = az + dz * i / n; s.solid(px - 0.24, 0, pz - 0.24, px + 0.24, h, pz + 0.24); }
}
function wallLook(K) { return { t: 0.3, mat: K.mats.wall, tint: K.pal.wall, dado: { h: K.dadoH, mat: K.mats.dado, tint: K.pal.dado }, skirt: shadeHex(K.pal.dark, 0.7) }; }
// the platform's floor, with an edge strip of deck plate by the berths and a border along the back wall
function platformFloor(s, K, x0, x1, z1) {
  const g = s.g;
  floor(s, x0, ZE, x1, 2.4, 0, 'deckplate', K.pal.edge);
  floor(s, x0, 2.4, x1, z1, 0, K.mats.floor, K.pal.floor);
  runX(x0, x1, 16, (a, b) => s.deco(() => {
    g.mat('paint', K.pal.yellow); g.box(a, 0, 0.05, b, 0.006, 0.17, { faces: 'Y' });
    g.mat('deckplate', shadeHex(K.pal.yellow, 0.85)); g.box(a, 0, 0.55, b, 0.009, 1.05, { faces: 'Y' });
    g.mat(K.mats.floor, K.pal.border); g.box(a, 0, z1 - 1.1, b, 0.004, z1 - 0.8, { faces: 'Y' }); g.box(a, 0, 2.4, b, 0.004, 2.7, { faces: 'Y' });
  }));
}
// the walkways people follow: a line along x at z, as nodes every `step` metres
function walkLine(x0, x1, z, step) { const pts = []; runX(x0, x1, step || 8, (a, b, i) => { if (i === 0) pts.push([a, z]); pts.push([b, z]); }); return pts; }

// ---------------------------------------------------------------------------------------------------------------
// The long nave: a tall barrel vault on ribs, lamp standards and benches down the middle (Chervil's kind of hall)
// ---------------------------------------------------------------------------------------------------------------
export function planNave(s, game, K) {
  const g = s.g, x0 = -K.L / 2, x1 = K.L / 2, ZS = K.W, H = K.H, spring = Math.max(5.2, H * 0.62);
  const V = makeVault(ZB, ZS, spring, H);
  platformFloor(s, K, x0, x1, ZS);
  const look = wallLook(K);
  // the walls: the berths' side, the back wall with the lobby's mouth, the two ends
  longWall(s, x0, ZB + 0.15, x1, ZB + 0.15, spring, look);
  backWall(s, K, x0, x1, ZS, spring, look);
  for (const sx of [-1, 1]) {
    const x = sx * (K.L / 2 - 0.15);
    wall(s, x, ZB, x, ZS, 0, spring, look);
    s.structure(() => {                                   // the lunette under the vault at each end
      g.mat(K.mats.wall, K.pal.wall); const zs = V.zs(14), xx = x - sx * 0.15;
      for (let i = 0; i < zs.length - 1; i++) { const za = zs[i], zb = zs[i + 1], ya = V.y(za), yb = V.y(zb); if (sx > 0) g.quad([xx, spring, za], [xx, spring, zb], [xx, yb, zb], [xx, ya, za]); else g.quad([xx, spring, zb], [xx, spring, za], [xx, ya, za], [xx, yb, zb]); }
    });
    s.solid(sx > 0 ? x1 - 0.5 : x0 - 0.5, 0, ZB, sx > 0 ? x1 + 0.5 : x0 + 0.5, H + 1, ZS);
  }
  // the vault, its ribs (stopping short over the bays and the lobby's mouth), a cornice where it springs
  vaultSkin(s, V, x0, x1, { mat: K.mats.vault, skin: K.pal.vault, purlin: K.pal.dark, purlins: [ZB + 3.5, ZS * 0.5, ZS - 3], nz: 14 });
  for (let x = -Math.floor((x1 - 4.5) / 8) * 8 + 4; x < x1 - 1; x += 8) {       // ribs at 4 + 8k: none comes down behind the board in the middle
    const overBay = K.berthXs.some((c) => Math.abs(x - c) < 6.4), overLobby = x > K.lobby.x0 - 0.8 && x < K.lobby.x1 + 0.8;
    vaultRib(s, V, x, { main: K.pal.main, dark: K.pal.dark, brass: K.pal.brass, big: Math.abs(x) < 4.1, y0N: overBay ? 5.0 : 0, y0S: overLobby ? K.lobby.h + 0.3 : 0 });
  }
  runX(x0, x1, 16, (a, b) => s.structure(() => {
    g.mat('panel', K.pal.dark); g.box(a, spring - 0.25, ZB + 0.3, b, spring + 0.25, ZB + 0.6, { faces: 'yYZ' }); g.box(a, spring - 0.25, ZS - 0.6, b, spring + 0.25, ZS - 0.3, { faces: 'yYz' });
    g.mat('cast', K.pal.brass); g.box(a, spring - 0.3, ZB + 0.58, b, spring - 0.24, ZB + 0.64, { faces: 'yZ' }); g.box(a, spring - 0.3, ZS - 0.64, b, spring - 0.24, ZS - 0.58, { faces: 'yz' });
  }));
  // the island: lamp standards in planters, benches back to back between them; the work lights in the vault
  const zI = Math.round(ZS * 0.52 * 10) / 10;
  for (let x = 6; x < x1 - 5; x += 12) for (const sx of [-1, 1]) kitStandard(s, K, sx * x, zI, Math.min(5.0, spring - 1.2), { shadow: x < 20 });
  for (let x = 12; x < x1 - 5; x += 12) for (const sx of [-1, 1]) { kitBench(s, K, sx * x, zI - 0.48, PI, 2.2); kitBench(s, K, sx * x, zI + 0.48, 0, 2.2); }
  for (let x = x0 + 16; x < x1 - 8; x += 16) {
    const y = V.y(zI) - 2.2;
    s.deco(() => {
      g.mat('cast', '#2a2d2e'); g.tube([[x, V.y(zI) - 0.3, zI], [x, y + 0.36, zI]], 0.018, { segs: 5 });
      g.mat('cast', K.pal.dark); g.lathe(x, zI, [[0.08, y + 0.4], [0.12, y + 0.34], [0.28, y + 0.16], [0.46, y], [0.44, y - 0.02]], { segs: 16, capBottom: false });
      g.mat('diffuser', '#fff3dc', { emissive: 5, lamp: true }); g.cyl(x, y + 0.02, zI, 0.36, 0.01, { segs: 14 });
    });
    s.light({ at: [x, y - 0.1, zI], color: K.lampColCool, power: 22 * K.lamp.power, range: 15, type: 'spot', dir: [0, -1, 0], cone: [66, 30], clip: K.clip, shadow: Math.abs(x) < 20, lamp: true, radius: 0.35 });
  }
  roomGlow(s, x0, 0, ZB, x1, H, ZS, { sky: K.pal.glowSky, ground: K.pal.glowGround, power: 0.13 * K.glow });
  return {
    x0, x1, zB: ZB, zS: ZS, H, back: ZS, berthSpan: [x0 + 1, x1 - 1], kind: 'nave',
    board: { x: 0, y: 2.9, z: ZS - 0.3, face: 'z', w: 4.6, h: 2.6, mount: 'wall' },
    letters: { x: 0, y: spring - 1.25, z: ZS - 0.32, face: 'z', w: 6.8, h: 1.0 },
    clock: { x: 0, y: spring + 0.2, z: zI, hangTo: V.y(zI) - 0.1, r: 0.95 },
    desk: { x: K.desk.x, z: ZS - 1.15, yaw: PI }, counter: { x: K.counter.x, z: ZS - 1.15, yaw: PI },
    walk: [{ pts: walkLine(x0 + 2, x1 - 2, 3.4, 8), width: 2.4 }, { pts: walkLine(x0 + 2, x1 - 2, ZS - 3.2, 8), width: 2.4 }],
    cross: [-36, -18, 0, 18, 36].filter((x) => x > x0 + 3 && x < x1 - 3), walkZ: [3.4, ZS - 3.2],
    wallY: 1.75, island: zI,
    free: [
      { id: 'west-end', x0: x0 + 0.8, z0: 1.6, x1: x0 + 5.5, z1: ZS - 1.0, y: 0, note: 'the anti end of the platform, beyond the last bench' },
      { id: 'east-end', x0: x1 - 5.5, z0: 1.6, x1: x1 - 0.8, z1: ZS - 1.0, y: 0, note: 'the spinward end of the platform' },
    ],
  };
}

// The back wall at z = zS from x0 to x1, open at the ground for the cab lobby's mouth.
function backWall(s, K, x0, x1, zS, h, look) {
  const lx0 = K.lobby.x0, lx1 = K.lobby.x1;
  if (lx0 > x0 + 0.5) longWall(s, x0, zS - 0.15, lx0, zS - 0.15, h, look);
  wall(s, lx0, zS - 0.15, lx1, zS - 0.15, 0, h, Object.assign({}, look, { openings: [{ at: 0, w: lx1 - lx0, h: K.lobby.h }] }));
  if (lx1 < x1 - 0.5) longWall(s, lx1, zS - 0.15, x1, zS - 0.15, h, look);
}

// ---------------------------------------------------------------------------------------------------------------
// The low wide concourse: a coffered flat ceiling on rows of columns, lamps between them, benches round the columns
// ---------------------------------------------------------------------------------------------------------------
export function planConcourse(s, game, K) {
  const g = s.g, x0 = -K.L / 2, x1 = K.L / 2, ZS = K.W, H = K.H;
  platformFloor(s, K, x0, x1, ZS);
  const look = wallLook(K);
  longWall(s, x0, ZB + 0.15, x1, ZB + 0.15, H, look);
  backWall(s, K, x0, x1, ZS, H, look);
  for (const sx of [-1, 1]) { const x = sx * (K.L / 2 - 0.15); wall(s, x, ZB, x, ZS, 0, H, look); s.solid(sx > 0 ? x1 - 0.5 : x0 - 0.5, 0, ZB, sx > 0 ? x1 + 0.5 : x0 + 0.5, H + 1, ZS); }
  ceiling(s, x0, ZB, x1, ZS, H, K.mats.ceil, K.pal.vault);
  // beams across and along: deep coffers, the beams in the structure colour with a brass fillet
  const pitch = K.colPitch, rows = K.colRows;
  const cols = []; for (let x = pitch / 2; x < x1 - 2; x += pitch) for (const sx of [-1, 1]) cols.push(sx * x);
  runX(x0, x1, 16, (a, b) => s.structure(() => {
    g.mat('panel', K.pal.main); for (const z of rows.concat([ZE])) g.box(a, H - 0.55, z - 0.22, b, H, z + 0.22, { faces: 'yzZ' });
    g.mat('cast', K.pal.brass); for (const z of rows) g.box(a, H - 0.58, z - 0.24, b, H - 0.55, z + 0.24, { faces: 'y' });
  }));
  for (const x of cols) s.structure(() => { g.mat('panel', K.pal.main); g.box(x - 0.2, H - 0.45, ZB + 0.3, x + 0.2, H, ZS - 0.3, { faces: 'yxX' }); });
  s.structure(() => { g.mat('panel', K.pal.main); g.box(-0.2, H - 0.45, ZB + 0.3, 0.2, H, ZS - 0.3, { faces: 'yxX' }); });
  // the columns, and round each a bench ring or a planter; keep the line from the arrival berth to the board clear
  for (const x of cols) for (const z of rows) {
    column(s, x, 0, z, H - 0.55, { r: 0.28, mat: K.mats.col, tint: K.pal.col });
    s.furniture(() => { g.mat('cast', K.pal.brass, { rough: -0.2 }); g.cyl(x, 1.3, z, 0.3, 0.05, { segs: 16 }); g.cyl(x, H - 1.2, z, 0.3, 0.05, { segs: 16 }); });
  }
  cols.forEach((x, i) => rows.forEach((z, j) => {
    if (Math.abs(x) < pitch * 0.6) return;
    if ((i + j) % 2 === 0) { kitBench(s, K, x + 1.05, z, PI / 2, 1.6); kitBench(s, K, x - 1.05, z, -PI / 2, 1.6); }
    else if (K.plants !== false) { planter(s, x, 0, z - 0.9, { w: 1.4, d: 0.7, h: 0.5, mat: 'panel', tint: K.pal.main, plants: K.plantKinds[(i + j) % K.plantKinds.length], seed: i * 13 + j }); planter(s, x, 0, z + 0.9, { w: 1.4, d: 0.7, h: 0.5, mat: 'panel', tint: K.pal.main, plants: K.plantKinds[(i + j + 1) % K.plantKinds.length], seed: i * 17 + j }); }
  }));
  // lamps hung between the columns, a glowing panel in each bay of the berth line's soffit
  const lx = []; for (let x = 0; x < x1 - 2; x += pitch) { lx.push(x); if (x) lx.push(-x); }
  const zl = [(ZE + rows[0]) / 2 + 0.6].concat(rows.slice(1).map((z, i) => (z + rows[i]) / 2), [(rows[rows.length - 1] + ZS) / 2]);
  lx.forEach((x, i) => zl.forEach((z, j) => { if ((i + j) % 2 === 0 || zl.length < 3) kitHang(s, K, x, H - 1.5, z, { power: 1.9, drop: 1.0, range: 9 }); }));
  roomGlow(s, x0, 0, ZB, x1, H, ZS, { sky: K.pal.glowSky, ground: K.pal.glowGround, power: 0.2 * K.glow });
  const wz = [ (ZE + rows[0]) / 2 + 0.4, (rows[rows.length - 1] + ZS) / 2 + 0.6 ];
  return {
    x0, x1, zB: ZB, zS: ZS, H, back: ZS, berthSpan: [x0 + 1, x1 - 1], kind: 'concourse',
    board: { x: 0, y: Math.min(2.5, H - 2.0), z: ZS - 0.3, face: 'z', w: 4.2, h: Math.min(2.1, H - 3.0), mount: 'wall', strip: false },
    letters: { x: 0, y: H - 0.86, z: ZS - 0.32, face: 'z', w: 6.2, h: 0.62 },
    clock: null,
    desk: { x: K.desk.x, z: ZS - 1.15, yaw: PI }, counter: { x: K.counter.x, z: ZS - 1.15, yaw: PI },
    walk: wz.map((z) => ({ pts: walkLine(x0 + 2, x1 - 2, z, pitch / 2), width: 2.2 })),
    cross: lx.filter((x) => x > x0 + 3 && x < x1 - 3).map((x) => x + pitch / 2).filter((x) => x < x1 - 3), walkZ: wz,
    wallY: 1.75, island: null,
    free: [
      { id: 'west-end', x0: x0 + 0.8, z0: 1.6, x1: x0 + 4.5, z1: ZS - 1.0, y: 0, note: 'the anti end, past the last column' },
      { id: 'east-end', x0: x1 - 4.5, z0: 1.6, x1: x1 - 0.8, z1: ZS - 1.0, y: 0, note: 'the spinward end' },
      { id: 'middle-row', x0: -pitch * 0.45, z0: rows[0] - 1.2, x1: pitch * 0.45, z1: rows[0] + 1.2, y: 0, note: 'between the two middle columns of the first row (keep a way through)' },
    ],
  };
}

// ---------------------------------------------------------------------------------------------------------------
// The galleried well: a tall hall with a gallery round three sides on each deck above the platform, a stair up at the
// spinward end, a luminous ceiling over the well
// ---------------------------------------------------------------------------------------------------------------
export function planGallery(s, game, K) {
  const g = s.g, x0 = -K.L / 2, x1 = K.L / 2, ZS = K.W, decks = Math.max(2, K.decks), H = 4 * decks + 1.8, GD = 3.4, ZG0 = 1.8;
  const ST0 = ZG0, ST1 = ZG0 + 6.8, SX0 = x1 - 2.9, SX1 = x1 - 0.5;       // the stair, climbing toward the back
  platformFloor(s, K, x0, x1, ZS);
  const look = wallLook(K);
  longWall(s, x0, ZB + 0.15, x1, ZB + 0.15, H, look);
  backWall(s, K, x0, x1, ZS, H, look);
  for (const sx of [-1, 1]) { const x = sx * (K.L / 2 - 0.15); wall(s, x, ZB, x, ZS, 0, H, look); s.solid(sx > 0 ? x1 - 0.5 : x0 - 0.5, 0, ZB, sx > 0 ? x1 + 0.5 : x0 + 0.5, H + 1, ZS); }
  ceiling(s, x0, ZB, x1, ZS, H, K.mats.ceil, K.pal.vault);
  // the luminous field over the well: a grid of glowing panels between beams
  runX(x0 + GD, x1 - GD, 8, (a, b) => s.structure(() => {
    g.mat('diffuser', K.pal.sky, { emissive: 1.5, lamp: true });
    for (let z = ZE + 1; z < ZS - GD - 0.8; z += 2.6) g.box(a + 0.3, H - 0.06, z + 0.2, b - 0.3, H - 0.04, z + 2.2, { faces: 'y' });
    g.mat('panel', K.pal.main); g.box(a - 0.15, H - 0.5, ZE, a + 0.15, H, ZS - GD, { faces: 'yxX' });
  }));
  // the galleries, deck by deck: floor, soffit, fascia, railing, the posts that carry them
  for (let d = 1; d < decks; d++) {
    const y = 4 * d;
    const strips = [[x0, ZS - GD, x1, ZS], [x0, ZG0, x0 + GD, ZS - GD], [x1 - GD, d === 1 ? ST1 : ZG0, x1, ZS - GD]];
    for (const r of strips) {
      floor(s, r[0], r[1], r[2], r[3], y, K.mats.gallery, K.pal.gallery, { level: d });
      ceiling(s, r[0], r[1], r[2], r[3], y - 0.4, K.mats.ceil, shadeHex(K.pal.vault, 0.92), { level: d - 1 });
    }
    if (d > 1) floor(s, x1 - GD, ZG0, x1, ST1, y, K.mats.gallery, K.pal.gallery, { level: d });
    const edge = [[x0 + GD, ZG0], [x0 + GD, ZS - GD], [x1 - GD, ZS - GD], [x1 - GD, d === 1 ? ST1 : ZG0]];
    s.structure(() => {
      g.mat('panel', K.pal.main);
      g.box(x0 + GD - 0.25, y - 0.5, ZS - GD - 0.25, x1 - GD + 0.25, y + 0.08, ZS - GD + 0.05, { faces: 'yYzxX' });
      g.box(x0 + GD - 0.25, y - 0.5, ZG0 - 0.2, x0 + GD + 0.05, y + 0.08, ZS - GD, { faces: 'yYXz' });
      g.box(x1 - GD - 0.05, y - 0.5, d === 1 ? ST1 : ZG0 - 0.2, x1 - GD + 0.25, y + 0.08, ZS - GD, { faces: 'yYxz' });
      g.mat('cast', K.pal.brass); g.box(x0 + GD - 0.27, y - 0.08, ZS - GD - 0.27, x1 - GD + 0.27, y - 0.02, ZS - GD - 0.25, { faces: 'z' });
    }, d);
    railing(s, edge, y, { h: 1.05, tint: K.pal.dark, rail: K.pal.wood, posts: 1.6, level: d });
    railing(s, [[x0, ZG0], [x0 + GD, ZG0]], y, { h: 1.05, tint: K.pal.dark, rail: K.pal.wood, level: d });
    if (d === 1) railing(s, [[x1 - GD, ST1], [SX0, ST1]], y, { h: 1.05, tint: K.pal.dark, rail: K.pal.wood, level: d });
    else railing(s, [[x1 - GD, ZG0], [x1, ZG0]], y, { h: 1.05, tint: K.pal.dark, rail: K.pal.wood, level: d });
  }
  // posts under the gallery fronts (none in front of the lobby's mouth or the board)
  const postsX = []; for (let x = x0 + GD; x <= x1 - GD + 0.01; x += 8) postsX.push(x);
  for (const x of postsX) { if (x > K.lobby.x0 - 1 && x < K.lobby.x1 + 1) continue; column(s, x, 0, ZS - GD, 4 * (decks - 1) - 0.5, { r: 0.2, mat: K.mats.col, tint: K.pal.col }); }
  for (let z = ZG0 + 4; z < ZS - GD - 1; z += 6) { column(s, x0 + GD, 0, z, 3.5, { r: 0.18, mat: K.mats.col, tint: K.pal.col }); if (z > ST1) column(s, x1 - GD, 0, z, 3.5, { r: 0.18, mat: K.mats.col, tint: K.pal.col }); }
  // the stair to the first gallery, and its rail
  stairs(s, (SX0 + SX1) / 2, 0, ST0, 'Z', 4, ST1 - ST0, SX1 - SX0, { mat: K.mats.gallery, tint: K.pal.gallery });
  railing(s, [[SX0 - 0.05, ST0], [SX0 - 0.05, ST1]], 0, { h: 1.0, tint: K.pal.dark, rail: K.pal.wood, posts: 1.4 });
  s.structure(() => { g.mat('panel', K.pal.main); g.box(SX0 - 0.15, 0, ST0, SX0 - 0.05, 0.5, ST1, { faces: 'xX' }); });
  // (a third deck's gallery, where there is one, is a balcony seen from below: no stair reaches it)
  // light: hanging lamps down the well, lamps under the galleries, and the glow of the field
  for (let x = -Math.floor((x1 - GD - 4) / 8) * 8; x <= x1 - GD - 4; x += 8) kitHang(s, K, x, H - 3.2, ZS * 0.42, { power: 2.4, drop: 2.6, range: 11 });
  for (let d = 0; d < decks - 1; d++) for (let x = x0 + 6; x < x1 - 4; x += 8) lamp(s, 'spot', x, 4 * d + 3.58, ZS - GD / 2, { clip: K.clip, color: K.lamp.color, K: K.lamp.K, power: 0.9 * K.lamp.power, level: d });
  s.light({ at: [0, H - 0.6, ZS * 0.4], color: K.pal.sky, power: 18 * K.lamp.power, range: 20, type: 'spot', dir: [0, -1, 0], cone: [75, 40], clip: K.clip, shadow: true, lamp: true, radius: 3 });
  roomGlow(s, x0, 0, ZB, x1, H, ZS, { sky: K.pal.glowSky, ground: K.pal.glowGround, power: 0.2 * K.glow });
  // the galleries' own furniture: benches facing the well, a planter at each corner
  for (let d = 1; d < 2; d++) {
    const y = 4 * d;
    for (let x = x0 + GD + 6; x < x1 - GD - 4; x += 10) if (!(x > -3 && x < 3)) kitBench(s, K, x, ZS - 1.0, PI, 2.2, y, d);
    if (K.plants !== false) for (const px of [x0 + 1.4, x1 - 1.4]) planter(s, px, y, ZS - 1.2, { w: 1.6, d: 0.8, h: 0.5, mat: 'panel', tint: K.pal.main, plants: K.plantKinds[d % K.plantKinds.length], seed: d * 31 + px, level: d });
  }
  // benches and planters down the well
  const zI = Math.round((ZS - GD) * 0.52 * 10) / 10;
  for (let x = 8; x < x1 - GD - 3; x += 12) for (const sx of [-1, 1]) { kitBench(s, K, sx * x, zI - 0.48, PI, 2.2); kitBench(s, K, sx * x, zI + 0.48, 0, 2.2); }
  if (K.plants !== false) for (let x = 14; x < x1 - GD - 3; x += 12) for (const sx of [-1, 1]) planter(s, sx * x, 0, zI, { w: 1.8, d: 0.9, h: 0.5, mat: 'panel', tint: K.pal.main, plants: K.plantKinds[Math.abs(x) % K.plantKinds.length], seed: x * sx });
  const walk = [{ pts: walkLine(x0 + 2, x1 - 4, 3.6, 8), width: 2.4 }, { pts: walkLine(x0 + 2, x1 - 4, ZS - GD - 1.0, 8), width: 2.2 }];
  for (let d = 1; d < 2; d++) walk.push({ pts: walkLine(x0 + 1.6, x1 - 1.6, ZS - GD / 2, 8), y: 4 * d, width: 1.6 });
  walk.push({ pts: [[(SX0 + SX1) / 2, ST0 - 0.6], [(SX0 + SX1) / 2, ST0 + 0.2]], width: 1.6 });
  walk.push({ pts: [[(SX0 + SX1) / 2, 4, ST1 + 0.2], [(SX0 + SX1) / 2, 4, ZS - GD / 2]], width: 1.6 });
  walk.push({ pts: [[(SX0 + SX1) / 2, 0.2, ST0 + 0.2], [(SX0 + SX1) / 2, 3.8, ST1 - 0.2]], width: 1.4 });
  walk.push({ pts: [[(SX0 + SX1) / 2, 3.8, ST1 - 0.2], [(SX0 + SX1) / 2, 4, ST1 + 0.2]], width: 1.4 });
  return {
    x0, x1, zB: ZB, zS: ZS, H, back: ZS, berthSpan: [x0 + 1, x1 - 1], kind: 'gallery', decks,
    board: { x: 0, y: 4 * (decks - 1) + 2.5, z: ZS - 0.3, face: 'z', w: 5.2, h: 2.8, mount: 'wall', radius: 12 },
    letters: { x: 0, y: H - 0.9, z: ZS - 0.32, face: 'z', w: 9, h: 1.0 },
    clock: null,
    desk: { x: K.desk.x, z: ZS - 1.15, yaw: PI }, counter: { x: K.counter.x, z: ZS - 1.15, yaw: PI },
    walk, cross: [-24, -8, 8].filter((x) => x > x0 + GD + 1 && x < SX0 - 1), walkZ: [3.6, ZS - GD - 1.0],
    wallY: 1.75, island: zI, gallery: { depth: GD, y: 4 },
    free: [
      { id: 'gallery', x0: x0 + 1, z0: ZS - GD + 0.3, x1: x1 - 1, z1: ZS - 2.0, y: 4, level: 1, note: 'the first gallery along the back wall, in front of its benches' },
      { id: 'west-gallery', x0: x0 + 0.4, z0: ZG0 + 0.4, x1: x0 + GD - 0.5, z1: ZS - GD, y: 4, level: 1, note: 'the gallery along the anti end' },
      { id: 'under-west', x0: x0 + 0.6, z0: ZG0 + 0.4, x1: x0 + GD - 0.4, z1: ZS - GD - 0.4, y: 0, note: 'under the anti gallery, at platform level' },
    ],
  };
}

// ---------------------------------------------------------------------------------------------------------------
// The round hall: a many-sided rotunda under a ribbed tent roof with a glowing eye, the berths in a straight hall
// across its front, the departures board hung in the middle, the lobby through the far facet
// ---------------------------------------------------------------------------------------------------------------
// The geometry, also used by the kit before it builds (to place the lobby): { n, R, zc, Rin, zTop, half (of the top
// facet), poly (clipped at z = 0), c (half the chord at z = 0) }
export function roundGeom(K) {
  const n = Math.max(6, Math.round((K.sides || 12) / 2) * 2), R = K.radius || 22, zc = K.roundZ !== undefined ? K.roundZ : Math.round(R * 0.38 * 10) / 10;
  const pts = []; for (let k = 0; k < n; k++) { const a = PI / n + 2 * PI * k / n; pts.push([R * Math.cos(a), zc + R * Math.sin(a)]); }
  // clip the polygon to z >= 0 (one pass of Sutherland and Hodgman)
  const poly = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], ina = a[1] >= 0, inb = b[1] >= 0;
    if (ina) poly.push(a);
    if (ina !== inb) { const t = a[1] / (a[1] - b[1]); poly.push([a[0] + (b[0] - a[0]) * t, 0]); }
  }
  let c = 0; for (const p of poly) if (Math.abs(p[1]) < 1e-6) c = Math.max(c, Math.abs(p[0]));
  const Rin = R * Math.cos(PI / n);
  return { n, R, zc, Rin, zTop: zc + Rin, half: R * Math.sin(PI / n), poly, c };
}
export function planRound(s, game, K) {
  const g = s.g, G = roundGeom(K), H = Math.max(K.H, 9), Hw = Math.min(H - 3, Math.max(5.6, H * 0.52)), Hb = 5.6, zc = G.zc, c = G.c, look = wallLook(K);
  // floors: the edge strip by the berths, the hall's floor (a rectangle: the walls keep you inside), a brass ring inlay
  floor(s, -c, ZE, c, 2.4, 0, 'deckplate', K.pal.edge);
  floor(s, -G.R - 0.3, 2.4, G.R + 0.3, G.zTop + 0.2, 0, K.mats.floor, K.pal.floor);
  for (const sx of [-1, 1]) floor(s, sx < 0 ? -G.R - 0.3 : c, ZE, sx < 0 ? -c : G.R + 0.3, 2.4, 0, K.mats.floor, K.pal.floor);
  runX(-c, c, 16, (a, b) => s.deco(() => { g.mat('paint', K.pal.yellow); g.box(a, 0, 0.05, b, 0.006, 0.17, { faces: 'Y' }); g.mat('deckplate', shadeHex(K.pal.yellow, 0.85)); g.box(a, 0, 0.55, b, 0.009, 1.05, { faces: 'Y' }); }));
  s.deco(() => {
    g.mat('cast', K.pal.brass, { rough: -0.2 }); for (const r of [7.2, 4.0]) g.lathe(0, zc, [[r, 0.004], [r - 0.08, 0.004]], { segs: 64, capBottom: false, capTop: false });
    g.mat(K.mats.floor, K.pal.border); g.lathe(0, zc, [[7.12, 0.003], [4.0, 0.003]], { segs: 64, capBottom: false, capTop: false });
    for (let k = 0; k < G.n; k++) { const a = 2 * PI * k / G.n; g.push(); g.move(Math.cos(a) * 5.6, 0, zc + Math.sin(a) * 5.6); g.rotY(PI / 2 - a); g.box(-0.05, 0, -1.4, 0.05, 0.005, 1.4, { faces: 'Y' }); g.pop(); }
  });
  // the berth hall across the front: its back wall, its ends, its ceiling, the lintel up to the eaves
  longWall(s, -c, ZB + 0.15, c, ZB + 0.15, Hb, look);
  for (const sx of [-1, 1]) wall(s, sx * (c - 0.15), ZB, sx * (c - 0.15), ZE, 0, Hb, look);
  ceiling(s, -c, ZB, c, ZE, Hb, K.mats.ceil, K.pal.vault);
  runX(-c, c, 16, (a, b) => s.structure(() => {
    g.mat('panel', K.pal.main); g.box(a, Hb, -0.35, b, Hw + 0.4, 0.05, { faces: 'zZy' });
    g.mat('cast', K.pal.brass); g.box(a, Hb - 0.08, 0.05, b, Hb, 0.1, { faces: 'Zy' });
    g.mat('panel', K.pal.dark); for (let x = a; x < b; x += 3) g.box(x, Hb - 0.4, ZB + 0.3, x + 0.2, Hb, ZE - 0.3, { faces: 'yxX' });
  }));
  // the facets: straight ones with the kit's wall (the far one open for the lobby), turned ones drawn turned
  const facets = [];
  for (let i = 0; i < G.poly.length; i++) {
    const a = G.poly[i], b = G.poly[(i + 1) % G.poly.length];
    if (Math.abs(a[1]) < 1e-6 && Math.abs(b[1]) < 1e-6) continue;                    // the chord: the berths' side
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const nx = zc - mz, nz0 = -mx, inward = Math.atan2(-mx, zc - mz);                    // yaw that faces the middle
    void nx; void nz0;
    const top = Math.abs(a[1] - b[1]) < 1e-6 && mz > zc, side = Math.abs(a[0] - b[0]) < 1e-6;
    const f = { x: mx, z: mz, yaw: inward, w: len, top, side, east: side && mx > 0, west: side && mx < 0 };
    facets.push(f);
    if (top) { const xa = Math.min(a[0], b[0]), xb = Math.max(a[0], b[0]); wall(s, xa, mz + 0.15, K.lobby.x0, mz + 0.15, 0, Hw, look); wall(s, K.lobby.x0, mz + 0.15, K.lobby.x1, mz + 0.15, 0, Hw, Object.assign({}, look, { openings: [{ at: 0, w: K.lobby.x1 - K.lobby.x0, h: K.lobby.h }] })); wall(s, K.lobby.x1, mz + 0.15, xb, mz + 0.15, 0, Hw, look); }
    else if (side) { const za = Math.min(a[1], b[1]), zb = Math.max(a[1], b[1]), x = mx + Math.sign(mx) * 0.15; wall(s, x, za, x, zb, 0, Hw, look); }
    else { const k = 0.15 / len, ox = (b[1] - a[1]) * k, oz = -(b[0] - a[0]) * k, sgn = (ox * (mx - 0) + oz * (mz - zc)) > 0 ? 1 : -1; slantWall(s, K, a[0] + ox * sgn, a[1] + oz * sgn, b[0] + ox * sgn, b[1] + oz * sgn, Hw, look); }
  }
  // the roof: a tent of facets from the eaves up to the eye, a rib up every corner, a cornice round the eaves
  const A = [0, H, zc];
  for (let i = 0; i < G.poly.length; i++) {
    const a = G.poly[i], b = G.poly[(i + 1) % G.poly.length];
    s.structure(() => {
      g.mat(K.mats.vault, K.pal.vault); g.quad([a[0], Hw, a[1]], [b[0], Hw, b[1]], A, A, { double: true });
      g.mat('panel', K.pal.main); g.tube([[a[0], Hw, a[1]], [a[0] * 0.5, (Hw + H) / 2, (a[1] + zc) / 2], [A[0], A[1] - 0.2, A[2]]], 0.13, { segs: 6 });
      if (!(Math.abs(a[1]) < 1e-6 && Math.abs(b[1]) < 1e-6)) { g.mat('panel', K.pal.dark); g.tube([[a[0], Hw - 0.15, a[1]], [b[0], Hw - 0.15, b[1]]], 0.2, { segs: 6 }); g.mat('cast', K.pal.brass); g.tube([[a[0], Hw - 0.4, a[1]], [b[0], Hw - 0.4, b[1]]], 0.04, { segs: 5 }); }
    });
    if (Math.abs(a[1]) > 1e-6) s.structure(() => { g.mat('panel', K.pal.main); g.box(a[0] - 0.3, 0, a[1] - 0.3, a[0] + 0.3, Hw, a[1] + 0.3, { bevel: 0.03 }); g.mat('cast', K.pal.dark); g.box(a[0] - 0.36, 0, a[1] - 0.36, a[0] + 0.36, 0.5, a[1] + 0.36, { bevel: 0.03 }); });
  }
  s.deco(() => {
    g.mat('diffuser', K.pal.sky, { emissive: 3.2, lamp: true }); g.lathe(0, zc, [[1.5, H - 0.6], [0, H - 0.5]], { segs: 32, capBottom: false, capTop: false });
    g.mat('cast', K.pal.brass, { rough: -0.2 }); g.lathe(0, zc, [[1.62, H - 0.66], [1.62, H - 0.5], [1.5, H - 0.5]], { segs: 32, capBottom: false, capTop: false });
  });
  // light: the eye, a ring of lamps hung under it, standards round the floor, sconces on the straight facets
  s.light({ at: [0, H - 2.4, zc], color: K.lampCol, power: 30 * K.lamp.power, range: G.R + 6, clip: K.clip, shadow: true, lamp: true, radius: 1.4 });
  for (let k = 0; k < 6; k++) { const a = 2 * PI * k / 6 + PI / 6; kitHang(s, K, Math.cos(a) * 3.2, H - 4.2, zc + Math.sin(a) * 3.2, { power: 1.4, drop: 3.4, range: 9 }); }
  const stdAt = [[11.5, zc], [-11.5, zc], [8.2, zc + 8.2], [-8.2, zc + 8.2], [Math.min(c - 3, 13), 5.4], [-Math.min(c - 3, 13), 5.4]];
  for (const p of stdAt) kitStandard(s, K, p[0], p[1], Math.min(4.8, Hw - 1.2), { shadow: false });
  for (const f of facets) if (f.side) lamp(s, 'sconce', f.x - Math.sign(f.x) * 0.16, 3.3, f.z + 2.6, { face: f.x > 0 ? 'x' : 'X', clip: K.clip, color: K.lamp.color, K: K.lamp.K, power: 1.3 * K.lamp.power });
  roomGlow(s, -G.R, 0, ZB, G.R, H, G.zTop, { sky: K.pal.glowSky, ground: K.pal.glowGround, power: 0.16 * K.glow });
  // benches facing the board from both sides, and along the turned facets
  for (const sx of [-1, 1]) { kitBench(s, K, sx * 2.5, zc - 4.6, 0, 2.2); kitBench(s, K, sx * 2.5, zc + 4.6, PI, 2.2); }
  const quiet = facets.filter((f) => !f.top && !f.side && f.z > 3.5);
  for (const f of quiet.slice(0, 6)) { const d = 0.75, x = f.x + Math.sin(f.yaw) * d, z = f.z + Math.cos(f.yaw) * d; kitBench(s, K, x, z, f.yaw, Math.min(2.6, f.w - 1.4)); }
  // walkways: along the berths, round the middle, and up the axis to the lobby
  const ring = []; for (let a = -20; a <= 200; a += 20) ring.push([Math.cos(a * PI / 180) * 9.4, zc + Math.sin(a * PI / 180) * 9.4]);
  const walk = [{ pts: walkLine(-c + 2, c - 2, 3.0, 6), width: 2.4 }, { pts: ring, width: 2.0 },
    { pts: [[0, 3.0], [0, zc - 6.4]], width: 2.0 }, { pts: [[0, zc + 6.4], [0, zc + 9.4], [0, G.zTop - 1.4]], width: 2.0 },
    { pts: [[ring[0][0], ring[0][1]], [ring[0][0], 3.0]], width: 1.6 }, { pts: [[ring[ring.length - 1][0], ring[ring.length - 1][1]], [ring[ring.length - 1][0], 3.0]], width: 1.6 }];
  const east = facets.find((f) => f.east), west = facets.find((f) => f.west);
  return {
    x0: -G.R, x1: G.R, zB: ZB, zS: G.zTop, H, back: G.zTop, berthSpan: [-c + 0.6, c - 0.6], kind: 'round', facets, geom: G,
    board: { x: 0, y: 4.9, z: zc, face: 'z', w: 4.6, h: 2.6, mount: 'hang', hangTo: H - 0.4, radius: 9 },
    letters: { x: 0, y: Hw - 1.1, z: G.zTop - 0.32, face: 'z', w: Math.min(9, G.half * 2 - 1), h: 1.0 },
    clock: { x: 0, y: 8.0, z: zc, hangTo: H - 1.0, r: 0.8 },
    desk: { x: east ? east.x - 1.2 : 12, z: zc, yaw: -PI / 2 }, counter: { x: west ? west.x + 1.2 : -12, z: zc, yaw: PI / 2 },
    walk, cross: [], walkZ: [3.0], wallY: 1.75, island: null,
    free: [
      { id: 'north-east', x0: 9, z0: zc + 2.5, x1: 14, z1: zc + 6.5, y: 0, note: 'the floor between the eastern standards and the facets' },
      { id: 'north-west', x0: -14, z0: zc + 2.5, x1: -9, z1: zc + 6.5, y: 0, note: 'the same, to the west' },
      { id: 'front-east', x0: 4.5, z0: 4.0, x1: Math.min(c - 4.5, 11), z1: zc - 3.0, y: 0, note: 'between the berths and the middle, east of the axis' },
      { id: 'front-west', x0: -Math.min(c - 4.5, 11), z0: 4.0, x1: -4.5, z1: zc - 3.0, y: 0, note: 'the same, west of the axis' },
    ],
  };
}
