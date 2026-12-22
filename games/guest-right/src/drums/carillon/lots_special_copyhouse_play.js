// special.copyhouse: what stands in the plan lots_special_copyhouse.js made: the double row of desks and its lamps, the
// free desk and the master desk at the row's end, the lending room inside the door, the binding and sorting room; then
// the light by the hour, the people, the walkways and the zones. The things to do are in lots_special_copyhouse_uses.js.
import { Rng, shadeHex } from '../../core/util.js';
import { pick } from '../../places/lots_quiet_kit.js';
import { CR, mover, tally } from './lots_special_kit.js';
import { DK, LAMP_AT, sheetMover, penMover, roundMelody, frameAt, counter, boardStand, pulpCrate, bindingBench, draftEasel, homework, pegRail, drawerFace } from './lots_special_copyhouse_parts.js';
import { boardLines, doorNotice, PIECES, VOICES } from './lots_special_copyhouse_words.js';
import { SOUND } from './sound.js';
import { addUses } from './lots_special_copyhouse_uses.js';

const PITCH = DK.PITCH, GAP = 2.0;
const SASHES = [[CR.plum, CR.gold], [CR.plum, CR.cream], [CR.indigo, CR.primrose], [CR.plum, CR.violet], ['#7a2a30', CR.cream], [CR.slate, CR.cream]];
const COATS = [CR.primrose, CR.primrose, '#d9a441', CR.slate, '#8a4a3a', CR.cream];

