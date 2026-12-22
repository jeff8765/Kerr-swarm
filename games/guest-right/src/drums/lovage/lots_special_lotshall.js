// special.lotshall: the Lots Hall, Lovage's evening sales (content/drums/lovage.md, section 5). Seven metres inside.
// The caller's rostrum 1.2 m up against the front wall, the slate board 12 m by 5 m behind it with gilt lot numbers and a
// chalker's ladder on a rail; eight raked rows of benches; a clerks' table each side; a proxy desk by the door; felt three
// layers deep. The sale runs by the clock (a lot every twelve minutes from the hall's hour), so whoever walks in at ten
// finds the lots before chalked as gone; while the player stands in the hall the caller's count is heard, the gong falls,
// the chalk goes up. The wanderer may bid: a dawn plot goes to them at three; anything dearer is contested.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast, choose } from '../../places/lots_market_kit.js';
import { Rng, mixHex } from '../../core/util.js';
import { warm } from '../../world/kit.js';
import { LOT_H } from '../../city/plan.js';
import { LV, pick, someone, firstOf, regionOf, lookNow, hourOf, dayOf, hm, found, custom, bump, flagOf, setFlag, spend, subtitle, mover, scrawlP, cap } from './lots_shops_kit.js';
import { hallFront } from './lots_special_lotshall_front.js';
import { HH, QB, shell, felt, roof, board, rostrum, rake, clerksTable, proxyDesk } from './lots_special_lotshall_parts.js';
import { HALL_NAMES, catalogue, priceText, said, BUYERS, countFor, GONE_TO, boardRead, PLATE, CLERK, CLERK_BUY, CLERK_RULE, PROXY, PARTY, feltRead, SHUT, CHOIR,
  MIDDLING_LINES, WIN_DAWN, winLine, loseLine, SHORT, NOT_NOW, PROXY_LEFT } from './lots_special_lotshall_words.js';

const LOTD = 0.2;          // a lot every twelve minutes of the clock (24 s at the usual day speed)
const SECS = 24;           // the caller's count is written for 24 s a lot

