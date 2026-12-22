// Rue's court middles (content/drums/rue.md, section 5): the slate board, the still pool, the skate oval.
// The court's x runs spinward. Everything that stands is inside the inner walkway ring (c.R2); the skate lane is paint,
// and runs out across the ring where the court is wide enough.
import * as THREE from 'three';
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { RUE, boardOf, parGuesses, heavyLight, deckV, timer, regionId, pick, bump, custom, persist } from './lots_centre_kit.js';
import { PETITIONS, ROTAS, BIRTHDAYS, SLATE_LOOK, POOL_RULE, POOL_LOOK, SKATE_LOOK } from './middles_words.js';

// A mesh of its own in court coordinates, for what changes while the player watches.
function mover(s, cx, cy, cz, draw, o = {}) {
  const G = new Geo(new MeshBuf(128, 256)), at = (x, y, z) => [x - cx, y - cy, z - cz];
  draw({ G, box(x0, y0, z0, x1, y1, z1, opt) { const a = at(x0, y0, z0), b = at(x1, y1, z1); G.box(a[0], a[1], a[2], b[0], b[1], b[2], opt); } });
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(s.managed), s.world.mats.opaque), origin = [cx, cy, cz];
  s.world.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: o.radius || 2, far: o.far || 60, caster: false, scope: s });
  s.meshes.push(mesh); if (o.hidden) mesh.userData.hidden = true;
  return { hide(b) { mesh.userData.hidden = !!b; } };
}
const say2 = (c, who, lines) => c.say(who, lines);

