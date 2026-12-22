// special.company: a line company's hall (content/drums/tansy.md, section 5; section 3.1 for the Line Quarters, 3.6 for
// the Fair Copy's old hands' companies). Every line keeps a company, and every company needs a room: a rehearsal hall
// seven metres tall that is also a small playhouse of 160 to 200 folding seats, facing a raised stage ten metres wide
// with a fly bar at 6.5 m and two painted cloths on it (one is always a street). A wardrobe bay with rails and a long
// mirror, a band corner, a tea hatch, and by the door the notice wall with the season card and the vote board, where
// the play about the vats always loses. What the player does that the company records is written twice
// (lots_special_kit.js): the cloth hauled in on the fly line (it stays flown in, and the fly book says so), a mark
// chalked in the vote board's guests' column (not counted, kept).
import { registerLot } from '../../city/lots.js';
import { walkways, windowsIn } from '../../places/lots_market_kit.js';
import { stairs, warm } from '../../world/kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { special, front, pair, nightLamp, within, someone, firstOf } from './lots_special_kit.js';
import { TS } from './lots_centre_props.js';
import { guestOf } from './lots_centre_kit.js';
import { PLAYS, WEATHER, VAT_PLAYS, CLOTH_OF, CLOTH_WORDS, DIRECTOR, IDLE, SHUT, SCENES, NOTES, AGAIN, HATCH, HATCH_DO, FLY_SAY, FLY_DO, FLY_DOWN, FLY_AGAIN,
  VOTE_SAY, VOTE_DO, REGION_NOTE, HALL_LINE, SUBS, STAGE_LOOK } from './lots_special_company_words.js';
import { COMPANY_PROPS, hallFrame, clothPiece } from './lots_special_company_parts.js';

// the hall: inside height, the foyer strip by the street, the stage (depth, height, width), the fly bar's height and
// its distance from the stage's back wall, a cloth's size
const H = 7.0, FQ = 4.6, SD = 5.6, SH = 0.9, SW = 10, BAR = 6.5, BW = 1.8, CLW = 9.6, CLH = 5.25, HALL = 38;
// how each region keeps its company (section 2 and 3): the Line Quarters steel and red, the Holdings cream and green,
// the Fair Copy faded
const FORM = {
  lines: { floor: ['deckplate', '#7d858a'], stage: '#4a3c30', wall: '#d6d9d6', dado: TS.gantry, felt: TS.red, seat: TS.red, frame: '#5b6266', trim: TS.gantry, K: 3500,
    P: { ground: '#c9ccc8', pave: '#7d858a', walls: [TS.cream, '#d6d9d6', TS.vellum, '#c8ccc6'], door: TS.carbon, glass: '#aeb8c8', awn: TS.red, cream: TS.cream, ceil: '#4a5054', trim: TS.gantry, post: '#2a2a2a', ink: TS.plum, face: TS.cream, wood: '#6b4a32', car: TS.steel, green: TS.calyx } },
  holdings: { floor: ['terrazzo', '#d8cfba'], stage: '#6b4a32', wall: TS.cream, dado: TS.calyx, felt: TS.calyx, seat: TS.copy, frame: '#5b6266', trim: TS.calyx, K: 3000,
    P: { ground: '#e8dfca', pave: '#bdb3a0', walls: [TS.cream, TS.vellum, '#efe2cc', '#e6dcc8'], door: TS.calyx, glass: '#b8c4d4', awn: TS.copy, cream: TS.cream, ceil: '#5a6458', trim: TS.calyx, post: '#2a2a2a', ink: TS.plum, face: TS.cream, wood: '#7a5a3a', car: TS.copy, green: TS.calyx } },
  faircopy: { floor: ['carpet', '#a88a84'], stage: '#5a4632', wall: '#e9dcc4', dado: '#8a5a5a', felt: '#c98a80', seat: '#d9a090', frame: '#8a8478', trim: '#8a5a5a', K: 2900,
    P: { ground: '#e1d2b6', pave: '#b8a898', walls: [TS.vellum, '#e9dcc4', '#f0e4cc', '#d8c8ae'], door: '#6a7898', glass: '#c3cbe0', awn: TS.pink, cream: '#f0e4cc', ceil: '#6a5e58', trim: '#8a5a5a', post: '#3a3632', ink: TS.plum, face: '#f0e4cc', wood: '#8a6a4a', car: '#b8bcc0', green: '#6a8a5a' } },
};

// The hours a company keeps (section 5 and the notice): rehearsals at 11:00 for the night shift and 16:00 for the day
// shift, the play on Friday evenings, the band practising in a Line quarter after supper, shut from eleven at night.
function hoursOf(h, day, rid) {
  if (within(h, 23, 9)) return { part: 'shut', shut: true, fold: 1 };
  if (within(h, 11, 13.5) || within(h, 16, 18.5)) return { part: 'rehearsal', reh: true, hatch: true, fold: 0.5, call: h < 14 ? 'nights' : 'day shift' };
  if ((day === 'Friday' || day === 'another day') && within(h, 19.5, 21.75)) return { part: 'show', show: true, hatch: true, fold: 0 };
  if (rid === 'lines' && within(h, 19.5, 22.5)) return { part: 'band', band: true, hatch: true, fold: 0.8 };
  return { part: 'idle', idle: true, fold: 0.85 };
}

// The company: its line, this season's play, the seats, the vote board, all from the lot's seed.
function companyOf(K) {
  const r = new Rng((K.seed ^ 0xc0a1) >>> 0), rid = K.rid;
  let line = r.i(1, 412); if (line === 4 || line === 6) line += 5;
  if (rid === 'lines' && K.seed % 29 === 0) line = 4;
  const play = line === 4 ? WEATHER : r.pick(PLAYS);
  const NAME = rid === 'faircopy' ? 'LINE ' + line + ' OLD HANDS' : 'LINE ' + line + ' COMPANY';
  const members = rid === 'faircopy' ? r.i(18, 30) : r.i(28, 40), voters = members - r.i(2, 6);
  const others = PLAYS.filter((p) => p !== play), nextA = r.pick(others), nextB = r.pick(others.filter((p) => p !== nextA));
  const forA = Math.round(voters * r.f(0.6, 0.78));
  const votes = [[nextA, forA, voters - forA]];
  // in a Line quarter and among the old hands one title is about the vats, and it always loses
  if (rid !== 'holdings') { const fv = r.i(2, 5); votes.push([r.pick(VAT_PLAYS), fv, voters - fv]); }
  else { const fb = r.i(5, 11); votes.push([nextB, fb, voters - fb]); }
  return { r, line, play, NAME, name: rid === 'faircopy' ? 'Line ' + line + '\'s old hands' : 'Line ' + line + '\'s company', members, voters, votes, seats: r.i(160, 200),
    guests: K.seed % 3, director: someone(K.seed, 41), hand: someone(K.seed, 43), hatch: someone(K.seed, 45), cloth2: CLOTH_OF[play] || 'clock' };
}

registerLot('special.company', async (s, lot, plan, game, tick) => {
  const K = special(s, lot, plan, game, tick, 'company');
  try { await build(K); } finally { K.done(); }
}, {});

async function build(K) {
  const { s, g, L, W, D, rid } = K, T = K.T;
  const form = FORM[rid] || FORM.lines, hh = hoursOf(K.h, K.day, rid), CO = companyOf(K), lay = new Rng((K.seed ^ 0x1a7e) >>> 0);
  const col = warm(form.K);
  // a wide lot keeps a low annex beside the hall for the wardrobe and the band room
  const annexW = W - HALL, hasAnnex = annexW >= 6, annexLo = hasAnnex && lay.next() < 0.5;
  const hp0 = annexLo ? annexW : 0, hp1 = hasAnnex && !annexLo ? HALL : W, pc = (hp0 + hp1) / 2, qc = (FQ + D) / 2;
  // three ways round: the stage against the back wall, or against either end of the hall
  const orient = lay.pick(['back', 'back', 'lo', 'hi']);
  let O, a, uHalf, wSeat;
  if (orient === 'back') { O = [pc, D - 0.3]; a = Math.PI; uHalf = (hp1 - hp0) / 2 - 0.4; wSeat = D - 0.3 - FQ - 1.4; }
  else if (orient === 'lo') { O = [hp0 + 0.3, qc]; a = Math.PI / 2; uHalf = (D - FQ) / 2 - 0.3; wSeat = hp1 - hp0 - 2.0; }
  else { O = [hp1 - 0.3, qc]; a = -Math.PI / 2; uHalf = (D - FQ) / 2 - 0.3; wSeat = hp1 - hp0 - 2.0; }
  const HF = hallFrame(L, O, a);
  const ws = lay.next() < 0.5 ? 1 : -1, aisle = lay.pick(['centre', 'sides', 'centre']);
  const clip = L.clip(hp0, -0.3, 0, hp1, H + 0.1, D, 0.05);
  Object.assign(K, { form, hh, CO, col, HF, ws, aisle, uHalf, wSeat, hp0, hp1, pc, hasAnnex, annexLo, orient, clipAll: clip });
  K.ap0 = annexLo ? 0 : hp1; K.ap1 = annexLo ? hp0 : W;

  // ---------------- the front: the region's finish, the doors, the company's name and this season's play ----------------
  T.lap('front');
  const dw = [pc - 1.2, 2.4, 2.6];
  K.dw = dw;
  const wins = windowsIn(0.9, dw[0] - 3.0, 1.5, 1.6).concat(windowsIn(dw[0] + dw[1] + 0.9, W - 0.9, 1.5, 1.6));
  await front(K, { door: dw, wins, hInner: H, inner: { tint: form.wall, dado: { h: 1.1, mat: 'paint', tint: form.dado } }, frame: form.trim,
    fascia: { text: CO.NAME, sub: 'this season: ' + CO.play, palette: rid === 'lines' ? [TS.gantry, TS.cream, TS.red] : rid === 'faircopy' ? ['#8a5a5a', TS.cream, TS.pink] : [TS.calyx, TS.cream, TS.gold] }, fasciaW: Math.min(5.2, W * 0.14) });
  // a programme pinned outside under a stone, as on every Line quarter door; a playbill in two copies
  pair(K, { title: CO.play.toUpperCase(), lines: [CO.name, rid === 'holdings' ? 'children\'s night Saturday' : 'Friday 19:30', 'two hundred seats, free'] }, dw[0] - 1.85, 1.5, -0.05, [0, -1], { w: 0.42, h: 0.56, side: 1 });
  await T();

  // ---------------- the shell: floor, walls to seven metres, the annex's low ceiling, the roof trusses ----------------
  T.lap('shell');
  L.floor(0, 0.27, W, D, 0, form.floor[0], form.floor[1]);
  L.floor(dw[0] - 0.4, 0.27, dw[0] + dw[1] + 0.4, 2.6, 0.004, 'felt', shadeHex(form.felt, 0.7), { noCollide: true });
  const wo = { tint: form.wall, mat: 'plaster', dado: { h: 1.1, mat: 'paint', tint: form.dado }, skirt: TS.fern };
  L.wallQ(0.08, 0.3, D, 0, H, wo); L.wallQ(W - 0.08, 0.3, D, 0, H, wo);
  await T();
  L.wallP(D - 0.08, 0, W, 0, H, wo);
  if (hasAnnex) L.wallQ(annexLo ? hp0 : hp1, 0.3, D, 0, H, Object.assign({}, wo, { openings: [{ at: 5.2, w: 1.4, h: 2.3 }, { at: D - 8.0, w: 1.4, h: 2.3 }] }));
  await T();
  L.ceiling(hp0 + 0.1, 0.3, hp1 - 0.1, D - 0.1, H, 'plaster', shadeHex(form.wall, 0.96));
  if (hasAnnex) L.ceiling(K.ap0 + 0.1, 0.3, K.ap1 - 0.1, D - 0.1, 3.4, 'plaster', '#f4ecdc');
  s.structure(() => {
    g.mat('brushed', form.frame, { rough: -0.1 });
    for (let p = hp0 + 3.2; p < hp1 - 1.5; p += 4.2) { L.box(p - 0.09, H - 0.5, 0.4, p + 0.09, H - 0.05, D - 0.2); L.box(p - 0.06, H - 0.5, 0.4, p + 0.06, H - 0.46, D - 0.2); }
    // a painted band under the roof in the region's felt colour
    g.mat('paint', form.felt); L.box(hp0 + 0.2, H - 1.0, D - 0.1, hp1 - 0.2, H - 0.82, D - 0.08, { faces: 'q' }); L.box(hp0 + 0.2, H - 1.0, 0.41, hp1 - 0.2, H - 0.82, 0.43, { faces: 'Q' });
  });
  await T();
  await stage(K);
  await seats(K);
  await wings(K);
  await foyer(K);
  await floorwork(K);
  await lights(K);
  life(K);
}

