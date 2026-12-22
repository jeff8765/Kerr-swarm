// Hush's hall (lm_hush.js builds it): at the wood's spinward end, five long tables of eighty under warm pendants, the
// pass with its lids on hooks, NO SOUND BUT SPOONS, and breakfast from seven to nine for about four hundred. The set
// piece: sit, lift the lid (the steam leans spinward), and a boy across the table holds up his slate: PASS THE CRISP.
// Flags sloe.breakfast and sloe.hush.breakfast (and sloe.hush.passed or sloe.hush.laughed).
import { floor, ceiling, wall, warm } from '../../world/kit.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { HALL, ARC, C } from './lm_hush_parts.js';
import { HALL as H } from './lm_hush_words.js';
import { PI, say, toast, choose, sfx, find, custom, flag, hours, within, chalkNote, chalkBoard, ownMesh, orient, castSpot } from './lm_horns_kit.js';

const wait = (ms) => new Promise((res) => setTimeout(res, ms));
export const BREAKFAST = [6.75, 9.25];
// the player's place: table three, the anti side, facing spinward; the boy straight across
const T3 = HALL.tables[2], SEAT = { x: T3 - 0.81, y: 0.47, z: 0.31 }, BOY = { x: T3 + 0.81, y: 0.47, z: 0.31 };