export async function addCopying(c) {
  const { s, L, g, W, D, R, r, seed, game, H, Hd, uLo, uEnd, T } = c;
  c.movers = [];
  const shadeT = CR.pewter, lampHex = R === 'peal' ? '#ffd9a6' : '#ffe6bd';
  // ---------------- the double row: two rows of up to twenty, back to back, lamps down the spine ----------------
  const len = uEnd - 0.6 - uLo, n = Math.max(4, Math.min(20, Math.floor((len - GAP) / PITCH))), n1 = Math.ceil(n / 2);
  // a long hall keeps its row up against the end desks; the floor left at the head holds the checking tables
  const spare = len - (n * PITCH + GAP), u0 = uLo + (spare > 5 ? spare - 0.4 : spare / 2) + PITCH / 2;
  c.checks = spare > 5 ? await checkingTables(c, uLo + 0.9, uLo + spare - 2.2) : [];
  const us = []; for (let i = 0; i < n; i++) us.push(u0 + i * PITCH + (i >= n1 ? GAP : 0));
  c.rowU = [us[0] - 0.7, us[n - 1] + 0.7]; c.gapU = (us[n1 - 1] + us[n1]) / 2;
  const desks = [];
  for (let i = 0; i < n; i++) for (const sg of [-1, 1]) {
    const dc = H(us[i], sg * 0.48), dd = Hd(0, sg), ch = H(us[i], sg * 1.26), cd = Hd(0, -sg);
    desks.push({ i, s: sg, u: us[i], p: dc[0], q: dc[1], yaw: L.yaw(dd[0], dd[1]), chair: { p: ch[0], q: ch[1], yaw: L.yaw(cd[0], cd[1]) }, vk: (i * 7 + (sg > 0 ? 3 : 0) + seed) % 3 });
  }
  // the desk the guest watches: on the aisle a guest comes in by, near the door's line (or the head of the row)
  const wantU = c.rowAxis === 'p' ? c.doorP + 1.6 : us[1], ws = c.rowAxis === 'p' ? -1 : 1;
  let watch = null; for (const d of desks) if (d.s === ws && (!watch || Math.abs(d.u - wantU) < Math.abs(watch.u - wantU))) watch = d;
  c.watch = watch; c.desks = desks; c.nDesks = desks.length;
  for (const d of desks) {
    const isW = d === watch;
    d.lit = c.open ? (isW || r.next() > 0.12) : c.late ? isW : false;
    d.v = c.shut ? 4 : isW ? 0 : c.late ? 4 : 1 + (r.next() < 0.5 ? 1 : r.next() < 0.5 ? 0 : 2);
    d.vk = (d.v + seed) % 3;            // one look per state of the sheet: few prop variants to build
    L.prop('carillon.copydesk', d.p, 0, d.q, d.yaw, { wood: c.wood, shade: shadeT, lit: d.lit, lampHex, v: d.v, seed: d.vk, bass: d.vk === 2 }, {});
    L.prop('chair', d.chair.p, 0, d.chair.q, d.chair.yaw + (c.shut ? 0 : r.f(-0.15, 0.15)), { back: 'slat', wood: shadeHex(c.wood, 1.1), seat: R === 'peal' ? '#8a6a8a' : '#d9c08a' }, { noSpots: true });
    if (d.i % 4 === 3 && d.s > 0) await T();
  }
  await T();
  // the spine: a low upstand down the middle of each half with ink and rules on it, and the felt runner underfoot
  s.structure(() => {
    for (const [a, b] of [[c.rowU[0], c.gapU - GAP / 2 + 0.2], [c.gapU + GAP / 2 - 0.2, c.rowU[1]]]) {
      g.mat('wood', shadeHex(c.wood, 0.8)); const p0 = H(a, -0.03), p1 = H(b, 0.03); L.box(Math.min(p0[0], p1[0]), DK.BY, Math.min(p0[1], p1[1]), Math.max(p0[0], p1[0]), DK.BY + 0.16, Math.max(p0[1], p1[1]));
    }
  });
  for (const sg of [-1, 1]) { const a = H(c.rowU[0] - 0.4, sg * 2.2), b = H(c.rowU[1] + 0.4, sg * 3.6); L.floor(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), 0.008, 'felt', R === 'peal' ? shadeHex(CR.plum, 0.9) : shadeHex(CR.slate, 1.05), { noCollide: true }); }
  await T();
  // the watched desk's sheet: a copyist halfway down it (the guest may watch a new one from the start)
  if (!c.shut) {
    const k0 = c.late ? 0.62 : r.f(0.25, 0.7);
    c.ws = sheetMover(L, watch, { r: new Rng(seed ^ 0x5a5a), bass: R === 'peal' || watch.vk === 2, melody: null });
    if (c.ws) { c.ws.show(c.ws.n * k0); c.movers.push(c.ws.m); }
    c.pen = penMover(L, watch); if (c.pen) c.movers.push(c.pen);
  }
  await T();

  // ---------------- the row's end: the free desk, the master desk, homework (lending) or the drafting easel (peal) ----------------
  const fu = uEnd + 1.6, toRow = Hd(-1, 0), back = Hd(1, 0);
  const mk = (v) => { const dc = H(fu, v), ch = H(fu + 0.78, v); return { p: dc[0], q: dc[1], yaw: L.yaw(back[0], back[1]), chair: { p: ch[0], q: ch[1], yaw: L.yaw(toRow[0], toRow[1]) } }; };
  const free = mk(-2.6), master = mk(2.6); c.free = free; c.master = master;
  const left = !!(game.flags && game.flags['cr.copyhouse.left:' + c.info.key]);
  L.prop('carillon.copydesk', free.p, 0, free.q, free.yaw, { wood: c.wood, shade: shadeT, lit: c.open, lampHex, v: c.shut ? 4 : 0, seed: 0 }, {});
  L.prop('chair', free.chair.p, 0, free.chair.q, free.chair.yaw, { back: 'slat', wood: shadeHex(c.wood, 1.1), seat: '#d9c08a' }, { noSpots: true });
  L.prop('carillon.copydesk', master.p, 0, master.q, master.yaw, { wood: shadeHex(c.wood, 0.9), shade: CR.bronze, lit: c.open, lampHex, v: c.shut ? 4 : 3, seed: 1 }, {});
  L.prop('chair', master.chair.p, 0, master.chair.q, master.chair.yaw, { back: 'hoop', wood: shadeHex(c.wood, 0.9), seat: '#8a6a8a' }, { noSpots: true });
  // the guest's sheet of the round, on the free desk: hidden until copied (or shown whole, if it was left here this visit)
  if (!c.shut) {
    c.fs = sheetMover(L, free, { r: new Rng(seed ^ 0x77), melody: roundMelody(SOUND.music.theme), breaths: [8], tick: '#8b8790' });
    if (c.fs) { c.fs.show(left ? c.fs.n : 0); c.movers.push(c.fs.m); }
  }
  // a card standing on the master desk's back strip (Hollis's tick)
  s.detail(() => {
    const A = frameAt(L, master.p, master.q, back[0], back[1]);
    g.mat('wood', '#3a2e26'); A.box(0.05, DK.BY, -0.47, 0.27, DK.BY + 0.17, -0.45);
    g.mat('paper', CR.cream); A.box(0.07, DK.BY + 0.02, -0.452, 0.25, DK.BY + 0.15, -0.448, { faces: A.face(1) });
  });
  const midE = H(fu + 1.0, 0);
  c.endThing = R === 'lending' ? homework(L, midE[0], midE[1], toRow[0], toRow[1], new Rng(seed ^ 0x33)) : draftEasel(L, midE[0], midE[1], toRow[0], toRow[1], {});
  await T();

  await lendingRoom(c);
  await sideRoom(c);
  await addUses(c);
}