// The hall's floor either side of the seats is where a company works: a read-through table on one side, the props table
// and the set being built on the other; behind the cross walk, a cloth being painted on the floor and flats in a rack.
// Every piece is checked to stand inside the hall, clear of the foyer and of the walk round the seats.
async function floorwork(K) {
  const { s, g, L, HF, form, hh, CO, ws, uHalf, wSeat, rid } = K, T = K.T;
  T.lap('floor');
  const wb = K.lastRow + 1.1, uMax = uHalf - 2.1, uMin = 7.6;
  if (uMax - uMin < 2.4) return;
  const ok = (u0, w0, u1, w1) => [[u0, w0], [u1, w0], [u0, w1], [u1, w1]].every(([u, w]) => { const m = HF.M(u, w); return m[0] > K.hp0 + 0.6 && m[0] < K.hp1 - 0.6 && m[1] > FQ + 1.2 && m[1] < K.D - 0.6; });
  const uc = (uMin + uMax) / 2;
  // ---- one side: the read-through table, scripts in pairs at every place, cups, the call on a slate
  {
    const sg = -ws, u = sg * uc, w0 = SD + 3.2, w1 = Math.min(wb - 1.0, w0 + 5.6);
    if (w1 - w0 > 3 && ok(u - 1.6, w0 - 0.8, u + 1.6, w1 + 0.8)) {
      HF.prop('table', u, 0, (w0 + w1) / 2, Math.PI / 2, { w: w1 - w0, d: 0.9, h: 0.74, wood: '#6b4a32', top: '#8a6a46' });
      HF.solid(u - 0.45, 0.3, w0, u + 0.45, 0.74, w1);
      const n = Math.floor((w1 - w0) / 0.65);
      s.detail(() => {
        for (let i = 0; i < n; i++) for (const e of [-1, 1]) {
          const w = w0 + 0.35 + i * 0.65;
          g.mat('paper', TS.cream); HF.box(u + e * 0.3 - 0.1, 0.74, w - 0.14, u + e * 0.3 + 0.1, 0.76, w + 0.14);
          g.mat('paper', TS.copy); HF.box(u + e * 0.3 - 0.1, 0.76, w - 0.13, u + e * 0.3 + 0.1, 0.775, w + 0.13);
        }
      });
      for (let i = 0; i < n; i++) for (const e of [-1, 1]) { const w = w0 + 0.35 + i * 0.65; HF.prop('tansy.chair', u + e * 0.8, 0, w, e < 0 ? Math.PI / 2 : -Math.PI / 2, { k: (i * 2 + (e > 0 ? 1 : 0)) % 5, wood: '#5a4030' }); if ((i + e) % 3 === 0) HF.prop('cup', u + e * 0.18, 0.74, w + 0.2, 0, {}, { noCollide: true }); }
      HF.sign({ kind: 'chalk', title: 'READ-THROUGH', lines: [CO.play, 'act two from the top', hh.reh ? 'now, quietly' : 'after the shift', 'one copy each, one for the book'] }, u, 1.25, w1 + 0.75, [0, -1], { w: 0.9, h: 0.7 });
      s.furniture(() => { g.mat('wood', '#4a3a2e'); HF.box(u - 0.5, 0, w1 + 0.78, u - 0.46, 1.6, w1 + 0.82); HF.box(u + 0.46, 0, w1 + 0.78, u + 0.5, 1.6, w1 + 0.82); });
      K.readTable = { u, w0, w1, n };
    }
  }
  await T();
  // ---- the other side: the props table (two of everything, as the wardrobe has) and a set piece being built
  {
    const sg = ws, u = sg * uc, w0 = SD + 3.2, w1 = Math.min(wb - 1.0, w0 + 4.0);
    if (w1 - w0 > 2.5 && ok(u - 1.2, w0 - 0.6, u + 1.2, w1 + 0.6)) {
      HF.prop('table', u, 0, (w0 + w1) / 2, Math.PI / 2, { w: w1 - w0, d: 1.0, h: 0.8, wood: '#5a4636', top: '#3a3a3a' });
      HF.solid(u - 0.5, 0.3, w0, u + 0.5, 0.8, w1);
      s.detail(() => {
        // the props in pairs on a taped plan, each pair the same: lids, a ledger, a lamp, a crate, two cups
        g.mat('plain', '#f4efe2'); for (let w = w0 + 0.5; w < w1 - 0.3; w += 0.7) HF.box(u - 0.48, 0.801, w - 0.005, u + 0.48, 0.804, w + 0.005, { faces: 'Y' });
        const kinds = [[TS.copy, 0.05, 0.16], [TS.cream, 0.04, 0.2], ['#3a2e26', 0.18, 0.12], [TS.gold, 0.12, 0.08], [TS.red, 0.06, 0.14]];
        let k = 0; for (let w = w0 + 0.15; w < w1 - 0.5; w += 0.7, k++) { const kd = kinds[(k + K.seed) % kinds.length]; g.mat('paint', kd[0]); for (const e of [-0.2, 0.2]) HF.box(u + e - kd[2] / 2, 0.8, w + 0.2 - kd[2] / 2, u + e + kd[2] / 2, 0.8 + kd[1], w + 0.2 + kd[2] / 2, { bevel: 0.01 }); }
      });
      HF.sign({ kind: 'label', text: 'PROPS · TWO OF EVERYTHING · PUT IT BACK ON ITS TAPE', palette: [TS.cream, TS.carbon] }, u + sg * 0.51, 0.7, (w0 + w1) / 2, [sg, 0], { w: 1.8, h: 0.1 });
      // a stair unit and a door flat for the set, half built, with two trestles and a saw
      const su = u, sw = w1 + 1.6;
      if (sw + 2.2 < wb - 0.8 && ok(su - 1.4, sw - 0.6, su + 1.4, sw + 2.0)) {
        s.furniture(() => {
          g.mat('wood', '#c9a882'); for (let i = 0; i < 4; i++) HF.box(su - 0.9, 0, sw + i * 0.35, su + 0.9, 0.22 * (4 - i), sw + (i + 1) * 0.35);
          g.mat('wood', '#b89470'); HF.box(su - 1.3, 0, sw + 1.6, su - 1.22, 2.2, sw + 1.66); HF.box(su + 1.22, 0, sw + 1.6, su + 1.3, 2.2, sw + 1.66); HF.box(su - 1.3, 2.12, sw + 1.6, su + 1.3, 2.2, sw + 1.66);
          g.mat('paint', rid === 'lines' ? TS.carbon : TS.calyx); HF.box(su - 1.22, 0, sw + 1.62, su - 0.5, 2.12, sw + 1.65);
        });
        HF.solid(su - 0.9, 0, sw, su + 0.9, 0.88, sw + 1.4);
        HF.solid(su - 1.3, 0, sw + 1.58, su + 1.3, 2.2, sw + 1.68);
      }
      K.props = { u, w: (w0 + w1) / 2 };
    }
  }
  await T();
  // ---- behind the cross walk: a cloth painted on the floor (pots, long brushes, the squared drawing) and a flat rack
  const bw0 = wb + 1.0, bw1 = Math.min(wSeat - 0.6, bw0 + 6.5);
  if (bw1 - bw0 > 3.5) {
    const sg = -ws, u = sg * uc;
    if (ok(u - 2.0, bw0, u + 2.0, bw1)) {
      const cw0 = bw0 + 0.4, cw1 = Math.min(bw1 - 0.4, cw0 + 4.8);
      s.deco(() => {
        g.mat('weave', '#efe6d2'); HF.box(u - 1.8, 0.002, cw0, u + 1.8, 0.008, cw1, { faces: 'Y' });
        // the squared drawing and the first colour laid in: a street, as one cloth always is
        g.mat('plain', '#8a8478'); for (let a = u - 1.8; a <= u + 1.81; a += 0.6) HF.box(a - 0.004, 0.008, cw0, a + 0.004, 0.009, cw1, { faces: 'Y' }); for (let b = cw0; b <= cw1 + 0.01; b += 0.6) HF.box(u - 1.8, 0.008, b - 0.004, u + 1.8, 0.009, b + 0.004, { faces: 'Y' });
        g.mat('paint', form.P.walls[0]); HF.box(u - 1.7, 0.009, cw0 + 0.1, u - 0.3, 0.011, cw0 + 2.4, { faces: 'Y' });
        g.mat('paint', form.P.door); HF.box(u - 1.2, 0.011, cw0 + 0.6, u - 0.8, 0.013, cw0 + 1.5, { faces: 'Y' });
        g.mat('paint', form.P.awn); HF.box(u - 0.2, 0.009, cw0 + 0.1, u + 1.6, 0.011, cw0 + 0.7, { faces: 'Y' });
      });
      s.detail(() => {
        const pots = [form.P.walls[0], form.P.door, form.P.awn, form.P.ink, TS.cream];
        for (let i = 0; i < pots.length; i++) { const pu = u + sg * 2.25, pw = cw0 + 0.4 + i * 0.5; g.mat('brushed', '#9ba4a8'); HF.box(pu - 0.11, 0, pw - 0.11, pu + 0.11, 0.24, pw + 0.11); g.mat('paint', pots[i]); HF.box(pu - 0.1, 0.24, pw - 0.1, pu + 0.1, 0.245, pw + 0.1, { faces: 'Y' }); }
        g.mat('wood', '#a8865e'); for (let i = 0; i < 3; i++) HF.box(u + sg * 2.0 - 0.02, 0.02, cw0 + 3.2 + i * 0.3, u + sg * 2.0 + 0.02, 0.05, cw0 + 4.6 + i * 0.3);
      });
      HF.sign({ kind: 'notice', title: 'CLOTH ' + (2 + (K.seed % 4)), lines: ['a street, for ' + CO.play, 'still wet: walk round', 'second coat Thursday'] }, u, 0.9, cw1 + 0.3, [0, -1], { w: 0.5, h: 0.4 });
      s.furniture(() => { g.mat('wood', '#4a3a2e'); HF.box(u - 0.28, 0, cw1 + 0.3, u - 0.25, 0.9, cw1 + 0.33); HF.box(u + 0.25, 0, cw1 + 0.3, u + 0.28, 0.9, cw1 + 0.33); });
      K.paintCloth = { u, w: (cw0 + cw1) / 2 };
    }
    const su = ws * uc;
    if (ok(su - 1.6, bw0, su + 1.6, bw0 + 3.6)) {
      // the flat rack: painted flats on edge between posts, their backs stencilled with the play they were made for
      const fl = [form.P.walls[1], form.P.walls[2], TS.copy, form.P.walls[3], TS.cream, form.P.green];
      s.furniture(() => {
        g.mat('brushed', form.frame); for (const e of [-1.5, 0, 1.5]) for (const w of [bw0, bw0 + 3.4]) HF.box(su + e - 0.04, 0, w - 0.04, su + e + 0.04, 3.2, w + 0.04);
        g.mat('brushed', form.frame); for (const w of [bw0, bw0 + 3.4]) HF.box(su - 1.5, 3.1, w - 0.03, su + 1.5, 3.16, w + 0.03);
        for (let i = 0; i < 6; i++) { const e = -1.3 + i * 0.52; g.mat('paint', fl[(i + K.seed) % fl.length]); HF.box(su + e - 0.02, 0.05, bw0 + 0.1, su + e + 0.02, 2.9 - (i % 3) * 0.25, bw0 + 3.3); }
      });
      HF.solid(su - 1.55, 0, bw0 - 0.05, su + 1.55, 3.2, bw0 + 3.45);
      HF.sign({ kind: 'label', text: 'FLATS · ' + CO.play.toUpperCase() + ' AND THE ONE BEFORE', palette: [TS.cream, TS.carbon] }, su, 2.0, bw0 - 0.06, [0, -1], { w: 1.8, h: 0.12 });
    }
  }
  await T();
  playbills(K);
}