export function buildHall(ctx) {
  const { game, s } = ctx, g = s.g, X0 = HALL.x0, X1 = HALL.x1, Z0 = HALL.z0, Z1 = HALL.z1, Hh = HALL.h;
  const clip = [X0, -0.2, Z0, X1, Hh, Z1];
  floor(s, X0, Z0, X1, Z1, 0, 'planks', '#8a6a4a');
  ceiling(s, X0, Z0, X1, Z1, Hh, 'plaster', '#cfc4b0');
  // the front, toward the wood: the Arcade's door, five tall windows lit warm, the big door on the path
  const openings = [{ at: 4, w: 4, h: 3.2 }, { at: 26.5, w: 3, h: 3.4 }];
  for (const zc of [-14, -8, 8, 14, 20]) openings.push({ at: zc + 28 - 1.2, w: 2.4, h: 4.6, sill: 1.0 });
  wall(s, X0, Z0, X0, Z1, 0, 16, { tintA: C.wash, tintB: '#6f6a5e', t: 0.3, openings, dado: { h: 1.1, mat: 'felt', tint: C.felt } });
  s.structure(() => {
    for (const zc of [-14, -8, 8, 14, 20]) {
      g.mat('wood', '#5f5044'); g.box(X0 - 0.2, 0.9, zc - 1.3, X0 + 0.2, 1.0, zc + 1.3); g.box(X0 - 0.2, 5.6, zc - 1.3, X0 + 0.2, 5.7, zc + 1.3);
      g.mat('diffuser', C.warm, { emissive: 3.2, lamp: true }); g.box(X0 - 0.03, 1.0, zc - 1.2, X0 + 0.03, 5.6, zc + 1.2, { faces: 'xX' });
      g.mat('wood', '#4a3c30'); g.box(X0 - 0.05, 3.3, zc - 1.2, X0 + 0.05, 3.36, zc + 1.2); g.box(X0 - 0.05, 1.0, zc - 0.03, X0 + 0.05, 5.6, zc + 0.03);
    }
  });
  for (const zc of [-14, -8, 8, 14, 20]) s.solid(X0 - 0.1, 1.0, zc - 1.2, X0 + 0.1, 5.6, zc + 1.2);
  // felt hangings in the doors, drawn aside
  prop(s, 'sloe.hush-hanging', X0 - 0.2, 0, 0, PI / 2, { w: 3, h: 3.3, open: 1, col: C.felt }, { noCollide: true });
  prop(s, 'sloe.hush-hanging', X0 + 0.2, 0, -22, PI / 2, { w: 4, h: 3.1, open: 1, col: C.lichen }, { noCollide: true });
  wall(s, X1, Z0, X1, Z1, 0, Hh, { tint: C.wash, t: 0.25, dado: { h: 1.1, mat: 'wood', tint: '#6b5440' } });
  wall(s, X0, Z0, X1, Z0, 0, Hh, { tint: C.wash, t: 0.25 });
  wall(s, X0, Z1, X1, Z1, 0, Hh, { tint: C.wash, t: 0.25 });
  sign(s, { kind: 'plate', text: 'THE HALL', sub: H.sign, palette: [C.slate, C.chalk, C.lichen] }, X0 - 0.17, 3.85, 0, { face: 'x', w: 2.6, h: 0.5 });
  // ---- the five tables of eighty, warm pendants over the tables only
  for (const tx of HALL.tables) {
    prop(s, 'sloe.hush-table', tx, 0, HALL.t0, 0, { L: HALL.len });
    for (let k = 0; k < 6; k++) prop(s, 'sloe.pendant', tx, Hh, HALL.t0 + 2 + k * 4.16, 0, { drop: 4.9, shade: C.moss, r: 0.3, glow: 3 }, { noCollide: true });
    for (const zz of [-7.4, 0.2, 7.8]) s.light({ at: [tx, 2.4, zz], color: warm(2700), power: 3.2, range: 7.5, clip, lamp: true, soft: 0.3 });
    for (let i = 0; i < 40; i += 2) for (const sd of [-1, 1]) {
      const z = HALL.t0 + 0.31 + i * 0.62, x = tx + sd * 0.81;
      if (tx === T3 && Math.abs(z - SEAT.z) < 2.0) continue;
      s.spot('sit', x, 0.47, z, sd < 0 ? PI / 2 : -PI / 2, { tags: ['eat', 'hush', 'hall'] });
    }
  }
  s.ambient({ box: clip, sky: '#e8c89a', ground: '#4a3a2a', power: 0.06, soft: 0.6, lamp: true, spec: 0.3 });
  // ---- the pass along the spinward wall: counter, pots, lids on hooks, the slates
  const px = HALL.pass;
  s.furniture(() => {
    g.mat('wood', '#6b5440'); g.box(px - 0.4, 0, -10, px + 0.4, 0.95, 10, { bevel: 0.01, aoBottom: 0.6 });
    g.mat('felt', C.lichen); g.box(px - 0.4, 0.95, -10, px + 0.4, 0.97, 10, { faces: 'Y' });
    g.mat('cast', '#8a8a80', { rough: -0.2 }); for (let z = -8; z <= 8; z += 4) g.cyl(px, 0.97, z, 0.32, 0.42, { segs: 16 });
    g.mat('felt', C.felt); for (let z = -8; z <= 8; z += 4) g.cyl(px, 1.39, z, 0.34, 0.03, { segs: 16 });
  });
  s.solid(px - 0.4, 0, -10, px + 0.4, 0.97, 10);
  for (const z of [-6, 2]) prop(s, 'sloe.hooks', X1 - 0.13, 1.5, z, -PI / 2, { n: 18, seed: z + 9 }, { noCollide: true });
  chalkNote(s, game, 'sloe-hush.spoons', null, [H.sign], X1 - 0.14, 4.4, 0, 4.2, 1.0, 'x', { max: 160, caps: true });
  chalkNote(s, game, 'sloe-hush.menu', H.menu[0], H.menu.slice(1), X1 - 0.14, 2.6, 12.5, 1.3, 1.6, 'x');
  chalkNote(s, game, 'sloe-hush.tables', null, [H.tables, '07:00 TO 09:00'], X1 - 0.14, 2.8, -12.5, 1.4, 0.7, 'x');
  for (let z = -9; z <= 9; z += 3) s.spot('counter', px + 0.75, 0, z, -PI / 2, { tags: ['hush', 'hall', 'serve'] });
  s.interact({ x: px - 1.0, y: 1.4, z: 12.5, radius: 1.8, prompt: 'Read the breakfast slate', onUse: (gm) => custom(gm, 'Lids on hooks') || say(gm, 'The hall', ['NO SOUND BUT SPOONS.', 'BREAKFAST: JOOK · CHILI CRISP · SOUR PUFFS · MILK TEA · 0.96. Five tables of eighty, from seven to nine.']) });
  ctx.boySpot = s.spot('sit', BOY.x, BOY.y, BOY.z, -PI / 2, { tags: ['eat', 'hush', 'hall', 'child'] });
  castSpot(s, 'yrsa', 'Yrsa', 'sit', BOY.x, BOY.y, BOY.z + 1.86, -PI / 2, { tags: ['eat', 'hush', 'hall'], when: (gm) => within(hours(gm), 7, 9.5) });
  s.path([[X0 - 1, 0], [X0 + 2, 0], [X0 + 2, -22], [X0 - 1, -22]], { width: 1.8 });
  for (const tx of HALL.tables) s.path([[tx - 1.5, -14], [tx - 1.5, 14]], { width: 1.0 });
  s.path([[X0 + 2, -14], [HALL.tables[4] + 1.5, -14]], { width: 1.4 }); s.path([[X0 + 2, 14], [HALL.tables[4] + 1.5, 14]], { width: 1.4 });
  breakfast(ctx);
  void ARC;
}