// ------------------------------------------------------------------------------------------------ the slate board
// Double-sided, 6 m long and 2 m tall on a fallow frame, under its own lamp, benches round it. The front (-z) carries the
// block's own draw news and the par guesses; the back the petitions with both counts, the rota and the birthdays.
registerMiddle('slateboard', async (s, c) => {
  const TM = timer(c.tick, s), { g, info, game, CX, CZ, CLIP, R2 } = c, rid = regionId(info);
  const LW = Math.min(6, R2[2] - R2[0] - 2.4), H = 2.0, y0 = 0.4, T = 0.14, x0 = CX - LW / 2, x1 = CX + LW / 2;
  // a paved pad, then the frame: two posts, a top rail with the lamp hood, the slate both sides, a chalk ledge both sides
  g.mat('stone', '#cfc8b8'); g.box(x0 - 1.0, 0, CZ - 3.6, x1 + 1.0, 0.02, CZ + 3.6, { faces: 'Y' });
  g.mat('stone', RUE.grey); g.box(x0 - 1.1, 0, CZ - 3.7, x1 + 1.1, 0.018, CZ + 3.7, { faces: 'Y' });
  g.mat('wood', RUE.fallow); for (const x of [x0 - 0.08, x1 + 0.08]) { g.box(x - 0.08, 0, CZ - 0.09, x + 0.08, y0 + H + 0.3, CZ + 0.09, { bevel: 0.012 }); g.box(x - 0.1, 0, CZ - 0.55, x + 0.1, 0.1, CZ + 0.55, { bevel: 0.01 }); }
  g.box(x0 - 0.16, y0 + H + 0.02, CZ - 0.1, x1 + 0.16, y0 + H + 0.14, CZ + 0.1, { bevel: 0.01 }); g.box(x0, y0 - 0.06, CZ - T / 2, x1, y0, CZ + T / 2);
  for (const sg of [-1, 1]) g.box(x0, y0, CZ + sg * T / 2, x1, y0 + 0.05, CZ + sg * (T / 2 + 0.1));
  g.mat('slate', RUE.board); for (const sg of [-1, 1]) g.box(x0, y0, CZ + sg * T / 2 - 0.004, x1, y0 + H, CZ + sg * T / 2 + 0.004);
  g.mat('paint', RUE.black); for (const x of [CX - LW * 0.3, CX + LW * 0.3]) { g.box(x - 0.02, y0 + H + 0.14, CZ - 0.02, x + 0.02, y0 + H + 0.75, CZ + 0.02); }
  g.box(x0 + 0.3, y0 + H + 0.72, CZ - 0.45, x1 - 0.3, y0 + H + 0.82, CZ + 0.45, { bevel: 0.01 });
  g.mat('diffuser', '#fff4dc', { emissive: 3, lamp: true }); g.box(x0 + 0.4, y0 + H + 0.715, CZ - 0.38, x1 - 0.4, y0 + H + 0.72, CZ + 0.38, { faces: 'y' });
  g.mat('paint', RUE.chalk, { emissive: 0.08 }); for (const sg of [-1, 1]) g.box(CX - 0.006, y0 + 0.12, CZ + sg * (T / 2 + 0.006) - 0.002, CX + 0.006, y0 + H - 0.12, CZ + sg * (T / 2 + 0.006) + 0.002);
  s.flush({ tier: 's', cast: true });
  s.solid(x0 - 0.16, 0, CZ - 0.55, x1 + 0.16, y0 + H + 0.3, CZ + 0.55, { surf: 'wood' });
  s.light({ at: [CX, y0 + H + 0.6, CZ], type: 'tube', to: [CX + 0.01, y0 + H + 0.6, CZ], color: '#fff0d4', power: 2.4, range: 4.5, radius: LW / 2, clip: CLIP, lamp: true });
  await c.tick();
  // the front: the draw news and the par guesses, chalked; the back: petitions, rota, birthdays
  const fig = boardOf(info, game), PG = parGuesses(info), half = LW / 2 - 0.2;
  const news = ['People ' + fig.people.toLocaleString('en-GB') + ' · places ' + fig.places.toLocaleString('en-GB'), 'Licences this year ' + fig.lic + ' · born ' + fig.born + ' · due ' + fig.due, fig.posted ? 'DRAWN THIS WEEK: one licence to the block' : fig.week && fig.drawDay ? 'Draw today at 11:00 · names by noon' : 'Next draw Wednesday 11:00', 'Died this year ' + fig.died + ' · the urn stays on'];
  sign(s, { kind: 'chalk', title: info.name.toUpperCase() + ' · THE DRAW', lines: news }, CX + LW / 4, y0 + H / 2 + 0.05, CZ - T / 2 - 0.01, { face: 'z', w: Math.min(2.3, half), h: 1.15 }); // the draw on the left as you face it
  sign(s, { kind: 'chalk', title: 'PAR GUESSES', lines: ['the block: year ' + PG[0].year + ', day ' + PG[0].day].concat(PG.slice(1).map((x) => x.who + ' year ' + x.year + ', day ' + x.day + ' · ' + x.stake)) }, CX - LW / 4, y0 + H / 2 + 0.05, CZ - T / 2 - 0.01, { face: 'z', w: Math.min(2.3, half), h: 1.15 });
  const pets = (PETITIONS[rid] || []).concat(PETITIONS.any), k0 = (info.seed >>> 3) % pets.length, mine = [pets[k0], pets[(k0 + 1 + (info.seed >>> 9) % (pets.length - 1)) % pets.length]];
  const counts = mine.map((p, i) => [12 + ((info.seed >>> (4 + i * 5)) % 60), 9 + ((info.seed >>> (7 + i * 5)) % 60)]);
  const rota = ROTAS[(info.seed >>> 11) % ROTAS.length], bday = BIRTHDAYS[(info.seed >>> 13) % BIRTHDAYS.length];
  sign(s, { kind: 'chalk', title: 'PETITIONS · ROTA · BIRTHDAYS', lines: mine.map((p, i) => p[0] + ': ' + p[1] + ' ' + counts[i][0] + ' · ' + p[2] + ' ' + counts[i][1]).concat([rota, bday]) }, CX, y0 + H / 2 + 0.05, CZ + T / 2 + 0.01, { face: 'Z', w: Math.min(3.8, LW - 0.4), h: 1.15 });
  // older writing round the signs: rows of chalk above and below, tally gates in the back margins
  {
    let rs = (info.seed >>> 2) | 1; const rnd = () => { rs = (Math.imul(rs, 1103515245) + 12345) >>> 0; return rs / 4294967296; };
    g.mat('paint', RUE.chalk, { emissive: 0.06 });
    for (const sg of [-1, 1]) {
      const z = CZ + sg * (T / 2 + 0.006);
      for (const y of [y0 + 0.14, y0 + 0.27, y0 + 1.72, y0 + 1.86]) for (let x = x0 + 0.15; x < x1 - 0.2;) { const w = 0.08 + rnd() * 0.42; if (rnd() < 0.8) g.box(x, y, z - 0.002, Math.min(x + w, x1 - 0.15), y + 0.016, z + 0.002); x += w + 0.06 + rnd() * 0.12; }
    }
    const zb = CZ + T / 2 + 0.006, mw = (LW - Math.min(3.8, LW - 0.4)) / 2;
    if (mw > 0.4) for (const xm of [x0 + mw / 2, x1 - mw / 2]) for (let r = 0; r < 4; r++) { const yy = y0 + 0.62 + r * 0.24, n = 1 + Math.floor(rnd() * 5); for (let k = 0; k < Math.min(4, n); k++) g.box(xm - 0.12 + k * 0.06, yy, zb - 0.002, xm - 0.108 + k * 0.06, yy + 0.16, zb + 0.002); if (n >= 5) g.box(xm - 0.15, yy + 0.07, zb - 0.002, xm + 0.1, yy + 0.085, zb + 0.002); }
    s.flush({ tier: 'd' });
  }
  // the player's tally strokes, one per petition side, shown once added
  const key = 'rue-petition:' + info.key, had = (game.flags && game.flags[key]) || {};
  const strokes = [0, 1].map((i) => [0, 1].map((side) => { const x = CX - LW / 2 + 0.6 + i * 1.2 + side * 0.5, y = y0 + 0.3; return mover(s, x, y, CZ + T / 2 + 0.012, (H2) => { H2.G.mat('paint', RUE.flower, { emissive: 0.4 }); H2.box(x - 0.008, y, CZ + T / 2 + 0.008, x + 0.008, y + 0.16, CZ + T / 2 + 0.014); }, { hidden: !had[i + ':' + side], radius: 0.5 }); }));
  // benches round it, people reading, one writing and one wiping
  for (const sg of [-1, 1]) for (const dx of [-LW * 0.28, LW * 0.28]) bench(s, CX + dx, CZ + sg * 2.6, sg < 0 ? 0 : Math.PI, { tags: ['court', 'read', 'board'], w: 1.8, wood: RUE.fallow });
  s.spot('stand', CX - LW / 4, 0, CZ - 0.85, Math.PI, { tags: ['court', 'read', 'board', 'write'] });
  s.spot('work', CX + LW / 4, 0, CZ + 0.85, 0, { tags: ['court', 'sweep'] });
  for (let i = 0; i < 3; i++) s.spot('stand', CX - 1.2 + i * 1.2, 0, CZ - 1.5 - (i % 2) * 0.4, Math.PI, { tags: ['court', 'read', 'board'] });
  // reading both sides, and adding a mark
  s.interact({ x: CX, y: 1.4, z: CZ - 1.0, radius: 2.4, prompt: 'Read the slate board', onUse: say2(c, 'The slate board', [news.join('. ') + '.', 'Par guesses: the block says year ' + PG[0].year + ', day ' + PG[0].day + '; ' + PG.slice(1).map((x) => x.who + ' year ' + x.year + ' at ' + x.stake + ' kays').join('; ') + '.', pick(info.seed, 31, SLATE_LOOK)[0]]) });
  s.interact({ x: CX, y: 1.4, z: CZ + 1.0, radius: 2.4, prompt: 'Read the back of the slate', onUse: async (gm) => {
    await c.say('The slate board', mine.map((p, i) => p[0] + ': "' + p[1] + '" ' + (counts[i][0] + (had[i + ':0'] ? 1 : 0)) + ', "' + p[2] + '" ' + (counts[i][1] + (had[i + ':1'] ? 1 : 0)) + '.').concat([rota + '.', bday + '.']))(gm);
    custom(gm, 'The par book');
    if (!gm.ui || !gm.ui.choose) return;
    const opts = []; mine.forEach((p, i) => { if (!had[i + ':0'] && !had[i + ':1']) { opts.push({ label: p[0] + ': ' + p[1], value: i * 2 + 1 }); opts.push({ label: p[0] + ': ' + p[2], value: i * 2 + 2 }); } });
    if (!opts.length) return;
    const v = await gm.ui.choose('The slate board', 'Add a tally mark?', opts.concat([{ label: 'Leave it', value: 0 }]));
    if (!v) return;
    const i = Math.floor((v - 1) / 2), side = (v - 1) % 2; had[i + ':' + side] = 1; gm.flags[key] = had; persist(gm);
    if (strokes[i][side]) strokes[i][side].hide(false);
    if (gm.sfxAt) gm.sfxAt('chalk', s.frame, CX, 1.2, CZ + T / 2, { vol: 0.6 });
    await c.say('The slate board', ['You add a stroke under "' + mine[i][side + 1] + '". It is ' + (counts[i][side] + 1) + ' now, and it stays ' + (counts[i][side] + 1) + '.'])(gm);
    bump(gm, 'rue-petitions');
  } });
  TM.log('slateboard', { region: rid, cell: info.key });
});

