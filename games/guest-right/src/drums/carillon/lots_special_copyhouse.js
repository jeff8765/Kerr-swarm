// special.copyhouse: the copy house (content/drums/carillon.md, section 5). Where choir parts are copied by hand and
// lent: a lending room inside the door (the return counter and its basket, the lending board read on both sides, the
// pulp crate); a high copy hall of two rows of up to twenty slanted desks back to back, each with its lamp, the lamps in
// a row down the spine; behind or beside it the drawers, piece then voice, on the back wall and in stacks; the binding
// bench and the sorting table. Three layouts (the rows along the front or into the depth; the stacks along either
// axis), either hand. Lending and peal differ (lots_special_copyhouse_play.js has the people, the light by the hour,
// the things to do, the sound).
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, pick } from '../../places/lots_quiet_kit.js';
import { CR, regionOf, lookNow, someone, hourOf, dayOf, within, bigFront, baffles } from './lots_special_kit.js';
import { DK, stack, drawerFace, drawerSize, ladder } from './lots_special_copyhouse_parts.js';
import { FASCIA } from './lots_special_copyhouse_words.js';
import { addCopying } from './lots_special_copyhouse_play.js';

const HL = 3.4, HB = 5.2, FB = 7.0, BAY = 8.6, END = 4.8;
function trisOf(s) { let n = 0; for (const ch of s.chunks.values()) if (ch.bufs) for (const k in ch.bufs) n += ch.bufs[k].ni; return n / 3; }

