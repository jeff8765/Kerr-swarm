// Hush's wood (lm_hush.js builds it): two hundred metres of dim wood where a court would be, birches and yews in rings
// of pale grit, the bark path climbing ahead with the floor to the hall's warm lamps; the stakes, DIM IS NOT BROKEN and
// the light board, the rakers' shed at the anti end, the bench-sitter, the block court's ring of chairs, and three
// decks of flats looking in from felt-faced galleries.
import { floor, ceiling, wall, lamp, stairs, warm } from '../../world/kit.js';
import { railing } from '../../world/kit2.js';
import { prop } from '../../world/props.js';
import { sign } from '../../world/signs.js';
import { Rng } from '../../core/util.js';
import { HU, ARC, WOOD, GAL, HALL, SHED, RAKE_RING, PATH, C } from './lm_hush_parts.js';
import { STAKES, WOOD as W, RAKE } from './lm_hush_words.js';
import { PI, tick, say, toast, sfx, find, custom, flag, hours, dayName, within, chalkNote, castSpot } from './lm_horns_kit.js';
import { MIDDLE_PROPS } from './middles_props.js';

export const WOOD_PROPS = MIDDLE_PROPS;           // (imported for sloe.birch, sloe.yew, sloe.grit)

function distToPath(x, z) {
  let best = 1e9;
  for (let i = 0; i < PATH.length - 1; i++) {
    const a = PATH[i], b = PATH[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz;
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L2)), px = a[0] + dx * t, pz = a[1] + dz * t;
    best = Math.min(best, Math.hypot(x - px, z - pz));
  }
  return best;
}

