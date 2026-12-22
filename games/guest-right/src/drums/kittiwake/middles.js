// Kittiwake's court middles (content/drums/kittiwake.md, sections 3 and 10): the drop, the hoops, the drying lines.
// The court's x runs spinward; anything let go falls a little anti (-x) of plumb, by d = (2h)^1.5 / (3 sqrt r) for a
// drop of h metres at a radius of r. Everything stands inside the inner walkway ring (R2); marks outside it are paint.
import { registerMiddle } from '../../city/court.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { prop } from '../../world/props.js';
import { mixHex, shadeHex } from '../../core/util.js';
import { KW, BIRDS } from './lots_centre_props.js';

const anti = (h, r) => Math.pow(2 * h, 1.5) / (3 * Math.sqrt(r));
const cm = (m) => Math.round(m * 100);
const m1 = (m) => (Math.round(m * 10) / 10).toFixed(1);
function find(gm, id) { if (gm.journal && gm.journal.find) gm.journal.find(id); }
function custom(gm, t) { if (gm.journal && gm.journal.custom) gm.journal.custom(t); }
// a flat painted ring on the floor, centre (x, z), radius r, line width w
function ring(g, x, z, r, w, y) { g.lathe(x, z, [[r + w / 2, y], [r - w / 2, y]], { segs: 40 }); }

