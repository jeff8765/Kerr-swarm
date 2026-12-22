// Sloe's court middle `grove` (content/drums/sloe.md, section 5): the court's floor becomes a small wood. Birches with
// pale stems and a light crown 2 m under the court ceiling, one to three old yews, each tree in a ring of pale grit
// raked in circles, bark paths crossing in an X, slate stakes, a bench with a listener on it. A thousand lux in the
// hushed quarters (about 3 kW, about 1 W a head), dim in the night quarters; in the wood-and-table quarters a small
// grove at one end beside a long table. Sound: brushes at the raking (06:00 and 21:00), otherwise the quiet bed.
// Everything stands inside the inner walkway ring (c.R2).
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';
import { SL } from './lots_centre_props.js';
import { MIDDLE_PROPS } from './middles_props.js';
import { middleLog } from './lots_centre_kit.js';
import { STAKES, LISTENER, GROVE_LOOK, GROVE_LIGHT, RAKE } from './middles_words.js';

const NUM = ['NINE', 'FOUR', 'ELEVEN', 'TWENTY-TWO', 'SIX', 'THIRTEEN'];
const find = (gm, id) => { if (gm.journal && gm.journal.find) gm.journal.find(id); };
const custom = (gm, t) => { if (gm.journal && gm.journal.custom) gm.journal.custom(t); };
// distance from (x, z) to the segment a-b
function dseg(x, z, a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); }
// a straight strip on the floor from a to b, w wide (drawn turned, so not along an axis)
function strip(g, a, b, w, y) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), th = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); g.at((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, th); g.box(-L / 2, 0, -w / 2, L / 2, 0.03, w / 2); g.pop(); }

