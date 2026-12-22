// special.patternroom: the Pattern Book (content/drums/kittiwake.md, section 5). A large special, 24 by 20 m, 3.35 m
// inside. Twelve of the founders' 412 plates hang in bays down the side walls, each framed beside a full length of the
// cloth the Long Shed weaves to match it (painted on one rect of the sign atlas, from the seed); a copy of the book on
// a slope with a magnifier lamp; the dyer's bench and the lit matching box, whose balance shows that a swatch dyed
// weighs what the same swatch grey weighs; and the choosing slate. The player chooses a first lining: the plate's lamp
// comes on, the dyer cuts two swatches, the balance swings and settles level, and the choice is chalked on the slate in
// the visitors' blue, kept for the visit. Common rooms lend plates to families, loft rooms design sleeves, shed rooms
// keep the loom cards.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast, choose } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { KW, LININGS, pick, someone, firstOf, regionOf, lookNow, within, hourOf, found, custom, tally, bump, sfx, mover, shellFront, windows } from './lots_special_kit.js';
import { SHEET, plateCell, stripCell, bookCell, paintSheet, paintSlate, atlasQuad, wallBox, plateFrame, balance } from './lots_special_patternroom_parts.js';
import { PLATES, NAMES, SLATE_TITLE, flyleaf, FLY_MORE, turnLine, BOX, BOX_MORE, LEVEL, DYER, DYER_SHUT, KEEPER, KEEPER_EVENING, SHUT, NIGHT, LEND, DRAFT, CARDS, CHEST, DOOR, AWAY, chose, PICK_PROMPT } from './lots_special_patternroom_words.js';

const H = 3.35, PW = 0.78, PH = 1.0, PY = 1.78, CW = 0.62, CH = 2.46, CY = 1.6;
const SLATE = [1.8, 1.1], SPX = 300;

