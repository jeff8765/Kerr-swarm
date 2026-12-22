// special.skatehall: a block's rink (content/drums/rue.md §5 skatehall, XL: oval floor about 30 by 20, hall 7 m, a
// gallery at 4 m along one long side). A barrier lettered HEAVY down the side where skaters go spinward and LIGHT down
// the side where they go anti; hire and shoe shelves by the door; a broth hatch; a band corner; benches; the falls
// board. People skate round on the people system's own walkers. The thing to take part in: hire skates and go round,
// and jump (on the light side, or the heavy side, once).
import { registerLot } from '../../city/lots.js';
import { local, meter, bigFront, windowsIn, walkways, tell, toast, choose } from '../../places/lots_market_kit.js';
import { Rng, shadeHex, mixHex, clamp } from '../../core/util.js';
import { RUE, regionOf, pick, someone, firstOf, within, hourOf, custom, bump, tally, lookNow, mover, onSurface, word, wordW, readDir, deckOf, heavyLight, f2 } from './lots_special_kit.js';
import { stadium, perimeter, senseOf, spinwardAt, lapRide } from './lots_special_skatehall_ride.js';
import { waltz } from './lots_special_skatehall_waltz.js';
import { SH_NAMES, SH_SUBS, RULES, RULES_MORE, HIRE, HIRE_BY, HIRE_SHUT, BROTH, BROTH_LINES, LAP_HEAVY, LAP_LIGHT, JUMP_LIGHT, FALL_HEAVY, FALLS_SAY, SLEEPER, WATCH } from './lots_special_skatehall_words.js';

const H1 = 3.2, HH = 7.0, FB = 4.6, GAL = 4.0;

// opening hours by region: [open, close] (close past midnight wraps), and the busy part
const HOURS = { shifts: [15, 7], lodgings: [16, 2], kitchens: [15, 1], middlings: [10, 22] };

registerLot('special.skatehall', async (s, lot, plan, game, tick) => {
  const T = meter(s, game, 'rue skatehall ' + lot.id, tick);
  try { await build(s, lot, plan, game, T); } finally { T.done(); }
});

