// special.dryhands: the Dry Hands' club (content/drums/tansy.md, section 5; section 3.5 for who they are). The people
// who never served on the lines, at cards and tea on Tuesdays and Thursdays at two, and at the petition to give the High
// decks by age. Six card tables under green-shaded lamps, armchairs along one wall, a tea urn and a cake slate, and by
// the door the petition table: a ledger in two copies, a tray of gold ribbons, a slate with the drum's count. On the
// back wall a framed list of the members' trades. What the player does that the room records is written twice
// (lots_special_kit.js): the pen held for a member signing (the slate is one more, and a ribbon gone from the tray),
// a hand at table four (the table's score slate keeps the guest's line).
import { registerLot } from '../../city/lots.js';
import { walkways, windowsIn } from '../../places/lots_market_kit.js';
import { warm } from '../../world/kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { special, front, pair, nightLamp, within, someone, firstOf, n0 } from './lots_special_kit.js';
import { TS } from './lots_centre_props.js';
import { guestOf } from './lots_centre_kit.js';
import { DRUM_NAMES, NEEDED, PETITION_SAY, TRADES, TRADES_LINE, TRADES_SAY, URN_RULE, CAKES, TEA, MEMBERS, WHY, PEN_ASK, PEN_DO, PEN_AGAIN, GAMES, HAND, HAND_AGAIN,
  HOMEWORK, SHUT, COUNT, REGION_NOTE, WALL_LINE, SUBS } from './lots_special_dryhands_words.js';
import { DRYHANDS_PROPS } from './lots_special_dryhands_parts.js';

const RH = 3.4;
// how each region keeps its club (sections 2 and 3): the Stayers vellum, fern and gold, carpet underfoot and armchairs
// everywhere; the Holdings cream and green with the grandchildren in; the Stacks carbon blue, cool and quiet
const FORM = {
  stayers: { floor: ['carpet', '#4f6248'], wall: TS.vellum, dado: TS.fern, felt: TS.fern, arm: [TS.fern, TS.gold, '#6a5a3a', '#8a7a52', TS.rose], n: 6, K: 3200, baize: '#2f5a3a', trim: TS.fern, shade: '#2f6b3a', board: [TS.fern, TS.cream, TS.gold] },
  holdings: { floor: ['terrazzo', '#d8cfba'], wall: TS.cream, dado: TS.calyx, felt: TS.calyx, arm: [TS.calyx, TS.copy, TS.pink], n: 3, K: 3000, baize: '#356a40', trim: TS.calyx, shade: '#3f6b3a', board: [TS.calyx, TS.cream, TS.gold] },
  stacks: { floor: ['speckle', '#7a828c'], wall: '#e8e2d4', dado: TS.carbon, felt: TS.carbon, arm: [TS.carbon, TS.copy, '#4a5a7a'], n: 4, K: 3900, baize: '#2a5040', trim: TS.carbon, shade: '#2a5a40', board: [TS.carbon, TS.cream, TS.gold] },
};

// The hours (section 5 and the notice): cards Tuesdays and Thursdays from 14:00; the count read Thursday noon; the
// petition table open on weekdays from ten till six; shut otherwise, the chairs up.
function hoursOf(h, day) {
  if ((day === 'Tuesday' || day === 'Thursday') && within(h, 14, 17.5)) return { part: 'club', club: true, open: true, lit: 6 };
  if (day === 'Thursday' && within(h, 11.75, 13)) return { part: 'count', count: true, open: true, lit: 3 };
  if (day !== 'another day' && within(h, 10, 18)) return { part: 'open', open: true, lit: 2 };
  return { part: 'shut', shut: true, lit: 0 };
}

// The club: this block's names, the cake, the game, who keeps the table, the trades, from the lot's seed.
function clubOf(K) {
  const r = new Rng((K.seed ^ 0xd2a1) >>> 0);
  const block = K.seed % 4 === 0 ? 2140 : r.i(1720, 2190), pen = K.wroteNow('pen') ? 1 : 0;
  return { r, block: block + pen, drum: DRUM_NAMES + pen, cake: r.pick(CAKES), game: r.pick(GAMES), keeper: someone(K.seed, 51), daughter: someone(K.seed, 53),
    four: [someone(K.seed, 55), someone(K.seed, 57), someone(K.seed, 59)], trades: TRADES.map((t, i) => [t, r.i(i === 0 ? 9 : 2, i === 0 ? 18 : 9)]), members: r.i(38, 70) };
}
// The petition slate's words (section 5), the block's own count in them.
function slateLines(CL) { return ['names in this block ' + n0(CL.block), 'in the drum ' + n0(CL.drum), 'needed ' + n0(NEEDED), 'count read Thursday noon']; }

registerLot('special.dryhands', async (s, lot, plan, game, tick) => {
  const K = special(s, lot, plan, game, tick, 'dryhands');
  try { await build(K); } finally { K.done(); }
}, {});

