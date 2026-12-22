// special.parbook: the quarter's copy of the par book (content/drums/rue.md §5 parbook, large, 24 by 20). One long
// wall of slate ruled into years 20 to 26 and days in tens, with the quarter's guesses chalked on; a favourite board
// over the door; a reading table with the week's Count sheet; a counter with a stake tin and ledger; a small Count copy
// whose last digits turn over with the game clock. The thing to take part in: chalk a guess on the guest slate.
import { registerLot } from '../../city/lots.js';
import { local, meter, bigFront, windowsIn, walkways, tell, toast, choose } from '../../places/lots_market_kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { RUE, regionOf, pick, someone, firstOf, within, hourOf, custom, bump, flag, setFlag, lookNow, mover, onSurface, word, wordW, readDir, n0 } from './lots_special_kit.js';
import { PB_NAMES, PB_SUBS, FAVOURITE, SUM_CARD, ODD_BET, KEEPER, KEEPER_BY, KEEPER_SHUT, ELDERS, COUNT_LINES, GUEST_ASK, GUEST_DONE, GUEST_AGAIN } from './lots_special_parbook_words.js';

const H1 = 3.2, Y0 = 20, NY = 7;

// The Count, live from 217,004,318 at 07:41 on day one: down one every 19 s, up one every 70 s.
export function countNow(game) {
  const c = game && game.clock; if (!c) return 217004318;
  const sec = ((c.day - 1) * 1440 + (c.minutes !== undefined ? c.minutes : c.hours * 60) - 461) * 60;
  return 217004318 - Math.floor(sec / 19) + Math.floor(sec / 70);
}

registerLot('special.parbook', async (s, lot, plan, game, tick) => {
  const T = meter(s, game, 'rue parbook ' + lot.id, tick);
  try { await build(s, lot, plan, game, T); } finally { T.done(); }
});

