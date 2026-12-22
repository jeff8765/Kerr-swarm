// room.meter: the Meter Room (content/drums/lovage.md, section 5). The block's light office: a counter, a wall board of
// the block's homes by deck with a brass pin for each household that has pooled, a lux meter on a cord for lending,
// a slate of what the pooled light is buying this year. The clerk will show the lux meter under the counter lamp,
// turning it down from what this block's homes are lit to toward two hundred, and the reading differs by block and hour.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast, choose } from '../../places/lots_market_kit.js';
import { local as roomLocal, shell } from '../../places/lots_rooms_kit.js';
import { warm } from '../../world/kit.js';
import { Rng, mixHex } from '../../core/util.js';
import { LV, pick, someone, firstOf, regionOf, within, hourOf, hm, n0, custom, flagOf, setFlag, mover } from './lots_shops_kit.js';
import { wallFrame, wallSlate, cardWall } from './lots_shops_parts.js';
import { STYLE } from './lots_shops_hours.js';
import { METER_OPEN, POOL_SHARE, LUX_HOME, TOWARD, TREES, CLERK_LINES, LUX_LINE, RESIDENT, SLATE_TITLE, SHUT_LINES, POOL_LINES, DIMS_VOTE, WINDOW_CARD, LAMP_TAGS } from './lots_rooms_words.js';

const uAt = (F, p, q) => (p - F.base[0]) * F.along[0] + (q - F.base[1]) * F.along[1];