async function build(K) {
  const { s, g, L, W, D, rid } = K, T = K.T;
  const form = FORM[rid] || FORM.stayers, hh = hoursOf(K.h, K.day), CL = clubOf(K), lay = new Rng((K.seed ^ 0x9d11) >>> 0), col = warm(form.K);
  // three arrangements: the door at either end of the front, the armchairs along either side or the back, the tables
  // in threes across, in twos across, or staggered
  const ds = lay.next() < 0.5 ? 'lo' : 'hi', arm = lay.pick(['lo', 'hi', 'back']), grid = lay.pick(['3x2', '2x3', 'stagger']);
  const doorP = ds === 'lo' ? 2.2 : W - 4.0, dw = [doorP, 1.8, 2.4], dm = doorP + 0.9;
  const clip = L.clip(0, -0.3, 0, W, RH + 0.1, D, 0.05);
  Object.assign(K, { form, hh, CL, col, ds, arm, grid, dw, dm, clipAll: clip });

  // ---------------- the front: the region's finish, the door, tall windows, the name over the door ----------------
  T.lap('front');
  const wins = ds === 'lo' ? windowsIn(dw[0] + dw[1] + 0.9, W - 0.9, 1.6, 1.0) : windowsIn(0.9, dw[0] - 0.9, 1.6, 1.0);
  await front(K, { door: dw, wins, inner: { tint: form.wall, dado: { h: 1.0, mat: 'paint', tint: form.dado } }, frame: form.trim,
    fascia: { text: 'DRY HANDS', sub: 'cards · tea · the petition', palette: form.board }, fasciaW: Math.min(3.6, W * 0.16) });
  // in petition weeks a gold ribbon on the door's knocker, outside
  s.detail(() => { g.mat('weave', TS.gold, { rough: -0.2 }); const kp = ds === 'lo' ? dw[0] + dw[1] + 0.25 : dw[0] - 0.25; L.box(kp - 0.03, 1.2, -0.08, kp + 0.03, 1.5, -0.06); L.box(kp - 0.08, 1.45, -0.08, kp + 0.08, 1.52, -0.06); });
  await T();

  // ---------------- the shell ----------------
  T.lap('shell');
  L.floor(0, 0.27, W, D, 0, form.floor[0], form.floor[1]);
  L.floor(dw[0] - 0.3, 0.27, dw[0] + dw[1] + 0.3, 1.8, 0.004, 'felt', shadeHex(form.felt, 0.8), { noCollide: true });
  const wo = { tint: form.wall, mat: 'plaster', dado: { h: 1.0, mat: 'paint', tint: form.dado }, skirt: TS.fern };
  L.wallQ(0.08, 0.3, D, 0, RH, wo); L.wallQ(W - 0.08, 0.3, D, 0, RH, wo); L.wallP(D - 0.08, 0, W, 0, RH, wo);
  L.ceiling(0.1, 0.3, W - 0.1, D - 0.1, RH, 'paint', mixHex(form.wall, '#f6f1e6', 0.6), { matOpts: { rough: -0.2, emissive: hh.shut ? 0.02 : 0.1 } });
  s.structure(() => { g.mat('wood', '#4a3a2e'); L.box(0.1, RH - 0.14, 0.4, W - 0.1, RH - 0.1, 0.45); L.box(0.1, RH - 0.14, D - 0.15, W - 0.1, RH - 0.1, D - 0.1); });
  await T();
  await tables(K);
  await walls(K);
  dress(K);
  await petition(K);
  await lights(K);
  life(K);
}

// Six card tables under green-shaded lamps, four chairs each; dealt at the club, squared on an open day, chairs up on
// the tables when shut. Table four keeps a score slate (and the guest's line, if the guest played).
async function tables(K) {
  const { s, g, L, W, D, form, hh, CL, arm, grid, col } = K, T = K.T;
  T.lap('tables');
  const x0 = 2.8 + (arm === 'lo' ? 1.4 : 0), x1 = W - 2.8 - (arm === 'hi' ? 1.4 : 0), z0 = 6.2, z1 = D - 2.9 - (arm === 'back' ? 1.4 : 0);
  const nc = grid === '2x3' ? 2 : 3, nr = 6 / nc, list = [], woods = ['#5a3a26', '#6a4a32', '#4a3a2a', '#7a5a3a'];
  for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) {
    const sx = (x1 - x0) / nc, p = x0 + (i + 0.5) * sx + (grid === 'stagger' ? (j % 2 ? 0.25 : -0.25) * sx : 0), q = z0 + (j + 0.5) * (z1 - z0) / nr;
    list.push({ n: list.length + 1, p, q, rot: ((K.seed >>> (list.length + 2)) % 3 - 1) * 0.12 });
  }
  K.tables = list; K.four = list[3];
  for (const t of list) {
    const wood = woods[(t.n + K.seed) % woods.length];
    L.prop('tansy.cardtable', t.p, 0, t.q, t.rot, { baize: form.baize, wood, dealt: hh.club && (t.n * 7 + K.seed) % 5 !== 0, seed: t.n + K.seed });
    t.chairs = [];
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + t.rot, out = hh.club ? 0.72 : 0.58, cp = t.p + Math.sin(a) * out, cq = t.q + Math.cos(a) * out;
      t.chairs.push([cp, cq, a + Math.PI]);
      if (hh.shut && k < 2) { L.prop('tansy.chairup', t.p + Math.sin(a) * 0.2, 0.76, t.q + Math.cos(a) * 0.2, a + Math.PI, { wood }); continue; }
      if (hh.shut) continue;
      L.prop('tansy.chair', cp, 0, cq, a + Math.PI + ((t.n + k) % 3 - 1) * 0.08, { k: (t.n + k) % 5, wood, seat: k % 2 ? form.felt : null });
    }
    L.prop('lots-halls.pendant', t.p, RH, t.q, 0, { drop: 1.3, shade: form.shade });
    if (t.n <= hh.lit) K.light({ at: [t.p, 1.7, t.q], type: 'point', color: '#ffe2b0', power: 0.9, range: 2.8, lamp: false, clip: K.clipAll });
    if (t.n % 2 === 0) await T();
  }
  // table four's score slate, on a little stand
  const f = K.four, sp = f.p + 0.25, sq = f.q - 0.3;
  s.detail(() => { g.mat('wood', '#3a2a22'); L.box(sp - 0.17, 0.75, sq + 0.02, sp + 0.17, 1.12, sq + 0.04); });
  const score = ['TABLE FOUR · ' + CL.game, firstOf(CL.four[0]) + ', teacher · 3', firstOf(CL.four[1]) + ', nurse · 2', firstOf(CL.four[2]) + ', cook · 4'].concat(K.wroteNow('hand') ? ['guest · one hand, lost, kept'] : []);
  L.sign({ kind: 'chalk', title: score[0], lines: score.slice(1) }, sp, 0.94, sq, [0, -1], { w: 0.32, h: 0.36 });
  void col;
  await T();
}

