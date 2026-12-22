// Squall's court middles, continued: the tally board and the cold plunge (content/drums/squall.md, section 5).
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';
import { SQ, timer, regionId, pick, rngOf, found, custom, subtitle, persist, bump, moverAt, within, n0 } from './lots_centre_kit.js';
import { note } from '../../city/lots.js';
import { LEAGUE, BOARD_LOOK, CUPS_LINES, VOTE, VOTE_NOTE, PLUNGE_LOOK, PLUNGE_ELDER, PLUNGE_COUNT, PLUNGE_OUT, RACE_NAMES } from './middles_squall_words.js';
import { PROPS } from './lots_centre_props.js';

// ------------------------------------------------------------------------------------------------ the tally board
// A lit board 4 m tall on a plinth of slates, facing -z. Four faces by seed: the Low Decks League, DAYS TO DRAW DAY,
// the vote (and on vote day CAST SO FAR TODAY), the block's figures. In a Quays court before dawn it shows the night.
export async function tallyboard(s, c) {
  const TM = timer(c.tick, s), { g, info, game, CX, CZ, CLIP } = c, rid = regionId(info), h = game.clock ? game.clock.hours : 13, day = game.clock ? game.clock.day : 1;
  const BW = 3.4, x0 = CX - BW / 2, x1 = CX + BW / 2, z = CZ;
  // the plinth: slates stacked in courses, each a little off the last
  const r = rngOf(info.seed >>> 0, 95);
  for (let k = 0; k < 9; k++) { const dx = r.f(-0.06, 0.06), dz = r.f(-0.05, 0.05); g.mat('stone', k % 2 ? SQ.slate : '#3e4c54'); g.box(x0 - 0.2 + dx, k * 0.1, z - 0.5 + dz, x1 + 0.2 + dx, k * 0.1 + 0.095, z + 0.5 + dz, { bevel: 0.008 }); }
  s.flush({ tier: 's', cast: true }); s.solid(x0 - 0.25, 0, z - 0.55, x1 + 0.25, 0.9, z + 0.55, { surf: 'stone' });
  // posts, the board's case in deep water, a hood with the lamp, a ladder hooked on the back
  g.mat('paint', SQ.deep); for (const x of [x0 - 0.06, x1 + 0.06]) g.box(x - 0.08, 0.9, z - 0.12, x + 0.08, 4.1, z + 0.12, { bevel: 0.01 });
  g.box(x0, 1.15, z - 0.1, x1, 3.85, z + 0.1);
  g.mat('paint', SQ.harbour); g.box(x0 - 0.2, 3.85, z - 0.7, x1 + 0.2, 4.05, z + 0.2, { bevel: 0.015 });
  g.mat('diffuser', '#f6fbff', { emissive: 2.6, lamp: true }); g.box(x0, 3.84, z - 0.65, x1, 3.85, z - 0.15, { faces: 'y' });
  g.mat('wood', SQ.rope); for (const x of [CX + 0.9, CX + 1.35]) g.box(x - 0.025, 0.9, z + 0.14, x + 0.025, 3.7, z + 0.19); for (let y = 1.2; y < 3.6; y += 0.3) g.box(CX + 0.9, y, z + 0.15, CX + 1.35, y + 0.03, z + 0.18);
  s.flush({ tier: 's', cast: true });
  s.light({ at: [x0 + 0.2, 3.7, z - 0.5], to: [x1 - 0.2, 3.7, z - 0.5], type: 'tube', color: '#f4fbff', power: 2.6, range: 5, radius: 0.5, clip: CLIP, lamp: true });
  await c.tick();
  // the face
  const faces = ['league', 'draw', 'vote', 'block'];
  let face = faces[(info.seed >>> 7) % 4];
  if (day === 2 && (rid === 'shore' || rid === 'calms' || (info.seed >>> 3) % 2 === 0)) face = 'vote';
  if (rid === 'quays' && within(h, 4, 5.5)) face = 'cups';
  const vt = VOTE[rid] || VOTE.rows, turnout = rid === 'quays' ? 91 : rid === 'rows' ? 97 : 93 + ((info.seed >>> 4) % 5);
  const people = Math.round(info.people || 3000), born = 18 + ((info.seed >>> 5) % 30), died = 14 + ((info.seed >>> 9) % 26), lifts = 40 + ((info.seed >>> 11) % 300);
  const dd = Math.max(39, 41 - Math.max(0, day - 1));
  const cast = Math.round(people * 0.9 * Math.max(0, Math.min(1, (h - 8) / 12)));
  let title, lines, said;
  if (face === 'league') {
    const tm = LEAGUE[(info.seed >>> 3) % LEAGUE.length].slice(), pts = tm.map((t, i) => 22 - i * 3 - ((info.seed >>> (i + 2)) % 3));
    title = 'LOW DECKS LEAGUE'; lines = tm.map((t, i) => t + '|' + pts[i]);
    said = 'The Low Decks League, by points: ' + tm.map((t, i) => t + ' ' + pts[i]).join(', ') + '. Thursday: ' + tm[0] + ' at home.';
  } else if (face === 'draw') {
    title = 'DAYS TO DRAW DAY  ' + dd; lines = ['entries this block|' + n0(people * 1.7), 'won since the first draw|' + (61 + ((info.seed >>> 5) % 9)), 'entries close|the Register', 'good luck|everybody'];
    said = 'DAYS TO DRAW DAY: ' + dd + '. The block has ' + n0(people * 1.7) + ' entries in. Somebody has chalked GOOD LUCK under it, and somebody else has chalked YOU TOO.';
  } else if (face === 'vote') {
    title = day === 2 ? 'THE SWELL VOTE · TODAY' : 'THE SWELL VOTE';
    lines = ['last year · keep|' + vt[0], 'last year · flat|' + vt[1], 'turnout|' + turnout].concat(day === 2 ? ['cast so far today|' + n0(cast)] : ['next vote|Tuesday']);
    said = 'Last year: keep ' + vt[0] + ', flat ' + vt[1] + ', turnout ' + turnout + '. ' + VOTE_NOTE[rid] + (day === 2 ? ' Today it reads CAST SO FAR TODAY ' + n0(cast) + ', and it turns over while you watch.' : '');
  } else if (face === 'block') {
    title = String(info.name).toUpperCase(); lines = ['people|' + n0(people), 'born this year|' + born, 'died this year|' + died, 'lift days without a stop|' + lifts];
    said = info.name + ': ' + n0(people) + ' people; born this year ' + born + ', died ' + died + '. Lift days without a stop: ' + lifts + ', and a cheer every hundred.';
  } else {
    title = 'THE NIGHT'; lines = ['lettuce cut|5.6 T', 'cups poured so far|2,214,000', 'crews on|' + n0(people * 0.4), 'Mill sitting|06:30'];
    said = CUPS_LINES.join(' ');
  }
  sign(s, { kind: 'board', title, lines, palette: [SQ.deep, SQ.salt, SQ.yellow] }, CX, 2.5, z - 0.11, { face: 'z', w: BW - 0.2, h: 2.5, glow: 1.0 });
  sign(s, { kind: 'plate', text: 'A FIGURE EVERY DAY FOR 401 YEARS', sub: info.name }, CX, 0.6, z - 0.56, { face: 'z', w: 1.4, h: 0.18 });
  // the figure that turns: a flap at the bottom right of the board, over and back, with a clunk and a little applause
  const fx = x1 - 0.5, fy = 1.45, fz = z - 0.125;
  const flapA = moverAt(s, fx, fy, fz, 0, (G) => { G.mat('paint', SQ.salt, { emissive: 0.5 }); G.box(-0.28, -0.18, -0.01, 0.28, 0.18, 0.0); G.mat('paint', SQ.deep); G.box(-0.28, -0.004, -0.012, 0.28, 0.004, -0.009); }, { radius: 0.6 });
  const flapB = moverAt(s, fx, fy, fz, 0, (G) => { G.mat('paint', SQ.yellow, { emissive: 0.6 }); G.box(-0.28, -0.18, -0.01, 0.28, 0.18, 0.0); G.mat('paint', SQ.deep); G.box(-0.28, -0.004, -0.012, 0.28, 0.004, -0.009); }, { radius: 0.6, hidden: true });
  let wait = 20 + r.f(0, 20), up = false;
  s.every((dt, gm) => {
    wait -= dt; if (wait > 0) return; wait = 35 + Math.random() * 30; up = !up;
    if (flapA) flapA.hide(up); if (flapB) flapB.hide(!up);
    if (gm && gm.sfxAt) { gm.sfxAt('clunk', s.frame, fx, fy, fz, { vol: 0.5 }); gm.sfxAt('applause', s.frame, CX, 1.2, z - 2.5, { vol: 0.25 }); }
  });
  // people under it with cups, two benches, a reader
  for (const dx of [-1.4, 1.4]) { s.spot('chat', CX + dx, 0, z - 2.2, Math.PI, { tags: ['court', 'cups'] }); s.spot('chat', CX + dx + 0.6, 0, z - 2.7, Math.PI * 0.8, { tags: ['court', 'cups'] }); }
  s.spot('stand', CX, 0, z - 1.4, Math.PI, { tags: ['court', 'read'] });
  for (const dx of [-2.4, 2.4]) bench(s, CX + dx, z - 3.6, Math.PI, { tags: ['court', 'board'], w: 1.8 });
  s.loop('murmur', CX, 1.2, z - 2.4, { vol: 0.2, radius: 10, param: 0.3 });
  s.interact({ x: CX, y: 1.6, z: z - 1.2, radius: 2.4, prompt: 'Read the tally board', onUse: async (gm) => {
    await c.say('The tally board', [pick(info.seed, 96, BOARD_LOOK), said])(gm);
    if (face === 'cups') found(gm, 'squall-cups-poured');
    if (gm.sfxAt) gm.sfxAt('chalk', s.frame, CX + 1.1, 2.0, z + 0.2, { vol: 0.3 });
  } });
  TM.log('tallyboard', { region: rid, cell: info.key, face });
  void prop; void custom; void note; void subtitle; void persist; void bump; void PROPS;
}

