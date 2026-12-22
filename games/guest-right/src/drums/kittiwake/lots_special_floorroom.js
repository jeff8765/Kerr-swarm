// special.floorroom: the Walking Club (content/drums/kittiwake.md, section 5). A large special, 24 by 20 m, 3.35 m
// inside, kept dim on purpose. The back wall is a map of this deck right round, with the members' routes in coloured
// tape and pins; a tally board of kilometres worked from the deck's own round (2 pi r); the plate that gives
// `home-lighter` (walking spinward at 1.35 m/s you weigh 2u/V more, home anti as much less); a shoe bench, a tea
// table with mismatched chairs, the good chair, and one tub of beans under the brightest lamp in the room. The player
// signs the book and watches their route walked round the map in blue, the keeper calling the stages, then taped.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { KW, LININGS, pick, someone, firstOf, regionOf, deckOf, lookNow, within, hourOf, found, custom, tally, bump, sfx, mover, shellFront, windows, rightSign, digitBars } from './lots_special_kit.js';
import { shoePair } from './lots_special_cordhall_parts.js';
import { NAMES, ROUTES, SLATE_TOP, SLATE_REPLY, keeperLines, KEEPER_EVENING, KEEPER_OUT, SHUT, NIGHT, ASLEEP, deckNumbers, tallyLines, plateLines, plateMore, MAP, BOOK_PROMPT, BOOK, walkCalls, walkDone, BEANS, SHOES, CHAIR, TEA } from './lots_special_floorroom_words.js';

const H = 3.35, MY0 = 1.15, MY1 = 2.8, YG = 1.32, WT = 12, NSEG = 8;
const TAPES = [KW.robin, KW.goldfinch, KW.greenfinch, KW.rose, KW.jay, KW.red, KW.fawn];

