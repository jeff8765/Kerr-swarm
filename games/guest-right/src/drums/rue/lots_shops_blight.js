// Rue's blight bar (shop.blightbar): the blight menu over a counter, in every block of Rue and three or four to a block
// in the Kitchens (content/drums/rue.md, section 5 Shops). A counter, a griddle and a small fryer under a hood, a mock
// apple pie under a glass bell, stools, the green board. Order, sit, and eat: each dish tells part of the hard year (the
// blight that took Lines Two and Five) as you eat it, the cook tells the rest, a regular adds theirs. Three layouts by
// seed (counter across, counter down one side, counter at the back with stools in the window); each region its own
// corner, hours, lines and extra; the cook's habit and the regulars by seed.
import { registerLot, say, note } from '../../city/lots.js';
import { Rng } from '../../core/util.js';
import { frameOf, shell, counterAcross, cupL, lidBowlL } from '../../places/lots_shops_food_kit.js';
import { RUE, LIDS, GLAZES, where, palOf, pickBy, fullName, fill, hourOf, dayName, within, hhmm, f2, find, custom, persist, tally, sfxAt, speaker, mover, dimmer, meter } from './lots_shops_kit.js';
import { glassBell, shutter, barCorner, sitAt, standUp } from './lots_shops_parts.js';
import { BAR_HOURS, MENU, EXTRA, EAT, COOK_TELLS, ATE_ALL, REGULAR_SAYS, COOK_LINES, COOK_REGION, HABITS, REGULARS, PIE_CARD, PIE_REPLIES, BAR_SHUT, BAR_SHUT_SHIFTS, BAR_NOTICE, TALLY_LINES } from './lots_shops_words.js';

const CT = 0.92;
const BASE = { toastie: 'toastie', usual: 'toastie', crackling: 'crackling', seconds: 'crackling', pie: 'pie', small: 'pie', soft: 'pie', broth: 'broth', riceball: 'broth' };

// The line: a griddle, one or two fryers and a steel bench, starting at (lx, q) and running along (dx, dq), facing ly.
// Returns where the griddle and the first fryer are, and the mover for the basket that goes into the oil.
function drawLine(s, F, o) {
  const { lx, q, dx, dq, ly, nF, open } = o, at = (t, off) => [lx + dx * t - Math.sin(ly) * (off || 0), q + dq * t - Math.cos(ly) * (off || 0)];
  const gW = 1.1, fW = 0.5, out = { fry: [] };
  let t = gW / 2;
  const gp = at(t); F.prop(s, 'rue.griddle', gp[0], 0, gp[1], ly, { w: gW, fill: open ? 2 + (o.seed % 4) : 0 }); out.grid = gp; t += gW / 2 + 0.04;
  for (let k = 0; k < nF; k++) {
    t += fW / 2; const fp = at(t); F.prop(s, 'rue.fryer', fp[0], 0, fp[1], ly, { w: fW, oil: k ? '#7a4e12' : '#8a5a14', bare: k === 0 }); out.fry.push(fp); t += fW / 2 + 0.04;
  }
  // the basket that goes down: up and down as two meshes of their own
  const f0 = out.fry[0], basket = (down) => (g) => {
    g.push(); g.rotY(ly); const x = -fW * 0.24, y0 = down ? 0.78 : 1.0;
    g.mat('grille', '#c8cac6'); g.box(x - fW * 0.2, y0, -0.15, x + fW * 0.2, y0 + 0.13, 0.12, { faces: 'xXzZy' });
    g.mat('plain', '#2a2622'); g.tube([[x, y0 + 0.13, 0.12], [x, y0 + 0.2, 0.26]], 0.012, { segs: 4 });
    if (down) { g.mat('plain', '#f0e2b0', { rough: 0.3 }); g.box(x - fW * 0.17, 0.875, -0.12, x + fW * 0.17, 0.885, 0.09, { faces: 'Y' }); }
    g.pop();
  };
  out.up = mover(s, F, f0[0], 0, f0[1], basket(false), { radius: 1 });
  out.down = mover(s, F, f0[0], 0, f0[1], basket(true), { radius: 1, hidden: true });
  out.len = t;
  // the hood over all of it, and its lamp
  const mid = at(t / 2, 0.14);
  F.prop(s, 'rue.hood', mid[0], F.H, mid[1], ly, { w: +(t + 0.2).toFixed(2), d: 0.9 });
  out.mid = mid;
  return out;
}

