// special.ringwell: the practice tower (content/drums/carillon.md, section 5). A square ringing floor 12 m across under
// a well that rises to 7 m (the rest of the room keeps to 3.4); in the well a frame at 5.2 to 6.8 m holding six bells
// (eight in some blocks), treble 0.45 m to tenor 0.8 m, every wheel turning along the axis. Ropes come down through a
// guide ring to striped sallies at chest height. Round the floor: tiered benches on two sides, the peal-board wall,
// the rope room, the learners' dumb bell, a felt-lined lobby with two doors. Half-muffled. The bells swing at this
// deck's speed (a bell is a pendulum: 1 / sqrt(g) slower) in time with what is heard; Thursday 19:00 to 22:00 a practice
// rings by itself; at other hours a guest can ask for a touch, call the changes, try the dumb bell, take the treble.
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, pick } from '../../places/lots_quiet_kit.js';
import { CR, lookNow, someone, deckOf, hourOf, dayOf, within, mover, bigFront } from './lots_special_kit.js';
import { RW, ringPlan, drawBell, drawRope, drawFrame, drawWell, feltRun } from './lots_special_ringwell_parts.js';
import { addRinging } from './lots_special_ringwell_play.js';
import { trisOf } from './lots_centre_kit.js';
import { names, RULE_PLATE, thanksBoard } from './lots_special_ringwell_words.js';

const SALLIES = [[CR.indigo, CR.cream, '#9b2f3a'], [CR.plum, CR.cream, CR.gold], [CR.indigo, CR.primrose, CR.cream], [CR.slate, CR.cream, CR.violet], [CR.plum, CR.primrose, CR.indigo], ['#7a2a30', CR.cream, CR.indigo]];
const BOARDS = ['#1f1a17', '#2b1838', '#22262b', '#2a1f1a', '#3a1f24'];
const FRAMES = ['#5a4636', '#4a3a2e', '#3f3a36', '#6a5038'];