// The walls: armchairs along one, the urn and the cake on a sideboard, the members' trades in a frame, the region's
// notice by the door, the painted line, the end table where a grandchild does homework.
async function walls(K) {
  const { s, g, L, W, D, form, hh, CL, arm, ds, rid } = K, T = K.T;
  T.lap('walls');
  const n = form.n, chairs = [];
  for (let i = 0; i < n; i++) {
    let p, q, a;
    if (arm === 'lo') { p = 0.75; q = 5.2 + i * (D - 7.0) / Math.max(1, n - 1); a = Math.PI / 2; }
    else if (arm === 'hi') { p = W - 0.75; q = 5.2 + i * (D - 7.0) / Math.max(1, n - 1); a = -Math.PI / 2; }
    else { p = 3.0 + i * (W - 6.0) / Math.max(1, n - 1); q = D - 0.75; a = Math.PI; }
    chairs.push([p, q, a]);
    if (hh.shut) L.prop('tansy.sheeted', p, 0, q, a, { sheet: '#ece6d8' });
    else L.prop('tansy.armchair', p, 0, q, a + (i % 2 ? 0.12 : -0.12), { cloth: form.arm[i % form.arm.length], wood: '#4a3a2a' });
    if (i < n - 1 && i % 2 === 0) { const np = arm === 'back' ? p + (W - 6.0) / Math.max(1, n - 1) / 2 : p, nq = arm === 'back' ? q : q + (D - 7.0) / Math.max(1, n - 1) / 2; L.prop('table', np, 0, nq, a, { w: 0.45, d: 0.45, h: 0.55, wood: '#5a3a26', top: '#5a3a26' }); L.prop('lots-halls.tablelamp', np, 0.55, nq, 0, { shade: '#e8d0a0' }); }
  }
  K.arms = chairs;
  await T();
  // the sideboard: the urn, the cake under its cover, cups; the rule over the urn; the cake slate
  let sbp, sbq, sba, dir;
  if (arm !== 'back') { sbp = W * 0.7; sbq = D - 0.5; sba = Math.PI; dir = [0, -1]; }
  else { const hi = ds === 'lo'; sbp = hi ? W - 0.5 : 0.5; sbq = D * 0.5; sba = hi ? -Math.PI / 2 : Math.PI / 2; dir = hi ? [-1, 0] : [1, 0]; }
  L.prop('counter', sbp, 0, sbq, sba, { w: 2.6, d: 0.6, h: 0.92, body: form.dado, top: '#c9c2b4' });
  const al = [Math.cos(sba), -Math.sin(sba)];
  L.prop('tansy.urn', sbp + al[0] * 0.7, 0.92, sbq + al[1] * 0.7, sba);
  L.prop('tansy.cakestand', sbp - al[0] * 0.5, 0.92, sbq - al[1] * 0.5, sba, { cake: K.pick(61, ['#d9b878', '#e8d0a0', '#c8a060', '#f0d8b0']) });
  if (!hh.shut) s.detail(() => { g.mat('glaze', TS.gold); for (let i = 0; i < 4; i++) L.box(sbp + al[0] * (0.05 + i * 0.13) - 0.04, 0.92, sbq + al[1] * (0.05 + i * 0.13) - 0.04, sbp + al[0] * (0.05 + i * 0.13) + 0.04, 1.0, sbq + al[1] * (0.05 + i * 0.13) + 0.04); });
  const wp = sbp - dir[0] * 0.38, wq = sbq - dir[1] * 0.38;
  L.sign({ kind: 'notice', title: URN_RULE[0], lines: [] }, wp + al[0] * 0.7, 1.75, wq + al[1] * 0.7, dir, { w: 0.6, h: 0.3 });
  L.sign({ kind: 'chalk', title: 'Under it:', lines: [URN_RULE[1]] }, wp + al[0] * 0.7, 1.38, wq + al[1] * 0.7, dir, { w: 0.5, h: 0.3 });
  L.sign({ kind: 'chalk', title: 'CAKE TODAY', lines: [CL.cake] }, wp - al[0] * 0.5, 1.5, wq - al[1] * 0.5, dir, { w: 0.46, h: 0.5 });
  K.side = { p: sbp + dir[0] * 0.9, q: sbq + dir[1] * 0.9, at: [sbp, sbq], a: sba };
  await T();
  // the members' trades, framed on the back wall, and the room's line painted above
  const fp = arm !== 'back' ? W * 0.3 : W * 0.5;
  s.deco(() => { g.mat('wood', '#3a2a22'); L.box(fp - 0.75, 1.2, D - 0.12, fp + 0.75, 2.4, D - 0.08); });
  L.sign({ kind: 'board', title: 'MEMBERS\' TRADES', lines: CL.trades.map((t) => t[0] + '|' + t[1]), palette: form.board }, fp, 1.86, D - 0.13, [0, -1], { w: 1.3, h: 1.0 });
  L.sign({ kind: 'plate', text: 'TABLE FOUR', lines: [TRADES_LINE] }, fp, 1.05, D - 0.1, [0, -1], { w: 0.9, h: 0.16 });
  L.sign({ kind: 'letters', text: WALL_LINE[rid] || WALL_LINE.stayers, font: 'caps', palette: [rid === 'stacks' ? TS.gold : form.dado] }, W / 2, 2.85, D - 0.1, [0, -1], { w: Math.min(W * 0.6, 11), h: 0.36, glow: 0 });
  K.frame = { p: fp, q: D - 0.9 };
  // the region's notice in two copies on the wall by the door, a magnifier on a string beside it
  const nts = REGION_NOTE[rid] || REGION_NOTE.stayers, nt = nts[K.seed % nts.length], np = ds === 'lo' ? 0.1 : W - 0.1, nd = ds === 'lo' ? [1, 0] : [-1, 0];
  pair(K, { title: nt[0], lines: nt.slice(1) }, np, 1.6, 2.4, nd, { w: 0.42, h: 0.52, side: 1 });
  s.detail(() => { g.mat('cast', '#b8913a'); L.box(np + nd[0] * 0.03 - 0.01, 1.0, 3.32, np + nd[0] * 0.03 + 0.01, 1.3, 3.34); g.mat('brushed', '#dfe6ee', { rough: -0.5 }); L.box(np + nd[0] * 0.03 - 0.01, 0.9, 3.28, np + nd[0] * 0.03 + 0.01, 1.0, 3.38); });
  K.notice = { p: np + nd[0] * 0.8, q: 2.6, nt };
  // the end table: a grandchild's homework, books and a slip book
  const hp = ds === 'lo' ? W - 2.0 : 2.0, hq = 3.2;
  L.prop('table', hp, 0, hq, 0, { w: 1.1, d: 0.7, h: 0.72, wood: '#8a6a46', top: '#8a6a46' });
  L.prop('tansy.chair', hp - 0.3, 0, hq + 0.55, Math.PI, { k: 3, wood: '#8a6a46' }); L.prop('tansy.chair', hp + 0.35, 0, hq + 0.55, Math.PI, { k: 1, wood: '#8a6a46' });
  s.detail(() => { for (let i = 0; i < 3; i++) { g.mat('paper', [TS.pink, TS.copy, TS.cream][i]); L.box(hp - 0.4 + i * 0.28, 0.72, hq - 0.15, hp - 0.2 + i * 0.28, 0.74 + i * 0.012, hq + 0.12); } });
  if (rid === 'holdings') L.prop('tansy.pram', hp + 1.2, 0, hq + 0.2, -0.4, { cover: TS.pink });
  K.home = { p: hp, q: hq + 0.9 };
  await T();
}