// Past seasons' playbills along the hall's walls, two of each (the company's copy and the line's), drawn in paint and
// paper so the block's sign atlas is spared: kept clear of the stage, the foyer and the annex's doorways.
function playbills(K) {
  const { s, g, L, HF, form, D } = K, r = new Rng((K.seed ^ 0xb111) >>> 0);
  const st = HF.Bx(-SW / 2 - 7.5, -0.5, SW / 2 + 7.5, SD + 1.5);
  const clear = (p, q) => !(p > st[0] && p < st[2] && q > st[1] && q < st[3]) && q > FQ + 1.6 && q < D - 0.8;
  const doorQ = K.hasAnnex ? [5.2, D - 8.0] : [];
  const walls = [];
  // the back wall, then the two side walls of the hall
  for (let p = K.hp0 + 1.6; p < K.hp1 - 1.6; p += 2.6) walls.push({ p, q: D - 0.09, dp: 0, dq: -1 });
  for (const side of [0, 1]) {
    const p = side ? K.hp1 - 0.09 : K.hp0 + 0.09, annexWall = K.hasAnnex && ((side === 0 && K.annexLo) || (side === 1 && !K.annexLo));
    for (let q = FQ + 2.2; q < D - 1.2; q += 2.6) { if (annexWall && doorQ.some((d) => Math.abs(d - q) < 1.5)) continue; walls.push({ p, q, dp: side ? -1 : 1, dq: 0 }); }
  }
  const inks = [TS.red, TS.copy, form.P.ink, TS.calyx, TS.gold, TS.carbon];
  s.detail(() => {
    for (const b of walls) {
      const bp = b.p + b.dp * 0.012, bq = b.q + b.dq * 0.012; if (!clear(b.p + b.dp * 0.6, b.q + b.dq * 0.6)) continue;
      const ink = inks[r.i(0, inks.length - 1)], y0 = 1.45 + r.f(-0.05, 0.08);
      for (const k of [-1, 1]) {
        // a bill 0.5 by 0.7: paper, a title band, two lines of type in blocks, the second copy pinned beside the first
        const o = k * 0.3, tan = b.dq ? [o, 0] : [0, o], P0 = [bp + tan[0], bq + tan[1]];
        const box = (a0, y1, a1, y2, dz, mat, tint) => { g.mat(mat, tint); const u0 = b.dq ? P0[0] + a0 : P0[0], u1 = b.dq ? P0[0] + a1 : P0[0] + b.dp * dz, v0 = b.dq ? P0[1] : P0[1] + a0, v1 = b.dq ? P0[1] + b.dq * dz : P0[1] + a1; L.box(Math.min(u0, u1), y1, Math.min(v0, v1), Math.max(u0, u1), y2, Math.max(v0, v1)); };
        box(-0.25, y0, 0.25, y0 + 0.7, 0.006, 'paper', k < 0 ? TS.cream : TS.copy);
        box(-0.21, y0 + 0.48, 0.21, y0 + 0.62, 0.009, 'paint', ink);
        box(-0.18, y0 + 0.3, 0.12, y0 + 0.34, 0.009, 'paint', '#4a4440');
        box(-0.18, y0 + 0.22, 0.05, y0 + 0.25, 0.009, 'paint', '#4a4440');
        box(-0.18, y0 + 0.06, 0.18, y0 + 0.14, 0.009, 'paint', shadeHex(ink, 0.8));
      }
    }
  });
}

// The lot's spinward direction in the hall's (u, w): a flown piece is hung that way of its mark.
function spinward(K) {
  const L = K.L, HF = K.HF, dp = L.dirOf(1, 0), sp = Math.abs(dp[0]) > 0.5 ? [Math.sign(dp[0]), 0] : [0, Math.sign(L.dirOf(0, 1)[0])];
  return [sp[0] * HF.sp + sp[1] * HF.sq, sp[0] * HF.fp + sp[1] * HF.fq];
}