// The checking tables: long tables across the hall's head where returns are checked sheet by sheet before they go home.
async function checkingTables(c, a, b) {
  const { L, g, s, H, Hd, seed } = c, out = [], k = Math.floor((b - a) / 3.4);
  if (k < 1) return out;
  const along = Hd(1, 0), yawT = L.yaw(along[0], along[1]), step = (b - a) / k;
  for (let i = 0; i < k; i++) for (const v of [-1.15, 1.15]) {
    const u = a + step * (i + 0.5), t = H(u, v);
    L.prop('table', t[0], 0, t[1], yawT, { w: 2.4, d: 0.9, h: 0.75, wood: c.wood });
    for (const du of [-0.7, 0.7]) for (const sv of [-1, 1]) {
      const ch = H(u + du, v + sv * 0.78), cd = Hd(0, -sv), yaw = L.yaw(cd[0], cd[1]);
      L.prop('chair', ch[0], 0, ch[1], yaw, { back: 'slat', wood: shadeHex(c.wood, 1.1) }, { noSpots: true });
      out.push({ p: ch[0], q: ch[1], yaw });
      const pp = H(u + du, v + sv * 0.2); g.mat('paper', (i + du + sv + seed) % 3 ? '#efe8d6' : '#e8dcc0');
      L.box(pp[0] - 0.14, 0.75, pp[1] - 0.14, pp[0] + 0.14, 0.752 + 0.01 * ((seed + i) % 4), pp[1] + 0.14);
    }
  }
  s.flush({ tier: 'd', cast: false });
  await c.T();
  return out;
}