export async function buildWood(ctx) {
  const { game, s } = ctx, g = s.g, r = new Rng(12177);
  // ---- the ground: dark earth and moss, the bark path laid on it
  floor(s, WOOD.x0, WOOD.z0, WOOD.x1, WOOD.z1, 0, 'soil', C.earth);
  s.deco(() => {
    g.mat('bark', C.path);
    for (let i = 0; i < PATH.length - 1; i++) {
      const a = PATH[i], b = PATH[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), nx = -dz / L * 0.95, nz = dx / L * 0.95;
      g.quad([a[0] - nx, 0.012, a[1] - nz], [a[0] + nx, 0.012, a[1] + nz], [b[0] + nx, 0.012, b[1] + nz], [b[0] - nx, 0.012, b[1] - nz]);
      g.ball(b[0], 0.0, b[1], 0.95, 0.014, 0.95, { segs: 10, rings: 2 });
    }
    // moss in patches
    g.mat('felt', C.moss);
    for (let i = 0; i < 70; i++) { const x = r.f(2, WOOD.x1 - 2), z = r.f(WOOD.z0 + 1, WOOD.z1 - 1); if (distToPath(x, z) < 1.4) continue; g.ball(x, 0, z, r.f(0.6, 1.8), 0.02, r.f(0.6, 1.8), { segs: 8, rings: 2 }); }
  });
  // ---- the block's ceiling, painted pale, and the park light in it: dim, cool, even
  ceiling(s, HU.x0, WOOD.z0, WOOD.x1, WOOD.z1, HU.h, 'plaster', '#c9ccc4');
  for (let x = 14; x < WOOD.x1; x += 28) lamp(s, 'panel', x, HU.h - 0.02, 1, { K: 5400, power: 1.25, w: 5, d: 5, range: 28, clip: [WOOD.x0, -0.2, WOOD.z0, WOOD.x1, HU.h, WOOD.z1], lampFlag: false });
  s.ambient({ box: [WOOD.x0, -0.5, WOOD.z0, WOOD.x1, HU.h, WOOD.z1], sky: '#c4cec8', ground: '#5a5a48', power: 0.4, soft: 1.5, spec: 0.2 });
  // the anti end wall
  wall(s, HU.x0, WOOD.z0, HU.x0, HU.z1, 0, HU.h, { tint: C.wash, t: 0.25, dado: { h: 1.2, mat: 'felt', tint: C.yew } });
  await tick();
  // ---- trees: birches and yews in rings of pale grit, none on the path
  const trees = [];
  const ok = (x, z, rr) => distToPath(x, z) > rr + 1.4 && trees.every((t) => Math.hypot(t.x - x, t.z - z) > t.r + rr + 0.8) && Math.hypot(x - SHED.x, z - SHED.z) > 6;
  trees.push({ x: RAKE_RING.x, z: RAKE_RING.z, r: RAKE_RING.r, yew: true });
  for (let i = 0; i < 400 && trees.length < 72; i++) {
    const yew = r.chance(0.3), rr = yew ? r.f(1.7, 2.3) : r.f(1.2, 1.7), x = r.f(WOOD.x0 + 3, WOOD.x1 - 3), z = r.f(WOOD.z0 + 2.4, WOOD.z1 - 2.6);
    if (ok(x, z, rr)) trees.push({ x, z, r: rr, yew });
  }
  trees.forEach((t, i) => {
    if (i > 0 || true) prop(s, 'sloe.grit', t.x, 0, t.z, 0, { r: t.r }, { noCollide: true });
    if (t.yew) prop(s, 'sloe.yew', t.x, 0, t.z, r.f(0, 6.28), { h: r.f(5.2, 7.2), w: r.f(2.2, 3.0), seed: i + 3 });
    else prop(s, 'sloe.birch', t.x, 0, t.z, r.f(0, 6.28), { h: r.f(8.5, 12.5), seed: i + 1 });
    s.post(t.x, t.z, t.yew ? 0.35 : 0.18, 0, 3);
  });
  ctx.trees = trees;
  await tick();
  // ---- the stakes along the path
  stake(ctx, 9.5, -14.2, 'x', 'sloe-hush.whisper', null, [STAKES.whisper], 1.0, 0.36);
  stake(ctx, 58, 4.6, 'x', 'sloe-hush.tree', null, [STAKES.tree], 1.3, 0.42);
  const rec = stake(ctx, 96, -1.4, 'x', 'sloe-hush.days', null, [STAKES.days], 1.2, 0.4);
  chalkNote(s, game, 'sloe-hush.record', null, [STAKES.record], 95.995, 1.08, -1.4, 0.9, 0.22, 'x', { max: 40 });
  void rec;
  stake(ctx, 128, -6.6, 'x', 'sloe-hush.dim', null, [STAKES.dim], 1.0, 0.36);
  chalkNote(s, game, 'sloe-hush.light', STAKES.light[0], STAKES.light.slice(1), 127.995, 1.0, -6.6, 0.8, 0.62, 'x');
  s.interact({ x: 8.6, y: 1.4, z: -14.2, radius: 1.6, prompt: 'Read the stake', onUse: (gm) => say(gm, 'A stake by the path', ['WHISPERING IS TALKING.']) });
  s.interact({ x: 10.5, y: 1.4, z: -16.2, radius: 2.0, priority: 0.1, prompt: W.whisper, onUse: (gm) => { flag(gm, 'sloe.hush.whispered'); return say(gm, 'In the wood', [W.whispered]); } });
  s.interact({ x: 57.1, y: 1.4, z: 4.6, radius: 1.6, prompt: 'Read the stake', onUse: (gm) => say(gm, 'A stake by the path', ['IF A TREE FALLS HERE EVERYONE HEARS IT.']) });
  s.interact({ x: 95.1, y: 1.3, z: -1.4, radius: 1.6, prompt: 'Read the small chalk', onUse: (gm) => { find(gm, 'sloe-record'); return say(gm, 'A stake by the path', ['NINE DAYS SINCE ANYONE SPOKE.', 'Under it, in smaller chalk: RECORD: 211 DAYS. ENDED BY A NEWBORN, WHO WAS RIGHT.']); } });
  s.interact({ x: 127.1, y: 1.3, z: -6.6, radius: 1.6, prompt: 'Read the light board', onUse: (gm) => say(gm, 'DIM IS NOT BROKEN', W.dim) });
  shed(ctx);
  bench(ctx);
  court(ctx);
  await tick();
  galleries(ctx);
  // people of the wood: a few standing still, the rakers' places round the rings
  for (let i = 0; i < 18; i++) { const t = trees[(i * 7 + 3) % trees.length], a = r.f(0, 6.28); s.spot('stand', t.x + Math.cos(a) * (t.r + 0.6), 0, t.z + Math.sin(a) * (t.r + 0.6), a + PI / 2, { tags: ['hush', 'wood', 'rake', 'still'] }); }
  for (let i = 0; i < 10; i++) { const k = 1 + i * 1.1, p = PATH[Math.min(PATH.length - 1, Math.floor(k))]; s.spot('stand', p[0] + 1.4, 0, p[1] + 1.2, r.f(0, 6.28), { tags: ['hush', 'wood', 'listen'] }); }
  castSpot(s, 'yrsa', 'Yrsa', 'stand', RAKE_RING.x + RAKE_RING.r + 0.7, 0, RAKE_RING.z + 0.4, -PI / 2, { tags: ['hush', 'wood', 'rake'], when: (gm) => within(hours(gm), 6, 7) || within(hours(gm), 21, 23) });
  s.path(PATH, { width: 1.8 });
  s.path([[RAKE_RING.x + 3.4, RAKE_RING.z], [26, -6]], { width: 1.2 });
  s.path([[SHED.x + 2, SHED.z - 3], [14, -14]], { width: 1.2 });
  void HALL; void ARC; void dayName; void toast; void custom; void sfx; void sign; void warm; void RAKE;
}

