// special.lending: the lending house as a lot of its own (content/drums/carillon.md, section 5, "Four more"). In the
// lending quarters it is part of the hall (centre.lending); in felt quarters, the listening decks and ringside it
// stands alone. Hand lamps, blankets, ear trumpets, ladders, big pots, folding tables for namings, sewing machines, a
// spinball net: anything a household needs twice a year, on shelves by weight with numbered tags (light at the top,
// heavy at the bottom, the biggest racked on the floor), a counter with a stamp, and the lending board. Borrow a thing
// (the keeper stamps a card, a gap opens on its shelf and the day's Out goes up) and bring it back. New mass is about
// 25 kWh a kilogram: a 6 kg ladder new is 150 kWh, and four shared by four hundred households save 59,400.
import { registerLot, note } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, pick, sitAWhile } from '../../places/lots_quiet_kit.js';
import { CR, regionOf, lookNow, someone, firstOf, hourOf, within, found, custom, tally, bump, tell, choose, mover, n0, bigFront } from './lots_special_kit.js';
import { trisOf } from './lots_centre_kit.js';
import { wb, numeral, onRight } from './lots_special_quiethouse_parts.js';
import { staticD, drawThing, SIZE } from './lots_special_lending_parts.js';
import { THINGS, STOCK, NAME, PLATE, boardLines, backLines, LOST, KEEPER, SUM, BORROWED, STAMP, RETURNED, SHUT, CARD, RETURNS_SLOT } from './lots_special_lending_words.js';

const H = 3.4;
const BANDS = { top: [3], mid: [2, 1], low: [0, 1], floor: [] };
function setFlag(game, key, v) { if (!game.flags) return; game.flags[key] = v; if (game.story && game.story.persist) game.story.persist(); }

