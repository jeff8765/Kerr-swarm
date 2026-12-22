// Carillon's court middles (content/drums/carillon.md, section 6): the four steps (peal, lending) and the bell post
// (peal, felt with its bell tied, hands where its lamp is the point, ringside, listening). Built inside the inner walkway
// ring (c.R2) in the court frame's own coordinates.
import * as THREE from 'three';
import { registerMiddle } from '../../city/court.js';
import { Geo, MeshBuf } from '../../world/meshbuilder.js';
import { bench } from '../../places/street_parts.js';
import { sign } from '../../world/signs.js';
import { LOOK } from '../../world/look.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { shadeHex, mixHex } from '../../core/util.js';

const CA = { bronze: '#b07a3e', umber: '#6e5a48', cream: '#e8dfcb', charcoal: '#3a393f', oatmeal: '#bcb2a1', violet: '#8e7ac6', board: '#2a2c30', stone: '#b4ab9a' };
const PARTS = ['TREBLE', 'ALTO', 'TENOR', 'BASS'];
// the round the steps sing: four bars in F, each step a bar behind the last, an octave apart
const ROUND = [[65, 69, 72, 69], [70, 69, 67, 65], [72, 74, 72, 70], [69, 67, 65, 65]];
const SHIFT = [12, 0, -5, -12];
const regionOf = (c) => (c.info.regionId || (c.info.region && c.info.region.id) || (LOOK.region && LOOK.region.id) || 'peal');
const pick = (seed, salt, list) => { const v = Math.sin(((seed % 100003) + 1) * 12.9898 + salt * 78.233) * 43758.5453; return list[Math.floor((v - Math.floor(v)) * list.length) % list.length]; };
const trisOf = (s) => { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; };
const room = (c) => Math.max(3.5, Math.min(c.CX - c.R2[0], c.R2[2] - c.CX, c.CZ - c.R2[1], c.R2[3] - c.CZ) - 0.35);
const busy = async (gm, fn) => { gm.busy = (gm.busy || 0) + 1; try { return await fn(); } finally { gm.busy--; } };
const sayG = (gm, who, lines) => (gm.ui ? busy(gm, () => gm.ui.say(who, lines)) : null);
const custom = (gm, t) => { if (gm.journal && gm.journal.custom) gm.journal.custom(t); };

// A piece of geometry that moves: drawn about a pivot (frame coordinates), shown as its own mesh. -> { swing(a), hide(b) }
function mover(s, pivot, draw, o) {
  const W = s.world, G = new Geo(new MeshBuf(512, 1024));
  draw(G);
  if (!G.buf.ni) return null;
  const mesh = new THREE.Mesh(G.buf.toGeometry(), W.mats.opaque), origin = pivot.slice();
  W.addRenderable(mesh, { frame: s.frame, origin, center: [0, 0, 0], radius: (o && o.radius) || 1, far: (o && o.far) || 70, caster: false, scope: s });
  s.meshes.push(mesh);
  const e = mesh.matrixWorld.elements;
  return {
    // swing fore and aft: about the x axis, so the bell moves along the drum's axis
    swing(a) { const cs = Math.cos(a), sn = Math.sin(a); e[0] = 1; e[1] = 0; e[2] = 0; e[4] = 0; e[5] = cs; e[6] = sn; e[8] = 0; e[9] = -sn; e[10] = cs; },
    hide(b) { mesh.userData.hidden = !!b; },
  };
}
const toL = (gm, s, x, y, z) => () => gm.toListener(s.frame, x, y, z);
// a convex polygon in (x, z) pulled up from y0 to y1, wound the way the builder wants (a positive signed area)
function prism(g, pts, y0, y1) { let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; } g.prism(a < 0 ? pts.slice().reverse() : pts, y0, y1); }