// The room dressed as its region keeps it: a picture rail round three walls; under it the club by the year in frames
// (the Stayers, with petition ribbons along the rail), children's drawings pinned up (the Holdings) or framed index
// cards (the Stacks). Kept clear of the trades frame, the sideboard, the notice by the door and the window wall.
function dress(K) {
  const { s, g, L, W, D, rid, ds } = K, r = new Rng((K.seed ^ 0xd2e55) >>> 0), RY = 2.32;
  const fp = K.frame.p, sb = K.side.at, np = ds === 'lo' ? 0.1 : W - 0.1;
  const spots = [];
  for (let q = 4.4; q < D - 1.2; q += 2.1) for (const side of [0, 1]) { const p = side ? W - 0.14 : 0.14; if (Math.abs(p - np) < 0.5 && q < 4.2) continue; if (Math.abs(p - sb[0]) < 0.6 && Math.abs(q - sb[1]) < 1.8) continue; spots.push({ p, q, dp: side ? -1 : 1, dq: 0 }); }
  for (let p = 1.6; p < W - 1.6; p += 2.1) { if (Math.abs(p - fp) < 1.4) continue; if (Math.abs(sb[1] - D) < 1 && Math.abs(p - sb[0]) < 2.0) continue; spots.push({ p, q: D - 0.14, dp: 0, dq: -1 }); }
  // a flat box on a wall: a along the wall from (p, q), z out from it
  const wb = (b, a0, y0, a1, y1, z) => { const P0 = b.dq ? [b.p + a0, b.q] : [b.p, b.q + a0], P1 = b.dq ? [b.p + a1, b.q + b.dq * z] : [b.p + b.dp * z, b.q + a1]; L.box(Math.min(P0[0], P1[0]), y0, Math.min(P0[1], P1[1]), Math.max(P0[0], P1[0]), y1, Math.max(P0[1], P1[1])); };
  const skin = ['#e8c4a0', '#c89870', '#a87850', '#7a5038', '#f0d4b8'];
  s.deco(() => {
    // the picture rail, round three walls
    g.mat('wood', '#4a3a2a');
    L.box(0.08, RY, 0.4, 0.17, RY + 0.05, D - 0.1); L.box(W - 0.17, RY, 0.4, W - 0.08, RY + 0.05, D - 0.1); L.box(0.1, RY, D - 0.17, W - 0.1, RY + 0.05, D - 0.08);
    for (const b of spots) {
      const tilt = r.f(-0.02, 0.02);
      if (rid === 'holdings') {
        // two drawings pinned under the rail, crayon colours on cream
        for (const o of [-0.3, 0.3]) { g.mat('paper', TS.cream); wb(b, o - 0.22, 1.55 + tilt, o + 0.22, 1.9 + tilt, 0.006); g.mat('paint', [TS.pink, TS.calyx, TS.gold, TS.copy, TS.red][r.i(0, 4)]); wb(b, o - 0.15, 1.6, o + 0.05, 1.72, 0.009); g.mat('paint', [TS.calyx, TS.copy, '#6a8a5a'][r.i(0, 2)]); wb(b, o - 0.18, 1.58, o + 0.18, 1.61, 0.009); }
        continue;
      }
      // a frame on two cords from the rail
      const w = rid === 'stacks' ? 0.5 : r.f(0.55, 0.75), h = rid === 'stacks' ? 0.62 : w * 0.72, y0 = 1.95 - h + tilt;
      g.mat('cast', '#7a6a50'); wb(b, -w / 2 + 0.05, y0 + h, -w / 2 + 0.06, RY, 0.004); wb(b, w / 2 - 0.06, y0 + h, w / 2 - 0.05, RY, 0.004);
      g.mat('wood', rid === 'stacks' ? '#2a2420' : '#5a3a26'); wb(b, -w / 2, y0, w / 2, y0 + h, 0.025);
      g.mat('paper', rid === 'stacks' ? TS.vellum : '#e6dcc4'); wb(b, -w / 2 + 0.05, y0 + 0.05, w / 2 - 0.05, y0 + h - 0.05, 0.03);
      if (rid === 'stacks') { g.mat('paper', TS.cream); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) wb(b, -0.18 + j * 0.2, y0 + 0.1 + i * 0.16, -0.02 + j * 0.2, y0 + 0.22 + i * 0.16, 0.034); continue; }
      // the club by the year: two rows of small heads and shoulders, a caption strip under them
      const n = Math.floor((w - 0.14) / 0.075);
      for (let row = 0; row < 2; row++) for (let i = 0; i < n; i++) {
        const a = -w / 2 + 0.08 + i * 0.075 + (row ? 0.035 : 0), y = y0 + 0.12 + row * 0.13;
        g.mat('paint', ['#3a3a40', '#5a4a3e', TS.copy, '#6a5a4a', TS.cream][(i + row * 3) % 5]); wb(b, a, y, a + 0.05, y + 0.06, 0.034);
        g.mat('paint', skin[(i * 7 + row) % 5]); wb(b, a + 0.012, y + 0.06, a + 0.038, y + 0.09, 0.034);
      }
      g.mat('paint', '#8a7a60'); wb(b, -w / 2 + 0.1, y0 + 0.07, w / 2 - 0.1, y0 + 0.09, 0.034);
    }
    // the Stayers' petition ribbons along the rail, gold, a hand apart
    if (rid === 'stayers') { g.mat('weave', TS.gold); for (const b of spots) for (let a = -0.9; a <= 0.9; a += 0.3) wb(b, a - 0.02, RY - 0.22, a + 0.02, RY, 0.012); }
  });
}