// ------------------------------------------------------------------------------------------------ the drop
// A wire across the court on every deck at the rail's height, a trolley on each at the middle, and one plumb line from
// the top trolley to a brass stud. On the floor a row of red rings, one for each deck, each drawn anti of the stud by
// what a bag let go from that deck's rail falls aside. A padded mat under the top ring, a bin of drop bags.
registerMiddle('drop', async (s, c) => {
  const { g, info, CX, CZ, D, R2, CLIP, tick } = c, r = info.rho0 || 2800, B = 1.8;
  const decks = []; for (let k = 1; k < D; k++) decks.push({ k, h: 4 * k + 1.05, deck: info.d0 + k });
  if (!decks.length) decks.push({ k: 0, h: 5.0, deck: info.d0, mast: true });
  for (const e of decks) e.d = anti(e.h, r);
  const top = decks[decks.length - 1], sx = Math.min(R2[2] - 0.8, CX + 1.6 + Math.min(3.2, top.d * 0.5)), sz = CZ + 2.4;
  const za = c.Z0 + B, zb = c.Z1 - B;
  // the wires and trolleys, deck by deck
  for (const e of decks) {
    g.mat('cast', '#c9d0d6'); g.tube([[sx, e.h, za], [sx, e.h, zb]], 0.024, { segs: 6 });
    g.mat('paint', KW.red); g.box(sx - 0.12, e.h - 0.22, sz - 0.2, sx + 0.12, e.h + 0.04, sz + 0.2, { bevel: 0.012 });
    if (e === top) { g.mat('weave', KW.goldfinch); g.ball(sx, e.h - 0.5, sz, 0.17, 0.2, 0.15, { segs: 10, rings: 7 }); g.mat('plain', KW.under); g.tube([[sx, e.h - 0.22, sz], [sx, e.h - 0.32, sz]], 0.01, { segs: 4 }); }
    g.mat('cast', '#b08a45'); g.cyl(sx, e.h - 0.24, sz, 0.035, 0.08, { segs: 8 });
    s.flush({ tier: 's', level: e.k || 0 });
  }
  // the plumb line and its bob over the stud
  for (let y = 0.44, b = 0; y < top.h - 0.3; y += 0.5, b++) { g.mat('plain', b % 2 ? KW.red : KW.under); g.tube([[sx + 0.25, Math.min(top.h - 0.3, y + 0.5), sz], [sx + 0.25, y, sz]], 0.02, { segs: 6 }); }
  g.mat('cast', '#c9d0d6'); g.box(sx - 0.02, top.h - 0.3, sz - 0.02, sx + 0.27, top.h - 0.26, sz + 0.02);
  g.mat('cast', '#b08a45', { rough: -0.2 }); g.lathe(sx + 0.25, sz, [[0, 0.26], [0.07, 0.33], [0.045, 0.42], [0, 0.45]], { segs: 12 });
  s.flush({ tier: 'd' });
  // the stud, a brass cross, and the rings
  g.mat('cast', '#c9a24e', { rough: -0.25 }); g.cyl(sx + 0.25, 0, sz, 0.12, 0.018, { segs: 16 });
  g.box(sx - 0.5, 0, sz - 0.015, sx + 0.5, 0.012, sz + 0.015, { faces: 'Y' }); g.box(sx - 0.015, 0, sz - 0.5, sx + 0.015, 0.012, sz + 0.5, { faces: 'Y' });
  s.flush({ tier: 's' });
  g.mat('paint', KW.red);
  for (const e of decks) ring(g, sx + 0.25 - e.d, sz, e === top ? 0.8 : 0.5, e === top ? 0.1 : 0.06, 0.013);
  s.flush({ tier: 's' }); g.mat('paint', KW.under); for (const e of decks) ring(g, sx + 0.25 - e.d, sz, e === top ? 0.92 : 0.58, 0.03, 0.0125);
  g.mat('paint', KW.red); g.box(sx + 0.25 - top.d, 0.012, sz - 1.0, sx + 0.25, 0.0135, sz - 0.97, { faces: 'Y' });
  s.flush({ tier: 's' });
  g.mat('felt', KW.kingfisher); g.lathe(sx + 0.25 - top.d, sz, [[0.66, 0], [0.66, 0.07], [0.6, 0.09], [0, 0.09]], { segs: 28 }); s.flush({ tier: 's' });
  await tick();
  // the deck numbers beside the rings, in chalk on a strip
  sign(s, { kind: 'chalk', title: 'Drop', lines: decks.slice(-3).reverse().map((e) => 'deck ' + e.deck + ': ' + cm(e.d) + ' cm anti').concat(['plumb is the line']) }, sx - top.d * 0.5, 1.15, sz + 1.25, { face: 'z', w: 0.9, h: 0.75 });
  g.mat('wood', KW.ash); g.box(sx - top.d * 0.5 - 0.5, 0, sz + 1.27, sx - top.d * 0.5 + 0.5, 0.75, sz + 1.33); g.box(sx - top.d * 0.5 - 0.04, 0, sz + 1.33, sx - top.d * 0.5 + 0.04, 1.6, sz + 1.38); s.flush({ tier: 's', cast: true });
  s.solid(sx - top.d * 0.5 - 0.5, 0, sz + 1.26, sx - top.d * 0.5 + 0.5, 1.6, sz + 1.4);
  // a bin of drop bags and a rack of them waiting to go up
  const bx = sx - top.d - 1.6, bz = sz - 1.6;
  g.mat('wood', KW.ash); g.box(bx - 0.45, 0, bz - 0.3, bx + 0.45, 0.55, bz + 0.3, { bevel: 0.01 }); s.flush({ tier: 's', cast: true });
  for (let i = 0; i < 6; i++) { g.mat('weave', BIRDS[(i + info.seed) % BIRDS.length]); g.ball(bx - 0.3 + (i % 3) * 0.3, 0.6, bz - 0.12 + Math.floor(i / 3) * 0.24, 0.13, 0.09, 0.11, { segs: 8, rings: 5 }); }
  s.flush({ tier: 'd' }); s.solid(bx - 0.45, 0, bz - 0.3, bx + 0.45, 0.6, bz + 0.3);
  bench(s, sx - top.d * 0.5, CZ - 2.6, 0, { tags: ['court', 'drop'], w: 1.8, wood: KW.ash });
  bench(s, CX - 3.6, CZ + 0.4, Math.PI / 2, { tags: ['court'], w: 1.6, wood: KW.ash });
  for (let j = 0; j < 3; j++) s.spot('chat', sx - top.d - 0.6 + j * 0.7, 0, sz - 1.0, 0, { tags: ['court', 'drop'] });
  s.spot('play', sx - top.d, 0, sz + 0.8, Math.PI, { tags: ['catch', 'kids'] });
  s.light({ at: [sx - top.d * 0.5, Math.min(top.h + 1.0, c.TOP - 0.5), sz], type: 'spot', dir: [0, -1, 0], cone: [40, 20], color: '#ffe2bc', power: 26, range: top.h + 4, clip: CLIP, lamp: true, radius: 0.3 });
  // things to do
  const lines = [
    'A bag let go from deck ' + top.deck + '\'s rail, ' + m1(top.h) + ' m up, lands ' + cm(top.d) + ' cm anti of the plumb line. The ring is drawn there.',
    decks.length > 1 ? 'From deck ' + decks[0].deck + ', ' + m1(decks[0].h) + ' m up, it is only ' + cm(decks[0].d) + ' cm. Each deck has its own ring; the rings walk anti as the decks go up.' : 'One deck, one ring.',
    'Plumb is the line. The bag goes straight down too, as far as it knows. The floor moves on under it.',
  ];
  s.interact({ x: sx, y: 0.8, z: sz + 0.4, radius: 1.6, prompt: 'Look at the plumb stud', onUse: (gm) => { find(gm, 'drop-ring'); return c.say(info.name + ' Court', lines)(gm); } });
  s.interact({ x: bx, y: 0.8, z: bz, radius: 1.5, prompt: 'Look in the bag bin', onUse: c.say('The bag bin', ['Soft bags, tied at the neck, each with a name tape: post, a forgotten bulb, somebody\'s spectacles. "Call before you drop. Aim for the ring, not the plumb."', 'A card: "Nothing hard. Nothing hot. Nothing alive. Nothing you would mind landing ' + cm(top.d) + ' cm anti."']) });
  void mixHex; void shadeHex; void prop; void custom;
});