// ---------------------------------------------------------------- the four steps
// A ring of four low curved steps, each a quarter with its voice cut into the riser. Start a round on one: the others
// answer a bar apart, each step's lamp lighting as it sings. Children play the game where you may only move when your
// step sings; an old man sits on the bass step and never sings.
registerMiddle('foursteps', async (s, c) => {
  const { g, CX, CZ, info, game, tick } = c, T0 = performance.now(), tris0 = trisOf(s), seed = info.seed >>> 0;
  const R = Math.min(5.6, room(c)), r0 = R - 1.2, gap = 0.1, H = [0.3, 0.4, 0.5, 0.6];
  const stone = mixHex(CA.stone, (LOOK.street && LOOK.street.kerb) || CA.stone, 0.3);
  // quarter k is centred on an axis (k = 0 faces +z, 1 +x, 2 -z, 3 -x), angles measured from +z toward +x; the gaps lie
  // on the diagonals, where people step through
  const ang = (k, t) => (k - 0.5 + gap + t * (1 - 2 * gap)) * Math.PI / 2;
  const P = (a, r) => [CX + Math.sin(a) * r, CZ + Math.cos(a) * r];
  for (let k = 0; k < 4; k++) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a0 = ang(k, i / n), a1 = ang(k, (i + 1) / n);
      g.mat('stone', shadeHex(stone, 1 - k * 0.05));
      prism(g, [P(a0, r0), P(a0, R), P(a1, R), P(a1, r0)], 0, H[k]);
      g.mat('cast', CA.bronze, { rough: -0.2 });
      prism(g, [P(a0, R - 0.06), P(a0, R + 0.01), P(a1, R + 0.01), P(a1, R - 0.06)], H[k] - 0.02, H[k] + 0.006);
      s.flush({ tier: 's', cast: true });
      const m = P((a0 + a1) / 2, (r0 + R) / 2); s.solid(m[0] - 0.45, 0, m[1] - 0.45, m[0] + 0.45, H[k], m[1] + 0.45, { surf: 'stone' });
    }
    // the voice, cut into the riser and filled with bronze
    const lp = P(k * Math.PI / 2, R + 0.02);
    sign(s, { kind: 'label', text: PARTS[k], ink: '#8a5a2a' }, lp[0], H[k] * 0.5, lp[1], { face: ['Z', 'X', 'z', 'x'][k], w: 1.1, h: Math.min(0.2, H[k] * 0.6) });
    // the step's own lamp, a bronze bollard at its inner edge with a pale cap
    const bp = P(k * Math.PI / 2, r0 - 0.25);
    g.mat('cast', CA.bronze, { rough: -0.2 }); g.tube([[bp[0], 0, bp[1]], [bp[0], 0.55, bp[1]]], 0.05, { segs: 8 });
    g.mat('diffuser', '#ffe2b0', { emissive: 1.4, lamp: true }); g.lathe(bp[0], bp[1], [[0.06, 0.55], [0.06, 0.62], [0, 0.64]], { segs: 8 });
    s.flush({ tier: 's' }); s.post(bp[0], bp[1], 0.06, 0, 0.62);
  }
  await tick();
  // the pitch stone in the middle: a low drum of stone with a bronze disc, and the slate on its post at the edge
  g.mat('stone', shadeHex(stone, 0.9)); g.lathe(CX, CZ, [[0.55, 0], [0.55, 0.18], [0.5, 0.2], [0, 0.2]], { segs: 16 });
  g.mat('cast', CA.bronze, { rough: -0.25 }); g.lathe(CX, CZ, [[0.3, 0.2], [0.3, 0.215], [0, 0.215]], { segs: 16 });
  s.flush({ tier: 's', cast: true }); s.post(CX, CZ, 0.55, 0, 0.2);
  const sp = P(Math.PI * 0.25, Math.max(1.6, r0 - 1.1));
  g.mat('wood', CA.umber); g.box(sp[0] - 0.05, 0, sp[1] - 0.05, sp[0] + 0.05, 1.6, sp[1] + 0.05); g.box(sp[0] - 0.04, 1.0, sp[1] - 0.4, sp[0] + 0.04, 1.65, sp[1] + 0.4);
  g.mat('slate', CA.board); g.box(sp[0] + 0.04, 1.04, sp[1] - 0.36, sp[0] + 0.06, 1.61, sp[1] + 0.36); s.flush({ tier: 's' }); s.post(sp[0], sp[1], 0.08, 0, 1.6);
  const who0 = pick(seed, 3, GIVEN), hr0 = 9 + (seed % 9), mins = String((seed >>> 4) % 60).padStart(2, '0');
  // a small lamp at each step's outer edge, lit while that step sings; the court's own lamps light the rest
  const lamps = [];
  for (let k = 0; k < 4; k++) { const p = P(k * Math.PI / 2, r0 - 0.25); lamps.push(s.light({ at: [p[0], 0.75, p[1]], color: '#ffd9a0', power: 0.001, range: 4.5 })); }
  const base = [1.0, 0.8, 0.55];
  // seats and play: children on the steps, a pair starting a round, the old man on the bass step
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) {
    const a = ang(k, (j + 0.5) / 3), p = P(a, (r0 + R) / 2), yaw = a + Math.PI;
    if (k === 3 && j === 1) s.spot('sit', p[0], H[k] + 0.0, p[1], yaw, { tags: ['court', 'elders'] });
    else if (j === 1) s.spot('play', p[0], H[k], p[1], yaw, { tags: ['court', 'kids', 'hop'] });
    else s.spot('sit', p[0], H[k], p[1], yaw, { tags: ['court'] });
  }
  for (let k = 0; k < 2; k++) { const p = P(Math.PI * (0.75 + k), r0 - 0.6); s.spot('perform', p[0], 0, p[1], Math.PI * (0.75 + k) + Math.PI, { tags: ['court', 'sing'] }); }
  await tick();
  // start a round: you on the step you stand by (or the treble), the others a bar behind, each a voice of its own
  let running = false, last = { who: who0, at: String(hr0).padStart(2, '0') + ':' + mins, n: 3 };
  const playRound = async (gm, k0) => {
    if (running) return; running = true;
    const bar = 2.2, beat = bar / 4;
    for (let v = 0; v < 4; v++) {
      const k = (k0 + v) % 4, p = P(ang(k, 0.5), (r0 + R) / 2), delay0 = v * bar;
      for (let rep = 0; rep < 2; rep++) for (let b = 0; b < 4; b++) for (let i = 0; i < 4; i++) {
        const t = delay0 + (rep * 4 + b) * bar + i * beat;
        if (gm.audio && gm.audio.horn) gm.audio.horn(ROUND[b][i] + SHIFT[k], { pos: toL(gm, s, p[0], 1.3, p[1]), kind: 'reed', length: beat * (i === 3 && b === 3 ? 1.9 : 0.92), vol: 0.32, radius: 7, delay: t });
      }
      setTimeout(() => { const l = lamps[k]; if (l && l.color) { l.color[0] = base[0] * 2.2; l.color[1] = base[1] * 2.2; l.color[2] = base[2] * 2.2; } }, delay0 * 1000);
      setTimeout(() => { const l = lamps[k]; if (l && l.color) { l.color[0] = l.color[1] = l.color[2] = 0.001; } }, (delay0 + 8 * bar) * 1000);
    }
    setTimeout(() => { running = false; }, (3 * bar + 8 * bar + 0.5) * 1000);
  };
  for (let k0 = 0; k0 < 4; k0++) { const ip = P(ang(k0, 0.5), (r0 + R) / 2); s.interact({ x: ip[0], y: H[k0] + 0.6, z: ip[1], radius: 1.7, prompt: 'Start a round on the ' + PARTS[k0].toLowerCase() + ' step', onUse: async (gm) => {
    playRound(gm, k0);
    custom(gm, 'The answering round');
    const hh = gm.clock ? Math.floor(gm.clock.hours) : 13, mm = gm.clock ? Math.floor((gm.clock.hours % 1) * 60) : 0;
    last = { who: 'you', at: String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'), n: 3 };
    gm.flags['carillon-rounds'] = (gm.flags['carillon-rounds'] || 0) + 1;
    if (gm.ui) gm.ui.toast('You start it on the ' + PARTS[k0].toLowerCase() + ' step. A bar later the ' + PARTS[(k0 + 1) % 4].toLowerCase() + ' answers, then the others.', { kind: 'info', dur: 7 });
  } }); }
  s.interact({ x: sp[0] + 0.5, y: 1.3, z: sp[1], radius: 1.5, prompt: 'Read the slate', onUse: (gm) => sayG(gm, 'The four steps', [
    'Last round started here: ' + (last.who === 'you' ? 'you' : last.who) + ', ' + last.at + '. Answered by: ' + last.n + ' steps.',
    'You start it. Somebody always answers. That is the rule, and it has never been broken in this court.',
    pick(seed, 9, ['Chalked lower down, in a child’s hand: "Bass step is Uncle\'s. He does not sing. He is still the bass."', 'Lower down: "The step game. Move only when your step sings. Hopping counts as moving."', 'Lower down, in pencil: "Ninth in the league. Answered by: everybody."']),
  ]) });
  if (game.params && game.params.citylog) console.log('[carillon] ' + info.key + ' middle foursteps R ' + R.toFixed(1) + ' ' + Math.round(trisOf(s) - tris0) + ' tris, 4 lights, ' + (performance.now() - T0).toFixed(0) + ' ms');
});