registerLot('special.lotshall', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'lotshall ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = reg === 'middling' ? 'middling' : 'lots', look = lookNow(seed + info.style);
    const h = hourOf(game), day = dayOf(game), dayN = game.clock ? game.clock.day : 1;
    const S = rg === 'middling' ? 19.5 : (seed % 3 === 0 ? 21 : 19), N = 14, END = S + N * LOTD;
    const late = (x) => (x < 6 ? x + 24 : x);                 // the small hours count as the night before
    const hh = late(h);
    const phase = hh >= S && hh < END ? 'sale' : hh >= END && hh < 25 ? 'after' : h >= 15 && h < S ? 'viewing' : h >= 10 && h < 15 ? (day === 'Tuesday' && rg === 'lots' ? 'school' : 'painter') : 'swept';
    const cat = catalogue(seed, rg, info.band, hh > S + 2);
    const wiped = phase === 'swept' || phase === 'painter';
    const nm = pick(seed, 1, HALL_NAMES[rg]);
    const caller = someone(r), chalker = someone(r), clerk = someone(r), proxyClerk = someone(r);
    const fz = look.felt, felt3 = rg === 'middling' ? [LV.celadon, fz[1] || LV.green, mixHex(LV.celadon, LV.ivory, 0.5)] : [fz[seed % fz.length], fz[(seed + 1) % fz.length], fz[(seed + 2) % fz.length]];
    const mainLow = seed % 2 === 0, side = seed % 4 < 2 ? 1 : -1, layout = (seed >>> 3) % 3, mid = W / 2;
    const doors = [[0.7, 2.3], [W - 3.0, 2.3]];
    const c = { floor: look.pal.floor || ['terrazzo', LV.terrazzo], wall: mixHex(look.pal.wall, LV.lime, 0.3), dado: { h: 1.25, mat: 'panel', tint: look.pal.dado }, ceil: mixHex(LV.ink, look.pal.wall, 0.22),
      fin: look.fin, doors, felt: felt3, seed, stepSide: side, ladderAt: mid - 5 + (seed % 5) * 2.4 };
    const saleDay = (phase === 'sale' || phase === 'after') && h < 6 ? dayN - 1 : dayN;
    const key = 'lv.hall.' + info.key, rec = flagOf(game, key), mine = rec && rec.day === saleDay ? rec : null;

    // ---------------- the shell, the felt, the roof ----------------
    T0.lap('start');
    await shell(L, lot, c, T);
    felt(L, c, mid - 6, mid + 6);
    await T();
    roof(L, c);
    await T();
    T0.lap('shell');

    // ---------------- the board, the rostrum and the gong ----------------
    const B = board(L, c, cat);
    await T();
    const R0 = rostrum(L, c);
    await T();
    // the signs on the board: a banner over it and the night's lots in two halves (gilt numbers are drawn beside them)
    const pal = [LV.slate, LV.chalk, LV.gilt];
    L.sign({ kind: 'banner', text: wiped ? 'Tonight at ' + hm(S) : cat.title, palette: [LV.slate, LV.gilt] }, mid, 6.35, QB + 0.003, [0, 1], { w: 6, h: 0.6, board: false, glow: 0.25 });
    if (!wiped) {
      const left = cat.lots.slice(0, 8).map((l) => l.what + '|' + (l.reserve ? 'reserve ' : '') + priceText(l.reserve, l.unit));
      const right = cat.lots.slice(8).map((l) => l.what + '|' + (l.reserve ? 'reserve ' : '') + priceText(l.reserve, l.unit)).concat(cat.sub.split('|'));
      L.sign({ kind: 'board', lines: left, palette: pal }, B.halves[0].sign, B.STOP - B.SH / 2, QB + 0.003, [0, 1], { w: B.SIGNW, h: B.SH, board: false, glow: 0.2 });
      L.sign({ kind: 'board', lines: right, palette: pal }, B.halves[1].sign, B.STOP - B.SH / 2, QB + 0.003, [0, 1], { w: B.SIGNW, h: B.SH, board: false, glow: 0.2 });
    } else {
      // wiped: the grey ghost of last night's chalk
      s.detail(() => { g.mat('plain', mixHex(LV.slate, LV.chalk, 0.22), { rough: 0.4 }); const R = new Rng(seed ^ 77); for (const hf of B.halves) scrawlP(L, R, hf.p0 + 0.5, hf.p0 + 5.5, B.STOP - 0.3, QB, 9, { lh: 0.36, h: 0.06 }); });
    }
    await T();
    T0.lap('board');

    // ---------------- the raked benches ----------------
    const rd = Math.max(1.8, Math.min(2.6, (D - 12 - 2.6) / 8)), q0 = Math.max(9.5, D - 2.6 - 8 * rd);      // a gangway of 2.6 m at the back
    const aisles = layout === 0 ? [[0.45, 1.75], [mid - 0.8, mid + 0.8], [W - 1.75, W - 0.45]] : layout === 1 ? [[0.45, 1.75], [W * 0.3 - 0.7, W * 0.3 + 0.7], [W * 0.7 - 0.7, W * 0.7 + 0.7], [W - 1.75, W - 0.45]] : [[0.45, 1.75], [W * 0.37 - 0.7, W * 0.37 + 0.7], [W * 0.63 - 0.7, W * 0.63 + 0.7], [W - 1.75, W - 0.45]];
    const RK = await rake(L, { q0, rowD: rd, aisles, fan: layout === 1, wood: mixHex(LV.umber, '#a8794f', 0.5), nosing: LV.brass, riser: rg === 'middling' ? LV.celadon : LV.ink, bench: rg === 'middling' ? '#8a6240' : mixHex(LV.ink, LV.umber, 0.5), metal: LV.brass }, T);
    T0.lap('rake');

    // ---------------- the clerks' tables and the proxy desk ----------------
    const tp = Math.min(8.6, mid - 6.2);
    clerksTable(L, mid - tp, 4.4, c); clerksTable(L, mid + tp, 4.4, c);
    const dp = mainLow ? 4.8 : W - 4.8, mainDoor = mainLow ? doors[0] : doors[1], doorMid = mainDoor[0] + mainDoor[1] / 2;
    proxyDesk(L, dp, 1.5, c);
    await T();
    // the plate by the door; the board outside; a coat rail of green clerks' coats by the second door
    const plateP = mainLow ? 3.25 : W - 3.25;
    L.sign({ kind: 'plate', text: 'CLERKS DO NOT BID', lines: ['ask a clerk anything else'] }, plateP, 1.65, 0.36, [0, 1], { w: 0.62, h: 0.26 });
    const obP = mainLow ? mainDoor[0] + mainDoor[1] + 1.25 : mainDoor[0] - 1.25;
    L.sign({ kind: 'board', title: 'Tonight · ' + hm(S), lines: [cat.title.replace('Tonight. ', '').replace(/\.$/, ''), 'lots ' + cat.lots[0].n + ' to ' + cat.lots[N - 1].n + '|' + (phase === 'sale' ? 'selling' : phase === 'after' ? 'all gone' : 'viewing from 15:00'), 'reserve shown|proxies by six', 'clerks do not bid'], palette: [LV.slate, LV.chalk, LV.gilt] }, obP, 1.6, -0.075, [0, -1], { w: 1.5, h: 1.05, glow: 0.5 });
    L.lamp('sconce', obP, 2.45, -0.09, { face: [0, -1], K: 3200, power: 1.1, range: 4, clip: L.clip(0, 0, -4, W, LOT_H + 0.3, 0.3) });
    const FR = hallFront(L, { nm, cat, S, hm, phase, doors, mainLow, seed, ringName: info.ringName || 'One', fin: look.fin, wiped, keep: [obP] });
    {
      const cp = mainLow ? W - 4.4 : 4.4;
      s.furniture(() => { g.mat('cast', LV.brass, { rough: -0.3 }); L.tube([[cp - 0.9, 1.75, 0.62], [cp + 0.9, 1.75, 0.62]], 0.02, { segs: 6 }); for (const pp of [cp - 0.9, cp + 0.9]) L.tube([[pp, 1.75, 0.62], [pp, 1.75, 0.36]], 0.015, { segs: 4 }); });
      s.detail(() => { const n = phase === 'sale' || phase === 'after' ? 6 : 2; for (let k = 0; k < n; k++) { const pp = cp - 0.75 + k * 0.3; g.mat('weave', k === 1 ? LV.ink : LV.green); L.box(pp - 0.12, 0.85 + (k % 2) * 0.05, 0.52, pp + 0.12, 1.72, 0.7, { bevel: 0.03 }); g.mat('cast', LV.brass); L.box(pp - 0.01, 1.3, 0.71, pp + 0.01, 1.32, 0.712); } });
    }
    await T();
    // the viewing tables on the floor before the first row: the night's plans under glass, a lot to a sheet
    const views = [];
    {
      const qa = 7.6, qb = q0 - 1.5;
      if (qb - qa > 1.1) {
        const ps = W > 30 ? [mid - 9.5, mid - 3.4, mid + 3.4, mid + 9.5] : [mid - 3.4, mid + 3.4];
        const qc = (qa + qb) / 2, dq = Math.min(1.3, qb - qa) / 2, wood = mixHex(LV.umber, LV.ink, 0.35), PR = new Rng(seed ^ 0x5151);
        ps.forEach((pc, k) => {
          const li = (k * 3 + (seed % 3)) % N; views.push({ p: pc, q: qc, i: li });
          L.solid(pc - 1.3, 0, qc - dq, pc + 1.3, 0.95, qc + dq);
          s.furniture(() => {
            g.mat('wood', wood); L.box(pc - 1.3, 0.82, qc - dq, pc + 1.3, 0.9, qc + dq, { bevel: 0.015 });
            for (const sp of [-1.2, 1.2]) for (const sq of [-dq + 0.08, dq - 0.08]) L.box(pc + sp - 0.04, 0, qc + sq - 0.04, pc + sp + 0.04, 0.82, qc + sq + 0.04);
            g.mat('paper', LV.paper[k % LV.paper.length] || LV.ivory); L.box(pc - 1.2, 0.9, qc - dq + 0.08, pc + 1.2, 0.905, qc + dq - 0.08, { faces: 'Y' });
          });
          s.detail(() => {
            // the plan drawn on the sheet: a grid of plots or seats, one picked out in vermilion, a lake or a lawn shaded
            const l = cat.lots[li], cols = l.kind === 'seat' || l.kind === 'table' ? 9 : 6, rowsN = 4, cw = 2.2 / cols, ch = (2 * dq - 0.3) / rowsN;
            g.mat('plain', LV.ink, { rough: 0.6 });
            for (let a = 0; a <= cols; a++) L.box(pc - 1.1 + a * cw - 0.01, 0.905, qc - dq + 0.15, pc - 1.1 + a * cw + 0.01, 0.908, qc + dq - 0.15);
            for (let b = 0; b <= rowsN; b++) L.box(pc - 1.1, 0.905, qc - dq + 0.15 + b * ch - 0.01, pc + 1.1, 0.908, qc - dq + 0.15 + b * ch + 0.01);
            g.mat('paint', l.kind === 'dawn' || l.kind === 'plot' ? LV.celadon : LV.lime); const a0 = PR.i(0, cols - 2); L.box(pc - 1.1 + a0 * cw, 0.905, qc - dq + 0.15, pc - 1.1 + (a0 + 2) * cw, 0.907, qc - dq + 0.15 + ch * 2);
            g.mat('paint', LV.vermilion); const a1 = PR.i(0, cols), b1 = PR.i(2, rowsN); L.box(pc - 1.1 + a1 * cw + 0.02, 0.905, qc - dq + 0.15 + b1 * ch + 0.02, pc - 1.1 + (a1 + 1) * cw - 0.02, 0.909, qc - dq + 0.15 + (b1 + 1) * ch - 0.02);
          });
          L.glass(pc - 1.25, 0.92, qc - dq + 0.03, pc + 1.25, 0.925, qc + dq - 0.03, { opacity: 0.08 });
          L.sign({ kind: 'label', text: 'Lot ' + cat.lots[li].n + ' · ' + cat.lots[li].short }, pc, 0.86, qc - dq - 0.004, [0, -1], { w: 1.2, h: 0.12 });
        });
      }
    }
    await T();
    T0.lap('furniture');

    // ---------------- what moves on the board: chalked prices, the brass hand, the wanderer's tag ----------------
    const R2 = new Rng(seed ^ 0x3c3c);
    const sold = B.rows.map((row, i) => mover(L, [row.sold, row.y, QB], (H) => { H.mat('plain', LV.chalk, { rough: 0.4, emissive: 0.08 }); scrawlP(H, R2, row.sold - 0.32, row.sold + 0.3, row.y + 0.06, QB, 2, { lh: 0.11, h: 0.05, ragged: 0.2 }); H.box(row.sold - 0.34, row.y - 0.1, QB, row.sold + 0.32, row.y - 0.088, QB + 0.004); }, { radius: 0.5, hidden: true }));
    const rs = B.rs, hb = (H, p, y, a, b, h2) => { const x0 = p + a * rs, x1 = p + b * rs; H.box(Math.min(x0, x1), y - h2, QB, Math.max(x0, x1), y + h2, QB + 0.03); };
    const hand = mover(L, [B.rows[0].num - 0.62 * rs, B.rows[0].y, QB], (H) => { const p = B.rows[0].num - 0.62 * rs, y = B.rows[0].y; H.mat('cast', LV.brass, { rough: -0.35, emissive: 0.2 }); hb(H, p, y, -0.16, 0.08, 0.025); hb(H, p, y, 0.06, 0.14, 0.06); hb(H, p, y, 0.14, 0.2, 0.02); }, { radius: 0.5, hidden: !(phase === 'sale' || phase === 'viewing') });
    const tag = mover(L, [B.rows[0].sold + 0.2 * rs, B.rows[0].y, QB], (H) => { const p = B.rows[0].sold + 0.2 * rs, y = B.rows[0].y; H.mat('paint', LV.vermilion, { emissive: 0.15 }); H.box(p - 0.07, y - 0.12, QB, p + 0.07, y + 0.02, QB + 0.02); H.mat('cast', LV.gilt); H.box(p - 0.012, y + 0.02, QB, p + 0.012, y + 0.12, QB + 0.015); }, { radius: 0.4, hidden: true });
    const rowAt = (i) => B.rows[Math.max(0, Math.min(N - 1, i))];
    const pointAt = (i) => { if (!hand) return; const rw = rowAt(i); hand.to(rw.num - 0.62 * rs, rw.y, QB); };
    const tagAt = (i) => { if (!tag) return; const rw = rowAt(i); tag.to(rw.sold + 0.2 * rs, rw.y, QB); tag.hide(false); };
    const idxNow = (x) => Math.floor((late(x) - S) / LOTD);
    const startIdx = phase === 'sale' ? Math.max(0, Math.min(N - 1, idxNow(h))) : phase === 'after' ? N : -1;
    // what fell before the player came in: lots before the one on the rostrum (and that one, if past its gone)
    const counts = cat.lots.map((l, i) => countFor(l, seed, i));
    const goneAt = counts.map((cn) => cn.lines.reduce((a, x) => a + x[1], 0));
    let done = 0;
    const markSold = (i) => { if (i >= 0 && i < N && sold[i]) sold[i].hide(false); done = Math.max(done, i + 1); };
    for (let i = 0; i < Math.min(N, startIdx); i++) markSold(i);
    if (phase === 'sale') { const f = ((late(h) - S) / LOTD - startIdx) * SECS; if (f >= goneAt[startIdx]) markSold(startIdx); pointAt(startIdx); }
    else if (phase === 'viewing') pointAt(0);
    if (mine && (phase === 'sale' || phase === 'after') && mine.won && (mine.i < startIdx || phase === 'after')) tagAt(mine.i);
    await T();
    T0.lap('movers');

    // ---------------- the wedding party's paddle, on the second row ----------------
    const party = RK.seats.filter((st) => st.row === 1).slice(2, 7);
    if (party.length && (phase === 'sale' || phase === 'viewing')) {
      const st = party[2];
      s.detail(() => { g.mat('wood', LV.umber); L.tube([[st.p, st.y + 0.02, st.q - 0.25], [st.p + 0.05, st.y + 0.32, st.q - 0.3]], 0.012, { segs: 4 }); g.mat('paint', LV.ivory); L.box(st.p - 0.09, st.y + 0.3, st.q - 0.33, st.p + 0.19, st.y + 0.5, st.q - 0.31); g.mat('paint', LV.vermilion); L.box(st.p, st.y + 0.36, st.q - 0.335, st.p + 0.1, st.y + 0.44, st.q - 0.33); });
    }

    // ---------------- people, by what the hall is doing ----------------
    const tg = (x) => ['lotshall', rg].concat(x || []);
    const seatsBy = (frac) => RK.seats.filter((st, i) => ((i * 2654435761 + seed) >>> 0) % 1000 < frac * 1000);
    if (phase === 'sale') {
      L.spot('perform', mid, R0.top, R0.q1 - 0.95, 0, { tags: tg(['caller']) });
      for (const hf of B.halves) L.spot('work', hf.sold, 0, 1.25, Math.PI, { tags: tg(['chalk']) });
      for (const sg of [-1, 1]) for (const d of [-0.7, 0.7]) L.spot('sit', mid + sg * tp + d, 0.45, 3.68, 0, { tags: tg(['write', 'clerk']) });
      for (const st of seatsBy(rg === 'lots' ? 0.8 : 0.45)) if (party.indexOf(st) < 0) L.spot('sit', st.p, st.y, st.q, st.a, { tags: tg(['bid']) });
      for (const st of party) L.spot('sit', st.p, st.y, st.q, st.a, { tags: tg(['wedding']) });
      for (let k = 0; k < 4; k++) L.spot('queue', dp - 0.95, 0, 2.2 + k * 0.6, Math.PI, { tags: tg(['proxy']) });
      L.spot('counter', dp, 0, 0.95, 0, { tags: tg(['proxy']) });
      for (let k = 0; k < 6; k++) L.spot('stand', 3 + k * (W - 6) / 5, RK.yTop, D - 1.3, Math.PI, { tags: tg(['bid']) });
      for (const v of views.slice(0, 2)) L.spot('browse', v.p + 0.5, 0, v.q - 1.05, 0, { tags: tg(['read']) });
    } else if (phase === 'viewing') {
      for (let k = 0; k < 5; k++) L.spot('browse', mid - 5 + k * 2.5, 0, 5.6 + (k % 2) * 0.7, Math.PI, { tags: tg(['read']) });
      for (const v of views) for (const sp of [-0.7, 0.7]) L.spot('browse', v.p + sp, 0, v.q - 1.05, 0, { tags: tg(['read']) });
      for (let k = 0; k < 4; k++) L.spot('queue', dp - 0.95, 0, 2.2 + k * 0.6, Math.PI, { tags: tg(['proxy']) });
      L.spot('counter', dp, 0, 0.95, 0, { tags: tg(['proxy']) });
      L.spot('stand', mid + side * 5.2, 0, 3.2, Math.PI / 2 * side, { tags: tg(['caller']) });
      for (const st of seatsBy(0.08)) L.spot('sit', st.p, st.y, st.q, st.a, { tags: tg() });
    } else if (phase === 'after') {
      for (const sg of [-1, 1]) for (const d of [-0.7, 0.7]) L.spot('sit', mid + sg * tp + d, 0.45, 3.68, 0, { tags: tg(['write', 'clerk']) });
      for (const hf of B.halves) L.spot('work', hf.sign, 0, 1.25, Math.PI, { tags: tg(['wipe']) });
      for (let k = 0; k < 3; k++) L.spot('chat', doorMid + (mainLow ? 1 : -1) * (1.5 + k * 0.5), 0, 3.0 + (k % 2) * 0.6, k * 2.1, { tags: tg() });
      for (const st of seatsBy(0.04)) L.spot('sit', st.p, st.y, st.q, st.a, { tags: tg() });
    } else if (phase === 'school') {
      L.spot('perform', mid, R0.top, R0.q1 - 0.95, 0, { tags: tg(['caller', 'learn']) });
      L.spot('stand', mid - 1.2, 0, 6.4, Math.PI, { tags: tg(['teach']) });
      for (const st of RK.seats.filter((x) => x.row === 0).slice(4, 9)) L.spot('sit', st.p, st.y, st.q, st.a, { tags: tg(['learn']) });
    } else if (phase === 'painter') {
      L.spot('work', c.ladderAt, 0, 2.2, Math.PI, { tags: tg(['paint']) });
      L.spot('work', mid + 4, 0, 7.5, r.f(0, 6), { tags: tg(['sweep']) });
    } else {
      const k = r.i(2, 6); L.spot('work', mid + r.f(-8, 8), 0.3 * k, q0 + k * rd + 1.0, Math.PI / 2, { tags: tg(['sweep']) });
    }
    for (const sp of FR.spots) L.spot(sp[0], sp[1], sp[2], sp[3], sp[4], { tags: tg(['queue']) });
    // walkways: in at both doors, across the front, up to the foot of every aisle
    {
      const fq = 6.6;
      for (const d of doors) { const dc = d[0] + d[1] / 2; L.path([[dc, -0.7], [dc, 1.2], [dc, fq]], { width: 1.4 }); }
      L.path([[doors[0][0] + doors[0][1] / 2, fq], [mid, fq], [doors[1][0] + doors[1][1] / 2, fq]], { width: 1.4 });
      for (const a of aisles) { const pc = (a[0] + a[1]) / 2; if (pc > 3.2 && pc < W - 3.2) L.path([[pc, fq], [pc, q0 - 0.3]], { width: 1.1 }); }
    }
    await T();
    T0.lap('people');

    // ---------------- light: the board lit hard from above, strips over the rows, the desk, the rostrum ----------------
    const lit = phase === 'sale' ? 1 : phase === 'viewing' || phase === 'after' ? 0.7 : phase === 'school' || phase === 'painter' ? 0.45 : 0.15;
    const clip = L.clip(0, -0.3, 0.3, W, HH + 0.1, D);
    const K = rg === 'middling' ? 3500 : 3200;
    for (const pp of [mid - 4.5, mid - 1.5, mid + 1.5, mid + 4.5]) if (lit > 0.3 || pp === mid - 1.5) L.lamp('spot', pp, HH - 0.42, 5.4, { dir: [0, -0.5, -1], cone: [36, 18], K, power: 2.6 * Math.max(lit, 0.35), clip, range: 9.5 });
    for (const f of [0.3, 0.6, 0.9]) { const q = q0 + 8 * rd * f; L.lamp('strip', 2.2, HH - 1.15, q, { to: [W - 2.2, HH - 1.15, q], K: K - 200, power: 1.5 * lit + 0.1, clip, range: 10 }); }
    for (const f of [0.3, 0.7]) L.lamp('globe', W * f, HH - 0.42, D - 2.4, { drop: 1.3, K: 2900, power: 1.0 * lit + 0.15, clip, range: 8 });
    L.lamp('globe', mid, HH - 0.42, 2.0, { drop: 2.6, K: 3000, power: phase === 'sale' || phase === 'school' ? 1.3 : 0.5, clip, range: 6 });
    L.lamp('globe', dp, HH - 0.42, 1.6, { drop: 4.1, K: 2900, power: phase === 'swept' ? 0.3 : 0.9, clip, range: 5 });
    if (phase === 'sale' || phase === 'after') for (const sg of [-1, 1]) L.light({ at: [mid + sg * tp, 1.05, 4.5], color: warm(2800), power: 0.8, range: 3.5, clip });
    L.glowBox(0, 0, 0.3, W, HH, D, { sky: rg === 'middling' ? '#fff6e6' : '#f4ead4', ground: mixHex(LV.umber, '#a8794f', 0.5), power: 0.1 + 0.3 * lit });
    await T();
    T0.lap('light');

    // ---------------- the sale: the caller's count, the gong, the chalk, by the clock ----------------
    const callerName = firstOf(caller), dawnI = cat.lots.findIndex((l) => l.kind === 'dawn');
    const inHall = (gm) => { const pl = gm.player; if (!pl || pl.frame !== s.frame) return false; const x = pl.pos.x, z = pl.pos.z; return x >= lot.x0 - 0.5 && x <= lot.x1 + 0.5 && z >= lot.z0 - 0.5 && z <= lot.z1 + 0.5; };
    let off = 0, curI = startIdx, lineK = -1;
    const posNow = () => (late(hourOf(game)) - S) / LOTD + off;
    const fall = (gm, i, who) => {
      markSold(i);
      if (!inHall(gm)) return;
      subtitle(gm, callerName, GONE_TO(who), 2.8);
      L.sfx(gm, 'gong', R0.gp, 1.2, R0.gq, { vol: 0.75 });
      if (((seed + i * 7) % 10) < 6) L.sfx(gm, 'applause', mid, 1.8, q0 + 4 * rd, { vol: 0.45 });
      L.sfx(gm, 'chalk', rowAt(i).sold, rowAt(i).y, 0.8, { vol: 0.5 });
    };
    // a proxy left at the desk earlier today: when its lot falls, it wins or it does not (by the block's own bidders)
    const settleProxy = (gm, i) => {
      const pr = flagOf(gm, key); if (!pr || pr.day !== saleDay || pr.kind !== 'proxy' || pr.settled || pr.i !== i) return;
      pr.settled = true; pr.won = cat.lots[i].hammer <= pr.price;
      if (pr.won) { tagAt(i); toast(gm, 'Lot ' + cat.lots[i].n + ' fell to the proxy desk at ' + said(pr.price) + ': your proxy. A dawn plot is yours.', 'gain'); bump(gm, 'lv.hall.won'); }
      else { if (gm.wallet && gm.wallet.earn) gm.wallet.earn(pr.price, 'Proxy returned, lot ' + cat.lots[i].n); toast(gm, 'Lot ' + cat.lots[i].n + ' went at ' + said(cat.lots[i].hammer) + ', past your proxy. The desk returns your ' + said(pr.price) + ' kays.'); }
      setFlag(gm, key, pr);
    };
    if (mine && mine.kind === 'proxy' && !mine.settled && (startIdx > mine.i || (phase === 'after'))) settleProxy(game, mine.i);
    else if (mine && mine.kind === 'proxy' && mine.settled && mine.won && startIdx > mine.i) tagAt(mine.i);
    s.every((dt, gm) => {
      if (phase !== 'sale') return;                 // a rebuild of the block brings the next phase
      const pos = posNow(); if (pos < 0) return;
      const i = Math.floor(pos);
      if (i >= N) { for (let k = done; k < N; k++) { markSold(k); settleProxy(gm, k); } return; }
      if (i !== curI) { for (let k = Math.max(0, curI); k < i; k++) if (k >= done) { markSold(k); settleProxy(gm, k); } curI = i; lineK = -1; pointAt(i); }
      const cn = counts[i], f = (pos - i) * SECS;
      let t = 0, k = 0; for (; k < cn.lines.length; k++) { if (f < t + cn.lines[k][1]) break; t += cn.lines[k][1]; }
      if (k < cn.lines.length && k !== lineK && done <= i) { lineK = k; if (cn.lines[k][0] !== '...' && inHall(gm)) subtitle(gm, callerName, cn.lines[k][0], cn.lines[k][1] + 0.3); }
      if (f >= goneAt[i] && done <= i) { fall(gm, i, pick(seed + i, 20, BUYERS)); settleProxy(gm, i); }
    });
    // move the sale on to the start of the next lot (after the wanderer's bid has settled this one)
    const nextLot = (i) => { off += (i + 1) - posNow(); curI = i + 1; lineK = -1; pointAt(i + 1); };

    // ---------------- things to do ----------------
    const nmTitle = nm[0].charAt(0) + nm[0].slice(1).toLowerCase();
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    const nowI = () => Math.max(0, Math.min(N - 1, Math.floor(posNow())));
    act(mid, 1.6, 5.4, 3.0, 'Read the board', (gm) => {
      custom(gm, 'Bid jointly');
      if (wiped) return tell(gm, 'The board', [phase === 'painter' ? pick(seed, 40, SHUT.painter) : pick(seed, 41, SHUT.swept), 'Chalked small in the corner: "Tonight at ' + hm(S) + '. ' + cat.title.replace('Tonight. ', '') + ' Proxies by six."']);
      return tell(gm, 'The board', boardRead(cat, phase === 'sale' ? nowI() : phase === 'viewing' ? 0 : -1, done));
    });
    const PLAN = { dawn: 'The plot is a square of the Lawn drawn to scale, the dawn hour shaded in celadon. A pencil note: "dew till seven, bring a mat".', plot: 'Squares of the Lawn drawn to scale, one picked out in vermilion. The rest are already let for the week.',
      seat: 'A seating chart of the Hollow\'s rail, each seat a numbered square. The lot is the red one, with the sunline over the water behind it.', rail: 'The rail along the lake, measured in metres, one length marked in red ink.', table: 'A plan of the long tables by the water, place settings drawn as dots.',
      room: 'A floor plan: the room, its window, the stair to it. The lease is for life, renewable, and the plan has been initialled by three clerks.', bench: 'A bench by the path, drawn twice: by day, and with the lamps.', flat: 'A floor plan with the light marked in yellow wash where the sunline reaches it.' };
    for (const v of views) act(v.p, 1.1, v.q, 1.6, 'Look at the plan of lot ' + cat.lots[v.i].n, (gm) => { const l = cat.lots[v.i]; return tell(gm, 'Lot ' + l.n, [l.what + '.', PLAN[l.kind] || PLAN.plot, l.reserve ? 'Reserve ' + priceText(l.reserve, l.unit) + '. Last time a lot like it went for ' + priceText(l.hammer, l.unit) + '.' : 'No reserve.']); });
    act(mid, 1.4, q0 - 1.3, 2.4, () => (phase === 'sale' ? 'Watch a lot fall' : 'Look round the hall'), (gm) => {
      if (phase === 'sale') {
        const pos = posNow(), i = Math.floor(pos);
        if (i < 0 || i >= N || done > i) return toast(gm, 'The chalker is still writing. The next lot is a breath away.');
        const tGo = goneAt[i] - 4.1, f = (pos - i) * SECS; if (f < tGo) { off += (tGo - f) / SECS; lineK = -1; }
        return toast(gm, 'Lot ' + cat.lots[i].n + ', ' + cat.lots[i].short + '. The room goes quiet for the going.');
      }
      const lines = phase === 'after' ? [pick(seed, 42, SHUT.after)] : phase === 'viewing' ? [pick(seed, 43, SHUT.viewing)] : phase === 'school' ? [pick(seed, 44, SHUT.school), pick(seed + 1, 45, SHUT.school)] : phase === 'painter' ? [pick(seed, 46, SHUT.painter)] : [pick(seed, 47, SHUT.swept)];
      if (rg === 'middling') lines.push(pick(seed, 48, MIDDLING_LINES));
      if (day === 'Thursday') lines.push(CHOIR);
      lines.push('The sale here is at ' + hm(S) + ', a lot every twelve minutes: fourteen tonight, lots ' + cat.lots[0].n + ' to ' + cat.lots[N - 1].n + '.');
      return tell(gm, nmTitle, lines);
    });
    // bidding, from the back: a dawn plot is the wanderer's at three; dearer lots are contested by the room
    const bid = async (gm) => {
      if (phase !== 'sale') return tell(gm, nmTitle, phase === 'after' ? [pick(seed, 49, SHUT.after)] : [pick(seed, 50, NOT_NOW), 'Tonight at ' + hm(S) + '.' + (dawnI >= 0 ? ' The dawn plot is lot ' + cat.lots[dawnI].n + '.' : '')]);
      const pos0 = posNow(), i = Math.floor(pos0);
      if (i < 0 || i >= N) return null;
      const l = cat.lots[i];
      if (done > i) return toast(gm, 'Lot ' + l.n + ' has gone. The chalker is writing it up.');
      const cur = flagOf(gm, key);
      if (cur && cur.day === saleDay && cur.won) return tell(gm, callerName, ['One lot a night to the wanderer is plenty, the clerks say. Let the room have the rest.']);
      if (['dawn', 'plot', 'seat', 'table'].indexOf(l.kind) < 0) return tell(gm, callerName, ['Lot ' + l.n + ' is ' + l.short + ', let for life or for a year. A wanderer may bid on an hour, a seat or a table. Wait for the plots.']);
      const step = 1, hold = () => { off = pos0 - (late(hourOf(gm)) - S) / LOTD; };
      let offer = l.reserve || 1, bids = 0, rival = null;
      for (let round = 0; round < 10; round++) {
        const ch = await choose(gm, callerName, 'Lot ' + l.n + ', ' + l.short + '. ' + (rival ? cap(said(offer - step)) + ', ' + rival + '. Against you.' : 'Reserve ' + priceText(l.reserve) + '. Who will give me ' + said(offer) + '.'), [{ label: 'Raise your hand: ' + said(offer), value: 1, cost: offer }, { label: 'Keep your hands still', value: 0 }]);
        hold();
        if (ch !== 1) break;
        bids++;
        if (offer >= l.hammer) {
          if (!spend(gm, offer, 'Lot ' + l.n + ', ' + l.short)) { await tell(gm, callerName, [SHORT]); fall(gm, i, 'the wedding party'); nextLot(i); return null; }
          await tell(gm, callerName, [l.kind === 'dawn' && offer === 3 ? pick(seed + i, 31, WIN_DAWN) : winLine(offer)]);
          fall(gm, i, 'the wanderer at the back'); tagAt(i);
          setFlag(gm, key, { day: saleDay, i, price: offer, kind: 'bid', won: true });
          const n = bump(gm, 'lv.hall.won');
          toast(gm, 'Lot ' + l.n + ', ' + l.short + ': yours for ' + said(offer) + ' kays. The slip goes to the Guest Rooms. Lots of yours at Lovage\'s sales: ' + n + '.', 'gain');
          if (l.kind === 'dawn' || l.kind === 'plot') custom(gm, 'An hour for a present');
          nextLot(i); return null;
        }
        rival = pick(seed + i * 3 + round, 52, ['the wedding party', 'the proxy desk', 'the lady with the hat', 'row two', 'the Rota block, as one', 'the elder by the door', 'the green scarf']);
        offer += 2 * step;
        if (offer - step > l.hammer) { offer -= step; rival = null; }
      }
      if (bids) { const who = rival || pick(seed + i, 20, BUYERS); await tell(gm, callerName, [loseLine(rival ? offer - step : l.hammer, who)]); fall(gm, i, who); nextLot(i); }
      return null;
    };
    for (const f of [0.22, 0.5, 0.78]) act(W * f, RK.yTop + 1.2, D - 1.6, 3.2, () => (phase === 'sale' ? 'Bid on lot ' + cat.lots[nowI()].n : 'Stand at the back'), bid);
    act(plateP, 1.5, 1.0, 1.4, 'Read the plate by the door', (gm) => { custom(gm, 'The Clerks\' Rule'); toast(gm, PLATE + ' ' + CLERK_RULE); });
    act(mid - tp, 1.2, 3.2, 1.8, 'Ask a clerk', async (gm) => {
      if (!(phase === 'sale' || phase === 'after' || phase === 'viewing')) return tell(gm, 'The clerks\' table', ['The table is bare but for a spike file and two green lamps. The clerks come at ' + hm(S - 3) + ' and leave with the slips for the Clearing.']);
      const ch = await choose(gm, firstOf(clerk), pick(seed, 53, CLERK), [{ label: 'How is a sale checked', value: 1 }, { label: 'What would you buy', value: 2 }, { label: 'Thank you', value: 0 }]);
      if (ch === 1) return tell(gm, firstOf(clerk), [CLERK[0], CLERK[1]]);
      if (ch === 2) { found(gm, 'clerk-rule'); custom(gm, 'The Clerks\' Rule'); return tell(gm, firstOf(clerk), [pick(seed, 54, CLERK_BUY), CLERK_RULE]); }
      return null;
    });
    act(dp, 1.2, 2.4, 1.8, 'Ask at the proxy desk', async (gm) => {
      const pr = flagOf(gm, key), today = pr && pr.day === saleDay;
      if (phase === 'sale' || phase === 'after' || dawnI < 0 || today) return tell(gm, firstOf(proxyClerk), [pick(seed, 55, PROXY)].concat(today && pr.kind === 'proxy' ? ['Your slip is in the box: lot ' + cat.lots[pr.i].n + ', dawn, to ' + said(pr.price) + (pr.settled ? (pr.won ? '. It won.' : '. It was outbid, and returned.') : '.')] : []));
      const ch = await choose(gm, firstOf(proxyClerk), pick(seed, 56, PROXY), [{ label: 'Leave a proxy: lot ' + cat.lots[dawnI].n + ', dawn, to three', value: 1, cost: 3 }, { label: 'Not tonight', value: 0 }]);
      if (ch !== 1) return null;
      if (!spend(gm, 3, 'Proxy, lot ' + cat.lots[dawnI].n)) return tell(gm, firstOf(proxyClerk), ['Three kays held against the slip, returned if it fails. Come back when your purse is up to it.']);
      setFlag(gm, key, { day: saleDay, i: dawnI, price: 3, kind: 'proxy', won: false, settled: false });
      L.sfx(gm, 'paper', dp, 1.1, 1.5, { vol: 0.5 });
      return tell(gm, firstOf(proxyClerk), [PROXY_LEFT(cat.lots[dawnI].n, 3), 'Three kays held against it, returned if it fails. It falls at about ' + hm(S + dawnI * LOTD + 0.15) + '.']);
    });
    if (party.length && (phase === 'sale' || phase === 'viewing')) act(party[2].p, party[2].y + 0.7, party[2].q - 1.0, 1.8, 'Listen to the wedding party', (gm) => { custom(gm, 'Bid jointly'); return tell(gm, 'The wedding party', [pick(seed, 57, PARTY), pick(seed + 5, 58, PARTY)]); });
    act(mainLow ? W - 0.8 : 0.8, 1.6, 6.2, 1.5, 'Feel the felt', (gm) => tell(gm, 'The felt', feltRead(Math.max(W, D))));
    {
      const back = RK.seats.filter((st) => st.row === 7), st = back[Math.floor(back.length * (0.3 + (seed % 5) * 0.1))] || back[0];
      if (st) act(st.p, st.y + 0.3, st.q - 0.6, 1.3, 'Take a seat on the back row', (gm) => { if (gm.player && gm.player.sit) { const c2 = L.P(st.p, st.q); gm.player.sit({ x: c2[0], y: st.y - 0.46, z: c2[1], yaw: L.pyaw(st.a) }); } });
    }

    L.loop(phase === 'sale' ? 'murmur' : 'air', mid, 2.2, q0 + 4 * rd, { vol: phase === 'sale' ? 0.42 : phase === 'viewing' || phase === 'after' ? 0.2 : 0.07, radius: 30, param: phase === 'sale' ? 0.7 : 0.3 });
    const subTxt = phase === 'sale' ? 'the sale, ' + hm(S) + ' to ' + hm(END) : phase === 'viewing' ? 'viewing · the sale at ' + hm(S) : phase === 'after' ? 'the sale is over' : phase === 'school' ? 'callers\' school' : 'shut · the sale at ' + hm(S);
    s.zoneBox({ id: lot.id, place: 'lovage-lotshall', box: [lot.x0, -0.5, lot.z0, lot.x1, HH, lot.z1], name: nmTitle, sub: info.name + ' · ' + subTxt, ambience: phase === 'sale' ? 'hall' : 'quiet', reverb: 'felt', cell: info.key, headroom: HH - 0.4 });
    lot.lovage = { phase, start: S, lots: cat.lots.length, layout };
  } finally { T0.done(); }
});

export const place = { id: 'lovage-lots-special-lotshall', name: 'Lovage: the Lots Hall', order: 2, always: true, build() {} };