// The stage: raised 0.9 m and ten metres wide, steps up either side, a felt border and two legs, the fly bar at 6.5 m
// with its two cloths (one let down, one rolled), the marks on the boards, the pin rail for the fly line, the lighting
// bar over the front rows.
async function stage(K) {
  const { s, g, L, HF, form, hh, CO, ws } = K, T = K.T;
  T.lap('stage');
  HF.block(-SW / 2, 0, 0.1, SW / 2, SH, SD, 'planks', form.stage, { surf: 'wood' });
  s.structure(() => {
    g.mat('paint', TS.fern); HF.box(-SW / 2, 0.02, SD, SW / 2, SH - 0.05, SD + 0.015, { faces: 'B' });
    g.mat('wood', shadeHex(form.stage, 1.35)); HF.box(-SW / 2, SH - 0.05, SD - 0.06, SW / 2, SH + 0.012, SD + 0.03);
  });
  for (const sg of [-1, 1]) {
    const f = HF.M(sg * (SW / 2 - 0.75), SD + 1.3), c = L.P(f[0], f[1]), d = HF.dir(0, -1);
    stairs(s, c[0], 0, c[1], L.face(d[0], d[1]), SH, 1.3, 1.0, { mat: 'wood', tint: shadeHex(form.stage, 1.15), nosing: TS.fern });
  }
  await T();
  // the border over the stage's mouth and a leg each side, in the region's felt; the wings behind them
  s.structure(() => {
    g.mat('felt', form.felt, { sway: 0.05 }); HF.box(-SW / 2 - 0.7, 5.75, SD - 0.32, SW / 2 + 0.7, H, SD - 0.28, { faces: 'bB' });
    for (const sg of [-1, 1]) HF.box(sg * (SW / 2 - 0.25) - 0.55, SH, SD - 1.6, sg * (SW / 2 - 0.25) + 0.55, 5.8, SD - 1.56, { faces: 'bB' });
    g.mat('felt', shadeHex(form.felt, 0.55)); HF.box(-SW / 2, SH, 0.12, SW / 2, 5.9, 0.16, { faces: 'B' });
  });
  // the fly bar on its three lines, the lighting bar with its lanterns
  s.furniture(() => {
    g.mat('brushed', '#9ba4a8'); L.tube([HF.pt(-SW / 2 - 0.6, BAR, BW), HF.pt(SW / 2 + 0.6, BAR, BW)], 0.03, { segs: 6 });
    g.mat('cast', '#3a3e42'); for (const u of [-4.6, 0, 4.6]) L.tube([HF.pt(u, BAR, BW), HF.pt(u, H, BW)], 0.008, { segs: 3 });
    g.mat('weave', shadeHex(form.P.ground, 0.85)); L.tube([HF.pt(-CLW / 2, BAR - 0.14, BW + 0.32), HF.pt(CLW / 2, BAR - 0.14, BW + 0.32)], 0.09, { segs: 8 });
    g.mat('brushed', '#9ba4a8'); L.tube([HF.pt(-7.5, 6.1, SD + 6.5), HF.pt(7.5, 6.1, SD + 6.5)], 0.03, { segs: 6 });
    g.mat('cast', '#3a3e42'); for (const u of [-6, 6]) L.tube([HF.pt(u, 6.1, SD + 6.5), HF.pt(u, H, SD + 6.5)], 0.008, { segs: 3 });
    g.mat('cast', '#22242a'); for (let u = -6; u <= 6.01; u += 2) HF.box(u - 0.12, 5.7, SD + 6.32, u + 0.12, 6.04, SD + 6.72, { bevel: 0.02 });
  });
  await T();
  // the cloths: a street always, and the play's own; which one is let down is the fly book's (and the player's) business
  const seedStreet = ((K.seed >>> 3) & 1) === 0, flown = K.wroteNow('fly'), streetIn = seedStreet !== flown;
  const c1 = clothPiece(L, HF, [0, BAR - 0.06, BW + 0.06], (C) => paintCloth(C, 'street', form.P), { h: CLH, r: 6.5 });
  const c2 = clothPiece(L, HF, [0, BAR - 0.06, BW + 0.17], (C) => paintCloth(C, CO.cloth2, form.P), { h: CLH, r: 6.5 });
  if (c1) c1.roll(streetIn ? 1 : 0.02); if (c2) c2.roll(streetIn ? 0.02 : 1);
  K.cloth = { street: c1, other: c2, streetIn, k: streetIn ? 1 : 0 };
  await T();
  // the marks on the boards: white where the piece stands, red where it is hung, the drift between them spinward
  const drift = K.deck.drift(BAR), sw = spinward(K), mu = 1.6, mw = 3.6, ru = mu + sw[0] * drift, rw = mw + sw[1] * drift;
  K.drift = drift;
  s.detail(() => {
    for (const [u, w, c] of [[mu, mw, '#f4efe2'], [ru, rw, TS.red]]) { g.mat('plain', c); HF.box(u - 0.16, SH + 0.002, w - 0.022, u + 0.16, SH + 0.006, w + 0.022, { faces: 'Y' }); HF.box(u - 0.022, SH + 0.002, w - 0.16, u + 0.022, SH + 0.006, w + 0.16, { faces: 'Y' }); }
  });
  // a flown lantern on its own line, hung over the red mark, as the plate says
  const lp = HF.M(ru, rw); L.prop('lots-halls.lantern', lp[0], H - 0.05, lp[1], 0, { drop: H - 0.05 - 4.1, r: 0.24, col: K.rid === 'faircopy' ? TS.pink : '#f2c27a' });
  // the pin rail for the fly line on the wardrobe's side of the stage, the plate on it
  const pu = ws * (SW / 2 - 0.55), pw = 1.1;
  HF.prop('tansy.pinrail', pu, SH, pw, -ws * Math.PI / 2, { w: 1.3, top: BAR - SH - 0.1, n: 6 });
  HF.sign({ kind: 'plate', text: 'FLY LINE', lines: ['Flown pieces are hung ' + Math.round(drift * 100) + ' cm spinward of their marks.', 'A cloth let go from 6.5 m lands that far anti.', 'Deck ' + K.deck.n + ': (2 × 6.5)^1.5 ÷ (3 √' + Math.round(K.deck.r).toLocaleString('en-GB') + ') = ' + drift.toFixed(2) + ' m'] },
    pu - ws * 0.06, SH + 1.35, pw, [-ws, 0], { w: 0.62, h: 0.3 });
  K.pin = { u: pu, w: pw };
  // a ghost lamp on the stage when the hall is shut; the director's lectern and chair below the stage at a call
  if (hh.shut) HF.prop('tansy.ghostlamp', 0.6, SH, 4.2, 0, { lit: true });
  HF.prop('tansy.lectern', -1.4, 0, SD + 1.6, Math.PI, { wood: '#4a3a2e' });
  HF.prop('tansy.chair', -0.6, 0, SD + 1.7, Math.PI, { k: 4, wood: '#5a4030' });
  K.desk = { u: -1.4, w: SD + 1.6 };
  await T();
}

// The seats: 160 to 200 folding seats in rows facing the stage, a centre aisle or two side aisles, the steel frames in
// the region's colour; folded up between calls, down for the play. Stacks of spare seats against the walls; behind the
// seats in a long hall, the stage marked out on the floor in tape for rehearsing while the stage is in use.
async function seats(K) {
  const { s, g, HF, form, hh, CO, aisle, uHalf, wSeat } = K, T = K.T, r = new Rng((K.seed ^ 0x5ea75) >>> 0);
  T.lap('seats');
  const pitch = 0.52, rowP = 0.95, per = aisle === 'centre' ? 20 : 18, w0 = SD + 2.4;
  const maxRows = Math.max(1, Math.floor((wSeat - w0) / rowP) + 1);
  const blocks = aisle === 'centre' ? [[-0.7 - 10 * pitch, -0.7], [0.7, 0.7 + 10 * pitch]] : [[-9 * pitch, 9 * pitch]];
  const slots = []; for (const bl of blocks) { const k = Math.round((bl[1] - bl[0]) / pitch); for (let j = 0; j < k; j++) slots.push(bl[0] + (j + 0.5) * pitch); }
  const rows = []; let left = CO.seats;
  for (let i = 0; i < maxRows && left > 0; i++) { const n = Math.min(per, left); left -= n; rows.push({ i, w: w0 + i * rowP, n, use: slots.slice().sort((x, y) => Math.abs(x) - Math.abs(y)).slice(0, n).sort((x, y) => x - y) }); }
  K.rows = rows; K.seatCount = CO.seats - left; K.seatList = [];
  const odd = [TS.copy, TS.cream, TS.gold, shadeHex(form.seat, 0.7)];
  for (const row of rows) {
    s.furniture(() => {
      g.mat('brushed', form.frame, { rough: -0.1 });
      for (const bl of blocks) {
        const us = row.use.filter((u) => u >= bl[0] && u <= bl[1]); if (!us.length) continue;
        HF.box(us[0] - pitch / 2, 0, row.w + 0.12, us[us.length - 1] + pitch / 2, 0.05, row.w + 0.18);
        for (const u of us.concat([us[us.length - 1] + pitch])) HF.box(u - pitch / 2 - 0.014, 0, row.w - 0.16, u - pitch / 2 + 0.014, 0.6, row.w + 0.2, { faces: 'aAYbB' });
      }
      for (const u of row.use) {
        const k = (row.i * 31 + Math.round(u * 10)) % 23, c = k === 7 ? odd[(row.i + k) % odd.length] : form.seat, folded = r.next() < hh.fold && !(row.i === 2 && Math.abs(u - (aisle === 'centre' ? 0.96 : -4.42)) < 0.1);
        g.mat('paint', c, { rough: -0.05 });
        if (folded) HF.box(u - 0.22, 0.42, row.w + 0.1, u + 0.22, 0.84, row.w + 0.14);
        else { HF.box(u - 0.22, 0.42, row.w - 0.2, u + 0.22, 0.46, row.w + 0.17, { bevel: 0.01 }); K.seatList.push([u, row.w]); }
        HF.box(u - 0.22, 0.5, row.w + 0.18, u + 0.22, 0.9, row.w + 0.22, { faces: 'aAbBY' });
      }
    });
    for (const bl of blocks) { const us = row.use.filter((u) => u >= bl[0] && u <= bl[1]); if (us.length) HF.solid(us[0] - pitch / 2, 0, row.w - 0.22, us[us.length - 1] + pitch / 2, 0.9, row.w + 0.24); }
    if (row.i % 3 === 2) await T();
  }
  K.blocks = blocks; K.lastRow = rows.length ? rows[rows.length - 1].w : w0;
  // spare seats stacked against the side walls
  for (const sg of [-1, 1]) for (let i = 0; i < 2; i++) HF.prop('tansy.foldstack', sg * (uHalf - 0.35), 0, SD + 3 + i * 2.2, -sg * Math.PI / 2, { n: 6 + ((K.seed >>> i) % 5), col: form.seat });
  // a long hall: the stage in tape on the floor behind the seats, for rehearsing while the stage is being built on
  const tw0 = K.lastRow + 2.6;
  K.tape = null;
  if (wSeat - tw0 > SD + 0.6) {
    s.detail(() => {
      g.mat('plain', '#f4efe2');
      HF.box(-SW / 2, 0.002, tw0, SW / 2, 0.006, tw0 + 0.05, { faces: 'Y' }); HF.box(-SW / 2, 0.002, tw0 + SD - 0.05, SW / 2, 0.006, tw0 + SD, { faces: 'Y' });
      for (const u of [-SW / 2, SW / 2 - 0.05]) HF.box(u, 0.002, tw0, u + 0.05, 0.006, tw0 + SD, { faces: 'Y' });
      g.mat('plain', TS.red); HF.box(-0.15, 0.002, tw0 + 1.8, 0.15, 0.006, tw0 + 1.85, { faces: 'Y' });
    });
    s.furniture(() => { g.mat('wood', '#4a3a2e'); HF.box(-0.55, 0, tw0 + SD + 0.66, -0.5, 1.4, tw0 + SD + 0.72); HF.box(0.5, 0, tw0 + SD + 0.66, 0.55, 1.4, tw0 + SD + 0.72); HF.box(-0.5, 0.6, tw0 + SD + 0.64, 0.5, 1.35, tw0 + SD + 0.66); });
    HF.sign({ kind: 'chalk', title: 'THE STAGE, IN TAPE', lines: ['for rehearsing', 'while the stage is built on', 'red: the knock'] }, 0, 0.97, tw0 + SD + 0.63, [0, -1], { w: 0.9, h: 0.68 });
    HF.prop('tansy.stool', -SW / 2 - 0.8, 0, tw0 + 1.2, 0, { wood: '#8a6a46' }); HF.prop('tansy.stool', SW / 2 + 0.8, 0, tw0 + 2.4, 0, { wood: '#8a6a46' });
    K.tape = { w0: tw0 };
  }
  await T();
}

