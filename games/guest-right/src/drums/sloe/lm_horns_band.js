// The Din's band and its places (lm_horns.js builds them): forty horns in arcs round the conductor's box (ten heralds,
// fourteen trombones with their slide-runners, eight tubas on the floor, eight long horns leaning from gallery 45), the
// drummer, the chalked dance ring, the score chairs with their slate, the Bellow on its gantry at the far end, and the
// people of the street. What they play is in lm_horns_play.js.
import { floor, stairs, lamp, block, warm } from '../../world/kit.js';
import { railing } from '../../world/kit2.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { Rng } from '../../core/util.js';
import { ST, C, COND, ROWS, LONGHORNS, GANTRY, RING, SCORES, arcAt } from './lm_horns_parts.js';
import { SIGNS, SCORES_CARD, SCORE_WOMEN, DANCE, RING_EDGE, SLIDE, BELLOW } from './lm_horns_words.js';
import { PI, say, toast, find, custom, flag, castSpot, ownMesh, chalkBoard, atlasQuad, dayName, hours, within } from './lm_horns_kit.js';
import { SL } from './lots_centre_props.js';
import { MIDDLE_PROPS } from './middles_props.js';

export const PROPS_USED = [SL, MIDDLE_PROPS];        // (imported for the props they define: sloe.tuba, sloe.armchair, sloe.trestle)
// an aimed spot: a small brass can and a spot light from `at` toward `to`
function aim(s, at, to, K, power, clip) {
  const d = [to[0] - at[0], to[1] - at[1], to[2] - at[2]], L = Math.hypot(d[0], d[1], d[2]) || 1;
  s.detail((g) => { g.mat('cast', '#2a2a2a'); g.ball(at[0], at[1], at[2], 0.12, 0.12, 0.12, { segs: 8, rings: 5 }); });
  s.light({ at, type: 'spot', dir: [d[0] / L, d[1] / L, d[2] / L], cone: [24, 12], color: warm(K), power, range: L + 6, clip, lamp: true });
}

const yawTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