async function build(s, lot, plan, game, T) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D, seed = lot.seed >>> 0, r = new Rng(seed ^ 0x5ca7);
  const rid = regionOf(info, 'shifts'), look = lookNow(seed), pal = look.pal, h = hourOf(game);
  const hrs = HOURS[rid] || [15, 1], open = within(h, hrs[0], hrs[1]);
  const busy = open ? (rid === 'shifts' ? (within(h, 22, 7) ? 1 : 0.55) : within(h, 19, hrs[1]) ? 0.9 : 0.5) : 0;
  const kidsHour = rid === 'middlings' && within(h, 16, 17);
  const name = pick(seed, 1, SH_NAMES).replace('{n}', info.name);
  const keeper = someone(r), cook = someone(r);
  const deck = deckOf(info), HL = heavyLight(info, 5);
  const layout = seed % 3;            // 0: hire left of the door; 1: hire right; 2: door off-centre, band corner swapped
  const flip = layout === 1, P = (p) => (flip ? W - p : p);
  // the oval: long axis along p
  const B = clamp((D - FB - 6.2) / 2, 7.5, 10), A = clamp(W / 2 - 3.2, B + 3, 15.5), cp = W / 2, cq = FB + 1.6 + B;
  const track = { cp, cq, ls: A - B, rr: B };
  const sense = senseOf(L, cp, cq, B);
  // which straight is heavy: the one whose travel is spinward
  const frontHeavy = spinwardAt(L, cp, cq, A - B, B, 0.2 * 1, sense) > 0;
  T.lap('plan');

  // ---------------- front and shell ----------------
  const dw = 3.0, dp0 = layout === 2 ? W * 0.36 - dw / 2 : W / 2 - dw / 2;
  const wins = windowsIn(0.8, dp0 - 0.7, 1.6, 1.4).concat(windowsIn(dp0 + dw + 0.7, W - 0.8, 1.6, 1.4));
  const fasc = { kind: 'fascia', text: name.toUpperCase(), sub: pick(seed, 2, SH_SUBS), palette: rid === 'shifts' ? [RUE.slate, RUE.white, RUE.pink] : [RUE.deep, RUE.white, RUE.flower] };
  await bigFront(L, lot, { door: [dp0, dw, 2.7], wins, sill: 0.9, top: 2.4, fin: look.fin, frame: rid === 'shifts' ? RUE.plum : RUE.deep,
    inner: { tint: pal.wall, dado: { h: 1.1, mat: 'wood', tint: shadeHex(RUE.fallow, 0.9) } }, fascia: fasc, fasciaW: Math.min(4.6, W * 0.16), glow: open ? 1.8 : 0.4 }, T);
  const plank = mixHex(RUE.maple, '#d8b27c', 0.3);
  L.floor(0, 0.27, W, FB, 0, rid === 'shifts' ? 'deckplate' : 'terrazzo', rid === 'shifts' ? RUE.steel : RUE.cream);
  L.floor(0, FB, W, D, 0, 'planks', plank);
  L.ceiling(0, 0.27, W, FB, H1, 'paint', RUE.white);
  L.ceiling(0, FB, W, D, HH, 'panel', rid === 'shifts' ? '#5c6570' : '#d6d0c2');
  const wallT = rid === 'shifts' ? mixHex(pal.wall, RUE.slate, 0.25) : pal.wall, DADO = { h: 1.1, mat: 'wood', tint: shadeHex(RUE.fallow, 0.9) };
  L.wallQ(0.08, 0.27, D, 0, H1, { tint: wallT, dado: DADO, skirt: RUE.grey }); L.wallQ(W - 0.08, 0.27, D, 0, H1, { tint: wallT, dado: DADO, skirt: RUE.grey });
  L.wallQ(0.08, FB, D, H1, HH - H1, { tint: wallT }); L.wallQ(W - 0.08, FB, D, H1, HH - H1, { tint: wallT });
  L.wallP(D - 0.08, 0, W, 0, HH, { tint: wallT, dado: DADO, skirt: RUE.grey });
  // the front band's inner wall: wide open in the middle onto the rink, a soffit over it, the wall up to 7 m above
  L.wallP(FB, 0, W, H1, HH - H1, { tint: wallT });
  s.structure(() => { g.mat('wood', shadeHex(RUE.fallow, 0.8)); L.box(0.1, H1 - 0.35, FB - 0.15, W - 0.1, H1, FB + 0.15); for (const p of [W * 0.2, W * 0.4, W * 0.6, W * 0.8]) L.box(p - 0.16, 0, FB - 0.16, p + 0.16, H1, FB + 0.16, { bevel: 0.01 }); });
  for (const p of [W * 0.2, W * 0.4, W * 0.6, W * 0.8]) L.solid(p - 0.16, 0, FB - 0.16, p + 0.16, H1, FB + 0.16);
  await T();
  T.lap('shell');

  // ---------------- the barrier: a 1.1 m wall round the oval, a gap toward the door, HEAVY and LIGHT on the straights ----------------
  const gapS = (A - B) * 0.4, gapW = 1.6, per = perimeter(A - B, B), nSeg = Math.round(per / 1.0);
  const barrierCol = rid === 'shifts' ? RUE.plum : RUE.deep;
  s.structure(() => {
    for (let k = 0; k < nSeg; k++) {
      const s0 = per * k / nSeg, s1 = per * (k + 1) / nSeg; if (s1 > gapS && s0 < gapS + gapW) continue;
      const a = stadium(cp, cq, A - B, B, s0), b = stadium(cp, cq, A - B, B, s1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.02, ang = Math.atan2(b[0] - a[0], b[1] - a[1]) + Math.PI / 2;
      L.at(m[0], 0, m[1], ang, (gg) => { gg.mat('panel', barrierCol, { rough: -0.1 }); gg.box(-len / 2, 0, -0.04, len / 2, 1.0, 0.04); gg.mat('wood', RUE.fallow, { rough: -0.2 }); gg.box(-len / 2, 1.0, -0.08, len / 2, 1.1, 0.08); });
      L.solid(Math.min(a[0], b[0]) - 0.06, 0, Math.min(a[1], b[1]) - 0.06, Math.max(a[0], b[0]) + 0.06, 1.1, Math.max(a[1], b[1]) + 0.06);
    }
  });
  // the letters, in cream, on the inside face of both straights (seen across the floor) and the outside of the front one
  s.deco(() => {
    g.mat('plain', RUE.cream, { rough: 0.3 });
    const put = (q, out, text) => { const S = onSurface('p', q, out, 0.05), dir = readDir(L, 'p', out), hh = 0.5, w = wordW(text) * hh; word(L, S, text, cp - dir * w / 2, 0.25, hh, { dir, r: 0.035, segs: 4 }); };
    const fq = cq - B, bq = cq + B;
    put(fq, 1, frontHeavy ? 'HEAVY' : 'LIGHT'); put(fq, -1, frontHeavy ? 'HEAVY' : 'LIGHT'); put(bq, -1, frontHeavy ? 'LIGHT' : 'HEAVY');
  });
  // the floor's lane line and the jump marks on the light straight
  s.deco(() => {
    g.mat('plain', RUE.flower, { rough: 0.3 });
    const pts = []; for (let k = 0; k <= 64; k++) { const pq = stadium(cp, cq, A - B, B - 3.2, (perimeter(A - B, B - 3.2) * k) / 64); pts.push([pq[0], 0.006, pq[1]]); }
    L.tube(pts, 0.03, { segs: 3 });
    const lq = frontHeavy ? cq + B - 1.4 : cq - B + 1.4;
    for (let k = -2; k <= 2; k++) L.box(cp + k * 1.2 - 0.25, 0.004, lq - 0.04, cp + k * 1.2 + 0.25, 0.01, lq + 0.04);
  });
  await T();
  T.lap('barrier');

  // ---------------- the gallery at 4 m along the back, with the band corner on it ----------------
  const gq = D - 2.8;
  L.floor(0.1, gq, W - 0.1, D - 0.1, GAL, 'planks', shadeHex(plank, 0.9));
  s.structure(() => {
    g.mat('wood', shadeHex(RUE.fallow, 0.8)); L.box(0.1, GAL - 0.3, gq, W - 0.1, GAL, D - 0.1);
    for (let p = 2; p < W - 1; p += 4.5) L.box(p - 0.12, 0, gq + 0.05, p + 0.12, GAL - 0.3, gq + 0.29);
    g.mat('cast', barrierCol); L.tube([[0.2, GAL + 1.0, gq + 0.1], [W - 0.2, GAL + 1.0, gq + 0.1]], 0.03, { segs: 5 });
    for (let p = 0.6; p < W - 0.3; p += 0.5) L.box(p - 0.012, GAL, gq + 0.08, p + 0.012, GAL + 1.0, gq + 0.12);
  });
  for (let p = 2; p < W - 1; p += 4.5) L.solid(p - 0.12, 0, gq + 0.05, p + 0.12, GAL - 0.3, gq + 0.29);
  // the band corner: a little organ booth and chairs on the gallery; music stands
  const bandP = layout === 2 ? W - 6 : P(6);
  s.furniture(() => {
    L.at(bandP, GAL, D - 1.2, Math.PI, (gg) => { gg.mat('wood', shadeHex(RUE.fallow, 0.7)); gg.box(-0.9, 0, -0.4, 0.9, 1.3, 0.4, { bevel: 0.02 }); gg.mat('cast', '#b08a45', { rough: -0.4 }); for (let k = 0; k < 9; k++) gg.cyl(-0.7 + k * 0.17, 1.3, 0.25, 0.04, 0.5 + Math.sin(k * 0.7) * 0.25 + 0.3); gg.mat('paint', RUE.cream); gg.box(-0.7, 0.75, -0.42, 0.7, 0.82, -0.3); });
    for (let k = 0; k < 3; k++) L.prop('chair', bandP + (k - 1) * 1.1 + (flip ? -2.6 : 2.6), GAL, D - 1.4, Math.PI, { wood: RUE.fallow, back: 'slat' });
  });
  const bandOn = open && (rid !== 'shifts' || within(h, 4, 7) || within(h, 22, 24) || within(h, 0, 4));
  T.lap('gallery');

  // ---------------- under the gallery and round the floor: benches ----------------
  s.furniture(() => {
    for (let p = 3; p < W - 3; p += 4.5) L.prop('bench', p + 2.25, 0, D - 1.0, Math.PI, { w: 2.4, back: true, wood: RUE.fallow }, { noSpots: true });
    for (const sd of [0, 1]) for (let q = FB + 3; q < gq - 2; q += 5) L.prop('bench', sd ? W - 0.9 : 0.9, 0, q, sd ? -Math.PI / 2 : Math.PI / 2, { w: 2.4, back: true, wood: RUE.fallow }, { noSpots: true });
  });
  const benchSits = [];
  for (let p = 3; p < W - 3; p += 4.5) benchSits.push([p + 2.25 - 0.5, D - 1.3, Math.PI], [p + 2.25 + 0.5, D - 1.3, Math.PI]);
  for (const sd of [0, 1]) for (let q = FB + 3; q < gq - 2; q += 5) benchSits.push([sd ? W - 1.2 : 1.2, q, sd ? -Math.PI / 2 : Math.PI / 2]);
  await T();

  // ---------------- the front band: hire desk and shoe shelves on one side of the door, the broth hatch on the other ----------------
  const hireP = layout === 2 ? dp0 + dw + 3.2 : P(W / 2 - 6), brothP = layout === 2 ? dp0 + dw + 9.5 : P(W / 2 + 6.5), cq0 = FB - 1.4;
  s.furniture(() => {
    // the hire counter, skates on the shelf behind in rows by size
    g.mat('wood', RUE.fallow, { rough: -0.1 }); L.box(hireP - 1.6, 0, cq0 - 0.3, hireP + 1.6, 1.0, cq0 + 0.3, { bevel: 0.01 }); g.mat('wood', shadeHex(RUE.fallow, 1.1)); L.box(hireP - 1.65, 1.0, cq0 - 0.35, hireP + 1.65, 1.05, cq0 + 0.35);
    g.mat('wood', shadeHex(RUE.fallow, 0.8)); for (const y of [0.4, 0.9, 1.4, 1.9]) L.box(hireP - 1.8, y, FB - 0.5, hireP + 1.8, y + 0.03, FB - 0.2);
    for (let k = 0; k < 4 * 9; k++) { const row = Math.floor(k / 9), i = k % 9; if ((k * 7 + seed) % 5 === 0) continue; const p = hireP - 1.6 + i * 0.4, y = 0.43 + row * 0.5;
      g.mat('weave', rid === 'shifts' ? (k % 3 ? RUE.navy : RUE.plum) : (k % 3 ? '#e9e2d0' : RUE.navy)); L.box(p, y, FB - 0.45, p + 0.11, y + 0.14, FB - 0.22, { bevel: 0.02 }); L.box(p + 0.14, y, FB - 0.45, p + 0.25, y + 0.14, FB - 0.22, { bevel: 0.02 });
      g.mat('cast', '#3a3a3a'); L.box(p, y - 0.03, FB - 0.44, p + 0.25, y, FB - 0.23); }
  });
  // the shoe shelf by the door: cubbies, numbered, shoes in pairs in some
  const shoeP0 = layout === 2 ? dp0 - 3.4 : (flip ? dp0 + dw + 0.6 : dp0 - 3.4), shoeQ = 0.62;
  s.furniture(() => {
    g.mat('wood', shadeHex(RUE.fallow, 0.9)); L.box(shoeP0, 0, shoeQ - 0.25, shoeP0 + 2.8, 1.3, shoeQ + 0.0);
    g.mat('wood', shadeHex(RUE.fallow, 0.7)); for (let k = 0; k <= 7; k++) L.box(shoeP0 + k * 0.4 - 0.01, 0, shoeQ, shoeP0 + k * 0.4 + 0.01, 1.3, shoeQ + 0.02); for (const y of [0.43, 0.86]) L.box(shoeP0, y, shoeQ, shoeP0 + 2.8, y + 0.02, shoeQ + 0.02);
    for (let k = 0; k < 21; k++) { if ((k * 5 + seed) % 3 === 0 || k === 10) continue; const p = shoeP0 + (k % 7) * 0.4 + 0.06, y = Math.floor(k / 7) * 0.43 + 0.02; g.mat('weave', ['#3a2a20', '#6f5a44', RUE.navy, RUE.grey][k % 4]); L.box(p, y, shoeQ - 0.22, p + 0.12, y + 0.1, shoeQ - 0.02, { bevel: 0.02 }); L.box(p + 0.15, y, shoeQ - 0.22, p + 0.27, y + 0.1, shoeQ - 0.02, { bevel: 0.02 }); }
  });
  // the cubby left for the player's shoes (number 11): they appear in it after hiring
  const myShoes = mover(L, [shoeP0 + 1.26, 0.45, shoeQ - 0.1], (H) => { H.mat('weave', '#5a4632'); H.box(shoeP0 + 1.26, 0.45, shoeQ - 0.22, shoeP0 + 1.38, 0.57, shoeQ - 0.02); H.box(shoeP0 + 1.41, 0.45, shoeQ - 0.22, shoeP0 + 1.53, 0.57, shoeQ - 0.02); }, { radius: 0.6 });
  const hireKey = 'rue.skate.hired.' + info.key;
  if (myShoes) myShoes.hide(!tally(game, hireKey));
  // the broth hatch: a counter, a pot on a ring, cups, a cook
  s.furniture(() => {
    g.mat('tile', RUE.ktile); L.box(brothP - 1.3, 0, cq0 - 0.3, brothP + 1.3, 1.0, cq0 + 0.3); g.mat('brushed', RUE.steel, { rough: -0.4 }); L.box(brothP - 1.35, 1.0, cq0 - 0.35, brothP + 1.35, 1.04, cq0 + 0.35);
    g.mat('brushed', '#9a968c', { rough: -0.4 }); L.cyl(brothP - 0.5, 1.04, cq0 + 0.05, 0.24, 0.34); g.mat('cast', '#3a3a3a'); L.cyl(brothP - 0.5, 1.38, cq0 + 0.05, 0.25, 0.02);
    g.mat('glaze', '#e9ece4', { rough: -0.4 }); for (let k = 0; k < 6; k++) L.cyl(brothP + 0.2 + (k % 3) * 0.18, 1.04, cq0 - 0.1 + Math.floor(k / 3) * 0.18, 0.045, 0.09);
  });
  L.solid(hireP - 1.65, 0, cq0 - 0.35, hireP + 1.65, 1.05, cq0 + 0.35); L.solid(brothP - 1.35, 0, cq0 - 0.35, brothP + 1.35, 1.04, cq0 + 0.35);
  if (open) { L.spot('counter', hireP, 0, cq0 + 0.75, Math.PI, { tags: ['rue-skatehall'] }); L.spot('counter', brothP + 0.3, 0, cq0 + 0.75, Math.PI, { tags: ['rue-skatehall', 'cook'] }); }
  L.spot('queue', brothP, 0, cq0 - 0.9, 0, { tags: ['rue-skatehall'] }); L.spot('stand', hireP + 0.4, 0, cq0 - 0.9, 0, { tags: ['rue-skatehall'] });
  await T();
  T.lap('front');

  // ---------------- the falls board on the side wall: HEAVY and LIGHT with tonight's strokes ----------------
  const fbP = flip ? W - 0.17 : 0.17, fbOut = flip ? -1 : 1, fbQ = FB + 2.6;
  const fallsKey = 'rue.skate.falls.' + info.key, baseH = 2 + (seed % 5) + Math.round(busy * 3), baseL = baseH + 5 + ((seed >> 3) % 6);
  s.structure(() => { g.mat('slate', RUE.board); L.box(Math.min(fbP, fbP + fbOut * 0.03), 1.2, fbQ - 1.0, Math.max(fbP, fbP + fbOut * 0.03), 2.5, fbQ + 1.0); g.mat('wood', RUE.fallow); L.box(Math.min(fbP, fbP + fbOut * 0.08), 1.16, fbQ - 1.04, Math.max(fbP, fbP + fbOut * 0.08), 1.2, fbQ + 1.04); });
  const FS = onSurface('q', fbP + fbOut * 0.03, fbOut, 0.004), fdir = readDir(L, 'q', fbOut);
  const fu0 = fbQ - fdir * 0.9;
  const strokeAt = (row, k) => { const grp = Math.floor(k / 5), i = k % 5, hh = 0.14, st = hh * 0.17, ub = fu0 + fdir * (0.95 + grp * (st * 4 + hh * 0.9)), vb = row ? 1.45 : 1.95; return i < 4 ? [FS(ub + fdir * i * st, vb), FS(ub + fdir * (i * st + 0.01), vb + hh)] : [FS(ub - fdir * st * 0.4, vb + hh * 0.15), FS(ub + fdir * st * 3.4, vb + hh * 0.8)]; };
  s.deco(() => {
    g.mat('plain', RUE.chalk, { rough: 0.4 });
    word(L, FS, 'HEAVY', fu0, 1.95, 0.14, { dir: fdir, r: 0.008, segs: 3 }); word(L, FS, 'LIGHT', fu0, 1.45, 0.14, { dir: fdir, r: 0.008, segs: 3 });
    for (let k = 0; k < baseH; k++) L.tube(strokeAt(0, k), 0.006, { segs: 3 }); for (let k = 0; k < baseL; k++) L.tube(strokeAt(1, k), 0.006, { segs: 3 });
  });
  const myFalls = []; for (let k = 0; k < 3; k++) { const m = mover(L, [fbP, 2.0, fbQ], (H) => { H.mat('plain', RUE.chalk, { rough: 0.4 }); H.tube(strokeAt(0, baseH + k), 0.006, { segs: 3 }); }, { radius: 1.2 }); if (m) { m.hide(k >= tally(game, fallsKey)); myFalls.push(m); } }
  await T();

  // ---------------- signs: the hire board, the house rules, the barrier's small print ----------------
  L.sign({ kind: 'board', title: 'SKATES', lines: ['0.40 the night', 'socks 0.05', 'We keep your shoes.'] }, hireP, 2.45, FB - 0.18, [0, -1], { w: 0.9, h: 0.6 });
  L.sign({ kind: 'chalk', title: 'House rules', lines: RULES.concat([pick(seed, 3, RULES_MORE)]) }, layout === 2 ? W * 0.62 : P(W / 2 + 2.6), 2.1, 0.36, [0, 1], { w: 1.2, h: 0.9 });
  const fineQ = cq - B - 0.1;
  L.sign({ kind: 'plate', text: 'At 5 m/s on this floor', sub: 'HEAVY +' + HL[0] + '% · LIGHT −' + HL[1] + '%' }, cp + (A - B) * 0.6, 0.62, fineQ, [0, -1], { w: 0.9, h: 0.22 });
  T.lap('signs');

  // ---------------- light ----------------
  const lit = open ? 1 : (rid === 'shifts' ? 0.18 : 0.3), hallClip = L.clip(0.1, 0, FB - 0.3, W - 0.1, HH, D - 0.1);
  L.glowBox(0.1, 0, FB, W - 0.1, HH, D - 0.1, { sky: rid === 'shifts' && !within(h, 7, 15) ? '#f3d6e8' : '#fff1d8', ground: plank, power: 0.42 * lit });
  L.glowBox(0.1, 0, 0.27, W - 0.1, H1, FB, { sky: '#fff1d8', ground: RUE.cream, power: open ? 0.32 : 0.12 });
  const nL = W > 44 ? 3 : 2;
  for (let i = 0; i < nL; i++) for (const qq of [cq - B * 0.5, cq + B * 0.5]) { if (!open && i !== 0) continue; L.lamp('globe', cp + (i - (nL - 1) / 2) * (2 * A / nL), HH, qq, { r: 0.5, drop: 2.2, K: rid === 'shifts' ? 2900 : 3300, power: 3.2 * lit, range: 16, clip: hallClip }); }
  const bandClip = L.clip(0.1, GAL, gq, W - 0.1, HH, D - 0.1);
  if (bandOn) L.lamp('spot', bandP, HH - 0.2, D - 2.4, { to: [bandP, GAL, D - 1.2], K: 2800, power: 0.9, range: 6, clip: bandClip });
  for (const p of [hireP, brothP]) if (open) L.lamp('globe', p, H1, cq0, { drop: 0.5, K: 2900, power: 0.8, range: 5, clip: L.clip(0.1, 0, 0.27, W - 0.1, H1, FB + 1) });
  if (rid === 'shifts' && open && !within(h, 7, 15)) { for (const pw of [0.25, W - 0.25]) L.lamp('strip', pw, H1 + 0.5, FB + 1.5, { to: [pw, H1 + 0.5, FB + 7.5], K: 2600, power: 0.3, glow: 1.2, color: RUE.pink, clip: hallClip }); }
  T.lap('light');

  // ---------------- skaters: orbit spots, so whoever takes one goes round the oval only in the hall's hours ----------------
  // every spot is made at every build; the hours live on the orbit and on the events below, never on the build's hour
  const nSk = 18, laneR = B - 2.0, trackPath = [];
  for (let k = 0; k < 48; k++) { const pq = stadium(cp, cq, A - B, laneR, perimeter(A - B, laneR) * k / 48), xz = L.pt(pq[0], 0, pq[1]); trackPath.push([xz[0], xz[2]]); }
  const orbit = { path: trackPath, speed: 3.4, dir: sense, lane: 1.1, pose: 'glide', hours: [hrs], stay: 40 };
  for (let k = 0; k < nSk; k++) {
    const pq = stadium(cp, cq, A - B, laneR + r.f(-0.8, 0.8), per * k / nSk);
    L.spot(rid === 'middlings' && k < 5 ? 'play' : 'stand', pq[0], 0, pq[1], 0, { tags: ['skate', 'rue-skatehall'], orbit });
  }
  // benches: watchers; the band; a bench sleeper
  const sleeper = rid === 'shifts' && !open;
  for (const b of benchSits) L.spot('sit', b[0], 0.45, b[1], b[2], { tags: ['rue-skatehall', 'watch'] });
  for (let k = 0; k < 2; k++) L.spot('perform', bandP + (k ? 1 : -1) * (flip ? -2.6 : 2.6) * 0.6, GAL, D - 1.4, Math.PI, { tags: ['rue-skatehall'] });
  L.spot('bed', benchSits[1][0], 0.46, benchSits[1][1], benchSits[1][2], { tags: ['rue-skatehall', 'nap'] });
  await T();

  // ---------------- walkways, sound, zone ----------------
  const gp = stadium(cp, cq, A - B, B, gapS + gapW / 2), dm = dp0 + dw / 2;
  walkways(L, [[[dm, -0.7], [dm, 1.2], [dm, FB - 0.6]], [[0.9, FB - 0.6], [W - 0.9, FB - 0.6]], [[gp[0], FB - 0.6], [gp[0], gp[1] + 1.2]], [[1.6, FB - 0.6], [1.6, D - 2.0], [W - 1.6, D - 2.0], [W - 1.6, FB - 0.6]], [[gp[0], gp[1] + 1.2], [cp, cq]]], 1.2);
  if (open) { L.loop('murmur', cp, 1.4, cq, { vol: 0.25 + busy * 0.25, radius: 30, param: busy }); L.loop('tide', cp, 0.3, cq, { vol: 0.12 + busy * 0.12, radius: 26, param: 0.2 }); for (const sd of [-1, 1]) L.loop('skates', cp + sd * (A - B), 0.2, cq, { vol: 0.5, radius: 8, param: busy }); }
  if (kidsHour) L.loop('kids', cp, 1.2, cq, { vol: 0.3, radius: 24 });
  const sub = info.name + ' · ' + (open ? (kidsHour ? 'the children\'s hour' : 'skates 0.40 the night') : 'shut till ' + String(hrs[0]).padStart(2, '0') + ':00');
  s.zoneBox({ id: lot.id, place: 'rue-skatehall', box: [lot.x0, -0.5, lot.z0, lot.x1, H1, lot.z1], name, sub, ambience: 'arcade', reverb: 'hall', cell: info.key });
  { const b = L.clip(0.1, 0, FB, W - 0.1, HH, D - 0.1, 0); s.zoneBox({ id: lot.id + '/floor', place: 'rue-skatehall', box: [b[0], -0.5, b[2], b[3], HH, b[5]], name, sub, ambience: 'arcade', reverb: 'hall', headroom: HH - 0.4, cell: info.key }); }
  // the oval itself, a zone of its own so that its hours can be kept: a crowd while open, busiest late; nobody on it shut
  { const b = L.clip(cp - A, 0, cq - B, cp + A, HH, cq + B, 0); s.zoneBox({ id: lot.id + '/rink', place: 'rue-skatehall', box: [b[0], -0.5, b[2], b[3], HH, b[5]], name, sub, ambience: 'arcade', reverb: 'hall', headroom: HH - 0.4, cell: info.key }); }
  const late = rid === 'shifts' ? [22, 7] : [19, hrs[1]];
  s.event({ zone: lot.id + '/rink', hours: hrs, want: 9, k: 2, tags: ['skate'], crowd: false });
  s.event({ zone: lot.id + '/rink', hours: late, want: 16, k: 3, tags: ['skate'], crowd: false });
  s.event({ zone: lot.id + '/rink', hours: [hrs[1], hrs[0]], empty: true });
  if (rid === 'middlings') s.event({ zone: lot.id + '/rink', hours: [16, 17], want: 8, k: 3, tags: ['skate'], crowd: false });
  // the waltzes after four: the band organ plays the hall's own waltz while the hall is open after 16:00 and you are near
  let band = null, wAcc = 0; const bp = L.pt(bandP, GAL + 1.2, D - 1.2), wv = [0, 0, 0];
  const waltzHours = rid === 'shifts' ? [16, 7] : [16, hrs[1]];
  s.every((dt, gm0) => {
    wAcc += dt; if (wAcc < 1) return; wAcc = 0;
    const gm = gm0 || game; if (!gm.audio || !gm.audio.tune || !gm.toListener) return;
    const v = gm.toListener(s.frame, bp[0], bp[1], bp[2], wv), near = Math.hypot(v[0], v[1], v[2]) < 45, on = near && within(hourOf(gm), waltzHours[0], waltzHours[1]);
    if (on && !band) { try { band = gm.audio.tune(waltz(() => gm.toListener(s.frame, bp[0], bp[1], bp[2]))); } catch (e) { band = null; } }
    else if (!on && band) { try { band.stop(1.5); } catch (e) { /* gone */ } band = null; }
  });
  s.onDispose(() => { try { if (band) band.stop(0.5); } catch (e) { /* gone */ } band = null; });
  await T();

  // ---------------- things to do ----------------
  const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
  const isOpen = (gm) => within(hourOf(gm), hrs[0], hrs[1]);
  const lap = lapRide(s, L, track, sense, info, deck, {
    side: (gm, side, fac) => toast(gm, pick(seed + Math.floor((gm.clock ? gm.clock.hours : 0) * 60), side === 'heavy' ? 4 : 5, side === 'heavy' ? LAP_HEAVY : LAP_LIGHT) + ' ' + (fac * (info.g || 1)).toFixed(2) + ' g.'),
  });
  act(hireP, 1.2, cq0 - 0.6, 1.8, (gm) => (tally(gm, hireKey) ? 'Talk to the hire keeper' : 'Hire skates (0.40)'), async (gm) => {
    if (!isOpen(gm)) { tell(gm, firstOf(keeper), [pick(seed + Math.floor(hourOf(gm)), 6, HIRE_SHUT)]); return; }
    if (tally(gm, hireKey)) { const pool = HIRE.concat(HIRE_BY[rid] || []), n = bump(gm, 'rue.skate.talk.' + info.key); tell(gm, firstOf(keeper), [pool[(seed + n * 3) % pool.length]]); return; }
    await tell(gm, firstOf(keeper), [HIRE[0], pick(seed, 7, HIRE.slice(1).concat(HIRE_BY[rid] || []))]);
    const c = await choose(gm, firstOf(keeper), 'Skates for the night?', [{ label: 'Skates (0.40)', value: 'skates' }, { label: 'Skates and socks (0.45)', value: 'socks' }, { label: 'Not tonight', value: null }]);
    if (!c) return;
    if (!gm.wallet || !gm.wallet.spend(c === 'socks' ? 0.45 : 0.4, c === 'socks' ? 'Skates and socks' : 'Skates for the night')) return;
    bump(gm, hireKey); if (myShoes) myShoes.hide(false);
    L.sfx(gm, 'clunk', shoeP0 + 1.4, 0.5, shoeQ, { vol: 0.4 });
    toast(gm, 'Your shoes go in cubby 11. The skates are heavier than they look and lighter than they feel.', 'gain');
  });
  // skate a lap: from the gap in the barrier
  act(gp[0], 1.0, gp[1] - 0.6, 1.6, (gm) => (lap.active() ? 'Skating' : tally(gm, hireKey) ? 'Skate a lap' : 'Skate a lap (hire skates first)'), async (gm) => {
    if (lap.active()) return;
    if (!isOpen(gm)) { toast(gm, pick(seed, 8, HIRE_SHUT)); return; }
    if (!tally(gm, hireKey)) { toast(gm, 'Skates first. The hire desk is by the door: 0.40 the night.'); return; }
    const fell = tally(gm, fallsKey) > 0;
    const c = await choose(gm, null, 'Once round at 5 m/s', [{ label: 'Just go round', value: 'none' }, { label: 'Jump on the light side', value: 'light' }, { label: fell ? 'Jump on the heavy side (again)' : 'Jump on the heavy side', value: 'heavy' }]);
    if (!c) return;
    gm.busy++;
    lap.start(gm, { jump: c === 'none' ? null : c, onDone: (res) => {
      gm.busy = Math.max(0, gm.busy - 1);
      if (res === 'fell') {
        const n = bump(gm, fallsKey); if (myFalls[n - 1]) myFalls[n - 1].hide(false);
        L.sfx(gm, 'chalk', fbP, 2.0, fbQ, { vol: 0.6 }); L.sfx(gm, 'laugh', cp, 1.2, cq, { vol: 0.3 });
        toast(gm, pick(seed + n, 9, FALL_HEAVY), 'info'); custom(gm, 'Fall light');
      } else if (res === 'landed') {
        const [hv, lt] = [Math.pow(1 + 5 / deck.V, 2), Math.pow(1 - 5 / deck.V, 2)], tH = Math.round(2 * 2.1 / (9.81 * (info.g || 1) * hv) * 1000), tL = Math.round(2 * 2.1 / (9.81 * (info.g || 1) * lt) * 1000);
        toast(gm, pick(seed + tL, 10, JUMP_LIGHT) + ' In the air ' + tL + ' ms; the same jump on the heavy side would be ' + tH + ' ms.', 'gain'); custom(gm, 'Fall light');
      } else if (res === 'lap') toast(gm, 'Once round, ' + Math.round(perimeter(A - B, B - 1.2)) + ' m in about ' + Math.round(perimeter(A - B, B - 1.2) / 5) + ' s. Heavier down one side, lighter down the other, and your knees know which.', 'gain');
      bump(gm, 'rue.skate.laps.' + info.key);
    } });
  });
  act(brothP, 1.2, cq0 - 0.6, 1.8, 'Broth at the hatch', async (gm) => {
    if (!isOpen(gm)) { toast(gm, 'The hatch is down. A card on it: "Broth from three."'); return; }
    const c = await choose(gm, firstOf(cook), 'Broth', BROTH.map((b) => ({ label: b[0] + ' (' + f2(b[1]) + ')', value: b })).concat([{ label: 'Not now', value: null }]));
    if (!c || !gm.wallet || !gm.wallet.spend(c[1], c[0])) return;
    L.sfx(gm, 'cup', brothP, 1.05, cq0, { vol: 0.6 });
    toast(gm, pick(seed + bump(gm, 'rue.skate.broth.' + info.key), 11, BROTH_LINES));
  });
  act(fbP + fbOut * 0.9, 1.6, fbQ, 1.6, 'Read the falls board', (gm) => { const n = tally(gm, fallsKey); tell(gm, name, [pick(seed, 12, FALLS_SAY).replace('{h}', baseH + n).replace('{l}', baseL)].concat(n ? ['Your strokes are the freshest chalk on the board.'] : [])); });
  act(cp + (A - B) * 0.6, 0.8, fineQ - 0.6, 1.4, 'Read the small print on the barrier', (gm) => tell(gm, name, ['"At 5 m/s on this floor: HEAVY +' + HL[0] + '% · LIGHT −' + HL[1] + '%"', 'Pencilled under it: deck ' + info.d0 + ', V = 0.0572 × ' + deck.r + ' = ' + deck.V.toFixed(1) + ' m/s. (1 + 5 ÷ V)² = ' + Math.pow(1 + 5 / deck.V, 2).toFixed(3) + '; (1 − 5 ÷ V)² = ' + Math.pow(1 - 5 / deck.V, 2).toFixed(3) + '.']));
  act(layout === 2 ? W * 0.62 : P(W / 2 + 2.6), 1.6, 0.9, 1.4, 'Read the house rules', (gm) => tell(gm, name, RULES.concat(RULES_MORE.slice(0, 2))));
  act(cp, 1.2, cq - B - 0.9, 2.2, 'Watch the floor', (gm) => tell(gm, name, [pick(seed + (gm.clock ? Math.floor(gm.clock.hours * 6) : 0), 13, WATCH)].concat(isOpen(gm) ? [] : ['Tonight the floor is empty and the barrier lettering does the watching.'])));
  if (sleeper) act(benchSits[1][0], 0.9, benchSits[1][1] - 0.7, 1.4, 'Look at the bench', (gm) => tell(gm, name, [pick(seed, 14, SLEEPER)]));
  T.lap('use');
}

export const place = { id: 'rue-lots-skatehall', name: 'Rue: skate halls', order: 2, always: true, build() {} };