// The wardrobe (rails of costumes, a long mirror) and the band corner (four chairs, stands, cases): beside the stage in
// a hall with no annex, in the low annex when the lot is wide.
async function wings(K) {
  const { s, g, L, HF, form, rid, ws, hasAnnex, D } = K, T = K.T;
  T.lap('wings');
  const cols = rid === 'lines' ? [TS.white, TS.carbon, TS.red, TS.oat, TS.white] : rid === 'faircopy' ? [TS.oat, TS.vellum, TS.pink, TS.copy, '#e9dcc4'] : [TS.pink, TS.calyx, TS.copy, TS.cream, TS.gold];
  if (hasAnnex) {
    const p0 = K.ap0 + 0.2, p1 = K.ap1 - 0.2, out = K.annexLo ? p0 : p1, inn = K.annexLo ? p1 : p0, sg = K.annexLo ? 1 : -1, pm = (p0 + p1) / 2, qb = D - 10.5;
    // a partition between the wardrobe (front) and the band room (back), with a doorway
    L.wallP(qb, K.ap0, K.ap1, 0, 3.4, { tint: form.wall, mat: 'plaster', dado: { h: 1.1, mat: 'paint', tint: form.dado }, skirt: TS.fern, openings: [{ at: (K.ap1 - K.ap0) / 2 - 0.7, w: 1.4, h: 2.3 }], t: 0.12 });
    for (let q = 6.5, i = 0; q < qb - 2; q += 2.6, i++) L.prop('tansy.costumerail', pm + (i % 2 ? 0.8 : -0.8), 0, q, Math.PI / 2, { w: 2.0, cols, seed: K.seed + i });
    L.prop('tansy.mirror', out + sg * 0.02, 0, 3.4, sg * Math.PI / 2, { w: 2.6 });
    L.prop('tansy.stool', out + sg * 0.9, 0, 3.0, 0, { wood: '#8a6a46' });
    L.sign({ kind: 'label', text: 'WARDROBE · TWO OF EVERYTHING', palette: [TS.cream, TS.carbon] }, inn - sg * 0.1, 2.5, 4.4, [-sg, 0], { w: 1.4, h: 0.14 });
    K.wardrobe = { p: pm, q: 5.6, y: 1.2 };
    await T();
    const bq = (qb + D) / 2, bp = pm;
    for (let i = 0; i < 4; i++) { const t = (i - 1.5) * 0.55, cp = bp + Math.sin(t) * 1.6, cq = bq + 1.0 - Math.cos(t) * 1.6; L.prop('tansy.chair', cp, 0, cq, -t, { k: i % 5, wood: '#5a4030' }); L.prop('tansy.musicstand', cp - Math.sin(t) * 0.6, 0, cq + Math.cos(t) * 0.6, Math.PI - t); }
    L.prop('tansy.case', out + sg * 0.25, 0, D - 1.0, sg * Math.PI / 2, { col: '#3a2e26', h: 1.1 }); L.prop('tansy.case', out + sg * 0.25, 0, D - 1.6, sg * Math.PI / 2, { col: '#5a3a2e', h: 0.8 });
    s.deco(() => { g.mat('felt', shadeHex(form.felt, 0.8)); L.box(bp - 2.0, 0.004, bq - 1.5, bp + 2.0, 0.012, bq + 1.6, { faces: 'Y' }); });
    K.band = { p: bp, q: bq, chairs: [0, 1, 2, 3].map((i) => { const t = (i - 1.5) * 0.55; return [bp + Math.sin(t) * 1.6, bq + 1.0 - Math.cos(t) * 1.6, -t]; }) };
    await T();
    return;
  }
  // in the hall: the wardrobe behind a screen on one side of the stage, the band corner on the other
  const a0 = SW / 2 + 0.9, a1 = SW / 2 + 6.4;
  s.structure(() => { g.mat('paint', shadeHex(form.dado, 1.1)); HF.box(ws * a0, 0, 5.9, ws * (a0 + 1.6), 2.3, 6.0); HF.box(ws * (a0 + 2.8), 0, 5.9, ws * a1, 2.3, 6.0); HF.box(ws * a1, 0, 0.3, ws * (a1 + 0.1), 2.3, 6.0); });
  HF.solid(Math.min(ws * a0, ws * (a0 + 1.6)), 0, 5.9, Math.max(ws * a0, ws * (a0 + 1.6)), 2.3, 6.0); HF.solid(Math.min(ws * (a0 + 2.8), ws * a1), 0, 5.9, Math.max(ws * (a0 + 2.8), ws * a1), 2.3, 6.0);
  HF.solid(Math.min(ws * a1, ws * (a1 + 0.1)), 0, 0.3, Math.max(ws * a1, ws * (a1 + 0.1)), 2.3, 6.0);
  HF.prop('tansy.costumerail', ws * (a0 + 2.6), 0, 2.4, 0, { w: 2.2, cols, seed: K.seed }); HF.prop('tansy.costumerail', ws * (a0 + 2.6), 0, 4.3, 0, { w: 2.2, cols, seed: K.seed + 3 });
  HF.prop('tansy.mirror', ws * (a0 + 2.6), 0, 0.14, 0, { w: 2.6 });
  HF.prop('tansy.stool', ws * (a0 + 1.0), 0, 1.1, 0, { wood: '#8a6a46' });
  HF.sign({ kind: 'label', text: 'WARDROBE · TWO OF EVERYTHING', palette: [TS.cream, TS.carbon] }, ws * (a0 + 3.8), 2.0, 6.02, [0, 1], { w: 1.4, h: 0.14 });
  const wm = HF.M(ws * (a0 + 2.2), 6.6); K.wardrobe = { p: wm[0], q: wm[1], y: 1.2 };
  await T();
  const bu = -ws * (SW / 2 + 3.0), bw = 3.0, chairs = [];
  for (let i = 0; i < 4; i++) { const t = (i - 1.5) * 0.5, cu = bu - ws * Math.sin(t) * 1.5, cw = bw + 1.2 - Math.cos(t) * 1.5; HF.prop('tansy.chair', cu, 0, cw, ws * t, { k: i % 5, wood: '#5a4030' }); HF.prop('tansy.musicstand', cu + ws * Math.sin(t) * 0.6, 0, cw + Math.cos(t) * 0.6, ws * t + Math.PI); const m = HF.M(cu, cw); chairs.push([m[0], m[1], HF.ang(ws * t)]); }
  HF.prop('tansy.case', bu - ws * 1.6, 0, 0.5, 0, { col: '#3a2e26', h: 1.1 }); HF.prop('tansy.case', bu - ws * 1.1, 0, 0.5, 0, { col: '#5a3a2e', h: 0.8 });
  s.deco(() => { g.mat('felt', shadeHex(form.felt, 0.8)); HF.box(bu - 2.0, 0.004, 1.2, bu + 2.0, 0.012, 5.4, { faces: 'Y' }); });
  const bm = HF.M(bu, bw); K.band = { p: bm[0], q: bm[1], chairs };
  await T();
}

// The foyer by the door: the notice wall (the season card, the vote board, the region's notice) and the tea hatch.
async function foyer(K) {
  const { s, g, L, form, hh, CO, rid, pc } = K, T = K.T;
  T.lap('foyer');
  const np = pc - 3.4, tp = pc + 3.6;
  // the notice wall: a cork screen on two feet, facing the way in
  s.furniture(() => {
    g.mat('wood', '#4a3a2e'); L.box(np - 0.08, 0, 0.9, np, 2.3, 4.3, { bevel: 0.01 }); for (const q of [1.0, 4.2]) L.box(np - 0.4, 0, q - 0.05, np + 0.3, 0.06, q + 0.05);
    g.mat('felt', '#b8956a'); L.box(np, 0.5, 1.0, np + 0.012, 2.2, 4.2, { faces: 'P' });
  });
  L.solid(np - 0.1, 0, 0.9, np + 0.02, 2.3, 4.3);
  const season = [CO.NAME, 'this season: ' + CO.play, 'rehearsals 16:00 (day shift)', 'and 11:00 (nights)', 'votes on next season, Friday', 'bring your cup'];
  pair(K, { title: season[0], lines: season.slice(1) }, np + 0.02, 1.62, 1.35, [1, 0], { w: 0.46, h: 0.6, side: 1 });
  const vb = voteBoard(K);
  L.sign({ kind: 'chalk', title: 'NEXT SEASON', lines: vb }, np + 0.02, 1.55, 3.35, [1, 0], { w: 0.82, h: 0.7 });
  const notes = REGION_NOTE[rid] || REGION_NOTE.lines, nt = notes[K.seed % notes.length];
  pair(K, { title: nt[0], lines: nt.slice(1) }, np + 0.02, 0.88, 1.35, [1, 0], { w: 0.4, h: 0.44, side: 1 });
  K.notice = { p: np + 0.5, nt };
  await T();
  // the tea hatch: a counter with the urn, a board of cups on hooks with names on them twice
  L.prop('counter', tp, 0, 2.6, -Math.PI / 2, { w: 2.4, d: 0.7, h: 0.98, body: form.dado, top: '#c9c2b4' });
  L.prop('tansy.urn', tp + 0.12, 0.98, 2.1, -Math.PI / 2, { col: '#b9bcbc' });
  s.structure(() => { g.mat('paint', form.wall); L.box(tp + 1.0, 0, 1.0, tp + 1.12, 2.4, 4.2); });
  L.solid(tp + 1.0, 0, 1.0, tp + 1.12, 2.4, 4.2);
  s.detail(() => {
    g.mat('wood', '#6a4a32'); L.box(tp + 0.94, 1.3, 1.4, tp + 1.0, 1.9, 3.9);
    for (let i = 0; i < 10; i++) { const q = 1.6 + i * 0.24, y = i % 2 ? 1.45 : 1.72; g.mat('glaze', [TS.cream, TS.copy, '#e1d2b6', TS.red, '#c9cfd8'][(i + K.seed) % 5]); L.box(tp + 0.82, y - 0.06, q - 0.05, tp + 0.93, y + 0.06, q + 0.05); }
    if (hh.hatch) { g.mat('glaze', TS.cream); for (let i = 0; i < 5; i++) L.box(tp - 0.18, 0.98, 2.9 + i * 0.13, tp - 0.08, 1.07, 2.98 + i * 0.13); }
  });
  L.sign({ kind: 'notice', title: 'TEA', lines: [K.pick(51, HATCH)] }, tp + 0.93, 2.15, 2.6, [-1, 0], { w: 0.42, h: 0.34 });
  K.hatchAt = { p: tp, q: 2.6 };
  // what the region keeps by the door
  if (rid === 'lines') L.prop('tansy.bootrack', pc - 2.3, 0, 0.62, 0, { w: 1.6, seed: K.seed % 9, chalk: TS.red });
  else if (rid === 'holdings') { L.prop('tansy.pram', pc + 2.0, 0, 4.0, 0.3, { cover: TS.pink }); L.prop('tansy.pram', pc + 2.8, 0, 4.2, -0.2, { cover: TS.copy }); }
  else L.prop('tansy.cushionbox', pc - 2.2, 0, 4.0, 0, { cols: [TS.pink, TS.copy, TS.cream, TS.gold] });
  await T();
}