registerLot('special.lending', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); }, t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D, SD = staticD(L);
  const reg0 = regionOf(info), reg = reg0 === 'listening' || reg0 === 'ringside' ? reg0 : 'felt';
  const look = lookNow(seed + (info.style || 0)), h = hourOf(game);
  const open = reg === 'felt' ? within(h, 9, 21) : reg === 'listening' ? within(h, 10, 17) : within(h, 7, 3);
  const lay = r.i(0, 2), keeper = someone(r), keepN = firstOf(keeper), n4 = (k) => (seed >>> k) % 4;
  const stock = STOCK[reg], lend = stock.slice(0, 6);
  const outIdx = tally(game, 'cr.lend.out:' + lot.id);            // what the player has out from here (index + 1)
  const wallT = mixHex(look.pal.wall, reg === 'listening' ? CR.rose : reg === 'ringside' ? CR.slate : CR.oatmeal, 0.45);
  const dadoT = shadeHex(reg === 'ringside' ? CR.slate : CR.umber, 0.85), feltT = mixHex(look.felt[0] || CR.charcoal, CR.charcoal, 0.4);

  // ---------------- the shell and the front ----------------
  L.floor(0, 0.27, W, D, 0, reg === 'ringside' ? 'terrazzo' : 'planks', reg === 'ringside' ? '#9a958a' : '#8a6a48');
  L.ceil(0, 0.3, W, D, H, 'felt', mixHex(CR.oatmeal, wallT, 0.3));
  const wo = { tint: wallT, mat: 'plaster', dado: { h: 1.0, mat: 'wood', tint: dadoT }, skirt: CR.umber };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo); L.wallP(D - 0.08, 0, W, 0, H, wo);
  await T();
  const dP = [W * 0.3, W * 0.5, W * 0.7][r.i(0, 2)];
  const wins = []; for (let p = 1.9; p < W - 1.6; p += 3.1) if (Math.abs(p - dP) > 3.0) wins.push([p, 2.2]);
  const mirFlag = L.mirror; L.mirror = false;
  try { await bigFront(L, plan, { doorP: dP, doorW: 1.8, wins, sill: 0.7, top: 2.5, fin: look.fin, H, name: NAME[reg][n4(3)], letters: reg === 'ringside' ? CR.cream : CR.gold, glow: open ? 1.1 : 0.4, felt: reg === 'felt' ? feltT : null, frame: dadoT, inner: { tint: wallT, dado: { h: 1.0, mat: 'wood', tint: dadoT } } }, T); } finally { L.mirror = mirFlag; }
  L.sign({ kind: 'plate', text: PLATE[reg][0], lines: [PLATE[reg][1]] }, dP + 1.65, 1.5, -0.008, [0, -1], { w: 0.5, h: 0.22 });
  // the returns slot in the door's reveal, with a felt flap
  g.mat('cast', CR.bronze, { rough: -0.2 }); L.box(dP - 1.12, 0.85, 0.05, dP - 0.92, 0.95, 0.42); g.mat('felt', CR.charcoal); L.box(dP - 1.1, 0.87, 0.04, dP - 0.94, 0.93, 0.05); s.flush({ tier: 'd' });
  await T();

  // ---------------- the counter across the room, a gap at one end ----------------
  const QC = 5.0 + r.f(0, 0.9), gapHi = r.chance(0.5), pc0 = gapHi ? 1.0 : 3.2, pc1 = gapHi ? W - 3.2 : W - 1.0;
  const body = reg === 'listening' ? shadeHex(CR.rose, 0.7) : reg === 'ringside' ? CR.indigo : shadeHex(CR.charcoal, 1.2);
  L.block(pc0, 0, QC - 0.3, pc1, 0.88, QC + 0.3, 'paint', body, { bevel: 0.01 });
  g.mat('paint', shadeHex(body, 1.2)); for (let p = pc0 + 0.1; p < pc1 - 0.5; p += 0.8) L.box(p + 0.05, 0.15, QC - 0.31, p + 0.7, 0.75, QC - 0.3);
  L.block(pc0 - 0.03, 0.88, QC - 0.33, pc1 + 0.03, 0.93, QC + 0.33, 'wood', '#7a5a3e', { bevel: 0.01, noCollide: true });
  // on it: the stamp and its pad, the card drawers, a ledger, a jar of numbered tags
  const kc = (pc0 + pc1) / 2 + r.f(-2, 2);
  g.mat('wood', '#4a3426'); L.cyl(kc, 0.93, QC, 0.035, 0.03, { segs: 8 }); L.tube([[kc, 0.96, QC], [kc, 1.06, QC]], 0.012, { segs: 5 }); L.ball(kc, 1.08, QC, 0.025, 0.025, { segs: 6, rings: 4 });
  g.mat('felt', CR.plum); L.box(kc + 0.1, 0.93, QC - 0.07, kc + 0.24, 0.945, QC + 0.07);
  const dw = gapHi ? pc0 + 0.55 : pc1 - 0.55;
  L.block(dw - 0.4, 0.93, QC - 0.25, dw + 0.4, 1.33, QC + 0.25, 'wood', '#5a3d28', { noCollide: true });
  g.mat('wood', '#6a4a32'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const p = dw - 0.36 + j * 0.18, y = 0.97 + i * 0.12; L.box(p + 0.01, y, QC - 0.26, p + 0.17, y + 0.1, QC - 0.25); }
  g.mat('cast', CR.bronze); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) L.box(dw - 0.29 + j * 0.18, 1.01 + i * 0.12, QC - 0.27, dw - 0.25 + j * 0.18, 1.03 + i * 0.12, QC - 0.26);
  g.mat('paper', CR.paper); L.box(kc - 0.6, 0.93, QC - 0.18, kc - 0.25, 0.97, QC + 0.12); g.mat('weave', CR.slate); L.box(kc - 0.61, 0.93, QC - 0.19, kc - 0.24, 0.94, QC + 0.13);
  s.flush({ tier: 'd' });
  L.prop('crock', kc + 0.55, 0.93, QC + 0.05, 0, { glaze: CR.cream, h: 0.18, r: 0.07 }, { noCollide: true });
  if (reg === 'listening') L.prop('chair', kc, 0, QC + 0.85, L.yaw(0, -1), { wood: '#6a4a32', seat: CR.rose });
  await T();
  // when shut, a felt curtain drawn along the counter on a rail
  if (!open) {
    g.mat('cast', CR.bronze); L.tube([[pc0, 2.4, QC - 0.4], [pc1, 2.4, QC - 0.4]], 0.015, { segs: 5 });
    g.mat('felt', feltT, { sway: 0.05 }); L.sheet([pc0, 2.38, QC - 0.4], [pc1, 2.38, QC - 0.4], [pc1, 0.95, QC - 0.42], [pc0, 0.95, QC - 0.42], { sag: 0.03, ripple: 0.06, nu: 16, nv: 3 });
    s.flush({ tier: 'd', cast: false });
  }

  // ---------------- the shelves, by weight, and the floor rack ----------------
  const c = { s, L, g, SD, r, seed, reg, stock, lend, outIdx, W, D, QC, H, movers: {}, units: [], open };
  if (lay === 0) {          // rows along q, a floor rack along one side wall
    const side = r.chance(0.5), rackP = side ? W - 0.35 : 0.35, rowsLo = side ? 1.6 : 4.4, rowsHi = side ? W - 4.4 : W - 1.6;
    const n = Math.max(2, Math.floor((rowsHi - rowsLo) / 2.7) + 1);
    for (let k = 0; k < n; k++) { const pr = rowsLo + (rowsHi - rowsLo) * (n === 1 ? 0.5 : k / (n - 1)); shelfRun(c, 'q', pr, QC + 2.0, D - 1.6, true); await T(); }
    floorRack(c, 'q', rackP, side ? -1 : 1, QC + 1.6, D - 0.6);
  } else if (lay === 1) {   // rows along p, the floor rack along the back wall
    const n = Math.max(1, Math.floor((D - 3.4 - (QC + 2.2)) / 2.7) + 1);
    for (let k = 0; k < n; k++) { shelfRun(c, 'p', QC + 2.3 + k * 2.7, 1.6, W - 1.6, true); await T(); }
    floorRack(c, 'p', D - 0.35, -1, 1.2, W - 1.2);
  } else {                  // shelves round the walls, the floor rack down the middle
    shelfRun(c, 'q', 0.45, QC + 1.4, D - 1.2, false, 1); await T();
    shelfRun(c, 'q', W - 0.45, QC + 1.4, D - 1.2, false, -1); await T();
    shelfRun(c, 'p', D - 0.45, 2.4, W - 2.4, false, -1); await T();
    floorRack(c, 'q', W / 2, 0, QC + 2.4, D - 2.6);
  }
  await T();
  await finish(c, { info, game, lot, look, h, keeper, keepN, n4, dP, kc, dw, pc0, pc1, gapHi, body, wallT, feltT, lay, T, tris0, l0, t0, slices, mir, work: () => work + performance.now() - mark });
});

