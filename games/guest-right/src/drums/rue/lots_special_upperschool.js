// special.upperschool: a Rue upper school (content/drums/rue.md §5 upperschool, XL). Ages ten to seventeen, every one
// a three-child year, so two sittings, 07:30 to 12:30 and 13:00 to 18:00. A corridor of classrooms either side, each
// door with two timetables; lockers two high, each shared by a morning and an afternoon pupil; a long hall 7 m tall for
// spinball, with a canteen bay. The thing to take part in: ring the changeover bell, and every locker's card turns over.
import { registerLot } from '../../city/lots.js';
import { local, meter, bigFront, windowsIn, walkways, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, shadeHex, mixHex, clamp } from '../../core/util.js';
import { RUE, regionOf, pick, someone, firstOf, within, hourOf, weekday, found, bump, tally, lookNow, mover, deckOf, split } from './lots_special_kit.js';
import { desk, teacherDesk } from './lots_special_firstschool_parts.js';
import { US_NAMES, US_SUBS, PAIRS, TINS, lockerLine, EVENING, changeover, RULE, RULE_MORE, TEACHER, KEEPER, KEEPER_SHUT, RING_DONE, RING_EARLY } from './lots_special_upperschool_words.js';

const H1 = 3.2, HH = 7.0, FB = 3.8, CW = 3.0, LW = 0.46;
const SUBJ = ['sums', 'history', 'the Hollow', 'drawing', 'mending', 'reading', 'spinball theory', 'the Row', 'chemistry', 'clinic basics'];

registerLot('special.upperschool', async (s, lot, plan, game, tick) => {
  const T = meter(s, game, 'rue upperschool ' + lot.id, tick);
  try { await build(s, lot, plan, game, T); } finally { T.done(); }
});