// The vote board's lines (section 5): two titles with their figures, the guests' column (not counted, kept).
function voteBoard(K) {
  const CO = K.CO, g0 = CO.guests + (K.wroteNow('vote') ? 1 : 0);
  return CO.votes.map((v) => v[0] + ' · for ' + v[1] + ', against ' + v[2]).concat(['guests: ' + g0 + ', not counted, kept']);
}

// The lights: the hall's tubes under the trusses, two lanterns from the bar on the stage, the border's light, the
// wardrobe, the band, the foyer and the hatch; at night the ghost lamp and one lamp by the door.
async function lights(K) {
  const { s, L, HF, hh, col, uHalf, wSeat, clipAll, rid } = K, T = K.T;
  T.lap('lights');
  const house = hh.show ? 0.35 : hh.reh ? 1.3 : hh.band ? 1.0 : hh.shut ? 0 : 1.7, onStage = hh.reh ? 5.5 : hh.show ? 8 : hh.shut ? 0 : 1.6;
  if (house > 0) for (const u of [-uHalf * 0.45, uHalf * 0.45]) K.light({ at: HF.pt(u, H - 0.6, SD + 0.5), to: HF.pt(u, H - 0.6, Math.max(SD + 4, wSeat)), type: 'tube', color: col, power: house * 2.2, range: 9, lamp: true, radius: 0.35, clip: clipAll });
  if (onStage > 0) {
    for (const sg of [-1, 1]) K.light({ at: HF.pt(sg * 3, 5.75, SD + 6.4), to: HF.pt(sg * 1.4, 1.2, 3.4), type: 'spot', cone: 0.48, color: '#fff0d6', power: onStage, range: 13, lamp: true, clip: clipAll });
    K.light({ at: HF.pt(-4.4, 5.5, 3.0), to: HF.pt(4.4, 5.5, 3.0), type: 'tube', color: col, power: hh.reh || hh.show ? 2.4 : 0.9, range: 6, lamp: true, radius: 0.15, clip: clipAll });
  }
  const wd = K.wardrobe, bd = K.band;
  if (!hh.shut) {
    K.light({ at: [wd.p, 2.6, wd.q - 1.5], type: 'point', color: '#ffe0b8', power: hh.reh || hh.show ? 1.6 : 0.8, range: 5.5, lamp: false, clip: clipAll });
    K.light({ at: [bd.p, 2.7, bd.q], type: 'point', color: col, power: hh.band || hh.reh ? 1.5 : 0.6, range: 5, lamp: false, clip: clipAll });
  }
  if (K.hasAnnex) { const am = (K.ap0 + K.ap1) / 2; K.light({ at: [am, 3.1, 1.2], to: [am, 3.1, K.D - 1.2], type: 'tube', color: col, power: hh.shut ? 0.15 : 1.4, range: 5, lamp: true, radius: 0.15, clip: L.clip(K.ap0, -0.3, 0, K.ap1, 3.4, K.D, 0.05) }); }
  K.light({ at: [K.pc - 4.5, 3.4, 2.6], to: [K.pc + 4.5, 3.4, 2.6], type: 'tube', color: col, power: hh.shut ? 0.2 : 1.4, range: 5, lamp: true, radius: 0.15, clip: clipAll });
  if (hh.hatch) K.light({ at: [K.hatchAt.p + 0.3, 2.3, K.hatchAt.q], type: 'point', color: '#ffd9a0', power: 1.1, range: 3.5, lamp: false, clip: clipAll });
  if (hh.shut) {
    const gl = HF.pt(0.6, SH + 1.7, 4.2); K.light({ at: gl, type: 'point', color: '#fff1d0', power: 1.4, range: 9, lamp: false, clip: clipAll });
    nightLamp(K, [K.pc + 1.8, 2.2, 1.0]);
  }
  // the shift change: the lobby's red ten minutes, over the door of a Line quarter's hall
  const shift = [5.83, 13.83, 21.83].some((t) => K.h >= t && K.h < t + 0.17);
  if (rid === 'lines' && shift) K.light({ at: [K.pc, 3.0, 1.2], type: 'point', color: '#ff3b2e', power: 2.0, range: 7, lamp: false, clip: clipAll });
  L.glowBox(K.hp0, 0, 0.3, K.hp1, H, K.D, { sky: mixHex(K.form.wall, '#ffffff', 0.4), ground: shadeHex(K.form.floor[1], 0.8), power: hh.shut ? 0.03 : hh.show ? 0.06 : 0.12 });
  await T();
}

// A reel for the band corner (section 2: a small band that plays reels), plucked, with a frame drum.
const REEL = {
  tune: [['D5', 0.5], ['F#5', 0.5], ['A5', 0.5], ['F#5', 0.5], ['E5', 0.5], ['D5', 0.5], ['B4', 0.5], ['A4', 0.5], ['B4', 0.5], ['D5', 0.5], ['E5', 0.5], ['F#5', 0.5], ['E5', 1], ['D5', 1],
    ['A4', 0.5], ['D5', 0.5], ['F#5', 0.5], ['A5', 0.5], ['B5', 0.5], ['A5', 0.5], ['F#5', 0.5], ['D5', 0.5], ['E5', 0.5], ['F#5', 0.5], ['E5', 0.5], ['C#5', 0.5], ['D5', 2]],
  bass: [['D3', 1], ['A3', 1], ['D3', 1], ['A3', 1], ['G3', 1], ['D3', 1], ['A2', 1], ['A3', 1], ['D3', 1], ['A3', 1], ['G3', 1], ['B3', 1], ['A2', 1], ['A3', 1], ['D3', 2]],
  drum: [['boom', 1], ['tek', 0.5], ['ka', 0.5], ['frame', 1], ['tek', 1]],
};

