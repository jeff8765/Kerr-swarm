// special.cotstore: a Rue cot store (content/drums/rue.md §5 cotstore, large, 24 by 20). Cots racked three high down
// both long walls, 59 of them and one gap with a label; prams in a row down the middle with luggage labels; a mending
// bench with a sewing machine and a wheel-truing stand; the lending ledger; crates stencilled for Chervil and Sorrel.
// Somebody is waiting to hear. The thing to take part in: true a pram wheel on the stand; the wobble dies away and a
// stroke goes up on the slate, kept for the visit.
import { registerLot } from '../../city/lots.js';
import { local, meter, bigFront, windowsIn, walkways, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { RUE, regionOf, pick, someone, firstOf, within, hourOf, found, custom, bump, tally, lookNow, mover, onSurface, strokes, word, wordW, readDir } from './lots_special_kit.js';
import { CS_SUBS, CS_NAMES, WALL_CARD, cotLabel, KEEPER, KEEPER_BY, KEEPER_SHUT, CRATES, LEDGER, TRUE_ASK, TRUE_DONE, WAIT, WAIT_SHORT } from './lots_special_cotstore_words.js';

const H1 = 3.2, LEVELS = [0.1, 1.06, 2.02], CL = 1.25, CWD = 0.64, PITCH = 1.36;

registerLot('special.cotstore', async (s, lot, plan, game, tick) => {
  const T = meter(s, game, 'rue cotstore ' + lot.id, tick);
  try { await build(s, lot, plan, game, T); } finally { T.done(); }
});

// One cot, its long side along q, drawn at the origin of L.at (front toward +z there, so the caller turns it).
function cot(g, wood, o) {
  const w = CWD / 2, l = CL / 2, h = 0.82;
  g.mat('wood', wood, { rough: -0.05 });
  for (const x of [-w, w]) for (const z of [-l, l]) g.box(x - 0.025, 0, z - 0.025, x + 0.025, h, z + 0.025);
  for (const x of [-w, w]) { g.box(x - 0.02, h - 0.05, -l, x + 0.02, h, l); g.box(x - 0.02, 0.22, -l, x + 0.02, 0.27, l); }
  for (const z of [-l, l]) g.box(-w, 0.22, z - 0.015, w, h - 0.05, z + 0.015);
  for (const x of [-w, w]) for (let k = 1; k < 8; k++) { const z = -l + (2 * l) * k / 8; g.box(x - 0.008, 0.27, z - 0.008, x + 0.008, h - 0.05, z + 0.008); }
  g.mat('weave', o.mattress || '#ece5d2'); g.box(-w + 0.03, 0.27, -l + 0.03, w - 0.03, 0.37, l - 0.03, { bevel: 0.02 });
  if (o.blanket) { g.mat('weave', o.blanket); g.box(-w + 0.04, 0.37, -l + 0.2, w - 0.04, 0.4, l - 0.05); }
}
// a pram: body, hood, handle, chassis and four wheels, drawn at the origin, front (the hood) toward +z
function pram(g, body, o) {
  g.mat('panel', body, { rough: -0.2 }); g.box(-0.24, 0.45, -0.42, 0.24, 0.8, 0.42, { bevel: 0.05 });
  g.mat('weave', shadeHex(body, 0.8)); g.ball(0, 0.78, 0.24, 0.25, 0.3, 0.2);
  g.mat('cast', '#3a3a3a'); for (const z of [0.1, 0.24, 0.38]) g.box(-0.255, 0.78, z - 0.008, 0.255, 0.8, z + 0.008);
  g.mat('cast', '#3a3a3a', { rough: -0.3 });
  g.tube([[-0.22, 0.8, -0.4], [-0.24, 1.0, -0.62], [0.24, 1.0, -0.62], [0.22, 0.8, -0.4]], 0.014, { segs: 5 });
  for (const x of [-0.22, 0.22]) g.tube([[x, 0.45, -0.32], [x, 0.22, 0], [x, 0.45, 0.32]], 0.012, { segs: 4 });
  for (const x of [-0.27, 0.27]) for (const z of [-0.32, 0.32]) {
    const rr = z < 0 ? 0.2 : 0.16, pts = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2; pts.push([x, rr + Math.sin(a) * rr, z + Math.cos(a) * rr]); }
    g.tube(pts, 0.016, { segs: 4 }); g.box(x - 0.01, rr - 0.02, z - 0.02, x + 0.01, rr + 0.02, z + 0.02);
  }
  if (o.label) { g.mat('paper', '#e9dcb8'); g.box(-0.04, 0.82, -0.66, 0.04, 0.92, -0.63); }
}