// ---------------------------------------------------------------------------------------------------------------
// the breakfast things that come and go, and the set piece
// ---------------------------------------------------------------------------------------------------------------
function bowlShape(G, x, z, lid) {
  G.mat('glaze', '#cfc6b0', { rough: -0.15 }); G.lathe(x, z, [[0.05, 0.765], [0.085, 0.79], [0.1, 0.84], [0.095, 0.85]], { segs: 10 });
  G.mat('glaze', '#e8dcc0'); G.lathe(x, z, [[0.0, 0.83], [0.09, 0.83]], { segs: 10 });
  if (lid) { G.mat('glaze', '#8a9a84', { rough: -0.15 }); G.lathe(x, z, [[0.1, 0.85], [0.08, 0.89], [0.03, 0.9], [0.02, 0.92], [0, 0.925]], { segs: 10 }); }
}
function breakfast(ctx) {
  const { game, s, f } = ctx;
  // every other place laid at breakfast: one mesh, shown 06:45 to 09:15
  const at = [184, 0, 0];
  ctx.bowls = ownMesh(s, (G) => {
    for (const tx of HALL.tables) for (let i = 0; i < 40; i += 2) for (const sd of [-1, 1]) {
      const z = HALL.t0 + 0.31 + i * 0.62, x = tx + sd * 0.42;
      if (tx === T3 && Math.abs(z - SEAT.z) < 2.0) continue;
      bowlShape(G, x - at[0], z, (i + (sd > 0 ? 1 : 0)) % 4 === 0);
    }
  }, at, { center: [0, 0.8, 0], radius: 20, far: 70 });
  // the player's bowl, its lid (and the lid set aside), the crisp jar on either side, the steam, the boy's slate
  const bx = SEAT.x + 0.38, bz = SEAT.z;
  const B = ctx.bf = { state: 0 };
  B.bowl = ownMesh(s, (G) => bowlShape(G, 0, 0, false), [bx, 0, bz], { radius: 0.4, far: 30 });
  B.lid = ownMesh(s, (G) => { G.mat('glaze', '#8a9a84', { rough: -0.15 }); G.lathe(0, 0, [[0.1, 0.85], [0.08, 0.89], [0.03, 0.9], [0.02, 0.92], [0, 0.925]], { segs: 12 }); }, [bx, 0, bz], { radius: 0.4, far: 30 });
  B.lidAside = ownMesh(s, (G) => { G.mat('glaze', '#8a9a84', { rough: -0.15 }); G.lathe(0, 0, [[0, 0.765], [0.02, 0.768], [0.03, 0.785], [0.08, 0.795], [0.1, 0.835]], { segs: 12 }); }, [bx - 0.05, 0, bz + 0.26], { radius: 0.4, far: 30 });
  const jar = (G) => { G.mat('glaze', '#b0463a', { rough: -0.2 }); G.lathe(0, 0, [[0.04, 0.765], [0.045, 0.82], [0.035, 0.86]], { segs: 10 }); G.mat('cast', C.brass); G.lathe(0, 0, [[0.036, 0.86], [0.036, 0.875], [0, 0.875]], { segs: 10 }); };
  B.jarNear = ownMesh(s, jar, [bx + 0.05, 0, bz - 0.3], { radius: 0.3, far: 30 });
  B.jarFar = ownMesh(s, jar, [BOY.x - 0.36, 0, BOY.z - 0.28], { radius: 0.3, far: 30 });
  B.steam = ownMesh(s, (G) => {
    G.mat('plain', '#5a5a58', { emissive: 0.12 });
    for (let k = 0; k < 3; k++) { const pts = [], rr = []; for (let i = 0; i <= 8; i++) { const t = i / 8, y = 0.86 + t * 0.5; pts.push([t * t * 0.15 + (k - 1) * 0.025, y, Math.sin(t * 5 + k * 2) * 0.02]); rr.push(0.003 + t * 0.007); } G.tube(pts, rr, { segs: 5, caps: false }); }
  }, [bx, 0, bz], { radius: 0.8, far: 30, glow: true });
  B.slate = chalkBoard(game, 'sloe-hush.boy', 256, 192, null, [' '], { max: 60 });
  B.slateMesh = B.slate ? ownMesh(s, (G) => {
    const r = B.slate.rect, uv = [r.u0, r.v1, r.u1, r.v0];
    G.mat('wood', '#6b4a2f'); G.box(0.01, -0.02, -0.17, 0.03, 0.22, 0.17);
    G.atlas(r.page, { rough: 0.6 }); G.quad([-0.002, 0, -0.15], [-0.002, 0, 0.15], [-0.002, 0.2, 0.15], [-0.002, 0.2, -0.15], { uv });
  }, [BOY.x - 0.42, 1.08, BOY.z], { radius: 0.4, far: 30 }) : null;
  ctx.breakfastReset = () => { B.state = 0; for (const m of [B.lidAside, B.steam, B.jarFar, B.slateMesh]) if (m) m.hide(true); for (const m of [B.bowl, B.lid, B.jarNear]) if (m) m.hide(true); };
  ctx.breakfastReset();
  let acc = 0, t = 0;
  s.every((dt, gm) => {
    t += dt; acc += dt;
    if (B.state >= 2 && B.steam) orient(B.steam, 0.06 * Math.sin(t * 0.9), 0);
    if (acc < 1) return; acc = 0;
    const on = within(hours(gm), BREAKFAST[0], BREAKFAST[1]);
    if (ctx.bowls) ctx.bowls.hide(!on);
    if (!on && B.state && !(gm.player && gm.player.seat)) ctx.breakfastReset();
  });
  // the seat
  s.interact({ x: SEAT.x, y: SEAT.y + 0.55, z: SEAT.z, radius: 0.9, priority: 0.6,
    prompt: (gm) => (gm.player.seat ? 'Stand up' : H.sit),
    enabled: () => !ctx.mode || ctx.mode === 'breakfast',
    onUse: (gm) => sitDown(ctx, gm) });
  void f; void find; void sfx;
}