// What the player can do, who is there at this hour, the walkways, the zone and the sound.
function life(K) {
  const { s, g, L, W, D, info, rid, hh, CO, HF, ws, uHalf, pc, form } = K;
  void g; void W; void form;
  const turn = (gm, salt, list) => K.pick(salt + Math.floor((gm.time || performance.now() / 1000) / 5), list);
  const seasonLine = CO.NAME + ' · this season: ' + CO.play + ' · rehearsals 16:00 (day shift) and 11:00 (nights) · votes on next season, Friday · bring your cup';
  const np = K.notice.p, nt = K.notice.nt;
  // ---- the notice wall: the season card, the region's notice, the vote board
  K.act(np, 1.5, 1.6, 1.2, 'Read the season card', (gm) => K.say(gm, 'The notice wall', [seasonLine, 'The blue copy is pinned beside it, the same in another hand, a little faded.', hh.reh ? 'Today\'s call is the ' + hh.call + ' rehearsal. It is on now.' : 'The next call is on the card. ' + (K.h < 11 ? 'Eleven, for the nights.' : K.h < 16 ? 'Four, for the day shift.' : 'Eleven tomorrow.')]));
  K.act(np, 0.9, 1.6, 0.9, 'Read the notice under it', (gm) => { if (rid === 'lines' && /VAT/.test(nt[0])) K.find(gm, null, 'No vat talk after the bell'); return K.say(gm, 'The notice wall', [nt.join(' · '), 'Two copies, white and blue. Somebody has underlined the white one.']); });
  K.act(np, 1.5, 3.35, 1.1, (gm) => (K.wrote(gm, 'vote') ? 'Read the vote board' : 'Chalk a mark for the guests'), async (gm) => {
    const lines = ['NEXT SEASON · ' + CO.votes.map((v) => v[0] + ' for ' + v[1] + ', against ' + v[2]).join(' · ')];
    if (rid !== 'holdings') lines.push('One title on every vote board in a Line quarter is a play about the vats. This one is ' + CO.votes[1][0] + '. It has ' + CO.votes[1][1] + '.');
    if (K.wrote(gm, 'vote')) return K.say(gm, 'The vote board', lines.concat(['Your mark is in the guests\' column, white on the board and blue on the sheet. Not counted. Kept.']));
    await K.say(gm, 'The vote board', lines.concat([K.pick(53, VOTE_SAY), K.pick(55, VOTE_DO)]));
    K.sfx(gm, 'chalk', np - 0.4, 1.5, 3.35, { vol: 0.3 });
    K.keep(gm, 'vote', 'a guest\'s mark on the vote board of ' + CO.name + ', not counted, kept');
  });
  // ---- the tea hatch
  const hp = K.hatchAt;
  K.act(hp.p - 0.7, 1.1, hp.q, 1.3, hh.hatch ? 'Ask for tea' : 'Read the hatch card', (gm) => {
    if (!hh.hatch) return K.say(gm, 'The tea hatch', [K.pick(51, HATCH), 'The urn is cold and the hatch is shut. It opens at the call.']);
    K.sfx(gm, 'pour', hp.p + 0.1, 1.1, hp.q - 0.5, { vol: 0.3 });
    return K.say(gm, firstOf(CO.hatch) + ', at the hatch', [turn(gm, 57, HATCH_DO), turn(gm, 59, HATCH)]);
  }, { kind: 'talk' });
  // ---- the stage: the cloth, the fly line and its plate
  const cl = HF.M(0, SD + 0.9);
  K.act(cl[0], 1.6, cl[1], 1.8, 'Look at the cloth', (gm) => {
    const now = K.cloth.k > 0.5 ? 'street' : CO.cloth2, other = now === 'street' ? CO.cloth2 : 'street';
    return K.say(gm, 'The fly bar', ['Two cloths on the bar at six and a half metres. Let down: ' + CLOTH_WORDS[now] + '. Rolled up above it: ' + CLOTH_WORDS[other] + '.', 'One cloth is always a street. Every company in the drum keeps one.']);
  });
  const pin = HF.M(K.pin.u - ws * 0.8, K.pin.w + 0.5);
  const plate = 'Flown pieces are hung ' + Math.round(K.drift * 100) + ' cm spinward of their marks. A cloth let go from 6.5 m lands that far anti.';
  K.act(pin[0], SH + 1.3, pin[1], 1.2, 'Read the fly line\'s plate', (gm) => K.say(gm, 'The pin rail', [plate, 'Under it, in a stage hand\'s writing: deck ' + K.deck.n + ', (2 × 6.5)^1.5 ÷ (3 √' + Math.round(K.deck.r) + ') = ' + K.drift.toFixed(2) + ' m. Two tape marks on the boards, white and red, ' + Math.round(K.drift * 100) + ' cm apart.', turn(gm, 61, FLY_SAY)]));
  const pin2 = HF.M(K.pin.u - ws * 0.8, K.pin.w - 0.3), pinAt = HF.M(K.pin.u, K.pin.w);
  let anim = null;
  K.act(pin2[0], SH + 1.1, pin2[1], 1.0, (gm) => (K.wrote(gm, 'fly') ? 'Read the fly book' : 'Help haul the fly line'), async (gm) => {
    if (K.wrote(gm, 'fly')) return K.say(gm, 'The fly book', [K.pick(63, FLY_AGAIN)]);
    if (anim) return;
    anim = { t: 0, up: K.cloth.k > 0.5 ? K.cloth.street : K.cloth.other, down: K.cloth.k > 0.5 ? K.cloth.other : K.cloth.street };
    K.sfx(gm, 'whoosh', pinAt[0], BAR, pinAt[1], { vol: 0.25 });
    await K.say(gm, firstOf(CO.hand) + ', on the fly line', [K.pick(65, K.cloth.k > 0.5 ? FLY_DO : FLY_DOWN)]);
    K.keep(gm, 'fly', 'a line in the fly book of ' + CO.name + ': the cloth changed by a guest');
  });
  s.every((dt, gm) => {
    if (!anim) return;
    anim.t += dt; const k = Math.min(1, anim.t / 5);
    if (anim.up) anim.up.roll(k < 0.5 ? 1 - k * 2 : 0.02); if (anim.down) anim.down.roll(k < 0.5 ? 0.02 : (k - 0.5) * 2);
    if (k >= 1) { K.cloth.k = K.cloth.k > 0.5 ? 0 : 1; if (gm) K.sfx(gm, 'clunk', pinAt[0], 1.0, pinAt[1], { vol: 0.2 }); anim = null; }
  });
  // ---- a seat in the third row, on the aisle: sit, and watch whatever is on
  const row = K.rows[Math.min(2, K.rows.length - 1)], su = K.aisle === 'centre' ? 0.7 + 0.26 : -9 * 0.52 + 0.26, sa = HF.M(su, row.w), aisleAt = HF.M(su + (K.aisle === 'centre' ? -0.75 : -0.75), row.w);
  let seated = false, watching = false;
  K.act(sa[0], 0.8, sa[1], 1.0, () => (seated ? 'Stand up' : hh.reh ? 'Sit and watch the rehearsal' : hh.show ? 'Take a seat for the play' : 'Sit in the third row'), async (gm) => {
    const pl = gm.player; if (!pl || !pl.sit) return;
    if (seated) { seated = false; pl.stand(); const c = L.P(aisleAt[0], aisleAt[1]); pl.place(s.frame, c[0], 0, c[1], L.pyaw(HF.ang(Math.PI)), 0); return; }
    const c = L.P(sa[0], sa[1]); pl.sit({ x: c[0], y: 0, z: c[1], yaw: L.yaw(HF.ang(Math.PI)), eye: 1.16, hall: K.lot.id }); pl.yaw = L.pyaw(HF.ang(Math.PI)); pl.pitch = 0.02; seated = true;
    if (watching) return;
    if (hh.reh || hh.show) {
      watching = true;
      const sc = K.pick(67, SCENES[CO.play] || SCENES['Two Keys']);
      const lines = [hh.show ? 'The house lamps go down. ' + CO.play + ', by ' + CO.name + '.' : STAGE_LOOK[rid] || STAGE_LOOK.lines].concat(sc);
      if (hh.reh) lines.push(K.pick(69, NOTES)); lines.push(...sc); lines.push(hh.reh ? K.pick(71, AGAIN) : 'The scene ends. Two hundred seats, and most of them clap.');
      await K.say(gm, CO.play, lines);
      const st = HF.M(0, 3.6); K.sfx(gm, 'applause', st[0], 1.2, st[1] + 4, { vol: hh.show ? 0.6 : 0.2 });
      watching = false;
    } else K.note(gm, hh.shut ? K.pick(73, SHUT) : K.pick(75, IDLE));
  });
  // ---- the director at the lectern, the wardrobe, the band corner
  const dk = HF.M(K.desk.u, K.desk.w + 0.6);
  K.act(dk[0], 1.2, dk[1], 1.4, hh.reh ? 'Talk to the director' : 'Read the script on the lectern', (gm) => hh.reh
    ? K.say(gm, CO.director + ', who directs', [turn(gm, 77, DIRECTOR[rid] || DIRECTOR.lines)])
    : K.say(gm, 'The lectern', ['The prompt copy of ' + CO.play + ', open at the knock. Every cut in pencil, and the same cut in the blue copy under it.', K.pick(79, ['A note in the margin: "late on the knock. AGAIN."', 'A note in the margin: "no vats. we said."', 'A note in the margin: "Act two from the top Friday. Bring cups."', 'A note in the margin, in two hands: "louder" and, under it, "clearer".'])]), { kind: 'talk' });
  const wd = K.wardrobe;
  K.act(wd.p, 1.3, wd.q, 1.6, 'Look at the wardrobe', (gm) => K.say(gm, 'The wardrobe', [K.pick(81, [
    'Rails of costumes, each with a tag in two copies: the part, the player, the play. Two of everything: one on, one mended.',
    'A long mirror, sticks of grease paint on the shelf under it, labelled. A line white with the collar number taped over: a player, not a hand.',
    'Coats for a wedding, an apron for a cook, a station keeper\'s cap. A slip on the rail: "Ninety-four for supper needs ninety-four napkins. We have eleven."',
    'Cardigans, mostly, and one long coat that has been in every play for thirty years, altered every time and copied once.']), rid === 'lines' ? 'Line whites hang at the end of the rail. They are for the plays, not the shifts, and have no numbers on.' : rid === 'faircopy' ? 'Canes on a hook by the mirror. Cushions in a pile, one with a name on it twice.' : 'A box of children\'s costumes in berry pink, all of them a little too small for somebody.']));
  const bd = K.band;
  let reel = null;
  K.act(bd.p, 1.1, bd.q, 1.8, hh.band || hh.reh ? 'Ask the band for a reel' : 'Look at the band corner', (gm) => {
    if (!(hh.band || hh.reh)) return K.say(gm, 'The band corner', ['Four chairs, four stands, two cases. The parts on the stands are reels, copied out twice, the blue copies clipped behind.', 'A card: "Band after the late shift. Tuning before it. Not during the scene."']);
    if (reel && reel.playing && reel.playing()) return K.note(gm, 'They are playing already. One of them nods at you without missing a note.');
    if (gm.audio && gm.audio.tune && gm.toListener) {
      const f = s.frame, c = L.P(bd.p, bd.q);
      reel = gm.audio.tune({ bpm: 116, pos: () => gm.toListener(f, c[0], 1.2, c[1]), loop: false, parts: [{ voice: 'pluck', notes: REEL.tune }, { voice: 'pluck', notes: REEL.bass, vol: 0.7 }, { voice: 'drum', notes: REEL.drum.concat(REEL.drum, REEL.drum, REEL.drum, REEL.drum), vol: 0.6 }] });
    }
    return K.say(gm, 'The band', [K.pick(83, ['"One reel. Then back to tuning."', '"A reel for a guest. Line Six would want two."', '"This is the one we play after the late shift. You\'re early."', '"Quietly. There\'s a scene on."'])]);
  }, { kind: 'talk' });
  s.onDispose(() => { try { if (reel && reel.stop) reel.stop(0.5); } catch (e) { /* gone */ } });

  // ---- people at this hour: players on the stage, the director, the stage hand, the band, the hatch, the wardrobe
  const tags = (t) => ['company', 'tansy-company'].concat(t);
  let nReh = 0;
  if (hh.reh || hh.show) {
    const np2 = rid === 'faircopy' ? 6 : 6 + (K.seed % 7);
    for (let i = 0; i < np2; i++) { const u = -3.6 + (i % 6) * 1.45 + (i >= 6 ? 0.7 : 0), w = i >= 6 ? 2.7 : 4.3 - (i % 2) * 0.5; HF.spot('perform', u, SH, w, ((i * 3) % 5 - 2) * 0.25, { tags: tags(['sing', 'players', 'companyreh']) }); nReh++; }
  }
  if (hh.reh) {
    HF.spot('stand', K.desk.u + 0.1, 0, K.desk.w + 0.5, Math.PI, { tags: tags(['director', 'companyreh']) }); nReh++;
    for (const c of K.seatList.filter((x, i) => i % 23 === 5).slice(0, 4)) { HF.spot('sit', c[0], 0.46, c[1], Math.PI, { tags: tags(['children', 'watch', 'companyreh']) }); nReh++; }
  }
  if (!hh.shut) HF.spot('work', K.pin.u - ws * 0.5, SH, K.pin.w, ws * Math.PI / 2, { tags: tags(['crew']) });
  if (hh.reh || hh.band) for (const c of bd.chairs) L.spot('sit', c[0], 0.46, c[1], c[2], { tags: tags(['band', 'tune']) });
  if (hh.hatch) L.spot('counter', hp.p + 0.55, 0, hp.q, -Math.PI / 2, { tags: tags(['serve']) });
  if (hh.reh || hh.show) L.spot('work', wd.p, 0, wd.q, 0, { tags: tags(['sew', 'wardrobe']) });
  let nAud = 0;
  if (hh.show || hh.band) { const every = hh.show ? 3 : 11; K.seatList.forEach((c, i) => { if (i % every === 1) { HF.spot('sit', c[0], 0.46, c[1], Math.PI, { tags: tags(['audience', 'watch']) }); nAud++; } }); }
  if (hh.idle) { L.spot('stand', np + 0.6, 0, 2.2, -Math.PI / 2, { tags: tags(['read', 'board']) }); }

  // ---- walkways: the door through the foyer, round the seats, along the front of the stage
  const ua = uHalf - 1.0, wf = SD + 1.9, wb = K.lastRow + 1.1, P2 = (u, w) => HF.M(u, w);
  const lines = [[[pc, -0.7], [pc, 1.4], [pc, FQ - 0.5]], [[K.hp0 + 1.0, FQ - 0.5], [K.hp1 - 1.0, FQ - 0.5]], [[pc, 1.4], [np + 0.7, 1.4]], [[pc, 1.4], [hp.p - 0.8, 1.4]],
    [P2(-ua, wf), P2(ua, wf)], [P2(-ua, wb), P2(ua, wb)], [P2(-ua, wf), P2(-ua, wb)], [P2(ua, wf), P2(ua, wb)]];
  if (K.aisle === 'centre') lines.push([P2(0, wf), P2(0, wb)]);
  const near = [P2(-ua, wb), P2(ua, wb), P2(-ua, wf), P2(ua, wf)].sort((x, y) => x[1] - y[1])[0];
  lines.push([[near[0], FQ - 0.5], near]);
  if (K.orient === 'back') lines.push([[pc, FQ - 0.5], P2(0, wb)]);
  if (K.hasAnnex) { const ex = K.annexLo ? K.hp0 : K.hp1, am = (K.ap0 + K.ap1) / 2; lines.push([[ex, 5.9], [am, 5.9], [am, D - 2.0]]); lines.push([[ex + (K.annexLo ? 1.0 : -1.0), 5.9], [ex, 5.9]]); lines.push([[ex + (K.annexLo ? 1.0 : -1.0), FQ - 0.5], [ex + (K.annexLo ? 1.0 : -1.0), 5.9]]); }
  // shut, the hall is left to the ghost lamp: only the foyer is walked
  walkways(L, hh.shut ? lines.slice(0, 4) : lines, 1.1);
  if (!hh.shut) L.path([HF.M(-3.8, 3.2), HF.M(3.8, 3.2)], { width: 0.9, y: SH });

  // ---- the zone, the crowd at a call, the sound
  const zone = K.zone(0, 0, W, D, { place: 'tansy-company', name: CO.name, sub: info.name + ' · ' + SUBS[hh.part], ambience: hh.shut ? 'quiet' : 'hall', reverb: 'hall', top: H,
    env: { exposure: hh.show ? 0.9 : 1.0, autoKey: 0.13, warmth: rid === 'faircopy' ? 0.4 : 0.3, bloom: 0.06 } });
  if (s.event && nReh) for (const hr of [[11, 13.5], [16, 18.5]]) s.event({ zone, hours: hr, tags: ['companyreh'], want: nReh, k: 6, crowd: false });
  if (s.event && nAud) s.event({ zone, hours: hh.show ? [19.4, 21.75] : [19.5, 22.5], tags: ['audience'], want: nAud, k: 6, crowd: false });
  if (!hh.shut) {
    let wait = 2;
    const st = HF.M(0, 3.6), bn = [bd.p, bd.q], TUNE = ['A3', 'E4', 'A4', 'D4', 'G3'];
    s.every((dt, gm) => {
      wait -= dt; if (wait > 0 || !gm || !gm.audio) return; wait = hh.reh || hh.show ? 1.6 + Math.random() * 2.4 : 4 + Math.random() * 5;
      const w = K.where(gm); if (!w || w[1] < -4 || w[1] > D + 2) return;
      const x = Math.random();
      if ((hh.reh || hh.band) && x < 0.35) K.sfx(gm, 'pluck', bn[0], 1.0, bn[1], { note: TUNE[Math.floor(Math.random() * TUNE.length)], vol: 0.25 });
      else if (hh.reh && x < 0.55) K.sfx(gm, 'knock', st[0], SH + 1.0, st[1], { vol: 0.3 });
      else if (hh.show && x < 0.5) K.sfx(gm, 'laugh', st[0], 1.0, st[1] + 6, { vol: 0.35 });
      else if (hh.reh || hh.show) K.sfx(gm, x < 0.8 ? 'paper' : 'chalk', st[0], SH + 1.0, st[1], { vol: 0.2 });
      else K.sfx(gm, x < 0.6 ? 'cup' : 'paper', hp.p, 1.0, hp.q, { vol: 0.15 });
    });
  }
  void COMPANY_PROPS; void guestOf; void mixHex;
}