async function build(s, lot, plan, game, T) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D, seed = lot.seed >>> 0, r = new Rng(seed ^ 0xc07);
  const rid = regionOf(info, 'fallows'), look = lookNow(seed), pal = look.pal, h = hourOf(game);
  const open = within(h, 9, 18), night = !within(h, 6.5, 22.5);
  const name = pick(seed, 1, CS_NAMES).replace('{n}', info.name);
  const keeper = someone(r), volunteer = someone(r);
  const handsels = rid === 'handsels', middlings = rid === 'middlings', fallows = rid === 'fallows';
  const wood = handsels ? shadeHex(RUE.fallow, 0.72) : RUE.fallow;
  const layout = seed % 3;          // 0: desk at the back right; 1: desk at the back left; 2: desk by the door
  const BQ = D - 2.6;               // the back band starts here: bench, stand, desk, shelf
  T.lap('plan');

  // ---------------- front and shell ----------------
  const dw = 2.4, dp0 = layout === 2 ? W * 0.3 - dw / 2 : W / 2 - dw / 2;
  const wins = windowsIn(0.8, dp0 - 0.6, 1.6, 1.0).concat(windowsIn(dp0 + dw + 0.6, W - 0.8, 1.6, 1.0));
  await bigFront(L, lot, { door: [dp0, dw, 2.6], wins, sill: 0.75, top: 2.4, fin: look.fin, frame: RUE.deep,
    inner: { tint: handsels ? mixHex(pal.wall, RUE.rose, 0.25) : pal.wall, dado: { h: 0.95, mat: 'wood', tint: shadeHex(wood, 0.95) } },
    fascia: { kind: 'fascia', text: name.toUpperCase(), sub: pick(seed, 2, CS_SUBS), palette: [RUE.deep, RUE.white, handsels ? RUE.rose : RUE.flower] }, fasciaW: Math.min(4.2, W * 0.2) }, T);
  L.floor(0, 0.27, W, D, 0, handsels ? 'carpet' : 'planks', handsels ? RUE.rose : mixHex(RUE.maple, pal.floor ? pal.floor[1] : RUE.maple, 0.4));
  L.ceiling(0, 0.27, W, D, H1, 'paint', RUE.white);
  const wo = { tint: handsels ? mixHex(pal.wall, RUE.rose, 0.25) : pal.wall, dado: { h: 0.95, mat: 'wood', tint: shadeHex(wood, 0.95) }, skirt: RUE.grey };
  L.wallQ(0.08, 0.27, D, 0, H1, wo); L.wallQ(W - 0.08, 0.27, D, 0, H1, wo); L.wallP(D - 0.08, 0, W, 0, H1, wo);
  await T();
  T.lap('shell');

  // ---------------- the racks: three high down both long walls ----------------
  const q0 = 1.6, nPer = Math.max(6, Math.min(10, Math.floor((BQ - 0.4 - q0) / PITCH)));
  const slots = [];
  for (const side of [0, 1]) for (let lv = 0; lv < 3; lv++) for (let k = 0; k < nPer; k++) slots.push({ side, lv, k, q: q0 + PITCH * (k + 0.5) });
  // 59 cots (fewer if the racks are short); the rest of the slots stand empty, one with its label left behind
  const nCots = Math.min(59, slots.length - 1), gap = r.i(0, slots.length - 1);
  const filled = slots.filter((_, i) => i !== gap).slice(0, nCots);
  const sheeted = (sl) => middlings && sl.side === 1;
  s.structure(() => {
    g.mat('wood', shadeHex(wood, 0.8));
    for (const side of [0, 1]) {
      const pw = side === 0 ? 0.1 : W - 0.1, pi = side === 0 ? 0.98 : W - 0.98;
      for (let k = 0; k <= nPer; k++) { const q = q0 + PITCH * k; for (const p of [pw, pi]) L.box(p - 0.03, 0, q - 0.03, p + 0.03, 2.95, q + 0.03); }
      for (const y of LEVELS) L.box(Math.min(pw, pi), y - 0.04, q0, Math.max(pw, pi), y, q0 + PITCH * nPer);
    }
  });
  for (const side of [0, 1]) { const pw = side === 0 ? 0.08 : W - 0.08, pi = side === 0 ? 1.0 : W - 1.0; L.solid(Math.min(pw, pi), 0, q0, Math.max(pw, pi), 2.95, q0 + PITCH * nPer); }
  const blankets = [RUE.leaf, RUE.cream, RUE.flower, RUE.rose, '#7c988e', RUE.oat, RUE.lilac];
  s.furniture(() => {
    for (const sl of filled) {
      const pc = sl.side === 0 ? 0.54 : W - 0.54, green = sl.lv === 0 && sl.k === 2 && sl.side === 0;
      L.at(pc, LEVELS[sl.lv], sl.q, 0, (gg) => cot(gg, green ? RUE.leaf : (handsels && sl.k % 3 === 0 ? shadeHex(wood, 1.15) : wood), { blanket: (sl.k + sl.lv * 3 + seed) % 4 !== 0 ? blankets[(sl.k * 3 + sl.lv + sl.side) % blankets.length] : null }));
    }
  });
  await T();
  // labels on a string from the front rail of every cot, and dust sheets over the far rack in the Middlings
  s.detail(() => {
    for (const sl of slots) {
      const has = filled.includes(sl), lost = !has && slots.indexOf(sl) === gap;
      if (!has && !lost) continue;
      const pf = sl.side === 0 ? 0.54 + CWD / 2 + 0.03 : W - 0.54 - CWD / 2 - 0.03, y = LEVELS[sl.lv] + (has ? 0.78 : 0.3), q = sl.q + 0.3;
      g.mat('weave', '#cbbf9f'); L.box(pf - 0.003, y - 0.12, q - 0.003, pf + 0.003, y, q + 0.003);
      g.mat('paper', lost ? '#f4efe2' : ((sl.k + sl.lv) % 3 ? '#e9dcb8' : '#efe3c4')); L.box(pf - 0.004, y - 0.22, q - 0.05, pf + 0.004, y - 0.12, q + 0.05);
    }
  });
  if (middlings) s.deco(() => {
    g.mat('weave', '#ddd6c6');
    const pi = W - 1.02;
    for (let lv = 0; lv < 3; lv++) L.sheet([pi, LEVELS[lv] + 0.95, q0 + 0.1], [pi, LEVELS[lv] + 0.95, q0 + PITCH * nPer - 0.1], [pi - 0.03, LEVELS[lv] + 0.08, q0 + PITCH * nPer - 0.1], [pi - 0.03, LEVELS[lv] + 0.08, q0 + 0.1], { sag: 0.04, ripple: 0.03, nu: 6, nv: 2 });
  });
  void sheeted;
  T.lap('racks');

  // ---------------- prams down the middle ----------------
  const nPram = Math.max(4, Math.min(7, Math.floor((BQ - 3.4) / 1.7)));
  const pramCols = [RUE.navy, RUE.leaf, RUE.cream, RUE.deep, RUE.rose, RUE.grey, RUE.plum];
  const pramAt = [];
  for (let k = 0; k < nPram; k++) pramAt.push([W / 2 + (k % 2 ? 0.35 : -0.35), 3.0 + k * 1.7, k % 2 ? 0 : Math.PI]);
  s.furniture(() => { pramAt.forEach((pa, k) => L.at(pa[0], 0, pa[1], pa[2] + Math.PI / 2, (gg) => pram(gg, pramCols[(k + seed) % pramCols.length], { label: true }))); });
  for (const pa of pramAt) L.solid(pa[0] - 0.62, 0, pa[1] - 0.3, pa[0] + 0.62, 1.0, pa[1] + 0.3);
  // either side of the prams: mattresses airing on a rail, and high chairs round a table of small clothes folded square
  const ap = W / 2 - 4.2, hp = W / 2 + 4.2, aq = 3.6 + (seed % 3) * 0.8;
  s.furniture(() => {
    g.mat('cast', RUE.slate); for (const dq of [-1.3, 1.3]) L.box(ap - 0.03, 0, aq + dq - 0.03, ap + 0.03, 1.25, aq + dq + 0.03); L.tube([[ap, 1.22, aq - 1.3], [ap, 1.22, aq + 1.3]], 0.02, { segs: 5 });
    for (let k = 0; k < 4; k++) { g.mat('weave', k % 2 ? '#ece5d2' : '#e2dccb'); const q = aq - 1.0 + k * 0.62; L.box(ap - 0.06 + 0.16, 0.02, q - 0.27, ap + 0.06 + 0.16, 1.2, q + 0.27, { bevel: 0.03 }); }
    L.prop('table', hp, 0, aq + 0.8, 0, { w: 1.2, d: 0.7, h: 0.72, wood: shadeHex(wood, 0.95), legs: 'trestle' });
    for (let k = 0; k < 9; k++) { g.mat('weave', blankets[(k * 2 + seed) % blankets.length]); const pp = hp - 0.45 + (k % 3) * 0.3, qq = aq + 0.62 + Math.floor(k / 3) * 0.16; L.box(pp - 0.12, 0.72, qq - 0.06, pp + 0.12, 0.72 + 0.05 + (k % 2) * 0.03, qq + 0.06, { bevel: 0.01 }); }
    for (let k = 0; k < 3; k++) {
      const pp = hp - 0.9 + k * 0.9, qq = aq + 2.0;
      g.mat('wood', k === 1 ? RUE.leaf : wood);
      for (const dx of [-0.17, 0.17]) for (const dz of [-0.17, 0.17]) L.tube([[pp + dx, 0, qq + dz], [pp + dx * 0.55, 0.62, qq + dz * 0.55]], 0.016, { segs: 4 });
      L.box(pp - 0.15, 0.6, qq - 0.15, pp + 0.15, 0.64, qq + 0.15); L.box(pp - 0.15, 0.64, qq + 0.12, pp + 0.15, 0.95, qq + 0.15); L.box(pp - 0.2, 0.78, qq - 0.3, pp + 0.2, 0.8, qq - 0.08);
    }
  });
  L.solid(ap - 0.1, 0, aq - 1.35, ap + 0.3, 1.25, aq + 1.35); L.solid(hp - 1.15, 0, aq + 0.45, hp + 1.15, 1.0, aq + 2.25);
  await T();

  // ---------------- the back band: mending bench, truing stand, slate, desk, dispatch shelf ----------------
  const flip = layout === 1, P = (p) => (flip ? W - p : p);
  const bench = [P(1.4), P(5.0)], stand = P(6.2), shelf = [P(W - 4.2), P(W - 1.3)], deskP = layout === 2 ? W * 0.62 : P(W - 6.6), deskQ = layout === 2 ? 1.25 : BQ + 1.2;
  const bq = D - 0.55;
  s.furniture(() => {
    // the mending bench: a long table, a sewing machine, a lamp, a basket of small clothes, a roll of ticking
    const b0 = Math.min(bench[0], bench[1]), b1 = Math.max(bench[0], bench[1]);
    g.mat('wood', shadeHex(wood, 1.05), { rough: -0.1 }); L.box(b0, 0.84, bq - 0.4, b1, 0.89, bq + 0.35, { bevel: 0.01 });
    g.mat('wood', shadeHex(wood, 0.75)); for (const p of [b0 + 0.1, b1 - 0.1]) L.box(p - 0.04, 0, bq - 0.35, p + 0.04, 0.84, bq + 0.3);
    const sm = (b0 + b1) / 2 - 0.4;
    g.mat('paint', RUE.black, { rough: -0.3 }); L.box(sm - 0.22, 0.89, bq - 0.08, sm + 0.22, 0.95, bq + 0.12); L.box(sm + 0.12, 0.95, bq - 0.04, sm + 0.2, 1.17, bq + 0.08); L.box(sm - 0.2, 1.12, bq - 0.04, sm + 0.2, 1.2, bq + 0.08); L.box(sm - 0.2, 1.0, bq - 0.03, sm - 0.14, 1.12, bq + 0.07);
    g.mat('cast', '#b08a45', { rough: -0.3 }); L.cyl(sm + 0.24, 1.08, bq + 0.02, 0.05, 0.03);
    g.mat('weave', RUE.oat); L.box(b1 - 0.9, 0.89, bq - 0.3, b1 - 0.4, 1.12, bq + 0.1, { bevel: 0.04 });
    for (let k = 0; k < 5; k++) { g.mat('weave', blankets[(k + seed) % blankets.length]); L.box(b1 - 0.86 + k * 0.08, 1.05, bq - 0.26, b1 - 0.8 + k * 0.08, 1.18, bq + 0.04, { bevel: 0.02 }); }
    L.prop('stool', sm, 0, bq - 0.85, 0, { wood: RUE.fallow });
    // the truing stand: two uprights and an axle, a pointer at the rim
    g.mat('cast', RUE.slate); L.box(stand - 0.3, 0, bq - 0.3, stand + 0.3, 0.06, bq + 0.3); for (const dp of [-0.12, 0.12]) L.box(stand + dp - 0.02, 0.06, bq - 0.02, stand + dp + 0.02, 1.02, bq + 0.02);
    L.box(stand - 0.12, 0.6, bq + 0.27, stand - 0.1, 1.0, bq + 0.3); g.mat('paint', '#c9552e'); L.box(stand - 0.13, 0.66, bq + 0.28, stand - 0.09, 0.69, bq + 0.31);
    // the dispatch shelf with crates
    const s0 = Math.min(shelf[0], shelf[1]), s1 = Math.max(shelf[0], shelf[1]);
    g.mat('wood', shadeHex(wood, 0.8)); for (const y of [0.02, 0.9]) L.box(s0, y, D - 0.75, s1, y + 0.04, D - 0.1); for (const p of [s0 + 0.05, s1 - 0.05]) L.box(p - 0.03, 0, D - 0.75, p + 0.03, 1.8, D - 0.1);
    g.mat('wood', '#b8996f'); for (let k = 0; k < 3; k++) { const p = s0 + 0.15 + k * (s1 - s0 - 0.3) / 3; L.box(p, 0.06, D - 0.7, p + (s1 - s0 - 0.3) / 3 - 0.1, 0.62, D - 0.15, { bevel: 0.01 }); L.box(p + 0.15, 0.94, D - 0.7, p + (s1 - s0 - 0.3) / 3 - 0.25, 1.36, D - 0.15, { bevel: 0.01 }); }
    // the ledger desk
    L.prop('table', deskP, 0, deskQ, 0, { w: 1.4, d: 0.7, h: 0.76, wood: shadeHex(wood, 0.9), legs: 'turned' });
    L.prop('chair', deskP, 0, deskQ + (layout === 2 ? -0.6 : 0.62), layout === 2 ? 0 : Math.PI, { wood: RUE.fallow, back: 'slat' });
  });
  s.detail(() => {
    g.mat('paper', '#efe6cc'); L.box(deskP - 0.32, 0.76, deskQ - 0.2, deskP + 0.32, 0.8, deskQ + 0.2); g.mat('panel', RUE.deep); L.box(deskP - 0.33, 0.755, deskQ - 0.21, deskP - 0.3, 0.802, deskQ + 0.21);
    g.mat('glaze', RUE.leaf); L.cyl(deskP + 0.5, 0.76, deskQ, 0.045, 0.1);
  });
  // slings and small clothes on pegs along the back wall; with the desk by the door, the green cot made up on the floor
  s.detail(() => {
    const a = Math.min(P(9.4), P(W - 5.0)), b = Math.max(P(9.4), P(W - 5.0));
    g.mat('wood', shadeHex(wood, 0.9)); L.box(a, 1.78, D - 0.24, b, 1.84, D - 0.16);
    for (let p = a + 0.25, k = 0; p < b - 0.2; p += 0.42, k++) { if (layout !== 2 && Math.abs(p - deskP) < 1.2) continue; g.mat('cast', '#7e7a72'); L.box(p - 0.01, 1.7, D - 0.3, p + 0.01, 1.74, D - 0.16); g.mat('weave', blankets[(k * 3 + seed) % blankets.length]); L.box(p - 0.14, 1.05 + (k % 3) * 0.1, D - 0.26, p + 0.14, 1.72, D - 0.2, { bevel: 0.02 }); }
  });
  if (layout === 2) { const gp = P(W - 7.4); s.furniture(() => { L.at(gp, 0, D - 1.6, Math.PI / 2, (gg) => cot(gg, RUE.leaf, { blanket: RUE.cream })); L.prop('chair', gp + (flip ? 1.1 : -1.1), 0, D - 1.6, flip ? -Math.PI / 2 : Math.PI / 2, { wood: RUE.fallow, back: 'slat' }); }); L.solid(gp - 0.7, 0, D - 2.0, gp + 0.7, 0.85, D - 1.2); }
  // the stencils on the crates, as geometry: CHERVIL and SORREL, front faces at q = D - 0.7 looking -q
  s.deco(() => {
    const s0 = Math.min(shelf[0], shelf[1]), s1 = Math.max(shelf[0], shelf[1]), S = onSurface('p', D - 0.7, -1, 0.004), dir = readDir(L, 'p', -1);
    g.mat('plain', RUE.black, { rough: 0.4 });
    const cw = (s1 - s0 - 0.3) / 3;
    ['CHERVIL', 'SORREL', 'CHERVIL'].forEach((wd, k) => { const c = s0 + 0.15 + k * cw + (cw - 0.1) / 2, hh = Math.min(0.11, (cw - 0.2) / wordW(wd)); word(L, S, wd, c - dir * wordW(wd) * hh / 2, 0.28, hh, { dir, segs: 3 }); });
  });
  await T();
  T.lap('back');

  // ---------------- the slate of trued wheels, and the wheel on the stand ----------------
  const slP = P(8.4), S = onSurface('p', D - 0.19, -1, 0.004), sdir = readDir(L, 'p', -1);
  s.structure(() => { g.mat('slate', RUE.board); L.box(slP - 0.55, 1.2, D - 0.19, slP + 0.55, 1.9, D - 0.16); g.mat('wood', wood); L.box(slP - 0.58, 1.17, D - 0.24, slP + 0.58, 1.2, D - 0.16); });
  const base = 6 + (seed % 11), u0 = slP - sdir * 0.45;
  const strokeAt = (k) => { const grp = Math.floor(k / 5), i = k % 5, row = Math.floor(grp / 6), gc = grp % 6, hh = 0.13, st = hh * 0.17, ub = u0 + sdir * gc * (st * 4 + hh * 0.9), vb = 1.7 - row * 0.2; return i < 4 ? [S(ub + sdir * i * st, vb), S(ub + sdir * (i * st + 0.01), vb + hh)] : [S(ub - sdir * st * 0.4, vb + hh * 0.15), S(ub + sdir * st * 3.4, vb + hh * 0.8)]; };
  s.deco(() => { g.mat('plain', RUE.chalk, { rough: 0.4 }); for (let k = 0; k < base; k++) L.tube(strokeAt(k), 0.006, { segs: 3 }); });
  const trueKey = 'rue.cot.trued.' + info.key;
  const extra = [];
  for (let k = 0; k < 6; k++) { const m = mover(L, [slP, 1.5, D - 0.18], (H) => { H.mat('plain', RUE.chalk, { rough: 0.4 }); H.tube(strokeAt(base + k), 0.006, { segs: 3 }); }, { radius: 1 }); if (m) { m.hide(k >= tally(game, trueKey)); extra.push(m); } }
  const wheelR = 0.26, wheelY = 0.62;
  const wheel = mover(L, [stand, wheelY, bq], (H) => {
    H.mat('cast', '#3a3a3a', { rough: -0.2 }); const ring = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2; ring.push([stand, wheelY + Math.sin(a) * wheelR, bq + Math.cos(a) * wheelR]); } H.tube(ring, 0.022, { segs: 5 });
    H.mat('cast', '#b9b6ad', { rough: -0.4 }); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; H.tube([[stand, wheelY, bq], [stand, wheelY + Math.sin(a) * (wheelR - 0.02), bq + Math.cos(a) * (wheelR - 0.02)]], 0.005, { segs: 3 }); }
    H.box(stand - 0.06, wheelY - 0.03, bq - 0.03, stand + 0.06, wheelY + 0.03, bq + 0.03);
  }, { radius: 0.5 });
  await T();
  T.lap('stand');

  // ---------------- the bench by the window, where somebody waits ----------------
  const wb = layout === 2 ? [W * 0.08 + 0.4, W * 0.08 + 2.2] : [P(1.6), P(3.4)];
  const wbm = (wb[0] + wb[1]) / 2, waiting = open && (fallows || r.chance(0.35));
  s.furniture(() => L.prop('bench', wbm, 0, 0.85, 0, { w: 1.8, back: true, wood: RUE.fallow }, { noSpots: true }));
  if (waiting) { L.spot('sit', wbm - 0.4, 0.45, 0.95, 0, { tags: ['wait', 'rue-cotstore'] }); L.spot('sit', wbm + 0.4, 0.45, 0.95, 0, { tags: ['wait', 'rue-cotstore'] }); }
  // an empty pram beside them (Fallows), or a folded blanket
  if (waiting) s.furniture(() => L.at(wbm + 1.5, 0, 1.2, 0, (gg) => pram(gg, RUE.leaf, {})));
  if (open) { L.spot('counter', deskP, 0, deskQ + (layout === 2 ? -0.6 : 0.62), layout === 2 ? 0 : Math.PI, { tags: ['rue-cotstore', 'elders', 'write'] }); L.spot('work', P(3.2), 0, bq - 0.85, 0, { tags: ['rue-cotstore', 'sew'] }); }
  if (open && fallows) L.spot('stand', deskP + 0.2, 0, deskQ + (layout === 2 ? 0.75 : -0.8), layout === 2 ? Math.PI : 0, { tags: ['rue-cotstore'] });
  L.spot('stand', W / 2 + 1.4, 0, 4.4 + r.f(0, 3), -Math.PI / 2, { tags: ['rue-cotstore', 'look'] });

  // ---------------- signs: the wall card by the door; the ledger desk's plate ----------------
  L.sign({ kind: 'notice', title: 'A cot is 12 kg', lines: ['300 kays new.', 'This room holds 59.', 'That is 17,700 kays of cot,', 'and every one has been slept in.'] }, dp0 + dw + 0.75, 1.55, 0.36, [0, 1], { w: 0.62, h: 0.62 });
  L.sign({ kind: 'plate', text: 'LENDING', sub: 'free with a licence · bring it back' }, deskP, 1.6, layout === 2 ? 0.36 : D - 0.18, [0, layout === 2 ? 1 : -1], { w: 0.7, h: 0.22 });
  T.lap('signs');

  // ---------------- light ----------------
  const pw = open ? 1.3 : night ? 0.25 : 0.5, roomClip = L.clip(0.1, 0, 0.27, W - 0.1, H1, D - 0.1);
  L.glowBox(0.1, 0, 0.27, W - 0.1, H1, D - 0.1, { sky: '#fff0d6', ground: '#c9a57c', power: open ? 0.34 : 0.12 });
  for (const q of [D * 0.3, D * 0.68]) for (const p of [W * 0.3, W * 0.7]) { if (!open && !(p < W / 2 && q < D / 2)) continue; L.lamp('panel', p, H1, q, { w: 1.2, d: 0.4, K: 3200, power: pw, clip: roomClip }); }
  if (open) { L.lamp('spot', Math.min(bench[0], bench[1]) + 1.4, 1.75, bq - 0.1, { to: [Math.min(bench[0], bench[1]) + 1.4, 0.9, bq], K: 3000, power: 0.6, range: 3, clip: roomClip }); L.lamp('globe', deskP + 0.45, 1.25, deskQ, { drop: 0, r: 0.1, K: 2700, power: 0.45, range: 3.2, clip: roomClip }); }
  T.lap('light');

  // ---------------- walkways, sound, zone ----------------
  const mid = W / 2, side = [1.6, W - 1.6];
  walkways(L, [[[dp0 + dw / 2, -0.7], [dp0 + dw / 2, 1.2], [dp0 + dw / 2, 1.9]], [[side[0], 1.9], [side[1], 1.9]], [[side[0], 1.9], [side[0], BQ + 0.3]], [[side[1], 1.9], [side[1], BQ + 0.3]], [[side[0], BQ + 0.3], [side[1], BQ + 0.3]], [[mid + 1.4, 1.9], [mid + 1.4, BQ + 0.3]]], 1.2);
  if (open) L.loop('murmur', W / 2, 1.2, D / 2, { vol: fallows ? 0.22 : 0.1, radius: 12, param: fallows ? 0.4 : 0.15 });
  L.loop('hum-lamp', W / 2, 2.9, D * 0.5, { vol: 0.05, radius: 8 });
  s.zoneBox({ id: lot.id, place: 'rue-cotstore', box: [lot.x0, -0.5, lot.z0, lot.x1, H1, lot.z1], name, sub: info.name + ' · ' + (open ? 'cots lent free with a licence' : 'shut till nine'), ambience: 'shop', reverb: 'room', cell: info.key });
  await T();

  // ---------------- things to do ----------------
  const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
  const labelKey = 'rue.cot.labels.' + info.key;
  for (const sdx of [0, 1]) act(sdx === 0 ? 1.4 : W - 1.4, 1.2, q0 + PITCH * nPer * 0.5, 2.4, 'Read a cot\'s label', (gm) => {
    const n = bump(gm, labelKey), rr = new Rng((seed + n * 7919 + sdx * 31) >>> 0);
    const lines = [cotLabel(rr, rid)];
    if (n === 1) lines.push(pick(seed, 5, ['Every cot on the rack has one, on a string from the front rail.', 'The labels are luggage labels, the old kind with a reinforced hole.', 'Some labels have been written over so often the card has gone soft.', 'There are 59 of them on this wall and the other.']));
    tell(gm, name, lines); found(gm, 'cots-row'); custom(gm, handsels ? 'A Third' : 'Drawn');
  });
  act(dp0 + dw + 0.75, 1.5, 0.9, 1.4, 'Read the card by the door', (gm) => tell(gm, name, WALL_CARD));
  act(deskP, 1.2, deskQ + (layout === 2 ? 0.2 : -0.2), 1.8, 'Talk to the keeper', (gm) => {
    const hh = hourOf(gm); if (!within(hh, 9, 18)) { tell(gm, firstOf(keeper), [pick(seed + Math.floor(hh), 6, KEEPER_SHUT)]); return; }
    const pool = KEEPER.concat(KEEPER_BY[rid] || []), n = bump(gm, 'rue.cot.keeper.' + info.key);
    tell(gm, firstOf(keeper), [pool[(seed + n * 5) % pool.length]]);
  });
  act(deskP - 0.3, 1.0, deskQ, 1.3, 'Look at the lending ledger', (gm) => tell(gm, name, [pick(seed + (gm.clock ? gm.clock.day : 0), 7, LEDGER)]));
  act((shelf[0] + shelf[1]) / 2, 0.9, D - 1.2, 1.6, 'Read the crates', (gm) => { const n = bump(gm, 'rue.cot.crates.' + info.key); tell(gm, name, [CRATES[(seed + n) % CRATES.length], CRATES[(seed + n + 2) % CRATES.length]]); });
  if (waiting) act(wbm, 1.0, 1.4, 1.8, 'Sit with the ones waiting', (gm) => {
    const k = 'rue.cot.wait.' + info.key, n = bump(gm, k);
    tell(gm, name, n === 1 ? pick(seed, 8, WAIT) : [pick(seed + n, 9, WAIT_SHORT)]);
  });
  // true a pram wheel: it spins with a wobble against the pointer; a quarter turn on a spoke at a time and the wobble dies
  let spinning = null;
  act(stand, 0.9, bq - 0.6, 1.4, (gm) => (spinning ? 'The wheel is spinning' : 'True a pram wheel'), async (gm) => {
    if (spinning || !wheel) return;
    if (!within(hourOf(gm), 9, 18)) { toast(gm, pick(seed, 10, ['The stand is locked for the night. The wheel will wait.', 'Shut. The wheel is off the stand and hung on its hook.', 'The volunteer has gone home. Come back on a Thursday, or any day.', 'Not now. The keeper has the spoke key.'])); return; }
    await tell(gm, firstOf(volunteer), [pick(seed + tally(gm, trueKey), 11, TRUE_ASK)]);
    spinning = { t: 0, a: 0, w: 9, wob: 0.035 };
    L.sfx(gm, 'whoosh', stand, wheelY, bq, { vol: 0.3, rate: 1.4 });
  });
  let ping = 0;
  s.every((dt) => {
    if (!spinning || !wheel) return;
    const sp = spinning; sp.t += dt; sp.a += sp.w * dt; sp.w = Math.max(1.2, sp.w - dt * 0.9);
    // the truing: four quarter turns at 1, 2, 3 and 4 seconds, each halving the wobble, each with a tick of the spoke key
    const turns = Math.min(4, Math.floor(sp.t)); const wob = 0.035 * Math.pow(0.45, turns);
    if (turns > ping) { ping = turns; L.sfx(game, 'clunk', stand, wheelY, bq, { vol: 0.25, rate: 2.2 }); }
    wheel.spin('p', sp.a); wheel.to(stand + Math.sin(sp.a) * wob, wheelY, bq);
    if (sp.t > 5.2) {
      spinning = null; ping = 0; wheel.home();
      const n = bump(game, trueKey); if (extra[n - 1]) extra[n - 1].hide(false);
      L.sfx(game, 'chalk', slP, 1.5, D - 0.2, { vol: 0.5 });
      toast(game, pick(seed + n, 12, TRUE_DONE) + (n > 1 ? ' That is ' + n + ' from you.' : ''), 'gain');
    }
  });
  T.lap('use');
}

export const place = { id: 'rue-lots-cotstore', name: 'Rue: cot stores', order: 2, always: true, build() {} };
