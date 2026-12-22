// special.spinball: the spinball court (content/drums/carillon.md, section 5, "Four more"). A court 30 by 15 m along
// the axis, 6.5 m tall inside, two terraces of standing room, the league table, a broth hatch. The ball is thrown along
// the axis to score, because a pass round the drum curves: spinward it is pushed down by 2 x 0.0572 x v, anti it is
// lifted as much. A guest throws passes (along: straight into the hoop; across: it dips or floats; across and aimed
// high: caught, as the best players do it); games are played after school and on Thursday evenings (lending, hands),
// and by the night league at 02:00 (ringside); the dials turn, the terrace cheers (in hands, a lamp flashes).
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, pick } from '../../places/lots_quiet_kit.js';
import { CR, regionOf, lookNow, someone, deckOf, hourOf, dayOf, within, bigFront, baffles, feltPanels } from './lots_special_kit.js';
import { terrace, hoop, dialFace, courtLines } from './lots_special_spinball_parts.js';
import { addSpinballPlay } from './lots_special_spinball_play.js';
import { trisOf } from './lots_centre_kit.js';
import { NAMES } from './lots_special_spinball_words.js';

const SASH = { lending: [[CR.primrose, CR.slate], [CR.primrose, CR.cream], [CR.slate, CR.cream]], ringside: [[CR.indigo, CR.slate], [CR.indigo, CR.pewter], [CR.slate, CR.cream]], hands: [[CR.violet, CR.cream], [CR.cream, CR.pewter], [CR.violet, CR.slate]] };