registerMiddle('grove', async (s, c) => {
  const done = middleLog(s, c, 'grove');
  const { info, game, tick, r, g, CX, CZ, TOP, CLIP, R2, say } = c;
  const rid = info.region ? info.region.id : 'hushed', night = rid === 'night', small = rid === 'woodtable' || rid === 'talking' || rid === 'mill' || rid === 'unsigned';
  const pad = 1.1, IB = [R2[0] + pad, R2[1] + pad, R2[2] - pad, R2[3] - pad];
  // the grove's own box: all of the inner ring, or one end of it beside a long table
  const side = (info.seed >>> 3) % 2 ? 1 : -1, GA = small ? (side > 0 ? [CX + 0.2, IB[1], IB[2], IB[3]] : [IB[0], IB[1], CX - 0.2, IB[3]]) : IB.slice();
  const gx = (GA[0] + GA[2]) / 2, gz = (GA[1] + GA[3]) / 2, gw = GA[2] - GA[0], gd = GA[3] - GA[1];
  // ---- the X of bark paths, the floor under the trees a little darker than the court's
  g.mat('soil', night ? '#3a342c' : '#6b5a48'); g.box(GA[0], 0.0, GA[1], GA[2], 0.012, GA[3], { faces: 'Y' });
  const dA = [[GA[0] + 0.3, GA[1] + 0.3], [GA[2] - 0.3, GA[3] - 0.3]], dB = [[GA[0] + 0.3, GA[3] - 0.3], [GA[2] - 0.3, GA[1] + 0.3]];
  g.mat('bark', night ? '#4a3a2c' : '#7a5a3e'); strip(g, dA[0], dA[1], 0.95, 0.012); strip(g, dB[0], dB[1], 0.95, 0.014);
  s.flush({ tier: 's' });
  s.path([dA[0], [gx, gz], dA[1]], { width: 0.9 }); s.path([dB[0], [gx, gz], dB[1]], { width: 0.9 });
  // each end of the X joined to the inner walkway ring
  for (const p of [dA[0], dA[1], dB[0], dB[1]]) { const zr = Math.abs(p[1] - R2[1]) < Math.abs(p[1] - R2[3]) ? R2[1] : R2[3]; s.path([p, [p[0], zr]], { width: 0.9 }); }
  await tick();
  // ---- the trees: yews first (larger rings), then birches, kept off the paths and apart
  const nY = small ? 1 : 1 + ((info.seed >>> 7) % 3), nB = small ? 4 + ((info.seed >>> 9) % 3) : Math.min(14, 6 + Math.round((gw * gd) / 18) + ((info.seed >>> 9) % 3));
  // yews first, in the four triangles between the arms of the X (towards each edge's middle); then birches anywhere free
  const trees = [], clear = (x, z, gr) => dseg(x, z, dA[0], dA[1]) >= gr + 0.4 && dseg(x, z, dB[0], dB[1]) >= gr + 0.4 && !trees.some((t) => Math.hypot(t.x - x, t.z - z) < t.gr + gr + 0.15);
  const mids = [[gx, GA[1], 0, 1], [gx, GA[3], 0, -1], [GA[0], gz, 1, 0], [GA[2], gz, -1, 0]], m0 = (info.seed >>> 11) % 4;
  for (let k = 0; k < 4 && trees.filter((x) => x.yew).length < nY; k++) {
    const m = mids[(m0 + k) % 4];
    for (let gr = small ? 1.3 : 1.6; gr >= 1.0; gr -= 0.1) { const x = m[0] + m[2] * (gr + 0.12), z = m[1] + m[3] * (gr + 0.12); if (clear(x, z, gr)) { trees.push({ x, z, gr, yew: true }); break; } }
  }
  // the listener's bench at the grove's edge, kept clear of trees
  const bz = GA[3] - 0.55, bx = gx + (gw > 6 ? gw * 0.22 : 0), byaw = Math.PI;
  trees.push({ x: bx, z: bz, gr: 0.9, bench: true });
  for (let k = 0; k < 800 && trees.length < nY + nB + 1; k++) {
    const gr = 0.45 + r.f(0, 0.2), x = r.f(GA[0] + gr + 0.1, GA[2] - gr - 0.1), z = r.f(GA[1] + gr + 0.1, GA[3] - gr - 0.1);
    if (clear(x, z, gr)) trees.push({ x, z, gr, yew: false });
  }
  const crown = night ? '#7a8a68' : '#b9c994', yews = trees.filter((t) => t.yew), nBirch = trees.filter((t) => !t.yew && !t.bench).length;
  for (const t of trees) {
    if (t.bench) continue;
    prop(s, 'sloe.grit', t.x, 0, t.z, 0, { r: t.gr, grit: night ? '#a49e92' : '#dcd6c4' }, { noCollide: true });
    if (t.yew) prop(s, 'sloe.yew', t.x, 0, t.z, r.f(0, 6.28), { h: 5.5 + r.f(0, 2.5), w: 2.2 + r.f(0, 0.8), seed: r.i(1, 999), crown: night ? '#1f2a24' : '#2f3d36' });
    else prop(s, 'sloe.birch', t.x, 0, t.z, r.f(0, 6.28), { h: Math.max(7, TOP - 2 - r.f(0, 1.6)), seed: r.i(1, 999), crown });
  }
  await tick();
  // ---- stakes: one by the yew (its light) and one or two by the paths
  const y0 = yews[0] || trees.find((t) => !t.bench) || { x: gx, z: gz, gr: 1.5 };
  // the yew's stake stands just outside its ring on the side of the nearest edge, facing out, so it reads from the walkway
  const FACE = { Z: [0, 1, 0], z: [0, -1, Math.PI], X: [1, 0, Math.PI / 2], x: [-1, 0, -Math.PI / 2] };
  const ed = [['x', y0.x - GA[0]], ['X', GA[2] - y0.x], ['z', y0.z - GA[1]], ['Z', GA[3] - y0.z]].sort((p, q) => p[1] - q[1])[0][0];
  const tx = (k) => STAKES[(info.seed + k * 3) % STAKES.length].replace('NINE', NUM[(info.seed >>> 4) % NUM.length]);
  const stakes = [{ x: y0.x + FACE[ed][0] * (y0.gr + 0.12), z: y0.z + FACE[ed][1] * (y0.gr + 0.12), face: ed, text: tx(0) }];
  if (!small || (info.seed >>> 2) % 2) { const sx2 = gx - (bx - gx || 1), sz2 = GA[3] - 0.25; if (clear(sx2, sz2, 0.2)) stakes.push({ x: sx2, z: sz2, face: 'Z', text: tx(1) }); }
  for (const st of stakes) {
    const F = FACE[st.face];
    prop(s, 'sloe.stake', st.x, 0, st.z, F[2], { h: 1.0 });
    const words = st.text.split(' '), half = Math.ceil(words.length / 2);
    sign(s, { kind: 'chalk', title: words.slice(0, half).join(' '), lines: [words.slice(half).join(' ')] }, st.x + F[0] * 0.03, 1.0, st.z + F[1] * 0.03, { face: st.face, w: 0.44, h: 0.3 });
    st.ix = st.x + F[0] * 0.8; st.iz = st.z + F[1] * 0.8;
  }
  s.interact({ x: stakes[0].ix, y: 1.0, z: stakes[0].iz, radius: 1.5, prompt: 'Read the stake by the yew', onUse: (gm) => { find(gm, 'sloe-grove-light'); return say('A stake by the yew', [stakes[0].text + '.', GROVE_LIGHT[(info.seed >>> 6) % GROVE_LIGHT.length]])(gm); } });
  if (stakes[1]) s.interact({ x: stakes[1].ix, y: 1.0, z: stakes[1].iz, radius: 1.4, prompt: 'Read the stake', onUse: say('A stake', [stakes[1].text + '.']) });
  // the rakes leaning on the yew
  g.mat('wood', '#8a6a48');
  for (let i = 0; i < 2; i++) { const a = 0.5 + i * 0.5; g.tube([[y0.x + Math.cos(a) * (y0.gr + 0.05), 0, y0.z + Math.sin(a) * (y0.gr + 0.05)], [y0.x + Math.cos(a) * 0.55, 1.7, y0.z + Math.sin(a) * 0.55]], 0.018, { segs: 5 }); }
  s.flush({ tier: 'd' });
  await tick();
  // ---- the listener's bench, facing into the grove from its open edge
  bench(s, bx, bz, byaw, { tags: ['court', 'listen', 'quiet'], w: 1.6, wood: SL.bark });
  const L = LISTENER[(info.seed >>> 5) % LISTENER.length];
  s.interact({ x: bx + 0.9, y: 0.9, z: bz, radius: 1.3, priority: 0.3, prompt: 'Look at the listener', onUse: (gm) => { custom(gm, 'A held slate'); return say('On the bench', L)(gm); } });
  const look = GROVE_LOOK[(info.seed >>> 8) % GROVE_LOOK.length].map((t) => t.replace('{n}', String(nBirch)).replace('{y}', yews.length === 1 ? 'one yew' : yews.length + ' yews'));
  s.interact({ x: gx, y: 1.2, z: gz, radius: 2.4, wide: true, priority: -0.4, prompt: 'Look at the grove', onUse: say(info.name + ' grove', look) });
  // ---- in the wood-and-table courts, a long table at the other end (Chervil's tables, overflow from the hall)
  if (small) {
    const tx0 = side > 0 ? IB[0] : CX + 0.2, tx1 = side > 0 ? CX - 0.2 : IB[2], tcx = (tx0 + tx1) / 2, tl = Math.min(7, tx1 - tx0 - 0.6);
    if (tl > 2.5) for (const dz of [-1.7, 1.7]) {
      prop(s, 'hollow.longtable', tcx, 0, CZ + dz, Math.PI / 2, { len: tl, top: '#8a6240', leg: '#5a3a26', cloth: c.pal.band });
      for (const sg of [-1, 1]) { prop(s, 'hollow.longbench', tcx, 0, CZ + dz + sg * 0.72, Math.PI / 2, { len: tl, wood: '#7a5233' }, { noSpots: true }); for (let q = 0; q < Math.floor(tl / 0.88); q++) s.spot('sit', tcx - tl / 2 + 0.44 + q * 0.88, 0.45, CZ + dz + sg * 0.72, sg > 0 ? Math.PI : 0, { tags: ['court', 'eat', 'table'] }); }
    }
  }
  // ---- the raking, at six and nine: a raker at the yew's ring and the brush of the rake
  const raking = (h) => (h >= 6 && h < 6.75) || (h >= 21 && h < 22.5);
  const h0 = game.clock ? game.clock.hours : 12;
  if (raking(h0)) s.spot('work', y0.x + y0.gr + 0.3, 0, y0.z, -Math.PI / 2, { tags: ['court', 'rake', 'work'] });
  let wait = 2;
  s.every((dt, gm) => {
    wait -= dt; if (wait > 0 || !gm || !gm.audio || !gm.clock) return; wait = 1.4 + Math.random() * 1.2;
    if (!raking(gm.clock.hours)) { wait = 20; return; }
    gm.sfxAt('brush', s.frame, y0.x + y0.gr * 0.8, 0.1, y0.z, { vol: 0.35 });
  });
  s.interact({ x: y0.x, y: 1.0, z: y0.z, radius: y0.gr + 0.6, priority: -0.6, prompt: 'Watch the grit', onUse: (gm) => say('The grit', [raking(gm.clock ? gm.clock.hours : 12) ? RAKE[(info.seed >>> 3) % RAKE.length] : 'Raked in rings, round and round the trunk, not a footprint in it. The raker comes at six in the morning and at nine at night.'])(gm) });
  // ---- light: a thousand lux on the floor of the grove (dim in the night quarters), the crowns lit from above
  const pw = Math.min(420, 0.42 * TOP * TOP + 10) * (night ? 0.18 : 0.55), nl = small ? 1 : 2;
  for (let i = 0; i < nl; i++) s.light({ at: [GA[0] + gw * (i + 0.5) / nl, TOP - 0.6, gz], type: 'spot', dir: [0, -1, 0], cone: [60, 30], color: night ? '#ffd8a8' : '#f4f6e8', power: pw, range: TOP + 4, shadow: true, radius: 1.8, clip: CLIP, lamp: true });
  s.ambient({ box: [GA[0], 0, GA[1], GA[2], TOP, GA[3]], sky: night ? '#8a8a70' : '#e8f0d8', ground: '#6b5a48', power: night ? 0.25 : 0.7, soft: 1.6 });
  s.zoneBox({ id: info.key + ':grove', place: 'sloe-grove', box: [GA[0], -0.5, GA[1], GA[2], TOP, GA[3]], name: info.name + ' grove', sub: night ? 'a dim grove · keep to the bark' : 'walk it silent · keep to the bark', ambience: 'quiet', reverb: 'hall',
    env: { exposure: 0.82, bloom: 0.07, warmth: night ? 0.3 : 0.12 }, headroom: Math.max(3, TOP - 1), sky: true, skyTop: TOP + 0.5, cell: info.key });
  s.flush({ tier: 's', cast: true }); done();
  await tick();
});

void MIDDLE_PROPS;
export const place = { id: 'sloe-middles-grove', name: 'Sloe: the grove', order: 3, always: true, build() {} };