// ------------------------------------------------------------------------------------------------ the hoops
// Three hoops on posts, each with its own chalk mark 12 m off: one thrown at spinward, one anti, one along the axis. A
// target board behind each shows where to aim: a ball thrown spinward at 10 m/s comes in 0.82 m low, anti 0.82 m high,
// and that is the same on every deck.
registerMiddle('hoops', async (s, c) => {
  const { g, info, CX, CZ, R2, CLIP, tick, X0, X1, Z0, Z1 } = c;
  const hy = 2.0, rr = 0.42;
  const H = [
    { x: Math.min(R2[2] - 0.6, CX + 4.6), z: CZ - 1.8, nx: -1, nz: 0, kind: 'spinward', mark: [Math.max(X0 + 1, Math.min(R2[2] - 0.6, CX + 4.6) - 12), CZ - 1.8], aim: 0.82, col: KW.goldfinch },
    { x: Math.max(R2[0] + 0.6, CX - 4.6), z: CZ + 1.8, nx: 1, nz: 0, kind: 'anti', mark: [Math.min(X1 - 1, Math.max(R2[0] + 0.6, CX - 4.6) + 12), CZ + 1.8], aim: -0.82, col: KW.kingfisher },
    { x: CX + 1.6, z: R2[3] - 0.6, nx: 0, nz: -1, kind: 'axis', mark: [CX + 1.6, Math.max(Z0 + 1, R2[3] - 12.6)], aim: 0, col: KW.robin },
  ];
  for (const h of H) {
    const yaw = Math.atan2(h.nx, h.nz);
    // the post, the hoop (a ring facing the thrower), the board behind
    g.mat('paint', KW.wingtip); g.cyl(h.x - h.nx * 0.42, 0, h.z - h.nz * 0.42, 0.05, hy - 0.98, { segs: 10 });
    g.mat('cast', '#7f8a92'); g.cyl(h.x - h.nx * 0.42, 0, h.z - h.nz * 0.42, 0.22, 0.05, { segs: 14 });
    s.flush({ tier: 's', cast: true });
    g.mat('paint', h.col);
    const pts = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, t = Math.cos(a) * rr; pts.push([h.x + (h.nz ? t : 0), hy + Math.sin(a) * rr, h.z + (h.nx ? t : 0)]); }
    g.tube(pts, 0.03, { segs: 6 });
    { const ax = h.x - h.nx * 0.36, az = h.z - h.nz * 0.36; g.mat('cast', '#9aa3aa'); g.box(Math.min(ax, h.x) - 0.03, hy - rr - 0.03, Math.min(az, h.z) - 0.03, Math.max(ax, h.x) + 0.03, hy - rr + 0.03, Math.max(az, h.z) + 0.03); }
    g.mat('weave', KW.under); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, t = Math.cos(a) * rr; g.tube([[h.x + (h.nz ? t : 0), hy + Math.sin(a) * rr, h.z + (h.nx ? t : 0)], [h.x + (h.nz ? t * 0.5 : 0) - h.nx * 0.3, hy - 0.45 + Math.sin(a) * rr * 0.4, h.z + (h.nx ? t * 0.5 : 0) - h.nz * 0.3]], 0.006, { segs: 3 }); }
    s.flush({ tier: 'd' });
    const bxc = h.x - h.nx * 0.36, bzc = h.z - h.nz * 0.36, half = 0.62;
    g.mat('paint', KW.wingtip);
    if (h.nx) g.box(bxc - 0.03, hy - 0.98, bzc - half - 0.04, bxc + 0.03, hy + 0.98, bzc + half + 0.04); else g.box(bxc - half - 0.04, hy - 0.98, bzc - 0.03, bxc + half + 0.04, hy + 0.98, bzc + 0.03);
    g.mat('paint', mixHex(KW.pale, h.col, 0.18)); const ox0 = h.nx * 0.034, oz0 = h.nz * 0.034;
    if (h.nx) g.box(bxc + ox0 - 0.004, hy - 0.94, bzc - half, bxc + ox0 + 0.004, hy + 0.94, bzc + half); else g.box(bxc - half, hy - 0.94, bzc + oz0 - 0.004, bxc + half, hy + 0.94, bzc + oz0 + 0.004);
    // the aim dot on the board: where you aim, so the ball drops (or rises) into the hoop
    g.mat('paint', KW.red); const ay = hy + h.aim, ox = h.nx ? h.nx * 0.04 : 0, oz = h.nz ? h.nz * 0.04 : 0;
    if (h.nx) g.box(bxc + ox - 0.005, ay - 0.08, bzc - 0.08, bxc + ox + 0.005, ay + 0.08, bzc + 0.08); else g.box(bxc - 0.08, ay - 0.08, bzc + oz - 0.005, bxc + 0.08, ay + 0.08, bzc + oz + 0.005);
    s.flush({ tier: 's', cast: true });
    s.solid(Math.min(bxc, h.x) - 0.25, 0, Math.min(bzc, h.z) - 0.25, Math.max(bxc, h.x) + 0.25, 3.2, Math.max(bzc, h.z) + 0.25);
    sign(s, { kind: 'chalk', title: h.kind === 'axis' ? 'Axis' : h.kind === 'spinward' ? 'Spinward' : 'Anti', lines: [h.kind === 'axis' ? 'flies true' : h.kind === 'spinward' ? 'aim 0.82 high' : 'aim 0.82 low', '12 m, 10 m/s', 'any deck'] }, bxc - h.nx * 0.04 + (h.nz ? 0.95 : 0), 1.0, bzc - h.nz * 0.04 + (h.nx ? 0.95 : 0), { face: h.nx ? (h.nx > 0 ? 'X' : 'x') : (h.nz > 0 ? 'Z' : 'z'), w: 0.5, h: 0.4 });
    // the chalk mark, a bar and the hoop's colour, 12 m off
    g.mat('plain', KW.under); const [mx, mz] = h.mark;
    if (h.nx) g.box(mx - 0.04, 0.009, mz - 0.6, mx + 0.04, 0.0105, mz + 0.6, { faces: 'Y' }); else g.box(mx - 0.6, 0.009, mz - 0.04, mx + 0.6, 0.0105, mz + 0.04, { faces: 'Y' });
    g.mat('plain', h.col); if (h.nx) g.box(mx - 0.25 * h.nx - 0.1, 0.009, mz - 0.1, mx - 0.25 * h.nx + 0.1, 0.0105, mz + 0.1, { faces: 'Y' }); else g.box(mx - 0.1, 0.009, mz - 0.25 * h.nz - 0.1, mx + 0.1, 0.0105, mz - 0.25 * h.nz + 0.1, { faces: 'Y' });
    s.flush({ tier: 's' });
    s.spot('play', h.x + h.nx * 2.2, 0, h.z + h.nz * 2.2, yaw + Math.PI, { tags: ['catch', 'kids'] });
    await tick();
  }
  // a net of balls, two benches, a light over each hoop
  const nx0 = CX - 1.0, nz0 = CZ - 3.2;
  g.mat('wood', KW.ash); g.box(nx0 - 0.5, 0, nz0 - 0.3, nx0 + 0.5, 0.5, nz0 + 0.3, { bevel: 0.01 }); s.flush({ tier: 's', cast: true });
  for (let i = 0; i < 7; i++) { g.mat('felt', [KW.goldfinch, KW.robin, KW.kingfisher][i % 3]); g.ball(nx0 - 0.36 + (i % 4) * 0.24, 0.6 + Math.floor(i / 4) * 0.16, nz0 - 0.08 + Math.floor(i / 4) * 0.16, 0.1, 0.1, 0.1, { segs: 10, rings: 7 }); }
  s.flush({ tier: 'd' }); s.solid(nx0 - 0.5, 0, nz0 - 0.3, nx0 + 0.5, 0.7, nz0 + 0.3);
  bench(s, CX - 1.6, CZ + 3.4, Math.PI, { tags: ['court', 'hoops'], w: 1.8, wood: KW.ash });
  bench(s, CX + 2.4, CZ - 3.6, 0, { tags: ['court', 'hoops'], w: 1.6, wood: KW.ash });
  for (const h of H.slice(0, 2)) s.light({ at: [h.x + h.nx * 1.5, 3.6, h.z], color: '#fff0d8', power: 6, range: 6, clip: CLIP, lamp: true, radius: 0.3 });
  s.light({ at: [H[2].x, 3.6, H[2].z + H[2].nz * 1.5], color: '#fff0d8', power: 5, range: 6, clip: CLIP, lamp: true, radius: 0.3 });
  // throw three
  let thrown = 0;
  s.interact({ x: nx0, y: 0.8, z: nz0, radius: 1.5, prompt: 'Take a ball and throw three', onUse: async (gm) => {
    thrown++;
    if (gm.sfx) { gm.sfx('ball-throw', { vol: 0.5 }); setTimeout(() => gm.sfx && gm.sfx('ball-bounce', { vol: 0.35 }), 900); }
    await c.say(info.name + ' Court', [
      'From the spinward mark, aiming at the hoop: the ball comes in low, under the rim, by most of a metre. A child says "Eighty-two," without looking up.',
      'From the anti mark: high, over the board. "Eighty-two," says the child again. "High this time."',
      'Along the axis: straight through. "That one\'s true. Axis flies true. Everybody knows that."',
      thrown > 1 ? 'The child explains, patiently, that it is the same at the Keel and at deck three hundred and forty. "Twelve metres, ten a second. It\'s the time in the air, not the deck."' : 'The red dot on each board is where to aim: high for spinward, low for anti, the middle for the axis.',
    ])(gm);
    find(gm, 'hoops-every-deck'); custom(gm, 'Aim wide'); custom(gm, 'The clap at the hoop');
  } });
  void Z1; void mixHex; void shadeHex; void prop;
});

