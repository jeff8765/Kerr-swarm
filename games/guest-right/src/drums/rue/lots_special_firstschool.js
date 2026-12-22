// special.firstschool: a Rue first school (content/drums/rue.md §5, XL, 36 to 58 m by 32 to 36). A middle hall 7 m tall
// for spinball and assembly; three classrooms down each end of it behind a low corridor; a front band with the keeper's
// room, the desk store and the coat pegs either side of the way in. Year nine crammed into its room; the small years
// round a rug; two to four rooms shut, grilled, one lamp in five lit outside them, and one or two of them a school bed.
// (5 × 0.27 + 1.5) ÷ 6 = 47.5%: half-empty. The thing to take part in: sit for the children's drawing, which is pinned
// to the school bed's door and stays there for the visit.
import { registerLot } from '../../city/lots.js';
import { local, meter, bigFront, windowsIn, walkways, tell, toast } from '../../places/lots_market_kit.js';
import { GIVEN } from '../../core/content.js';
import { Rng, clamp, shadeHex, mixHex } from '../../core/util.js';
import { RUE, regionOf, pick, someone, firstOf, within, hourOf, weekday, found, custom, flag, setFlag, lookNow, mover, onSurface, split, cap } from './lots_special_kit.js';
import { stack } from './lots_special_firstschool_parts.js';
import { furnish, roomFrame, drawing } from './lots_special_firstschool_rooms.js';
import { FS_SUBS, KEEPER, KEEPER_BY, KEEPER_SHUT, pegLines, nineLines, NINE_IN, smallLines, shutLines, DOOR_DRAWING, DRAW_ASK, DRAW_DONE, DRAW_AGAIN, DRAW_SHUT, timetable, STORE, STUDY, TEACHER, VOLUNTEER } from './lots_special_firstschool_words.js';

const HOME_KIDS = ['Pim', 'Linnea', 'Zeb', 'Bisi', 'Dario', 'Unni'];

registerLot('special.firstschool', async (s, lot, plan, game, tick) => {
  const T = meter(s, game, 'rue firstschool ' + lot.id, tick);
  try { await build(s, lot, plan, game, T); } finally { T.done(); }
});