// The petition table by the door, seen through the front's glass: the ledgers in two copies, the gold ribbons, the
// pen on its string, a lamp, the keeper's chair; the slate with the drum's count on a stand beside it.
async function petition(K) {
  const { s, g, L, form, hh, CL, ds, dw } = K, T = K.T;
  T.lap('petition');
  const pp = ds === 'lo' ? dw[0] + dw[1] + 2.4 : dw[0] - 2.4, pq = 2.7;
  L.prop('table', pp, 0, pq, 0, { w: 1.8, d: 0.8, h: 0.76, wood: '#5a3a26', top: '#5a3a26' });
  s.deco(() => { g.mat('felt', form.felt); L.box(pp - 0.92, 0.6, pq - 0.41, pp + 0.92, 0.762, pq - 0.4, { faces: 'q' }); g.mat('weave', TS.gold); L.box(pp - 0.5, 0.45, pq - 0.415, pp + 0.5, 0.6, pq - 0.405, { faces: 'q' }); });
  L.prop('tansy.ledgers', pp - 0.2, 0.76, pq, Math.PI, { covered: hh.shut });
  L.prop('tansy.ribbontray', pp + 0.6, 0.76, pq + 0.05, Math.PI, { n: hh.shut ? 0 : 12 - (K.wroteNow('pen') ? 1 : 0) });
  L.prop('lots-halls.tablelamp', pp - 0.75, 0.76, pq + 0.2, 0, { shade: '#e8d0a0' });
  L.prop('tansy.chair', pp - 0.1, 0, pq + 0.75, Math.PI, { k: 4, wood: '#4a3a2a', seat: TS.gold });
  // the slate on its stand, turned to the door
  const sp = ds === 'lo' ? pp + 1.75 : pp - 1.75, sq = pq + 0.2;
  s.furniture(() => { g.mat('wood', '#3a2a22'); for (const e of [-0.5, 0.5]) L.box(sp + e - 0.03, 0, sq + 0.02, sp + e + 0.03, 1.95, sq + 0.08); L.box(sp - 0.5, 0.95, sq + 0.01, sp + 0.5, 1.95, sq + 0.03); });
  L.solid(sp - 0.53, 0, sq, sp + 0.53, 1.95, sq + 0.1);
  L.sign({ kind: 'chalk', title: 'BY AGE', lines: slateLines(CL) }, sp, 1.45, sq - 0.01, [0, -1], { w: 0.92, h: 0.9 });
  K.pet = { p: pp, q: pq - 0.75 }; K.slate = { p: sp, q: sq - 0.8 };
  await T();
}