registerLot('special.patternroom', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'patternroom ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = NAMES[reg] ? reg : 'common', look = lookNow(seed + info.style);
    const h = hourOf(game), dayName = game.clock && game.clock.dayName ? game.clock.dayName() : 'Friday';
    const hrs = rg === 'loft' ? [10, 22] : rg === 'shed' ? [6, 22.5] : dayName === 'Sunday' ? [10, 17] : [9, 20];
    const night = within(h, 23, 6.5), open = !night && within(h, hrs[0], hrs[1]);
    const evening = open && h >= (rg === 'shed' ? 17.5 : 16.5);
    const state = night ? 'night' : open ? (evening ? 'evening' : 'day') : 'shut';
    const lay = (seed >>> 3) % 3, mir = ((seed >>> 5) & 1) === 1, X = (p) => (mir ? W - p : p);
    const lining = rg === 'loft' ? KW.kingfisher : rg === 'shed' ? KW.robin : LININGS[seed % 4];
    const wall = mixHex(look.pal.wall, KW.pale, 0.55), dado = { h: 0.95, mat: 'panel', tint: rg === 'shed' ? KW.slate : shadeHex(look.pal.dado || KW.slate, 0.95) };
    const frameCol = [KW.wingtip, KW.ash, '#3a2e26', KW.slate][(seed >>> 7) % 4];
    const keeper = someone(r), dyer = someone(r);
    const nm = pick(seed, 1, NAMES[rg]);
    // which twelve plates hang: plate 112 always, plate 41 always (away being copied one room in four), ten more by seed
    const rest = []; for (let i = 2; i < PLATES.length; i++) rest.push(i);
    for (let i = rest.length - 1; i > 0; i--) { const j = r.i(0, i); const t = rest[i]; rest[i] = rest[j]; rest[j] = t; }
    const hung = [0, 1].concat(rest.slice(0, 10));
    for (let i = hung.length - 1; i > 0; i--) { const j = r.i(0, i); const t = hung[i]; hung[i] = hung[j]; hung[j] = t; }
    const away = r.chance(0.25), openAt = hung[r.i(0, hung.length - 1)], made = 1180 + r.i(0, 140);
    // the furniture, by layout: the reading table, the dyer's bench and matching box, the slate, the region's piece, the
    // desk, and where the two bays on the back wall go
    const LAY = [
      { table: [W / 2, D * 0.5, 'q', Math.min(6, D * 0.34)], bench: [2.0, 6.6], box: 5.7, slate: W - 4.4, piece: [W - 4.0, 4.6], desk: [3.4, 3.4], back: [W / 2 - 1.7, W / 2 + 1.7], chests: [[W * 0.27, D * 0.5, 'q'], [W * 0.73, D * 0.6, 'q']] },
      { table: [W / 2, D * 0.46, 'p', Math.min(5.6, W * 0.26)], bench: [W - 6.6, W - 2.0], box: W - 5.7, slate: 4.4, piece: [W / 2, D - 4.4], desk: [W - 3.4, 3.4], back: [W / 2 - 3.7, W / 2 + 3.4], chests: [[W * 0.24, D * 0.68, 'p'], [W * 0.76, D * 0.68, 'p']] },
      { table: [W * 0.36, D * 0.52, 'q', Math.min(5.0, D * 0.3)], bench: [W / 2 - 1.2, W / 2 + 3.2], box: W / 2 + 2.3, slate: 4.4, piece: [W * 0.7, D * 0.5], desk: [W - 3.4, 3.4], back: [7.7, W - 3.4], chests: [[3.8, D * 0.42, 'q'], [W * 0.62, D - 3.6, 'p']] },
    ][lay];
    // the bays: five down each side wall and two on the back, plate then cloth, the plates facing into the room
    const nSide = 5, q0 = 2.6, q1 = D - 1.6, step = (q1 - q0) / nSide;
    const bays = [];
    for (let k = 0; k < 12; k++) {
      let n, plate, cloth, stand;
      if (k < 10) {
        const left = k < nSide, j = k % nSide, qc = q0 + step * (j + 0.5), pw = left ? 0.16 : W - 0.16; n = [left ? 1 : -1, 0];
        plate = [pw, PY, qc - 0.5]; cloth = [pw, CY, qc + 0.48]; stand = [pw + n[0] * 1.35, qc - 0.3];
      } else {
        const bp = X(LAY.back[k - 10]); n = [0, -1];
        plate = [bp - 0.5, PY, D - 0.16]; cloth = [bp + 0.48, CY, D - 0.16]; stand = [bp - 0.3, D - 1.5];
      }
      bays.push({ k, pi: hung[k], pl: PLATES[hung[k]], n, plate, cloth, stand });
    }
    const tb = { p: X(LAY.table[0]), q: LAY.table[1], along: LAY.table[2], len: LAY.table[3] };
    const bench = [Math.min(X(LAY.bench[0]), X(LAY.bench[1])), Math.max(X(LAY.bench[0]), X(LAY.bench[1]))], boxP = X(LAY.box), slateP = X(LAY.slate);
    const piece = [X(LAY.piece[0]), LAY.piece[1]], desk = [X(LAY.desk[0]), LAY.desk[1]];
    const lit0 = state === 'day' || state === 'evening', pw0 = lit0 ? 1 : state === 'shut' ? 0.16 : 0.05;

    // ---------------- the shell ----------------
    T0.lap('setup');
    const door = [W / 2 - 0.9, 1.8, 2.5];
    const wins = windows(1.2, W / 2 - 2.0, 1.5, 1.1).concat(windows(W / 2 + 2.0, W - 1.2, 1.5, 1.1));
    const fin = Object.assign({}, look.fin, { tint: mixHex(look.fin.tint, KW.mist, 0.35) });
    const sh = await shellFront(L, lot, { H, floor: ['planks', KW.ash], ceil: ['panel', KW.under], wall, dado, door, wins, fin, frame: KW.wingtip, doorTint: lining,
      fascia: { kind: 'fascia', text: nm[0], sub: nm[1], palette: [KW.wingtip, KW.under, lining] }, fasciaW: 3.6, glow: open ? 1.4 : 0.6 }, T);
    const clip = sh.clip;
    // a felt runner down the middle of the floor, and a picture rail round the walls at 2.85
    s.structure(() => {
      g.mat('felt', mixHex(lining, KW.mist, 0.4));
      if (tb.along === 'q') L.box(tb.p - 1.3, 0, 1.0, tb.p + 1.3, 0.01, D - 1.4, { faces: 'Y' }); else L.box(1.4, 0, tb.q - 1.4, W - 1.4, 0.01, tb.q + 1.4, { faces: 'Y' });
      g.mat('wood', frameCol); L.box(0.14, 2.84, 0.4, 0.2, 2.88, D - 0.2); L.box(W - 0.2, 2.84, 0.4, W - 0.14, 2.88, D - 0.2); L.box(0.2, 2.84, D - 0.2, W - 0.2, 2.88, D - 0.14);
      // the frieze over the rail: a square of every colour in the book, the drum's whole palette in a row
      let k = 0; const sq = 0.16, gap = 0.1;
      for (let q = 0.6; q < D - 0.5; q += sq + gap, k++) for (const sd of [0, 1]) { const c = PLATES[(k * 7 + sd * 3) % PLATES.length][3], col = [c.back, c.belly, c.head, c.tip][(k + sd) % 4]; g.mat('paint', col); if (sd) L.box(W - 0.17, 3.0, q, W - 0.16, 3.0 + sq, q + sq, { faces: 'p' }); else L.box(0.16, 3.0, q, 0.17, 3.0 + sq, q + sq, { faces: 'P' }); }
      for (let p = 0.6; p < W - 0.5; p += sq + gap, k++) { const c = PLATES[(k * 5) % PLATES.length][3]; g.mat('paint', [c.back, c.belly, c.wing, c.tip][k % 4]); L.box(p, 3.0, D - 0.17, p + sq, 3.0 + sq, D - 0.16, { faces: 'q' }); }
    });
    await T();
    T0.lap('shell');

    // ---------------- the plates and their cloth: one rect of the atlas for the set ----------------
    const atlas = game.atlas;
    const sheetKey = 'kw-patterns-' + hung.join('.') + (away ? '-a' : '') + '-' + openAt + '-' + made;
    const sheet = atlas ? atlas.add(SHEET[0], SHEET[1], (ctx) => paintSheet(ctx, hung, PLATES, openAt, made, away), sheetKey) : null;
    s.structure(() => {
      for (const b of bays) {
        atlasQuad(L, sheet, plateCell(b.k), SHEET, [b.plate[0] + b.n[0] * 0.012, PY, b.plate[2] + b.n[1] * 0.012], b.n, PW, PH, { rough: 0.8 });
        atlasQuad(L, sheet, stripCell(b.k), SHEET, [b.cloth[0] + b.n[0] * 0.05, CY, b.cloth[2] + b.n[1] * 0.05], b.n, CW, CH, { rough: 0.95 });
      }
    });
    s.furniture(() => {
      for (const b of bays) {
        plateFrame(L, b.plate, b.n, PW, PH, frameCol);
        // the cloth's rod and finials, a felt backing so the length stands off the wall
        g.mat('brushed', '#a8874a', { rough: -0.2 }); wallBox(L, [b.cloth[0], CY + CH / 2 + 0.03, b.cloth[2]], b.n, CW + 0.12, 0.025, 0.07);
        g.mat('felt', shadeHex(wall, 0.92)); wallBox(L, [b.cloth[0], CY, b.cloth[2]], b.n, CW + 0.02, CH, 0.045);
      }
    });
    // between the side bays, a low bench against the wall to sit and look across at the other wall's plates
    for (const j of [1, 3]) for (const sd of [0, 1]) {
      const q = q0 + step * (j + 1), p = sd ? W - 0.5 : 0.5, a = sd ? -Math.PI / 2 : Math.PI / 2;
      L.prop('bench', p, 0, q, a, { w: 1.1, back: false, wood: KW.ash, metal: KW.wingtip }, { noSpots: true });
      if (lit0) L.spot('sit', p + (sd ? -0.05 : 0.05), 0.46, q + (j === 1 ? -0.25 : 0.25), a, { tags: ['patternroom', rg, 'look'] });
    }
    await T();
    T0.lap('plates');

    // ---------------- the choosing slate on the back wall: the month's tallies, and the visit's in blue ----------------
    const BASE = rg === 'loft' ? [[0, 9, 14], [4, 3, 6], [3, 2, 5], [13, 1, 3]] : rg === 'shed' ? [[3, 5, 9], [0, 4, 8], [1, 3, 7], [6, 1, 4]] : [[2, 6, 10], [0, 4, 8], [3, 2, 5], [4, 1, 4]];
    const baseRows = BASE.map((b) => [PLATES[b[0]][0], PLATES[b[0]][1].toLowerCase(), r.i(b[1], b[2])]);
    const slateTitle = pick(seed, 2, SLATE_TITLE[rg]), greyN = rg === 'shed' ? r.i(1, 2) : 1;
    const tallyKey = (num) => 'kw.pattern.' + info.key + '.' + num;
    const slateRows = () => {
      const rows = baseRows.map((b) => [b[1], b[2], tally(game, tallyKey(b[0]))]);
      rows.push(['grey, because grey', greyN, 0]);
      for (const b of bays) { const n = tally(game, tallyKey(b.pl[0])); if (n && !baseRows.some((x) => x[0] === b.pl[0]) && rows.length < 7) rows.push([b.pl[1].toLowerCase(), 0, n]); }
      return rows;
    };
    const lastKey = 'kw.pattern.last.' + info.key;
    const lastName = () => { const n = game.flags && game.flags[lastKey]; const pl = n ? PLATES.find((x) => x[0] === n) : null; return pl ? pl[1].toLowerCase() : ''; };
    const hint = rg === 'shed' ? 'card sets out: sign the rack' : rg === 'loft' ? 'cutters: match before you cut' : 'held to it for a year';
    const slateRect = atlas ? atlas.add(SLATE[0] * SPX, SLATE[1] * SPX, (ctx, w, hh) => paintSlate(ctx, w, hh, slateTitle, slateRows(), lastName(), hint), 'kw-pattern-slate-' + lot.id + '-' + seed) : null;
    const redrawSlate = () => { if (atlas && slateRect && !slateRect.blank) atlas.redraw(slateRect, (ctx, w, hh) => paintSlate(ctx, w, hh, slateTitle, slateRows(), lastName(), hint)); };
    const sc = [slateP, 1.55, D - 0.17];
    s.structure(() => { atlasQuad(L, slateRect, [0, 0, SLATE[0] * SPX, SLATE[1] * SPX], [SLATE[0] * SPX, SLATE[1] * SPX], [sc[0], sc[1], sc[2] - 0.03], [0, -1], SLATE[0], SLATE[1], { rough: 0.9 }); });
    s.furniture(() => {
      g.mat('wood', KW.ash, { rough: 0.3 });
      L.box(sc[0] - SLATE[0] / 2 - 0.06, sc[1] - SLATE[1] / 2 - 0.06, D - 0.2, sc[0] + SLATE[0] / 2 + 0.06, sc[1] - SLATE[1] / 2, D - 0.16);
      L.box(sc[0] - SLATE[0] / 2 - 0.06, sc[1] + SLATE[1] / 2, D - 0.2, sc[0] + SLATE[0] / 2 + 0.06, sc[1] + SLATE[1] / 2 + 0.06, D - 0.16);
      L.box(sc[0] - SLATE[0] / 2 - 0.06, sc[1] - SLATE[1] / 2, D - 0.2, sc[0] - SLATE[0] / 2, sc[1] + SLATE[1] / 2, D - 0.16);
      L.box(sc[0] + SLATE[0] / 2, sc[1] - SLATE[1] / 2, D - 0.2, sc[0] + SLATE[0] / 2 + 0.06, sc[1] + SLATE[1] / 2, D - 0.16);
      L.box(sc[0] - SLATE[0] / 2, sc[1] - SLATE[1] / 2 - 0.1, D - 0.28, sc[0] + SLATE[0] / 2, sc[1] - SLATE[1] / 2 - 0.06, D - 0.16);
      g.mat('plain', KW.chalk); for (let k = 0; k < 4; k++) L.box(sc[0] - 0.5 + k * 0.12, sc[1] - SLATE[1] / 2 - 0.06, D - 0.26, sc[0] - 0.44 + k * 0.12, sc[1] - SLATE[1] / 2 - 0.045, D - 0.2);
      g.mat('plain', '#8fb0f0'); L.box(sc[0] + 0.3, sc[1] - SLATE[1] / 2 - 0.06, D - 0.26, sc[0] + 0.36, sc[1] - SLATE[1] / 2 - 0.045, D - 0.2);
    });
    await T();

    // ---------------- the reading table, the copy on its slope, the magnifier lamp, chairs ----------------
    const ta = tb.along === 'q' ? Math.PI / 2 : 0;
    L.prop('table', tb.p, 0, tb.q, ta, { w: tb.len, d: 1.0, h: 0.76, wood: KW.ash, legs: 'trestle' }, {});
    const cp = tb.along === 'q' ? [tb.p, tb.q - tb.len / 2 + 0.7] : [tb.p - tb.len / 2 + 0.7, tb.q];    // the copy, at the table's door end
    const cn = tb.along === 'q' ? [0, -1] : [-1, 0];                                                     // the way the open book faces
    const chairs = [];
    for (let k = 0; k < 3; k++) for (const sd of [-1, 1]) {
      const u = -tb.len / 2 + tb.len * (k + 0.5) / 3; if (k === 0 && sd < 0) continue;
      const c = tb.along === 'q' ? [tb.p + sd * 0.78, tb.q + u, sd > 0 ? -Math.PI / 2 : Math.PI / 2] : [tb.p + u, tb.q + sd * 0.78, sd > 0 ? Math.PI : 0];
      const pushed = state === 'shut' || state === 'night' ? 0.12 : r.f(-0.1, 0.1);
      L.prop('chair', c[0] - (tb.along === 'q' ? sd * pushed : 0), 0, c[1] - (tb.along === 'q' ? 0 : sd * pushed), c[2], { back: 'slat', wood: KW.ash, seat: shadeHex(lining, 0.9) }, { noSpots: true });
      chairs.push(c);
    }
    await T();
    s.structure(() => {
      // the slope, and the copy open on it (or under its felt cover when the room is shut)
      const bw = 0.62, bh = 0.42, tl = 0.42, y0 = 0.76;
      g.mat('wood', shadeHex(KW.ash, 0.8));
      if (tb.along === 'q') L.box(cp[0] - 0.36, y0, cp[1] - 0.2, cp[0] + 0.36, y0 + 0.05, cp[1] + 0.22); else L.box(cp[0] - 0.2, y0, cp[1] - 0.36, cp[0] + 0.22, y0 + 0.05, cp[1] + 0.36);
      const c = [cp[0] - cn[0] * 0.02, y0 + 0.05 + Math.cos(tl) * bh / 2 + 0.02, cp[1] - cn[1] * 0.02];
      if (state === 'shut' || state === 'night') { g.mat('felt', shadeHex(lining, 0.7)); if (tb.along === 'q') L.box(cp[0] - 0.36, y0 + 0.05, cp[1] - 0.18, cp[0] + 0.36, y0 + 0.27, cp[1] + 0.2); else L.box(cp[0] - 0.18, y0 + 0.05, cp[1] - 0.36, cp[0] + 0.2, y0 + 0.27, cp[1] + 0.36); }
      else atlasQuad(L, sheet, bookCell(), SHEET, c, cn, bw, bh, { tilt: tl, rough: 0.85 });
    });
    s.furniture(() => {
      // the magnifier lamp: a jointed arm from a weighted foot, a ring and lens over the page
      const fp = tb.along === 'q' ? [cp[0] + 0.48, cp[1] + 0.2] : [cp[0] + 0.2, cp[1] + 0.48];
      g.mat('cast', KW.wingtip, { rough: -0.2 }); L.cyl(fp[0], 0.76, fp[1], 0.07, 0.03, { segs: 12 });
      L.tube([[fp[0], 0.79, fp[1]], [fp[0], 1.18, fp[1]], [cp[0], 1.12, cp[1]]], 0.012, { segs: 6 });
      g.mat('brushed', '#a8874a', { rough: -0.3 }); L.cyl(cp[0], 1.08, cp[1], 0.1, 0.03, { segs: 16 });
      g.mat('glaze', '#dfe8ee', { rough: -0.6 }); L.cyl(cp[0], 1.085, cp[1], 0.085, 0.01, { segs: 16 });
    });
    await T();
    T0.lap('table');

    // ---------------- the dyer's bench and the matching box on the back wall ----------------
    const bq = D - 0.55, bm = (bench[0] + bench[1]) / 2, boxW = 0.9;
    const boxRight = boxP > bm, benchW = Math.max(1.6, boxRight ? boxP - boxW / 2 - 0.1 - bench[0] : bench[1] - (boxP + boxW / 2 + 0.1));
    const bc = boxRight ? boxP - boxW / 2 - 0.1 - benchW / 2 : boxP + boxW / 2 + 0.1 + benchW / 2;
    L.prop('table', bc, 0, bq, Math.PI, { w: benchW, d: 0.7, h: 0.86, wood: KW.ash }, {});
    L.prop('stool', bc, 0, bq - 0.75, 0, { wood: KW.ash }, { noSpots: true });
    s.furniture(() => {
      // the cabinet under the box, the box itself open toward the room, white inside, two lamps along its top front
      g.mat('panel', KW.slate); L.box(boxP - boxW / 2, 0, D - 0.76, boxP + boxW / 2, 0.86, D - 0.16, { bevel: 0.01 });
      g.mat('paint', '#8e9296'); const y0 = 0.86, y1 = 1.46, qf = D - 0.72, qb = D - 0.18;
      L.box(boxP - boxW / 2, y0, qf, boxP + boxW / 2, y0 + 0.02, qb); L.box(boxP - boxW / 2, y1 - 0.02, qf, boxP + boxW / 2, y1, qb);
      L.box(boxP - boxW / 2, y0, qf, boxP - boxW / 2 + 0.02, y1, qb); L.box(boxP + boxW / 2 - 0.02, y0, qf, boxP + boxW / 2, y1, qb);
      L.box(boxP - boxW / 2, y0, qb - 0.02, boxP + boxW / 2, y1, qb);
      g.mat('paint', KW.wingtip); L.box(boxP - boxW / 2 - 0.02, y1, qf - 0.02, boxP + boxW / 2 + 0.02, y1 + 0.03, qb + 0.01);
      const lit = state === 'day' || state === 'evening';
      g.mat('diffuser', '#e4eeff', { emissive: lit ? 3.2 : 0.2, lamp: true }); L.box(boxP - boxW / 2 + 0.05, y1 - 0.06, qf + 0.03, boxP - 0.03, y1 - 0.03, qf + 0.07);
      g.mat('diffuser', '#ffe2b4', { emissive: lit ? 3.2 : 0.2, lamp: true }); L.box(boxP + 0.03, y1 - 0.06, qf + 0.03, boxP + boxW / 2 - 0.05, y1 - 0.03, qf + 0.07);
      // the swatch rack over the bench: rows of pinned swatches in every colour on the walls
      const r0 = bc - benchW / 2 + 0.1, r1 = bc + benchW / 2 - 0.1;
      g.mat('felt', KW.mist); L.box(r0, 1.2, D - 0.19, r1, 2.2, D - 0.16);
      let k = 0; for (let y = 1.3; y < 2.1; y += 0.22) for (let p = r0 + 0.1; p < r1 - 0.12; p += 0.17, k++) { const pl = PLATES[hung[(k * 5 + seed) % hung.length]]; g.mat('weave', k % 3 ? pl[3].back : pl[3].belly); L.box(p, y, D - 0.205, p + 0.12, y + 0.16, D - 0.19); }
    });
    s.detail(() => {
      // dye jars in a row, darkest first, a sponge, swatch books, a pair of shears
      for (let k = 0; k < 6; k++) { const pp = bc - benchW / 2 + 0.2 + k * 0.13, col = LININGS[(k + seed) % LININGS.length]; g.mat('glaze', mixHex(col, '#ffffff', 0.25), { rough: -0.5 }); L.cyl(pp, 0.86, D - 0.4, 0.045, 0.12, { segs: 10 }); g.mat('cast', KW.wingtip); L.cyl(pp, 0.98, D - 0.4, 0.047, 0.015, { segs: 10 }); }
      for (let k = 0; k < 3; k++) { g.mat('weave', LININGS[(k * 3 + seed) % LININGS.length]); L.box(bc + 0.1 + k * 0.05, 0.86, bq - 0.2, bc + 0.32 + k * 0.05, 0.88 + k * 0.02, bq + 0.05, { bevel: 0.005 }); }
      g.mat('brushed', '#9aa4ae', { rough: -0.3 }); L.box(bc - 0.2, 0.862, bq - 0.22, bc + 0.02, 0.87, bq - 0.18);
    });
    await T();
    // the balance in the box: a mover of its own, rebuilt with the two swatches whenever a choice is weighed
    const bal = { m: null, amp: 0, t: 0, ph: 0 };
    const balY = 1.3, balQ = D - 0.42;
    const setBalance = (col) => { if (bal.m) bal.m.hide(true); bal.m = mover(L, [boxP, balY, balQ], (G, Hh) => balance(Hh, boxP, balY, balQ, 0.26, KW.mist, col), { radius: 0.5 }); };
    setBalance(PLATES[hung[(seed >>> 2) % 12]][3].back);
    L.sign({ kind: 'plate', text: 'COLOUR WEIGHS NOTHING', lines: ['re-dye a coat: 0.1', 'a new shirt: 5'] }, boxP, 0.66, D - 0.765, [0, -1], { w: 0.62, h: 0.24 });
    await T();
    T0.lap('dyer');

    // ---------------- the region's piece: common lends plates, loft draws sleeves, shed keeps the loom cards ----------------
    const [pp, pq] = piece;
    if (rg === 'common') {
      // a lending table with boxes of plates mounted on card, the lending book, a board of children's drawings
      L.prop('table', pp, 0, pq, 0, { w: 2.0, d: 0.9, h: 0.76, wood: KW.ash }, {});
      L.prop('chair', pp - 0.5, 0, pq - 0.75, 0, { back: 'slat', wood: KW.ash, seat: shadeHex(lining, 0.9) }, { noSpots: true });
      L.prop('chair', pp + 0.5, 0, pq - 0.75, 0.2, { back: 'slat', wood: KW.ash, seat: KW.pale }, { noSpots: true });
      s.detail(() => {
        for (let k = 0; k < 3; k++) { g.mat('panel', [KW.pale, KW.mist, KW.under][k]); L.box(pp + 0.2 + k * 0.26, 0.76, pq - 0.1, pp + 0.42 + k * 0.26, 0.98, pq + 0.3, { bevel: 0.01 }); for (let j = 0; j < 4; j++) { g.mat('paper', j % 2 ? '#efe5cf' : PLATES[hung[(k * 4 + j) % 12]][3].back); L.box(pp + 0.22 + k * 0.26, 0.98, pq - 0.06 + j * 0.08, pp + 0.4 + k * 0.26, 1.08, pq - 0.05 + j * 0.08); } }
        g.mat('leather', '#5a3a2a'); L.box(pp - 0.8, 0.76, pq - 0.2, pp - 0.3, 0.8, pq + 0.15, { bevel: 0.008 }); g.mat('paper', '#efe5cf'); L.box(pp - 0.78, 0.8, pq - 0.18, pp - 0.32, 0.805, pq + 0.13);
        // the drawings board on an easel, facing the door
        g.mat('wood', KW.ash); L.tube([[pp - 0.3, 0, pq + 0.75], [pp - 0.3, 1.7, pq + 0.6]], 0.02, { segs: 5 }); L.tube([[pp + 0.3, 0, pq + 0.75], [pp + 0.3, 1.7, pq + 0.6]], 0.02, { segs: 5 }); L.tube([[pp, 0, pq + 1.1], [pp, 1.6, pq + 0.66]], 0.02, { segs: 5 });
        g.mat('felt', KW.mist); L.box(pp - 0.45, 0.9, pq + 0.6, pp + 0.45, 1.6, pq + 0.64);
        for (let k = 0; k < 6; k++) { g.mat('paper', [KW.under, '#f3ecd8', KW.goldfinch, '#e8eef4'][k % 4]); const x = pp - 0.36 + (k % 3) * 0.26, y = 1.0 + Math.floor(k / 3) * 0.3; L.box(x, y, pq + 0.585, x + 0.2, y + 0.24, pq + 0.6); g.mat('paint', LININGS[(k + seed) % LININGS.length]); L.box(x + 0.05, y + 0.06, pq + 0.582, x + 0.15, y + 0.15, pq + 0.585); }
      });
    } else if (rg === 'loft') {
      // a drafting table with a sleeve laid out in brown paper, and a sleeve on a form turned to show its lining
      L.prop('table', pp, 0, pq, 0, { w: 2.4, d: 1.2, h: 0.92, wood: KW.ash, legs: 'trestle' }, {});
      L.prop('stool', pp - 0.4, 0, pq - 0.85, 0, { wood: KW.ash }, { noSpots: true });
      s.detail(() => {
        g.mat('paper', '#b8956a'); L.box(pp - 1.05, 0.92, pq - 0.45, pp + 0.75, 0.925, pq + 0.45);
        // the sleeve's outline, wrist narrow and hip wide, in pencil strokes (thin dark boxes)
        g.mat('plain', '#3a3028'); L.box(pp - 0.95, 0.926, pq - 0.06, pp + 0.6, 0.928, pq - 0.05); L.box(pp - 0.95, 0.926, pq + 0.05, pp + 0.6, 0.928, pq + 0.38); L.box(pp + 0.6, 0.926, pq - 0.06, pp + 0.61, 0.928, pq + 0.38);
        g.mat('weave', KW.kingfisher); L.box(pp - 0.9, 0.926, pq - 0.04, pp + 0.55, 0.93, pq + 0.03);
        g.mat('brushed', '#9aa4ae', { rough: -0.3 }); L.box(pp + 0.85, 0.925, pq - 0.3, pp + 1.0, 0.93, pq + 0.1);
        g.mat('wood', KW.ash); L.box(pp + 0.82, 0.92, pq + 0.2, pp + 1.12, 0.94, pq + 0.24);
        // the form: a post on a foot, a crossbar at shoulder height, the sleeve hung from it, grey out and lining in
        const fp = pp + (pp > W / 2 ? -1.75 : 1.75), fq = pq + 0.2;
        g.mat('cast', KW.wingtip); L.cyl(fp, 0, fq, 0.22, 0.04, { segs: 12 }); L.tube([[fp, 0.04, fq], [fp, 1.62, fq]], 0.025, { segs: 6 }); L.tube([[fp - 0.55, 1.6, fq], [fp + 0.55, 1.6, fq]], 0.02, { segs: 6 });
        // a wing-sleeve hung by its wrist edge: wide at the top (wrist to hip), narrowing to the hip; grey out, the
        // lining turned back along one edge and at the cuff
        for (const sd of [-1, 1]) {
          const z = fq + sd * 0.025;
          g.mat('weave', KW.slate); L.box(fp - 0.5, 0.82, Math.min(z, z + sd * 0.01), fp + 0.5, 1.58, Math.max(z, z + sd * 0.01));
          g.mat('weave', KW.kingfisher); L.box(fp + 0.38, 0.82, Math.min(z, z + sd * 0.016), fp + 0.5, 1.58, Math.max(z, z + sd * 0.016)); L.box(fp - 0.5, 1.48, Math.min(z, z + sd * 0.016), fp + 0.5, 1.58, Math.max(z, z + sd * 0.016));
        }
        g.mat('weave', KW.red); L.box(fp - 0.05, 1.3, fq - 0.04, fp + 0.05, 1.42, fq + 0.04);
      });
    } else {
      // the loom card rack: chains of punched cards laced together, hung by plate number, and the card drawers
      s.furniture(() => {
        g.mat('wood', shadeHex(KW.ash, 0.8)); L.box(pp - 1.1, 0, pq - 0.05, pp - 1.04, 2.3, pq + 0.05); L.box(pp + 1.04, 0, pq - 0.05, pp + 1.1, 2.3, pq + 0.05); L.box(pp - 1.1, 2.24, pq - 0.06, pp + 1.1, 2.3, pq + 0.06);
        L.box(pp - 1.25, 0, pq - 0.3, pp - 0.9, 0.04, pq + 0.3); L.box(pp + 0.9, 0, pq - 0.3, pp + 1.25, 0.04, pq + 0.3);
        for (let k = 0; k < 9; k++) { const x = pp - 0.92 + k * 0.23, len = 0.9 + ((k * 7 + seed) % 5) * 0.22; g.mat('paper', k % 2 ? '#d8c8a0' : '#cdbb90'); L.box(x - 0.08, 2.24 - len, pq - 0.012, x + 0.08, 2.22, pq + 0.012); g.mat('paint', KW.wingtip); for (let y = 2.16; y > 2.26 - len; y -= 0.09) L.box(x - 0.05, y, pq - 0.014, x + 0.05, y + 0.006, pq + 0.014); }
        g.mat('panel', KW.ash); L.box(pp - 0.9, 0, pq + 0.4, pp + 0.9, 0.8, pq + 0.9, { bevel: 0.01 });
        g.mat('brushed', '#8a8a86'); for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) L.box(pp - 0.7 + k * 0.45, 0.2 + j * 0.35, pq + 0.385, pp - 0.6 + k * 0.45, 0.24 + j * 0.35, pq + 0.4);
      });
      L.solid(pp - 1.2, 0, pq - 0.3, pp + 1.2, 2.3, pq + 0.9);
    }
    await T();

    // the plate chests: wide shallow drawers of the plates not hung this month, loose plates on top in card sleeves
    const chests = LAY.chests.map((c) => [X(c[0]), c[1], c[2]]);
    s.furniture(() => {
      for (const [cp0, cq0, al] of chests) {
        const hw = 0.85, hd = 0.5, B = (u0, y0, v0, u1, y1, v1) => (al === 'q' ? L.box(cp0 + v0, y0, cq0 + u0, cp0 + v1, y1, cq0 + u1, { bevel: 0.006 }) : L.box(cp0 + u0, y0, cq0 + v0, cp0 + u1, y1, cq0 + v1, { bevel: 0.006 }));
        g.mat('wood', shadeHex(KW.ash, 0.92)); B(-hw, 0.08, -hd, hw, 0.9, hd);
        g.mat('wood', shadeHex(KW.ash, 0.7)); B(-hw + 0.04, 0, -hd + 0.04, hw - 0.04, 0.08, hd - 0.04);
        g.mat('felt', mixHex(lining, KW.slate, 0.5)); B(-hw + 0.04, 0.9, -hd + 0.04, hw - 0.04, 0.91, hd - 0.04);
        g.mat('brushed', '#a8874a', { rough: -0.2 });
        for (let k = 0; k < 6; k++) { const y = 0.16 + k * 0.125; for (const sd of [-1, 1]) for (const u of [-0.45, 0.45]) B(u - 0.07, y, sd * (hd + 0.012) - 0.006, u + 0.07, y + 0.025, sd * (hd + 0.012) + 0.006); }
        for (let k = 0; k < 3; k++) { const pl = PLATES[(seed + k * 9 + Math.round(cq0)) % PLATES.length]; g.mat('paper', '#efe5cf'); B(-0.6 + k * 0.42, 0.91, -0.18 + (k % 2) * 0.06, -0.28 + k * 0.42, 0.915, 0.22 + (k % 2) * 0.06); g.mat('paint', pl[3].back); B(-0.52 + k * 0.42, 0.915, -0.02 + (k % 2) * 0.06, -0.36 + k * 0.42, 0.918, 0.1 + (k % 2) * 0.06); }
      }
    });
    for (const [cp0, cq0, al] of chests) L.solid(cp0 - (al === 'q' ? 0.5 : 0.85), 0, cq0 - (al === 'q' ? 0.85 : 0.5), cp0 + (al === 'q' ? 0.5 : 0.85), 0.92, cq0 + (al === 'q' ? 0.85 : 0.5));
    await T();

    // ---------------- the keeper's desk by the door, the card by the door ----------------
    L.prop('table', desk[0], 0, desk[1], Math.PI, { w: 1.4, d: 0.7, h: 0.76, wood: KW.ash }, {});
    L.prop('chair', desk[0], 0, desk[1] + 0.65, Math.PI, { back: 'hoop', wood: KW.ash, seat: shadeHex(lining, 0.85) }, { noSpots: true });
    s.detail(() => {
      g.mat('leather', '#3a2a22'); L.box(desk[0] - 0.4, 0.76, desk[1] - 0.15, desk[0] + 0.1, 0.8, desk[1] + 0.2, { bevel: 0.008 });
      g.mat('paper', '#efe5cf'); for (let k = 0; k < 4; k++) L.box(desk[0] + 0.2 + k * 0.04, 0.76 + k * 0.004, desk[1] - 0.1, desk[0] + 0.45 + k * 0.04, 0.764 + k * 0.004, desk[1] + 0.12);
      g.mat('weave', lining); L.box(desk[0] - 0.68, 0.0, desk[1] - 0.3, desk[0] - 0.62, 0.74, desk[1] + 0.3);
    });
    const doorP = W / 2 + (desk[0] < W / 2 ? -1.45 : 1.45);
    L.sign({ kind: 'notice', title: 'PATTERN ROOM', lines: [pick(seed, 3, DOOR[rg])] }, doorP, 1.55, 0.36, [0, 1], { w: 0.5, h: 0.62 });
    await T();
    T0.lap('furniture');

    // ---------------- light: the plates washed from the picture rail, the table, the box, the desk; one lamp for the night ----------------
    const lit = state === 'day' || state === 'evening';
    for (const pw of [0.5, W - 0.5]) L.lamp('strip', pw, 2.95, q0 + 0.3, { to: [pw, 2.95, q1 - 0.3], K: 3600, power: 0.9 * pw0, clip, range: 4.5 });
    if (tb.along === 'q') L.lamp('strip', tb.p, H - 0.5, tb.q - tb.len / 2 + 0.4, { to: [tb.p, H - 0.5, tb.q + tb.len / 2 - 0.4], K: 3400, power: 1.0 * pw0, clip, range: 5 });
    else L.lamp('strip', tb.p - tb.len / 2 + 0.4, H - 0.5, tb.q, { to: [tb.p + tb.len / 2 - 0.4, H - 0.5, tb.q], K: 3400, power: 1.0 * pw0, clip, range: 5 });
    L.light({ at: [cp[0], 1.0, cp[1]], color: '#ffe6c0', power: lit ? 0.5 : 0.04, range: 1.6, clip, lamp: true, radius: 0.05 });
    L.light({ at: [boxP, 1.38, D - 0.5], color: '#f4f2ee', power: lit ? 0.7 : 0.03, range: 1.4, clip, lamp: true, radius: 0.1 });
    L.lamp('globe', bc, H, D - 1.2, { drop: 1.0, K: 4200, power: 0.9 * pw0, clip, range: 4.5 });
    L.lamp('globe', desk[0], H, desk[1], { drop: 1.2, K: 3000, power: 0.8 * pw0, clip, range: 4 });
    L.lamp('globe', pp, H, pq, { drop: 1.0, K: 3400, power: 0.8 * pw0, clip, range: 4.5 });
    L.lamp('globe', sc[0], H, D - 1.4, { drop: 0.9, K: 3400, power: 0.7 * pw0, clip, range: 4 });
    // the night lamp by the door stays on when the rest are down
    L.lamp('sconce', W / 2 + (desk[0] < W / 2 ? 1.5 : -1.5), 2.3, 0.36, { face: [0, 1], K: 2700, power: state === 'night' || state === 'shut' ? 0.7 : 0.5, clip, range: 6, lampFlag: false });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#f1f4f8', ground: KW.ash, power: lit ? 0.4 : state === 'shut' ? 0.12 : 0.05 });
    // the chosen plate's lamp: one light and one glowing hood, moved to whichever plate is chosen and lit for the visit
    const hoodAt = (b) => [b.plate[0] + b.n[0] * 0.21, PY + PH / 2 + 0.165, b.plate[2] + b.n[1] * 0.21];
    const glowOf = (b0) => mover(L, hoodAt(b0), (G, Hh) => { const c = hoodAt(b0), a = b0.n[0] !== 0, u = PW / 2 - 0.08; G.mat('diffuser', '#fff1d0', { emissive: 4, lamp: false }); if (a) Hh.box(c[0] - 0.03, c[1] - 0.012, c[2] - u, c[0] + 0.03, c[1] - 0.004, c[2] + u); else Hh.box(c[0] - u, c[1] - 0.012, c[2] - 0.03, c[0] + u, c[1] - 0.004, c[2] + 0.03); }, { radius: 0.6 });
    const glowQ = glowOf(bays[0]), glowP = glowOf(bays[10]);
    const pl0 = L.light({ at: [bays[0].plate[0] + bays[0].n[0] * 0.5, 2.3, bays[0].plate[2]], color: '#fff0d0', power: 1.2, range: 2.6, clip, radius: 0.08 });
    const lightTo = (b) => { const c = L.pt(b.plate[0] + b.n[0] * 0.5, 2.4, b.plate[2] + b.n[1] * 0.5), f = s.frame; pl0.theta = f.theta(c[0]); pl0.rho = f.rho(c[1]); pl0.z = f.zd(c[2]); };
    const showLamp = (b) => {
      for (const gm of [glowQ, glowP]) if (gm) gm.hide(true);
      pl0.on = !!b; if (!b) return;
      lightTo(b); const c = hoodAt(b), gm = b.n[0] !== 0 ? glowQ : glowP; if (gm) { gm.to(c[0], c[1], c[2]); gm.hide(false); }
    };
    const lastNum = game.flags && game.flags[lastKey];
    showLamp(bays.find((b) => b.pl[0] === lastNum) || null);
    await T();
    T0.lap('light');

    // ---------------- people ----------------
    const tags = (t) => ({ tags: ['patternroom', rg].concat(t) });
    if (lit) {
      L.spot('sit', desk[0], 0.46, desk[1] + 0.65, Math.PI, tags(['keeper']));
      L.spot('work', bc, 0, bq - 0.75, 0, tags(['dyer']));
      if (rg === 'shed') L.spot('work', pp, 0, pq - 0.5, 0, tags(['dyer']));
      if (rg === 'loft') L.spot('work', pp - 0.4, 0, pq - 0.85, 0, tags(['cutter']));
      for (const c of chairs.slice(0, state === 'evening' ? 4 : 2)) L.spot('sit', c[0], 0.46, c[1], c[2], tags(['read', 'elder']));
      L.spot('stand', sc[0] - 0.4, 0, D - 1.3, 0, tags(['choose', 'child']));
      L.spot('stand', sc[0] + 0.45, 0, D - 1.45, -0.3, tags(['choose', 'aunt']));
      const looks = state === 'evening' ? 4 : 2;
      for (let k = 0; k < looks; k++) { const b = bays[(k * 5 + seed) % 12]; L.spot('stand', b.stand[0], 0, b.stand[1], b.n[0] > 0 ? -Math.PI / 2 : b.n[0] < 0 ? Math.PI / 2 : 0, tags(['look'])); }
      if (rg === 'common') L.spot('stand', pp, 0, pq - 0.8, 0, tags(['lend', state === 'evening' ? 'family' : 'anyone']));
    }
    // walkways: in at the door, round the room in front of the plates, across the back in front of the bench
    {
      const yb = D - 1.9;
      L.path([[W / 2, -0.7], [W / 2, 0.9], [W / 2, 2.1]], { width: 1.3 });
      L.path([[1.5, 2.1], [W / 2, 2.1], [W - 1.5, 2.1]], { width: 1.1 });
      L.path([[1.5, 2.1], [1.5, yb], [W / 2, yb], [W - 1.5, yb], [W - 1.5, 2.1]], { width: 1.1 });
    }
    await T();
    T0.lap('people');

    // ---------------- choosing: the lamp, two swatches on the balance, level, the chalk ----------------
    let seq = null, turned = 0, asked = 0, kept = 0;
    const say = (gm, who, text, dur) => { if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(who, text, dur || 3); };
    const weigh = (gm, col) => { setBalance(col); bal.t = 0; bal.amp = 0.3; bal.ph = 0; sfx(L, gm, 'clunk', boxP, balY, balQ, { vol: 0.25 }); };
    s.every((dt, gm) => {
      if (bal.m && bal.amp > 0.002) { bal.t += dt; const a = bal.amp * Math.exp(-bal.t / 1.5) * Math.sin(2 * Math.PI * bal.t / 1.25); bal.m.swing('p', a); if (bal.t > 7) { bal.amp = 0; bal.m.swing('p', 0); } }
      if (!seq) return;
      const t0 = seq.t; seq.t += dt; const at = (x) => t0 < x && seq.t >= x;
      const b = seq.b, nm2 = b.pl[1].charAt(0) + b.pl[1].slice(1).toLowerCase();
      if (at(0.01)) { showLamp(b); sfx(L, gm, 'lamp-click', b.plate[0], PY + 0.6, b.plate[2], { vol: 0.5 }); say(gm, firstOf(keeper), 'Plate ' + b.pl[0] + '. ' + nm2 + '. ' + (lit ? 'I will put the lamp on it.' : 'The lamp on it, so you can see.'), 3); }
      if (at(2.2)) { sfx(L, gm, 'scissors', bc, 0.9, bq, { vol: 0.5 }); say(gm, lit ? firstOf(dyer) : firstOf(keeper), 'A swatch of ' + b.pl[4] + ' and one of plain grey. Same cloth, same size. Watch the box.', 3.5); }
      if (at(3.4)) weigh(gm, b.pl[3].back);
      if (at(8.4)) { toast(gm, pick(seed + seq.n, 20, LEVEL)); found(gm, 'colour-weighs-nothing'); }
      if (at(9.6)) {
        const n = bump(gm, tallyKey(b.pl[0])); bump(gm, 'kw.pattern.all'); if (gm.flags) gm.flags[lastKey] = b.pl[0];
        redrawSlate(); sfx(L, gm, 'chalk', sc[0], sc[1], sc[2], { vol: 0.6 }); custom(gm, 'Pattern Book names');
        toast(gm, pick(seed + n, 21, chose(rg, b.pl[1].toLowerCase(), tally(gm, 'kw.pattern.all'))));
      }
      if (seq.t > 11) seq = null;
    });
    const startChoice = (gm, k) => {
      const b = bays[k]; if (!b || seq) return;
      if (away && b.pi === 0) { toast(gm, pick(seed, 22, AWAY)); return; }
      seq = { b, t: 0, n: tally(gm, 'kw.pattern.all') };
    };

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    for (const b of bays) {
      act(b.plate[0] + b.n[0] * 0.55 + (b.n[1] ? 0.2 : 0), PY, b.plate[2] + b.n[1] * 0.55 + (b.n[0] ? 0.2 : 0), 0.95, 'Look at plate ' + b.pl[0], (gm) => {
        sfx(L, gm, 'paper', b.plate[0], PY, b.plate[2], { vol: 0.3 });
        if (away && b.pi === 0) return tell(gm, 'Plate ' + b.pl[0], [pick(seed, 22, AWAY), 'The cloth beside the frame is ' + b.pl[4] + ', hung full length.']);
        if (b.pi === 1) found(gm, 'pattern-book');
        return tell(gm, 'Plate ' + b.pl[0], [b.pl[6], 'Beside it, hung full length: ' + b.pl[4] + ', woven to match.']);
      });
    }
    act(cp[0] - cn[0] * 0.5, 1.0, cp[1] - cn[1] * 0.5, 1.2, () => (state === 'shut' || state === 'night' ? 'Lift the cover on the copy' : 'Turn the plates of the copy'), (gm) => {
      sfx(L, gm, turned ? 'paper' : 'book', cp[0], 0.9, cp[1], { vol: 0.5 }); if (!turned) sfx(L, gm, 'lamp-click', cp[0], 1.1, cp[1], { vol: 0.4 });
      const t = turned++;
      if (t === 0) return tell(gm, 'The copy', flyleaf(made, keeper, (7 + seed % 40) + ' and ' + (113 + seed % 50)));
      if (t % 3 === 2) return toast(gm, pick(seed + t, 4, FLY_MORE));
      const pl = PLATES[(seed + t * 7) % PLATES.length]; if (pl[0] === 112) found(gm, 'pattern-book');
      return toast(gm, turnLine(pl));
    });
    act(boxP, 1.2, D - 1.1, 1.2, 'Look in the matching box', (gm) => {
      found(gm, 'colour-weighs-nothing');
      weigh(gm, PLATES[hung[(seed + kept++) % 12]][3].back);
      return tell(gm, 'The matching box', BOX.concat([pick(seed + kept, 5, BOX_MORE)]));
    });
    act(bc, 1.1, bq - 0.9, 1.4, () => (lit ? 'Ask the dyer' : 'Look at the dyer\'s bench'), (gm) => {
      if (!lit) return toast(gm, pick(seed, 6, DYER_SHUT));
      found(gm, 'colour-weighs-nothing');
      return tell(gm, firstOf(dyer), [DYER[rg][(seed + asked++) % DYER[rg].length]]);
    });
    act(sc[0], 1.2, D - 1.0, 1.3, () => (seq ? 'Watch the box' : 'Choose a first lining'), async (gm) => {
      if (seq) return;
      const opts = bays.filter((b) => !(away && b.pi === 0)).map((b) => ({ label: 'Plate ' + b.pl[0] + ': ' + b.pl[1].charAt(0) + b.pl[1].slice(1).toLowerCase(), sub: b.pl[4], value: 'k' + b.k }));
      const v = await choose(gm, lit ? firstOf(keeper) : 'The slate', pick(seed + tally(gm, 'kw.pattern.all'), 7, PICK_PROMPT), opts.concat([{ label: 'Not yet', value: '' }]));
      if (v) startChoice(gm, Number(String(v).slice(1)));
    });
    act(sc[0] + 0.7, 1.5, D - 0.9, 1.0, 'Read the slate', (gm) => {
      const rows = slateRows(); const line = rows.map((rw) => rw[0] + ' ' + (rw[1] + rw[2]) + (rw[2] ? ' (' + rw[2] + ' in blue, from visitors)' : '')).join(', ');
      return tell(gm, 'The slate', ['Chalked at the top: "' + slateTitle + '." ' + line.charAt(0).toUpperCase() + line.slice(1) + '.', lastName() ? 'At the foot, in blue: "a guest: ' + lastName() + ', held to it for a year."' : 'At the foot, in somebody\'s neat hand: "' + hint + '."']);
    });
    act(pp, 1.0, pq - 0.9, 1.4, rg === 'loft' ? 'Look at the drafting table' : rg === 'shed' ? 'Look at the loom cards' : 'Look at the lending table', (gm) => {
      sfx(L, gm, 'paper', pp, 0.9, pq, { vol: 0.4 });
      return toast(gm, pick(seed + (turned + kept), 8, rg === 'loft' ? DRAFT : rg === 'shed' ? CARDS : LEND));
    });
    act(desk[0], 1.1, desk[1] - 0.6, 1.4, () => (lit ? 'Speak to the keeper' : 'Look at the keeper\'s desk'), (gm) => {
      if (state === 'night') return toast(gm, pick(seed, 9, NIGHT));
      if (!lit) return toast(gm, pick(seed, 10, SHUT));
      return tell(gm, firstOf(keeper), [state === 'evening' ? pick(seed + asked, 11, KEEPER_EVENING) : KEEPER[rg][(seed + asked++) % KEEPER[rg].length]]);
    });
    chests.forEach(([cp0, cq0], i) => act(cp0, 1.0, cq0, 1.3, 'Look in the plate chest', (gm) => { sfx(L, gm, 'paper', cp0, 0.9, cq0, { vol: 0.4 }); toast(gm, pick(seed + i + kept, 12, CHEST)); }));
    act(doorP, 1.4, 0.8, 1.0, 'Read the card by the door', (gm) => toast(gm, '"' + pick(seed, 3, DOOR[rg]) + '"'));

    // sound: the room is quiet and felted; pages turn now and then while it is open
    L.loop('air', W / 2, 2, D / 2, { vol: lit ? 0.06 : 0.03, radius: 18 });
    if (lit) { let next = 6 + r.f(0, 8); s.every((dt, gm) => { next -= dt; if (next < 0) { next = 8 + Math.random() * 14; sfx(L, gm, Math.random() < 0.7 ? 'paper' : 'chalk', cp[0], 0.9, cp[1], { vol: 0.12 }); } }); }
    s.zoneBox({ id: lot.id, place: 'kittiwake-patternroom', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: nm[0].charAt(0) + nm[0].slice(1).toLowerCase(), sub: info.name + ' · ' + (state === 'night' ? 'lamp-night' : state === 'shut' ? 'shut' : 'open till ' + Math.floor(hrs[1]) + (hrs[1] % 1 ? ':30' : ':00')), ambience: 'quiet', reverb: 'felt', cell: info.key, headroom: H - 0.2, env: { autoMax: 1.5, autoKey: 0.15 } });
  } finally { T0.done(); }
});

export const place = { id: 'kittiwake-lots-special-patternroom', name: 'Kittiwake: the pattern room', order: 2, always: true, build() {} };