export function buildBand(ctx) {
  const { s, game } = ctx, g = s.g, r = new Rng(4404);
  // ---- the conductor's box: vermilion, brass corners, a step
  block(s, COND.x - 0.55, 0, COND.z - 0.55, COND.x + 0.55, COND.h, COND.z + 0.55, 'paint', C.vermilion);
  s.detail(() => { g.mat('cast', C.brass, { rough: -0.2 }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(COND.x + sx * 0.55 - 0.05, 0, COND.z + sz * 0.55 - 0.05, COND.x + sx * 0.55 + 0.05, COND.h + 0.02, COND.z + sz * 0.55 + 0.05); g.mat('wood', '#6a4630'); g.box(COND.x - 0.95, 0, -0.35, COND.x - 0.55, 0.3, 0.35, { bevel: 0.01 }); });
  s.solid(COND.x - 0.95, 0, -0.35, COND.x - 0.55, 0.3, 0.35);
  castSpot(s, 'nkosi', 'Nkosi', 'stand', COND.x, COND.h, COND.z, PI / 2, { tags: ['din', 'conduct'] });
  // ---- heralds, standing, trumpets raised with banners
  for (let k = 0; k < ROWS.heralds.n; k++) {
    const p = arcAt('heralds', k), yw = yawTo(p.x, p.z, COND.x, COND.z), fx = Math.sin(yw), fz = Math.cos(yw);
    prop(s, 'sloe.din-herald', p.x + fx * 0.22, 1.5, p.z + fz * 0.22, yw, { rise: 0.42, banner: k % 2 ? C.vermilion : C.bloom }, { noCollide: true });
    s.spot('perform', p.x, 0, p.z, yw, { tags: ['band', 'herald', 'din'] });
  }
  // ---- trombones, standing, slides out toward the box; a slide-runner with a rod at each crook
  for (let k = 0; k < ROWS.trombones.n; k++) {
    const p = arcAt('trombones', k), yw = yawTo(p.x, p.z, COND.x, COND.z), fx = Math.sin(yw), fz = Math.cos(yw), out = 1.35 + ((k * 5) % 8) / 7 * 1.05;
    prop(s, 'sloe.din-trombone', p.x + fx * 0.2, 1.48, p.z + fz * 0.2, yw, { out: Math.round(out * 10) / 10 }, { noCollide: true });
    prop(s, 'sloe.din-chair', p.x - fx * 0.6, 0, p.z - fz * 0.6, yw, { stand: k % 3 === 0 });
    s.spot('perform', p.x, 0, p.z, yw, { tags: ['band', 'trombone', 'din'] });
    const cx = p.x + fx * (0.2 + out), cz = p.z + fz * (0.2 + out), side = k % 2 ? 1 : -1, rx = cx + fz * 0.55 * side, rz = cz - fx * 0.55 * side;
    s.detail(() => { g.mat('wood', '#8a6a4a'); g.tube([[cx, 1.46, cz], [rx, 1.05, rz]], 0.012, { segs: 4 }); });
    s.spot('work', rx, 0, rz, yawTo(rx, rz, cx, cz), { tags: ['slide', 'band', 'child', 'din'] });
  }
  // ---- tubas, seated, each coiled twice round where its player sits
  for (let k = 0; k < ROWS.tubas.n; k++) {
    const p = arcAt('tubas', k), yw = yawTo(p.x, p.z, COND.x, COND.z);
    prop(s, 'sloe.din-chair', p.x, 0, p.z, yw + PI, { seat: C.bloom });
    prop(s, 'sloe.tuba', p.x, 0, p.z, yw, { R: 0.48 });
    s.spot('sit', p.x, 0.45, p.z, yw, { tags: ['band', 'tuba', 'din'] });
  }
  // ---- the drummer, whose drum is an ordinary size
  const dx = COND.x + 9.4, dz = 4.4;
  s.detail(() => { g.mat('weave', C.vermilion); g.cyl(dx, 0, dz, 0.36, 0.55, { segs: 16 }); g.mat('cast', C.brass); g.cyl(dx, 0.55, dz, 0.37, 0.03, { segs: 16 }); g.mat('paper', '#efe6d0'); g.cyl(dx, 0.58, dz, 0.35, 0.004, { segs: 16 }); });
  s.solid(dx - 0.36, 0, dz - 0.36, dx + 0.36, 0.6, dz + 0.36);
  s.spot('perform', dx + 0.7, 0, dz, -PI / 2, { tags: ['band', 'drum', 'din'] });
  // ---- the long horns: four each side on gallery 45, leaning out over the street, 6.6 m each
  for (const sd of [-1, 1]) for (const x of LONGHORNS) {
    const z0 = sd * 10.2, z1 = sd * 3.7, y0 = 5.5, y1 = 4.35;
    s.furniture(() => {
      const n = 8, pts = [], rr = [];
      for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t]); rr.push(0.02 + Math.pow(t, 2.4) * 0.11); }
      g.mat('cast', C.brass, { rough: -0.28 }); g.tube(pts, rr, { segs: 9 });
      g.push(); g.move(x, y1, z1); g.rotX(sd * (PI / 2 - Math.atan2(y0 - y1, Math.abs(z0 - z1))));
      g.lathe(0, 0, [[0.13, 0], [0.2, 0.18], [0.32, 0.3], [0.42, 0.36]], { segs: 16, capTop: false, capBottom: false }); g.pop();
      g.mat('weave', C.vermilion); g.box(x - 0.18, 4.9, sd * ST.gal - 0.01, x + 0.18, 5.15, sd * ST.gal + 0.01);
    }, 1);
    s.spot('perform', x, 4, sd * 10.6, sd < 0 ? 0 : PI, { tags: ['band', 'longhorn', 'din'] });
  }
  // ---- WHY THE HORNS ARE LONG, on a board by the band
  sign(s, { kind: 'board', title: SIGNS.hornsLong[0], lines: SIGNS.hornsLong.slice(1), palette: ['#2a1c14', '#f3e3b0', C.brass] }, 40.4, 1.75, -5.2, { face: 'X', w: 1.7, h: 1.25 });
  s.detail(() => { g.mat('wood', '#5a3a26'); g.box(40.3, 0, -5.9, 40.36, 2.45, -5.84); g.box(40.3, 0, -4.56, 40.36, 2.45, -4.5); });
  s.interact({ x: 41.0, y: 1.6, z: -5.2, radius: 1.3, prompt: 'Read why the horns are long', onUse: (gm) => { find(gm, 'sloe-longer-than-tall'); return say(gm, 'Why the horns are long', ['Sound runs 1.8 times as fast in our air, so a note needs 1.8 times the tube. Trombone: 2.7 m in old air, 4.9 here. Tuba: 5.5, 9.9. The drums are the size they are anywhere.', 'The Bellow, at the far end: 11 m in old air, 19.8 here. The street is sixteen metres tall.']); } });
  danceRing(ctx);
  scoreChairs(ctx);
  gantry(ctx);
  crowd(ctx, r);
  void game; void hours; void within; void dayName; void custom; void toast;
}