// a stake: a yew post with a slate board on it, chalked, facing `face`
function stake(ctx, x, z, face, key, title, lines, w, h) {
  const { game, s } = ctx, g = s.g;
  s.detail(() => { g.mat('wood', C.yew); g.box(x - 0.04, 0, z - 0.04, x + 0.04, 1.85, z + 0.04); g.mat('wood', '#3a2e24'); g.box(x - 0.02, 1.3, z - w / 2 - 0.04, x + 0.0, 1.3 + h + 0.08, z + w / 2 + 0.04); });
  s.post(x, z, 0.06, 0, 1.85);
  return chalkNote(s, game, key, title, lines, x - 0.025, 1.34 + h / 2, z, w, h, face, { max: 70 });
}

// the rakers' shed at the anti end: a timber lean-to against the end wall, fourteen rakes, a slate
function shed(ctx) {
  const { game, s } = ctx, g = s.g, x0 = 0.25, x1 = SHED.x + 1.5, z0 = SHED.z - 2.2, z1 = SHED.z + 2.2;
  s.structure(() => {
    g.mat('wood', '#5f5044'); g.box(x0, 0, z0, x1, 2.6, z0 + 0.08); g.box(x0, 0, z1 - 0.08, x1, 2.6, z1);
    g.box(x0, 2.6, z0 - 0.2, x1 + 0.4, 2.72, z1 + 0.2, { bevel: 0.01 });
    g.mat('wood', '#4a3c30'); g.box(x1 - 0.08, 0, z0, x1, 0.25, z1); g.box(x1 - 0.08, 2.2, z0, x1, 2.6, z1);
    for (const z of [z0 + 0.04, z1 - 0.04]) g.box(x1 - 0.1, 0, z - 0.06, x1 + 0.02, 2.6, z + 0.06);
  });
  s.solid(x0, 0, z0, x1, 2.6, z0 + 0.08); s.solid(x0, 0, z1 - 0.08, x1, 2.6, z1);
  prop(s, 'sloe.hush-rakes', x0 + 0.5, 0, SHED.z, PI / 2, { n: 14 });
  chalkNote(s, game, 'sloe-hush.shed', 'RAKERS', ['RAKES 14', 'PATTERNS: ONE A DAY,', 'NEVER THE SAME', 'SOMEBODY CHECKS.'], x1 + 0.03, 1.5, z0 + 0.9, 0.8, 0.82, 'X');
  lamp(s, 'bulb', x0 + 2.5, 2.4, SHED.z, { K: 3200, power: 0.3, clip: [x0, 0, z0, x1 + 1, 2.8, z1] });
  s.interact({ x: x1 + 0.6, y: 1.4, z: z0 + 0.9, radius: 1.4, prompt: 'Read the rakers\' slate', onUse: (gm) => say(gm, 'The rakers\' shed', ['RAKES 14 · PATTERNS: ONE A DAY, NEVER THE SAME · SOMEBODY CHECKS.']) });
  s.interact({ x: x1 + 0.7, y: 1.2, z: SHED.z + 0.6, radius: 1.6, priority: 0.3, prompt: (gm) => ctx.rakePrompt(gm), onUse: (gm) => ctx.rake(gm) });
}