async function buildBar(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.blightbar', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan, 'middlings'), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, D = F.D, H = F.H, bq = F.bq, seed = lot.seed >>> 0;
  const hours = BAR_HOURS[rid] || BAR_HOURS.middlings, h0 = hourOf(game), openNow = within(h0, hours), open = () => within(hourOf(game), hours);
  const night = h0 >= 18 || h0 < 6.5, kit = rid === 'kitchens', shifts = rid === 'shifts';
  const layout = ['across', 'side', 'window'][r.i(0, 2)], cs = r.sign();
  const lookFelt = (W.reg && W.reg.look && W.reg.look.felt) || [RUE.leaf, RUE.cream];
  const K = rid === 'stillwater' ? 3900 : kit ? 2900 : rid === 'handsels' ? 2800 : 3100;
  const bright = (kit ? 1.25 : rid === 'stillwater' ? 0.75 : 1) * (openNow ? 1 : 0.18);
  const tags = ['shop', 'blightbar', 'eat'];
  const cook = fullName(seed, 'cook', W), who = speaker(cook.split(' ')[0], rid);
  const habit = HABITS[(seed >>> 2) % HABITS.length];
  const regs = [0, 1, 2].map((k) => fill(REGULARS[(seed + k * 3) % REGULARS.length], { n: fullName(seed, 'reg' + k, W) }));
  const regName = (k) => { const t = regs[k % regs.length]; return t.charAt(0).toUpperCase() === t.charAt(0) && t.indexOf(',') > 0 ? t.split(',')[0] : 'A regular'; };
  const SH = shell(s, F, lot, {
    floor: pal.floor, wall: kit ? RUE.tile : pal.wall, wallMat: kit ? 'tile' : 'plaster', dado: { h: kit ? 1.2 : 1.0, mat: 'tile', tint: kit ? RUE.deep : pal.dado },
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, emblem: 'cup', doorLx: layout === 'side' ? -cs * (iw - 1.3) : r.f(-1, 1) * (iw - 1.6),
    beam: shifts ? '#24221f' : RUE.fallow, felt: [lookFelt[0], lookFelt[1 % lookFelt.length]], pipeSide: -cs, pipe: '#b8a070', frieze: kit ? RUE.deep : null,
    awningOn: r.chance(0.5), glow: { sky: openNow ? '#fff0d8' : '#c8c0b4', ground: '#a89880', power: openNow ? (kit ? 0.4 : 0.32) : 0.1 },
  });
  const clip = SH.clip, doorLx = SH.doorLx;
  await tick();

  // ---- the counter, the line, the board: by layout ----
  const look = { body: kit ? RUE.deep : pal.frame, top: kit ? RUE.steel : RUE.fallow, topMat: kit ? 'brushed' : 'wood', trim: RUE.flower, panel: kit ? 'tile' : 'paint', panelTint: kit ? RUE.tile : pal.dado };
  const nF = kit || r.chance(0.2) ? 2 : 1, A = { seats: [] };
  let cornerSide, cq0, cq1;
  if (layout !== 'side') {
    const qc = layout === 'window' ? D - 2.55 : D - 3.0, C0 = counterAcross(s, F, { qc, gs: cs, gap: 0.9, h: CT, look });
    const L = drawLine(s, F, { lx: -cs * (iw - 0.2), q: bq - 0.31, dx: cs, dq: 0, ly: Math.PI, nF, open: openNow, seed });
    A.line = L; A.serve = [C0.cm - cs * C0.cw * 0.22, qc]; A.pie = [C0.cm - cs * (C0.cw / 2 - 0.35), qc - 0.05]; A.tally = [C0.c0 + (cs > 0 ? C0.cw - 0.25 : 0.25), qc + 0.05];
    A.keep = [A.serve[0], qc + 0.75, Math.PI]; A.work = [L.grid[0], L.grid[1] - 0.75, Math.PI];
    A.board = [cs * (iw - 0.95), 1.9, bq, Math.PI];
    A.custPts = [[A.serve[0] - 0.45, qc - 0.85], [A.serve[0] + 0.45, qc - 0.85]];
    A.paths = [[[doorLx, -0.7], [doorLx, 1.2], [A.serve[0], qc - 1.6], [A.serve[0], qc - 0.85]], [[A.serve[0], qc - 0.85], [C0.gx, qc - 0.85], [C0.gx, qc + 0.75], [A.keep[0], qc + 0.75], [A.work[0], A.work[1]]]];
    F.prop(s, 'shops-food.cupboard', cs * (iw - 0.95), 0, bq - 0.26, Math.PI, { w: 1.3, h: 0.86, d: 0.44, body: kit ? RUE.deep : pal.plinth, top: RUE.fallow });
    F.prop(s, 'rue.lidtower', cs * (iw - 0.65), 0.86, bq - 0.26, 0, { n: 8 + (seed % 5), seed: seed % 7 });
    // stools along the counter, on the half away from the pie
    const nS = layout === 'window' ? 2 : 4;
    for (let k = 0; k < nS; k++) { const lx = C0.cm + cs * (0.35 + k * 0.72); if (Math.abs(lx - C0.cm) > C0.cw / 2 - 0.3) break; A.seats.push({ lx, q: qc - 0.6, ly: 0, plate: null, pp: [lx, CT, qc - 0.14] }); }
    cornerSide = r.sign(); cq0 = layout === 'window' ? 1.8 : 1.3; cq1 = qc - 0.95;
    if (layout === 'window') {
      // a ledge inside the glass on the door's side, stools facing the street
      const bed = SH.beds.find((b) => (doorLx > 0 ? b[0] > doorLx : b[1] < doorLx)) || SH.beds[0];
      if (bed && bed[1] - bed[0] > 1.3) {
        F.draw(s, 'furniture', (g) => { g.mat('wood', RUE.fallow, { rough: -0.1 }); g.box(bed[0] + 0.05, 1.0, 0.24, bed[1] - 0.05, 1.04, 0.6, { bevel: 0.008 }); g.mat('cast', RUE.slate); for (const x of [bed[0] + 0.2, bed[1] - 0.2]) g.box(x - 0.015, 0.0, 0.5, x + 0.015, 1.0, 0.53); });
        F.solid(s, bed[0] + 0.05, 0.95, 0.24, bed[1] - 0.05, 1.04, 0.6);
        const n = Math.min(4, Math.floor((bed[1] - bed[0]) / 0.68));
        for (let k = 0; k < n; k++) { const lx = bed[0] + 0.34 + k * (bed[1] - bed[0] - 0.68) / Math.max(1, n - 1); F.prop(s, 'rue.barstool', lx, 0, 1.0, Math.PI, { wood: RUE.fallow, metal: RUE.slate }, openNow ? { spot: { tags } } : { noSpots: true }); A.seats.push({ lx, q: 1.0, ly: Math.PI, plate: null, pp: [lx, 1.04, 0.4] }); }
      }
      // tall tables to stand at, two or three by the width (the Kitchens eat standing)
      const nT = kit ? 3 : 2, span = iw * 2 - 3.2;
      for (let k = 0; k < nT; k++) {
        const tx = -cornerSide * (span / 2 - k * span / Math.max(1, nT - 1)) * 0.8 + cornerSide * 0.4, tq = D * 0.42 + (k % 2) * 0.5;
        F.prop(s, 'table', tx, 0, tq, 0, { round: true, w: 0.66, h: 1.05, wood: kit ? RUE.steel : RUE.fallow, legs: 'pedestal' });
        F.draw(s, 'detail', (g) => { if ((seed + k) % 3 !== 2) lidBowlL(g, tx + 0.1, 1.05, tq - 0.05, 0.07, GLAZES[(seed + k) % GLAZES.length], LIDS[(seed + k * 3) % LIDS.length]); if ((seed + k) % 2) cupL(g, tx - 0.15, 1.05, tq + 0.1, GLAZES[k % GLAZES.length], LIDS[k % LIDS.length]); });
        if (openNow) for (const a of [0.4, Math.PI + 0.4]) { const w2 = [tx + Math.sin(a) * 0.55, tq + Math.cos(a) * 0.55]; F.spot(s, 'stand', w2[0], 0, w2[1], a + Math.PI, { tags: ['shop', 'blightbar'] }); }
      }
    }
    if (!openNow) for (const st of A.seats.filter((x) => x.ly === 0)) F.prop(s, 'rue.barstool', st.lx, CT, qc, 0, { wood: RUE.fallow, metal: RUE.slate, up: true });
    else for (const st of A.seats.filter((x) => x.ly === 0)) F.prop(s, 'rue.barstool', st.lx, 0, st.q, 0, { wood: kit ? RUE.deep : RUE.fallow, metal: RUE.slate }, { spot: { tags } });
  } else {
    const lc = cs * (iw - 1.95), qa = 1.7, qb = bq - 1.15, len = qb - qa;
    F.prop(s, 'shops-food.counter', lc, 0, (qa + qb) / 2, -cs * Math.PI / 2, Object.assign({ w: +len.toFixed(2), d: 0.64, h: CT }, look));
    const L = drawLine(s, F, { lx: cs * (iw - 0.31), q: qa + 0.2, dx: 0, dq: 1, ly: -cs * Math.PI / 2, nF, open: openNow, seed });
    A.line = L; A.serve = [lc, qa + 0.75]; A.pie = [lc + cs * 0.05, qa + 0.3]; A.tally = [lc, qb - 0.25];
    A.keep = [lc + cs * 0.75, qa + 0.75, -cs * Math.PI / 2]; A.work = [L.grid[0] - cs * 0.75, L.grid[1], cs * Math.PI / 2];
    A.board = [cs * (iw - 1.15), 1.9, bq, Math.PI];
    A.custPts = [[lc - cs * 0.85, qa + 0.75], [lc - cs * 1.4, qa + 0.3]];
    A.paths = [[[doorLx, -0.7], [doorLx, 1.2], [lc - cs * 1.2, qa + 0.75], [lc - cs * 0.85, qa + 0.75]], [[lc - cs * 1.2, qa + 0.75], [lc - cs * 1.2, qb + 0.55], [lc + cs * 0.75, qb + 0.55], [A.keep[0], A.keep[1]]]];
    F.prop(s, 'shops-food.shelf', -cs * 0.6, 0, bq - 0.18, Math.PI, { w: 1.6, h: 2.0, d: 0.32, n: 5, wood: RUE.fallow, lip: kit ? RUE.deep : pal.dado, fill: 'bowls', seed: seed % 5 });
    for (let k = 0; k < 4; k++) { const q = qa + 1.35 + k * 0.72; if (q > qb - 0.3) break; const lx = lc - cs * 0.62; A.seats.push({ lx, q, ly: cs * Math.PI / 2, plate: null, pp: [lc - cs * 0.14, CT, q] }); }
    if (!openNow) for (const st of A.seats) F.prop(s, 'rue.barstool', lc, CT, st.q, 0, { wood: RUE.fallow, metal: RUE.slate, up: true });
    else for (const st of A.seats) F.prop(s, 'rue.barstool', st.lx, 0, st.q, st.ly, { wood: kit ? RUE.deep : RUE.fallow, metal: RUE.slate }, { spot: { tags } });
    cornerSide = -cs; cq0 = 1.6; cq1 = bq - 0.8;
  }
  await tick();

  // ---- on the counter: the pie under its bell, lidded plates, a cup stack; the green board on the wall ----
  F.prop(s, 'rue.pie', A.pie[0], CT, A.pie[1], r.f(0, 3), { cut: openNow && r.chance(0.6), crust: rid === 'handsels' ? '#d8a868' : '#c89048' });
  glassBell(s, F, A.pie[0], CT + 0.0, A.pie[1], 0.2, 0.3);
  F.draw(s, 'detail', (g) => {
    const sx = A.serve[0], sq = A.serve[1], along = layout === 'side' ? [0, 1] : [1, 0];
    if (openNow) for (let k = 0; k < 3; k++) lidBowlL(g, sx + along[0] * (0.25 + k * 0.22) * cs, CT, sq + along[1] * (0.25 + k * 0.22), 0.07, GLAZES[(seed + k) % GLAZES.length], LIDS[(seed + k * 2) % LIDS.length]);
    for (let k = 0; k < 5; k++) cupL(g, A.tally[0] + (layout === 'side' ? 0 : -cs * 0.08 * (k % 3)), CT, A.tally[1] - (layout === 'side' ? 0.08 * (k % 3) : 0) + (k > 2 ? 0.09 : 0), GLAZES[k % GLAZES.length], LIDS[(seed + k) % LIDS.length]);
  });
  const extra = EXTRA[rid];
  F.sign(s, { kind: 'board', title: 'Blight menu', lines: ['Toastie|0.45', 'Crackling "steak"|0.35', 'Mock apple pie|0.30', 'Thin broth|0.20', extra.board, 'we keep this menu at par|'], palette: [RUE.deep, RUE.white, RUE.flower] }, A.board[0], A.board[1], A.board[2] - 0.02, A.board[3], { w: 1.25, h: 0.9, glow: openNow ? 1.4 : 0.2 });
  F.sign(s, { kind: 'label', text: 'MOCK APPLE PIE 0.30', palette: [RUE.flower, RUE.black, RUE.deep] }, A.pie[0], CT + 0.06, A.pie[1] - (layout === 'side' ? 0 : 0.21), layout === 'side' ? -cs * Math.PI / 2 : Math.PI, { w: 0.26, h: 0.06 });
  await tick();

  // ---- the region's corner along the free wall, with its notice ----
  const RC = barCorner(s, F, rid, cornerSide, cq0, cq1, { open: openNow, night, seed, pal, clip, doorLx, tags, beds: SH.beds });
  for (const st of RC.seats) { st.pp = [cornerSide * (iw - 0.18), 1.04, st.q]; A.seats.push(st); }
  const nb = BAR_NOTICE[rid], nbk = nb[(seed >>> 4) % nb.length];
  F.sign(s, { kind: 'chalk', title: nbk[0], lines: nbk.slice(1) }, cornerSide * (iw - 0.01), 1.78, (cq0 + cq1) / 2 + 0.6, -cornerSide * Math.PI / 2, { w: 0.62, h: 0.7 });
  if (!openNow) shutter(s, F, SH.beds, shifts && !night ? 0.15 : 1.5, shifts ? RUE.slate : pal.frame);
  await tick();

  // ---- plates left at the seats you have eaten at (they stay while you are in the block) ----
  for (const st of A.seats) st.plate = mover(s, F, st.pp[0], st.pp[1], st.pp[2], (g) => { lidBowlL(g, 0, 0, 0, 0.08, RUE.white, RUE.deep); g.mat('glaze', LIDS[seed % LIDS.length], { rough: -0.3 }); g.lathe(0.14, 0.04, [[0.085, 0], [0.06, 0.022], [0.02, 0.03], [0, 0.03]], { segs: 10 }); }, { radius: 0.4, hidden: true });

  // ---- lamps: the hood, two shades over the counter, one over the corner, the fryer's glow ----
  const Lm = A.line.mid;
  F.lamp(s, 'bulb', Lm[0], H - 0.75, Lm[1], { K: K + 400, power: 0.9 * bright, range: 3.6, clip });
  const sp = layout === 'side' ? [[A.serve[0], A.serve[1] + 0.4], [A.serve[0], A.serve[1] + 2.6]] : [[A.serve[0], A.serve[1] - 0.2], [A.serve[0] + cs * 2.2, A.serve[1] - 0.2]];
  for (const p of sp) { F.prop(s, 'shops-food.shade', p[0], H, p[1], 0, { L: 0.9, col: kit ? RUE.deep : shifts ? RUE.plum : rid === 'handsels' ? RUE.rose : RUE.leaf }); F.lamp(s, 'bulb', p[0], H - 1.0, p[1], { clip, power: 0.75 * bright, K, range: 3.6 }); }
  F.lamp(s, 'globe', cornerSide * (iw - 1.0), H, (cq0 + cq1) / 2, { drop: 0.6, K, power: 0.65 * bright, clip, range: 4.2 });
  const f0 = A.line.fry[0], fryL = dimmer(F.light(s, f0[0], 1.15, f0[1], { color: '#ffb060', power: 0.6, range: 1.8, clip }));
  fryL.set(0.02);
  await tick();

  // ---- people ----
  if (openNow) {
    F.spot(s, 'counter', A.keep[0], 0, A.keep[1], A.keep[2], { tags: ['shop', 'blightbar'] });
    F.spot(s, 'work', A.work[0], 0, A.work[1], A.work[2], { tags: ['shop', 'blightbar', 'cook'] });
    if (kit) F.spot(s, 'work', A.work[0] + (layout === 'side' ? 0 : -cs * 1.2), 0, A.work[1] + (layout === 'side' ? 1.2 : 0), A.work[2], { tags: ['shop', 'blightbar', 'cook'] });
    for (const c of A.custPts) F.spot(s, 'customer', c[0], 0, c[1], layout === 'side' ? cs * Math.PI / 2 : 0, { tags: ['shop', 'blightbar'] });
    const qn = kit ? 4 : 2; for (let k = 1; k <= qn; k++) { const a = A.paths[0][2], b = A.paths[0][3], t = k / (qn + 1); F.spot(s, 'queue', b[0] + (a[0] - b[0]) * t - 0.3, 0, b[1] + (a[1] - b[1]) * t, 0, { tags: ['shop', 'blightbar', 'queue'] }); }
  }
  if (openNow) {
    for (const p of A.paths) F.path(s, p, { width: 1.0 });
    if (RC.seats.length) F.path(s, [A.paths[0][1], [RC.seats[0].lx - cornerSide * 0.5, RC.seats[0].q]], { width: 0.9 });
  }

  // ---- what changes while you watch: the basket goes down, the griddle hisses, the fryer glows ----
  const fw = F.L(f0[0], f0[1]), gw = F.L(A.line.grid[0], A.line.grid[1]);
  const siz = openNow ? s.loop('sizzle', gw[0], 1.0, gw[1], { vol: 0.03, radius: 6 }) : null;
  const st8 = { fry: 0, grill: 0 };
  s.every((dt) => {
    if (st8.fry <= 0 && st8.grill <= 0) return;
    st8.fry = Math.max(0, st8.fry - dt); st8.grill = Math.max(0, st8.grill - dt);
    const fr = st8.fry > 0; if (A.line.up) A.line.up.hide(fr); if (A.line.down) A.line.down.hide(!fr);
    fryL.set(fr ? 0.9 + 0.25 * Math.sin(performance.now() / 90) : 0.02);
    if (siz) siz.set({ vol: fr ? 0.32 : st8.grill > 0 ? 0.18 : 0.03 });
  });

  // ---- eating ----
  const key = 'rue.bar.' + info.key + '.' + lot.id;
  async function eat(gm, it) {
    if (it.id === 'forward') { const n = tally(gm, 'rue_bar_forward', 1); sfxAt(gm, s, 'chalk', fw[0], 1.5, fw[1]); await say(gm, who, [pickBy(seed + n, 'fw', ['On the slate it goes. Somebody will eat it on Thursday and not know it was you. That\'s the idea.', 'One on the slate. Thank you. Somebody always is short, and somebody always pays one on.', 'Your mark, there. Five-bar gate. It\'ll be a toastie for someone by tonight.', 'Paid on. Not charity. Rota.'])]); persist(gm); return; }
    const base = BASE[it.id] || null, n = tally(gm, 'rue_bar_eaten', 1), kk = tally(gm, key + '.n', 1);
    const seat = A.seats.find((x) => x.plate && x.plate.hidden) || A.seats[0];
    if (seat) sitAt(gm, F, seat, seat.ly === 0 || layout === 'side' ? 1.45 : 1.45);
    if (base === 'crackling') { st8.fry = 5; sfxAt(gm, s, 'pour', fw[0], 1.0, fw[1], { vol: 0.4 }); if (kit || habit === HABITS[4]) custom(gm, 'Fry once'); }
    else if (base === 'toastie') { st8.grill = 4.5; sfxAt(gm, s, 'plate', gw[0], 1.0, gw[1], { vol: 0.5 }); }
    else if (base === 'broth') sfxAt(gm, s, 'ladle', gw[0], 1.0, gw[1], { vol: 0.5 });
    const E = EAT[it.id] || EAT.toastie;
    await say(gm, lot.name, [E[0][(seed + n) % E[0].length]]);
    if (seat) { const pw = F.L(seat.pp[0], seat.pp[2]); sfxAt(gm, s, 'lid-up', pw[0], seat.pp[1] + 0.1, pw[1], { vol: 0.6 }); }
    await say(gm, lot.name, [E[1][(seed + n + 1) % E[1].length]]);
    if (base && COOK_TELLS[base]) await say(gm, who, [COOK_TELLS[base][(seed + kk) % COOK_TELLS[base].length]]);
    const rs = REGULAR_SAYS[(seed + n * 3) % REGULAR_SAYS.length];
    await say(gm, { name: regName(n), colour: '#d8d0c0' }, rs);
    if (seat && seat.plate) seat.plate.hide(false);
    if (base === 'toastie' || base === 'crackling' || base === 'pie') {
      const fl = gm.flags || (gm.flags = {}); fl['rue_bar_ate_' + base] = true;
      if (fl.rue_bar_ate_toastie && fl.rue_bar_ate_crackling && fl.rue_bar_ate_pie && !fl.rue_bar_ate_all) { fl.rue_bar_ate_all = true; note(gm, ATE_ALL, 'found'); find(gm, 'blight-kitchen'); }
    }
    tally(gm, key + '.' + (base || it.id), 1);
    persist(gm); standUp(gm);
  }

  // ---- things to do ----
  const menuItems = MENU.concat([Object.assign({}, extra, { price: extra.price })]).filter((x) => !(rid === 'handsels' && x.id === 'soft' && false));
  F.interact(s, A.serve[0], 1.15, A.serve[1] + (layout === 'side' ? 0 : -0.45) - (layout === 'side' ? 0 : 0), { radius: 1.1, prompt: () => (open() ? 'Order at the counter' : 'The counter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [fill(shifts ? pickBy(seed + Math.floor(hourOf(gm)), 'sh', BAR_SHUT_SHIFTS) : pickBy(seed + Math.floor(hourOf(gm)), 'sh', BAR_SHUT), { open: hhmm(hours[0]) })]); return; }
    if (!gm.ui) return;
    const lodgeLate = rid === 'lodgings' && (hourOf(gm) >= 21 || hourOf(gm) < 2);
    const items = menuItems.map((x) => ({ id: x.id, name: x.name, desc: x.desc, price: lodgeLate && x.id === 'crackling' ? 0.18 : x.price }));
    gm.busy++; let id = null;
    try { id = await gm.ui.menu({ kicker: who.name, title: lot.name, note: 'Blight menu · we keep it at par · lids on until it reaches you', items: items.map((x) => Object.assign({}, x, { disabled: gm.wallet && x.price > gm.wallet.kwh + 1e-6 })), wallet: gm.wallet ? gm.wallet.kwh : 0 }); } finally { gm.busy--; }
    const it = items.find((x) => x.id === id); if (!it) return;
    if (gm.wallet && it.price > 0 && !gm.wallet.spend(it.price, it.name)) { if (gm.audio) gm.audio.ui('deny'); return; }
    await eat(gm, it);
  } });
  F.interact(s, A.keep[0], 1.5, A.keep[1] - (layout === 'side' ? 0 : 0.4), { radius: 1.2, kind: 'talk', priority: -0.05, prompt: () => (open() ? 'Talk to ' + who.name : 'Read the shutter'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [fill(pickBy(seed, 'sh2', shifts ? BAR_SHUT_SHIFTS : BAR_SHUT), { open: hhmm(hours[0]) }), 'Cook: ' + cook + '. Open ' + hhmm(hours[0]) + ' to ' + hhmm(hours[1]) + '.']); return; }
    const k = tally(gm, key + '.t', 1), h = hourOf(gm), dn = dayName(gm), ln = [];
    ln.push(COOK_LINES[(seed + k) % COOK_LINES.length]);
    if (COOK_LINES[(seed + k) % COOK_LINES.length].indexOf('at par') >= 0) custom(gm, 'At par');
    const rl = COOK_REGION[rid]; ln.push(rl[(seed + k * 3) % rl.length]);
    if (k === 1) ln.push(habit[1]);
    if (rid === 'fallows' && dn === 'Wednesday' && h >= 17) ln.push('Draw night. The names come up at the hall. I keep the griddle on till the last one, for whoever doesn\'t want to sit with a card.');
    else if (kit && dn === 'Friday') ln.push('Market night. Every stall wants a lid back from me. I want forty-one lids back from them.');
    else if (shifts && h >= 3.5 && h < 6) ln.push('Nearly the first train. Line Five will be in, in white boots. I fry for them first.');
    else if (rid === 'lodgings' && dn === 'Thursday') ln.push('Thursday everyone cooks for their bunk-mate at the book kitchen. I get the ones who can\'t cook. It\'s a big night.');
    await say(gm, who, ln);
  } });
  F.interact(s, A.pie[0], CT + 0.3, A.pie[1], { radius: 0.9, priority: -0.1, prompt: 'Read the card by the pie', onUse: async (gm) => {
    const h = hourOf(gm), left = open() ? 1 + ((seed + Math.floor(h)) % 7) : 0;
    await say(gm, lot.name, [PIE_CARD, PIE_REPLIES[seed % PIE_REPLIES.length], left ? 'Under the bell: ' + left + ' slice' + (left > 1 ? 's' : '') + ' of eight left.' : 'The bell is empty. The pie goes home with the cook at closing, and comes back as leftover pie.']);
  } });
  F.interact(s, A.board[0], 1.7, A.board[2] - 0.6, { radius: 1.3, priority: -0.15, prompt: 'Read the green board', onUse: async (gm) => {
    custom(gm, 'At par');
    await say(gm, lot.name, ['The board, green with yellow chalk: blight-cheese toastie 0.45, crackling "steak" 0.35, mock apple pie 0.30, thin broth 0.20, and ' + extra.name.toLowerCase() + ' at ' + (extra.board.split('|')[1] === 'ask' ? 'no extra charge, if you ask' : f2(extra.price)) + '. At the foot: "we keep this menu at par".', 'Chalked smaller, down the side, in another hand: "the cook ' + habit[0] + '".']);
  } });
  F.interact(s, A.tally[0], CT + 0.2, A.tally[1], { radius: 0.9, priority: -0.2, prompt: 'Read the tally slate', onUse: async (gm) => {
    const mine = (b) => (gm.flags && gm.flags[key + '.' + b]) || 0, hand = ['five-bar gates', 'tens', 'a careful hand', 'two hands, one neat'][seed % 4];
    const o = { hand, t: 140 + (seed % 230) + mine('toastie'), c: 90 + (seed % 170) + mine('crackling'), p: 70 + (seed % 120) + mine('pie'), x: seed % 4, k: 12 + (seed % 50), l: 41, b: 40 };
    await say(gm, lot.name, [fill(TALLY_LINES[seed % TALLY_LINES.length], o), 'At the bottom: "Regulars: ' + regs.join('; ') + '."']);
  } });
  if (RC.use) F.interact(s, RC.use.lx, RC.use.y, RC.use.q, { radius: 1.1, priority: -0.12, prompt: RC.use.prompt, onUse: (gm) => say(gm, lot.name, RC.use.lines) });
  F.interact(s, cornerSide * (iw - 0.5), 1.7, (cq0 + cq1) / 2 + 0.6, { radius: 1.0, priority: -0.18, prompt: 'Read the chalk notice', onUse: (gm) => { if (rid === 'kitchens' && nbk[0] === 'No Count talk') custom(gm, 'Yes, we know'); return say(gm, lot.name, ['"' + nbk[0] + (nbk.length > 1 ? ': ' + nbk.slice(1).join(', ') : '') + '."']); } });

  // ---- sound and the zone ----
  const kw = F.L(Lm[0], Lm[1]);
  if (openNow) s.loop('kitchen', kw[0], 1.1, kw[1], { vol: rid === 'stillwater' ? 0.04 : kit ? 0.14 : 0.09, radius: 7 });
  if (openNow && kit) s.loop('steam', kw[0], 2.2, kw[1], { vol: 0.06, radius: 5 });
  if (openNow && rid !== 'stillwater') { const mw = F.L(0, D * 0.4); s.loop('murmur', mw[0], 1.2, mw[1], { vol: kit || rid === 'lodgings' ? 0.16 : 0.09, radius: 7, param: kit ? 0.25 : 0.12 }); }
  s.zoneBox({ id: lot.id, place: 'rue-blightbar', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: lot.name, sub: info.name + ' · ' + (openNow ? 'blight menu · we keep it at par' : 'shut till ' + hhmm(hours[0])), ambience: openNow ? 'shop' : 'quiet', reverb: kit ? 'tile' : rid === 'stillwater' ? 'felt' : 'room', cell: info.key, trade: lot.trade, front: lot.front });
  M.done(rid + ' ' + layout + (openNow ? ' open' : ' shut') + ' signs ' + F.signMs.toFixed(1) + ' ms');
}

registerLot('shop.blightbar', buildBar);
export const place = { id: 'rue-lots-shops-blight', name: 'Rue: the blight bar', order: 2, always: true, build() {} };