// The lights: two tubes under the ceiling (lower at the club, so the green lamps tell), the petition lamp, the
// sideboard; at night one lamp by the door.
async function lights(K) {
  const { L, W, D, hh, col, clipAll } = K, T = K.T;
  T.lap('lights');
  if (!hh.shut) {
    for (const q of [D * 0.38, D * 0.74]) K.light({ at: [1.5, RH - 0.15, q], to: [W - 1.5, RH - 0.15, q], type: 'tube', color: col, power: hh.club ? 0.9 : 1.3, range: 6, lamp: true, radius: 0.15, clip: clipAll });
    K.light({ at: [K.pet.p - 0.6, 1.3, K.pet.q + 0.9], type: 'point', color: '#ffd9a0', power: 0.9, range: 3.2, lamp: false, clip: clipAll });
    K.light({ at: [K.side.p, 1.9, K.side.q], type: 'point', color: '#ffe0b8', power: 0.8, range: 3.5, lamp: false, clip: clipAll });
  } else nightLamp(K, [K.pet.p, 1.4, K.pet.q + 0.5]);
  L.glowBox(0, 0, 0.3, W, RH, D, { sky: mixHex(K.form.wall, '#ffffff', 0.4), ground: shadeHex(K.form.floor[1], 0.8), power: hh.shut ? 0.03 : 0.12 });
  await T();
}