// A run of shelving along `along` at cc, from a0 to a1: back to back (double) or against a wall facing `face`. Each
// unit has four levels, by weight: heavy at the bottom, light at the top, a coloured edge strip for each. The things the
// house lends out today sit nearest the counter and can leave their shelf (movers); the rest are drawn into the run.
function shelfRun(c, along, cc, a0, a1, double, face) {
  const { L, g, SD, r, stock, lend, outIdx } = c;
  const nu = Math.max(1, Math.min(4, Math.floor((a1 - a0) / 1.9))), off = a0 + (a1 - a0 - nu * 1.9) / 2;
  const sides = double ? [-1, 1] : [face], ys = [0.105, 0.6525, 1.2, 1.7475], edge = [shadeHex(CR.umber, 1.1), CR.slate, CR.slate, CR.primrose];
  for (let k = 0; k < nu; k++) {
    const u = off + k * 1.9 + 0.95;
    for (const sd of sides) {
      const cx = double ? cc + sd * 0.17 : cc, P = along === 'q' ? [cx, u] : [u, cx], yaw = along === 'q' ? L.yaw(sd, 0) : L.yaw(0, sd);
      L.prop('shelving', P[0], 0, P[1], yaw, { w: 1.8, h: 2.3, d: 0.32, shelves: 4, wood: '#6a4a32' });
      g.mat('paint', edge[0]);
      for (let i = 0; i < 4; i++) { g.mat('paint', edge[i]); const y = ys[i] - 0.025, e = cx + sd * 0.165; if (along === 'q') L.box(e, y, u - 0.86, e + sd * 0.01, y + 0.025, u + 0.86); else L.box(u - 0.86, y, e, u + 0.86, y + 0.025, e + sd * 0.01); }
      for (let i = 0; i < 4; i++) {
        const kinds = stock.filter((kd) => (BANDS[THINGS[kd].band] || []).indexOf(i) >= 0);
        if (!kinds.length) continue;
        let x = -0.8;
        while (x < 0.75) {
          const want = kinds.find((kd) => lend.indexOf(kd) >= 0 && !c.movers[kd]);
          const kd = want || kinds[r.i(0, kinds.length - 1)], sz = SIZE[kd][0];
          if (x + sz > 0.82) break;
          if (!want && r.chance(0.36)) { x += sz * 0.8; continue; }          // a gap: that one is out
          const cu = u + x + sz / 2, at = along === 'q' ? [cx, cu] : [cu, cx];
          const o = { tint: [CR.charcoal, CR.plum, CR.slate, CR.rose, CR.oatmeal][(k + i + Math.round(x * 10)) % 5], shade: CR.oatmeal };
          if (want) {
            const m = mover(L, [at[0], ys[i], at[1]], (Hh) => drawThing(Hh, kd, at[0], ys[i], at[1], along, o), { radius: 0.6 });
            c.movers[kd] = { m, p: at[0], q: at[1], y: ys[i], face: along === 'q' ? [sd, 0] : [0, sd] };
            if (m && outIdx && lend[outIdx - 1] === kd) m.hide(true);
          } else drawThing(SD, kd, at[0], ys[i], at[1], along, o);
          if (!c.tagAt) c.tagAt = { kd, p: at[0], q: at[1], y: ys[i] };
          x += sz + 0.04;
        }
      }
      L.s.flush({ tier: 'd' });
    }
    c.units.push({ along, p: along === 'q' ? cc : u, q: along === 'q' ? u : cc });
  }
}