// the bench-sitter's bench by the path, facing the hall
function bench(ctx) {
  const { s } = ctx, g = s.g, x = 74, z = 8.4;
  prop(s, 'bench', x, 0, z, PI, { w: 1.8 });
  s.spot('sit', x + 0.4, 0.45, z - 0.1, PI, { tags: ['hush', 'wood', 'listen', 'read'] });
  s.detail(() => { g.mat('slate', C.slate); g.box(x - 0.5, 0.46, z - 0.1, x - 0.25, 0.47, z + 0.08); });
  s.interact({ x, y: 1.0, z: z - 0.9, radius: 1.6, prompt: (gm) => (within(hours(gm), 6, 12) ? 'Look at the person on the bench' : 'Look at the bench'),
    onUse: (gm) => say(gm, 'The bench', [within(hours(gm), 6, 12) ? W.bench : 'The bench is empty but for a slate left on the seat: NOT ASLEEP. LISTENING. Whoever writes it sits here all morning and takes it home at noon.']) });
}

// the block court's ring of chairs (Thursdays at seven, by slate)
function court(ctx) {
  const { s } = ctx, g = s.g, cx = 42, cz = 13, R = 3.2;
  s.deco(() => {
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * PI * 2, x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R;
      g.at(x, 0, z, Math.atan2(cx - x, cz - z)); g.mat('wood', '#6a5440'); g.box(-0.2, 0.42, -0.2, 0.2, 0.46, 0.2); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.box(sx * 0.17 - 0.015, 0, sz * 0.17 - 0.015, sx * 0.17 + 0.015, 0.42, sz * 0.17 + 0.015); g.box(-0.2, 0.46, -0.22, 0.2, 0.9, -0.19); g.pop();
    }
  });
  for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R; s.spot('sit', x, 0.45, z, Math.atan2(cx - x, cz - z), { tags: ['hush', 'court', 'slate'] }); }
  s.interact({ x: cx, y: 1.0, z: cz - R - 0.8, radius: 2.0, prompt: (gm) => (dayName(gm) === 'Thursday' && within(hours(gm), 19, 21) ? 'Watch the block court' : 'Look at the ring of chairs'),
    onUse: (gm) => say(gm, 'The block court', [dayName(gm) === 'Thursday' && within(hours(gm), 19, 21) ? W.court : 'Fourteen chairs in a ring under the birches. A slate on the nearest: BLOCK COURT THURSDAYS 19:00. BRING YOUR OWN CHALK.']) });
  s.path([[cx, cz - R - 1], [40, 0]], { width: 1.2 });
}