async function build(s, lot, plan, game, T) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D, seed = lot.seed >>> 0, r = new Rng(seed);
  const rid = regionOf(info, 'fallows'), look = lookNow(seed), pal = look.pal;
  const home = info.L === 0 && info.i === 0 && info.j === 3;
  const h = hourOf(game), wd = weekday(game), schoolDay = wd !== 'Saturday' && wd !== 'Sunday';
  const open = schoolDay && within(h, 8.5, 15.5), keeperIn = within(h, 7.5, 18), night = !within(h, 6.5, 22.5);
  const reading = wd === 'Tuesday' && within(h, 10.5, 11.5);
  const studyOn = rid === 'lodgings' && within(h, 18, 22);
  const FB = 4.2, H1 = 3.2, HH = 6.8, CW = 2.2, RW = clamp((W - 14) / 2 - CW, 8.4, 10);
  const hp0 = RW + CW, hp1 = W - RW - CW, hm = (hp0 + hp1) / 2;
  const name = (home ? 'Tallymead' : info.name) + ' First School';
  const keeper = home ? 'Rafe Kask' : someone(r), teacher = someone(r);

  // ---------------- who is in which room ----------------
  const nShut = home ? 3 : [2, 3, 3, 3, 4][r.i(0, 4)];
  const classes = nShut === 2 ? ['nine', 'small', 'y7', 'y8'] : nShut === 3 ? ['nine', 'small', 'y78'] : ['nine', 'small48'];
  const nBeds = home ? 1 : (nShut >= 3 && r.chance(0.35) ? 2 : 1);
  const usedSide = home ? 0 : r.i(0, 1);
  const qs = split(FB, D - 0.08, 3), rooms = [];
  for (let side = 0; side < 2; side++) for (let k = 0; k < 3; k++) rooms.push({ n: side * 3 + k + 1, side, p0: side === 0 ? 0.08 : W - RW, p1: side === 0 ? RW : W - 0.08, q0: qs[k][0], q1: qs[k][1] });
  // the used rooms fill one side from the front, then the other; the shut ones are what is left, at the far end
  const order = usedSide === 0 ? [0, 1, 2, 3, 4, 5] : [3, 4, 5, 0, 1, 2];
  classes.forEach((c, i) => { rooms[order[i]].role = c; });
  let bedsLeft = nBeds;
  for (const i of order.slice(classes.length)) { const rm = rooms[i]; rm.role = bedsLeft > 0 ? 'bed' : 'shut'; if (rm.role === 'bed') bedsLeft--; }
  const n9 = home ? 37 : 33 + r.i(0, 5);
  for (const rm of rooms) {
    rm.n9 = n9; rm.nSmall = rm.role === 'small48' ? 8 + r.i(0, 2) : 6;
    if (rm.role === 'bed') { rm.guest = home ? rm.n === 4 : r.chance(0.4); rm.lit = rm.guest ? (night || !open) : false; }
    rm.door = { q0: rm.q1 - 1.7, q1: rm.q1 - 0.65 };
  }
  // the Lodgings lend a shut room to the block's Thirds after six
  if (rid === 'lodgings') { const st = rooms.find((x) => x.role === 'shut'); if (st) st.study = true; }
  const smallYears = nShut === 4 ? 'years four to eight' : 'years four to six';
  const kids = home ? HOME_KIDS : Array.from({ length: 6 }, (_, k) => GIVEN[(seed + k * 37) % GIVEN.length]);
  T.lap('plan');

  // ---------------- the front ----------------
  const fascia = { kind: 'fascia', text: name.toUpperCase(), sub: pick(seed, 1, FS_SUBS), palette: [RUE.deep, RUE.white, RUE.flower] };
  const wins = [[0.7, hp0 - 0.55], [hp0 + 0.55, hm - 2.45], [hm + 2.45, hp1 - 0.55], [hp1 + 0.55, W - 0.7]].flatMap((sp) => windowsIn(sp[0], sp[1], 1.7, 1.1));
  await bigFront(L, lot, { door: [hm - 1.7, 3.4, 2.75], wins, sill: 0.8, top: 2.45, fin: look.fin, frame: RUE.deep,
    inner: { tint: pal.wall, dado: { h: 1.0, mat: 'wood', tint: shadeHex(RUE.fallow, 0.9) } }, fascia, fasciaW: Math.min(4.6, W * 0.16) }, T);

  // ---------------- shell ----------------
  const fl = mixHex(pal.floor ? pal.floor[1] : RUE.maple, RUE.maple, 0.55);
  L.floor(0, 0.27, W, D, 0, 'planks', fl);
  L.ceiling(0, 0.27, W, FB, H1, 'paint', RUE.white);
  L.ceiling(0, FB, hp0, D, H1, 'paint', RUE.white); L.ceiling(hp1, FB, W, D, H1, 'paint', RUE.white);
  L.ceiling(hp0, FB, hp1, D, HH, 'panel', '#d9d4c6');
  const DADO = { h: 1.0, mat: 'wood', tint: shadeHex(RUE.fallow, 0.92) }, wo = { tint: pal.wall, dado: DADO, skirt: RUE.grey };
  L.wallQ(0.08, 0.27, D, 0, H1, wo); L.wallQ(W - 0.08, 0.27, D, 0, H1, wo);
  L.wallP(D - 0.08, 0, hp0, 0, H1, wo); L.wallP(D - 0.08, hp1, W, 0, H1, wo); L.wallP(D - 0.08, hp0, hp1, 0, HH, { tint: pal.wall, dado: DADO, skirt: RUE.grey });
  await T();
  // the front band: the keeper's room, the way in with the pegs, the desk store; doors into the corridors
  L.wallQ(hp0, 0.27, FB, 0, H1, { tint: pal.wall, dado: DADO }); L.wallQ(hp1, 0.27, FB, 0, H1, { tint: pal.wall, dado: DADO });
  L.wallP(FB, 0, hp0, 0, H1, { tint: pal.wall, dado: DADO, openings: [{ at: RW + 0.5, w: 1.1, h: 2.15 }] });
  L.wallP(FB, hp1, W, 0, H1, { tint: pal.wall, dado: DADO, openings: [{ at: 0.6, w: 1.1, h: 2.15 }] });
  // above the way in, the hall's front wall goes on up
  L.wallP(FB, hp0, hp1, H1, HH - H1, { tint: pal.wall });
  // the classrooms' corridor walls, with their doors and (for the used rooms) a window onto the corridor
  for (const side of [0, 1]) {
    const pc = side === 0 ? RW : W - RW, ops = [];
    for (const rm of rooms.filter((x) => x.side === side)) {
      ops.push({ at: rm.door.q0 - FB, w: rm.door.q1 - rm.door.q0, h: 2.15 });
      if (rm.role !== 'shut' && rm.role !== 'bed') ops.push({ at: rm.q0 - FB + 2.2, w: 2.6, sill: 1.0, h: 1.1 });
    }
    L.wallQ(pc, FB, D - 0.08, 0, H1, { tint: pal.wall, dado: DADO, openings: ops });
    for (let k = 1; k < 3; k++) L.wallP(qs[k][0], side === 0 ? 0.08 : W - RW, side === 0 ? RW : W - 0.08, 0, H1, { tint: pal.wall, dado: DADO });
    // the hall side of the corridor: posts, and the wall going on up over them
    const ph = side === 0 ? hp0 : hp1;
    L.wallQ(ph, FB, D - 0.08, H1, HH - H1, { tint: pal.wall });
    s.structure(() => { g.mat('wood', shadeHex(RUE.fallow, 0.85)); for (let q = FB + 0.1; q < D - 0.1; q += (D - FB) / 8) { L.box(ph - 0.12, 0, q - 0.12, ph + 0.12, H1, q + 0.12, { bevel: 0.01 }); } L.box(ph - 0.14, H1 - 0.3, FB, ph + 0.14, H1, D - 0.08); });
    for (let q = FB + 0.1; q < D - 0.1; q += (D - FB) / 8) L.solid(ph - 0.12, 0, q - 0.12, ph + 0.12, H1, q + 0.12);
  }
  await T();
  T.lap('shell');

  // ---------------- the doors of the rooms: open leaves, grilles on the shut ones, a card on each ----------------
  const corP = (rm, inset) => (rm.side === 0 ? RW + inset : W - RW - inset);
  s.structure(() => {
    for (const rm of rooms) {
      const pc = rm.side === 0 ? RW : W - RW, dq0 = rm.door.q0, dq1 = rm.door.q1;
      g.mat('paint', RUE.deep); L.box(pc - 0.1, 0, dq0 - 0.07, pc + 0.1, 2.22, dq0); L.box(pc - 0.1, 0, dq1, pc + 0.1, 2.22, dq1 + 0.07); L.box(pc - 0.1, 2.15, dq0 - 0.07, pc + 0.1, 2.22, dq1 + 0.07);
      if (rm.role === 'shut') { g.mat('grille', '#9a9890'); L.box(pc - 0.02, 0.02, dq0, pc + 0.02, 2.12, dq1); g.mat('cast', RUE.slate); L.box(pc - 0.03, 1.0, dq0, pc + 0.03, 1.06, dq1); }
      else { const ins = rm.side === 0 ? -1 : 1; g.mat('paint', RUE.deep); L.box(Math.min(pc, pc + ins * 0.8), 0.02, dq0 + 0.02, Math.max(pc, pc + ins * 0.8), 2.1, dq0 + 0.06); }
    }
  });
  for (const rm of rooms) if (rm.role === 'shut') { const pc = rm.side === 0 ? RW : W - RW; L.solid(pc - 0.04, 0, rm.door.q0, pc + 0.04, 2.15, rm.door.q1); }
  // glass in the corridor windows of the used rooms
  for (const rm of rooms) if (rm.role !== 'shut' && rm.role !== 'bed') { const pc = rm.side === 0 ? RW : W - RW; L.glass(pc, 1.0, rm.q0 + 2.2, pc, 2.1, rm.q0 + 4.8, { opacity: 0.1 }); }
  await T();

  // ---------------- the rooms ----------------
  const ctx = { s, g, r, seed, info, open, night, H1, pal, look, rid, reading, studyOn };
  const furnished = [];
  for (const rm of rooms) furnished.push(await furnish(L, ctx, rm, T));
  T.lap('rooms');

  // ---------------- the keeper's room and the desk store ----------------
  s.furniture(() => {
    L.prop('table', RW * 0.45, 0, FB - 1.2, 0, { w: 1.4, d: 0.7, h: 0.74, wood: RUE.fallow, legs: 'trestle' });
    L.prop('chair', RW * 0.45, 0, FB - 0.55, Math.PI, { wood: RUE.fallow, back: 'slat' });
    L.prop('shelving', 0.4, 0, FB * 0.5, Math.PI / 2, { w: 2.2, h: 2.0, d: 0.32, shelves: 4, wood: shadeHex(RUE.fallow, 0.8), back: true });
    for (let k = 0; k < 3; k++) stack(L, hp1 + 1.6 + k * 2.4, FB - 1.0, 0, 6, { sheet: k === 1 ? null : RUE.cream });
  });
  s.detail(() => {
    // the key board in the keeper's room: a hook for every room, the shut rooms' keys on a ring of their own
    g.mat('wood', RUE.fallow); L.box(RW * 0.45 - 0.4, 1.4, FB - 0.13, RW * 0.45 + 0.4, 1.9, FB - 0.1);
    g.mat('cast', '#b08a45'); for (let k = 0; k < 6; k++) L.box(RW * 0.45 - 0.33 + k * 0.13, 1.55, FB - 0.16, RW * 0.45 - 0.31 + k * 0.13, 1.63, FB - 0.13);
    g.mat('cast', '#7e7a72'); L.cyl(RW * 0.45 + 0.1, 0.74, FB - 1.2, 0.08, 0.2); g.mat('glaze', RUE.leaf); L.cyl(RW * 0.45 - 0.3, 0.74, FB - 1.3, 0.04, 0.09);
  });
  if (keeperIn) L.spot('counter', RW * 0.45, 0, FB - 0.55, Math.PI, { tags: ['school', 'rue-firstschool'] });
  await T();

  // ---------------- the hall ----------------
  // spinball lines along the axis, two hoops, benches along both posts, the timetable, the pegs either side of the way in
  s.deco(() => {
    g.mat('plain', RUE.flower, { rough: 0.3 }); const m = 1.6;
    for (const [a, b] of [[[hp0 + m, FB + m], [hp1 - m, FB + m]], [[hp0 + m, D - m], [hp1 - m, D - m]], [[hp0 + m, FB + m], [hp0 + m, D - m]], [[hp1 - m, FB + m], [hp1 - m, D - m]], [[hp0 + m, (FB + D) / 2], [hp1 - m, (FB + D) / 2]]]) {
      if (a[0] === b[0]) L.box(a[0] - 0.04, 0.004, a[1], a[0] + 0.04, 0.01, b[1]); else L.box(a[0], 0.004, a[1] - 0.04, b[0], 0.01, a[1] + 0.04);
    }
  });
  s.furniture(() => {
    // the hoops hang off the hall's end walls on brackets, so nothing stands in the way in
    for (const [qw, dq] of [[FB + 0.09, 1], [D - 0.09, -1]]) {
      const qa = qw + dq * 0.45; g.mat('paint', RUE.white); L.box(hm - 0.6, 3.0, Math.min(qa, qa + dq * 0.04), hm + 0.6, 3.9, Math.max(qa, qa + dq * 0.04));
      g.mat('cast', RUE.slate); for (const sp of [-0.4, 0.4]) L.tube([[hm + sp, 3.2, qw], [hm + sp, 3.3, qw + dq * 0.45]], 0.025, { segs: 5 });
      g.mat('cast', RUE.flower); const pts = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2; pts.push([hm + Math.cos(a) * 0.25, 3.05, qw + dq * 0.75 + Math.sin(a) * 0.25]); } L.tube(pts, 0.02, { segs: 5 });
    }
    // wall bars on the back wall either side of the timetable, mats stacked under them, a trolley of balls
    g.mat('wood', shadeHex(RUE.fallow, 1.1));
    for (const sgn of [-1, 1]) { const pa = hm + sgn * 2.2, pb = hm + sgn * 5.4; for (let k = 0; k <= 4; k++) { const pp = pa + (pb - pa) * k / 4; L.box(pp - 0.05, 0, D - 0.3, pp + 0.05, 2.6, D - 0.12); } for (let y = 0.25; y < 2.6; y += 0.18) L.tube([[pa, y, D - 0.2], [pb, y, D - 0.2]], 0.017, { segs: 5 }); }
    g.mat('felt', RUE.leaf); for (let k = 0; k < 4; k++) L.box(hm + 2.4, k * 0.07, D - 2.4 + k * 0.01, hm + 4.0, k * 0.07 + 0.065, D - 0.5, { bevel: 0.02 });
    g.mat('grille', '#7e7a72'); L.box(hm - 4.6, 0.12, D - 1.4, hm - 3.6, 0.7, D - 0.7);
    g.mat('felt', RUE.flower); for (let k = 0; k < 6; k++) L.ball(hm - 4.45 + (k % 3) * 0.33, 0.85 + Math.floor(k / 3) * 0.05, D - 1.2 + Math.floor(k / 3) * 0.3, 0.12, 0.12, 0.12);
    for (const ph of [hp0 + 0.7, hp1 - 0.7]) for (let q = FB + 3; q < D - 3; q += 4.6) L.prop('bench', ph, 0, q, ph < hm ? Math.PI / 2 : -Math.PI / 2, { w: 2.2, back: false, wood: RUE.fallow }, { noSpots: true });
  });
  if (keeperIn) for (const ph of [hp0 + 0.7, hp1 - 0.7]) for (let q = FB + 3; q < D - 3; q += 4.6) { L.spot('sit', ph, 0.46, q - 0.5, ph < hm ? Math.PI / 2 : -Math.PI / 2, { tags: ['rue-firstschool'] }); }
  // a frieze of the children's paintings along both upper walls of the hall, older and paler toward the shut end
  s.deco(() => {
    const C = [RUE.flower, RUE.leaf, RUE.navy, RUE.rose, RUE.plum, RUE.deep, '#c9552e'];
    for (const [pw, out] of [[hp0 + 0.09, 1], [hp1 - 0.09, -1]]) for (let q = FB + 1.2, k = 0; q < D - 1.6; q += 1.75, k++) {
      const fade = (q - FB) / (D - FB), x0 = Math.min(pw, pw + out * 0.006), x1 = Math.max(pw, pw + out * 0.006);
      g.mat('paper', mixHex('#f4efe2', '#d8cdb4', fade * 0.6)); L.box(x0, 3.75, q, x1, 4.6, q + 1.2);
      g.mat('plain', mixHex(C[(k + seed) % C.length], '#e9e2d0', fade * 0.5)); const y0 = 3.9 + ((k * 7 + seed) % 3) * 0.08;
      L.box(Math.min(pw, pw + out * 0.01), y0, q + 0.2 + (k % 2) * 0.2, Math.max(pw, pw + out * 0.01), y0 + 0.35, q + 0.6 + (k % 2) * 0.2);
      g.mat('plain', mixHex(C[(k + seed + 3) % C.length], '#e9e2d0', fade * 0.5)); L.box(Math.min(pw, pw + out * 0.012), 4.0, q + 0.75, Math.max(pw, pw + out * 0.012), 4.42, q + 0.98);
    }
  });
  // Fallows: Pim's hopscotch chalked on the planks; Middlings: the reading corner; Lodgings: borrowed cloth over the way in
  if (rid === 'fallows' || home) s.deco(() => { g.mat('plain', RUE.chalk, { rough: 0.5 }); const p0 = hm + 2.2, q0 = FB + 2.2; const sq = [[0, 0], [0, 1], [-0.5, 2], [0.5, 2], [0, 3], [-0.5, 4], [0.5, 4], [0, 5]]; for (const c of sq) { const a = [p0 + c[0] * 0.55 - 0.27, q0 + c[1] * 0.55], b = [a[0] + 0.55, a[1] + 0.55]; L.tube([[a[0], 0.004, a[1]], [b[0], 0.004, a[1]], [b[0], 0.004, b[1]], [a[0], 0.004, b[1]], [a[0], 0.004, a[1]]], 0.012, { segs: 3 }); } });
  if (rid === 'middlings') s.furniture(() => { L.prop('rug', hp1 - 3.4, 0, D - 4.2, 0, { w: 3.2, d: 2.4, a: RUE.grey, b: RUE.cream }, { noCollide: true }); L.prop('chair', hp1 - 3.4, 0, D - 2.6, Math.PI, { wood: RUE.fallow, back: 'slat' }); g.mat('wood', RUE.fallow); L.box(hp1 - 0.5, 0, D - 6, hp1 - 0.2, 1.1, D - 2.2); for (let k = 0; k < 18; k++) { g.mat('paper', [RUE.leaf, RUE.cream, RUE.navy, RUE.flower][k % 4]); L.box(hp1 - 0.48, 1.1, D - 5.9 + k * 0.2, hp1 - 0.24, 1.1 + 0.18 + (k % 3) * 0.03, D - 5.9 + k * 0.2 + 0.15); } });
  if (rid === 'lodgings') s.deco(() => { const cl = look.cloth; for (let k = 0; k < 5; k++) { g.mat('weave', cl[k % cl.length]); const p0 = hp0 + 0.3 + k * (hp1 - hp0 - 0.6) / 5; L.sheet([p0, H1 - 0.05, FB + 0.15], [p0 + (hp1 - hp0 - 0.6) / 5, H1 - 0.05, FB + 0.15], [p0 + (hp1 - hp0 - 0.6) / 5, H1 - 0.75, FB + 0.18], [p0, H1 - 0.6, FB + 0.18], { sag: 0.08, ripple: 0.05, nu: 3, nv: 2 }); } });
  await T();
  // the pegs: on both side walls of the way in, eighteen a side, six with names and coats
  const pegsAt = [];
  s.detail(() => {
    for (const side of [0, 1]) {
      const pw = side === 0 ? hp0 + 0.09 : hp1 - 0.09, out = side === 0 ? 1 : -1;
      const S = (u, v) => [pw, v, u], S2 = (u, v) => [pw + out * 0.1, v, u];
      g.mat('wood', shadeHex(RUE.fallow, 0.9)); for (const v of [1.12, 1.52]) L.box(Math.min(pw, pw + out * 0.03), v - 0.04, 0.6, Math.max(pw, pw + out * 0.03), v + 0.04, FB - 0.3);
      for (let k = 0; k < 18; k++) {
        const row = k < 9 ? 0 : 1, i = k % 9, u = 0.75 + i * (FB - 1.2) / 9, v = row ? 1.52 : 1.12;
        g.mat('cast', '#7e7a72'); L.tube([S(u, v), S2(u, v + 0.03)], 0.012, { segs: 4 });
        const named = side === 0 && row === 0 && i < 6;
        if (named) { g.mat('paper', RUE.white); L.box(Math.min(pw, pw + out * 0.008), v + 0.12, u - 0.11, Math.max(pw, pw + out * 0.008), v + 0.2, u + 0.11); g.mat('weave', ['#d6c247', '#7c988e', '#b99a92', '#4f6b8a', '#cbbf9f', '#6e2c5a'][(i + seed) % 6]); L.box(Math.min(pw, pw + out * 0.16), v - 0.42, u - 0.12, Math.max(pw, pw + out * 0.05), v + 0.02, u + 0.12, { bevel: 0.02 }); pegsAt.push(u); }
      }
      void S;
    }
  });
  await T();
  T.lap('hall');

  // ---------------- signs: the timetable, year nine's door, the bed room's card ----------------
  const nineRm = rooms.find((x) => x.role === 'nine'), bedRm = rooms.find((x) => x.role === 'bed'), smallRm = rooms.find((x) => x.role === 'small' || x.role === 'small48');
  L.sign({ kind: 'chalk', title: 'This week', lines: timetable(rid, smallYears).map((t) => t.replace(/\.$/, '').split(':')[0]).slice(0, 4) }, hm, 1.75, D - 0.2, [0, -1], { w: 1.5, h: 1.0 });
  if (nineRm) { const pc = corP(nineRm, 0.12); L.sign({ kind: 'notice', title: 'YEAR 9 · ' + n9, lines: ['THE LAST BIG CLASS', 'Knock loudly.', 'We may not hear you.'] }, pc, 1.55, nineRm.door.q0 - 0.45, [nineRm.side === 0 ? 1 : -1, 0], { w: 0.42, h: 0.36 }); }
  if (bedRm) { const pc = corP(bedRm, 0.12); L.sign({ kind: 'label', text: 'ROOM ' + bedRm.n, lines: ['school bed'] }, pc, 1.75, bedRm.door.q0 - 0.4, [bedRm.side === 0 ? 1 : -1, 0], { w: 0.46, h: 0.2 }); }
  // the drawing already on a guest's door; and the player's, if they have sat for it
  const drawKey = 'rue.fs.drawn.' + info.key;
  const drawSpot = (rm, second) => { const pc = rm.side === 0 ? RW + 0.1 : W - RW - 0.1; return { p: pc, q: rm.door.q0 - 1.05 - (second ? 0.6 : 0), out: rm.side === 0 ? 1 : -1 }; };
  const guestRm = rooms.find((x) => x.role === 'bed' && x.guest), myRm = rooms.find((x) => x.role === 'bed' && !x.guest) || guestRm;
  const SB = { mat: (m, t, o) => g.mat(m, t, o), box: (...a) => L.box(...a), tube: (pts, rr, o) => L.tube(pts, rr, o) };
  if (guestRm) s.detail(() => { const d = drawSpot(guestRm, false); drawing(SB, d.p, 1.45, d.q, 'q', d.out, seed ^ 0x51, true); });
  if (myRm && flag(game, drawKey)) s.detail(() => { const d = drawSpot(myRm, myRm === guestRm); drawing(SB, d.p, 1.45, d.q, 'q', d.out, seed ^ 0x77, false); });
  await T();
  T.lap('signs');

  // ---------------- light ----------------
  const glowOn = open ? 0.45 : keeperIn ? 0.25 : 0.08;
  L.glowBox(hp0, 0, FB, hp1, HH, D, { sky: '#fff3dc', ground: fl, power: glowOn });
  const nl = Math.max(2, Math.round((D - FB) / 9));
  const hallClip = L.clip(hp0 - CW, 0, FB, hp1 + CW, HH, D - 0.08);
  for (let i = 0; i < nl; i++) { const q = FB + (D - FB) * (i + 0.5) / nl; if (!open && !keeperIn && i !== 0) continue; L.lamp('globe', hm, HH, q, { r: 0.45, drop: 1.8, K: 3300, power: open ? 2.6 : 1.3, range: 13, clip: hallClip }); }
  L.lamp('globe', hm, H1, FB * 0.5, { drop: 0.4, K: 3000, power: 1.0, range: 6, clip: L.clip(hp0, 0, 0.27, hp1, H1, FB + 3) });
  L.glowBox(0.1, 0, 0.27, hp0, H1, FB, { sky: '#fff1d8', ground: fl, power: keeperIn ? 0.3 : 0.1 }); L.glowBox(hp1, 0, 0.27, W - 0.1, H1, FB, { sky: '#ece6d8', ground: fl, power: 0.12, lamp: false });
  if (keeperIn) L.lamp('globe', RW * 0.45, H1, FB * 0.55, { drop: 0.5, K: 2800, power: 0.8, range: 5, clip: L.clip(0.1, 0, 0.27, hp0, H1, FB) });
  rooms.forEach((rm, i) => {
    const out = furnished[i], F = roomFrame(L, rm), on = (rm.role === 'shut' || rm.role === 'bed') ? 1 : (open ? 1 : keeperIn ? 0.35 : 0);
    if (rm.role === 'shut' || rm.role === 'bed') L.glowBox(Math.min(F.P(0), F.P(F.Wd)), 0, rm.q0, Math.max(F.P(0), F.P(F.Wd)), H1, rm.q1, { sky: '#e8e4da', ground: fl, power: rm.study && studyOn ? 0.3 : 0.11, lamp: false });
    else if (on > 0 && out.lamps.length) { L.glowBox(Math.min(F.P(0), F.P(F.Wd)), 0, rm.q0, Math.max(F.P(0), F.P(F.Wd)), H1, rm.q1, { sky: '#fff1d8', ground: fl, power: 0.3 * on }); }
    for (const lp of out.lamps) {
      if (lp[2] === 'bed') L.lamp('bulb', F.P(lp[0]), 1.05, rm.q0 + lp[1], { K: 2600, power: 0.55, range: 4.5, clip: out.clip });
      else if (on > 0) L.lamp('panel', F.P(lp[0]), H1, rm.q0 + lp[1], { w: 1.2, d: 0.5, K: 3900, power: 1.4 * on, clip: out.clip });
    }
  });
  // the corridors: a fitting every 2.4 m; outside the used rooms one in three is lit, along the shut end one in five
  for (const side of [0, 1]) {
    const pc = side === 0 ? RW + CW / 2 : W - RW - CW / 2, cclip = L.clip(side === 0 ? RW : hp1, 0, FB, side === 0 ? hp0 : W - RW, H1, D);
    let k = 0;
    for (let q = FB + 1.2; q < D - 0.6; q += 2.4, k++) {
      const rm = rooms.find((x) => x.side === side && q >= x.q0 && q < x.q1), shutEnd = rm && (rm.role === 'shut' || rm.role === 'bed');
      const nearBed = rm && rm.role === 'bed' && Math.abs(q - (rm.door.q0 - 1.0)) < 1.25, lit = shutEnd ? (k % 5 === 2 || nearBed) : k % 3 === 0;
      s.deco(() => { g.mat('cast', RUE.slate); L.box(pc - 0.2, H1 - 0.06, q - 0.2, pc + 0.2, H1 - 0.02, q + 0.2); g.mat('diffuser', '#fff4dc', { emissive: lit ? 3.5 : 0.05, lamp: true }); L.box(pc - 0.17, H1 - 0.1, q - 0.17, pc + 0.17, H1 - 0.06, q + 0.17); });
      if (lit && (keeperIn || shutEnd)) L.light({ at: [pc, H1 - 0.3, q], K: 3000, power: 0.7, range: 5, clip: cclip, lamp: true });
    }
  }
  await T();
  T.lap('light');

  // ---------------- people and walkways ----------------
  if (open) { for (let k = 0; k < 6; k++) L.spot('play', hm + r.f(-4, 4), 0, FB + 4 + r.f(0, D - FB - 9), r.f(0, 6.28), { tags: [['run', 'catch', 'hop'][k % 3], 'kids', 'rue-firstschool'] }); L.spot('stand', hp0 + 0.8, 0, FB - 1.2, Math.PI / 2, { tags: ['rue-firstschool'] }); }
  const corQ0 = FB + 0.6, corQ1 = D - 0.8, cP = [RW + CW / 2, W - RW - CW / 2];
  const lines = [[[hm, -0.7], [hm, 1.2], [hm, FB + 1.4], [hm, D - 2.5]], [[cP[0], FB - 0.3], [cP[0], corQ1]], [[cP[1], FB - 0.3], [cP[1], corQ1]], [[RW + 1.0, FB - 0.3], [RW + 1.0, FB - 1.2], [RW * 0.45, FB - 1.6]], [[hp1 + 1.1, FB - 0.3], [hp1 + 1.1, FB - 1.4]]];
  for (const q of [FB + 1.4, (FB + D) / 2, D - 2.5]) lines.push([[cP[0], q], [hm, q], [cP[1], q]]);
  for (const rm of rooms) { const F = roomFrame(L, rm), dq = (rm.door.q0 + rm.door.q1) / 2; if (rm.role !== 'shut') lines.push([[cP[rm.side], dq], [F.P(F.Wd * 0.5), dq], [F.P(F.Wd * 0.5), rm.q0 + 1.8]]); }
  walkways(L, lines, 1.2);
  s.loop('kids', ...L.pt(hm, 1.2, (FB + D) / 2), { vol: open ? 0.35 : 0.0001, radius: 30 });
  if (open && nineRm) { const F = roomFrame(L, nineRm); L.loop('murmur', F.P(F.Wd * 0.5), 1.2, (nineRm.q0 + nineRm.q1) / 2, { vol: 0.35, radius: 12, param: 0.7 }); }
  s.zoneBox({ id: lot.id, place: 'rue-firstschool', box: [lot.x0, -0.5, lot.z0, lot.x1, H1, lot.z1], name, sub: info.name + ' · ' + (open ? 'school' : 'school is out') + ' · ages four to nine', ambience: 'school', reverb: 'room', cell: info.key });
  { const b = L.clip(hp0, 0, FB, hp1, HH, D, 0); s.zoneBox({ id: lot.id + '/hall', place: 'rue-firstschool', box: [b[0], -0.5, b[2], b[3], HH, b[5]], name: 'The hall', sub: name + ' · spinball at half past ten', ambience: 'school', reverb: 'hall', headroom: HH - 0.4, cell: info.key }); }
  for (const rm of rooms) { const F = roomFrame(L, rm), b = L.clip(Math.min(F.P(0), F.P(F.Wd)), 0, rm.q0, Math.max(F.P(0), F.P(F.Wd)), H1, rm.q1, 0); const nm = rm.role === 'nine' ? 'Year nine' : rm.role === 'small' ? 'Years four to six' : rm.role === 'small48' ? 'Years four to eight' : rm.role === 'y78' ? 'Years seven and eight' : rm.role === 'y7' ? 'Year seven' : rm.role === 'y8' ? 'Year eight' : rm.role === 'bed' ? 'Room ' + rm.n + ', a school bed' : rm.study ? 'Room ' + rm.n + ', evening study' : 'Room ' + rm.n + ', shut'; s.zoneBox({ id: lot.id + '/r' + rm.n, place: 'rue-firstschool', box: [b[0], -0.5, b[2], b[3], H1, b[5]], name: nm, sub: name, ambience: rm.role === 'shut' || rm.role === 'bed' ? 'quiet' : 'school', reverb: 'room', cell: info.key }); }
  await T();

  // ---------------- things to do ----------------
  const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
  act(hp0 + 0.8, 1.3, FB * 0.55, 1.5, 'Count the pegs', (gm) => { tell(gm, name, pegLines(kids, 30, home)); found(gm, 'half-empty'); });
  if (nineRm) act(corP(nineRm, 0.8), 1.4, nineRm.door.q0 - 0.4, 1.4, 'Read the card on year nine\'s door', (gm) => tell(gm, 'Year nine', nineLines(n9).concat(open ? [pick(seed + (gm.clock ? Math.floor(gm.clock.hours * 4) : 0), 3, NINE_IN)] : ['The room is empty. ' + n9 + ' chairs are up on ' + n9 + ' desks.'])));
  for (const rm of rooms) if (rm.role === 'shut' || rm.role === 'bed') act(corP(rm, 0.8), 1.4, rm.door.q0 - 0.3, 1.3, rm.study && studyOn ? 'Read the card on room ' + rm.n : 'Read the card on room ' + rm.n, (gm) => {
    if (rm.study) { tell(gm, 'Room ' + rm.n, [pick(seed, 9, STUDY)].concat(studyOn ? ['Four Thirds look up from their books, decide you are not the keeper, and look down again.'] : [])); return; }
    const lines = shutLines(rm.n, rm.role === 'bed', rm.guest);
    if (rm.role === 'bed' && rm.guest) lines.push(home && rm.n === 4 ? 'A drawing pinned to the door by year nine: a tall person with a bag, and "WELCOM GEST".' : pick(seed, 11, DOOR_DRAWING));
    tell(gm, name, lines); if (rm.role === 'bed') custom(gm, 'School beds');
  });
  if (smallRm) {
    const F = roomFrame(L, smallRm), cu = F.Wd * 0.5;
    act(F.P(cu), 1.1, smallRm.q0 + 2.2, 1.8, (gm) => (flag(gm, drawKey) ? 'Look at the drawings' : 'Sit for the children\'s drawing'), async (gm) => {
      const n = flag(gm, drawKey);
      if (n) { toast(gm, pick(seed + n, 13, DRAW_AGAIN)); return; }
      const hh = hourOf(gm), ok = (weekday(gm) !== 'Saturday' && weekday(gm) !== 'Sunday') && within(hh, 8.5, 15.5);
      if (!ok) { toast(gm, pick(seed, 14, DRAW_SHUT)); return; }
      await tell(gm, firstOf(teacher), [pick(seed, 15, DRAW_ASK)]);
      const pl = gm.player, c = L.pt(F.P(cu), 0, smallRm.q0 + F.Ln * 0.56 - 0.2);
      // the guest sits on the little chair on the rug, facing the horseshoe of desks, and keeps still while they draw
      if (pl && !pl.seat) { pl.sit({ x: c[0], y: 0.3, z: c[2], yaw: L.pyaw(0), eye: 0.84, lot: lot.id }); pl.yaw = L.pyaw(0); pl.pitch = -0.08; }
      const wait = (ms) => new Promise((res) => setTimeout(res, ms));
      gm.busy++;
      try {
        toast(gm, pick(seed, 22, ['Keep still.', 'Keep still. Somebody is doing your ears.', 'Keep still. They are on your shoes now.', 'Keep still. One of them has asked if you are finished growing.']));
        for (let k = 0; k < 6; k++) { const a = Math.PI * (0.15 + 0.14 * k), u = cu + Math.cos(a) * 2.4, v = F.Ln * 0.56 + Math.sin(a) * 2.0; L.sfx(gm, k % 2 ? 'paper' : 'chalk', F.P(u), 0.75, smallRm.q0 + v, { vol: 0.45 }); await wait(900); }
        L.sfx(gm, 'laugh', F.P(cu), 1.0, smallRm.q0 + F.Ln * 0.56 + 1.8, { vol: 0.4 });
        await wait(600);
      } finally { gm.busy--; if (pl) pl.stand(); }
      setFlag(gm, drawKey, 1);
      if (myRm) { const d = drawSpot(myRm, myRm === guestRm); mover(L, [d.p, 1.45, d.q], (H) => drawing({ mat: H.mat, box: H.box, tube: H.tube }, d.p, 1.45, d.q, 'q', d.out, seed ^ 0x77, false), { radius: 1 }); if (gm.sfxAt) { const dp = L.pt(d.p, 1.4, d.q); gm.sfxAt('paper', s.frame, dp[0], dp[1], dp[2], { vol: 0.6 }); } }
      toast(gm, pick(seed, 16, DRAW_DONE) + (myRm ? ' Room ' + myRm.n + ', down the corridor.' : ''), 'gain'); custom(gm, 'School beds');
    });
    act(F.P(cu + 1.6), 1.4, smallRm.q0 + 0.9, 1.2, 'Read the slate by the board', (gm) => tell(gm, cap(smallYears), smallLines(smallYears, smallRm.nSmall).concat([pick(seed, 17, TEACHER).replace('{n9}', n9).replace('{ns}', smallRm.nSmall)])));
    if (rid === 'middlings' && reading) act(F.P(cu), 1.2, smallRm.q0 + F.Ln * 0.56 + 0.8, 1.4, 'Talk to the reading-hour volunteer', (gm) => tell(gm, someone(new Rng(seed ^ 0x44)), [pick(seed, 18, VOLUNTEER)]));
  }
  act(hm, 1.6, D - 0.9, 1.8, 'Read the timetable', (gm) => tell(gm, name, timetable(rid, smallYears)));
  act(RW * 0.45, 1.3, FB - 1.4, 1.6, 'Talk to the school keeper', (gm) => {
    const pool = KEEPER.concat(KEEPER_BY[rid] || []), hh = hourOf(gm);
    const line = !within(hh, 7.5, 18) ? pick(seed + Math.floor(hh), 19, KEEPER_SHUT) : pick(seed + (gm.clock ? gm.clock.day * 24 + Math.floor(hh) : 0), 20, pool).replace('{n9}', n9);
    tell(gm, firstOf(keeper), home ? ['Bed\'s made. Lamp\'s on the left. Children come in at half eight. They\'ll stare. Let them.', line] : [line]);
  });
  act(hp1 + 2.0, 1.3, FB - 1.6, 1.8, 'Look in the desk store', (gm) => tell(gm, name, [pick(seed, 21, STORE)]));
  T.lap('use');
}

export const place = { id: 'rue-lots-firstschool', name: 'Rue: first schools', order: 2, always: true, build() {} };