// The floor rack for the big things: ladders hung on brackets on a wall (dir: the room's side of it, 0 for an island),
// folded tables, cots and chairs standing on edge in stacks.
function floorRack(c, along, cc, dir, a0, a1) {
  const { L, g, SD, lend, outIdx, stock } = c, len = a1 - a0;
  const off = (d) => (dir === 0 ? cc + d : cc + dir * d);
  const pt = (u, d) => (along === 'q' ? [off(d), u] : [u, off(d)]);
  if (dir === 0) {   // an island: a low platform with two posts carrying the ladders
    const b = along === 'q' ? [cc - 0.7, a0, cc + 0.7, a1] : [a0, cc - 0.7, a1, cc + 0.7];
    L.block(b[0], 0, b[1], b[2], 0.12, b[3], 'wood', '#5a4030', { bevel: 0.02 });
    for (const u of [a0 + 0.3, a0 + 2.6]) { const p = pt(u, 0); L.block(p[0] - 0.05, 0.12, p[1] - 0.05, p[0] + 0.05, 2.3, p[1] + 0.05, 'wood', '#4a3426', { noCollide: true }); L.post(p[0], p[1], 0.08, 0, 2.3); }
  } else {
    for (const u of [a0 + 0.3, a0 + 2.3]) for (const y of [0.55, 1.3, 2.05]) { const p = pt(u, 0.08); g.mat('cast', '#3a3530'); L.box(p[0] - 0.04, y - 0.04, p[1] - 0.04, p[0] + 0.04, y, p[1] + 0.04); }
    L.s.flush({ tier: 'd' });
  }
  const y0 = dir === 0 ? 0.12 : 0;
  // the ladders: three on brackets (one of them may be the one the house lends today)
  const lu = a0 + 1.3;
  [0.55, 1.3, 2.05].forEach((y, k) => {
    const p = pt(lu, dir === 0 ? 0 : 0.12);
    if (k === 1 && lend.indexOf('ladder') >= 0 && !c.movers.ladder) { const m = mover(L, [p[0], y, p[1]], (Hh) => drawThing(Hh, 'ladder', p[0], y, p[1], along), { radius: 1.3 }); c.movers.ladder = { m, p: p[0], q: p[1], y }; if (m && outIdx && lend[outIdx - 1] === 'ladder') m.hide(true); }
    else drawThing(SD, 'ladder', p[0], y, p[1], along);
  });
  { const p = pt(a0 + 2.8, dir === 0 ? 0.08 : 0.02); g.mat('paper', CR.paper); L.box(p[0] - 0.12, 1.45, p[1] - 0.12, p[0] + 0.12, 1.65, p[1] + 0.12); c.ladderCard = p; }
  // stacks standing on edge: tables, cots, chairs, by what this region keeps
  const big = ['cane', 'table', 'cot', 'chair'].filter((k) => stock.indexOf(k) >= 0).concat(['table']);
  let u = a0 + 3.3;
  for (let s2 = 0; u < a1 - 0.6 && s2 < 6; s2++) {
    const kd = big[s2 % big.length], sz = SIZE[kd][0], n = kd === 'chair' ? 4 : kd === 'cot' ? 2 : kd === 'cane' ? 1 : 3;
    if (u + sz > a1 - 0.2) break;
    for (let j = 0; j < n; j++) {
      const p = pt(u + sz / 2, (dir === 0 ? (j - (n - 1) / 2) * 0.1 : 0.2 + j * 0.09));
      if (kd === 'cane') {   // the stand stays; one cane of the three can go
        const lent = lend.indexOf('cane') >= 0 && !c.movers.cane;
        drawThing(SD, 'cane', p[0], y0, p[1], along, { k1: lent ? 2 : 3 });
        if (lent) { const m = mover(L, [p[0], y0, p[1]], (Hh) => drawThing(Hh, 'cane', p[0], y0, p[1], along, { stand: false, k0: 2, k1: 3 }), { radius: 1 }); c.movers.cane = { m, p: p[0], q: p[1], y: y0 }; if (m && outIdx && lend[outIdx - 1] === 'cane') m.hide(true); }
        continue;
      }
      if (j === n - 1 && lend.indexOf(kd) >= 0 && !c.movers[kd]) { const m = mover(L, [p[0], y0, p[1]], (Hh) => drawThing(Hh, kd, p[0], y0, p[1], along), { radius: 1 }); c.movers[kd] = { m, p: p[0], q: p[1], y: y0 }; if (m && outIdx && lend[outIdx - 1] === kd) m.hide(true); }
      else drawThing(SD, kd, p[0], y0, p[1], along, { tint: [CR.oatmeal, CR.slate, CR.charcoal][j % 3] });
    }
    L.s.flush({ tier: 'd' });
    u += sz + 0.35;
  }
  c.rack = { along, cc, dir, a0, a1, mid: pt((a0 + a1) / 2, dir === 0 ? 1.2 : 1.4) };
  void len;
}

