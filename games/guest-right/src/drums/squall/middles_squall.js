// Squall's court middles (content/drums/squall.md, section 5): the ripple tank, the tally board, the cold plunge.
// Everything that stands is inside the inner walkway ring (c.R2). Drawn in court (frame) coordinates.
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { SQ, timer, regionId, pick, rngOf, found, custom, subtitle, persist, moverAt } from './lots_centre_kit.js';
import { note } from '../../city/lots.js';
import { drawArc } from './lots_centre_parts.js';
import { tallyboard, plunge } from './middles_squall_more.js';
import { RIPPLE_LOOK, RIPPLE_WARDEN, RIPPLE_RACE, RACE_NAMES, RACE_NOTES } from './middles_squall_words.js';

// ------------------------------------------------------------------------------------------------ the ripple tank
// A round tank 6 m across and 0.3 m deep with a knee-high rim, a paddle on a crank at one side, a chalk line across the
// floor. Crank it and three crests leave the paddle half a metre apart and cross the tank at this block's ripple speed.
registerMiddle('ripple', async (s, c) => {
  const TM = timer(c.tick, s), { g, info, game, CX, CZ, CLIP, R2 } = c, rid = regionId(info);
  const R = Math.min(3.0, (Math.min(R2[2] - R2[0], R2[3] - R2[1]) - 3.6) / 2), RIM = 0.46, WY = 0.34;
  const v = Math.sqrt(9.81 * (info.g || 0.7) / 12.57), vRim = Math.sqrt(9.81 / 12.57);
  // the sand ring and the chalk line
  g.mat('soil', '#d8c8a0'); g.lathe(CX, CZ, [[R + 1.3, 0.012], [R + 0.05, 0.02]], { segs: 32, capBottom: false, capTop: false });
  g.mat('stone', SQ.slate); g.lathe(CX, CZ, [[R + 1.38, 0.0], [R + 1.38, 0.016], [R + 1.3, 0.016]], { segs: 32, capBottom: false, capTop: false });
  s.flush({ tier: 's' });
  // the tank: a rim of sea-glass tile with a slate cap, a pale floor, the water a hand below the cap
  g.mat('tile', SQ.glass); g.lathe(CX, CZ, [[R + 0.18, 0], [R + 0.18, RIM - 0.04], [R + 0.22, RIM - 0.02]], { segs: 36, capBottom: false, capTop: false });
  g.mat('stone', SQ.slate); g.lathe(CX, CZ, [[R + 0.24, RIM - 0.04], [R + 0.24, RIM], [R - 0.02, RIM + 0.005], [R - 0.02, RIM - 0.06]], { segs: 36, capBottom: false, capTop: false });
  g.mat('tile', SQ.salt); g.lathe(CX, CZ, [[R, RIM - 0.06], [R, 0.06], [0, 0.04]], { segs: 36, capBottom: false, capTop: false });
  s.flush({ tier: 's', cast: true });
  g.mat('glaze', '#6fb8c2', { rough: -0.45 }); g.lathe(CX, CZ, [[R - 0.005, WY], [0, WY]], { segs: 36, capBottom: false, capTop: false });
  g.mat('paint', SQ.chalk, { emissive: 0.1 }); g.box(CX - R + 0.1, 0.061, CZ - 0.02, CX + R - 0.1, 0.065, CZ + 0.02, { faces: 'Y' });
  g.box(CX + R + 0.3, 0.022, CZ - 0.03, CX + R + 1.25, 0.026, CZ + 0.03, { faces: 'Y' });
  s.flush({ tier: 's', cast: false });
  s.solid(CX - R - 0.24, 0, CZ - R - 0.24, CX + R + 0.24, RIM, CZ + R + 0.24);
  await c.tick();
  // the crank and paddle at the -x side, the paddle a slate blade in the water
  const px = CX - R + 0.35;
  g.mat('paint', SQ.harbour); g.box(CX - R - 0.65, 0, CZ - 0.9, CX - R - 0.45, 1.05, CZ - 0.7, { bevel: 0.01 }); g.box(CX - R - 0.65, 0, CZ + 0.7, CX - R - 0.45, 1.05, CZ + 0.9, { bevel: 0.01 });
  g.mat('brushed', SQ.zinc); g.tube([[CX - R - 0.55, 0.95, CZ - 0.8], [CX - R - 0.55, 0.95, CZ + 0.8]], 0.025, { segs: 6 });
  g.mat('paint', SQ.coral); { const wp = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2; wp.push([CX - R - 0.55 + Math.cos(a) * 0.24, 0.95 + Math.sin(a) * 0.24, CZ + 0.86]); } g.tube(wp, 0.025, { segs: 5 }); g.tube([[CX - R - 0.55, 0.95, CZ + 0.86], [CX - R - 0.55 + 0.24, 0.95, CZ + 0.86], [CX - R - 0.55 + 0.24, 0.95, CZ + 1.02]], 0.02, { segs: 5 }); }
  s.flush({ tier: 's', cast: true });
  const paddle = moverAt(s, px, WY, CZ, 0, (G) => { G.mat('stone', SQ.slate); G.box(-0.03, -0.18, -0.75, 0.03, 0.12, 0.75, { bevel: 0.01 }); G.mat('brushed', SQ.zinc); G.tube([[0, 0.12, 0], [-0.9, 0.62, 0]], 0.02, { segs: 5 }); }, { radius: 1.2 });
  // the crests: arcs drawn at radii half a metre apart, scaled in between; ten of them, any three alive at once
  const arcs = [];
  for (let k = 1; k <= Math.ceil(2 * R / 0.5); k++) { const rad = k * 0.5, m = moverAt(s, px, WY + 0.05, CZ, 0, (G) => drawArc(G, rad, CX - px, 0, R, { glow: 0.9 }), { radius: rad + 0.5, hidden: true }); arcs.push(m); }
  // the warden's coral high chair and a pole with a yellow and coral pennant, to find the tank from across the court
  const wx = CX + R * 0.72, wz = CZ - R * 0.72 - 0.9;
  g.mat('paint', SQ.coral); for (const dx of [-0.28, 0.28]) for (const dz of [-0.28, 0.28]) g.box(wx + dx - 0.035, 0, wz + dz - 0.035, wx + dx + 0.035, 1.6, wz + dz + 0.035);
  g.box(wx - 0.32, 1.6, wz - 0.32, wx + 0.32, 1.66, wz + 0.32); g.box(wx - 0.32, 1.66, wz - 0.32, wx + 0.32, 2.2, wz - 0.27);
  for (let k = 1; k < 5; k++) g.box(wx - 0.3, k * 0.32, wz + 0.29, wx + 0.3, k * 0.32 + 0.04, wz + 0.33);
  g.mat('paint', SQ.salt); g.tube([[wx - 0.3, 2.2, wz - 0.3], [wx - 0.3, 4.6, wz - 0.3]], 0.03, { segs: 6 });
  g.mat('weave', SQ.yellow); g.prism([[wx - 0.3, wz - 0.3], [wx + 0.6, wz - 0.3], [wx + 0.6, wz - 0.29], [wx - 0.3, wz - 0.29]], 4.15, 4.55);
  g.mat('weave', SQ.coral); g.prism([[wx - 0.3, wz - 0.29], [wx + 0.6, wz - 0.29], [wx + 0.6, wz - 0.28], [wx - 0.3, wz - 0.28]], 4.15, 4.35);
  s.flush({ tier: 's', cast: true }); s.solid(wx - 0.33, 0, wz - 0.33, wx + 0.33, 2.2, wz + 0.33);
  s.spot('sit', wx, 1.66, wz - 0.05, Math.PI, { tags: ['court', 'warden'] });
  // the plate and the race slate (the block's own fastest, by seed)
  const rr = rngOf(info.seed >>> 0, 91), who = [0, 1, 2].map((i) => [RACE_NAMES[(rr.i(0, 99) + i * 5) % RACE_NAMES.length], rr.i(5, 12), RACE_NOTES[rr.i(0, RACE_NOTES.length - 1)]]);
  sign(s, { kind: 'plate', text: 'RIPPLES HERE ' + v.toFixed(2) + ' M A SECOND', sub: 'on the lake a crest goes 3.95 · at the rim this one would do ' + vRim.toFixed(2) }, CX - R - 0.55, 1.18, CZ - 0.92, { face: 'z', w: 1.1, h: 0.22 });
  sign(s, { kind: 'chalk', title: 'Beat the ripple', lines: who.map((x) => x[0] + ', ' + x[1] + ' · ' + x[2]).concat([info.name + ' record: the ripple, every time']) }, wx + 0.9, 1.3, wz, { face: 'z', w: 1.0, h: 1.2 });
  g.mat('wood', '#6d5a44'); for (const dx of [-0.38, 0.38]) g.box(wx + 0.9 + dx - 0.03, 0, wz + 0.02, wx + 0.9 + dx + 0.03, 1.95, wz + 0.08); s.flush({ tier: 's' });
  s.light({ at: [CX, 3.2, CZ], color: '#eaf6f4', power: 5, range: 7.5, clip: CLIP, lamp: true });
  // benches on the sand ring's outer edge, children's play round the rim
  for (let k = 0; k < 3; k++) { const a = Math.PI * 0.75 + k * Math.PI / 4; bench(s, CX + Math.sin(a) * (R + 2.0), CZ + Math.cos(a) * (R + 2.0), a, { tags: ['court', 'watch'], w: 1.6 }); }
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; s.spot('play', CX + Math.sin(a) * (R + 0.7), 0, CZ + Math.cos(a) * (R + 0.7), a + Math.PI / 2, { tags: ['court', k % 2 ? 'run' : 'catch'] }); }
  s.loop('water-lap', CX, 0.4, CZ, { vol: 0.25, radius: 9 });
  // cranking: three crests, half a metre apart, at the block's ripple speed; the paddle dips with each
  const crests = []; let crank = 0;
  s.every((dt) => {
    if (crank > 0) { crank -= dt; const d = Math.sin((1.2 - crank) * Math.PI * 2 / 0.4); if (paddle) paddle.at(px + d * 0.06, WY, CZ); } else if (paddle) paddle.at(px, WY, CZ);
    for (const m of arcs) if (m) m.hide(true);
    for (let i = crests.length - 1; i >= 0; i--) {
      const cr = crests[i]; cr.t += dt; const rad = (cr.t - cr.delay) * v; if (rad < 0.25) continue; if (rad > 2 * R - 0.1) { crests.splice(i, 1); continue; }
      const k = Math.max(0, Math.min(arcs.length - 1, Math.round(rad / 0.5) - 1)), m = arcs[k]; if (!m) continue;
      m.hide(false); m.scale(rad / ((k + 1) * 0.5));
    }
  });
  s.interact({ x: CX - R - 0.4, y: 1.0, z: CZ - 0.4, radius: 1.6, prompt: 'Turn the crank', onUse: async (gm) => {
    crank = 1.2; for (let i = 0; i < 3; i++) crests.push({ t: 0, delay: i * 0.5 / v });
    if (gm.sfxAt) { gm.sfxAt('splash', s.frame, px, 0.5, CZ, { vol: 0.35 }); gm.sfxAt('laugh', s.frame, CX + R, 0.9, CZ, { vol: 0.25 }); }
    const t = (2 * R / v).toFixed(0);
    subtitle(gm, pick(Date.now() & 0xffff, 92, RIPPLE_RACE).replace('{v}', v.toFixed(2)).replace('{t}', t), 7);
    custom(gm, 'Beat the ripple');
  } });
  s.interact({ x: CX - R - 0.55, y: 1.2, z: CZ - 1.3, radius: 1.2, priority: -0.1, prompt: 'Read the plate', onUse: c.say('The ripple tank', ['"Ripples here travel ' + v.toFixed(2) + ' m a second. On the lake a crest travels 3.95. At the rim this ripple would do ' + vRim.toFixed(2) + '."', 'Under it, scratched small: half a metre from crest to crest, at ' + (info.g || 0.7).toFixed(2) + ' of a g. The lake is the same sum with bigger numbers.']) });
  s.interact({ x: wx, y: 1.3, z: wz + 0.9, radius: 1.6, prompt: 'Look at the tank', onUse: c.say('The ripple tank', [pick(info.seed, 93, RIPPLE_LOOK), 'The warden, from the coral chair: "' + pick(info.seed, 94, RIPPLE_WARDEN) + '"', 'The race slate: ' + who.map((x) => x[0] + ', ' + x[1] + ', ' + x[2]).join('; ') + '.']) });
  TM.log('ripple', { region: rid, cell: info.key, v: +v.toFixed(2) });
  void found; void note; void persist; void game;
});

// The other two live in their own module (so each file stays short).
registerMiddle('tallyboard', tallyboard);
registerMiddle('plunge', plunge);

export const place = { id: 'squall-middles', name: 'Squall: court middles', order: 2, always: true, build() {} };