// the chalked ring, worn through on its spinward side
function danceRing(ctx) {
  const { s } = ctx, g = s.g, n = 64;
  s.deco(() => {
    g.mat('plain', '#f1eee4');
    for (let i = 0; i < n; i++) {
      const a0 = i / n * PI * 2, a1 = (i + 0.8) / n * PI * 2, c = Math.cos((a0 + a1) / 2);
      if (c > 0.55 && i % 3 !== 0) continue;                 // worn away spinward
      const w = c > 0.2 ? 0.05 : 0.11, R0 = RING.r - w / 2, R1 = RING.r + w / 2;
      const p = (a, R) => [RING.x + Math.cos(a) * R, 0.006, RING.z + Math.sin(a) * R];
      g.quad(p(a0, R0), p(a0, R1), p(a1, R1), p(a1, R0));
    }
  });
  for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2, rr = k % 2 ? 2.8 : 1.4; s.spot('stand', RING.x + Math.cos(a) * rr, 0, RING.z + Math.sin(a) * rr, a + PI, { tags: ['dance', 'din'] }); }
  let k = 0;
  s.interact({ x: RING.x, y: 1.0, z: RING.z, radius: 2.6, prompt: 'Dance', onUse: (gm) => { flag(gm, 'sloe.horns.danced'); toast(gm, DANCE[k++ % DANCE.length], 'info', 7); } });
  s.interact({ x: RING.x + RING.r, y: 0.6, z: RING.z, radius: 1.3, prompt: 'Look at the ring\'s edge', onUse: (gm) => { find(gm, 'sloe-dancers-drift'); return say(gm, 'The chalk ring', [RING_EDGE]); } });
}

// the score chairs: three old women, a slate on an easel, scores kept since anyone remembers
function scoreChairs(ctx) {
  const { s, game } = ctx, g = s.g, x = SCORES.x, z = SCORES.z;
  const yw = yawTo(x, z, COND.x + 6, 0);
  for (let k = 0; k < 3; k++) { const cx = x - 1.0 + k * 1.0; prop(s, 'sloe.armchair', cx, 0, z + 0.2, yw, { cloth: [C.vermilion, C.bloom, C.moss][k] }); s.spot('sit', cx, 0.44, z + 0.2, yw, { tags: ['scores', 'elder', 'din'] }); }
  ctx.scores = chalkBoard(game, 'sloe-horns.scores', 512, 600, SCORES_CARD[0], ctx.scoreLines(), { caps: true });
  const bx = x - 2.2, bz = z - 0.6;
  s.detail(() => { g.mat('wood', '#5a3a26'); g.tube([[bx, 0, bz - 0.5], [bx + 0.05, 2.2, bz]], 0.03, { segs: 4 }); g.tube([[bx, 0, bz + 0.5], [bx + 0.05, 2.2, bz]], 0.03, { segs: 4 }); g.tube([[bx + 0.5, 0, bz], [bx + 0.05, 2.0, bz]], 0.03, { segs: 4 }); g.box(bx - 0.08, 0.86, bz - 0.55, bx, 0.92, bz + 0.55); });
  if (ctx.scores) atlasQuad(s, ctx.scores, bx - 0.09, 1.45, bz, 0.95, 1.12, 'x', { emissive: 0.15 });
  aim(s, [bx - 1.6, 3.4, bz], [bx, 1.4, bz], 2700, 5, [bx - 6, -0.2, z - 4, x + 3, 4, ST.gal]);
  let k = 0;
  s.interact({ x: bx - 0.7, y: 1.4, z: bz, radius: 1.4, prompt: 'Read the scores', onUse: (gm) => say(gm, 'The scores', [ctx.scoreLines().join(' · ') + '.', SCORE_WOMEN[k++ % SCORE_WOMEN.length]]) });
}