// ------------------------------------------------------------------------------------------------ the cold plunge
// A pool 8 by 4 m and 1.2 m deep, kept cold from the moat supply, raised in a tiled tank (the court's floor is solid
// underfoot) with steps up both ends, a rail, a bench of robes and a tall cold lamp with a thermometer.
export async function plunge(s, c) {
  const TM = timer(c.tick, s), { g, info, game, CX, CZ, CLIP, R2 } = c, rid = regionId(info), h = game.clock ? game.clock.hours : 13;
  const PL = Math.min(8, R2[2] - R2[0] - 4.2), PW = 4, x0 = CX - PL / 2, x1 = CX + PL / 2, z0 = CZ - PW / 2, z1 = CZ + PW / 2;
  const TOPY = 1.32, WY = 1.22, BOT = 0.02;
  // the tank: sea-glass inside, slate outside, a broad slate kerb to sit on
  g.mat('stone', SQ.slate); g.box(x0 - 0.3, 0, z0 - 0.3, x1 + 0.3, TOPY - 0.06, z0, { bevel: 0.01 }); g.box(x0 - 0.3, 0, z1, x1 + 0.3, TOPY - 0.06, z1 + 0.3, { bevel: 0.01 });
  g.box(x0 - 0.3, 0, z0, x0, TOPY - 0.06, z1, { bevel: 0.01 }); g.box(x1, 0, z0, x1 + 0.3, TOPY - 0.06, z1, { bevel: 0.01 });
  g.mat('stone', '#5d6d76'); g.box(x0 - 0.36, TOPY - 0.06, z0 - 0.36, x1 + 0.36, TOPY, z1 + 0.36, { bevel: 0.015 });
  g.mat('tile', SQ.glass); g.box(x0, BOT, z0, x0 + 0.01, WY, z1, { faces: 'X' }); g.box(x1 - 0.01, BOT, z0, x1, WY, z1, { faces: 'x' }); g.box(x0, BOT, z0, x1, WY, z0 + 0.01, { faces: 'Z' }); g.box(x0, BOT, z1 - 0.01, x1, WY, z1, { faces: 'z' });
  g.mat('tile', '#bfe3e6'); g.box(x0, BOT - 0.02, z0, x1, BOT, z1, { faces: 'Y' });
  s.flush({ tier: 's', cast: true });
  g.mat('glaze', '#8fd0d8', { rough: -0.45 }); for (let i = 0; i < 2; i++) { const a = x0 + (x1 - x0) * i / 2, b = x0 + (x1 - x0) * (i + 1) / 2; g.quad([a, WY, z1], [b, WY, z1], [b, WY, z0], [a, WY, z0]); }
  s.flush({ tier: 's', cast: false });
  s.solid(x0 - 0.36, 0, z0 - 0.36, x1 + 0.36, TOPY, z1 + 0.36, { surf: 'stone' });
  // steps up at the -x end, a rail down into the water
  for (let k = 0; k < 4; k++) { g.mat('stone', k % 2 ? SQ.slate : '#5d6d76'); g.box(x0 - 0.36 - (4 - k) * 0.33, 0, CZ - 0.7, x0 - 0.36, (k + 1) * 0.33, CZ + 0.7, { bevel: 0.01 }); s.solid(x0 - 0.36 - (4 - k) * 0.33, 0, CZ - 0.7, x0 - 0.36, (k + 1) * 0.33, CZ + 0.7, { surf: 'stone' }); }
  g.mat('brushed', '#d8dcd8', { rough: -0.2 }); for (const dz of [-0.6, 0.6]) g.tube([[x0 - 1.4, 1.0, CZ + dz], [x0 - 0.3, 2.2, CZ + dz], [x0 + 0.3, 2.2, CZ + dz], [x0 + 0.5, BOT + 0.2, CZ + dz]], 0.024, { segs: 6 });
  s.flush({ tier: 's', cast: true });
  await c.tick();
  // the bench of robes along the +z side, the tall cold lamp with its thermometer at the +x end
  bench(s, CX, z1 + 1.3, Math.PI, { tags: ['court', 'robe'], w: 3.2 });
  g.mat('brushed', SQ.zinc); g.box(CX - 1.7, 1.62, z1 + 1.5, CX + 1.7, 1.66, z1 + 1.54); for (const dx of [-1.7, 1.7]) g.box(CX + dx - 0.02, 0, z1 + 1.5, CX + dx + 0.02, 1.66, z1 + 1.54); s.flush({ tier: 's' });
  for (let i = 0; i < 5; i++) prop(s, 'squall.robe', CX - 1.4 + i * 0.7, 0, z1 + 1.55, Math.PI, { col: [SQ.fog, SQ.salt, SQ.glass, SQ.coral, SQ.fog][(i + (info.seed >>> 2)) % 5] }, { noCollide: true });
  const lx = x1 + 1.0, lz = z0 - 0.2;
  g.mat('paint', SQ.salt); g.tube([[lx, 0, lz], [lx, 4.6, lz]], [0.07, 0.05], { segs: 8 });
  g.mat('paint', SQ.harbour); g.lathe(lx, lz, [[0.5, 4.5], [0.12, 4.75], [0, 4.78]], { segs: 12 });
  g.mat('diffuser', '#dff4ff', { emissive: 5, lamp: true }); g.lathe(lx, lz, [[0.42, 4.5], [0, 4.46]], { segs: 12, capBottom: false, capTop: false });
  g.mat('paint', SQ.salt); g.box(lx - 0.16, 1.3, lz - 0.09, lx + 0.16, 1.9, lz - 0.06); g.mat('glaze', SQ.coral); g.box(lx - 0.015, 1.36, lz - 0.095, lx + 0.015, 1.36 + 0.03 * (9 + (info.seed >>> 3) % 4), lz - 0.09);
  s.flush({ tier: 's', cast: true }); s.solid(lx - 0.08, 0, lz - 0.08, lx + 0.08, 4.6, lz + 0.08);
  s.light({ at: [lx, 4.3, lz], color: '#dff0ff', power: 9, range: 9, clip: CLIP, lamp: true });
  // the slate: the rule, the water today, and the block's bravest this week
  const r = rngOf(info.seed >>> 0, 97), temp = 9 + (info.seed >>> 3) % 4;
  const brave = [0, 1, 2].map((i) => [RACE_NAMES[(r.i(0, 99) + i * 3) % RACE_NAMES.length], r.i(61, 94), r.i(30, 140)]);
  sign(s, { kind: 'chalk', title: 'THIRTY SECONDS IS PLENTY', lines: ['ninety is showing off', 'the water today ' + temp + '°'].concat(brave.map((b) => b[0] + ', ' + b[1] + ' · ' + b[2] + ' s')) }, x0 - 1.8, 1.2, CZ - 1.4, { face: 'z', w: 1.0, h: 1.3 });
  g.mat('wood', '#6d5a44'); for (const dx of [-0.4, 0.4]) g.box(x0 - 1.8 + dx - 0.03, 0, CZ - 1.36, x0 - 1.8 + dx + 0.03, 1.9, CZ - 1.3); s.flush({ tier: 's' });
  // elders in and out all morning
  const morning = h >= 6 && h < 12.5;
  for (let k = 0; k < (morning ? 4 : 1); k++) s.spot('bath', x0 + 1.4 + k * 1.6, WY - 0.5, k % 2 ? z1 - 0.3 : z0 + 0.3, k % 2 ? Math.PI : 0, { tags: ['court', 'plunge'] });
  for (let k = 0; k < 2; k++) s.spot('stand', CX - 0.8 + k * 1.6, 0, z1 + 0.75, Math.PI, { tags: ['court', 'robe'] });
  s.loop('water-lap', CX, 1.2, CZ, { vol: 0.2, radius: 8 });
  // taking the plunge, counted in real seconds
  const key = 'squall-plunge:' + info.key; let inn = null, rise = null;
  const sitIn = (gm) => { const pl = gm.player; if (pl.seat) pl.stand(); const seat = { x: CX - PL / 2 + 1.0, y: WY - 0.08, z: CZ, eye: 0.22, lot: key }; pl.sit(seat); pl.yaw = Math.PI / 2; pl.pitch = -0.05; return seat; };
  const out = (gm) => {
    const t = inn ? inn.t : 0; inn = null; const pl = gm.player;
    const seat = { x: x0 - 0.7, y: 1.32, z: CZ, eye: 0.6, lot: key + ':out' }; pl.sit(seat); rise = { seat, t: 0 };
    subtitle(gm, pick(Date.now() & 0xffff, 98, PLUNGE_OUT), 6);
    const sec = Math.round(t), best = (gm.flags.sq_plunge || 0); if (sec > best) gm.flags.sq_plunge = sec;
    note(gm, sec + ' seconds in the cold plunge' + (sec >= 90 ? ', showing off.' : sec >= 30 ? '. That is plenty.' : '.'), 'gain'); persist(gm);
  };
  s.every((dt, gm) => {
    if (inn && gm) {
      const pl = gm.player; if (!pl.seat || pl.seat.lot !== key) { inn = null; return; }
      const before = Math.floor(inn.t); inn.t += dt; const now = Math.floor(inn.t);
      pl.seat.eye = 0.22 + Math.sin(inn.t * 2.2) * 0.012;
      if (now !== before && PLUNGE_COUNT[now]) subtitle(gm, PLUNGE_COUNT[now], 4);
    }
    if (rise) { rise.t += dt; const k = Math.min(1, rise.t / 3.5); rise.seat.eye = 0.6 + 0.52 * k * k * (3 - 2 * k); if (k >= 1 && gm) { rise = null; const pl = gm.player; pl.stand(); if (pl.place) pl.place(s.frame, x0 - 1.9, 0, CZ, pl.yaw, 0); } }
  });
  s.interact({ x: x0 - 1.2, y: 1.2, z: CZ + 0.9, radius: 1.8, prompt: 'Take the plunge', enabled: () => !inn && !rise, onUse: async (gm) => {
    await c.say('The cold plunge', [pick(info.seed, 99, PLUNGE_LOOK), 'An elder on the kerb: "' + pick(Date.now() & 0xff, 100, PLUNGE_ELDER) + '"'])(gm);
    sitIn(gm); inn = { t: 0 };
    if (gm.sfxAt) { gm.sfxAt('splash', s.frame, x0 + 1, WY, CZ, { vol: 0.5 }); gm.sfxAt('whoosh', s.frame, x0 + 1, WY + 0.2, CZ, { vol: 0.3 }); gm.sfxAt('laugh', s.frame, CX, 1.2, z1 + 1.2, { vol: 0.2 }); }
    subtitle(gm, 'In. The cold takes your breath and gives it back short. Count.', 4);
    bump(gm, 'sq_plunges');
  } });
  s.interact({ radius: 1.4, priority: 0.9, prompt: 'Get out', wide: true, enabled: () => !!inn, pos: (gm) => { const pl = gm.player; return pl.seat ? [pl.seat.x - 0.6, WY + 0.3, pl.seat.z] : null; }, onUse: (gm) => out(gm) });
  s.interact({ x: x0 - 1.8, y: 1.2, z: CZ - 1.9, radius: 1.3, priority: -0.1, prompt: 'Read the slate', onUse: c.say('The cold plunge', ['THIRTY SECONDS IS PLENTY · ninety is showing off. The water today, ' + temp + ' degrees.', 'The bravest this week: ' + brave.map((b) => b[0] + ', ' + b[1] + ', ' + b[2] + ' seconds').join('; ') + '.' + (game.flags && game.flags.sq_plunge ? ' Yours: ' + game.flags.sq_plunge + '.' : '')]) });
  s.onDispose && s.onDispose(() => { const pl = game.player; if (pl && pl.seat && String(pl.seat.lot).indexOf(key) === 0) pl.stand(); });
  TM.log('plunge', { region: rid, cell: info.key });
  void found;
}