// The board, the slate, the lamps, the people, the things to do and the zone.
async function finish(c, x) {
  const { s, L, g, r, seed, reg, lend, W, D, QC, open } = c, { game, info, lot, keepN, n4, dP, kc, dw, T } = x;
  // the lending board on the side wall between the door and the counter, the names of the lost on its back
  const bp = x.gapHi ? 0.17 : W - 0.17, bf = x.gapHi ? 1 : -1, bq = Math.max(1.6, QC - 2.4);
  const base = 1900 + (seed % 480), late = 18 + ((seed >>> 4) % 30), k4 = n4(5);
  const bl = boardLines({ out: n0(base), late, lost: 2, today: 9 + (seed % 14), back: 7 + ((seed >>> 3) % 12), due: 40 + (seed % 60), most: THINGS[lend[k4 % lend.length]].name, ladders: 3, k: k4 });
  g.mat('wood', '#4a3426'); L.box(bp - bf * 0.02, 1.15, bq - 0.55, bp + bf * 0.03, 2.25, bq + 0.55); s.flush({ tier: 'd' });
  L.sign({ kind: 'notice', title: 'THE LENDING BOARD', lines: [bl[0]] }, bp + bf * 0.035, 1.75, bq, [bf, 0], { w: 0.9, h: 0.62 });
  // the slate on the counter: what has gone out today, one more when you borrow something
  const today = 9 + (seed % 14), sp = kc - 0.95, flip = !onRight(L, [0, 1], [1, 0]);
  g.mat('stone', CR.board); L.box(sp - 0.22, 0.93, QC - 0.2, sp + 0.22, 1.27, QC - 0.17); g.mat('wood', '#5a3d28'); L.box(sp - 0.24, 0.93, QC - 0.16, sp + 0.24, 0.96, QC - 0.06); s.flush({ tier: 'd' });
  const chalk = (n) => mover(L, [sp, 1.1, QC - 0.21], (Hh) => { Hh.mat('plain', '#e8e4d8'); const w = n < 10 ? 0.09 : 0.09 * 2 + 0.04; numeral(n, 0, 0, 0.09, 0.2, (u0, v0, u1, v1) => { const a = flip ? w - u1 : u0, b = flip ? w - u0 : u1; Hh.box(sp - w / 2 + a, 0.99 + v0, QC - 0.205, sp - w / 2 + b, 0.99 + v1, QC - 0.201); }); }, { radius: 0.3 });
  const cNow = chalk(today + (c.outIdx ? 1 : 0)), cMore = c.outIdx ? null : chalk(today + 1);
  if (cMore) cMore.hide(true);
  await T();

  // lamps: a globe over the counter, pendants over the shelves; the glow of a room full of wood and felt
  const clip = L.clip(0.1, 0.3, W - 0.1, D - 0.1, -0.2, H + 0.1, 0.05), K = reg === 'ringside' ? 3400 : reg === 'listening' ? 2700 : 2600, dim = open ? 1 : 0.35;
  L.lamp('globe', kc, 2.2, QC - 0.3, { drop: H - 2.2, r: 0.16, K, power: 1.0 * dim, clip, range: 7 });
  const nx = W > 20 ? 3 : 2, ny = D - QC > 12 ? 3 : 2;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const p = W * (i + 0.5) / nx, q = QC + 1.8 + (D - QC - 2.6) * (j + 0.5) / ny;
    L.lamp('globe', p, 2.55, q, { drop: H - 2.55, r: 0.14, K, power: 0.85 * dim, clip, range: 7.5 });
  }
  L.glow(0.1, 0, 0.3, W - 0.1, H, D - 0.1, { sky: '#e6cfaa', ground: '#6e5a44', power: open ? 0.14 : 0.06 });
  await T();

  // people: the keeper (sitting, in the listening decks), borrowers at the counter and among the shelves
  const tags = ['lending', reg === 'ringside' ? 'shifts' : 'quiet'], h = x.h;
  if (open) {
    if (reg === 'listening') L.spot('sit', kc, 0.47, QC + 0.85, L.yaw(0, -1), { tags: tags.concat(['keeper', 'elder']) });
    else L.spot('counter', kc, 0, QC + 0.65, L.yaw(0, -1), { tags: tags.concat(['keeper']) });
    const busy = reg === 'ringside' ? (within(h, 6, 9) || within(h, 15, 19) || within(h, 22, 2)) : within(h, 11, 13) || within(h, 16, 19);
    L.spot('queue', kc - 0.2, 0, QC - 0.75, L.yaw(0, 1), { tags });
    if (busy) L.spot('queue', kc - 0.4, 0, QC - 1.6, L.yaw(0, 1), { tags });
    c.units.slice(0, busy ? 3 : 1).forEach((u, k) => { const off = u.along === 'q' ? [0.75 * (k % 2 ? 1 : -1), 0] : [0, -0.75]; L.spot('browse', u.p + off[0], 0, u.q + off[1], L.yaw(-off[0], -off[1] || 1), { tags }); });
    L.path([[dP, 0.8], [dP, QC - 1.2], [kc, QC - 1.2]], { width: 1.2, tags });
  }
  L.path([[dP, 0.8], [dP, QC - 1.5], [x.gapHi ? 0.9 : W - 0.9, QC - 1.5]], { width: 1.0 });
  await T();
  await uses(c, x, { bp, bf, bq, base, late, bl, cNow, cMore, today, sp });

  const zn = 'The lending house' + (reg === 'ringside' ? ' · open late' : '');
  const zsub = (info.name || 'Carillon') + ' · ' + (open ? 'open' : 'shut') + ' · out ' + n0(base);
  L.zone({ place: 'carillon-lending', name: zn, sub: zsub, ambience: open ? 'shop' : 'quiet', reverb: 'room', cell: info.key, top: H + 0.2, env: { warmth: 0.3, bloom: 0.05, vignette: 0.3 }, ql: { c: L.P(W / 2, QC), views: views(c, x) } });
  if (open) L.loop('murmur', W / 2, 1.4, QC - 1.5, { vol: 0.03, range: 9 });
  const tris = trisOf(s) - x.tris0, lights = (s.lights ? s.lights.length : 0) - x.l0;
  if (game && game.params && game.params.citylog) console.log('[lending] ' + lot.id + ' ' + reg + ' lay ' + x.lay + (x.mir ? ' mirror' : '') + ', W ' + W.toFixed(1) + ' D ' + D.toFixed(1) + ': ' + tris + ' triangles, ' + lights + ' lights, ' + Math.round(x.work()) + ' ms work [' + x.slices.join(' ') + '], ' + Math.round(performance.now() - x.t0) + ' ms with waits');
  void dw;
}