// the Bellow: 19.8 m of tube from a mouthpiece on the gantry, along trestles and up round a bend to its bell, high
// at the far end, looking down the street
export function bellowShape(G) {
  const T = GANTRY, y0 = T.tubeY, R = T.coilR, cy = y0 + R, pts = [], rr = [], total = 19.8;
  let run = 0;
  const push = (p) => { if (pts.length) { const q = pts[pts.length - 1]; run += Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); } pts.push(p); rr.push(0.028 + 0.2 * Math.pow(Math.min(1, run / total), 1.8)); };
  for (let i = 0; i <= 6; i++) push([T.mouth + (T.coilX - T.mouth) * i / 6, y0, 0]);
  // one and a half turns standing across the street, drifting 1 m toward the end wall so it clears itself
  const N = 40;
  for (let i = 1; i <= N; i++) { const a = -PI / 2 + 3 * PI * i / N; push([T.coilX + 1.0 * i / N, cy + Math.sin(a) * R, Math.cos(a) * R]); }
  // from the top of the coil, over and down into the bell's throat
  const top = pts[pts.length - 1];
  push([top[0] - 0.25, top[1] + 0.3, top[2] * 0.4]); push([top[0] - 0.55, T.bellY, 0]);
  G.mat('cast', C.brass, { rough: -0.3 }); G.tube(pts, rr, { segs: 12 });
  // the bell, facing anti down the street
  G.push(); G.move(top[0] - 0.55, T.bellY, 0); G.rotZ(PI / 2);
  G.lathe(0, 0, [[0.24, 0], [0.32, 0.25], [0.5, 0.6], [0.9, 0.95], [T.bellR, 1.12]], { segs: 32, capTop: false, capBottom: false });
  G.mat('cast', C.butter, { rough: -0.35 }); G.lathe(0, 0, [[T.bellR, 1.1], [T.bellR + 0.06, 1.16], [T.bellR + 0.02, 1.2]], { segs: 32 });
  // the inside of the bell (the same profile walked backwards faces inward), darkening to the throat
  G.mat('cast', '#6a4e22', { rough: -0.1 }); G.lathe(0, 0, [[T.bellR - 0.03, 1.12], [0.87, 0.95], [0.47, 0.6]], { segs: 32, capTop: false, capBottom: false });
  G.mat('plain', '#140e08'); G.lathe(0, 0, [[0.47, 0.6], [0.3, 0.25], [0.0, 0.2]], { segs: 32, capTop: false, capBottom: false });
  G.pop();
  G.mat('cast', C.brassDk); for (let i = 2; i < 6; i += 2) { const p = pts[i]; G.push(); G.move(p[0], p[1], p[2]); G.rotZ(-PI / 2); G.lathe(0, 0, [[rr[i] + 0.012, -0.04], [rr[i] + 0.012, 0.04]], { segs: 14 }); G.pop(); }
  G.mat('cast', '#d9c48a'); G.tube([[T.mouth - 0.12, y0, 0], [T.mouth + 0.02, y0, 0]], [0.02, 0.03], { segs: 10 });
  // the frame the coil stands in
  G.mat('cast', C.black);
  for (const z of [-R - 0.25, R + 0.25]) G.box(T.coilX + 0.4, 0, z - 0.06, T.coilX + 0.52, cy + 0.2, z + 0.06);
  G.box(T.coilX + 0.4, cy + 0.1, -R - 0.3, T.coilX + 0.52, cy + 0.22, R + 0.3);
  G.box(T.coilX + 0.4, y0 - 0.45, -0.4, T.coilX + 0.52, y0 - 0.33, 0.4); G.box(T.coilX + 0.4, 0, -0.06, T.coilX + 0.52, y0 - 0.4, 0.06);
}
function gantry(ctx) {
  const { s, game } = ctx, g = s.g, T = GANTRY, sx = T.x0 - 4.2;
  // the platform at the mouthpiece and the stair up to it
  floor(s, T.x0, -2.0, T.x1, 2.0, T.y, 'planks', '#6a4630');
  s.structure(() => { g.mat('paint', C.verDk); g.box(T.x0, T.y - 0.35, -2.0, T.x1, T.y, 2.0, { faces: 'xXzZy' }); });
  const legs = [T.x0 + 0.2, (T.x0 + T.x1) / 2, T.x1 - 0.2];
  for (const x of legs) for (const z of [-1.9, 1.9]) s.post(x, z, 0.1, 0, T.y);
  s.structure(() => { g.mat('cast', C.black); for (const x of legs) for (const z of [-1.9, 1.9]) g.box(x - 0.07, 0, z - 0.07, x + 0.07, T.y, z + 0.07); });
  stairs(s, sx, 0, 0, 'X', T.y, 4.2, 1.6, { mat: 'wood', tint: '#6a4630', nosing: C.brassDk });
  railing(s, [[T.x0, -0.8], [T.x0, -2.0], [T.x1, -2.0], [T.x1, 2.0], [T.x0, 2.0], [T.x0, 0.8]], T.y, { h: 1.05, tint: C.brassDk, rail: C.brass, railMat: 'cast' });
  prop(s, 'sloe.trestle', 133.2, 0, 0, PI / 2, { w: 1.3, h: T.tubeY - 0.25 });
  ctx.bellow = ownMesh(s, bellowShape, [0, 0, 0], { center: [134, 6, 0], radius: 7, far: 200 });
  // the felt bung for the nights it does not play
  ctx.bung = ownMesh(s, (G) => { G.push(); G.move(T.bellX - 0.05, T.bellY, 0); G.rotZ(PI / 2); G.mat('felt', '#5a5f72'); G.lathe(0, 0, [[0, -0.05], [1.45, -0.05], [1.5, 0.1], [0, 0.25]], { segs: 28 }); G.pop(); }, [0, 0, 0], { center: [T.bellX, T.bellY, 0], radius: 2, far: 200 });
  sign(s, { kind: 'plate', text: SIGNS.bellow[0], sub: SIGNS.bellow.slice(1).join(' · '), palette: ['#2a1c14', '#f3e3b0', C.brass] }, sx - 0.4, 1.5, -1.5, { face: 'x', w: 2.2, h: 0.5 });
  s.detail(() => { g.mat('wood', '#5a3a26'); g.box(sx - 0.35, 0, -1.55, sx - 0.25, 1.25, -1.45); });
  aim(s, [124, 12.5, -7.6], [T.bellX, T.bellY, 0], 2600, 22, [112, 0, -12, 140, 16, 12]);
  aim(s, [124, 7.6, 7.8], [T.mouth - 1, 2.6, 0], 2700, 10, [116, 0, -8, 136, 12, 8]);
  for (let k = 0; k < 3; k++) s.spot('perform', T.mouth - 2.4 + k * 0.9, T.y, -0.9 + k * 0.4, PI / 2, { tags: ['band', 'bellow', 'din'] });
  s.interact({ x: sx + 0.2, y: 1.4, z: -1.5, radius: 1.3, prompt: 'Read the plate', onUse: (gm) => { find(gm, 'sloe-longer-than-tall'); return say(gm, 'The Bellow', ['THE BELLOW. A subcontrabass: 19.8 metres of tube, which in old air would be 11. The street is sixteen metres tall.', 'FRIDAYS AT TEN. Three players: one to blow and two to hold on.']); } });
  s.interact({ x: T.mouth - 1.0, y: T.y + 1.2, z: 0, radius: 1.8, prompt: (gm) => ctx.bellowPrompt(gm), onUse: (gm) => ctx.askBellow(gm) });
  void game; void BELLOW;
}