registerLot('special.spinball', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); };
  const t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed), reg0 = regionOf(info);
  const region = reg0 === 'ringside' || reg0 === 'hands' ? reg0 : 'lending';
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D, H = 6.5;
  const look = lookNow(seed + (info.style || 0)), dk = deckOf(info), gm = dk.g || 9.81;
  const lay = r.i(0, 2), h = hourOf(game), day = dayOf(game);
  // hours: lending and hands by day, after school and Thursday evening; ringside round the clock but for the small hours
  // before the night league, and lit at 02:00 for it
  const open = region === 'ringside' ? (within(h, 6, 23) || within(h, 1.5, 4.5)) : within(h, 8, 21);
  const thursday = day === 'Thursday' && within(h, 19, 21);
  const school = region !== 'ringside' && day !== 'Saturday' && within(h, 15.5, 17.5);
  const night = region === 'ringside' && within(h, 2, 4);
  const keeper = someone(r), nm = pick(seed, 5, NAMES), sash = SASH[region][seed % 3], sash2 = SASH[region][(seed + 1) % 3];
  const wallT = mixHex(look.pal.wall, region === 'ringside' ? CR.slate : CR.cream, region === 'ringside' ? 0.35 : 0.55);
  const K = region === 'hands' ? 4000 : region === 'ringside' ? 3500 : 3000;

  // ---------------- the plan: lobby side (low p), terrace, court, terrace, store side ----------------
  const CW = 15, TD = (lay === 2 ? 4 : 3) * 0.85, TB = (lay === 2 ? 2 : 3) * 0.85, run = 1.0;
  const q1 = D - 1.0, q0 = Math.max(1.4, q1 - 30), CL = q1 - q0;
  const fixed = CW + 2 * run + TD + TB;
  const lobbyW = Math.max(6.5, Math.min(13, (W - fixed) * 0.6)), storeW = W - fixed - lobbyW;
  const pc = lobbyW + TD + run + CW / 2, cp0 = pc - CW / 2, cp1 = pc + CW / 2;
  const doorP = Math.max(2.4, Math.min(lobbyW - 1.6, lobbyW * (lay === 1 ? 0.62 : 0.4)));
  const sp = Math.sign(L.dir(1, 0)[0]) || 1;          // +1 if +p is spinward (the frame's +x is spinward)

  // ---------------- the shell: 6.5 m inside ----------------
  L.floor(0, 0.27, W, D, 0, 'terrazzo', region === 'ringside' ? mixHex(CR.slate, '#a8a8a0', 0.6) : mixHex(CR.cream, '#b8ab94', 0.5));
  L.floor(cp0 - run, q0 - 0.4, cp1 + run, q1 + 0.4, 0.004, 'planks', region === 'hands' ? '#c9b48e' : '#b08a5e', { noCollide: true });
  const wo = { tint: wallT, mat: 'plaster', dado: { h: 1.2, mat: 'wood', tint: shadeHex(region === 'ringside' ? CR.slate : CR.umber, 0.95) }, skirt: CR.umber };
  L.wallQ(0.04, 0.3, D, 0, H, wo); L.wallQ(W - 0.04, 0.3, D, 0, H, wo); L.wallP(D - 0.04, 0, W, 0, H, wo);
  L.ceil(0, 0.27, W, D, H, 'felt', CR.oatmeal);
  await T();
  const wins = []; for (let p = 2.0; p < W - 2.0; p += 3.6) if (Math.abs(p - doorP) > 3.0) wins.push([p, 1.6]);
  const mirFlag = L.mirror; L.mirror = false;
  try { await bigFront(L, plan, { doorP, doorW: 2.2, wins, fin: look.fin, H, name: nm, letters: region === 'lending' ? CR.primrose : CR.gold, felt: region === 'ringside' ? CR.indigo : CR.slate, frame: CR.slate, inner: { tint: wallT, dado: wo.dado } }, T); } finally { L.mirror = mirFlag; }
  await T();
  // felt high on the walls, where the noise goes; felt baffles across the court under the ceiling
  const fT = region === 'ringside' ? shadeHex(CR.indigo, 1.25) : region === 'hands' ? CR.oatmeal : shadeHex(CR.oatmeal, 0.92);
  feltPanels(L, D - 0.1, 0.6, W - 0.6, 3.6, 6.2, -1, fT, 1.5);
  baffles(L, cp0 - 1, cp1 + 1, q0 + 2, q1 - 2, 6.3, 3.0, [CR.oatmeal, shadeHex(CR.oatmeal, 0.82)]);
  await T();

  // ---------------- the court: lines, hoops, terraces ----------------
  const qX = q1 - 13, qT = q1 - 9;
  const marks = [[pc, qT, 0.35], [pc - 6.2, qX, 0.5], [pc + 6.2, qX, 0.5]];
  courtLines(L, cp0, q0, cp1, q1, marks, region === 'lending' ? CR.primrose : '#efe8d6');
  const ringT = region === 'lending' ? CR.primrose : region === 'hands' ? CR.violet : CR.pewter;
  const hoopA = hoop(L, pc, q0 + 0.8, 1, { ring: ringT }), hoopB = hoop(L, pc, q1 - 0.8, -1, { ring: ringT });
  // felt pads on the end walls behind the hoops
  g.mat('felt', fT); for (let k = -3; k <= 3; k++) L.box(pc + k * 1.0 - 0.46, 0.2, D - 0.16, pc + k * 1.0 + 0.46, 2.6, D - 0.1, { bevel: 0.03 });
  s.flush({ tier: 's' });
  await T();
  const stone = region === 'ringside' ? '#8a8e92' : '#a89e8a';
  const tA = terrace(L, { pe: cp0 - run, dir: -1, q0: q0 + 1.5, q1: q1 - 1.5, n: Math.round(TD / 0.85), rise: 0.3, tread: 0.85, stone });
  await T();
  const tB = terrace(L, { pe: cp1 + run, dir: 1, q0: q0 + 1.5, q1: q1 - (lay === 0 ? 7.5 : 1.5), n: Math.round(TB / 0.85), rise: 0.3, tread: 0.85, stone });
  await T();

  // ---------------- the scoreboard: two dials on the back wall, high ----------------
  const dials = [pc - 1.7, pc + 1.7];
  dialFace(L, dials[0], 4.9, D - 0.2, -1, sash[0]); dialFace(L, dials[1], 4.9, D - 0.2, -1, sash2[0]);
  // the league's pennants high on the long walls: nine teams, two colours each, this block's among them
  const PEN = [[CR.primrose, CR.slate], [CR.plum, CR.cream], [CR.indigo, CR.primrose], [CR.slate, CR.cream], ['#7a2a30', CR.cream], [CR.violet, CR.cream], [CR.bronze, CR.charcoal], [CR.indigo, CR.pewter], [CR.rose, CR.slate]];
  for (const [pw, dir] of [[0.13, 1], [W - 0.13, -1]]) {
    for (let k = 0; k < 9; k++) {
      const q = q0 + 2 + (CL - 4) * k / 8, cc = PEN[(k + seed) % 9], mine = k === (seed >>> 2) % 9 && dir > 0, top = 5.7, bot = mine ? 3.9 : 4.3;
      g.mat('paint', cc[0]); L.box(Math.min(pw, pw + dir * 0.03), bot + (top - bot) * 0.45, q - 0.38, Math.max(pw, pw + dir * 0.03), top, q + 0.38);
      g.mat('paint', cc[1]); L.box(Math.min(pw, pw + dir * 0.03), bot, q - 0.26, Math.max(pw, pw + dir * 0.03), bot + (top - bot) * 0.45, q + 0.26);
      g.mat('cast', CR.bronze); L.box(Math.min(pw, pw + dir * 0.06), top, q - 0.45, Math.max(pw, pw + dir * 0.06), top + 0.04, q + 0.45);
    }
  }
  s.flush({ tier: 'd', cast: false });
  await T();

  const ctx = { s, lot, plan, game, L, g, W, D, H, info, seed, r, region, lay, mir, h, day, open, thursday, school, night, keeper, nm, sash, sash2, dk, gm, sp, K,
    CW, CL, q0, q1, qX, qT, pc, cp0, cp1, run, lobbyW, storeW, doorP, tA, tB, hoopA, hoopB, dials, wallT, fT, T };
  await addSpinballPlay(ctx);
  if (game && game.params && game.params.citylog) console.log('[spinball] ' + lot.id + ' ' + region + ' layout ' + lay + (mir ? ' mirrored' : '') + ', ' + W.toFixed(1) + ' x ' + D.toFixed(1) + ', court ' + CW + ' x ' + CL.toFixed(1) + ', lobby ' + lobbyW.toFixed(1) + ' store ' + storeW.toFixed(1) + ', ' + Math.round(trisOf(s) - tris0) + ' triangles (static), ' + ((s.lights ? s.lights.length : 0) - l0) + ' lights, ' + (work + performance.now() - mark).toFixed(0) + ' ms work [' + slices.join(' ') + '], ' + (performance.now() - t0).toFixed(0) + ' ms with waits');
});

export const place = { id: 'carillon-lots-special-spinball', name: 'Carillon: spinball court', order: 2, always: true, build() {} };
