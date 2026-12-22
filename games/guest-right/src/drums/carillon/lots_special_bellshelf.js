// special.bellshelf: the bell shelf (content/drums/carillon.md, section 5). At every naming the dead's family gives the
// child a small hand bell; the block keeps them here, a bell to each square cubby, each with a card of two names, on
// shelves floor to ceiling on three walls. A long felt-topped table runs down the middle along the axis (a hand bell
// swung round the drum gains and loses weight; along the axis nothing changes). A register by the door finds a bell by
// either name. Saturday mornings the block's hand-bell team, ten ringers with two bells each, rings rounds and plain
// hunt along the table, the bells lifting as they strike; at other open hours the keeper will have a round rung.
// Peal (weight 3): thousands of bells, plum felt, old bronze. Lending (weight 1): fewer, newer bells, drawings, primrose.
import { registerLot } from '../../city/lots.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { local, pick } from '../../places/lots_quiet_kit.js';
import { GIVEN, FAMILY } from '../../core/content.js';
import { CR, regionOf, lookNow, someone, deckOf, hourOf, dayOf, within, bigFront, baffles } from './lots_special_kit.js';
import { CUB, cubbyWall, longTable, registerStand, drawings, feltBench } from './lots_special_bellshelf_parts.js';
import { addBellshelfPlay } from './lots_special_bellshelf_play.js';
import { trisOf } from './lots_centre_kit.js';
import { NAMES } from './lots_special_bellshelf_words.js';

const WOODS = ['#5a4030', '#6a4a32', '#4e3a2c', '#634634'];
const HANDLES = { peal: [CR.plum, CR.charcoal, '#5a3424', CR.indigo, CR.plum], lending: [CR.primrose, CR.slate, CR.indigo, '#c9552e', CR.cream] };
const AGO = ['a Friday 9 years ago', 'a Saturday 41 years ago', 'the week of the Passing', 'a Tuesday 3 years ago', 'a Friday 77 years ago', 'a Sunday 14 years ago', 'a Friday 26 years ago', 'a Wednesday 62 years ago'];
const SOON = ['Friday', 'Saturday', 'Sunday', 'next Friday'];