registerLot('special.ringwell', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); }, t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D;
  const look = lookNow(seed + (info.style || 0)), dk = deckOf(info), gf = info.g || 1;
  const band = info.band || (gf > 0.85 ? 'low' : gf < 0.62 ? 'high' : 'middle');
  const nb = r.chance(0.32) ? 8 : 6, lay = r.i(0, 2);
  const h = hourOf(game), day = dayOf(game);
  const practice = day === 'Thursday' && within(h, 19, 22);
  const quarterSat = r.chance(0.5), quarter = !practice && quarterSat && day === 'Saturday' && within(h, 10, 12);
  const classDay = r.chance(0.5) ? 'Wednesday' : 'Friday', klass = !practice && day === classDay && within(h, 16, 19);
  const open = within(h, 8, 22.5), night = !open;
  const keeper = someone(r), captain = someone(r), teacher = someone(r);
  const nm = pick(seed, 1, names(nb));
  const bands = []; for (let k = 0; k < 4; k++) bands.push(SALLIES[(seed + k * 2) % SALLIES.length]);
  const sally = bands[0], frameT = FRAMES[seed % FRAMES.length];
  const row = (nb === 8 ? 2.35 : 1.95) / Math.sqrt(gf);
  const { WH, H, HT } = RW;

  // ---------------- the plan: where the floor, the benches and the rooms go (three layouts, either hand) ----------------
  const qc = D - WH - (lay === 2 ? 6.2 : 4.4), pc = lay === 1 ? W - WH - 5.6 : W / 2;
  const p0 = pc - WH, p1 = pc + WH, q0 = qc - WH, q1 = qc + WH, LQ = 4.4;
  const doorP = lay === 1 ? Math.max(4, p0 + r.f(0.5, 2.5)) : pc + r.f(-1.5, 1.5);
  const innerP = doorP + (r.chance(0.5) ? 1.1 : -1.1);
  const wallT = mixHex(look.pal.wall, CR.cream, 0.6), dadoT = shadeHex(CR.umber, 0.95);

  // ---------------- the shell ----------------
  L.floor(0, 0.27, W, D, 0, 'terrazzo', mixHex(CR.cream, '#b8ab94', 0.5));
  const wo = { tint: wallT, mat: 'plaster', dado: { h: 1.05, mat: 'wood', tint: dadoT }, skirt: CR.umber };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo); L.wallP(D - 0.08, 0, W, 0, H, wo);
  await T();
  const wins = []; for (let p = 2.2; p < W - 2.0; p += 4.2) if (Math.abs(p - doorP) > 4.0) wins.push([p, 1.7]);
  // (bigFront flips the inner wall's openings when L.mirror is set, but L.wallP already measures from local p = 0:
  // hide the flag for the call so the inner openings line up with the door and windows in a mirrored lot)
  const mirFlag = L.mirror; L.mirror = false;
  try { await bigFront(L, plan, { doorP, doorW: 1.8, wins, fin: look.fin, H, name: nm[0], letters: CR.gold, felt: CR.charcoal, frame: CR.plum, inner: { tint: wallT, dado: { h: 1.05, mat: 'wood', tint: dadoT } } }, T); } finally { L.mirror = mirFlag; }
  await T();
  const wl = drawWell(L, { pc, qc, wall: mixHex(CR.cream, wallT, 0.4), ceil: CR.oatmeal, beam: shadeHex(CR.umber, 0.8), col: CR.umber, lowCeil: ['felt', CR.oatmeal] });
  await T();
  // the ringing floor: boards inside a stone border, a felt mat under every rope
  L.floor(pc - RW.FH, qc - RW.FH, pc + RW.FH, qc + RW.FH, 0.012, 'planks', '#8a6a48', { noCollide: true });
  s.structure(() => {
    g.mat('stone', CR.umber); for (const [a, b, c, d] of [[-6.2, -6.2, 6.2, -6.0], [-6.2, 6.0, 6.2, 6.2], [-6.2, -6.0, -6.0, 6.0], [6.0, -6.0, 6.2, 6.0]]) L.box(pc + a, 0, qc + b, pc + c, 0.025, qc + d, { faces: 'yYpPqQ' });
  });
  await T();

  // ---------------- the ring: frame, bells and ropes ----------------
  const ring = ringPlan(nb, pc, qc);
  drawFrame(L, ring, { pc, qc, frame: frameT });
  s.detail(() => { for (const b of ring) { g.mat('felt', k2(b.i) ? CR.charcoal : shadeHex(CR.charcoal, 1.2)); L.lathe(b.stand[0], b.stand[1], [[0.55, 0.014], [0.56, 0.03], [0, 0.03]], { segs: 16 }); } });
  function k2(i) { return i % 2 === 0; }
  await T();
  const bells = [];
  for (const b of ring) {
    const m = mover(L, [b.pp, RW.PY, b.pq], (Hh) => drawBell(Hh, b, RW.PY, { wood: frameT }), { radius: 1.1, far: 80 });
    const rp = mover(L, [b.rp, 0, b.rq], (Hh) => drawRope(Hh, b.rp, b.rq, RW.GR + 0.35, bands[b.i % bands.length]), { radius: 2.6, cy: 2, far: 60 });
    bells.push({ b, m, rope: rp });
    if (b.i % 2 === 1) await T();
  }
  await T();

  // ---------------- the lobby: felt-lined, two doors ----------------
  const lp0 = doorP - 2.4, lp1 = doorP + 2.4;
  const lw = { tint: CR.charcoal, mat: 'felt', skirt: false };
  L.wallQ(lp0, 0.34, LQ, 0, H, lw); L.wallQ(lp1, 0.34, LQ, 0, H, lw);
  L.wallP(LQ, lp0, lp1, 0, H, Object.assign({ openings: [{ at: innerP - lp0 - 0.7, w: 1.4, h: 2.3 }] }, lw));
  feltRun(L, 'q', lp0 + 0.08, 1, 0.5, LQ - 0.1, 0.1, 2.6, [CR.charcoal, shadeHex(CR.charcoal, 1.25)], 1.0);
  feltRun(L, 'q', lp1 - 0.08, -1, 0.5, LQ - 0.1, 0.1, 2.6, [CR.charcoal, shadeHex(CR.charcoal, 1.25)], 1.0);
  s.structure(() => {
    // the inner door: plum leaves standing open, a bronze plate, the felt curtain on a rail
    g.mat('paint', CR.plum, { rough: -0.1 });
    for (const sg of [-1, 1]) { const e = innerP + sg * 0.7; L.box(e, 0.02, LQ + 0.1, e + sg * 0.06, 2.25, LQ + 0.8); }
    g.mat('cast', CR.bronze, { rough: -0.2 }); L.tube([[innerP - 1.2, 2.38, LQ + 0.12], [innerP + 1.2, 2.38, LQ + 0.12]], 0.016, { segs: 5 });
    g.mat('paint', shadeHex(CR.charcoal, 0.8)); L.box(lp0, 2.75, 0.34, lp1, 2.8, LQ, { faces: 'yY' });
  });
  g.mat('felt', CR.plum, { sway: 0.1 });
  for (const sg of [-1, 1]) { const e0 = innerP + sg * 0.72, e1 = innerP + sg * 1.25; L.sheet([e0, 2.36, LQ + 0.14], [e1, 2.36, LQ + 0.14], [e1, 0.03, LQ + 0.18], [e0, 0.03, LQ + 0.18], { sag: 0.03, ripple: 0.05, nu: 4, nv: 4 }); }
  s.flush({ tier: 'd', cast: false });
  L.floor(lp0, 0.34, lp1, LQ, 0.01, 'felt', shadeHex(CR.plum, 0.8), { noCollide: true });
  await T();
  L.sign({ kind: 'plate', text: RULE_PLATE[0], lines: [RULE_PLATE[1]] }, innerP + (innerP > doorP ? -1.25 : 1.25), 1.55, LQ - 0.09, [0, -1], { w: 0.5, h: 0.22 });
  const th = thanksBoard(seed);
  await T();
  L.sign({ kind: 'notice', title: th[0], lines: th.slice(1) }, lp0 + 0.16, 1.5, 2.4, [1, 0], { w: 0.62, h: 0.78 });
  L.lamp('sconce', lp1 - 0.1, 2.15, 2.4, { faceL: [-1, 0], clip: L.clip(lp0, 0.3, lp1, LQ, -0.2, H + 0.1, 0.02), power: 0.5, K: 2700, range: 4 });
  L.path([[doorP, 1.2], [doorP, 2.4], [innerP, LQ - 0.6], [innerP, LQ + 1.2]], { width: 1.1 });
  await T();

  // ---------------- the build goes on in the furniture and the play (lots_special_ringwell_play.js) ----------------
  const ctx = { s, lot, plan, game, L, g, W, D, info, seed, r, dk, gf, band, nb, lay, mir, h, day, practice, quarter, quarterSat, klass, classDay, open, night,
    keeper, captain, teacher, nm, bands, sally, frameT, row, pc, qc, p0, p1, q0, q1, LQ, doorP, innerP, lp0, lp1, wallT, dadoT, wl, ring, bells, BOARDS, look, T };
  await addRinging(ctx);
  if (game && game.params && game.params.citylog) { let mt = 0; for (const e of bells) for (const m of [e.m, e.rope]) if (m && m.mesh && m.mesh.geometry) { const gg = m.mesh.geometry; mt += (gg.index ? gg.index.count : gg.attributes.position.count) / 3; } console.log('[ringwell] ' + lot.id + ' ' + nb + ' bells, layout ' + lay + (mir ? ' mirrored' : '') + ', ' + band + ' ' + gf.toFixed(2) + ' g: ' + Math.round(trisOf(s) - tris0 + mt) + ' triangles (' + Math.round(mt) + ' moving), ' + ((s.lights ? s.lights.length : 0) - l0) + ' lights, ' + (work + performance.now() - mark).toFixed(0) + ' ms work [' + slices.join(' ') + ' ' + Math.round(performance.now() - mark) + '], ' + (performance.now() - t0).toFixed(0) + ' ms with waits'); }
});

export const place = { id: 'carillon-lots-special-ringwell', name: 'Carillon: practice tower', order: 2, always: true, build() {} };