// Borrowing and bringing back, the board and its back, the tags, the cards, the ladder sum and the returns slot.
async function uses(c, x, b) {
  const { L, r, seed, reg, lend, QC, open, movers } = c, { lot, keepN, n4, dP, kc, dw } = x;
  const key = 'cr.lend.out:' + lot.id;
  const st = { out: c.outIdx || 0, today: b.today + (c.outIdx ? 1 : 0), talked: false, names: [someone(r), someone(r)] };
  const lostAt = [n4(7) * 2 % LOST.length, (n4(9) * 2 + 1) % LOST.length];
  const kwh = (kd) => Math.round(THINGS[kd].kg * 25 * 10) / 10;
  const bringBack = async (gm, viaSlot) => {
    const kd = lend[st.out - 1]; st.out = 0; setFlag(gm, key, 0);
    const mv = movers[kd]; if (mv && mv.m) mv.m.hide(false);
    if (viaSlot) L.sfx(gm, 'clunk', dP - 1.0, 0.9, 0.2, { vol: 0.08 }); else L.sfx(gm, 'paper', kc, 1.0, QC, { vol: 0.2 });
    custom(gm, 'Lent things come back'); bump(gm, 'cr.lend.returned');
    return tell(gm, viaSlot ? 'The returns slot' : keepN, [viaSlot ? THINGS[kd].name.charAt(0).toUpperCase() + THINGS[kd].name.slice(1) + ' through the slot. It lands on felt without a sound. In the morning somebody will put it back in its gap.' : RETURNED[(seed + tally(gm, 'cr.lend.returned')) % 4]]);
  };
  const borrow = async (gm) => {
    if (!open) return tell(gm, 'The counter', [SHUT[reg][n4(11)]]);
    if (st.out) {
      const kd = lend[st.out - 1];
      const v = await choose(gm, keepN, 'You have ' + THINGS[kd].name + ' out from here', [{ label: 'Bring it back', sub: 'the keeper stamps it home', value: 'back' }, { label: 'Keep it till Sunday', sub: '', value: 'no' }]);
      if (v === 'back') return bringBack(gm, false);
      return;
    }
    await tell(gm, keepN, [st.talked ? KEEPER[reg][1 + (seed + tally(gm, 'cr.lend.borrowed')) % 3] : KEEPER[reg][0]]); st.talked = true;
    const opts = lend.filter((kd) => movers[kd] && movers[kd].m).map((kd) => ({ label: THINGS[kd].name.charAt(0).toUpperCase() + THINGS[kd].name.slice(1), sub: THINGS[kd].kg + ' kg · ' + n0(kwh(kd)) + ' kWh new · lent for nothing', value: kd }));
    const v = await choose(gm, keepN, 'What do you need', opts.concat([{ label: 'Nothing today', sub: '', value: '__no' }]));
    if (!v || v === '__no') return;
    st.out = lend.indexOf(v) + 1; setFlag(gm, key, st.out); bump(gm, 'cr.lend.borrowed');
    movers[v].m.hide(true);
    if (b.cMore) { b.cNow.hide(true); b.cMore.hide(false); } st.today++;
    L.sfx(gm, 'clunk', kc, 0.95, QC, { vol: 0.14 });
    custom(gm, 'Lent things come back');
    await tell(gm, keepN, [STAMP[(seed + tally(gm, 'cr.lend.borrowed')) % 4], BORROWED(THINGS[v].name, THINGS[v].kg, n0(kwh(v)))]);
  };
  L.act(kc, 1.1, QC - 0.55, 1.6, () => (!open ? 'Read the card on the curtain' : st.out ? 'Bring back ' + THINGS[lend[st.out - 1]].name : 'Borrow something'), (gm) => borrow(gm));
  // the returns slot in the door, any hour
  L.act(dP - 1.02, 0.9, 0.5, 0.9, () => (st.out && !open ? 'Put ' + THINGS[lend[st.out - 1]].name + ' through the returns slot' : 'Look at the returns slot'), (gm) => (st.out && !open ? bringBack(gm, true) : tell(gm, 'The returns slot', [RETURNS_SLOT])));
  // the board, live; and the names on its back
  L.act(b.bp + b.bf * 0.4, 1.6, b.bq, 1.4, 'Read the lending board', (gm) => {
    const ls = boardLines({ out: n0(b.base + (st.out ? 1 : 0)), late: b.late, lost: 2, today: st.today, back: 7 + ((seed >>> 3) % 12), due: 40 + (seed % 60), most: THINGS[lend[n4(5) % lend.length]].name, ladders: 3, k: n4(5) });
    return tell(gm, 'The lending board', [ls[0], ls[1], 'Chalked on the slate by the stamp: ' + st.today + ' out today.']);
  });
  L.act(b.bp + b.bf * 0.4, 1.2, b.bq + 0.62, 0.8, 'Lift the board and read the back', (gm) => {
    const nm = (k) => LOST[lostAt[k]][0] + st.names[k] + LOST[lostAt[k]][1];
    return tell(gm, 'The back of the board', backLines({ lost1: nm(0).charAt(0).toUpperCase() + nm(0).slice(1), lost2: nm(1).charAt(0).toUpperCase() + nm(1).slice(1), k: n4(13) }));
  });
  // a tag on the shelves, the card drawers, the ladder card
  if (c.tagAt) L.act(c.tagAt.p, c.tagAt.y + 0.15, c.tagAt.q, 1.3, 'Read a tag', (gm) => tell(gm, 'A numbered tag', [THINGS[c.tagAt.kd].tag[n4(15)], 'The shelves go by weight: light things at the top, heavy at the bottom, the biggest on the floor. At a little under a g nobody lifts a pot down from over their head.']));
  L.act(dw, 1.15, QC - 0.4, 1.0, 'Look in the card drawers', (gm) => { L.sfx(gm, 'paper', dw, 1.1, QC, { vol: 0.2 }); return tell(gm, 'The card drawers', [CARD[n4(17)], CARD[(n4(17) + 1 + (seed % 3)) % 4]]); });
  if (c.ladderCard) L.act(c.ladderCard[0], 1.5, c.ladderCard[1], 1.4, 'Read the card by the ladders', (gm) => tell(gm, 'By the ladders', [SUM[n4(19)]]));
  void r;
}