// the people of the street: crowd spots down its middle, chat groups, the rails of the galleries
function crowd(ctx, r) {
  const { s } = ctx;
  for (let i = 0; i < 70; i++) {
    let x = r.f(9, 112), z = r.f(-7.2, 7.2);
    if (Math.hypot(x - COND.x - 5, z) < 13.5 && x > COND.x - 2) continue;
    if (Math.hypot(x - RING.x, z) < RING.r + 0.5) continue;
    s.spot('stand', x, 0, z, yawTo(x, z, COND.x + 6, 0) + r.f(-0.5, 0.5), { tags: ['din', 'crowd', 'listen'] });
  }
  for (let i = 0; i < 12; i++) {
    const x = r.f(12, 110), z = r.f(-6.5, 6.5); if (Math.hypot(x - COND.x - 5, z) < 13.5 && x > COND.x - 2) continue;
    for (let k = 0; k < 3; k++) { const a = k / 3 * PI * 2 + r.f(0, 1); s.spot('chat', x + Math.sin(a) * 0.65, 0, z + Math.cos(a) * 0.65, a + PI, { tags: ['din', 'chat'] }); }
  }
  for (const k of [1, 2, 3]) for (const sd of [-1, 1]) for (let x = 10; x < 132; x += k === 1 ? 4.5 : 7) {
    if (k === 1 && LONGHORNS.some((lx) => Math.abs(lx - x) < 1.4)) continue;
    s.spot('stand', x + r.f(-0.6, 0.6), 4 * k, sd * (ST.gal + 0.45), sd < 0 ? 0 : PI, { tags: ['din', 'gallery', 'listen'] });
  }
  // walkways: down the street both sides of the band, along each gallery, up the stairs, to the gantry
  s.path([[0.4, 0], [6, 0], [20, -1.2], [36, -6], [60, -7.2], [90, -6.5], [112, -3.5], [GANTRY.x0 - 4.4, 0]], { width: 1.6 });
  s.path([[6, 0], [20, 1.2], [36, 6], [60, 7.2], [90, 6.5], [112, 3.5], [GANTRY.x0 - 4.4, 0]], { width: 1.6 });
  s.path([[GANTRY.x0 + 0.2, 0], [GANTRY.mouth - 1.5, 0]], { width: 1.2, y: GANTRY.y });
  for (const sd of [-1, 1]) {
    s.path([[6, sd * 4], [1.0, sd * 9.2], [1.0, sd * 10.6]], { width: 1.2 });
    s.path([[7.8, sd * 10.6], [139.4, sd * 10.6]], { width: 1.2, y: 4 });
    s.path([[0.6, sd * 10.6], [132.4, sd * 10.6]], { width: 1.2, y: 8 });
    s.path([[7.8, sd * 10.6], [139.4, sd * 10.6]], { width: 1.2, y: 12 });
  }
}
export const SLIDE_SPOT = (() => { const p = arcAt('trombones', 0), yw = Math.atan2(COND.x - p.x, COND.z - p.z); return { x: p.x + Math.sin(yw) * 1.9, z: p.z + Math.cos(yw) * 1.9, px: p.x, pz: p.z, yaw: yw }; })();
void SLIDE;