// three decks of flats looking in from galleries faced in felt, along the back of the wood; flats over the Arcade too
function galleries(ctx) {
  const { s } = ctx, g = s.g, r = new Rng(12199), xa = 0.3, xb = WOOD.x1 - 0.3;
  wall(s, xa, HU.z1, xb, HU.z1, 0, HU.h, { tint: C.wash, t: 0.2 });
  for (let k = 0; k < 4; k++) {
    const y = GAL.decks[k];
    if (k > 0) {
      floor(s, xa + (k === 2 ? 0 : 6.6), GAL.z, xb - (k === 2 ? 6.6 : 0), HU.z1, y, 'planks', '#7a6a52', { level: k });
      s.structure(() => { g.mat('felt', k % 2 ? C.felt : '#555a70'); g.box(xa, y - 0.55, GAL.z - 0.05, xb, y + 0.95, GAL.z + 0.06, { faces: 'zyY' }); g.mat('felt', C.lichen); g.box(xa, y - 0.55, GAL.z - 0.07, xb, y - 0.45, GAL.z - 0.05, { faces: 'z' }); }, k);
      s.solid(xa, y, GAL.z - 0.05, xb, y + 0.95, GAL.z + 0.06);
    }
    // flat fronts at z = GAL.back: doors and pale windows
    s.deco(() => {
      for (let x = xa + 2; x < xb - 2; x += 5.2) {
        const lit = r.chance(0.45);
        g.mat('wood', r.pick(['#5f5044', '#4a4f6b', '#55624c', '#6b7466'])); g.box(x - 0.45, y, GAL.back - 0.08, x + 0.45, y + 2.1, GAL.back);
        g.mat('diffuser', lit ? '#efe2c4' : '#9aa49c', { emissive: lit ? 0.9 : 0.15 }); g.box(x + 1.0, y + 0.9, GAL.back - 0.05, x + 2.6, y + 2.2, GAL.back);
      }
      if (k > 0) { g.mat('wood', '#5f5044'); g.box(xa, y + 3.2, GAL.back - 0.02, xb, y + 3.5, HU.z1); }
    }, k);
    if (k > 0) wall(s, xa, GAL.back, xb, GAL.back, y, 3.4, { tint: C.wash, t: 0.12, skirt: false, level: k, noCollide: true });
  }
  wall(s, xa, GAL.back, xb, GAL.back, 0, 3.4, { tint: C.wash, t: 0.12, skirt: false });
  for (let k = 1; k <= 3; k++) {
    const left = k % 2 === 1;
    stairs(s, left ? xa + 0.3 : xb - 0.3, GAL.decks[k - 1], 23.6, left ? 'X' : 'x', 4, 6.2, 1.2, { mat: 'wood', tint: '#6a5440' });
  }
  for (let k = 1; k <= 3; k++) for (let x = 20; x < xb; x += 40) lamp(s, 'sconce', x + k * 6, GAL.decks[k] + 2.5, GAL.back - 0.1, { face: 'z', K: 3000, power: 0.25, clip: [x - 20, GAL.decks[k], GAL.z, x + 34, GAL.decks[k] + 3.6, HU.z1], level: k });
  // the flats over the Arcade, looking in: pale windows in a felt-faced wall
  s.structure(() => {
    g.mat('felt', '#555a70'); g.box(ARC.x0, ARC.h, ARC.col - 0.25, WOOD.x1, HU.h, ARC.col, { faces: 'Z' });
    for (let k = 1; k < 4; k++) { g.mat('felt', C.lichen); g.box(ARC.x0, GAL.decks[k] - 0.1, ARC.col, WOOD.x1, GAL.decks[k] + 0.06, ARC.col + 0.08, { faces: 'ZyY' }); }
  });
  s.deco(() => { for (let k = 1; k < 4; k++) for (let x = 3; x < WOOD.x1 - 2; x += 4.4) { const lit = r.chance(0.4); g.mat('diffuser', lit ? '#efe2c4' : '#8e9890', { emissive: lit ? 0.8 : 0.1 }); g.box(x, GAL.decks[k] + 1.0, ARC.col, x + 1.6, GAL.decks[k] + 2.4, ARC.col + 0.03); } });
  for (let k = 1; k <= 3; k++) for (let x = 12; x < xb; x += 9) s.spot('stand', x + r.f(-1, 1), GAL.decks[k], GAL.z + 0.6, PI, { tags: ['hush', 'gallery', 'listen'] });
  for (let k = 0; k <= 3; k++) s.path([[xa + 1, 23.6], [xb - 1, 23.6]], { width: 1.2, y: GAL.decks[k] });
  s.path([[30, 23.6], [32, 19], [40, 0]], { width: 1.2 });
}