// ------------------------------------------------------------------------------------------------ the still pool
// A reflecting pool, stone-kerbed, 0.3 m deep, benches along it, the court's lamps doubled in it. The design's 18 to 30
// m does not fit inside the inner ring: the pool takes the ring's length less a metre at each end.
registerMiddle('stillpool', async (s, c) => {
  const TM = timer(c.tick, s), { g, info, CX, CZ, CLIP, R2 } = c, rid = regionId(info);
  const L = Math.max(6, R2[2] - R2[0] - 2.0), Wd = Math.max(3.2, Math.min(6.5, R2[3] - R2[1] - 5.2)), x0 = CX - L / 2, x1 = CX + L / 2, z0 = CZ - Wd / 2, z1 = CZ + Wd / 2, K = 0.35;
  g.mat('slate', '#262b33'); g.box(x0, 0.02, z0, x1, 0.04, z1, { faces: 'Y' });
  g.mat('stone', rid === 'handsels' ? '#c9b8a8' : '#b9b4c0');
  g.box(x0 - K, 0, z0 - K, x1 + K, 0.36, z0, { bevel: 0.02 }); g.box(x0 - K, 0, z1, x1 + K, 0.36, z1 + K, { bevel: 0.02 });
  g.box(x0 - K, 0, z0, x0, 0.36, z1, { bevel: 0.02 }); g.box(x1, 0, z0, x1 + K, 0.36, z1, { bevel: 0.02 });
  s.flush({ tier: 's', cast: true });
  for (const b of [[x0 - K, z0 - K, x1 + K, z0], [x0 - K, z1, x1 + K, z1 + K], [x0 - K, z0, x0, z1], [x1, z0, x1 + K, z1]]) s.solid(b[0], 0, b[1], b[2], 0.36, b[3], { surf: 'stone' });
  s.solid(x0, 0, z0, x1, 0.36, z1, { surf: 'water' });
  // the water: dark and glassy, with a paved surround laid over the court's bed
  g.mat('glaze', rid === 'handsels' ? '#3a3640' : '#2a3140', { rough: -0.45 }); g.box(x0, 0.28, z0, x1, 0.3, z1, { faces: 'Y' });
  g.mat('stone', rid === 'handsels' ? '#d8cabc' : '#cfcbd4'); g.box(x0 - K - 1.6, 0, z0 - K - 1.8, x1 + K + 1.6, 0.015, z1 + K + 1.8, { faces: 'Y' });
  // four low lamps at the corners, their globes doubled in the water
  for (const [x, z] of [[x0 - 0.2, z0 - 0.2], [x1 + 0.2, z0 - 0.2], [x0 - 0.2, z1 + 0.2], [x1 + 0.2, z1 + 0.2]]) {
    g.mat('cast', RUE.black); g.cyl(x, 0.36, z, 0.035, 0.75, { segs: 8 });
    g.mat('glaze', '#fff2dc', { emissive: 2.6, lamp: true }); g.ball(x, 1.2, z, 0.12, 0.12, 0.12, { segs: 10, rings: 6 });
    const rx = x + (x < CX ? 0.75 : -0.75), rz = z + (z < CZ ? 0.85 : -0.85);
    g.mat('glaze', '#e8dcc0', { emissive: 0.7, lamp: true }); g.box(rx - 0.07, 0.301, rz - 0.2, rx + 0.07, 0.303, rz + 0.2, { faces: 'Y' });
  }
  s.flush({ tier: 'd', cast: false });
  s.light({ at: [CX, 1.4, CZ], to: [CX + 0.01, 1.4, CZ], type: 'tube', color: '#ffe8cc', power: 1.4, range: Math.max(L, Wd) / 2 + 1, radius: L / 2, clip: CLIP, lamp: true });
  // the rule, on a low post at one end
  g.mat('cast', RUE.black); g.box(x1 + K + 0.35, 0, CZ - 0.04, x1 + K + 0.43, 0.9, CZ + 0.04); s.flush({ tier: 's' });
  sign(s, { kind: 'plate', text: POOL_RULE }, x1 + K + 0.44, 0.75, CZ, { face: 'X', w: 0.7, h: 0.22 });
  // benches along both long sides, facing the water
  const nb = Math.max(1, Math.floor(L / 3.2));
  for (const sg of [-1, 1]) for (let i = 0; i < nb; i++) bench(s, x0 + L * (i + 0.5) / nb, CZ + sg * (Wd / 2 + K + 1.0), sg < 0 ? 0 : Math.PI, { tags: ['court', 'still', rid === 'handsels' ? 'elders' : 'quiet'], w: 1.8, wood: rid === 'handsels' ? '#6b4e3c' : '#6f6878' });
  const gv = info.g || 0.7, v = Math.sqrt(gv * 9.81 * 0.3), cross = Wd / v;
  s.interact({ x: x1 + K + 0.8, y: 0.9, z: CZ, radius: 1.4, prompt: 'Read the rule', onUse: say2(c, 'The still pool', [POOL_RULE, 'Under it, smaller: "A ripple here runs at ' + v.toFixed(2) + ' metres a second, and crosses the pool in ' + cross.toFixed(1) + ' seconds. The keepers want five crossings of stillness before they call a pool settled."']) });
  s.interact({ x: CX, y: 0.6, z: z0 - K - 0.3, radius: 2.0, prompt: 'Look into the pool', onUse: say2(c, 'The still pool', [pick(info.seed, 33, POOL_LOOK), pick(info.seed, 35, POOL_LOOK)]) });
  s.loop('air', CX, 0.6, CZ, { vol: 0.12, radius: 12 });
  TM.log('stillpool', { region: rid, cell: info.key, L: +L.toFixed(1), W: +Wd.toFixed(1) });
});