export const place = { id: 'tansy-lots-special-company', name: 'Tansy: a line company\'s hall', order: 3, always: true, build() {} };

// A painted cloth (section 5: one is always a street). C.box draws in the cloth's own hall coordinates: u across, y
// down from the bar (negative), w toward the seats. P: the region's paint.
function paintCloth(C, kind, P) {
  const w2 = CLW / 2, b = -CLH, F = (u0, y0, u1, y1, c) => { C.mat('weave', c); C.box(u0, y0, 0.011, u1, y1, 0.016, 'B'); };
  const line = (u0, y0, u1, y1, t, c) => { const n = Math.max(2, Math.round(Math.hypot(u1 - u0, y1 - y0) / (t * 0.8))); for (let i = 0; i <= n; i++) { const k = i / n, u = u0 + (u1 - u0) * k, y = y0 + (y1 - y0) * k; F(u - t / 2, y - t / 2, u + t / 2, y + t / 2, c); } };
  C.mat('weave', P.ground, { sway: 0.06 }); C.box(-w2, b, -0.01, w2, 0, 0.01, 'bB');
  C.mat('wood', '#4a3a2e'); C.box(-w2, b - 0.04, -0.02, w2, b + 0.02, 0.02, 'bBY');
  if (kind === 'street' || kind === 'street2') {
    F(-w2, b, w2, b + 0.65, P.pave); F(-w2, b + 0.65, w2, b + 0.7, P.trim);
    const n = 4, sw = CLW / n;
    for (let i = 0; i < n; i++) {
      const a0 = -w2 + i * sw + 0.06, a1 = a0 + sw - 0.12;
      F(a0, b + 0.7, a1, b + 3.3, P.walls[i % P.walls.length]);
      F(a0 + 0.25, b + 0.7, a0 + 0.95, b + 2.55, i === 2 ? P.awn : P.door); F(a0 + 1.2, b + 1.25, a1 - 0.22, b + 2.55, P.glass);
      for (let k = 0; k < 6; k++) { const x = a0 + 1.12 + k * (a1 - a0 - 1.24) / 6; F(x, b + 2.62, x + (a1 - a0 - 1.24) / 6, b + 2.92, k % 2 ? P.cream : P.awn); }
      F(a0 + 0.2, b + 2.98, a1 - 0.2, b + 3.22, P.trim);
    }
    F(-w2, b + 3.3, w2, b + 3.75, P.trim); F(-w2, b + 3.75, w2, 0, P.ceil);
    for (let x = -w2 + 0.8; x < w2; x += 1.6) F(x - 0.14, b + 4.15, x + 0.14, b + 4.3, '#ffe8b0');
    F(-0.06, b + 0.7, 0.06, b + 3.0, P.post); F(-0.16, b + 2.95, 0.16, b + 3.15, '#ffe8b0');
    if (kind === 'street2') for (let k = 0; k < 60; k++) { const x = -w2 + 0.1 + ((k * 37) % 95) / 95 * (CLW - 0.2), y = b + 0.8 + ((k * 53) % 41) / 41 * 3.6; F(x, y, x + 0.014, y + 0.45, '#e4ebf2'); }
  } else if (kind === 'clock') {
    F(-w2, b, w2, b + 0.5, P.pave);
    const cy = b + 2.9, R = 1.9;
    F(-0.35, b + 0.5, 0.35, cy - R, P.trim);
    for (let k = -9; k <= 9; k++) { const yk = cy + k * R / 9.5, hw = Math.sqrt(Math.max(0, R * R - (k * R / 9.5) * (k * R / 9.5))); F(-hw, yk - R / 19 - 0.004, hw, yk + R / 19 + 0.004, k % 9 === 0 ? P.trim : P.face); }
    for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6, x = Math.sin(t) * R * 0.85, y = cy + Math.cos(t) * R * 0.85; F(x - 0.06, y - 0.06, x + 0.06, y + 0.06, P.ink); }
    line(0, cy, Math.sin(Math.PI * 1.67) * R * 0.75, cy + Math.cos(Math.PI * 1.67) * R * 0.75, 0.08, P.ink);
    line(0, cy, Math.sin(Math.PI * 0.95) * R * 0.5, cy + Math.cos(Math.PI * 0.95) * R * 0.5, 0.12, P.ink);
    F(-0.5, cy + R + 0.2, 0.5, cy + R + 0.45, '#ffe8b0');
  } else if (kind === 'door') {
    F(-w2, b, w2, b + 0.4, P.pave);
    F(-1.7, b + 0.4, 1.7, b + 4.7, P.trim); F(-1.45, b + 0.4, 1.45, b + 4.45, P.door);
    for (const y of [b + 0.8, b + 2.6]) for (const x of [-1.2, 0.15]) F(x, y, x + 1.05, y + 1.5, shadeHex(P.door, 1.25));
    for (const y of [b + 2.2, b + 2.45]) F(0.98, y, 1.1, y + 0.16, P.ink);
    F(-0.3, b + 4.0, 0.3, b + 4.3, '#c9a24e');
  } else if (kind === 'table') {
    F(-w2, b, w2, b + 1.2, P.pave);
    for (let i = 0; i < 14; i++) { const x = -w2 + 0.6 + i * (CLW - 1.2) / 13; F(x - 0.2, b + 1.45, x + 0.2, b + 2.35, i % 3 === 0 ? P.awn : i % 3 === 1 ? P.door : P.wood); }
    F(-w2 + 0.4, b + 1.55, w2 - 0.4, b + 1.75, P.wood); F(-w2 + 0.4, b + 1.75, w2 - 0.4, b + 1.8, P.cream);
    for (let x = -w2 + 1.2; x < w2 - 0.6; x += 1.8) { F(x - 0.01, b + 3.0, x + 0.01, 0, P.ink); F(x - 0.22, b + 2.8, x + 0.22, b + 3.0, '#ffe8b0'); }
  } else if (kind === 'platform') {
    F(-w2, b, w2, b + 1.0, P.pave); F(-w2, b + 0.95, w2, b + 1.05, '#e7b22b');
    F(-w2 + 0.4, b + 1.15, w2 - 0.4, b + 3.4, P.car); F(-w2 + 0.4, b + 3.3, w2 - 0.4, b + 3.45, P.trim);
    for (let x = -w2 + 0.8; x < w2 - 1.2; x += 1.25) F(x, b + 2.2, x + 0.95, b + 2.95, P.glass);
    F(-1.1, b + 3.8, 1.1, b + 4.35, P.ink); F(-0.9, b + 3.95, 0.9, b + 4.05, '#ffe8b0');
  } else {
    F(-w2, b, w2, b + 0.35, P.pave);
    for (let k = 0; k < 7; k++) { const y = b + 0.4 + k * 0.48, hw = w2 * (1 - k * 0.12); F(-hw, y, hw, y + 0.26, k % 2 ? P.green : shadeHex(P.green, 1.25)); F(-hw * 0.6, y + 0.34, hw * 0.6, y + 0.38, '#ffe8b0'); }
    F(-w2, b + 3.8, w2, 0, P.ceil);
  }
}