registerLot('special.copyhouse', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); };
  const t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D;
  const reg = regionOf(info), R = reg === 'peal' || reg === 'felt' || reg === 'listening' ? 'peal' : 'lending';
  const look = lookNow(seed + (info.style || 0));
  const h = hourOf(game), day = dayOf(game);
  const open = within(h, 8, 21), late = within(h, 21, 23.5), shut = !open && !late;
  const busy = R === 'peal' ? day === 'Thursday' && within(h, 15, 19) : day !== 'Saturday' && within(h, 15.5, 18.5);
  const lay = W >= 40 ? r.i(0, 2) : r.pick([0, 1, 1, 2]);

  // ---------------- colours: the region's wall through the shared tables; the design's fixed bronze, felt, paper ----------------
  const wallT = mixHex(look.pal.wall, CR.cream, 0.62), dadoT = R === 'peal' ? CR.umber : CR.slate;
  const wood = R === 'peal' ? '#5a3d28' : '#86664a', floorT = R === 'peal' ? '#7a5c42' : '#a8875e';
  const accent = R === 'peal' ? CR.plum : CR.primrose, body = R === 'peal' ? CR.plum : CR.slate;

  // ---------------- the plan ----------------
  // hall: the high bay over the desks; H(u, v) maps the row's own (u along it, v across from the spine) into (p, q)
  let hall, stacksA, side, rowAxis, stackAxis;
  if (lay === 1) {
    hall = { p0: 0, p1: BAY + 1.0, q0: FB, q1: D }; rowAxis = 'q';
    stacksA = { p0: hall.p1 + 1.9, p1: W - 10.5, q0: FB + 2.4, q1: D - 2.4 }; stackAxis = 'q';
    side = { p0: W - 10.0, p1: W - 0.4, q0: FB + 0.6, q1: D - 0.4 };
  } else {
    hall = { p0: 0, p1: W, q0: FB, q1: FB + BAY }; rowAxis = 'p';
    stacksA = { p0: 0.6, p1: W - 11.2, q0: hall.q1 + 1.9, q1: D - 2.4 }; stackAxis = lay === 2 ? 'p' : 'q';
    side = { p0: W - 10.6, p1: W - 0.4, q0: hall.q1 + 0.7, q1: D - 0.4 };
  }
  const vc = rowAxis === 'p' ? (hall.q0 + hall.q1) / 2 : (hall.p0 + hall.p1) / 2;
  const H = rowAxis === 'p' ? (u, v) => [u, vc + v] : (u, v) => [vc + v, u];
  const Hd = rowAxis === 'p' ? (du, dv) => [du, dv] : (du, dv) => [dv, du];
  const uLo = rowAxis === 'p' ? 1.6 : FB + 1.6, uHi = rowAxis === 'p' ? W - 1.2 : D - 1.0, uEnd = uHi - END;
  // the door: toward the middle in the first two layouts, toward the end opposite the counter in the third
  const cSide = r.chance(0.5) ? 1 : -1;
  const doorP = lay === 2 ? (cSide > 0 ? r.f(5.5, 8) : W - r.f(5.5, 8)) : lay === 1 ? Math.min(W - 6, hall.p1 + r.f(2.5, 5)) : W / 2 + r.f(-3, 3);

  // ---------------- the shell: floor, walls to the bay's height, the front, the ceilings ----------------
  L.floor(0, 0.27, W, D, 0, 'planks', floorT);
  const wo = { tint: wallT, mat: 'plaster', dado: { h: 1.05, mat: 'wood', tint: dadoT }, skirt: CR.umber };
  L.wallQ(0.08, 0.3, D, 0, HB, wo); L.wallQ(W - 0.08, 0.3, D, 0, HB, wo); L.wallP(D - 0.08, 0, W, 0, HB, wo);
  await T();
  const wins = []; for (let p = 2.4; p < W - 2.0; p += 4.4) if (Math.abs(p - doorP) > 3.6) wins.push([p, 1.8]);
  const nm = pick(seed, 3, FASCIA);
  const mirFlag = L.mirror; L.mirror = false;          // (bigFront flips the inner openings for a mirrored lot itself; see the ringwell)
  try { await bigFront(L, plan, { doorP, doorW: 1.8, wins, fin: look.fin, H: HL, name: nm, letters: CR.gold, felt: R === 'peal' ? CR.charcoal : CR.slate, frame: R === 'peal' ? CR.plum : CR.slate, inner: { tint: wallT, dado: { h: 1.05, mat: 'wood', tint: dadoT } } }, T); } finally { L.mirror = mirFlag; }
  await T();
  // ceilings: oatmeal felt at 3.4 round the bay; the bay at 5.2 with its upper walls, beams and felt
  const cm = ['felt', CR.oatmeal];
  L.ceil(0, 0.3, W, hall.q0, HL, cm[0], cm[1]);
  if (hall.q1 < D - 0.1) L.ceil(0, hall.q1, W, D, HL, cm[0], cm[1]);
  if (hall.p1 < W - 0.1) L.ceil(hall.p1, hall.q0, W, Math.min(hall.q1, D), HL, cm[0], cm[1]);
  L.ceil(hall.p0, hall.q0, hall.p1, hall.q1, HB, 'felt', shadeHex(CR.oatmeal, 0.92));
  const uw = { tint: mixHex(wallT, CR.cream, 0.4), mat: 'plaster', skirt: false, t: 0.16 };
  L.wallP(hall.q0, hall.p0, hall.p1, HL, HB - HL, uw);
  if (hall.q1 < D - 0.1) L.wallP(hall.q1, hall.p0, hall.p1, HL, HB - HL, uw);
  if (hall.p1 < W - 0.1) L.wallQ(hall.p1, hall.q0, hall.q1, HL, HB - HL, uw);
  s.structure(() => {
    // a deep beam along each open edge of the bay, beams across it, a bronze band at the low ceiling's line
    g.mat('wood', shadeHex(CR.umber, 0.8), { rough: -0.1 });
    L.box(hall.p0, HL - 0.4, hall.q0 - 0.15, hall.p1, HL, hall.q0 + 0.12);
    if (hall.q1 < D - 0.1) L.box(hall.p0, HL - 0.4, hall.q1 - 0.12, hall.p1, HL, hall.q1 + 0.15);
    if (hall.p1 < W - 0.1) L.box(hall.p1 - 0.12, HL - 0.4, hall.q0, hall.p1 + 0.15, HL, hall.q1);
    g.mat('wood', shadeHex(CR.umber, 0.7));
    if (rowAxis === 'p') for (let p = 3.0; p < W - 1.5; p += 3.2) L.box(p - 0.1, HB - 0.32, hall.q0, p + 0.1, HB, hall.q1);
    else for (let q = FB + 2.6; q < D - 1.0; q += 3.2) L.box(hall.p0, HB - 0.32, q - 0.1, hall.p1, HB, q + 0.1);
    g.mat('cast', CR.bronze, { rough: -0.2 }); L.box(hall.p0, HL + 0.02, hall.q0 + 0.08, hall.p1, HL + 0.08, hall.q0 + 0.11);
  });
  await T();
  // columns under the bay's open edges
  const colsAt = [];
  if (rowAxis === 'p') { for (let p = 4.0; p < W - 3; p += 8.0) colsAt.push([p, hall.q0], [p, hall.q1]); }
  else { for (let q = FB + 4.0; q < D - 3; q += 8.0) colsAt.push([hall.p1, q]); colsAt.push([hall.p1, hall.q0]); }
  for (const c of colsAt) if (Math.abs(c[0] - doorP) > 1.2) L.block(c[0] - 0.18, 0, c[1] - 0.18, c[0] + 0.18, HL - 0.4, c[1] + 0.18, 'stone', shadeHex(CR.umber, 1.15), { bevel: 0.02 });
  // felt baffles across the bay under its beams; felt on the bay's upper walls
  if (rowAxis === 'p') baffles(L, 1.0, W - 1.0, hall.q0 + 1.2, hall.q1 - 1.2, HB - 0.34, 2.0, [CR.oatmeal, shadeHex(CR.charcoal, 1.35)]);
  else baffles(L, hall.p0 + 0.8, hall.p1 - 0.8, FB + 1.4, D - 1.4, HB - 0.34, 3.2, [CR.oatmeal, shadeHex(CR.charcoal, 1.35)]);
  await T();

  // ---------------- the drawers: the long wall, then the stacks ----------------
  const sp0 = stacksA.p0, sp1 = stacksA.p1;
  const wallFace = { along: 'p', c: D - 0.56, dir: -1, a0: sp0 + 0.1, a1: sp1 - 0.1, y0: 0.14, y1: 2.5 };
  const stacks = [];
  // stacks 2.9 apart (a reading aisle between each pair), none longer than about 9.5 m: the rest of the floor is aisle
  if (stackAxis === 'q') {
    const n = Math.max(1, Math.floor((sp1 - sp0 - 0.9) / 2.9)), pitch = (sp1 - sp0 - 0.9) / n, a1 = Math.min(stacksA.q1, stacksA.q0 + 9.5);
    for (let i = 0; i <= n; i++) stacks.push({ along: 'q', c: sp0 + 0.45 + i * pitch, a0: stacksA.q0, a1 });
  } else {
    const n = Math.max(1, Math.floor((stacksA.q1 - stacksA.q0 - 0.9) / 2.9)), pitch = (stacksA.q1 - stacksA.q0 - 0.9) / n;
    const len = sp1 - sp0 - 0.8, k = Math.max(1, Math.ceil((len + 1.8) / 11.8)), rl = (len - (k - 1) * 1.8) / k;
    for (let i = 0; i <= n; i++) for (let j = 0; j < k; j++) stacks.push({ along: 'p', c: stacksA.q0 + 0.45 + i * pitch, a0: sp0 + 0.4 + j * (rl + 1.8), a1: sp0 + 0.4 + j * (rl + 1.8) + rl });
  }
  let area = (wallFace.a1 - wallFace.a0) * 2.36; for (const st of stacks) area += 2 * (st.a1 - st.a0) * 1.9;
  const dsz = drawerSize(area, 4600);
  L.block(wallFace.a0 - 0.1, 0, D - 0.56, wallFace.a1 + 0.1, 2.58, D - 0.1, 'wood', wood, { bevel: 0.01 });
  drawerFace(L, Object.assign({ wood, colW: dsz.colW, rowH: dsz.rowH, per: 5 }, wallFace));
  s.structure(() => { g.mat('cast', CR.bronze, { rough: -0.2 }); L.tube([[wallFace.a0, 2.38, D - 0.66], [wallFace.a1, 2.38, D - 0.66]], 0.018, { segs: 6 }); });
  await T();
  for (const st of stacks) { st.f = stack(L, Object.assign({ h: 2.1, wood, colW: dsz.colW, rowH: dsz.rowH, per: 4 }, st)); await T(); }
  const ldP = sp0 + (sp1 - sp0) * r.f(0.3, 0.7); ladder(L, ldP, D - 1.25, 0, 1, 2.38, '#7a5a3e');
  await T();

  // ---------------- the rest goes on in the play file: desks, the lending room, the side room, light, people, uses ----------------
  const c = { s, lot, plan, game, L, g, W, D, info, seed, r, R, reg, look, h, day, open, late, shut, busy, lay, mir, wallT, dadoT, wood, floorT, accent, body,
    hall, stacksA, side, rowAxis, stackAxis, vc, H, Hd, uLo, uHi, uEnd, doorP, cSide, stacks, wallFace, dsz, ldP, nm, T, HL, HB, FB, someone };
  await addCopying(c);
  if (game && game.params && game.params.citylog) {
    let mt = 0; for (const m of (c.movers || [])) if (m && m.mesh && m.mesh.geometry) { const gg = m.mesh.geometry; mt += (gg.index ? gg.index.count : gg.attributes.position.count) / 3; }
    console.log('[copyhouse] ' + lot.id + ' ' + R + ' (' + reg + '), layout ' + lay + (mir ? ' mirrored' : '') + ', W ' + W.toFixed(1) + ' D ' + D.toFixed(1) + ', ' + (c.nDesks || 0) + ' desks, ' + stacks.length + ' stacks, ' + (shut ? 'shut' : late ? 'late' : busy ? 'busy' : 'open') + ': ' + Math.round(trisOf(s) - tris0 + mt) + ' triangles, ' + ((s.lights ? s.lights.length : 0) - l0) + ' lights, ' + (work + performance.now() - mark).toFixed(0) + ' ms work [' + slices.join(' ') + ' ' + Math.round(performance.now() - mark) + '], ' + (performance.now() - t0).toFixed(0) + ' ms with waits');
  }
  void DK; void someone;
});

export const place = { id: 'carillon-lots-special-copyhouse', name: 'Carillon: copy house', order: 2, always: true, build() {} };