// ------------------------------------------------------------------------------------------------ the skate oval
// A lane 2.5 m wide painted round the court floor, HEAVY and LIGHT painted on the long sides with the block's figures at
// 4 m/s, benches round it. Skaters go round anticlockwise seen from the axis: at the +z side they move spinward (+x) and
// weigh more, at the -z side less. People at the lane's spots are set going round it (see the note in the report).
const STROKE = {
  H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]], E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]],
  A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.25, 0.5, 0.75, 0.5]], V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]], Y: [[0, 1, 0.5, 0.5], [1, 1, 0.5, 0.5], [0.5, 0.5, 0.5, 0]],
  L: [[0, 1, 0, 0], [0, 0, 1, 0]], I: [[0.5, 0, 0.5, 1]], G: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 0.45], [1, 0.45, 0.5, 0.45]], T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
};
function paintWord(g, word, x, z, dir, size) {
  // dir +1: read from the +z side (letters run toward -x, up is -z); -1: from the -z side
  const w = size * 0.62, step = size * 0.85, n = word.length, sx = dir, sz = -dir;
  for (let i = 0; i < n; i++) {
    const segs = STROKE[word[i]] || [], ox = x + sx * (i - (n - 1) / 2) * step;
    for (const sgm of segs) {
      const a = [ox + sx * (sgm[0] - 0.5) * w, z + sz * (sgm[1] - 0.5) * size], b = [ox + sx * (sgm[2] - 0.5) * w, z + sz * (sgm[3] - 0.5) * size];
      g.tube([[a[0], 0.006, a[1]], [b[0], 0.006, b[1]]], 0.045, { segs: 4 });
    }
  }
}
registerMiddle('skateoval', async (s, c) => {
  const TM = timer(c.tick, s), { g, info, CX, CZ, R1, R2 } = c, rid = regionId(info);
  // the lane's centre line: an ellipse between the two walkway rings where there is room, else just inside the inner one
  const ax = Math.max(3.8, Math.min(9.5, ((R1[2] - CX) + (R2[2] - CX)) / 2 - 0.2)), az = Math.max(3.2, Math.min(7.5, ((R1[3] - CZ) + (R2[3] - CZ)) / 2 - 0.2)), LW = 2.5;
  const ell = (a, off) => [CX + Math.sin(a) * (ax + off), CZ + Math.cos(a) * (az + off)];
  const N = 72, band = (off0, off1, mat, tint) => {
    g.mat(mat, tint);
    for (let i = 0; i < N; i++) { const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, p = ell(a0, off0), q = ell(a1, off0), r = ell(a1, off1), t = ell(a0, off1); g.quad([p[0], 0.004, p[1]], [t[0], 0.004, t[1]], [r[0], 0.004, r[1]], [q[0], 0.004, q[1]]); }
  };
  g.mat('stone', rid === 'shifts' ? '#8b8f96' : '#c9c4b8'); g.lathe(CX, CZ, [[Math.min(ax, az) - LW / 2 - 0.15, 0.012], [0, 0.012]], { segs: 40 });
  band(-LW / 2, LW / 2, 'paint', rid === 'shifts' ? '#4a4f58' : '#7c988e');
  band(-LW / 2 - 0.08, -LW / 2, 'paint', RUE.white); band(LW / 2, LW / 2 + 0.08, 'paint', RUE.white);
  g.mat('paint', rid === 'shifts' ? RUE.pink : RUE.flower);
  for (let i = 0; i < N; i += 2) { const a0 = i / N * Math.PI * 2, a1 = (i + 0.9) / N * Math.PI * 2, p = ell(a0, -0.04), q = ell(a1, -0.04), r = ell(a1, 0.04), t = ell(a0, 0.04); g.quad([p[0], 0.006, p[1]], [t[0], 0.006, t[1]], [r[0], 0.006, r[1]], [q[0], 0.006, q[1]]); }
  // HEAVY on the +z side, LIGHT on the -z side, read from outside the lane (or along x if the court is deeper than wide)
  const [hv, lt] = heavyLight(info, 4);
  g.mat('paint', RUE.white); paintWord(g, 'HEAVY', CX, CZ + az, 1, 0.9); paintWord(g, 'LIGHT', CX, CZ - az, -1, 0.9);
  s.flush({ tier: 's' });
  await c.tick();
  // benches inside the oval, a rack of skates on hooks, a board with the figures
  for (const sg of [-1, 1]) bench(s, CX + sg * Math.min(2.2, ax - LW / 2 - 1.2), CZ, sg < 0 ? Math.PI / 2 : -Math.PI / 2, { tags: ['court', 'rink', 'skate'], w: 1.8, wood: rid === 'shifts' ? '#4a4540' : RUE.fallow });
  g.mat('wood', RUE.fallow); g.box(CX - 0.9, 0, CZ - 0.06, CX + 0.9, 1.5, CZ + 0.06); g.mat('cast', RUE.grey); for (let i = 0; i < 6; i++) g.box(CX - 0.75 + i * 0.3, 1.2, CZ - 0.14, CX - 0.73 + i * 0.3, 1.24, CZ + 0.06);
  for (let i = 0; i < 6; i++) { g.mat('leather', [RUE.cream, RUE.plum, RUE.leaf, '#c94f4f', RUE.slate, RUE.flower][(i + info.seed) % 6]); g.box(CX - 0.82 + i * 0.3, 0.85, CZ - 0.2, CX - 0.66 + i * 0.3, 1.18, CZ - 0.08); g.mat('cast', '#2a2826'); g.box(CX - 0.82 + i * 0.3, 0.82, CZ - 0.22, CX - 0.66 + i * 0.3, 0.85, CZ - 0.06); }
  s.flush({ tier: 'd', cast: true }); s.solid(CX - 0.9, 0, CZ - 0.25, CX + 0.9, 1.5, CZ + 0.1, { surf: 'wood' });
  const V = deckV(info);
  sign(s, { kind: 'board', title: 'THE OVAL', lines: ['at 4 m/s, deck ' + info.d0 + '|', 'HEAVY side, going spinward|+' + hv + '%', 'LIGHT side, going anti|-' + lt + '%', 'anticlockwise only|'], palette: [rid === 'shifts' ? RUE.plum : RUE.deep, RUE.white, rid === 'shifts' ? RUE.pink : RUE.flower] }, CX, 1.0, CZ + 0.07, { face: 'Z', w: 1.5, h: 0.75 });
  s.interact({ x: CX, y: 1.0, z: CZ + 0.8, radius: 1.6, prompt: 'Read the oval board', onUse: say2(c, 'The skate oval', ['At four metres a second on deck ' + info.d0 + ', the floor moves at ' + V.toFixed(1) + ': going spinward you weigh ' + hv + ' in a hundred more, going anti ' + lt + ' less.', 'Painted on the floor: HEAVY on the near side, LIGHT on the far. Anticlockwise only. Everyone falls on the heavy side once.', pick(info.seed, 37, SKATE_LOOK)]) });
  s.interact({ x: CX, y: 0.8, z: CZ - 1.0, radius: 1.6, prompt: 'Watch the skaters', onUse: say2(c, 'The skate oval', [pick(info.seed, 39, SKATE_LOOK), pick(info.seed, 41, SKATE_LOOK)]) });
  // spots on the lane: adults stand there between rounds, children play; in the evening they go round
  const orbit = { cx: CX, cz: CZ, rx: ax, rz: az, speed: 3.1, dir: 1, lane: 0.55, pose: 'glide', hours: rid === 'shifts' ? [[1, 7], [20, 24]] : [16.5, 23.5] };
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.3, p = ell(a, (i % 3 - 1) * 0.6); s.spot(i < 8 ? 'chat' : 'play', p[0], 0, p[1], a + Math.PI / 2, { tags: i < 8 ? ['court', 'rink', 'skate'] : ['court', 'rink', 'skate', 'run'], orbit }); }
  s.loop('kids', CX, 0.8, CZ, { vol: 0.12, radius: 16 });
  TM.log('skateoval', { region: rid, cell: info.key, ax: +ax.toFixed(1), az: +az.toFixed(1) });
});

export const place = { id: 'rue-middles', name: 'Rue: court middles', order: 3, always: true, build() {} };