async function sitDown(ctx, gm) {
  const p = gm.player, B = ctx.bf, f = ctx.f;
  if (p.seat) { p.stand(); return; }
  p.sit({ x: SEAT.x, y: SEAT.y, z: SEAT.z, yaw: PI / 2, eye: 1.12 }); p.yaw = PI / 2; p.pitch = -0.32;
  if (!within(hours(gm), BREAKFAST[0], BREAKFAST[1])) return say(gm, 'The hall', [H.shut]);
  if (B.state >= 4) return say(gm, 'The hall', [H.gone]);
  ctx.mode = 'breakfast';
  let kid = null;
  try {
    B.bowl.hide(false); B.lid.hide(false); B.jarNear.hide(false); B.state = 1;
    sfx(gm, 'lid-down', f, SEAT.x + 0.4, 0.9, SEAT.z, { vol: 0.25 });
    toast(gm, H.bowl, 'info', 5);
    const v = await choose(gm, 'Breakfast', H.bowl, [{ label: H.lid, value: true }, { label: 'Stand up', value: false }]);
    if (!v) { p.stand(); return; }
    B.lid.hide(true); B.lidAside.hide(false); if (B.steam) B.steam.hide(false); B.state = 2;
    sfx(gm, 'lid-up', f, SEAT.x + 0.4, 0.9, SEAT.z, { vol: 0.3 });
    find(gm, 'sloe-steam-leans');
    toast(gm, H.steam, 'info', 6);
    kid = bringBoy(ctx, gm);
    await wait(2600);
    if (B.slate) B.slate.write(null, ['PASS', 'THE CRISP']);
    if (B.slateMesh) B.slateMesh.hide(false);
    sfx(gm, 'chalk', f, BOY.x, 1.0, BOY.z, { vol: 0.4 }); B.state = 3;
    const w = await choose(gm, 'Across the table', H.boy, [{ label: H.pass, value: 'pass' }, { label: H.laugh, value: 'laugh' }]);
    if (w === 'laugh') {
      sfx(gm, 'laugh', f, SEAT.x, 1.2, SEAT.z, { vol: 0.7 });
      if (gm.audio && gm.audio.duck) gm.audio.duck(0.5, 3);
      turnHeads(ctx, gm);
      toast(gm, H.laughed, 'info', 7); flag(gm, 'sloe.hush.laughed');
      await wait(1500);
    } else {
      B.jarNear.hide(true); B.jarFar.hide(false);
      sfx(gm, 'cup', f, BOY.x - 0.36, 0.8, BOY.z, { vol: 0.2 });
      await wait(1200);
      if (B.slate) B.slate.write(null, ['THANK YOU']); sfx(gm, 'chalk', f, BOY.x, 1.0, BOY.z, { vol: 0.3 });
      await wait(2000);
      if (B.slate) B.slate.write(null, ['WANDERER?']); sfx(gm, 'chalk', f, BOY.x, 1.0, BOY.z, { vol: 0.3 });
      toast(gm, H.thanks, 'gain', 7); flag(gm, 'sloe.hush.passed');
    }
    B.state = 4;
    flag(gm, 'sloe.breakfast'); flag(gm, 'sloe.hush.breakfast'); custom(gm, 'A held slate');
  } finally {
    ctx.mode = null;
    if (kid) setTimeout(() => { try { kid.release(); } catch (e) { /* gone */ } }, 6000);
  }
}