// ---------------------------------------------------------------- the bell post
// A bronze bell 0.3 m across in a small frame on a post, swinging fore and aft, a violet lamp beside it that lights
// while the bell swings. The child's table rings it once for every birth in the block; for a death the clapper is
// wrapped in felt and the lamp left lit a week. In the felt quarters the bell is tied in felt and only the lamp is used;
// in the hand quarters the lamp is the point, and big enough to be seen from the top terrace.
registerMiddle('bellpost', async (s, c) => {
  const { g, CX, CZ, info, game, tick } = c, T0 = performance.now(), tris0 = trisOf(s), seed = info.seed >>> 0, rid = regionOf(c);
  const tied = rid === 'felt', bigLamp = rid === 'hands', mourning = !tied && seed % 9 === 4;
  const births = 6 + (seed % 23), weeks = 1 + ((seed >>> 3) % 4) + (mourning ? 1 : 0);
  const PH = 3.0, AX = 3.42;                               // the post's top and the bell's axle
  const felt = '#3a393f';
  // a round plinth with four benches facing it, the post, the frame
  g.mat('stone', CA.stone); g.lathe(CX, CZ, [[1.1, 0], [1.1, 0.32], [1.0, 0.36], [0, 0.36]], { segs: 20 });
  g.mat('cast', CA.bronze, { rough: -0.2 }); g.lathe(CX, CZ, [[1.02, 0.36], [1.02, 0.375], [0.95, 0.375]], { segs: 20 });
  g.mat('cast', '#2e2a28', { rough: -0.1 }); g.tube([[CX, 0.36, CZ], [CX, PH, CZ]], [0.09, 0.06], { segs: 10 });
  // the frame: two cheeks along the axle (x), a crosshead, the axle
  for (const sx of [-1, 1]) g.box(CX + sx * 0.26 - 0.03, PH - 0.05, CZ - 0.06, CX + sx * 0.26 + 0.03, AX + 0.12, CZ + 0.06);
  g.box(CX - 0.32, PH - 0.08, CZ - 0.08, CX + 0.32, PH, CZ + 0.08);
  g.mat('cast', CA.bronze, { rough: -0.25 }); g.tube([[CX - 0.27, AX, CZ], [CX + 0.27, AX, CZ]], 0.018, { segs: 6 });
  s.flush({ tier: 's', cast: true }); s.post(CX, CZ, 1.1, 0, 0.36); s.post(CX, CZ, 0.1, 0, PH);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; bench(s, CX + Math.sin(a) * 3.6, CZ + Math.cos(a) * 3.6, a, { tags: ['court'], w: 1.8 }); }
  await tick();
  // the bell itself, on its own so it can swing: headstock, crown, waist, lip, and the clapper (felted for a death)
  const bell = mover(s, [CX, AX, CZ], (G) => {
    G.mat('wood', CA.umber); G.box(-0.2, -0.04, -0.05, 0.2, 0.04, 0.05);
    G.mat('cast', CA.bronze, { rough: -0.3 });
    G.lathe(0, 0, [[0.0, -0.04], [0.06, -0.045], [0.08, -0.07], [0.085, -0.13], [0.1, -0.22], [0.15, -0.3], [0.155, -0.33], [0.13, -0.33], [0.08, -0.12], [0, -0.1]], { segs: 18 });
    G.mat(mourning || tied ? 'felt' : 'cast', mourning || tied ? felt : shadeHex(CA.bronze, 0.6)); G.tube([[0, -0.1, 0], [0, -0.3, 0]], 0.01, { segs: 5 }); G.ball(0, -0.31, 0, 0.03, 0.03, 0.03, { segs: 8, rings: 5 });
    if (tied) { G.mat('felt', felt); G.lathe(0, 0, [[0.16, -0.16], [0.17, -0.2], [0.17, -0.27], [0.16, -0.3]], { segs: 18 }); }
  }, { radius: 0.5 });
  if (tied) { g.mat('felt', felt); g.tube([[CX, AX - 0.25, CZ], [CX + 0.1, PH - 0.3, CZ + 0.12], [CX + 0.02, PH - 0.6, CZ + 0.08]], 0.012, { segs: 5 }); s.flush({ tier: 'd' }); }
  // the violet lamp on its bracket beside the bell: dull glass always, lit glass shown while it swings (or all week)
  const lr = bigLamp ? 0.22 : 0.13, lx = CX + 0.62, ly = PH - 0.15;
  g.mat('cast', '#2e2a28'); g.tube([[CX, PH - 0.3, CZ], [lx, PH - 0.3, CZ], [lx, ly + lr + 0.06, CZ]], 0.02, { segs: 6 });
  g.mat('glaze', mixHex(CA.violet, '#2b1838', 0.45), { rough: -0.2 }); g.ball(lx, ly, CZ, lr, lr * 1.25, lr, { segs: 14, rings: 9 });
  g.mat('cast', CA.bronze, { rough: -0.2 }); g.lathe(lx, CZ, [[lr * 0.5, ly + lr * 1.15], [lr * 0.6, ly + lr * 1.3], [0, ly + lr * 1.45]], { segs: 12 });
  s.flush({ tier: 's', cast: true });
  const glow = mover(s, [lx, ly, CZ], (G) => { G.mat('diffuser', CA.violet, { emissive: bigLamp ? 7 : 4.5, lamp: false }); G.ball(0, 0, 0, lr + 0.008, lr * 1.25 + 0.008, lr + 0.008, { segs: 14, rings: 9 }); }, { radius: 0.4, far: 160 });
  const lamp = s.light({ at: [lx, ly, CZ], color: CA.violet, power: 0.001, range: bigLamp ? 16 : 9 });
  const base = [0.56, 0.42, 0.95], lampPow = bigLamp ? 6.5 : 3.2;
  const setLamp = (on) => { if (glow) glow.hide(!on); if (lamp && lamp.color) { const k = on ? lampPow : 0.001; lamp.color[0] = base[0] * k; lamp.color[1] = base[1] * k; lamp.color[2] = base[2] * k; } };
  setLamp(mourning);
  if (bell) bell.swing(0);
  // the card under glass on the post
  g.mat('glaze', '#dfe6ea', { rough: -0.3 }); g.box(CX - 0.11, 1.35, CZ + 0.085, CX + 0.11, 1.6, CZ + 0.095);
  g.mat('paper', CA.cream); g.box(CX - 0.1, 1.36, CZ + 0.08, CX + 0.1, 1.59, CZ + 0.085); s.flush({ tier: 'd' });
  // people: the child's table comes to ring it; elders on the benches; somebody always looking up at the lamp
  s.spot('stand', CX + 0.2, 0.36, CZ - 0.8, 0, { tags: ['court', 'kids'] });
  s.spot('stand', CX - 0.7, 0.36, CZ + 0.5, Math.PI * 0.7, { tags: ['court', 'read'] });
  await tick();
  // ringing: one swing up, one stroke, and the bell settles over twenty seconds with the lamp lit
  let swingT = -1, struck = false;
  const ring = (gm) => {
    if (swingT >= 0) return; swingT = 0; struck = false;
    if (!mourning) setLamp(true);
    custom(gm, 'The bell post');
  };
  const stroke = (gm) => {
    if (!gm.audio || !gm.audio.bell || !gm.toListener) return;
    gm.audio.bell(81, { pos: toL(gm, s, CX, AX - 0.2, CZ), size: 'hand', vol: 1.0, radius: 22, muffled: mourning });
  };
  // a birth to ring today in about a block in three, at an hour of its own; it rings when the hour comes
  const birthHr = (day) => { const h = ((seed >>> 2) + day * 977) % 3 === 0 ? 9 + ((seed + day * 131) % 11) + ((seed >>> 6) % 4) / 4 : -1; return h; };
  let rungDay = -1;
  s.every((dt, gm) => {
    if (swingT >= 0) {
      swingT += dt;
      const t = swingT, amp = t < 1.1 ? Math.sin(t / 1.1 * Math.PI / 2) * 1.15 : 1.15 * Math.exp(-(t - 1.1) / 7);
      const a = tied ? 0 : amp * Math.cos(Math.max(0, t - 1.1) * 2.6);
      if (bell) bell.swing(a);
      if (!struck && t >= 1.1 && !tied) { struck = true; stroke(gm); }
      if (t > 22) { swingT = -1; if (bell) bell.swing(0); if (!mourning) setLamp(false); }
      return;
    }
    const day = gm && gm.clock ? gm.clock.day : 1, hr = gm && gm.clock ? gm.clock.hours : 13, bh = birthHr(day);
    if (bh > 0 && rungDay !== day && hr >= bh && hr < bh + 0.25) { rungDay = day; ring(gm); }
  });
  const card = tied
    ? ['Under glass: "Lit this year: ' + births + ' births. Lit: ' + weeks + ' weeks."', 'The bell is tied in charcoal felt, clapper and all. In this quarter the lamp does the ringing.']
    : ['Under glass: "Rung this year: ' + births + ' births. Lit: ' + weeks + ' weeks."', mourning ? 'The clapper is wrapped in felt and the violet lamp is lit. A name on a card tucked in the frame, and a week’s date.' : 'One bell, one stroke, fore and aft: the axis flies true. The children’s table rings it once for every birth in the block.'];
  if (bigLamp) card.push('The lamp was the hand quarters’ doing: you see a birth from the top terrace before anybody can tell you. It is on every bell post in the drum now.');
  s.interact({ x: CX, y: 1.5, z: CZ + 0.9, radius: 1.8, prompt: 'Read the card on the bell post', onUse: async (gm) => {
    await sayG(gm, 'The bell post', card);
    const day = gm.clock ? gm.clock.day : 1, bh = birthHr(day);
    if (tied || mourning || swingT >= 0) return;
    if (bh > 0 && rungDay !== day && gm.ui && gm.ui.choose) {
      const v = await busy(gm, () => gm.ui.choose('A child from the children’s table', 'There is a baby on the third terrace, born this morning. Will you help ring it?', [{ label: 'Pull the rope', value: 'y' }, { label: 'Let them do it', value: '' }]));
      rungDay = day; ring(gm);
      if (v && gm.ui) gm.ui.toast('One pull. The bell goes up, speaks once, and swings itself quiet. The violet lamp is lit for the terraces.', { kind: 'info', dur: 7 });
    } else await sayG(gm, 'A child from the children’s table', [pick(seed, 21, ['Nobody has been born today. It waits. It is good at waiting.', 'You can only ring it for a birth. Ask again tomorrow; somebody is always about to be born.', 'Not today. When it is, you will hear it from your flat and the lamp will tell the top terrace.'])]);
  } });
  if (game.params && game.params.citylog) { const H = game.carillonLots || (game.carillonLots = {}); H[info.key + ':bellpost'] = { ring: () => ring(game), x: CX, z: CZ }; }
  if (game.params && game.params.citylog) console.log('[carillon] ' + info.key + ' middle bellpost/' + rid + (tied ? ' tied' : '') + (mourning ? ' mourning' : '') + ' ' + Math.round(trisOf(s) - tris0) + ' tris, 1 light, ' + (performance.now() - T0).toFixed(0) + ' ms');
});

export const place = { id: 'carillon-middles', name: 'Carillon: the four steps and the bell post', order: 2, always: true, build() {} };