// ---------------- the lending room inside the door: the counter and basket, the board, the crate, the notice ----------------
async function lendingRoom(c) {
  const { L, W, R, r, seed, game, info, T, doorP, cSide } = c;
  const cp = Math.max(3.0, Math.min(W - 3.0, doorP + cSide * 3.5)), cq = 3.9;
  const ret = tally(game, 'cr.copyhouse.home:' + info.key);
  c.ctr = counter(L, cp, cq, 0, -1, { body: c.body, basket: 3 + (seed % 4) + ret });
  await T();
  // the board: figures by block (the pride line's block keeps 18,400 and 12); the guest's loans put it up and it stays up
  const pride = /18,400/.test(info.pride || '');
  const lost = pride ? 12 : [12, 12, 9, 11, 14, 7, 12, 10][seed % 8], base = pride ? 18400 : 6000 + ((seed >>> 4) % 190) * 100;
  c.lost = lost; c.outBase = base;
  const bp = Math.max(2.2, Math.min(W - 2.2, doorP - cSide * 3.3)), bq = 3.4;
  c.board = boardStand(L, bp, bq, 0, -1, { lost, wood: shadeHex(c.wood, 0.9) });
  const out = base + tally(game, 'cr.copyhouse.out:' + info.key);
  c.boardOut = out;
  const bf = c.board.A.pt(0, 0.035);
  L.sign({ kind: 'board', title: 'THE LENDING BOARD', lines: boardLines(out.toLocaleString('en-GB'), lost), palette: [CR.board, CR.cream, R === 'peal' ? CR.gold : CR.primrose] }, bf[0], c.board.y, bf[1], [0, -1], { w: 1.55, h: 1.08 });
  await T();
  // the guest's sheet of the round, pinned beside the board's figures for the week once it is left for the lending
  c.pinned = mover(L, [bp, 0, bq], (Hh) => { Hh.mat('paper', '#efe8d6'); const A = frameAt(L, bp, bq, 0, -1), a = A.pt(0.8, 0.05), b = A.pt(1.06, 0.065); Hh.box(Math.min(a[0], b[0]), 1.1, Math.min(a[1], b[1]), Math.max(a[0], b[0]), 1.45, Math.max(a[1], b[1])); Hh.mat('cast', CR.bronze); const pn = A.pt(0.93, 0.07); Hh.box(pn[0] - 0.01, 1.42, pn[1] - 0.01, pn[0] + 0.01, 1.44, pn[1] + 0.01); }, { radius: 1 });
  if (c.pinned) { c.pinned.hide(!(game.flags && game.flags['cr.copyhouse.left:' + info.key])); c.movers.push(c.pinned); }
  // the pulp crate beyond the counter's end, with its plate
  const kp = Math.max(1.2, Math.min(W - 1.2, cp + cSide * 3.1));
  c.crate = pulpCrate(L, kp, 4.0, 0, -1, new Rng(seed ^ 0x99));
  const pl = c.crate.A.pt(0, 0.32);
  L.sign({ kind: 'plate', text: 'Too tired to lend', lines: ['Thank you for your service'] }, pl[0], 0.42, pl[1], [0, -1], { w: 0.5, h: 0.2 });
  await T();
  // the notice by the door, and its chalk
  const a = 150 + (seed % 120), b = Math.round(a * (0.7 + ((seed >>> 3) % 20) / 100));
  c.notice = doorNotice(R, (seed >>> 2) % 4, a, b); c.noticeP = doorP - cSide * 1.75;
  L.sign({ kind: 'notice', title: c.notice[0], lines: c.notice.slice(1) }, c.noticeP, 1.55, 0.43, [0, 1], { w: 0.6, h: 0.74 });
  // the party wall on the counter's side: benches for the late, and a rail of sashes (peal) or children's coats (lending)
  const wp = cSide > 0 ? W - 0.2 : 0.2, wf = cSide > 0 ? -1 : 1;
  for (const q of [2.0, 4.6]) L.prop('bench', wp + wf * 0.32, 0, q, L.yaw(wf, 0), { w: 1.8, wood: shadeHex(c.wood, 1.1), back: true });
  pegRail(L, wp, 3.3, wf, 0, 5.0, R === 'peal' ? 'sash' : 'coat', R === 'peal' ? SASHES : COATS, new Rng(seed ^ 0x44));
  await T();
}