registerLot('special.bellshelf', async (s, lot, plan, game, tick) => {
  let work = 0, mark = performance.now(); const slices = [];
  const T = async () => { const nw = performance.now(); work += nw - mark; slices.push(Math.round(nw - mark)); await tick(); mark = performance.now(); };
  const t0 = performance.now(), tris0 = trisOf(s), l0 = s.lights ? s.lights.length : 0;
  const info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed), region0 = regionOf(info);
  const region = region0 === 'lending' ? 'lending' : 'peal';           // the kind stands in peal and lending blocks
  const mir = r.chance(0.5), L = local(s, lot, mir), g = L.g, W = L.W, D = L.D, H = 3.4;
  const look = lookNow(seed + (info.style || 0)), dk = deckOf(info);
  const lay = r.i(0, 2), h = hourOf(game), day = dayOf(game);
  const open = within(h, 8, region === 'lending' ? 20 : 21);
  const saturday = open && day === 'Saturday' && within(h, 9.5, 12);
  const thursday = region === 'peal' && day === 'Thursday' && within(h, 19, 22);
  const school = region === 'lending' && open && within(h, 15.5, 18);
  const keeper = someone(r), nm = pick(seed, 3, NAMES), wood = WOODS[seed % WOODS.length];
  const felt = region === 'peal' ? shadeHex(CR.plum, 1.05) : CR.slate;
  const wallT = mixHex(look.pal.wall, CR.cream, 0.55);

  // ---------------- the plan (three layouts, either hand) ----------------
  const pc = lay === 0 ? W / 2 + 1.0 : lay === 1 ? W * 0.42 : W / 2;
  const doorP = lay === 0 ? Math.max(3.2, W * 0.24) : lay === 1 ? Math.min(W - 3.2, W * 0.76) : W / 2 - 4.2;
  const tq0 = 5.0, tq1 = D - (lay === 2 ? 4.4 : 2.6);
  const sideA = { along: 'q', c: 0.13, dir: 1, u0: 1.3, u1: D - 0.5 }, sideB = { along: 'q', c: W - 0.13, dir: -1, u0: 1.3, u1: D - 0.5 };
  const back = { along: 'p', c: D - 0.13, dir: -1, u0: 0.15, u1: W - 0.15 };

  // ---------------- the shell ----------------
  L.floor(0, 0.27, W, D, 0, region === 'peal' ? 'planks' : 'terrazzo', region === 'peal' ? '#6a5040' : mixHex(CR.cream, '#b8ab94', 0.45));
  const wo = { tint: wallT, mat: 'plaster', skirt: CR.umber };
  L.wallQ(0.04, 0.3, D, 0, H, wo); L.wallQ(W - 0.04, 0.3, D, 0, H, wo); L.wallP(D - 0.04, 0, W, 0, H, wo);
  L.ceil(0, 0.27, W, D, H, 'felt', CR.oatmeal);
  await T();
  const wins = []; for (let p = 2.4; p < W - 2.2; p += 3.8) if (Math.abs(p - doorP) > 3.2) wins.push([p, 1.5]);
  const mirFlag = L.mirror; L.mirror = false;       // (bigFront measures the inner openings from local p = 0 already)
  try { await bigFront(L, plan, { doorP, doorW: 1.6, wins, fin: look.fin, H, name: nm, letters: CR.gold, felt: region === 'peal' ? CR.plum : CR.slate, frame: region === 'peal' ? CR.plum : CR.slate, inner: { tint: wallT, dado: { h: 0.95, mat: 'wood', tint: shadeHex(CR.umber, 0.95) } } }, T); } finally { L.mirror = mirFlag; }
  await T();

  // ---------------- who is on the shelf: the featured card, the register's bells, the oldest, the unnamed ----------------
  const nr = new Rng(seed ^ 0x5eed);
  const pealCourt = region === 'peal' && info.quarter === 'Peal Court';
  const named = day === 'Saturday' || (day === 'Friday' && h >= 16.5);
  const mkEntry = (when, childAge) => { const gv = nr.pick(GIVEN), dead = gv + ' ' + nr.pick(FAMILY); let fam = nr.pick(FAMILY); if (dead.endsWith(fam)) fam = nr.pick(FAMILY); return { dead, age: nr.i(94, 121), child: gv + ' ' + fam, when, childAge }; };
  const feat = pealCourt ? { dead: 'Teodor Vass', age: 118, child: 'Teodor Mbatha', when: 'Friday', soon: true, teodor: true } : Object.assign(mkEntry(nr.pick(SOON), 0), { soon: true });
  const nA = Math.floor((sideA.u1 - sideA.u0) / CUB.w), nBk = Math.floor((back.u1 - back.u0) / CUB.w);
  const doorSide = (doorP < W / 2) ? sideA : sideB;
  feat.wall = doorSide; feat.col = doorSide === sideA ? 3 : 3; feat.row = 4;
  const entries = [];
  for (let k = 0; k < 4; k++) { const e = mkEntry(AGO[(seed + k * 3) % AGO.length], 0); e.wall = k % 2 ? sideB : sideA; e.col = 8 + ((seed >>> (k * 3)) % Math.max(4, nA - 14)); e.row = [2, 6, 7, 3][k]; entries.push(e); }
  const oldC = { wall: back, col: Math.floor(nBk / 2) + (lay === 1 ? -6 : 0), row: 4 };
  const noCard = { wall: lay === 2 ? sideA : sideB, col: 14 + (seed % 9), row: 3 };
  const dented = { wall: doorSide === sideA ? sideB : sideA, col: 5 + (seed % 5), row: 1 };
  const isAt = (o, wall, col, row) => o.wall === wall && o.col === col && o.row === row;
  const fullness = region === 'peal' ? 0.93 : 0.46, fr = new Rng(seed ^ 0xbe11);
  let count = 0, empty = 0;
  const bronzeOf = () => (region === 'peal' ? shadeHex(CR.bronze, fr.f(0.55, 0.98)) : shadeHex(CR.bronze, fr.f(0.92, 1.18)));
  const cardOf = () => (region === 'peal' ? fr.pick(['#e8dfcb', '#dccfb0', '#efe6d2', '#d6c7a4']) : fr.pick(['#f4efe2', '#f1e3b0', '#e8dfcb', '#f6f0dc']));
  const fillFor = (wall) => (col, row) => {
    if (isAt(feat, wall, col, row)) return { card: '#f6efda', ribbon: CR.primrose };
    for (const e of entries) if (isAt(e, wall, col, row)) return { card: cardOf() };
    if (isAt(oldC, wall, col, row)) return null;
    if (isAt(noCard, wall, col, row)) { count++; return { r: 0.07, h: 0.17, bronze: shadeHex(CR.bronze, 0.9), handle: CR.charcoal, card: null }; }
    if (isAt(dented, wall, col, row)) { count++; return { r: 0.062, h: 0.15, bronze: shadeHex(CR.bronze, 0.72), handle: CR.primrose, card: cardOf() }; }
    // lending fills from the bottom up, as a young block does; peal is full but for the odd gap
    const chance = region === 'peal' ? fullness : fullness * (1.5 - row / CUB.rows);
    if (!fr.chance(chance)) { empty++; return region === 'lending' && fr.chance(0.25) ? { card: cardOf() } : null; }
    count++;
    const rr = fr.f(0.05, 0.085);
    return { r: rr, h: rr * 2.2, bronze: bronzeOf(), handle: fr.pick(HANDLES[region]), card: cardOf(), ribbon: region === 'lending' && fr.chance(0.18) ? CR.primrose : null };
  };
  const walls = [];
  for (const wl of [sideA, sideB, back]) { const res = cubbyWall(L, Object.assign({ wood, back: shadeHex(wood, 0.55), fill: fillFor(wl) }, wl)); walls.push(Object.assign(res, { wall: wl })); await T(); }
  const cubAt = (o) => { const wr = walls.find((x) => x.wall === o.wall); return wr ? wr.cubbies.find((c) => c.col === o.col && c.row === o.row) : null; };

  // ---------------- the table, the benches, the register ----------------
  const ht = longTable(L, pc, tq0, tq1, { wood, felt, w: 1.1 });
  await T();
  const regP = doorP + (doorP < pc ? 1.7 : -1.7), regQ = 1.6;
  registerStand(L, regP, regQ, 1, wood);
  const benches = [];
  const benchFelt = region === 'peal' ? shadeHex(CR.plum, 0.85) : CR.primrose;
  for (const w of wins) { if (w[0] - 1.0 < 0.6 || w[0] + 1.0 > W - 0.6) continue; feltBench(L, w[0], 0.85, 'p', 1.8, wood, benchFelt); benches.push({ p: w[0], q: 0.85, dp: 0, dq: 1 }); }
  if (lay !== 1) { feltBench(L, pc, tq1 + 1.1, 'p', 2.2, wood, benchFelt); benches.push({ p: pc, q: tq1 + 1.1, dp: 0, dq: -1 }); }
  if (lay === 1) {
    // the other side: a low island of cubbies for the youngest children's bells, and a rug and small chairs
    const ip = Math.min(W - 3.2, pc + 5.4), isl = { along: 'q', c: ip, dir: 1, u0: 6.0, u1: Math.min(D - 3, 13.5) };
    g.mat('wood', shadeHex(wood, 0.8)); L.box(ip - 0.32, 0, isl.u0, ip, 1.2, isl.u1); s.flush({ tier: 's' }); L.solid(ip - 0.32, 0, isl.u0, ip, 1.2, isl.u1);
    for (let q = isl.u0 + 0.3; q < isl.u1 - 0.2; q += 0.4) { g.mat('cast', bronzeOf(), { rough: -0.25 }); for (const yy of [0.25, 0.65, 1.21]) { const rr = 0.045; L.lathe(ip + 0.17, q, [[rr, yy], [rr * 0.8, yy + 0.04], [rr * 0.45, yy + 0.085], [0, yy + 0.1]], { segs: 5, capBottom: false }); } }
    g.mat('wood', wood); for (const yy of [0.2, 0.6]) L.box(ip, yy, isl.u0, ip + 0.34, yy + 0.03, isl.u1, { faces: 'yYP' });
    // its back, toward the table: a cap, framed panels, and children's name cards pinned in a row
    g.mat('wood', shadeHex(wood, 1.12)); L.box(ip - 0.36, 1.2, isl.u0 - 0.03, ip + 0.37, 1.24, isl.u1 + 0.03, { bevel: 0.01 });
    for (let q = isl.u0; q <= isl.u1 + 0.01; q += (isl.u1 - isl.u0) / 6) L.box(ip - 0.35, 0, q - 0.03, ip - 0.32, 1.2, q + 0.03);
    L.box(ip - 0.35, 0.06, isl.u0, ip - 0.32, 0.14, isl.u1);
    for (let k = 0; k < 12; k++) { const q = isl.u0 + 0.35 + k * (isl.u1 - isl.u0 - 0.7) / 11; g.mat('paper', [CR.cream, CR.primrose, '#f2e6d8', CR.cream][k % 4]); L.box(ip - 0.338, 0.78 + (k % 3) * 0.05, q - 0.09, ip - 0.33, 0.98 + (k % 3) * 0.05, q + 0.09); }
    s.flush({ tier: 'd' });
    L.prop('rug', ip + 1.6, 0, (isl.u0 + isl.u1) / 2, L.yaw(1, 0), { w: 2.4, d: 1.8, a: region === 'peal' ? CR.plum : CR.primrose, b: CR.cream });
    for (let k = 0; k < 3; k++) L.prop('stool', ip + 1.2 + (k % 2) * 0.9, 0, isl.u0 + 1.4 + k * 0.9, k, { h: 0.32, wood });
    benches.push({ p: ip + 1.2, q: isl.u0 + 1.4, dp: -1, dq: 0, low: true });
  }
  await T();
  // either side of the table: benches facing the shelves, a glass case of bells, a family table with chairs
  const cases = [];
  for (const sd of [-1, 1]) {
    if (lay === 1 && sd > 0) continue;
    const wallE = sd < 0 ? 1.4 : W - 1.4, tabE = pc + sd * 1.95, zw = Math.abs(tabE - wallE);
    if (zw < 2.6) continue;
    const bp = wallE - sd * 1.15;
    for (const q of [D * 0.36, D * 0.66]) { feltBench(L, bp, q, 'q', 1.8, wood, benchFelt); benches.push({ p: bp, q, dp: sd, dq: 0 }); }
    if (zw > 4.2) {
      const cpp = (wallE + tabE) / 2 - sd * 0.4, cq = D * 0.51;
      L.block(cpp - 0.35, 0, cq - 0.85, cpp + 0.35, 0.82, cq + 0.85, 'wood', shadeHex(wood, 0.9), { bevel: 0.02 });
      g.mat('felt', felt); L.box(cpp - 0.31, 0.82, cq - 0.81, cpp + 0.31, 0.83, cq + 0.81, { faces: 'Y' });
      for (let k = 0; k < 5; k++) { const rr = 0.05 + k * 0.008, qq = cq - 0.6 + k * 0.3; g.mat('cast', region === 'peal' ? shadeHex(CR.bronze, 0.7 + k * 0.05) : shadeHex(CR.bronze, 1.12)); L.lathe(cpp, qq, [[rr, 0.83], [rr * 0.82, 0.83 + rr * 0.95], [rr * 0.45, 0.83 + rr * 1.9], [0, 0.83 + rr * 2.2]], { segs: 8, capBottom: false }); g.mat('paper', CR.cream); L.box(cpp + 0.14, 0.83, qq - 0.05, cpp + 0.2, 0.84, qq + 0.05, { faces: 'Y' }); }
      s.flush({ tier: 'd' });
      L.glass(cpp - 0.33, 1.12, cq - 0.83, cpp + 0.33, 1.12, cq + 0.83, { opacity: 0.1 });
      for (const a of [-0.33, 0.33]) { L.glass(cpp + a, 0.84, cq - 0.83, cpp + a, 1.12, cq + 0.83, { opacity: 0.1 }); L.glass(cpp - 0.33, 0.84, cq + a * 2.5, cpp + 0.33, 1.12, cq + a * 2.5, { opacity: 0.1 }); }
      g.mat('cast', CR.bronze); for (const [a, b] of [[-0.33, -0.83], [0.33, -0.83], [-0.33, 0.83], [0.33, 0.83]]) L.box(cpp + a - 0.012, 0.82, cq + b - 0.012, cpp + a + 0.012, 1.13, cq + b + 0.012);
      s.flush({ tier: 'd' });
      cases.push([cpp, cq, sd]);
      if (zw > 5.6) {
        const fq = lay === 2 ? 3.4 : D - 4.2, fp = (wallE + tabE) / 2;
        L.prop('table', fp, 0, fq, 0, { round: true, w: 0.9, h: 0.74, wood });
        for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + 0.4; L.prop('chair', fp + Math.cos(a) * 0.72, 0, fq + Math.sin(a) * 0.72, L.yaw(-Math.cos(a), -Math.sin(a)), { wood }); }
        L.prop('cup', fp + 0.1, 0.74, fq, 0, { glaze: CR.cream, lid: region === 'peal' ? CR.plum : CR.primrose }, { noCollide: true });
      }
    }
  }
  await T();
  // the keeper's mending bench at the back (layout 2): a bell on its side, felt strips, a pot of handles
  let mend = null;
  if (lay === 2) {
    mend = [pc + 3.2, D - 1.6];
    L.prop('table', mend[0], 0, mend[1], L.yaw(0, -1), { w: 1.6, d: 0.7, h: 0.8, wood });
    L.prop('stool', mend[0], 0, mend[1] - 0.7, 0, { wood });
    g.mat('cast', CR.bronze, { rough: -0.25 }); L.cyl(mend[0] - 0.3, 0.83, mend[1], 0.06, 0.12, { segs: 8 });
    g.mat('felt', CR.charcoal); for (let k = 0; k < 4; k++) L.box(mend[0] + 0.1 + k * 0.07, 0.8, mend[1] - 0.2, mend[0] + 0.15 + k * 0.07, 0.806, mend[1] + 0.2, { faces: 'Y' });
    s.flush({ tier: 'd' });
    L.prop('crock', mend[0] + 0.55, 0.8, mend[1] + 0.1, 0, { glaze: CR.charcoal, h: 0.2, r: 0.07 }, { noCollide: true });
  }
  // lending: the naming table borrowed from the hall counter, folded and leaning, with its tag; the drawings
  let lent = null;
  if (region === 'lending') {
    lent = [doorP < W / 2 ? W - 2.2 : 2.2, 2.4];
    L.prop('table', lent[0], 0, lent[1], L.yaw(0, 1), { w: 1.4, d: 0.8, h: 0.74, wood: '#8a6a48' });
    g.mat('weave', CR.cream); L.box(lent[0] - 0.68, 0.742, lent[1] - 0.38, lent[0] + 0.68, 0.748, lent[1] + 0.38, { faces: 'Y' });
    g.mat('paper', CR.primrose); L.box(lent[0] + 0.45, 0.6, lent[1] - 0.405, lent[0] + 0.6, 0.72, lent[1] - 0.4, { faces: 'q' });
    s.flush({ tier: 'd' });
    for (let k = 0; k < 3; k++) L.prop('cup', lent[0] - 0.4 + k * 0.25, 0.75, lent[1], k, { glaze: [CR.cream, CR.primrose, CR.slate][k], lid: CR.slate }, { noCollide: true });
    const dw = { along: 'p', c: 0.34, dir: 1 }, du0 = doorP < W / 2 ? doorP + 2.0 : 1.0, du1 = doorP < W / 2 ? W - 1.0 : doorP - 2.0;
    drawings(L, dw, du0, Math.min(du1, du0 + 5.2), 2.4, new Rng(seed ^ 0xd4a));
  }
  await T();
  // the felt runs under the ceiling across the room, and the plinth lamp for the oldest bell
  baffles(L, 1.2, W - 1.2, 3.0, D - 2.0, H, 3.2, [CR.oatmeal, shadeHex(CR.oatmeal, 0.85)]);
  // runners worn along the shelves and under the table; kick steps; the gloves and cups at the table's far end; pegs by the door
  const run = region === 'peal' ? [shadeHex(CR.plum, 0.8), CR.bronze] : [CR.slate, CR.primrose];
  s.detail(() => {
    for (const wl of [sideA, sideB]) { const p0 = wl.c + wl.dir * 0.42, p1 = wl.c + wl.dir * 1.3; g.mat('weave', run[0]); L.box(Math.min(p0, p1), 0.004, wl.u0 + 0.4, Math.max(p0, p1), 0.012, wl.u1 - 0.3, { faces: 'YpPqQ' }); g.mat('weave', run[1]); for (const e of [p0 + wl.dir * 0.06, p1 - wl.dir * 0.06]) L.box(e - 0.025, 0.012, wl.u0 + 0.4, e + 0.025, 0.014, wl.u1 - 0.3, { faces: 'Y' }); }
    g.mat('weave', shadeHex(run[0], 1.15)); L.box(pc - 1.4, 0.004, tq0 - 0.3, pc + 1.4, 0.011, tq1 + 0.3, { faces: 'YpPqQ' });
  });
  for (const [wl, u] of [[sideA, 7.5 + (seed % 5)], [sideB, D - 5.5 - (seed % 4)], [sideA, D - 3.2]]) {
    const pp = wl.c + wl.dir * 0.65;
    L.block(pp - 0.2, 0, u - 0.25, pp + 0.2, 0.22, u + 0.25, 'wood', shadeHex(wood, 1.1), { bevel: 0.015 });
    L.block(pp - 0.2 + wl.dir * 0.2, 0.22, u - 0.25, pp + 0.2, 0.44, u + 0.25, 'wood', shadeHex(wood, 1.1), { bevel: 0.015 });
  }
  {
    const ep = pc, eq = tq1 - 0.45;
    g.mat('cane', '#b89a62'); L.box(ep - 0.42, ht, eq - 0.16, ep - 0.02, ht + 0.1, eq + 0.16, { bevel: 0.02 });
    g.mat('weave', CR.glove); for (let k = 0; k < 6; k++) L.box(ep - 0.38 + k * 0.06, ht + 0.1, eq - 0.12 + (k % 2) * 0.03, ep - 0.33 + k * 0.06, ht + 0.13, eq + 0.1, { bevel: 0.01 });
    g.mat('felt', CR.oatmeal); for (let k = 0; k < 3; k++) L.box(ep - 0.37 + k * 0.12, ht + 0.13, eq - 0.04, ep - 0.31 + k * 0.12, ht + 0.135, eq + 0.05, { faces: 'Y' });
    s.flush({ tier: 'd', cast: false });
    for (let k = 0; k < 4; k++) L.prop('cup', ep + 0.16 + (k % 2) * 0.16, ht, eq - 0.1 + Math.floor(k / 2) * 0.18, k, { glaze: [CR.cream, CR.slate][k % 2], lid: region === 'peal' ? CR.plum : CR.primrose }, { noCollide: true });
    // pegs by the door: sashes (peal) or children's coats (lending)
    const pgP = doorP + (doorP < pc ? -1.55 : 1.55);
    if (pgP > 1.0 && pgP < W - 1.0 && Math.abs(pgP - doorP) > 1.2) {
      g.mat('wood', wood); L.box(pgP - 0.7, 1.7, 0.34, pgP + 0.7, 1.78, 0.38);
      for (let k = 0; k < 4; k++) {
        const pp = pgP - 0.55 + k * 0.37; g.mat('cast', CR.bronze); L.box(pp - 0.012, 1.7, 0.38, pp + 0.012, 1.73, 0.44);
        if (k === 3 && !open) continue;
        if (region === 'peal') { g.mat('stripe', k % 2 ? CR.plum : CR.indigo); L.box(pp - 0.05, 0.95, 0.4, pp + 0.05, 1.72, 0.42); }
        else { g.mat('weave', k % 2 ? CR.primrose : CR.slate); L.box(pp - 0.16, 1.05, 0.4, pp + 0.16, 1.7, 0.5, { bevel: 0.04 }); }
      }
      s.flush({ tier: 'd' });
    }
  }
  await T();

  const ctx = { s, lot, plan, game, L, g, W, D, H, info, seed, r, region, lay, mir, h, day, open, saturday, thursday, school, keeper, nm, wood, felt, dk,
    pc, tq0, tq1, ht, doorP, regP, regQ, benches, mend, lent, cases, walls, sideA, sideB, back, feat, entries, oldC, noCard, dented, cubAt, named, count, empty, wallT, T };
  await addBellshelfPlay(ctx);
  if (game && game.params && game.params.citylog) console.log('[bellshelf] ' + lot.id + ' ' + region + ' layout ' + lay + (mir ? ' mirrored' : '') + ', ' + W.toFixed(1) + ' x ' + D.toFixed(1) + ', ' + count + ' bells, ' + Math.round(trisOf(s) - tris0) + ' triangles (static), ' + ((s.lights ? s.lights.length : 0) - l0) + ' lights, ' + (work + performance.now() - mark).toFixed(0) + ' ms work [' + slices.join(' ') + '], ' + (performance.now() - t0).toFixed(0) + ' ms with waits');
});

export const place = { id: 'carillon-lots-special-bellshelf', name: 'Carillon: bell shelf', order: 2, always: true, build() {} };