async function build(s, lot, plan, game, T) {
  const L = local(s, lot), info = plan.info, g = s.g, W = L.W, D = L.D, seed = lot.seed >>> 0, r = new Rng(seed ^ 0xbab0);
  const rid = regionOf(info, 'kitchens'), look = lookNow(seed), pal = look.pal, h = hourOf(game);
  const open = within(h, 10, 22), night = !within(h, 6.5, 22.5);
  const name = pick(seed, 1, PB_NAMES).replace('{n}', info.name), keeper = someone(r);
  const nGuess = { kitchens: 150, handsels: 120, middlings: 90, lodgings: 130, fallows: 45 }[rid] || 80;
  const layout = seed % 3, flip = layout === 1, P = (p) => (flip ? W - p : p);
  const wallT = rid === 'handsels' ? mixHex(pal.wall, RUE.rose, 0.2) : rid === 'kitchens' ? RUE.ktile : pal.wall;
  T.lap('plan');

  // ---------------- front and shell ----------------
  const dw = 2.2, dp0 = layout === 2 ? W * 0.3 - dw / 2 : W / 2 - dw / 2;
  const wins = windowsIn(0.8, dp0 - 0.6, 1.5, 1.0).concat(windowsIn(dp0 + dw + 0.6, W - 0.8, 1.5, 1.0));
  await bigFront(L, lot, { door: [dp0, dw, 2.6], wins, sill: 0.8, top: 2.4, fin: look.fin, frame: RUE.black,
    inner: { tint: wallT, mat: rid === 'kitchens' ? 'tile' : 'plaster', dado: { h: 0.9, mat: 'wood', tint: shadeHex(RUE.fallow, 0.85) } },
    fascia: { kind: 'fascia', text: name.toUpperCase(), sub: pick(seed, 2, PB_SUBS), palette: [RUE.black, RUE.cream, RUE.flower] }, fasciaW: Math.min(4, W * 0.18) }, T);
  L.floor(0, 0.27, W, D, 0, rid === 'handsels' ? 'carpet' : rid === 'middlings' ? 'terrazzo' : 'planks', rid === 'handsels' ? RUE.rose : rid === 'middlings' ? RUE.cream : RUE.maple);
  L.ceiling(0, 0.27, W, D, H1, 'paint', RUE.white);
  const wo = { tint: wallT, mat: rid === 'kitchens' ? 'tile' : 'plaster', dado: { h: 0.9, mat: 'wood', tint: shadeHex(RUE.fallow, 0.85) }, skirt: RUE.grey };
  L.wallQ(0.08, 0.27, D, 0, H1, wo); L.wallQ(W - 0.08, 0.27, D, 0, H1, wo); L.wallP(D - 0.08, 0, W, 0, H1, { tint: wallT });
  await T();
  T.lap('shell');

  // ---------------- the long slate on the back wall: years across, days in tens down ----------------
  const sq = D - 0.19, sp0 = 0.9, sp1 = W - 0.9, sy0 = 0.35, sy1 = 2.95, hdr = 0.3, cw = (sp1 - sp0) / NY;
  const S = onSurface('p', sq, -1, 0.004), dir = readDir(L, 'p', -1);
  // reading order: years run the way a reader's right hand goes
  const colU = (k) => (dir > 0 ? sp0 + cw * k : sp1 - cw * k);
  const dayV = (d) => sy1 - hdr - (sy1 - hdr - sy0) * (d / 366);
  s.structure(() => { g.mat('slate', RUE.board); L.box(sp0, sy0, sq, sp1, sy1, sq + 0.03); g.mat('wood', RUE.fallow); L.box(sp0 - 0.05, sy0 - 0.06, sq - 0.06, sp1 + 0.05, sy0, sq + 0.03); L.box(sp0 - 0.05, sy1, sq - 0.02, sp1 + 0.05, sy1 + 0.05, sq + 0.03); });
  s.deco(() => {
    g.mat('plain', mixHex(RUE.chalk, RUE.board, 0.45), { rough: 0.5 });
    for (let k = 1; k < NY; k++) { const u = colU(k); L.box(u - 0.006, sy0 + 0.02, sq - 0.004, u + 0.006, sy1 - 0.02, sq); }
    for (let d = 0; d <= 360; d += 10) { const v = dayV(d); L.box(sp0 + 0.02, v - (d % 50 ? 0.0015 : 0.003), sq - 0.004, sp1 - 0.02, v + (d % 50 ? 0.0015 : 0.003), sq); }
    g.mat('plain', RUE.chalk, { rough: 0.4 });
    for (let k = 0; k < NY; k++) { const u = colU(k) + dir * cw * 0.5, t = 'YEAR ' + (Y0 + k); word(L, S, t, u - dir * wordW(t) * 0.15 / 2, sy1 - hdr + 0.08, 0.15, { dir, r: 0.008, segs: 3 }); }
    for (let d = 50; d <= 350; d += 50) { const t = String(d); word(L, S, t, colU(0) + dir * 0.04, dayV(d) - 0.03, 0.06, { dir, r: 0.004, segs: 3 }); }
  });
  await T();
  // the guesses: a cross, a stroke of initials, and a stake mark, clustered round year 23 (day 150 and day 18)
  const guesses = [];
  for (let k = 0; k < nGuess; k++) {
    const u = r.next(); let y, d;
    if (u < 0.42) { y = 23; d = Math.round(150 + (r.next() + r.next() + r.next() - 1.5) * 60); }
    else if (u < 0.6) { y = 23; d = Math.round(18 + (r.next() - 0.5) * 30); }
    else if (u < 0.78) { y = 22 + (r.next() < 0.5 ? 0 : 2); d = r.i(0, 365); }
    else { y = Y0 + r.i(0, NY - 1); d = r.i(0, 365); }
    if (rid === 'handsels' && r.chance(0.3)) { y = 24 + r.i(0, 2); }
    if (rid === 'lodgings' && r.chance(0.3)) { y = 20 + r.i(0, 1); }
    guesses.push([Math.min(NY - 1, Math.max(0, y - Y0)), ((d % 366) + 366) % 366, r.f(0.1, 0.85)]);
  }
  s.deco(() => {
    g.mat('plain', RUE.chalk, { rough: 0.4 });
    for (const [k, d, f] of guesses) {
      const u = colU(k) + dir * cw * f, v = dayV(d), x = 0.018;
      L.tube([S(u - dir * x, v - x), S(u + dir * x, v + x)], 0.0035, { segs: 3 }); L.tube([S(u - dir * x, v + x), S(u + dir * x, v - x)], 0.0035, { segs: 3 });
      L.tube([S(u + dir * 0.03, v - 0.008), S(u + dir * 0.06, v + 0.01), S(u + dir * 0.085, v - 0.006)], 0.003, { segs: 3 });
    }
  });
  await T();
  T.lap('slate');

  // ---------------- the small Count copy on a side wall: black, cream lettering, the PEOPLE line live ----------------
  const cP = flip ? W - 0.17 : 0.17, cOut = flip ? -1 : 1, cQ = D * 0.42, CS = onSurface('q', cP + cOut * 0.03, cOut, 0.004), cdir = readDir(L, 'q', cOut);
  s.structure(() => { g.mat('paint', RUE.black, { rough: 0.2 }); L.box(Math.min(cP, cP + cOut * 0.03), 1.1, cQ - 1.1, Math.max(cP, cP + cOut * 0.03), 2.6, cQ + 1.1); });
  const cu0 = cQ - cdir * 1.0, dH = 0.14, step = (0.6 + 0.22) * dH;
  s.deco(() => {
    g.mat('plain', RUE.cream, { rough: 0.3 });
    word(L, CS, 'THE COUNT', cu0, 2.35, 0.12, { dir: cdir, r: 0.008, segs: 3 });
    word(L, CS, 'RUE YEAR 9', cu0, 2.13, 0.09, { dir: cdir, r: 0.006, segs: 3 });
    word(L, CS, 'PEOPLE', cu0, 1.85, 0.09, { dir: cdir, r: 0.006, segs: 3 });
    word(L, CS, 'SHARES 200,000,000', cu0, 1.42, 0.08, { dir: cdir, r: 0.005, segs: 3 });
    word(L, CS, 'PAR IN ABOUT 14', cu0, 1.22, 0.08, { dir: cdir, r: 0.005, segs: 3 });
    g.mat('plain', mixHex(RUE.chalk, RUE.black, 0.15), { rough: 0.5 });
    word(L, CS, 'YES, WE KNOW.', cu0 + cdir * 0.3, 0.92, 0.07, { dir: cdir, r: 0.005, segs: 3 });
  });
  // the number: 11 places "217,004,318"; the first eight are drawn now, the last three are movers, one per digit
  const nAt = (i) => cu0 + cdir * (0.7 + i * step), nV = 1.62;
  const c0 = countNow(game), str0 = n0(c0);
  s.deco(() => { g.mat('plain', RUE.cream, { rough: 0.3 }); for (let i = 0; i < str0.length - 3; i++) word(L, CS, str0[i], nAt(i), nV, dH, { dir: cdir, r: 0.009, segs: 3 }); });
  const digits = [];
  for (let pos = 0; pos < 3; pos++) {
    const row = [];
    for (let dg = 0; dg < 10; dg++) { const m = mover(L, [cP, nV, cQ], (H) => { H.mat('plain', RUE.cream, { rough: 0.3 }); word({ tube: H.tube }, CS, String(dg), nAt(str0.length - 3 + pos), nV, dH, { dir: cdir, r: 0.009, segs: 3 }); }, { radius: 1.2 }); if (m) m.hide(true); row.push(m); }
    digits.push(row);
    await T();
  }
  let shown = '';
  const showCount = (v) => { const t = String(v).slice(-3); if (t === shown) return false; for (let pos = 0; pos < 3; pos++) for (let dg = 0; dg < 10; dg++) if (digits[pos][dg]) digits[pos][dg].hide(String(dg) !== t[pos]); shown = t; return true; };
  showCount(c0);
  let acc = 0;
  s.every((dt, gm) => { acc += dt; if (acc < 1.5) return; acc = 0; if (showCount(countNow(gm || game))) L.sfx(gm || game, 'shutter', cP + cOut * 0.3, 1.7, cQ, { vol: 0.12, rate: 1.6 }); });
  await T();
  T.lap('count');

  // ---------------- the room: the favourite board, the sum card, the odd bet, the reading table, the counter, the guest slate ----------------
  L.sign({ kind: 'board', title: 'THE FAVOURITE', lines: FAVOURITE }, dp0 + dw / 2, 2.85, 0.36, [0, 1], { w: 1.5, h: 0.5 });
  // the sum card and Nnamdi's card, pinned at the slate's ends
  const cardU = colU(0) - dir * 0.35, oddU = colU(NY) + dir * 0.35;
  s.detail(() => {
    g.mat('paper', RUE.paper); L.box(Math.min(cardU - 0.25, cardU + 0.25), 1.5, sq - 0.005, Math.max(cardU - 0.25, cardU + 0.25), 1.85, sq); 
    g.mat('paper', '#f4e9c8'); L.box(Math.min(oddU - 0.18, oddU + 0.18), 1.2, sq - 0.005, Math.max(oddU - 0.18, oddU + 0.18), 1.45, sq);
    g.mat('plain', '#4f6b8a'); for (let k = 0; k < 4; k++) L.box(Math.min(cardU - 0.2, cardU + 0.15), 1.78 - k * 0.07, sq - 0.008, Math.max(cardU - 0.2, cardU + 0.15), 1.785 - k * 0.07, sq - 0.005);
    g.mat('plain', '#c9552e'); for (let k = 0; k < 3; k++) L.box(Math.min(oddU - 0.14, oddU + 0.1), 1.39 - k * 0.06, sq - 0.008, Math.max(oddU - 0.14, oddU + 0.1), 1.395 - k * 0.06, sq - 0.005);
  });
  // the reading table, with the week's Count sheet and pencils
  const tP = W * 0.5 + (layout === 2 ? 2 : 0), tQ = D * 0.52, nChairs = rid === 'handsels' ? 8 : 6;
  s.furniture(() => {
    L.prop('table', tP, 0, tQ, 0, { w: 3.0, d: 1.1, h: 0.74, wood: shadeHex(RUE.fallow, 0.95), legs: 'turned' });
    for (let k = 0; k < nChairs / 2; k++) for (const sd of [-1, 1]) L.prop('chair', tP - 1.0 + k * (2.0 / Math.max(1, nChairs / 2 - 1)), 0, tQ + sd * 0.85, sd > 0 ? Math.PI : 0, { wood: RUE.fallow, back: 'slat' }, { noSpots: true });
  });
  s.detail(() => { for (let k = 0; k < 5; k++) { g.mat('paper', k ? '#efe8d4' : RUE.white); L.box(tP - 1.2 + k * 0.55, 0.74, tQ - 0.2 + (k % 2) * 0.1, tP - 0.9 + k * 0.55, 0.745, tQ + 0.2 + (k % 2) * 0.1); g.mat('wood', RUE.flower); L.tube([[tP - 1.0 + k * 0.55, 0.75, tQ + 0.25], [tP - 0.85 + k * 0.55, 0.75, tQ + 0.32]], 0.004, { segs: 3 }); } });
  const sits = []; for (let k = 0; k < nChairs / 2; k++) for (const sd of [-1, 1]) sits.push([tP - 1.0 + k * (2.0 / Math.max(1, nChairs / 2 - 1)), tQ + sd * 0.95, sd > 0 ? Math.PI : 0]);
  // the counter with the stake tin and the ledger
  const kP = P(W - 3.2), kQ = 2.4;
  s.furniture(() => {
    g.mat('wood', shadeHex(RUE.fallow, 0.9), { rough: -0.1 }); L.box(kP - 1.3, 0, kQ - 0.3, kP + 1.3, 1.0, kQ + 0.3, { bevel: 0.01 }); g.mat('wood', shadeHex(RUE.fallow, 1.1)); L.box(kP - 1.35, 1.0, kQ - 0.35, kP + 1.35, 1.04, kQ + 0.35);
    g.mat('cast', '#9a968c', { rough: -0.3 }); L.box(kP - 0.75, 1.04, kQ - 0.1, kP - 0.45, 1.2, kQ + 0.12, { bevel: 0.01 }); g.mat('paint', RUE.flower); L.box(kP - 0.7, 1.2, kQ - 0.04, kP - 0.5, 1.205, kQ + 0.06);
    g.mat('paper', '#efe6cc'); L.box(kP - 0.1, 1.04, kQ - 0.2, kP + 0.55, 1.08, kQ + 0.2); g.mat('panel', RUE.black); L.box(kP - 0.11, 1.035, kQ - 0.21, kP - 0.08, 1.082, kQ + 0.21);
  });
  L.solid(kP - 1.35, 0, kQ - 0.35, kP + 1.35, 1.04, kQ + 0.35);
  // the guest slate by the door: years across, a few rows, the guests' G's
  // on the side wall across from the Count copy, near the front
  const gwP = flip ? 0.17 : W - 0.17, gOut = flip ? 1 : -1, gsP = 5.6, GS = onSurface('q', gwP + gOut * 0.03, gOut, 0.004), gdir = readDir(L, 'q', gOut);
  const gw = 1.4, gu0 = gsP - gdir * gw / 2, gy0 = 1.0, gy1 = 1.9;
  s.structure(() => { g.mat('slate', RUE.board); L.box(Math.min(gwP, gwP + gOut * 0.03), gy0 - 0.03, gsP - gw / 2 - 0.03, Math.max(gwP, gwP + gOut * 0.03), gy1 + 0.03, gsP + gw / 2 + 0.03); });
  const gCol = (y) => gu0 + gdir * (gw * ((y - Y0) + 0.5) / NY), gRow = (d) => gy1 - 0.12 - (gy1 - gy0 - 0.16) * (d / 366);
  s.deco(() => {
    g.mat('plain', RUE.chalk, { rough: 0.4 });
    for (let y = Y0; y < Y0 + NY; y++) word(L, GS, String(y), gCol(y) - gdir * 0.03, gy1 - 0.08, 0.05, { dir: gdir, r: 0.004, segs: 3 });
    for (let k = 0; k < 14; k++) { const y = Y0 + r.i(0, NY - 1), d = r.i(0, 365), u = gCol(y) + gdir * r.f(-0.05, 0.05), v = gRow(d); word(L, GS, 'G', u, v, 0.04, { dir: gdir, r: 0.003, segs: 3 }); }
  });
  const guestKey = 'rue.par.guess.' + info.key;
  const mine = mover(L, [gwP, 1.4, gsP], (H) => { H.mat('plain', RUE.flower, { rough: 0.4 }); word({ tube: H.tube }, GS, 'G', gsP, 1.4, 0.05, { dir: gdir, r: 0.005, segs: 3 }); H.tube([GS(gsP - gdir * 0.03, 1.39), GS(gsP + gdir * 0.06, 1.39)], 0.004, { segs: 3 }); }, { radius: 0.6 });
  const placeMine = (y, d) => { if (!mine) return; const u = gCol(y), v = gRow(d); mine.to(gwP, v, u); mine.hide(false); };
  if (mine) { const f = flag(game, guestKey); if (f) placeMine(f[0], f[1]); else mine.hide(true); }
  await T();
  T.lap('room');

  // ---------------- light ----------------
  const roomClip = L.clip(0.1, 0, 0.27, W - 0.1, H1, D - 0.1), pw = open ? 1.1 : night ? 0.2 : 0.45;
  L.glowBox(0.1, 0, 0.27, W - 0.1, H1, D - 0.1, { sky: '#fff0d6', ground: '#c9a57c', power: open ? 0.3 : 0.1 });
  // a picture-light rail along the slate, the table's pendants, the counter's lamp
  L.lamp('strip', P(1.4), H1 - 0.3, D - 0.9, { to: [P(W - 1.4), H1 - 0.3, D - 0.9], K: 3400, power: open ? 0.5 : 0.12, glow: 1.4, clip: roomClip });
  for (const dx of [-0.9, 0.9]) if (open || dx < 0) L.lamp('globe', tP + dx, H1, tQ, { drop: 1.2, r: 0.2, K: 2800, power: pw * 0.7, range: 4.5, clip: roomClip });
  if (open) L.lamp('globe', kP, H1, kQ, { drop: 0.9, K: 2900, power: 0.6, range: 4, clip: roomClip });
  T.lap('light');

  // ---------------- people ----------------
  if (open) {
    L.spot('counter', kP, 0, kQ + 0.75, Math.PI, { tags: ['rue-parbook', 'write'] });
    const nSit = rid === 'handsels' ? sits.length : Math.ceil(sits.length / 2);
    for (let k = 0; k < nSit; k++) L.spot('sit', sits[k][0], 0.45, sits[k][1], sits[k][2], { tags: ['read', 'rue-parbook', rid === 'handsels' ? 'elders' : 'quiet'] });
    const nStand = rid === 'kitchens' ? 4 : rid === 'lodgings' ? 3 : 2;
    for (let k = 0; k < nStand; k++) L.spot('stand', colU(3) + dir * (k - 1) * 1.6 + dir * cw * 0.5, 0, D - 1.3, 0, { tags: ['board', 'rue-parbook'] });
    L.spot('stand', cP + cOut * 1.2, 0, cQ, cOut > 0 ? -Math.PI / 2 : Math.PI / 2, { tags: ['board', 'rue-parbook'] });
  }

  // ---------------- walkways, sound, zone ----------------
  const dm = dp0 + dw / 2;
  walkways(L, [[[dm, -0.7], [dm, 1.2], [dm, 3.6]], [[1.6, 3.6], [W - 1.6, 3.6]], [[1.6, 3.6], [1.6, D - 1.3], [W - 1.6, D - 1.3], [W - 1.6, 3.6]], [[tP, 3.6], [tP, tQ - 1.4]]], 1.2);
  if (open) L.loop('murmur', W / 2, 1.2, D / 2, { vol: rid === 'kitchens' ? 0.22 : 0.1, radius: 12, param: rid === 'kitchens' ? 0.45 : 0.15 });
  s.zoneBox({ id: lot.id, place: 'rue-parbook', box: [lot.x0, -0.5, lot.z0, lot.x1, H1, lot.z1], name, sub: info.name + ' · ' + (open ? 'stakes from a tenth to two kays' : 'shut till ten'), ambience: 'quiet', reverb: 'room', cell: info.key });
  await T();

  // ---------------- things to do ----------------
  const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
  act(colU(3) + dir * cw * 0.5, 1.6, D - 1.2, 3.0, 'Read the slate', (gm) => {
    const n = bump(gm, 'rue.par.slate.' + info.key), y23 = guesses.filter((x) => x[0] === 3).length;
    tell(gm, name, [n === 1 ? 'Years 20 to 26 across, days down in tens. ' + guesses.length + ' guesses in chalk, each with initials and a stake mark. Year 23 holds ' + y23 + ' of them, thickest round day 150 and again round day 18.' : pick(seed + n, 3, ['Year 26 has three crosses and a drawing of a hat.', 'Somebody has written "day 151" next to every "day 150", in very small chalk.', 'A cross in year 20 has been rubbed out by its owner. The ghost of it is still there.', 'Near the bottom of year 24, one cross with a stake mark of two kays and a small, firm initial.'])]);
    custom(gm, 'The par book');
  });
  act(cardU, 1.6, D - 0.9, 1.2, 'Read the sum card', (gm) => tell(gm, name, SUM_CARD));
  act(oddU, 1.3, D - 0.9, 1.2, 'Read the card off the edge of the slate', (gm) => tell(gm, name, ODD_BET));
  act(dm, 2.2, 1.2, 1.6, 'Read the favourite board', (gm) => tell(gm, name, FAVOURITE.map((x) => x + '.')));
  act(cP + cOut * 0.9, 1.6, cQ, 1.6, 'Look at the Count', (gm) => { const c = countNow(gm); tell(gm, name, [COUNT_LINES[0], 'PEOPLE ' + n0(c) + ' · OVER ' + n0(c - 200000000) + ' · ' + ((c - 200000000) / 2000000).toFixed(1) + '%', COUNT_LINES[2], COUNT_LINES[1]]); custom(gm, 'Yes, we know'); });
  act(kP, 1.2, kQ - 0.6, 1.8, 'Talk to the keeper', (gm) => {
    const hh = hourOf(gm); if (!within(hh, 10, 22)) { tell(gm, firstOf(keeper), [pick(seed + Math.floor(hh), 4, KEEPER_SHUT)]); return; }
    const pool = KEEPER.concat(KEEPER_BY[rid] || []), n = bump(gm, 'rue.par.keeper.' + info.key);
    tell(gm, firstOf(keeper), [n === 1 ? KEEPER[0] : pool[(seed + n * 5) % pool.length]]);
  });
  act(tP, 1.1, tQ - 1.2, 1.8, 'Look over the reading table', (gm) => { const n = bump(gm, 'rue.par.table.' + info.key), L2 = ELDERS[(seed + n) % ELDERS.length]; tell(gm, name, L2); if (L2[1] === '"At par."') custom(gm, 'At par'); });
  act(gwP + gOut * 0.9, 1.3, gsP, 1.4, (gm) => (flag(gm, guestKey) ? 'Look at your guess' : 'Chalk a guess on the guest slate'), async (gm) => {
    const f = flag(gm, guestKey); if (f) { toast(gm, pick(seed + f[0] + f[1], 5, GUEST_AGAIN)); return; }
    const y = await choose(gm, null, GUEST_ASK + ' Which year?', Array.from({ length: NY }, (_, k) => ({ label: 'Year ' + (Y0 + k) + (Y0 + k === 23 ? ' (the favourite)' : ''), value: Y0 + k })));
    if (!y) return;
    const d = await choose(gm, null, 'Year ' + y + '. Which day?', [18, 90, 150, 220, 300, 360].map((x) => ({ label: 'Day ' + x + (y === 23 && x === 150 ? ' (the favourite)' : y === 23 && x === 18 ? ' (the plain sum)' : ''), value: x })));
    if (!d) return;
    setFlag(gm, guestKey, [y, d]); placeMine(y, d); L.sfx(gm, 'chalk', gwP, 1.4, gsP, { vol: 0.6 });
    toast(gm, 'Year ' + y + ', day ' + d + '. ' + pick(seed + y * 7 + d, 6, GUEST_DONE), 'gain'); custom(gm, 'The par book');
  });
  T.lap('use');
}

export const place = { id: 'rue-lots-parbook', name: 'Rue: par books', order: 2, always: true, build() {} };