// What the player can do, who is there at this hour, the walkways, the zone and the sound.
function life(K) {
  const { s, L, W, D, info, rid, hh, CL, ds, dm, four } = K;
  const turn = (gm, salt, list) => K.pick(salt + Math.floor((gm.time || performance.now() / 1000) / 5), list);
  const slate = 'BY AGE · ' + slateLines(CL).join(' · ');
  // ---- the petition slate (discovery: dry-hands)
  K.act(K.slate.p, 1.4, K.slate.q, 1.3, 'Read the petition slate', (gm) => {
    K.find(gm, 'dry-hands', 'Dry Hands');
    return K.say(gm, 'The petition slate', [slate, hh.count ? turn(gm, 63, COUNT) : turn(gm, 65, PETITION_SAY)]);
  });
  // ---- hold the pen for someone signing (the guest may not sign)
  K.act(K.pet.p, 1.0, K.pet.q, 1.2, (gm) => (K.wrote(gm, 'pen') ? 'Read the ledger' : hh.open ? 'Hold the pen' : 'Look at the petition table'), async (gm) => {
    if (K.wrote(gm, 'pen')) return K.say(gm, 'The ledgers', [K.pick(67, PEN_AGAIN), slate]);
    if (!hh.open) return K.say(gm, 'The petition table', ['The ledgers are under their green cover. The ribbon tray is put away. The slate is left up, chalked: ' + slate + '.', 'A card on the cover: "Open weekdays ten till six. Cards Tuesdays and Thursdays at two."']);
    await K.say(gm, firstOf(CL.keeper) + ', at the petition table', [turn(gm, 69, PEN_ASK), K.pick(71, PEN_DO), 'The slate now reads: names in this block ' + n0(CL.block + 1) + ' · in the drum ' + n0(CL.drum + 1) + '.']);
    K.sfx(gm, 'chalk', K.slate.p, 1.5, K.slate.q + 0.8, { vol: 0.25 });
    K.keep(gm, 'pen', 'the pen held for a Dry Hand signing the petition at ' + info.name + ': one more name, by age');
    K.find(gm, 'dry-hands', 'Dry Hands');
  });
  // ---- the members' trades
  K.act(K.frame.p, 1.6, K.frame.q, 1.3, 'Read the members\' trades', (gm) => K.say(gm, 'Members\' trades', [CL.trades.map((t) => t[0] + ' ' + t[1]).join(' · '), TRADES_LINE, turn(gm, 73, TRADES_SAY)]));
  // ---- the urn: its rule, tea and the cake
  const sd = K.side;
  K.act(sd.p, 1.1, sd.q, 1.3, hh.open ? 'Have tea and a slice' : 'Read the rule over the urn', (gm) => {
    if (!hh.open) return K.say(gm, 'Over the urn', [URN_RULE[0], 'Under it, in chalk: ' + URN_RULE[1], 'The urn is cold. The cake is under its cover, with the slate: ' + CL.cake + '.']);
    K.sfx(gm, 'pour', sd.at[0], 1.0, sd.at[1], { vol: 0.25 });
    return K.say(gm, firstOf(CL.daughter) + ', at the urn', [URN_RULE[0] + ' Under it: ' + URN_RULE[1], 'Cake today: ' + CL.cake + '.', turn(gm, 75, TEA)]);
  }, { kind: 'talk' });
  // ---- a hand at table four (Tuesdays and Thursdays)
  const free = four.chairs[(K.seed >>> 2) % 4];
  let seated = false;
  K.act(free[0], 0.9, free[1], 1.0, (gm) => (seated ? 'Stand up' : hh.club ? (K.wrote(gm, 'hand') ? 'Sit at table four' : 'Sit in for a hand at table four') : 'Look at table four'), async (gm) => {
    const pl = gm.player;
    if (seated) { seated = false; if (pl && pl.stand) pl.stand(); return; }
    if (!hh.club) return K.say(gm, 'Table four', [hh.shut ? 'Chairs up on the table, the baize brushed. The score slate is left as it was: three names, and the scores.' : 'The cards are squared in the middle of the baize. Table four plays Tuesdays and Thursdays at two.', TRADES_LINE]);
    if (pl && pl.sit) { const c = L.P(free[0], free[1]); pl.sit({ x: c[0], y: 0, z: c[1], yaw: L.yaw(free[2]), eye: 1.16, hall: K.lot.id }); pl.yaw = L.pyaw(free[2]); pl.pitch = -0.35; seated = true; }
    if (K.wrote(gm, 'hand')) return K.say(gm, 'Table four', [K.pick(77, HAND_AGAIN)]);
    await K.say(gm, 'Table four · ' + CL.game, [K.pick(79, HAND).replace('{game}', CL.game), firstOf(CL.four[0]) + ': "' + turn(gm, 81, MEMBERS[rid] || MEMBERS.stayers) + '"']);
    K.sfx(gm, 'chalk', four.p + 0.25, 1.0, four.q - 0.3, { vol: 0.25 });
    K.keep(gm, 'hand', 'a line on the score slate at table four of the Dry Hands, ' + info.name + ': guest, one hand, lost');
  });
  // ---- ask why they meet (discovery: by-service), by the armchairs
  const ac = K.arms[Math.min(1, K.arms.length - 1)], aa = ac[2];
  K.act(ac[0] + Math.sin(aa) * 0.9, 1.1, ac[1] + Math.cos(aa) * 0.9, 1.5, hh.shut ? 'Look at the armchairs' : 'Ask why they meet', (gm) => {
    if (hh.shut) return K.note(gm, K.pick(83, SHUT));
    K.find(gm, 'by-service', 'Dry Hands');
    return K.say(gm, someone(K.seed, 85) + ', in an armchair', [turn(gm, 87, WHY), turn(gm, 89, MEMBERS[rid] || MEMBERS.stayers)]);
  }, { kind: 'talk' });
  // ---- the notice by the door, the homework
  const nt = K.notice.nt;
  K.act(K.notice.p, 1.5, K.notice.q, 1.2, 'Read the notice', (gm) => K.say(gm, 'By the door', [nt.join(' · '), 'The blue copy beside it, and a magnifier on a string, for the small print and for the members.']));
  K.act(K.home.p, 1.0, K.home.q, 1.2, 'Look at the homework', (gm) => K.say(gm, 'The end table', [hh.club || hh.open ? turn(gm, 91, HOMEWORK) : 'Books stacked, a slip book with the blue copies torn out, a child\'s pencil, sharpened at both ends.']));

  // ---- people at this hour
  const tg = (t) => ['dryhands', 'tansy-dryhands'].concat(t);
  if (hh.open) L.spot('sit', K.pet.p - 0.1, 0.46, K.pet.q + 1.5, Math.PI, { tags: tg(['petition', 'elders']) });
  if (hh.club) {
    for (const t of K.tables) t.chairs.forEach((c, k) => { if (t === four && c === free) return; if (t !== four && (t.n * 3 + k + K.seed) % 7 === 0) return; L.spot('sit', c[0], 0.46, c[1], c[2], { tags: tg(t === four ? ['elders', 'cards', 'tablefour'] : ['elders', 'cards']), priority: t === four ? 2 : undefined }); });
    L.spot('work', sd.p, 0, sd.q, sd.a + Math.PI, { tags: tg(['serve']) });
    L.spot('sit', K.home.p - 0.3, 0.42, K.home.q - 0.35, Math.PI, { tags: tg(['children', 'homework']) });
  }
  if (!hh.shut) K.arms.forEach((c, i) => { if (hh.club || i % 2 === 0) L.spot('sit', c[0], 0.44, c[1], c[2], { tags: tg(['elders', 'armchair']) }); });
  if (hh.count) for (let i = 0; i < 5; i++) L.spot('stand', K.slate.p + (i - 2) * 0.6, 0, K.slate.q - 0.3 - (i % 2) * 0.5, 0, { tags: tg(['read', 'board']) });

  // ---- walkways: in at the door, along the front, round the tables and between them, to the walls
  const tb = K.tables, xs = tb.map((t) => t.p), zs = tb.map((t) => t.q), xa = Math.min(...xs) - 1.25, xb = Math.max(...xs) + 1.25, za = Math.min(...zs) - 1.25, zb = Math.max(...zs) + 1.25;
  const lines = [[[dm, -0.7], [dm, 1.5]], [[1.2, 1.5], [W - 1.2, 1.5]], [[xa, za], [xb, za]], [[xa, zb], [xb, zb]], [[xa, za], [xa, zb]], [[xb, za], [xb, zb]], [[K.slate.p, 1.5], [K.slate.p, za]], [[K.pet.p, 1.5], [K.pet.p, K.pet.q]]];
  const cols = [...new Set(xs.map((x) => Math.round(x * 10) / 10))].sort((a, b) => a - b);
  for (let i = 0; i < cols.length - 1; i++) { const m = (cols[i] + cols[i + 1]) / 2; lines.push([[m, za], [m, zb]]); }
  if (K.arm === 'back') lines.push([[xa, zb], [xa, D - 1.6]]); else lines.push([[K.arm === 'lo' ? 1.6 : W - 1.6, za], [K.arm === 'lo' ? xa : xb, za]]);
  lines.push([[sd.p, sd.q], [sd.p, Math.max(za, Math.min(zb, sd.q))]]); lines.push([[K.home.p, 1.5], [K.home.p, K.home.q]]);
  // shut, nobody walks the room: only the doormat and the strip inside the glass, where the slate can be read
  walkways(L, hh.shut ? lines.slice(0, 2) : lines, 1.0);

  // ---- the zone and the sound: cards, cups, chalk, very little talk
  const zone = K.zone(0, 0, W, D, { place: 'tansy-dryhands', name: 'The Dry Hands', sub: info.name + ' · ' + SUBS[hh.part], ambience: hh.shut ? 'quiet' : 'shop', reverb: 'room', top: RH,
    env: { exposure: 1.0, autoKey: 0.13, warmth: rid === 'stacks' ? 0.2 : 0.4, bloom: 0.05 } });
  // the club's afternoon: table four always has its three, and the other tables fill
  if (s.event && zone) { s.event({ zone, hours: [14, 17.5], days: ['Tuesday', 'Thursday'], tags: ['tablefour'], want: 3, k: 4, crowd: false }); s.event({ zone, hours: [14, 17.5], days: ['Tuesday', 'Thursday'], tags: ['cards'], want: 18, k: 2, crowd: false }); }
  if (!hh.shut) {
    let wait = 2;
    s.every((dt, gm) => {
      wait -= dt; if (wait > 0 || !gm || !gm.audio) return; wait = hh.club ? 1.2 + Math.random() * 2.2 : 5 + Math.random() * 6;
      const w = K.where(gm); if (!w || w[1] < -3 || w[1] > D + 2) return;
      const t = tb[Math.floor(Math.random() * tb.length)], x = Math.random();
      if (hh.club && x < 0.55) K.sfx(gm, 'paper', t.p, 0.8, t.q, { vol: 0.22 });
      else if (x < 0.75) K.sfx(gm, 'cup', sd.at[0], 1.0, sd.at[1], { vol: 0.2 });
      else if (hh.club && x < 0.88) K.sfx(gm, 'laugh', t.p, 1.1, t.q, { vol: 0.15 });
      else K.sfx(gm, 'chalk', four.p, 1.0, four.q, { vol: 0.12 });
    });
  }
  void guestOf; void DRYHANDS_PROPS;
}

export const place = { id: 'tansy-lots-special-dryhands', name: 'Tansy: the Dry Hands\' room', order: 3, always: true, build() {} };