registerLot('special.floorroom', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'floorroom ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = NAMES[reg] ? reg : 'common', dk = deckOf(info), look = lookNow(seed + info.style), n = deckNumbers(dk, seed);
    const h = hourOf(game), dayName = game.clock && game.clock.dayName ? game.clock.dayName() : 'Friday';
    // the hours: the day-sleepers' club opens when the crews wake and walks at lamp-night; the rest keep the day
    let state;
    if (rg === 'night') state = within(h, 8, 16) ? 'asleep' : within(h, 23.5, 4) ? 'out' : 'back';
    else {
      const hrs = rg === 'shed' ? [4, 22.5] : [8, 22], outA = { common: 10, shed: 13, league: 17.5, loft: 11, terrace: 10.5 }[rg] || 10;
      if (within(h, 23, 6.5)) state = 'night';
      else if (!within(h, hrs[0], hrs[1])) state = 'shut';
      else state = (dayName === 'Sunday' && within(h, 10, 15)) || within(h, outA, outA + 1.5) ? 'out' : 'back';
    }
    const open = state === 'back' || state === 'out';
    const lay = (seed >>> 3) % 3, mir = ((seed >>> 6) & 1) === 1, X = (p) => (mir ? W - p : p);
    const lining = rg === 'loft' ? KW.kingfisher : rg === 'shed' ? KW.robin : rg === 'league' ? KW.greenfinch : rg === 'night' ? KW.rose : LININGS[seed % 4];
    const wall = mixHex(look.pal.wall, KW.pale, 0.45), dado = { h: 1.0, mat: 'panel', tint: rg === 'shed' ? KW.slate : shadeHex(look.pal.dado || KW.slate, 0.9) };
    const keeper = someone(r), nm = pick(seed, 1, NAMES[rg]);
    // the layout: where the tea table, the shoe bench, the beans, the good chair and the book go
    const LAY = [
      { tea: [W * 0.56, D * 0.46], shoes: 'L', beans: [W - 1.5, 2.0], chair: [W * 0.56 + 3.4, D * 0.46 + 1.0], book: [3.2, 2.4] },
      { tea: [W * 0.42, D * 0.52], shoes: 'R', beans: [1.5, 2.0], chair: [W * 0.42 - 3.6, D * 0.52 - 0.6], book: [W - 3.2, 2.4] },
      { tea: [W * 0.5, D * 0.4], shoes: 'F', beans: [1.5, D - 1.6], chair: [3.6, D - 4.2], book: [W - 3.4, 3.0] },
    ][lay];
    const tea = [X(LAY.tea[0]), LAY.tea[1]], beans = [X(LAY.beans[0]), LAY.beans[1]], chair = [X(LAY.chair[0]), LAY.chair[1]], book = [X(LAY.book[0]), LAY.book[1]];
    const shoesSide = LAY.shoes === 'F' ? 'F' : (LAY.shoes === 'L') !== mir ? 'L' : 'R';
    const mp0 = lay === 2 && !mir ? 3.0 : 2.4, mp1 = lay === 2 && mir ? W - 3.0 : W - 2.4, mq = D - 0.17;
    const routes = ROUTES[rg].slice(); for (let i = routes.length - 1; i > 0; i--) { const j = r.i(0, i); const t = routes[i]; routes[i] = routes[j]; routes[j] = t; }
    const nRoutes = 4 + (seed % 3);

    // ---------------- the shell ----------------
    T0.lap('setup');
    const door = [W / 2 - 0.9, 1.8, 2.5];
    const wins = windows(1.2, W / 2 - 2.0, 1.4, 1.2).concat(windows(W / 2 + 2.0, W - 1.2, 1.4, 1.2));
    const fin = Object.assign({}, look.fin, { tint: mixHex(look.fin.tint, KW.mist, 0.35) });
    const sh = await shellFront(L, lot, { H, floor: ['planks', shadeHex(KW.ash, 0.92)], ceil: ['panel', KW.under], wall, dado, door, wins, fin, frame: KW.wingtip, doorTint: lining,
      fascia: { kind: 'fascia', text: nm[0], sub: nm[1], palette: [KW.wingtip, KW.under, lining] }, fasciaW: 3.6, glow: open ? 1.2 : 0.5 }, T);
    const clip = sh.clip;
    // a worn runner from the door to the map: the way every walk starts
    s.structure(() => { g.mat('felt', mixHex(lining, KW.ash, 0.55)); L.box(W / 2 - 0.8, 0, 0.8, W / 2 + 0.8, 0.01, D - 1.4, { faces: 'Y' }); });
    await T();
    T0.lap('shell');

    // ---------------- the map of the deck, right round, on the back wall ----------------
    const mw = mp1 - mp0, rowsY = [MY0 + 0.44, MY0 + 0.72, MY0 + 1.0, MY0 + 1.27, MY0 + 1.5];
    s.structure(() => {
      g.mat('wood', KW.wingtip); L.box(mp0 - 0.08, MY0 - 0.08, mq - 0.04, mp1 + 0.08, MY1 + 0.08, mq);
      g.mat('paint', '#b9ae95', { rough: 0.95 }); L.box(mp0, MY0, mq - 0.05, mp1, MY1, mq - 0.04, { faces: 'q' });
      // the streets of the round, faint: avenues across every metre of map, the long streets along it
      g.mat('paint', mixHex(KW.mist, KW.pale, 0.3));
      for (let p = mp0 + 0.45; p < mp1 - 0.1; p += 0.9) L.box(p - 0.006, MY0 + 0.05, mq - 0.052, p + 0.006, MY1 - 0.05, mq - 0.05, { faces: 'q' });
      for (const y of [MY0 + 0.36, MY0 + 0.92, MY0 + 1.2]) L.box(mp0 + 0.05, y - 0.008, mq - 0.052, mp1 - 0.05, y + 0.008, mq - 0.05, { faces: 'q' });
      // the halfway bench and the lifts, marked in charcoal
      g.mat('paint', KW.charcoal); for (const f of [0.25, 0.5, 0.75]) { const p = mp0 + mw * f; L.box(p - 0.04, MY0 + 0.1, mq - 0.054, p + 0.04, MY0 + 0.18, mq - 0.05, { faces: 'q' }); }
    });
    // the members' routes in tape: each along a street row, some right round and on from the left edge, a jog or two
    s.deco(() => {
      for (let k = 0; k < nRoutes; k++) {
        const col = TAPES[(seed + k * 3) % TAPES.length], y = rowsY[k % rowsY.length] + (k >= rowsY.length ? 0.04 : 0), f0 = r.f(0, 0.8), len = k % 2 ? 1 : r.f(0.25, 0.7);
        g.mat('paint', col, { rough: 0.5 });
        const seg = (a, b, yy) => { if (b - a > 0.02) L.box(mp0 + mw * a, yy - 0.045, mq - 0.058, mp0 + mw * b, yy + 0.045, mq - 0.05, { faces: 'q' }); };
        const f1 = f0 + len, jog = r.f(-0.12, 0.12);
        if (f1 <= 1) { const fm = (f0 + f1) / 2; seg(f0, fm, y); seg(fm, f1, y + jog); L.box(mp0 + mw * fm - 0.045, Math.min(y, y + jog), mq - 0.058, mp0 + mw * fm + 0.045, Math.max(y, y + jog), mq - 0.05, { faces: 'q' }); }
        else { seg(f0, 1, y); seg(0, f1 - 1, y); }
        g.mat('paint', shadeHex(col, 0.7)); for (const f of [f0, f1 > 1 ? f1 - 1 : f1]) L.ball(mp0 + mw * f, y + (f1 <= 1 && f === f1 ? jog : 0), mq - 0.07, 0.05, 0.05, 0.05, { segs: 8 });
      }
      // YOU ARE HERE: a red pin at the block's place round the deck
      const fh = ((info.key.split(':').map(Number)[1] || 0) % 24 + 24) % 24 / 24;
      g.mat('paint', KW.red); L.ball(mp0 + mw * (0.04 + 0.92 * fh), MY0 + 0.64, mq - 0.08, 0.04, 0.04, 0.04, { segs: 8 });
    });
    // the guest's route: eight pieces of blue tape along the low street, shown as the walk passes; the walker's pin
    const segs = [];
    for (let i = 0; i < NSEG; i++) {
      const a = mp0 + mw * i / NSEG, b = mp0 + mw * (i + 1) / NSEG;
      segs.push(mover(L, [(a + b) / 2, YG, mq - 0.06], (G, Hh) => { G.mat('paint', KW.kingfisher, { rough: 0.5 }); Hh.box(a, YG - 0.05, mq - 0.064, b, YG + 0.05, mq - 0.05); }, { radius: mw / NSEG }));
    }
    const signed = tally(game, 'kw.walk.' + info.key) > 0;
    for (const m of segs) m.hide(!signed);
    const pin = mover(L, [mp0, YG, mq - 0.09], (G, Hh) => { G.mat('brushed', '#c9a24a', { rough: -0.3 }); Hh.ball(mp0, YG, mq - 0.1, 0.045, 0.045, 0.045, { segs: 8 }); Hh.cyl(mp0, YG - 0.01, mq - 0.08, 0.008, 0.03, {}); }, { radius: 0.2 });
    pin.hide(!signed);
    await T();
    T0.lap('map');

    // ---------------- the room: tea table, the good chair, the shoe bench, the beans, the book ----------------
    const chairCols = [KW.robin, KW.goldfinch, KW.jay, KW.fawn, KW.greenfinch, KW.rose, KW.slate, KW.ash];
    const tw = 3.2, td = 1.0, seats = [];
    L.prop('table', tea[0], 0, tea[1], 0, { w: tw, d: td, h: 0.76, wood: KW.ash }, {});
    for (let k = 0; k < 6; k++) {
      const side = k < 3 ? -1 : 1, p = tea[0] + (k % 3 - 1) * 1.0 + r.f(-0.1, 0.1), q = tea[1] + side * (td / 2 + 0.45), a = side < 0 ? 0 : Math.PI;
      L.prop('chair', p, 0, q, a + r.f(-0.2, 0.2), { wood: ['#7a5233', '#3a2a20', KW.ash, '#5a3a26'][(k + seed) % 4], seat: chairCols[(k * 3 + seed) % chairCols.length], back: ['slat', 'hoop', 'slat'][(k + lay) % 3] }, { noSpots: true });
      seats.push([p, q, a]);
    }
    s.furniture(() => {
      // the kettle, a teapot and cups with names on, a biscuit tin
      g.mat('brushed', '#b9b2a4', { rough: -0.2 }); L.cyl(tea[0] - 0.9, 0.76, tea[1], 0.11, 0.2, { segs: 10 }); L.cyl(tea[0] - 0.9, 0.96, tea[1], 0.03, 0.04, { segs: 6 });
      g.mat('glaze', lining); L.ball(tea[0] - 0.2, 0.86, tea[1] + 0.1, 0.1, 0.09, 0.1, { segs: 10 });
      for (let k = 0; k < 6; k++) { g.mat('glaze', chairCols[(k * 5 + seed) % chairCols.length]); L.cyl(tea[0] - 1.2 + k * 0.48, 0.76, tea[1] + (k % 2 ? 0.22 : -0.22), 0.04, 0.09, { segs: 8 }); }
      g.mat('paint', KW.red); L.cyl(tea[0] + 0.8, 0.76, tea[1], 0.12, 0.1, { segs: 10 });
      // the good chair: deep, its arms worn pale, a blanket on one arm
      const [cp, cq] = chair, cw = 0.95;
      g.mat('weave', shadeHex(lining, 0.75)); L.box(cp - cw / 2, 0.12, cq - 0.45, cp + cw / 2, 0.45, cq + 0.4, { bevel: 0.05 });
      L.box(cp - cw / 2, 0.45, cq + 0.25, cp + cw / 2, 1.05, cq + 0.45, { bevel: 0.06 });
      g.mat('weave', mixHex(lining, KW.pale, 0.5)); for (const sd of [-1, 1]) L.box(cp + sd * (cw / 2 - 0.08) - 0.09, 0.45, cq - 0.45, cp + sd * (cw / 2 - 0.08) + 0.09, 0.66, cq + 0.4, { bevel: 0.04 });
      g.mat('weave', KW.goldfinch); L.box(cp + cw / 2 - 0.2, 0.66, cq - 0.3, cp + cw / 2 + 0.02, 0.7, cq + 0.3, { bevel: 0.02 });
      g.mat('wood', '#3a2a20'); for (const sd of [-1, 1]) for (const sq of [-1, 1]) L.box(cp + sd * 0.4 - 0.03, 0, cq + sq * 0.36 - 0.03, cp + sd * 0.4 + 0.03, 0.12, cq + sq * 0.36 + 0.03);
      // the book on its desk by the door
      g.mat('wood', KW.ash); L.box(book[0] - 0.5, 0, book[1] - 0.3, book[0] + 0.5, 0.95, book[1] + 0.3, { bevel: 0.02 });
      g.mat('weave', KW.kingfisher); L.box(book[0] - 0.3, 0.95, book[1] - 0.2, book[0] + 0.3, 0.99, book[1] + 0.2);
      g.mat('paper', '#f2ead8'); L.box(book[0] - 0.28, 0.99, book[1] - 0.18, book[0] + 0.28, 1.0, book[1] + 0.18);
    });
    L.solid(chair[0] - 0.5, 0, chair[1] - 0.5, chair[0] + 0.5, 1.0, chair[1] + 0.5);
    L.solid(book[0] - 0.5, 0, book[1] - 0.3, book[0] + 0.5, 1.0, book[1] + 0.3);
    // the shoe bench: a bench, lasts, polish, and shoes in pairs under it
    const sb = shoesSide === 'F' ? { p: X(W * 0.25), q: 1.0, a: Math.PI, along: 'p' } : shoesSide === 'L' ? { p: 0.55, q: D * 0.32, a: Math.PI / 2, along: 'q' } : { p: W - 0.55, q: D * 0.32, a: -Math.PI / 2, along: 'q' };
    L.prop('table', sb.p, 0, sb.q, sb.along === 'q' ? Math.PI / 2 : 0, { w: 2.6, d: 0.6, h: 0.74, wood: '#5a3a26' }, {});
    s.detail(() => {
      const at = (u, y, v) => (sb.along === 'q' ? [sb.p + v, y, sb.q + u] : [sb.p + u, y, sb.q + v]);
      g.mat('wood', '#c8a070'); for (const u of [-0.8, -0.3]) { const c = at(u, 0.74, 0); L.box(c[0] - 0.05, c[1], c[2] - 0.05, c[0] + 0.05, c[1] + 0.22, c[2] + 0.05); }
      g.mat('glaze', '#2a1c14'); for (const u of [0.3, 0.5]) { const c = at(u, 0.74, 0); L.cyl(c[0], c[1], c[2], 0.05, 0.04, { segs: 8 }); }
      for (let k = 0; k < 7; k++) { const c = at(-1.1 + k * 0.36, 0, sb.along === 'q' ? (sb.p < W / 2 ? 0.55 : -0.55) : -0.55); shoePair(L, c[0], c[2], sb.a, ['#3a2a20', '#6b4a2a', KW.slate, '#1a1410'][(k + seed) % 4], k % 3 ? KW.ash : KW.rose); }
    });
    // the tub of beans: strings to the ceiling, leaves up them, pods, under the brightest lamp in the room
    s.furniture(() => {
      g.mat('cast', KW.slate); L.cyl(beans[0], 0, beans[1], 0.42, 0.55, { segs: 14 });
      g.mat('soil', '#3a2a1c'); L.cyl(beans[0], 0.5, beans[1], 0.39, 0.03, { segs: 14 });
      g.mat('weave', KW.cord); for (let k = 0; k < 5; k++) { const a = k * 1.26, rr = 0.28; L.tube([[beans[0] + Math.cos(a) * rr, 0.53, beans[1] + Math.sin(a) * rr], [beans[0] + Math.cos(a) * 0.12, H - 0.05, beans[1] + Math.sin(a) * 0.12]], 0.006, { segs: 3 }); }
    });
    s.deco(() => {
      for (let k = 0; k < 5; k++) {
        const a = k * 1.26, top = 1.6 + ((k * 7 + seed) % 5) * 0.28;
        for (let y = 0.7; y < top; y += 0.17) {
          const f = (y - 0.53) / (H - 0.58), rr = 0.28 + (0.12 - 0.28) * f, x = beans[0] + Math.cos(a) * rr, z = beans[1] + Math.sin(a) * rr, t = y * 7 + k;
          g.mat('fern', mixHex(KW.greenfinch, '#2f6a2a', 0.5 + 0.3 * Math.sin(t)));
          L.ball(x + Math.cos(t) * 0.07, y, z + Math.sin(t) * 0.07, 0.07, 0.025, 0.06, { segs: 5 });
          if (((k + Math.round(y * 10)) % 4) === 0) { g.mat('fern', '#5d8a2e'); L.box(x - 0.012, y - 0.16, z - 0.012, x + 0.012, y, z + 0.012); }
        }
      }
    });
    L.solid(beans[0] - 0.45, 0, beans[1] - 0.45, beans[0] + 0.45, 0.6, beans[1] + 0.45);
    await T();
    T0.lap('room');

    // ---------------- the tally board, the plate by the map, the slate ----------------
    L.sign({ kind: 'chalk', title: 'THE TALLY', lines: tallyLines(n) }, 0.24, 2.05, D - 4.2, [1, 0], { w: 2.4, h: 1.2 });
    L.sign({ kind: 'plate', text: 'HOME LIGHTER', lines: ['spinward ' + n.pct + ' in 100 more', 'home anti, as much less'] }, mp0 + mw * 0.82, MY0 - 0.28, mq - 0.02, [0, -1], { w: 0.8, h: 0.3 });
    L.sign({ kind: 'chalk', title: SLATE_TOP, lines: [pick(seed, 3, SLATE_REPLY[rg])] }, W - 0.24, 1.85, D * 0.5, [-1, 0], { w: 2.2, h: 0.9 });
    // under the tally, a small slate counting guests signed this visit (chalk figures, rebuilt when one signs)
    const cq = D - 4.2, rs = rightSign(L);
    s.structure(() => { g.mat('slate', KW.charcoal); L.box(0.17, 0.95, cq - 0.4, 0.22, 1.3, cq + 0.4); g.mat('wood', KW.ash); L.box(0.17, 0.92, cq - 0.42, 0.25, 0.95, cq + 0.42); });
    let figs = null;
    const drawCount = () => {
      if (figs) figs.hide(true);
      const v = Math.min(99, tally(game, 'kw.walk.' + info.key)), sz = 0.11, t = 0.18;
      figs = mover(L, [0.23, 1.12, cq], (G, Hh) => {
        G.mat('plain', KW.chalk, { rough: 0.4 });
        [Math.floor(v / 10), v % 10].forEach((dg, i) => { const u0 = (i - 1) * 0.16 + 0.02; for (const b of digitBars(dg, t)) { const a0 = cq + rs * (u0 + b[0] * sz), a1 = cq + rs * (u0 + b[2] * sz); Hh.box(0.225, 1.0 + b[1] * sz, Math.min(a0, a1), 0.23, 1.0 + b[3] * sz, Math.max(a0, a1)); } });
      }, { radius: 0.6 });
    };
    drawCount();
    await T();
    T0.lap('boards');

    // ---------------- light: kept low on purpose, except over the beans ----------------
    const pw = state === 'back' ? 0.75 : state === 'out' ? 0.45 : state === 'shut' ? 0.12 : 0.04;
    for (const p of [W * 0.3, W * 0.7]) for (const q of [D * 0.35, D * 0.72]) L.lamp('globe', p, H, q, { drop: 0.7, K: 2900, power: 0.6 * pw, clip, range: 7 });
    L.lamp('strip', mp0 + 0.3, H - 0.25, mq - 1.6, { to: [mp1 - 0.3, H - 0.25, mq - 1.6], K: 3000, power: 0.16 * Math.max(pw, 0.2), clip, range: 4 });
    L.lamp('globe', W / 2, H, 1.6, { drop: 0.6, K: 2700, power: 0.6 * Math.max(pw, 0.2), clip, range: 5 });
    L.lamp('globe', beans[0], H, beans[1], { drop: 1.1, K: 3600, power: 2.6, clip, range: 4.5 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#f1e6d4', ground: KW.ash, power: open ? 0.2 : 0.08 });
    await T();
    T0.lap('light');

    // ---------------- people: walkers back with their shoes off, somebody re-taping, the good chair asleep ----------------
    if (state === 'back') {
      const nSit = 3 + (seed % 3);
      for (let k = 0; k < nSit; k++) { const c = seats[(k * 2 + seed) % seats.length]; L.spot('sit', c[0], 0.45, c[1], c[2], { tags: ['floorroom', 'tea'] }); }
      L.spot('sit', chair[0], 0.45, chair[1] - 0.05, 0, { tags: ['floorroom', 'doze'] });
    }
    if (open) {
      L.spot('work', mp0 + mw * r.f(0.2, 0.8), 0, mq - 0.75, 0, { tags: ['floorroom', 'mend'] });
      L.spot('stand', book[0] + 0.9, 0, book[1] + 0.3, -Math.PI / 2, { tags: ['floorroom', 'keeper'] });
      if (state === 'back') L.spot('work', sb.along === 'q' ? sb.p + (sb.p < W / 2 ? 0.75 : -0.75) : sb.p, 0, sb.along === 'q' ? sb.q : sb.q + 0.8, sb.a, { tags: ['floorroom', 'mend'] });
    }
    // walkways: in at the door, up the runner to the map, along the map, round the tea table
    L.path([[W / 2, -0.7], [W / 2, 1.2], [W / 2, D - 1.6]], { width: 1.4 });
    L.path([[mp0 + 0.4, D - 1.6], [W / 2, D - 1.6], [mp1 - 0.4, D - 1.6]], { width: 1.2 });
    L.path([[W / 2, tea[1] - 1.6], [tea[0] - 2.4, tea[1] - 1.6], [tea[0] - 2.4, tea[1] + 1.6], [tea[0] + 2.4, tea[1] + 1.6], [tea[0] + 2.4, tea[1] - 1.6], [W / 2, tea[1] - 1.6]], { width: 1.0 });

    // ---------------- the walk: sign the book and watch your route go right round the map ----------------
    let walk = null;
    const calls = walkCalls(n);
    s.every((dt, gm) => {
      if (!walk) return;
      walk.t += dt;
      const f = Math.min(1, walk.t / WT);
      pin.to(mp0 + mw * f, YG, mq - 0.09);
      const shown = Math.min(NSEG, Math.floor(f * NSEG + 0.0001));
      while (walk.seg < shown) { segs[walk.seg].hide(false); walk.seg++; }
      const stage = Math.min(4, Math.floor(f * 4.0001));
      if (stage !== walk.stage) {
        walk.stage = stage;
        if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(firstOf(keeper), pick(seed + walk.n, 40 + stage, calls[stage]), 3);
        sfx(L, gm, stage === 2 ? 'cup' : stage === 4 ? 'chalk' : 'paper', mp0 + mw * f, YG, mq - 0.3, { vol: 0.35 });
      }
      if (f >= 1) {
        for (const m of segs) m.hide(false);
        const k = bump(gm, 'kw.walk.' + info.key); bump(gm, 'kw.walk.all'); drawCount();
        found(gm, 'home-lighter');
        toast(gm, pick(seed + k, 50, walkDone(n, k)));
        walk = null;
      }
    });
    const startWalk = (gm) => {
      if (walk) return;
      if (!open) { tell(gm, 'The book', [pick(seed, 12, state === 'asleep' ? ASLEEP : state === 'night' ? NIGHT : SHUT)]); return; }
      custom(gm, 'The Walking Club');
      for (const m of segs) m.hide(true);
      pin.hide(false); pin.to(mp0, YG, mq - 0.09);
      walk = { t: 0, seg: 0, stage: -1, n: tally(gm, 'kw.walk.' + info.key) };
      sfx(L, gm, 'paper', book[0], 1.0, book[1], { vol: 0.5 });
      tell(gm, 'The book', [pick(seed, 13, BOOK), 'You sign in blue. The keeper takes a reel of blue tape to the map and follows your round with a pin: right round deck ' + n.deck + ', ' + n.lap + ' km, spinward out and anti home.']);
    };

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    act(book[0], 1.0, book[1], 1.4, () => (walk ? 'Walking the round' : BOOK_PROMPT), startWalk);
    act(W / 2, 1.8, mq - 0.6, 2.4, 'Look at the map', (gm) => tell(gm, 'The map of the deck', [pick(seed, 14, MAP), 'Routes taped here: ' + routes.slice(0, nRoutes).join(', ') + '.']));
    act(mp0 + mw * 0.82, 1.0, mq - 0.5, 1.4, 'Read the plate by the map', (gm) => { found(gm, 'home-lighter'); tell(gm, 'Home lighter', plateLines(n).concat([pick(seed, 15, plateMore(n))])); });
    act(0.6, 1.8, D - 4.2, 1.6, 'Read the tally', (gm) => { custom(gm, 'The Walking Club'); tell(gm, 'The tally', tallyLines(n).map((x) => x.charAt(0) + x.slice(1).toLowerCase()).concat(['Under it, small: guests signed this visit, ' + tally(gm, 'kw.walk.' + info.key) + '. Round deck ' + n.deck + ' at a walking pace takes ' + n.hm + '.'])); });
    act(W - 0.6, 1.6, D * 0.5, 1.6, 'Read the slate', (gm) => toast(gm, SLATE_TOP + ' And under it, in another hand: "' + pick(seed, 3, SLATE_REPLY[rg]) + '"'));
    act(beans[0], 1.0, beans[1], 1.4, 'Look at the beans', (gm) => { sfx(L, gm, 'lamp-click', beans[0], 2.2, beans[1], { vol: 0.2 }); toast(gm, pick(seed, 16, BEANS)); });
    act(sb.p, 0.9, sb.q, 1.6, 'Look at the shoe bench', (gm) => { sfx(L, gm, 'brush', sb.p, 0.8, sb.q, { vol: 0.4 }); toast(gm, pick(seed, 17, SHOES)); });
    act(chair[0], 0.8, chair[1], 1.3, 'Look at the good chair', (gm) => toast(gm, state === 'back' ? pick(seed, 18, CHAIR) : 'The good chair, empty for once, a blanket folded on the arm.'));
    act(tea[0], 0.9, tea[1], 1.8, 'Look at the tea table', (gm) => { sfx(L, gm, 'cup', tea[0], 0.8, tea[1], { vol: 0.4 }); toast(gm, pick(seed, 19, TEA)); });
    act(book[0] + 0.9, 1.5, book[1] + 0.3, 1.4, 'Speak to the keeper', (gm) => {
      if (!open) return tell(gm, 'The club', [pick(seed, 20, state === 'asleep' ? ASLEEP : state === 'night' ? NIGHT : SHUT)]);
      if (state === 'asleep') custom(gm, 'Rose ribbon');
      return tell(gm, firstOf(keeper), [state === 'out' ? pick(seed, 21, KEEPER_OUT) : h >= 17 ? pick(seed, 22, KEEPER_EVENING) : pick(seed, 23, keeperLines(rg, n))]);
    });
    if (state === 'asleep') act(W / 2, 1.4, 0.6, 1.4, 'Read the card on the door', (gm) => { custom(gm, 'Rose ribbon'); toast(gm, pick(seed, 24, ASLEEP)); });

    L.loop(state === 'back' ? 'murmur' : 'air', W / 2, 1.6, D / 2, { vol: state === 'back' ? 0.14 : 0.05, radius: 18 });
    L.loop('hum-lamp', beans[0], 2.2, beans[1], { vol: 0.05, radius: 4 });
    s.zoneBox({ id: lot.id, place: 'kittiwake-floorroom', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: nm[0].charAt(0) + nm[0].slice(1).toLowerCase(), sub: info.name + ' · deck ' + n.deck + ' right round, ' + n.lap + ' km', ambience: 'quiet', reverb: 'felt', cell: info.key, headroom: H - 0.4 });
  } finally { T0.done(); }
});

export const place = { id: 'kittiwake-lots-special-floorroom', name: 'Kittiwake: the floor room', order: 2, always: true, build() {} };