// ------------------------------------------------------------------------------------------------ the drying lines
// Lines strung 6 m up between two frames, hung with linings and sheets in the drum's colours; under each line a long
// tray, set anti of it by what a drip falls aside on the way down. "Do not move the trays."
registerMiddle('lines', async (s, c) => {
  const { g, info, CX, CZ, R2, CLIP, tick, D } = c, r = info.rho0 || 2800, LH = Math.min(6.0, c.TOP - 1.0), d = anti(LH, r);
  if (c.game && c.game.params && c.game.params.citylog) console.log('[kittiwake] lines at ' + info.key + ' D ' + D + ' TOP ' + c.TOP + ' R2 ' + R2.map((v) => v.toFixed(1)).join(','));
  const za = R2[1] + 0.5, zb = R2[3] - 0.5, xs = []; for (let x = CX - 4.2; x <= CX + 4.21; x += 1.4) xs.push(x);
  // two frames: posts at the ends, a crossbar at 6.2 m
  for (const z of [za, zb]) {
    g.mat('paint', KW.wingtip);
    for (const x of [xs[0] - 0.5, xs[xs.length - 1] + 0.5]) g.box(x - 0.07, 0, z - 0.07, x + 0.07, LH + 0.3, z + 0.07);
    g.box(xs[0] - 0.55, LH + 0.1, z - 0.06, xs[xs.length - 1] + 0.55, LH + 0.24, z + 0.06);
    g.mat('cast', '#7f8a92'); for (const x of [xs[0] - 0.5, xs[xs.length - 1] + 0.5]) g.box(x - 0.2, 0, z - 0.2, x + 0.2, 0.06, z + 0.2);
    s.flush({ tier: 's', cast: true });
    for (const x of [xs[0] - 0.5, xs[xs.length - 1] + 0.5]) s.post(x, z, 0.12, 0, LH + 0.3);
  }
  // the lines, and what hangs on them
  let n = 0;
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    g.mat('plain', KW.under); g.tube([[x, LH + 0.1, za], [x, LH - 0.06, (za + zb) / 2], [x, LH + 0.1, zb]], 0.006, { segs: 3 });
    s.flush({ tier: 'd' });
    for (let z = za + 0.6; z < zb - 0.8; z += 1.15) {
      const k = (i * 5 + Math.round(z * 3) + info.seed) % 11; if (k === 0) continue;
      const len = k % 3 === 0 ? 1.6 : 1.05, w = k % 3 === 0 ? 0.95 : 0.6, col = k % 4 === 0 ? KW.grey : BIRDS[(i + k) % BIRDS.length];
      const y0 = LH - 0.04 - Math.abs(z - (za + zb) / 2) / (zb - za) * -0.0;
      g.mat('weave', col); g.sheet([x, y0, z], [x, y0, z + w], [x + 0.02, y0 - len, z + w + 0.02], [x + 0.02, y0 - len, z - 0.02], { nu: 2, nv: 3, ripple: 0.03, rippleN: 2, double: true });
      g.mat('paint', KW.ash); g.box(x - 0.012, y0 - 0.03, z + 0.05, x + 0.012, y0 + 0.04, z + 0.08); g.box(x - 0.012, y0 - 0.03, z + w - 0.08, x + 0.012, y0 + 0.04, z + w - 0.05);
      n++;
    }
    s.flush({ tier: 'd' });
    // the tray, set anti of the line by the drip's fall
    const tx = x - d;
    g.mat('brushed', '#b9c0c6'); g.box(tx - 0.17, 0, za + 0.4, tx + 0.17, 0.05, zb - 0.6, { faces: 'xXzZY' });
    g.mat('plain', '#9fb6c4', { rough: -0.4 }); g.box(tx - 0.14, 0.03, za + 0.43, tx + 0.14, 0.035, zb - 0.63, { faces: 'Y' });
    s.flush({ tier: 's' });
    if (i % 2) await tick();
  }
  // a chalk line on the floor under one line, plumb, so you can see the trays are off it
  g.mat('plain', KW.under); g.box(xs[2] - 0.012, 0.004, za + 0.4, xs[2] + 0.012, 0.0055, zb - 0.6, { faces: 'Y' }); s.flush({ tier: 's' });
  s.solid(xs[0] - 0.3, 0, za + 0.4, xs[xs.length - 1] + 0.3, 0.05, zb - 0.6);
  sign(s, { kind: 'chalk', title: 'Do not move the trays', lines: ['drips land ' + cm(d) + ' cm anti', 'of a line 6 m up', 'the trays know'] }, xs[xs.length - 1] + 1.1, 1.2, (za + zb) / 2, { face: 'X', w: 0.7, h: 0.55 });
  g.mat('wood', KW.ash); g.box(xs[xs.length - 1] + 1.05, 0, (za + zb) / 2 - 0.36, xs[xs.length - 1] + 1.1, 1.5, (za + zb) / 2 + 0.36); s.flush({ tier: 's', cast: true });
  // a basket of pegs, benches, light from above
  bench(s, CX, za - 1.6 > c.R2[1] - 2 ? za - 1.2 : za - 0.9, 0, { tags: ['court', 'lines'], w: 1.8, wood: KW.ash });
  s.spot('work', xs[1], 0, za + 1.4, Math.PI / 2, { tags: ['wash', 'court'] });
  s.spot('work', xs[xs.length - 2], 0, zb - 1.4, -Math.PI / 2, { tags: ['wash', 'court'] });
  s.light({ at: [CX, LH + 1.2, (za + zb) / 2], color: '#fff2dc', power: 14, range: 11, clip: CLIP, lamp: true, radius: 1.5 });
  s.loop('air', CX, 3, CZ, { vol: 0.08, radius: 12 });
  s.interact({ x: xs[xs.length - 1] + 0.7, y: 0.8, z: (za + zb) / 2, radius: 1.6, prompt: 'Look at the trays', onUse: (gm) => { find(gm, 'drips-anti'); return c.say(info.name + ' Court', [
    'Every tray sits ' + cm(d) + ' cm anti of the line above it. The chalk line under one line runs plumb; the tray beside it does not.',
    'A drip from 6 m takes about a second to fall at this deck\'s weight, and the floor goes on round under it. It lands anti.',
    'Somebody new to the block once straightened the trays. The court still talks about the puddles.',
  ])(gm); } });
  void n; void mixHex; void shadeHex; void prop;
});

// a place record so the file is loaded; it builds nothing itself
export const place = { id: 'kittiwake-middles', name: 'Kittiwake: court middles', order: 2, always: true, build() {} };