registerLot('room.meter', async (s, lot, plan, game, tick) => {
  const T0 = meter(s, game, 'meter ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const info = plan.info, reg = regionOf(info), st = STYLE[reg] || STYLE.middling, seed = lot.seed >>> 0, r = new Rng(seed ^ 0x3e3e);
    const RL = roomLocal(s, lot, T), L = local(s, lot), g = s.g, W = L.W, D = L.D, H = 3.0;
    const h = hourOf(game), hrs = METER_OPEN[reg] || METER_OPEN.middling, open = within(h, hrs[0], hrs[1] % 24);
    const v = seed % 3, left = ((seed >>> 3) & 1) === 1, dp = left ? 1.4 : W - 1.4, sd = left ? 1 : -1;
    const clerk = someone(r), cn = firstOf(clerk), K = reg === 'dims' ? 2700 : st.K;
    // the block's figures: households of 2.22, rounded to tens; the region's share pooling; a pin a hole on the board
    const households = Math.max(200, Math.round((info.people || 3000) / 2.22 / 10) * 10), share = POOL_SHARE[reg] || 0.385;
    const pk = 'lv.meter.' + info.key, mine = !!flagOf(game, pk);
    const pooled = Math.round(households * share / 10) * 10 + (mine ? 1 : 0);
    const kaysDay = Math.round(pooled * 2.22 * 0.24);
    const toward = [TOWARD[0], TOWARD[1 + (seed % (TOWARD.length - 1))]], tree = TREES[seed % TREES.length];
    if (reg === 'dims' && toward[1] === TOWARD[3]) toward[1] = TOWARD[1];
    const clip = await shell(RL, info, { H, floor: st.floor, ceil: ['paint', mixHex(st.wall, '#ffffff', 0.4)], wall: { tint: st.wall, mat: 'plaster', dado: st.dado, skirt: LV.ink },
      glow: { sky: reg === 'dims' ? '#f6e2c0' : '#fff4e0', ground: st.floor[1], power: open ? (reg === 'dims' ? 0.26 : 0.36) : 0.1 },
      front: { style: 'house', door: { p: dp, w: 1.2 }, windows: [{ p: left ? 2.6 : 1.0, w: Math.min(3.4, W - 4.6) }], sign: { palette: [st.frame, LV.ivory, LV.gilt], w: Math.min(2.8, W - 1.6) }, doorTint: st.frame } });
    T0.lap('shell');

    // ---------------- the layout by seed: counter across the front third, along a side, or at the back ----------------
    const back = wallFrame(L, 'back'), lo = wallFrame(L, 'lo'), hi = wallFrame(L, 'hi'), far = left ? hi : lo, near = left ? lo : hi;
    let ctr, clerkAt, custAt, boardF, boardU, slateF, slateU, dialF, dialU;
    if (v === 0) { ctr = { p: W / 2 + sd * 0.4, q: 3.4, w: Math.min(3.2, W - 4), a: 0 }; clerkAt = [ctr.p, 4.1, Math.PI]; custAt = [ctr.p - 0.6, 2.6, 0]; boardF = back; boardU = 0; slateF = far; slateU = uAt(far, far.base[0], D * 0.4); dialF = near; dialU = uAt(near, near.base[0], D * 0.68); }
    else if (v === 1) { const cp = left ? W - 1.3 : 1.3; ctr = { p: cp, q: D * 0.5, w: Math.min(3.0, D - 4), a: left ? -Math.PI / 2 : Math.PI / 2, along: true }; clerkAt = [left ? W - 0.6 : 0.6, D * 0.5, left ? -Math.PI / 2 : Math.PI / 2]; custAt = [left ? W - 2.3 : 2.3, D * 0.5 - 0.5, left ? Math.PI / 2 : -Math.PI / 2]; boardF = near; boardU = uAt(near, near.base[0], D * 0.55); slateF = back; slateU = uAt(back, left ? W * 0.32 : W * 0.68, D); dialF = back; dialU = uAt(back, left ? W * 0.72 : W * 0.28, D); }
    else { ctr = { p: W / 2, q: D - 2.0, w: Math.min(3.4, W - 4), a: 0 }; clerkAt = [W / 2, D - 1.3, Math.PI]; custAt = [W / 2 + 0.7, D - 2.8, 0]; boardF = far; boardU = uAt(far, far.base[0], D * 0.45); slateF = near; slateU = uAt(near, near.base[0], D * 0.5); dialF = back; dialU = 0; }
    L.prop('counter', ctr.p, 0, ctr.q, ctr.a, { w: ctr.w, d: 0.62, h: 0.98, body: st.body, top: mixHex(LV.umber, LV.ivory, 0.25) }, { noSpots: true });
    // the stamp, the readings ledger and a pin tray on the counter (in the counter's own frame: u along it, toward the customer is -n)
    const cAlong = ctr.along ? [0, 1] : [1, 0], cOut = ctr.along ? [left ? -1 : 1, 0] : [0, -1];
    const cpt = (u, n) => [ctr.p + cAlong[0] * u + cOut[0] * n, ctr.q + cAlong[1] * u + cOut[1] * n];
    const cbox = (u0, y0, n0b, u1, y1, n1) => { const a = cpt(u0, n0b), b = cpt(u1, n1); L.box(Math.min(a[0], b[0]), y0, Math.min(a[1], b[1]), Math.max(a[0], b[0]), y1, Math.max(a[1], b[1])); };
    s.detail(() => {
      g.mat('leather', LV.green); cbox(-ctr.w / 2 + 0.2, 0.98, -0.2, -ctr.w / 2 + 0.75, 1.0, 0.18);
      g.mat('paper', LV.paper[0]); cbox(-ctr.w / 2 + 0.23, 1.0, -0.18, -ctr.w / 2 + 0.72, 1.008, 0.16);
      g.mat('wood', LV.umber); cbox(0.1, 0.98, -0.1, 0.36, 1.02, 0.1); g.mat('cast', LV.brass); for (let k = 0; k < 9; k++) cbox(0.13 + (k % 3) * 0.08, 1.02, -0.07 + Math.floor(k / 3) * 0.07, 0.15 + (k % 3) * 0.08, 1.05, -0.05 + Math.floor(k / 3) * 0.07);
      g.mat('wood', LV.ink); cbox(0.55, 0.98, -0.05, 0.65, 1.1, 0.05); g.mat('cast', LV.vermilion); cbox(0.53, 1.1, -0.07, 0.67, 1.12, 0.07);
    });
    await T();

    // ---------------- the lux meter on its cord, its reel on the wall, the pointer that slides along its scale ----------------
    const lm = cpt(ctr.w / 2 - 0.45, -0.05), sc0 = cpt(ctr.w / 2 - 0.62, -0.13), sc1 = cpt(ctr.w / 2 - 0.28, -0.13);
    s.detail(() => {
      g.mat('paint', LV.ivory); cbox(ctr.w / 2 - 0.66, 0.98, -0.16, ctr.w / 2 - 0.24, 1.07, 0.06);
      g.mat('paint', LV.ink); for (let k = 0; k <= 8; k++) { const u = ctr.w / 2 - 0.62 + k * 0.0425; cbox(u - 0.002, 1.07, -0.13, u + 0.002, 1.072 + (k % 2 ? 0 : 0.002), -0.08); }
      g.mat('paint', LV.vermilion); cbox(ctr.w / 2 - 0.62 + 4 * 0.0425 - 0.004, 1.07, -0.075, ctr.w / 2 - 0.62 + 4 * 0.0425 + 0.004, 1.074, -0.06);
      g.mat('diffuser', '#f4f4ee', { emissive: 0.2 }); L.cyl(lm[0], 1.07, lm[1] + cOut[1] * 0.0, 0.03, 0.012, { segs: 12 });
      g.mat('weave', LV.ink); L.tube([[lm[0], 1.0, lm[1]], [lm[0] + cOut[0] * -0.25, 0.7, lm[1] + cOut[1] * -0.25], [lm[0] + cOut[0] * -0.35, 1.6, lm[1] + cOut[1] * -0.35]], 0.006, { segs: 4 });
      g.mat('cast', LV.brass); L.cyl(lm[0] + cOut[0] * -0.35, 1.6, lm[1] + cOut[1] * -0.35, 0.06, 0.05, { segs: 10 });
    });
    const luxNow = (hh) => Math.round((within(hh, 23, 6) ? 120 : LUX_HOME[reg] || 290) * (within(hh, 20, 23) ? 0.92 : 1));
    const lxP = (lux) => Math.max(0, Math.min(1, lux / 400));
    const ptr = mover(L, [sc0[0], 1.072, sc0[1]], (Hm) => { Hm.mat('cast', LV.vermilion, { emissive: 0.3 }); const a = cpt(ctr.w / 2 - 0.62 - 0.003, -0.135), b = cpt(ctr.w / 2 - 0.62 + 0.003, -0.075); Hm.box(Math.min(a[0], b[0]), 1.072, Math.min(a[1], b[1]), Math.max(a[0], b[0]), 1.082, Math.max(a[1], b[1])); }, { radius: 0.3 });
    const ptrAt = (lux) => { if (!ptr) return; const f = lxP(lux); ptr.to(sc0[0] + (sc1[0] - sc0[0]) * f, 1.072, sc0[1] + (sc1[1] - sc0[1]) * f); };
    ptrAt(open ? luxNow(h) : 0);
    T0.lap('counter');

    // ---------------- the board of homes by deck: a row a deck and one for guest rooms, a brass pin a pooling home ----------------
    const nd = Math.max(2, Math.min(7, (info.d1 || 5) - (info.d0 || 1) + 1)), d0 = info.d0 || 1, R = new Rng(seed ^ 0x5a5a);
    const rows = []; let left2 = pooled - (mine ? 1 : 0);
    for (let k = 0; k < nd; k++) { const n = k === nd - 1 ? left2 : Math.round((pooled - (mine ? 1 : 0)) / nd * R.f(0.7, 1.3)); rows.push(Math.max(0, Math.min(left2, n))); left2 -= rows[k]; }
    const bw = Math.min(3.4, boardF.len - 2.6), bh = 1.6, byc = 1.72;
    const blines = rows.map((n, k) => 'deck ' + (d0 + k) + '|' + n).concat(['guest rooms|' + (mine ? 1 : 0)]);
    const BS = wallSlate(L, boardF, boardU, byc, bw, bh, blines, { slate: '#b89a6a', frame: LV.umber, palette: ['#cdb486', LV.ink, LV.green], glow: 0.05 });
    const cols = Math.max(10, Math.round(bw * 0.5 / 0.05)), hu0 = boardU - bw / 2 + bw * 0.31, hstep = (bw * 0.5) / cols;      // between the deck names and the counts
    s.detail(() => {
      for (let k = 0; k < nd; k++) {
        const y = BS.lineY(k), fill = Math.round(cols * Math.min(1, share * R.f(0.75, 1.25)));
        g.mat('plain', mixHex(LV.ink, '#cdb486', 0.3)); for (let c = fill; c < cols; c++) boardF.box(hu0 + c * hstep - 0.006, y - 0.006, 0.033, hu0 + c * hstep + 0.006, y + 0.006, 0.036);
        g.mat('cast', LV.brass, { rough: -0.35 }); for (let c = 0; c < fill; c++) boardF.box(hu0 + c * hstep - 0.009, y - 0.009, 0.033, hu0 + c * hstep + 0.009, y + 0.009, 0.05);
      }
    });
    const gy = BS.lineY(nd), gpt = boardF.pt(hu0, 0.033);
    const guestPin = mover(L, [gpt[0], gy, gpt[1]], (Hm) => { Hm.mat('cast', LV.gilt, { rough: -0.4, emissive: 0.4 }); const a = boardF.pt(hu0 - 0.011, 0.033), b = boardF.pt(hu0 + 0.011, 0.056); Hm.box(Math.min(a[0], b[0]), gy - 0.011, Math.min(a[1], b[1]), Math.max(a[0], b[0]), gy + 0.011, Math.max(a[1], b[1])); }, { radius: 0.3, hidden: !mine });
    await T();

    // ---------------- the slate of what the pooled light is buying; the block's meters; the window card ----------------
    const tw = reg === 'middling' ? [TOWARD[0], TOWARD[1]] : toward, spent = tw.reduce((a, x) => a + x[1], 0);
    const twName = (x) => (x === TOWARD[0] ? 'the ' + tree + ' tub tree' : x[0]);
    const slines = [pick(seed, 5, SLATE_TITLE) + '|kays a day', 'households pooling|' + n0(pooled) + ' of ' + n0(households), 'pooled light|' + n0(kaysDay), 'toward:|'].concat(tw.map((x) => twName(x) + '|' + x[1]), ['carried to next year|' + n0(Math.max(0, kaysDay - spent))]);
    wallSlate(L, slateF, slateU, 1.85, Math.min(2.5, slateF.len - 3.2), 1.4, slines, { frame: st.frame });
    // the block's own meters in a case: square faces with needles set by the hour's draw
    {
      const nx = 5, ny = 3, cw = 0.3, u0 = dialU - (nx * cw) / 2, y0 = 1.25, draw = within(h, 18, 23) ? 0.8 : within(h, 23, 6) ? 0.25 : 0.5;
      s.furniture(() => { g.mat('wood', LV.ink); dialF.box(u0 - 0.06, y0 - 0.06, 0, u0 + nx * cw + 0.06, y0 + ny * cw + 0.06, 0.06); });
      s.detail(() => {
        for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) {
          const u = u0 + (a + 0.5) * cw, y = y0 + (b + 0.5) * cw, ang = Math.PI * (0.15 + 0.7 * Math.min(1, draw * R.f(0.6, 1.4)));
          g.mat('paint', LV.ivory); dialF.box(u - cw * 0.42, y - cw * 0.42, 0.06, u + cw * 0.42, y + cw * 0.42, 0.065);
          g.mat('paint', LV.ink); const c = dialF.pt(u, 0.068), e = dialF.pt(u - Math.cos(ang) * cw * 0.32, 0.068); L.tube([[c[0], y - cw * 0.2, c[1]], [e[0], y - cw * 0.2 + Math.sin(ang) * cw * 0.32, e[1]]], 0.004, { segs: 3 });
        }
      });
      const c = dialF.pt(dialU, 0.07); L.sign({ kind: 'label', text: 'Sub-meters · ' + (reg === 'dims' ? 'by vote, 200' : 'the block') }, c[0], y0 + ny * cw + 0.16, c[1], dialF.out, { w: 0.9, h: 0.12 });
    }
    L.sign({ kind: 'chalk', title: WINDOW_CARD[0], lines: WINDOW_CARD.slice(1) }, left ? 2.6 + 0.6 : 1.0 + 0.6, 0.62, 0.42, [0, -1], { w: 0.5, h: 0.72 });
    if (reg === 'dims') { const c = near.pt(uAt(near, near.base[0], 2.4), 0.02); L.sign({ kind: 'notice', title: DIMS_VOTE[0], lines: [DIMS_VOTE[1], DIMS_VOTE[2] + '|' + DIMS_VOTE[3], DIMS_VOTE[4] + '|' + DIMS_VOTE[5], DIMS_VOTE[6]] }, c[0], 1.6, c[1], near.out, { w: 0.34, h: 0.46 }); }
    else cardWall(L, near, uAt(near, near.base[0], 2.6), 1.3, 2.0, 1.1, 10 + (seed % 8), seed);
    // ledgers of readings on shelves, a bench for those waiting with their lamps, a lemon in a tub, the resident's old lamp
    { const F = far, u = uAt(far, far.base[0], v === 1 ? D * 0.2 : D * 0.78), c = F.pt(u, 0.2); L.prop('shelving', c[0], 0, c[1], Math.atan2(F.out[0], F.out[1]), { w: 1.6, h: 2.1, d: 0.32, shelves: 5, wood: mixHex(LV.umber, LV.ink, 0.3) });
      s.detail(() => { for (let sh = 0; sh < 4; sh++) for (let k = 0; k < 9; k++) { g.mat('leather', [LV.green, LV.umber, LV.ink, LV.vermilion][(k + sh + seed) % 4]); F.box(u - 0.72 + k * 0.16, 0.42 + sh * 0.42, 0.06, u - 0.6 + k * 0.16 - (k % 3) * 0.01, 0.72 + sh * 0.42 - (k % 2) * 0.03, 0.3); } }); }
    { const F = v === 1 ? far : near, u = uAt(F, F.base[0], D * 0.72 + (v === 1 ? -1.6 : 0)), c = F.pt(u, 0.3); L.prop('bench', c[0], 0, c[1], Math.atan2(F.out[0], F.out[1]), { w: 1.4, back: true, wood: LV.umber, metal: LV.brass }, { noSpots: !open });
      if (open && seed % 2 === 0) L.spot('sit', c[0], 0.45, c[1], Math.atan2(F.out[0], F.out[1]), { tags: ['meter', reg, 'waiting'] }); }
    { const c = [left ? W - 0.7 : 0.7, 0.9]; L.prop('plant', c[0], 0, c[1] + 0.2, 0, {}, { noSpots: true });
      s.detail(() => { g.mat('cast', LV.brass); L.cyl(c[0], 0, c[1] + 0.2, 0.26, 0.42, { segs: 12 }); g.mat('glaze', '#e8d24a', { rough: -0.3 }); for (let k = 0; k < 5; k++) L.ball(c[0] + Math.cos(k * 1.3) * 0.18, 1.0 + (k % 3) * 0.12, c[1] + 0.2 + Math.sin(k * 1.3) * 0.18, 0.035, 0.04, 0.035, { segs: 6 }); }); }
    // a table of household lamps brought in to be checked, each with a tag
    const lt = v === 0 ? [W / 2, D - 2.2] : v === 1 ? [left ? W * 0.38 : W * 0.62, D * 0.5] : [W / 2, D * 0.42];
    L.prop('table', lt[0], 0, lt[1], 0, { w: 1.8, d: 0.8, h: 0.76, wood: mixHex(LV.umber, LV.ivory, 0.2) }, { noSpots: true });
    s.detail(() => {
      const RL2 = new Rng(seed ^ 0x0d0d);
      for (let k = 0; k < 5; k++) {
        const x = lt[0] - 0.7 + k * 0.35, z = lt[1] + RL2.f(-0.2, 0.2), sh = RL2.f(0.1, 0.16), tall = RL2.f(0.3, 0.5);
        g.mat('cast', [LV.brass, LV.ink, LV.umber, '#9a9a90'][k % 4], { rough: 0.1 }); L.cyl(x, 0.76, z, 0.07, 0.03, { segs: 8 }); L.tube([[x, 0.79, z], [x, 0.76 + tall, z]], 0.01, { segs: 4 });
        g.mat(k % 2 ? 'paper' : 'glaze', [LV.ivory, LV.celadon, LV.rose, '#e9d9b0', LV.gilt][k % 5]); L.cyl(x, 0.7 + tall, z, sh, 0.15, { segs: 10 });
        g.mat('paper', LV.paper[k % LV.paper.length]); L.box(x + 0.08, 0.76, z - 0.05, x + 0.16, 0.765, z + 0.02);
      }
    });
    L.prop('chair', lt[0] - 0.5, 0, lt[1] - 0.7, 0, { wood: LV.umber }, { noSpots: !open }); L.prop('chair', lt[0] + 0.5, 0, lt[1] + 0.7, Math.PI, { wood: LV.umber }, { noSpots: true });
    if (open) { const c = cpt(-ctr.w / 2 + 1.35, -0.18); s.detail(() => { g.mat('cast', mixHex(LV.brass, LV.umber, 0.4), { rough: 0.1 }); L.cyl(c[0], 0.98, c[1], 0.08, 0.03, { segs: 10 }); L.tube([[c[0], 1.0, c[1]], [c[0] + 0.02, 1.3, c[1]]], 0.012, { segs: 5 }); g.mat('paper', '#e9d9b0'); L.cyl(c[0] + 0.02, 1.26, c[1], 0.11, 0.14, { segs: 10 }); }); }
    await T();
    T0.lap('board');

    // ---------------- light: two globes, the board lamp, and the counter lamp the clerk turns down ----------------
    const lc = L.clip(0, 0, 0, W, H, D), dim = reg === 'dims' ? 0.75 : 1;
    L.lamp('globe', W * 0.3, H - 0.04, D * 0.45, { drop: 0.5, K, power: (open ? 1.0 : 0.05) * dim, clip: lc, range: 6 });
    if (open) L.lamp('globe', W * 0.7, H - 0.04, D * 0.55, { drop: 0.5, K, power: dim, clip: lc, range: 6 });
    { const c = boardF.pt(boardU, 1.7); L.lamp('spot', c[0], H - 0.06, c[1], { dir: [-boardF.out[0] * 0.8, -0.55, -boardF.out[1] * 0.8], cone: [40, 26], K, power: (open ? 0.16 : 0.04) * dim, clip: lc, range: 4 }); }
    const cl = cpt(-ctr.w / 2 + 0.9, 0.05);
    s.detail(() => { g.mat('cast', LV.brass); L.cyl(cl[0], 0.98, cl[1], 0.07, 0.02, { segs: 10 }); L.tube([[cl[0], 1.0, cl[1]], [cl[0], 1.38, cl[1]]], 0.01, { segs: 5 }); g.mat('glaze', LV.green, { rough: -0.3 }); L.cyl(cl[0], 1.36, cl[1], 0.12, 0.09, { segs: 12 }); });
    const lamp = L.light({ at: [cl[0], 1.3, cl[1]], color: warm(K), power: open ? 1.1 : 0.0, range: 3.2, clip: lc }), base = lamp ? lamp.color.slice() : null;
    await T();
    T0.lap('light');

    // ---------------- people: the meter clerk; a resident with a lamp and an argument ----------------
    const tg = (x) => ['meter', reg].concat(x || []), argues = open && seed % 4 !== 3;
    if (open) {
      L.spot('counter', clerkAt[0], 0, clerkAt[1], clerkAt[2], { tags: tg(['clerk']) });
      if (argues) L.spot('stand', custAt[0], 0, custAt[1], custAt[2], { tags: tg(['resident', 'argue']) });
      if (seed % 3 === 0) { const c = boardF.pt(boardU + 0.6, 1.1); L.spot('browse', c[0], 0, c[1], 0, { tags: tg(['board']) }); }
      if (within(h, 17, 20)) L.spot('queue', custAt[0] + 0.1, 0, custAt[1] - 0.9, custAt[2], { tags: tg(['queue']) });
    } else if (within(h, hrs[1] % 24, (hrs[1] + 1) % 24)) L.spot('work', clerkAt[0], 0, clerkAt[1], clerkAt[2], { tags: tg(['clerk', 'readings']) });
    L.path([[dp, -0.6], [dp, 1.2], [custAt[0], custAt[1]]], { width: 1.0 });

    // ---------------- the demonstration: the counter lamp turned down from the block's level toward two hundred ----------------
    let demo = null;
    s.every((dt) => {
      if (!demo || !lamp || !base) return;
      demo.t += dt; const f = Math.min(1, demo.t / demo.dur), lux = Math.round(demo.from + (demo.to - demo.from) * (f < 0.15 ? 0 : (f - 0.15) / 0.85));
      const k = Math.max(0.05, lux / Math.max(1, demo.ref)); for (let i = 0; i < 3; i++) lamp.color[i] = base[i] * k;
      ptrAt(lux);
      if (f >= 1) { const d = demo; demo = null; if (d.done) d.done(lux); }
    });
    const ttl = (gm, lines) => tell(gm, cn, lines);

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    const boardLine = () => 'Households pooling this year: ' + n0(pooled) + ' of ' + n0(households) + '. Toward: ' + tw.map((x) => (x === TOWARD[0] ? 'the tub tree' : x[0])).join(', ') + '.';
    { const c = boardF.pt(boardU, 1.0); act(c[0], 1.6, c[1], 1.8, 'Read the board of homes', (gm) => ttl(gm, [boardLine(), 'A row a deck, ' + d0 + ' to ' + (d0 + nd - 1) + ', and a short row for the guest rooms' + (mine ? ', with one gilt pin in it: yours.' : ', empty.')])); }
    { const c = slateF.pt(slateU, 1.0); act(c[0], 1.6, c[1], 1.6, 'Read the slate', (gm) => { if (tree === 'lemon') custom(gm, 'The lemon draw'); return tell(gm, 'The slate', [boardLine(), 'Pooled: ' + n0(kaysDay) + ' kays a day. ' + tw.map((x) => cap1(twName(x)) + ', ' + x[1] + '.').join(' ') + ' The rest carried to next year.', 'A tub tree is 8.7 a day: 18.1 square metres at 0.48 kays a square metre, overcast light for twelve hours.'].concat(tree === 'lemon' ? ['This year\'s lemons: by draw.'] : [])); }); }
    const lmP = cpt(ctr.w / 2 - 0.45, -0.6);
    act(lmP[0], 1.15, lmP[1], 1.4, () => (open ? (demo ? 'The lamp is going down' : 'Borrow the lux meter') : 'The lux meter, on its cord'), (gm) => {
      if (!open) return tell(gm, 'Through the shutter', SHUT_LINES(hm(hrs[0])));
      if (demo) return null;
      const from = luxNow(hourOf(gm)), to = Math.min(from, 200);
      L.sfx(gm, 'lamp-click', cl[0], 1.3, cl[1]);
      subtitle2(gm, 'Under the lamp: ' + from + '. Watch.');
      demo = { t: 0, dur: from > 200 ? 6 : 3, from, to, ref: from, done: (lux) => {
        tell(gm, cn, LUX_LINE(from, reg).concat(from > 200 ? ['"And that\'s two hundred." The needle sits at ' + lux + '. "Can you tell. Most people can\'t, after a minute."'] : ['The lamp does not go down. "Nothing to turn down. This is what we keep to."']))
          .then(() => { demo = { t: 0, dur: 1.5, from: lux, to: from, ref: from, done: () => { if (lamp && base) for (let i = 0; i < 3; i++) lamp.color[i] = base[i]; ptrAt(from); } }; });
      } };
      return null;
    });
    const subtitle2 = (gm, t) => { if (gm.ui && gm.ui.subtitle) gm.ui.subtitle(cn, t, 2.5); };
    act(clerkAt[0] + cOut[0] * 1.0, 1.4, clerkAt[1] + cOut[1] * 1.0, 1.6, () => (open ? 'Ask ' + cn : 'The counter'), async (gm) => {
      if (!open) return tell(gm, 'Through the shutter', SHUT_LINES(hm(hrs[0])));
      const opts = [{ label: 'Why keep to two hundred', value: 1 }, { label: 'What does it come to', value: 2 }];
      if (!flagOf(gm, pk)) opts.push({ label: 'Pool your guest room\'s light', value: 3 });
      opts.push({ label: 'Thank you', value: 0 });
      const ch = await choose(gm, cn, reg === 'dims' ? 'Two hundred here, by vote. What can I do for you.' : 'Readings, pooling, or the meter.', opts);
      if (ch === 1) return ttl(gm, [CLERK_LINES[0]]);
      if (ch === 2) return ttl(gm, [CLERK_LINES[1]]);
      if (ch === 3) {
        setFlag(gm, pk, { day: game.clock ? game.clock.day : 1 }); if (guestPin) guestPin.hide(false);
        L.sfx(gm, 'clunk', clerkAt[0], 1.0, clerkAt[1]);
        toast(gm, 'One gilt pin in the guest rooms\' row. Ten watts a head, 0.24 kays a day, toward ' + twName(tw[0]) + '.', 'gain');
        return ttl(gm, POOL_LINES(n0(pooled + (mine ? 0 : 1)), n0(households)));
      }
      return null;
    });
    act(lt[0], 1.0, lt[1] - 0.6, 1.4, 'Look at the lamps waiting', (gm) => tell(gm, 'Lamps on the table', [pick(seed, 12, LAMP_TAGS), pick(seed + 1, 13, LAMP_TAGS), 'Each is tested at three hundred and at two hundred, and given back with a card saying which it can do.']));
    if (argues) act(custAt[0], 1.5, custAt[1], 1.4, 'Listen to the argument', (gm) => tell(gm, 'At the counter', pick(seed, 9, RESIDENT)));
    if (!open) {
      s.structure(() => { g.mat('brushed', mixHex(st.frame, '#9aa0a0', 0.5)); const a = cpt(-ctr.w / 2, -0.33), b = cpt(ctr.w / 2, -0.36); L.box(Math.min(a[0], b[0]), 1.4, Math.min(a[1], b[1]), Math.max(a[0], b[0]), 2.2, Math.max(a[1], b[1])); });
      act(dp, 1.5, -0.4, 1.4, 'Read the card on the door', (gm) => tell(gm, 'The card', SHUT_LINES(hm(hrs[0]))));
    }
    void clip; void lc;

    s.zoneBox({ id: lot.id, place: 'lovage-meter', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: 'Meter Room', sub: info.name + ' · ' + (open ? (reg === 'dims' ? 'two hundred lux, by vote' : 'pool your lux · till ' + hm(hrs[1])) : 'shut till ' + hm(hrs[0])), ambience: open ? 'shop' : 'quiet', reverb: 'room', cell: info.key, headroom: H - 0.3 });
  } finally { T0.done(); }
});

const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export const place = { id: 'lovage-lots-rooms-meter', name: 'Lovage: the Meter Room', order: 4, always: true, build() {} };