// ---------------- the back room: the binding bench, the sorting table, the proofing table, a plan chest, drying lines ----------------
async function sideRoom(c) {
  const { L, g, s, R, seed, side, T } = c, r = new Rng(seed ^ 0x1234);
  const fq = c.rowAxis === 'p' ? -1 : 0, fp = c.rowAxis === 'p' ? 0 : -1;          // facing the hall
  const sw = side.p1 - side.p0, sd = side.q1 - side.q0;
  c.bench = bindingBench(L, side.p0 + sw * 0.3, side.q0 + 1.6, 0, -1, { covers: R === 'peal' ? [CR.plum, CR.gold, CR.plum] : [CR.primrose, CR.slate, CR.primrose] });
  // the sorting table: returns in four piles, a card folder for each voice
  const st = [side.p0 + sw * 0.72, side.q0 + 1.6]; c.sort = st;
  L.prop('table', st[0], 0, st[1], L.yaw(0, -1), { w: 2.0, d: 0.9, h: 0.86, wood: shadeHex(c.wood, 1.1) });
  for (let k = 0; k < 4; k++) { g.mat('paper', [CR.cream, CR.primrose, '#cfd6dc', '#e2c4bc'][k]); const p = st[0] - 0.72 + k * 0.48, hh = 0.03 + ((seed >>> k) % 5) * 0.012; L.box(p - 0.17, 0.86, st[1] - 0.22, p + 0.17, 0.86 + hh, st[1] + 0.2); }
  s.flush({ tier: 'd', cast: true });
  // the proofing table, where a copy is checked against the master (everything twice)
  c.proof = null;
  if (sd > 7.5) {
    const pp = [side.p0 + sw * 0.5, side.q0 + Math.min(sd - 2.4, 5.2)]; c.proof = { p: pp[0], q: pp[1], seats: [] };
    L.prop('table', pp[0], 0, pp[1], 0, { w: 3.0, d: 1.0, h: 0.75, wood: c.wood });
    for (let k = 0; k < 3; k++) for (const sg of [-1, 1]) {
      const p = pp[0] - 1.0 + k * 1.0, q = pp[1] + sg * 0.8; L.prop('chair', p, 0, q, L.yaw(0, -sg), { wood: shadeHex(c.wood, 1.1) }, { noSpots: true }); c.proof.seats.push({ p, q, yaw: L.yaw(0, -sg) });
      g.mat('paper', '#efe8d6'); L.box(p - 0.13, 0.75, pp[1] + sg * 0.35 - 0.17, p + 0.13, 0.752, pp[1] + sg * 0.35 + 0.17, { faces: 'Y' });
    }
    s.flush({ tier: 'd', cast: false });
  }
  await T();
  // a plan chest of big sheets against the far wall (or the side wall), and drying lines over the room
  const pcq = side.q1 - 0.45;
  L.block(side.p0 + 1.0, 0, pcq - 0.45, side.p1 - 1.0, 1.0, pcq + 0.4, 'wood', c.wood, { bevel: 0.01 });
  drawerFace(L, { along: 'p', c: pcq - 0.45, dir: -1, a0: side.p0 + 1.05, a1: side.p1 - 1.05, y0: 0.1, y1: 0.95, colW: 1.1, rowH: 0.14, wood: c.wood, per: 3 });
  g.mat('wood', shadeHex(c.wood, 1.15)); L.box(side.p0 + 0.95, 1.0, pcq - 0.5, side.p1 - 0.95, 1.04, pcq + 0.42, { bevel: 0.006 }); s.flush({ tier: 's' });
  const lq = side.q0 + Math.min(sd - 1.6, 3.6);
  dryingLine2(c, [side.p0 + 0.8, lq], [side.p1 - 0.8, lq], 2.55, Math.round(sw / 0.55), r);
  if (sd > 9) dryingLine2(c, [side.p0 + 0.8, lq + 4.4], [side.p1 - 0.8, lq + 4.4], 2.55, Math.round(sw / 0.7), r);
  // lending: a desk copying the spinball fixtures
  c.fixtures = null;
  if (R === 'lending') {
    const fpq = [side.p0 + 1.4, side.q0 + Math.min(sd - 1.8, 3.4)];
    c.fixtures = { p: fpq[0], q: fpq[1], yaw: L.yaw(1, 0) };
    L.prop('carillon.copydesk', fpq[0], 0, fpq[1], L.yaw(1, 0), { wood: c.wood, shade: CR.pewter, lit: c.open, v: c.shut ? 4 : 2, seed: 1 }, {});
    L.prop('stool', fpq[0] + 0.85, 0, fpq[1], 0, { h: 0.62, wood: CR.primrose }, { noSpots: true });
  }
  void fq; void fp;
  await T();
}
// (a drying line, in the parts' manner, kept here so the parts file stays under its size)
function dryingLine2(c, a, b, y, n, r) {
  const { L, g } = c;
  g.mat('weave', '#cdbf9e'); L.tube([[a[0], y, a[1]], [(a[0] + b[0]) / 2, y - 0.08, (a[1] + b[1]) / 2], [b[0], y, b[1]]], 0.005, { segs: 4 });
  const ln = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / ln * 0.13, uz = (b[1] - a[1]) / ln * 0.13;
  for (let k = 0; k < n; k++) {
    if (r.next() < 0.25) continue;
    const t = (k + 0.5) / n, sag = 0.08 * 4 * t * (1 - t), pp = a[0] + (b[0] - a[0]) * t, qq = a[1] + (b[1] - a[1]) * t, yt = y - sag - 0.01;
    g.mat('paper', r.pick(['#efe8d6', '#ece2c8', '#f2ead8', '#e8dcc0'])); L.sheet([pp - ux, yt, qq - uz], [pp + ux, yt, qq + uz], [pp + ux, yt - 0.35, qq + uz], [pp - ux, yt - 0.35, qq - uz], { nu: 1, nv: 1 });
    g.mat('wood', '#b98a5a'); L.box(pp - 0.01, yt - 0.02, qq - 0.01, pp + 0.01, yt + 0.03, qq + 0.01);
  }
  L.s.flush({ tier: 'd', cast: false });
}
void PIECES; void VOICES; void pick; void LAMP_AT;