// a child of the hall's frame, sent to sit across from you (best effort: the slate is held up whether or not one comes)
function bringBoy(ctx, gm) {
  try {
    const P = gm.people; if (!P || !P.all) return null;
    let best = null, bd = 30;
    for (const q of P.all) {
      if (q.frame !== ctx.f || q.kind === 'cast' || q.state === 'away' || !q.body || !q.body.L || !q.body.L.child) continue;
      const d = Math.hypot(q.x - BOY.x, q.z - BOY.z); if (d < bd) { bd = d; best = q; }
    }
    if (!best) return null;
    const h = P.byId(best.id); if (!h) return null;
    h.goTo(ctx.boySpot || { x: BOY.x, y: BOY.y, z: BOY.z, yaw: -PI / 2, frame: ctx.f }, { pose: 'sit' });
    return h;
  } catch (e) { return null; }
}
function turnHeads(ctx, gm) {
  try {
    const P = gm.people; if (!P || !P.all) return;
    const p = gm.player, hs = [];
    for (const q of P.all) { if (q.frame !== ctx.f || q.state === 'away' || Math.hypot(q.x - p.pos.x, q.z - p.pos.z) > 22) continue; const h = P.byId(q.id); if (h) { h.facePlayer(); hs.push(h); } }
    return hs.length;
  } catch (e) { /* the sim may be elsewhere */ }
}