// Viewpoints for the test tools: [x, z, yaw, pitch]
function views(c, x) {
  const { L, W, D, QC } = c, V = (p, q, dp, dq, pitch) => { const a = L.P(p, q); return [a[0], a[1], L.look(dp, dq), pitch || 0]; };
  const v = { door: V(x.dP, 1.0, 0, 1), counter: V(x.kc - 0.3, QC - 1.6, 0.1, 1, -0.12), board: V(x.gapHi ? 1.8 : W - 1.8, Math.max(1.6, QC - 2.4), x.gapHi ? -1 : 1, 0, 0) };
  const u = c.units[Math.min(1, c.units.length - 1)];
  if (u) v.shelf = u.along === 'q' ? V(u.p + (u.p < W / 2 ? 1.3 : -1.3), u.q - 0.4, u.p < W / 2 ? -1 : 1, 0.15, -0.05) : V(u.p - 0.3, u.q - 1.3, 0, 1, -0.05);
  if (c.rack) v.rack = V(c.rack.mid[0] + (c.rack.along === 'q' ? 0 : 0), c.rack.mid[1] - (c.rack.along === 'q' ? 2.4 : 0), c.rack.along === 'q' ? (c.rack.mid[0] < W / 2 ? -0.6 : c.rack.mid[0] > W / 2 + 1 ? 0.6 : 0.4) : 0, c.rack.along === 'q' ? 1 : 1, -0.05);
  v.back = V(W / 2, D - 1.0, 0, -1, -0.05);
  for (const kd of c.lend) { const m = c.movers[kd]; if (!m || kd === 'ladder') continue; const a = [W / 2 - m.p, (QC + D) / 2 - m.q], n = Math.hypot(a[0], a[1]) || 1, ax = m.face || (Math.abs(a[0]) > Math.abs(a[1]) ? [Math.sign(a[0]), 0] : [0, Math.sign(a[1])]); v.lent = V(m.p + ax[0] * 1.3, m.q + ax[1] * 1.3, -ax[0], -ax[1], m.y < 1 ? -0.35 : -0.05); v.lentKind = kd; void n; break; }
  return v;
}

export const place = { id: 'carillon-lots-special-lending', name: 'Carillon: lending house', order: 2, always: true, build() {} };