async function build(s, lot, plan, game, T) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D, seed = lot.seed >>> 0, r = new Rng(seed ^ 0x0505);
  const rid = regionOf(info, 'middlings'), look = lookNow(seed), pal = look.pal, h = hourOf(game), wd = weekday(game);
  const schoolDay = wd !== 'Saturday' && wd !== 'Sunday', open = schoolDay && within(h, 7.5, 18), morning = h < 12.75;
  const crush = schoolDay && within(h, 12.5, 13.05), evening = rid === 'lodgings' && within(h, 18.5, 21.5);
  const name = pick(seed, 1, US_NAMES).replace('{n}', info.name), keeper = someone(r);
  const wallT = rid === 'fallows' ? RUE.cream : rid === 'middlings' ? mixHex(pal.wall, RUE.grey, 0.15) : pal.wall;
  const lockT = rid === 'fallows' ? [RUE.leaf, RUE.cream] : rid === 'middlings' ? [RUE.grey, RUE.oat] : [RUE.flower, RUE.leaf, RUE.rose, RUE.navy];
  const RW = W >= 44 ? 7.5 : 6.5, cp0 = RW, cp1 = RW + CW, b1 = 2 * RW + CW, hp0 = b1 + 0.2;
  const nR = clamp(Math.floor((D - FB) / 6.8), 3, 5), qs = split(FB, D - 0.08, nR);
  const flipRooms = seed % 2 === 1;            // which corridor wall the hall door is on is fixed; this flips the room order
  const dV = deckOf(info).V, pct = (2 * 1.4 / dV * 100).toFixed(1);
  T.lap('plan');

  // ---------------- front and shell ----------------
  const dw = 2.8, dp0 = (cp0 + cp1) / 2 - dw / 2;
  const wins = windowsIn(0.8, dp0 - 0.6, 1.6, 1.0).concat(windowsIn(dp0 + dw + 0.6, W - 0.8, 1.6, 1.1));
  await bigFront(L, lot, { door: [dp0, dw, 2.7], wins, sill: 0.8, top: 2.45, fin: look.fin, frame: RUE.deep,
    inner: { tint: wallT, dado: { h: 1.1, mat: 'wood', tint: shadeHex(RUE.fallow, 0.9) } },
    fascia: { kind: 'fascia', text: name.toUpperCase(), sub: pick(seed, 2, US_SUBS), palette: [RUE.deep, RUE.white, RUE.flower] }, fasciaW: Math.min(4.6, W * 0.16) }, T);
  L.floor(0, 0.27, hp0, D, 0, rid === 'middlings' ? 'terrazzo' : 'planks', rid === 'middlings' ? RUE.cream : RUE.maple);
  L.floor(hp0, 0.27, W, D, 0, 'planks', mixHex(RUE.maple, '#d8b27c', 0.3));
  L.ceiling(0, 0.27, W, FB, H1, 'paint', RUE.white); L.ceiling(0, FB, hp0, D, H1, 'paint', RUE.white); L.ceiling(hp0, FB, W, D, HH, 'panel', '#d6d0c2');
  const DADO = { h: 1.1, mat: 'wood', tint: shadeHex(RUE.fallow, 0.9) }, wo = { tint: wallT, dado: DADO, skirt: RUE.grey };
  L.wallQ(0.08, 0.27, D, 0, H1, wo); L.wallQ(W - 0.08, 0.27, FB, 0, H1, wo); L.wallQ(W - 0.08, FB, D, 0, HH, wo);
  L.wallP(D - 0.08, 0, hp0, 0, H1, wo); L.wallP(D - 0.08, hp0, W, 0, HH, wo);
  // the front band's inner wall: the corridor's mouth, the hall's door
  const hallDoor = [hp0 + 2.0, 3.2];
  L.wallP(FB, 0, cp0, 0, H1, wo); L.wallP(FB, cp1, hp0, 0, H1, wo);
  L.wallP(FB, hp0, W, 0, HH, { tint: wallT, dado: DADO, skirt: RUE.grey, openings: [{ at: hallDoor[0] - hp0, w: hallDoor[1], h: 2.6 }] });
  L.wallQ(hp0, FB, D, 0, HH, { tint: wallT, dado: DADO, skirt: RUE.grey });
  await T();
  // the classrooms down both sides of the corridor
  const rooms = [];
  for (const side of [0, 1]) for (let k = 0; k < nR; k++) rooms.push({ side, k, p0: side ? cp1 : 0.08, p1: side ? b1 : cp0, q0: qs[k][0], q1: qs[k][1], door: qs[k][0] + 0.8 });
  for (const side of [0, 1]) {
    const pc = side ? cp1 : cp0, ops = [];
    for (const rm of rooms.filter((x) => x.side === side)) { ops.push({ at: rm.door - FB, w: 1.1, h: 2.15 }); ops.push({ at: rm.q0 - FB + 3.2, w: 2.2, sill: 1.15, h: 0.95 }); }
    L.wallQ(pc, FB, D - 0.08, 0, H1, { tint: wallT, dado: DADO, skirt: RUE.grey, openings: ops });
    for (let k = 1; k < nR; k++) L.wallP(qs[k][0], side ? cp1 : 0.08, side ? b1 : cp0, 0, H1, wo);
  }
  for (const rm of rooms) { const pc = rm.side ? cp1 : cp0; L.glass(pc, 1.15, rm.q0 + 3.2, pc, 2.1, rm.q0 + 5.4, { opacity: 0.1 }); }
  await T();
  T.lap('shell');

  // ---------------- the rooms: desks in rows to the back, a board, the teacher's desk ----------------
  const coats = [RUE.navy, RUE.leaf, RUE.oat, RUE.rose, RUE.grey, RUE.flower];
  for (const rm of rooms) {
    const s0 = rm.side === 0, Pp = (u) => (s0 ? rm.p0 + u : rm.p1 - u), Wd = rm.p1 - rm.p0, Ln = rm.q1 - rm.q0;
    // the board on the room's back wall (q1), the teacher facing the class from there; desks face +q
    s.structure(() => { g.mat('slate', RUE.board); L.box(Pp(Wd * 0.5) - 1.5, 0.9, rm.q1 - 0.2, Pp(Wd * 0.5) + 1.5, 2.1, rm.q1 - 0.16); });
    const cols = Wd > 7 ? 5 : 4, rows = Math.max(3, Math.floor((Ln - 2.6) / 1.05));
    s.furniture(() => {
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) desk(L, Pp(1.1 + j * (Wd - 2.0) / (cols - 1)), rm.q0 + 1.2 + i * 1.05, 0, { k: 1.05, coat: (i * cols + j + seed) % 3 === 0 ? coats[(i + j) % coats.length] : null, book: (i + j) % 2 ? '#e9e2d0' : null });
      teacherDesk(L, Pp(Wd * 0.62), rm.q1 - 1.0, Math.PI);
    });
    rm.sits = []; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j += 2) rm.sits.push([Pp(1.1 + j * (Wd - 2.0) / (cols - 1)), rm.q0 + 1.2 + i * 1.05 - 0.55]);
    rm.Pp = Pp; rm.Wd = Wd; rm.Ln = Ln;
  }
  await T();
  T.lap('rooms');

  // ---------------- lockers along both corridor walls, two high, a card on each with two names (three in the Lodgings) ----------------
  const banks = [];
  for (const rm of rooms) {
    const pc = rm.side ? cp1 : cp0, out = rm.side ? -1 : 1, face = pc + out * 0.08;
    const a = rm.door + 1.25, b = rm.q0 + 3.05; if (b - a > 0.9) banks.push({ pc, out, face, a, b, side: rm.side });
    const a2 = rm.q0 + 5.55, b2 = rm.q1 - 0.15; if (b2 - a2 > 0.9) banks.push({ pc, out, face, a: a2, b: b2, side: rm.side });
  }
  const pairsAt = [];
  s.furniture(() => {
    for (const bk of banks) {
      const n = Math.floor((bk.b - bk.a) / LW);
      for (let k = 0; k < n; k++) for (let lv = 0; lv < 2; lv++) {
        const q0 = bk.a + k * LW + 0.01, q1 = q0 + LW - 0.02, y0 = 0.08 + lv * 0.95, y1 = y0 + 0.92;
        g.mat('panel', lockT[(k + lv + bk.side) % lockT.length], { rough: -0.2 }); L.box(Math.min(bk.face, bk.face + bk.out * 0.42), y0, q0, Math.max(bk.face, bk.face + bk.out * 0.42), y1, q1);
        g.mat('cast', '#3a3a3a'); L.box(Math.min(bk.face + bk.out * 0.42, bk.face + bk.out * 0.44), y0 + 0.4, q1 - 0.08, Math.max(bk.face + bk.out * 0.42, bk.face + bk.out * 0.44), y0 + 0.5, q1 - 0.05);
        for (let v = 0; v < 3; v++) L.box(Math.min(bk.face + bk.out * 0.42, bk.face + bk.out * 0.43), y1 - 0.12 - v * 0.03, q0 + 0.08, Math.max(bk.face + bk.out * 0.42, bk.face + bk.out * 0.43), y1 - 0.11 - v * 0.03, q1 - 0.08);
        pairsAt.push({ bk, q: (q0 + q1) / 2, y: y0 + 0.66 });
      }
      L.solid(Math.min(bk.face, bk.face + bk.out * 0.44), 0, bk.a, Math.max(bk.face, bk.face + bk.out * 0.44), 2.0, bk.b);
    }
  });
  // the cards: one mover per bank per sitting, so the whole corridor can turn over in a ripple
  const cardMovers = banks.map((bk) => {
    const fx = bk.face + bk.out * 0.445, mk = (col, scr) => mover(L, [fx, 1.2, (bk.a + bk.b) / 2], (H) => {
      for (const pa of pairsAt) { if (pa.bk !== bk) continue; H.mat('paper', col); H.box(Math.min(fx, fx + bk.out * 0.005), pa.y - 0.05, pa.q - 0.09, Math.max(fx, fx + bk.out * 0.005), pa.y + 0.05, pa.q + 0.09); H.mat('plain', scr); H.box(Math.min(fx, fx + bk.out * 0.008), pa.y - 0.005, pa.q - 0.06, Math.max(fx, fx + bk.out * 0.008), pa.y + 0.008, pa.q + 0.05); }
    }, { radius: Math.max(1.5, (bk.b - bk.a) / 2 + 0.5) });
    return { am: mk('#f4efe2', '#2f3b52'), pm: mk('#f0e2b8', '#7a3a2a') };
  });
  const rungKey = 'rue.us.rung.' + info.key;
  const showSitting = (am) => { for (const c of cardMovers) { if (c.am) c.am.hide(!am); if (c.pm) c.pm.hide(am); } };
  showSitting(morning !== (tally(game, rungKey) % 2 === 1));
  await T();
  T.lap('lockers');

  // ---------------- the hall: spinball lines, hoops on the end walls, a canteen bay at the front ----------------
  const hw = W - 0.08 - hp0, hm = hp0 + hw / 2, cb = Math.min(7, (D - FB) * 0.28), cq1 = FB + cb;
  s.deco(() => {
    g.mat('plain', RUE.flower, { rough: 0.3 }); const m = 1.4, q0 = cq1 + 0.8, q1 = D - m;
    for (const [a, b] of [[[hp0 + m, q0], [W - m, q0]], [[hp0 + m, q1], [W - m, q1]], [[hp0 + m, (q0 + q1) / 2], [W - m, (q0 + q1) / 2]]]) L.box(a[0], 0.004, a[1] - 0.04, b[0], 0.01, a[1] + 0.04);
    for (const p of [hp0 + m, W - m]) L.box(p - 0.04, 0.004, q0, p + 0.04, 0.01, q1);
  });
  s.furniture(() => {
    const qw = D - 0.09; g.mat('paint', RUE.white); L.box(hm - 0.6, 3.0, qw - 0.5, hm + 0.6, 3.9, qw - 0.46);
    g.mat('cast', RUE.flower); const pts = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2; pts.push([hm + Math.cos(a) * 0.25, 3.05, qw - 0.78 + Math.sin(a) * 0.25]); } L.tube(pts, 0.02, { segs: 5 });
    // wall bars along the long wall, and the two sittings' team colours hung over them
    g.mat('wood', mixHex(RUE.maple, '#d8b27c', 0.4)); const wq0 = cq1 + 2, nb = Math.max(4, Math.floor((D - 2 - wq0) / 0.9));
    for (let k = 0; k <= nb; k++) L.box(W - 0.3, 0, wq0 + k * 0.9 - 0.04, W - 0.22, 2.6, wq0 + k * 0.9 + 0.04);
    for (let v = 0; v < 9; v++) L.tube([[W - 0.26, 0.25 + v * 0.28, wq0], [W - 0.26, 0.25 + v * 0.28, wq0 + nb * 0.9]], 0.018, { segs: 5 });
    g.mat('felt', RUE.navy); L.box(W - 0.12, 3.4, wq0, W - 0.1, 5.2, wq0 + 1.2); g.mat('felt', RUE.rose); L.box(W - 0.12, 3.4, wq0 + nb * 0.9 - 1.2, W - 0.1, 5.2, wq0 + nb * 0.9);
    // the canteen bay: a hatch in the side wall, long tables and benches
    g.mat('tile', RUE.ktile); L.box(W - 0.6, 0, FB + 0.6, W - 0.1, 1.0, cq1 - 0.6); g.mat('brushed', RUE.steel, { rough: -0.4 }); L.box(W - 0.7, 1.0, FB + 0.55, W - 0.1, 1.04, cq1 - 0.55);
    for (let k = 0; k < 2; k++) { const tq = FB + 1.6 + k * (cb - 2.4) / 1; L.prop('table', hm - 1.2, 0, tq, 0, { w: Math.min(5, hw - 6), d: 0.8, h: 0.74, wood: RUE.fallow, legs: 'trestle' }); for (const sd of [-0.65, 0.65]) L.prop('bench', hm - 1.2, 0, tq + sd, 0, { w: Math.min(5, hw - 6), back: false, wood: RUE.fallow }, { noSpots: true }); }
  });
  L.solid(W - 0.7, 0, FB + 0.55, W - 0.1, 1.04, cq1 - 0.55);
  await T();
  T.lap('hall');

  // ---------------- the front band: the timetable keeper's desk with the bell, the timetable slate ----------------
  const kP = cp1 + 2.2, kQ = FB - 1.3;
  s.furniture(() => {
    L.prop('table', kP, 0, kQ, 0, { w: 1.4, d: 0.7, h: 0.76, wood: RUE.fallow, legs: 'turned' });
    L.prop('chair', kP, 0, kQ + 0.6, Math.PI, { wood: RUE.fallow, back: 'slat' });
    g.mat('slate', RUE.board); L.box(kP - 1.0, 1.1, FB - 0.2, kP + 1.0, 2.3, FB - 0.16);
  });
  s.detail(() => { g.mat('plain', RUE.chalk); for (let k = 0; k < 9; k++) L.box(kP - 0.9, 2.15 - k * 0.12, FB - 0.21, kP - 0.9 + 0.6 + ((seed >> k) & 3) * 0.3, 2.16 - k * 0.12, FB - 0.2); });
  // the bell: a mover, so it can swing when rung
  const bell = mover(L, [kP + 0.45, 0.76, kQ], (H) => { H.mat('cast', '#b08a45', { rough: -0.3 }); H.cyl(kP + 0.45, 0.76, kQ, 0.07, 0.05); H.cyl(kP + 0.45, 0.81, kQ, 0.05, 0.06); H.cyl(kP + 0.45, 0.87, kQ, 0.035, 0.03); H.mat('wood', RUE.black); H.cyl(kP + 0.45, 0.9, kQ, 0.016, 0.14); }, { radius: 0.4 });
  await T();

  // ---------------- signs: the changeover notice, the spinball rule over the hall door, a door's timetables ----------------
  L.sign({ kind: 'notice', title: '12:45 CHANGEOVER', lines: ['Morning out by the spinward door.', 'Afternoon in by the anti door.', 'Going spinward you are', 'two parts in a hundred heavier.'] }, cp0 - 1.6, 1.6, FB - 0.2, [0, -1], { w: 0.7, h: 0.6 });
  L.sign({ kind: 'letters', text: RULE.toUpperCase() }, hallDoor[0] + hallDoor[1] / 2, 2.88, FB - 0.12, [0, -1], { w: 3.2, h: 0.22 });
  s.detail(() => { for (const rm of rooms) { const pc = rm.side ? cp1 : cp0, out = rm.side ? -1 : 1, f = pc + out * 0.085; for (const [dq, col] of [[-0.25, '#f4efe2'], [0.25, '#f0e2b8']]) { g.mat('paper', col); L.box(Math.min(f, f + out * 0.005), 1.35, rm.door + 1.45 + dq - 0.18, Math.max(f, f + out * 0.005), 1.75, rm.door + 1.45 + dq + 0.18); } } });
  T.lap('signs');

  // ---------------- light ----------------
  const on = open ? 1 : evening ? 0.4 : 0.12, cClip = L.clip(cp0, 0, FB, cp1, H1, D);
  for (const rm of rooms) { const lit = open || (evening && rm.side === 0 && rm.k === 0); const clip = L.clip(rm.p0, 0, rm.q0, rm.p1, H1, rm.q1); L.glowBox(rm.p0, 0, rm.q0, rm.p1, H1, rm.q1, { sky: '#fff1d8', ground: RUE.maple, power: lit ? 0.32 : 0.06 }); if (lit) L.lamp('panel', (rm.p0 + rm.p1) / 2, H1, (rm.q0 + rm.q1) / 2, { w: 1.4, d: 0.5, K: 3900, power: 1.5, clip }); }
  L.glowBox(cp0, 0, FB, cp1, H1, D, { sky: '#fff1d8', ground: RUE.cream, power: 0.3 * on });
  for (let k = 0; k < 3; k++) if (open || k === 0) L.lamp('panel', (cp0 + cp1) / 2, H1, FB + (D - FB) * (k + 0.5) / 3, { w: 0.6, d: 0.6, K: 3600, power: 1.0 * on + 0.2, clip: cClip });
  const hClip = L.clip(hp0, 0, FB, W, HH, D);
  L.glowBox(hp0, 0, FB, W - 0.08, HH, D - 0.08, { sky: '#fff3dc', ground: RUE.maple, power: 0.4 * on });
  for (let k = 0; k < 2; k++) for (const pp of [hp0 + hw * 0.3, hp0 + hw * 0.7]) if (open || (k === 0 && pp < hm)) L.lamp('globe', pp, HH, FB + (D - FB) * (k + 0.5) / 2, { r: 0.45, drop: 1.8, K: 3300, power: 2.6, range: 13, clip: hClip });
  L.glowBox(0.1, 0, 0.27, W - 0.1, H1, FB, { sky: '#fff1d8', ground: RUE.cream, power: 0.28 * on + 0.06 });
  L.lamp('globe', kP, H1, kQ, { drop: 0.5, K: 3000, power: open ? 0.9 : 0.4, range: 5, clip: L.clip(0.1, 0, 0.27, W - 0.1, H1, FB) });
  T.lap('light');

  // ---------------- people: every spot at every build; the sittings, the changeover and the hall's hour are events ----------------
  let nClass = 0;
  for (const rm of rooms) { for (const st of rm.sits) { L.spot('sit', st[0], 0.42, st[1], 0, { tags: ['school', 'kids', 'rue-upperschool', 'class'] }); nClass++; } L.spot('work', rm.Pp(rm.Wd * 0.5), 0, rm.q1 - 0.8, Math.PI, { tags: ['school', 'write', 'teach'] }); }
  for (let k = 0; k < 14; k++) L.spot(k % 3 ? 'stand' : 'chat', (cp0 + cp1) / 2 + r.f(-0.7, 0.7), 0, FB + 1 + r.f(0, D - FB - 2), r.f(0, 6.28), { tags: ['kids', 'rue-upperschool', 'midday'] });
  L.spot('counter', kP, 0, kQ + 0.6, Math.PI, { tags: ['rue-upperschool', 'write'] });
  for (let k = 0; k < 8; k++) L.spot('sit', hm - 1.2 - 2 + (k % 4) * 1.2, 0.45, FB + 1.6 + (k < 4 ? -0.75 : 0.75), k < 4 ? 0 : Math.PI, { tags: ['eat', 'kids', 'rue-upperschool', 'dinner'] });
  for (let k = 0; k < 10; k++) L.spot(k % 4 ? 'play' : 'chat', hp0 + 3 + r.f(0, hw - 6), 0, cq1 + 2 + r.f(0, D - cq1 - 4), r.f(0, 6.28), { tags: ['run', 'kids', 'rue-upperschool', 'hallplay'] });
  const evSits = rid === 'lodgings' ? rooms[0].sits.slice(0, 5) : [];
  for (const st of evSits) L.spot('sit', st[0] + 0.3, 0.42, st[1], 0, { tags: ['read', 'rue-upperschool', 'evening'] });
  const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], zHall = lot.id + '/hall';


  // ---------------- walkways, sound, zones ----------------
  const cm = (cp0 + cp1) / 2;
  const lines = [[[dp0 + dw / 2, -0.7], [dp0 + dw / 2, 1.2], [cm, FB - 0.9]], [[1.2, FB - 0.9], [W - 1.2, FB - 0.9]], [[cm, FB - 0.9], [cm, D - 1.0]], [[hallDoor[0] + hallDoor[1] / 2, FB - 0.9], [hallDoor[0] + hallDoor[1] / 2, FB + 1.0], [hm, D - 2]]];
  for (const rm of rooms) lines.push([[cm, rm.door + 0.55], [rm.Pp(rm.Wd * 0.5), rm.door + 0.55], [rm.Pp(rm.Wd * 0.5), rm.q1 - 1.6]]);
  walkways(L, lines, 1.2);
  s.loop('kids', ...L.pt(cm, 1.2, (FB + D) / 2), { vol: open ? (crush ? 0.6 : 0.25) : 0.0001, radius: 30 });
  if (open) L.loop('murmur', hm, 1.4, (FB + D) / 2, { vol: 0.15, radius: 20, param: 0.4 });
  const sub = info.name + ' · ' + (open ? (morning ? 'the morning sitting' : 'the afternoon sitting') : evening ? 'evening class' : 'both sittings home');
  s.zoneBox({ id: lot.id, place: 'rue-upperschool', box: [lot.x0, -0.5, lot.z0, lot.x1, H1, lot.z1], name, sub, ambience: 'school', reverb: 'hall', cell: info.key });
  { const b = L.clip(hp0, 0, FB, W - 0.08, HH, D - 0.08, 0); s.zoneBox({ id: lot.id + '/hall', place: 'rue-upperschool', box: [b[0], -0.5, b[2], b[3], HH, b[5]], name: 'The hall', sub: name + ' · spinball and dinners', ambience: 'school', reverb: 'hall', headroom: HH - 0.4, cell: info.key }); }
  // the sittings fill the classrooms; at 12:45 the corridor is two schools passing; dinners and the hall after the bell
  const nSit = Math.min(nClass, 34);
  s.event({ zone: lot.id, hours: [7.5, 12.5], days: WEEK, want: nSit, k: 3, tags: ['class'], crowd: false });
  s.event({ zone: lot.id, hours: [13, 18], days: WEEK, want: nSit, k: 3, tags: ['class'], crowd: false });
  s.event({ zone: lot.id, hours: [12.6, 13.1], days: WEEK, want: 14, k: 6, tags: ['midday'], crowd: true });
  s.event({ zone: zHall, hours: [12.25, 13.75], days: WEEK, want: 8, k: 4, tags: ['dinner'], crowd: false });
  s.event({ zone: zHall, hours: [12.75, 14.25], days: WEEK, want: 12, k: 4, tags: ['hallplay'], crowd: true });
  s.event({ zone: zHall, hours: [17.75, 18.5], days: WEEK, want: 8, k: 3, tags: ['hallplay'], crowd: true });
  if (evSits.length) s.event({ zone: lot.id, hours: [18.5, 21.5], days: WEEK, want: evSits.length, k: 3, tags: ['evening'], crowd: false });
  s.event({ zone: zHall, hours: [18.5, 7.5], empty: true });
  s.event({ zone: lot.id, hours: [rid === 'lodgings' ? 21.5 : 18.5, 7.5], empty: true });
  s.event({ zone: lot.id, hours: [0, 24], days: ['Saturday', 'Sunday'], empty: true }); s.event({ zone: zHall, hours: [0, 24], days: ['Saturday', 'Sunday'], empty: true });
  await T();

  // ---------------- things to do ----------------
  const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
  for (const [i, bk] of banks.entries()) if (i % 2 === 0) act(bk.face + bk.out * 0.9, 1.3, (bk.a + bk.b) / 2, 1.5, 'Read a locker', (gm) => {
    const n = bump(gm, 'rue.us.lockers.' + info.key), pr = n === 1 && i === 0 ? PAIRS[0] : PAIRS[(seed + n * 3 + i) % PAIRS.length];
    tell(gm, name, [lockerLine(pr, n === 1 && i === 0 ? TINS[0] : TINS[(seed + n + i) % TINS.length], rid === 'lodgings' ? EVENING[(n + i) % EVENING.length] : null)]); found(gm, 'two-sittings');
  });
  act(cp0 - 1.6, 1.5, FB - 0.8, 1.4, 'Read the changeover notice', (gm) => tell(gm, name, changeover(pct)));
  act(hallDoor[0] + hallDoor[1] / 2, 2.0, FB - 0.7, 1.8, 'Read the rule over the hall door', (gm) => tell(gm, name, ['"' + RULE + '"', pick(seed + bump(gm, 'rue.us.rule.' + info.key), 3, RULE_MORE)]));
  for (const rm of rooms) if (rm.k === 1) act(rm.side ? cp1 + 0.7 : cp0 - 0.7, 1.4, rm.door + 1.45, 1.2, 'Read the timetables on the door', (gm) => tell(gm, name, ['Two timetables, side by side. Morning: ' + SUBJ[(seed + rm.side * 3) % SUBJ.length] + ', year ' + (12 + rm.side) + '. Afternoon: ' + SUBJ[(seed + rm.side * 3 + 4) % SUBJ.length] + ', year ' + (14 + rm.side) + '.', 'Same room, same desks, same board, wiped at a quarter to one.']));
  const tRm = rooms[nR + 1] || rooms[1];
  act(tRm.side ? cp1 + 0.8 : cp0 - 0.8, 1.4, tRm.door + 0.5, 1.4, 'Talk to a teacher', (gm) => { if (!within(hourOf(gm), 7.5, 18)) { tell(gm, name, ['The teachers have gone home. On the board, in two hands: the morning\'s sum and, under it, the afternoon\'s.']); return; } const n = bump(gm, 'rue.us.teacher.' + info.key); tell(gm, someone(new Rng(seed + n)), [TEACHER[(seed + n) % TEACHER.length]]); });
  act(kP, 1.2, kQ - 0.6, 1.8, 'Talk to the timetable keeper', (gm) => { const hh = hourOf(gm); tell(gm, firstOf(keeper), [within(hh, 7.5, 18) ? KEEPER[(seed + bump(gm, 'rue.us.keeper.' + info.key)) % KEEPER.length] : pick(seed, 4, KEEPER_SHUT)]); });
  // ring the changeover: the bell swings, both sittings move, every locker card turns over down the corridor
  let ring = null;
  act(kP + 0.45, 1.0, kQ - 0.5, 1.2, 'Ring the changeover bell', (gm) => {
    if (ring) return;
    const hh = hourOf(gm); if (!(schoolDay && within(hh, 7.5, 18))) { toast(gm, pick(seed, 5, RING_EARLY)); return; }
    const n = bump(gm, rungKey), am = morning !== (n % 2 === 1);
    ring = { t: 0, am, done: new Set() };
    if (n <= 6) s.event({ zone: lot.id, hours: [hh, Math.min(23.99, hh + 0.3)], want: 14, k: 6, tags: ['midday'], crowd: true });
    L.sfx(gm, 'hand-bell', kP + 0.45, 1.0, kQ, { vol: 0.9 }); L.sfx(gm, 'bell', cm, 2.6, FB + 2, { vol: 0.5 });
    toast(gm, pick(seed + n, 6, RING_DONE), 'gain');
  });
  s.every((dt, gm) => {
    if (!ring) return; ring.t += dt; const t = ring.t;
    if (bell) bell.spin('p', Math.sin(t * 14) * 0.5 * Math.max(0, 1 - t / 2));
    // the ripple: bank i turns over at 0.4 + i × 0.12 s
    cardMovers.forEach((c, i) => { if (!ring.done.has(i) && t > 0.4 + i * 0.12) { ring.done.add(i); if (c.am) c.am.hide(!ring.am); if (c.pm) c.pm.hide(ring.am); if (i % 3 === 0) L.sfx(gm || game, 'clunk', banks[i].face, 1.2, (banks[i].a + banks[i].b) / 2, { vol: 0.2, rate: 1.8 }); } });
    if (t > 0.6 && t < 0.65) L.sfx(gm || game, 'laugh', cm, 1.2, (FB + D) / 2, { vol: 0.5 });
    if (t > 2.5 + cardMovers.length * 0.12) { if (bell) bell.spin('p', 0); ring = null; }
  });
  T.lap('use');
}

export const place = { id: 'rue-lots-upperschool', name: 'Rue: upper schools', order: 2, always: true, build() {} };
