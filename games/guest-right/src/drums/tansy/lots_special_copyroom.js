// special.copyroom: "Keep a copy" as a block service (content/drums/tansy.md, section 5; sections 2 and 3 for each
// region's form). Anyone may bring anything written and have it copied, free to two copies: letters, recipes, school
// forms, a will, a play. A counter across the front third with its card; behind it two hand presses (running, or down
// for a new platen till Thursday), a copying table under a bright lamp, drying lines, the paper store and the Spare cart
// that goes up on Mondays; pigeonholes for collected copies along one wall, a key-cutting bench along the other; a
// paper-back bin by the door, and a long table where people copy by hand when the press is busy.
// What the player does that the room records is written twice (lots_special_kit.js): a copy of the journal page (two
// copies, the white in a pigeonhole under the guest's slip, the blue in the pocket; flag tansy.copied), a key cut (two
// keys, the second on the bench's hooks with a blue tag); old sheets brought back fill the bin and pay for a third copy.
import { registerLot } from '../../city/lots.js';
import { walkways, choose } from '../../places/lots_market_kit.js';
import { warm } from '../../world/kit.js';
import { Rng, shadeHex, mixHex } from '../../core/util.js';
import { special, front, pair, nightLamp, within, someone, firstOf } from './lots_special_kit.js';
import { TS } from './lots_centre_props.js';
import { guestOf } from './lots_centre_kit.js';
import { COUNTER_CARD, COUNTER_SUM, KEY_CARD, BIN_CARD, PIGEON_FIXED, PIGEON_MORE, KEEPER, KEEPER_HOUR, KEEPER_REGION, TABLE, KEYCUT, KEY_DONE, PRESS_RUN, PRESS_DOWN, PRESS_UP,
  SPARE, BIN_SAY, NOTICES, OLDMAN, CHILD, SHUT, SUBS } from './lots_special_copyroom_words.js';
import { COPYROOM_PROPS } from './lots_special_copyroom_parts.js';

const RH = 3.6;
// how each region keeps its copy room (sections 2 and 3): the Stacks carbon blue on panel and speckle, cool; the
// Holdings cream and calyx on terrazzo; the Line Quarters gantry grey on deckplate; the Packing Rows pine and red on
// block; the Houses rose and cream on planks; the Fair Copy faded vellum and pink on carpet, ink blue at the desk
const FORM = {
  stacks: { floor: ['speckle', '#7a828c'], mat: 'panel', wall: '#e8e2d4', dado: TS.carbon, body: TS.carbon, top: TS.cream, wood: '#b8a07a', K: 4000, sign: [TS.carbon, TS.cream, TS.gold], cloth: '#9aa4b8', board: 'BUNDLES FOR THE NIGHT KEEPERS' },
  holdings: { floor: ['terrazzo', '#d8cfba'], mat: 'plaster', wall: TS.cream, dado: TS.calyx, body: TS.calyx, top: TS.cream, wood: '#c2a57c', K: 3000, sign: [TS.calyx, TS.cream, TS.gold], cloth: '#c8d0b8', board: 'SCHOOL FORMS · TWO OF EVERYTHING' },
  lines: { floor: ['deckplate', '#a3aaae'], mat: 'paint', wall: '#d3d7d6', dado: TS.gantry, body: TS.gantry, top: '#c9ccca', wood: '#a88a62', K: 3600, sign: [TS.gantry, TS.white, TS.red], cloth: '#d8dcd8', board: 'LINE FOUR COMPANY · PARTS' },
  packing: { floor: ['deckplate', '#b9bfc4'], mat: 'block', wall: '#e8dfcf', dado: TS.pine, body: TS.red, top: TS.pine, wood: TS.pine, K: 3800, sign: [TS.red, TS.cream, TS.gold], cloth: '#d8ccb4', board: 'MANIFESTS · BEFORE THE GLIDE' },
  houses: { floor: ['planks', '#b89a74'], mat: 'plaster', wall: TS.cream, dado: TS.rose, body: TS.rose, top: TS.cream, wood: '#c2a57c', K: 3000, sign: [TS.rose, TS.cream, TS.gold], cloth: '#d8c4c0', board: 'ELECTION PAGES · TWO TO A HOUSE' },
  faircopy: { floor: ['carpet', '#8f8576'], mat: 'plaster', wall: TS.vellum, dado: TS.pink, body: TS.ink, top: TS.vellum, wood: '#c8b08a', K: 3200, sign: [TS.ink, TS.vellum, TS.pink], cloth: '#d8ccb8', board: 'FROM THE SPARE · TO BE WRITTEN FRESH' },
};

// The hours (section 2: the Stacks quiet before ten; the Holdings' after school; the Line Quarters round the shift
// changes; the Packing Rows' manifests before the glide; the Houses' evenings). The press is down for a new platen
// on Tuesday and Wednesday in one room in three, fitted Thursday.
function hoursOf(K) {
  const h = K.h, rid = K.rid, down = (K.dayN === 1 || K.dayN === 2) && K.seed % 3 === 0;
  let part = 'shut';
  if (rid === 'stacks') part = within(h, 8, 10) ? 'quiet' : within(h, 10, 18) ? 'open' : 'shut';
  else if (rid === 'holdings') part = within(h, 15, 17) ? 'busy' : within(h, 8, 19) ? 'open' : 'shut';
  else if (rid === 'lines') part = within(h, 6, 7.5) || within(h, 14, 15.5) ? 'busy' : within(h, 6, 22) ? 'open' : 'shut';
  else if (rid === 'packing') part = within(h, 3.5, 5.2) ? 'busy' : within(h, 9, 17) ? 'open' : 'shut';
  else if (rid === 'houses') part = within(h, 17, 19.5) ? 'busy' : within(h, 9, 20) ? 'open' : 'shut';
  else part = within(h, 8, 16) ? 'open' : 'shut';
  const open = part !== 'shut';
  return { part: open && down && part !== 'quiet' ? 'down' : part, open, shut: !open, busy: part === 'busy', quiet: part === 'quiet', down, press: open && !down && part !== 'quiet' };
}

registerLot('special.copyroom', async (s, lot, plan, game, tick) => {
  const K = special(s, lot, plan, game, tick, 'copyroom');
  try { await build(K); } finally { K.done(); }
}, {});

async function build(K) {
  const { s, g, L, W, D, rid } = K, T = K.T, lay = new Rng((K.seed ^ 0x3c71) >>> 0);
  const form = FORM[rid] || FORM.stacks, hh = hoursOf(K), col = warm(form.K);
  // three arrangements by the seed: the door at either end of the front; the pigeonholes on the door's side or the
  // other; the long table along the counter, across from the windows, or under the windows
  const ds = lay.next() < 0.5 ? 'lo' : 'hi', ps = lay.next() < 0.5 ? 'lo' : 'hi', lt = lay.pick(['along', 'across', 'window']);
  const QC = Math.max(5.2, Math.min(8.0, D * 0.36)), doorP = ds === 'lo' ? 1.7 : W - 3.5, dw = [doorP, 1.8, 2.5], dm = doorP + 0.9;
  const ks = ps === 'lo' ? 'hi' : 'lo', wallP = (side) => (side === 'lo' ? 0.17 : W - 0.17), into = (side) => (side === 'lo' ? Math.PI / 2 : -Math.PI / 2);
  Object.assign(K, { form, hh, col, ds, ps, ks, lt, QC, dw, dm, wallP, into, clipAll: L.clip(0, -0.3, 0, W, RH + 0.1, D, 0.05) });

  // ---------------- the front: the region's finish, the door, tall windows, the name over the door ----------------
  T.lap('front');
  await front(K, { door: dw, winW: 1.6, gap: 1.2, hInner: RH, inner: { tint: form.wall, mat: form.mat === 'block' ? 'block' : 'plaster', dado: { h: 1.0, mat: 'paint', tint: form.dado } }, frame: form.body,
    fascia: { text: 'COPY ROOM', sub: 'two copies free · keys cut', palette: form.sign }, fasciaW: Math.min(3.8, W * 0.17) });
  await T();

  // ---------------- the shell ----------------
  T.lap('shell');
  L.floor(0, 0.27, W, D, 0, form.floor[0], form.floor[1]);
  const wo = { tint: form.wall, mat: form.mat, dado: { h: 1.0, mat: 'paint', tint: form.dado }, skirt: shadeHex(form.dado, 0.8) };
  L.wallQ(0.08, 0.3, D, 0, RH, wo); L.wallQ(W - 0.08, 0.3, D, 0, RH, wo); L.wallP(D - 0.08, 0, W, 0, RH, wo);
  L.ceiling(0.1, 0.3, W - 0.1, D - 0.1, RH, 'paint', mixHex(form.wall, '#f6f1e6', 0.6), { matOpts: { rough: -0.2, emissive: hh.shut ? 0.02 : 0.1 } });
  s.structure(() => { g.mat('paint', shadeHex(form.wall, 0.9)); for (const q of [QC + 0.33, D * 0.7]) L.box(0.1, RH - 0.3, q - 0.12, W - 0.1, RH, q + 0.12, { faces: 'yzZ' }); });
  await T();
  await counter(K);
  await walls(K);
  await back(K);
  await lights(K);
  life(K);
  void COPYROOM_PROPS; void mixHex;
}

// The counter across the front third, its flap at the key bench's end; the card on it, the tag book and the spike; the
// hanging sign over it. In front of it the long table with its pencils, the waiting bench, the bin by the door.
async function counter(K) {
  const { s, g, L, W, form, hh, QC, ks, lt, dm, ds } = K, T = K.T;
  T.lap('counter');
  const flap = ks === 'lo' ? [0.3, 1.3] : [W - 1.3, W - 0.3], c0 = ks === 'lo' ? 1.3 : 0.17, c1 = ks === 'lo' ? W - 0.17 : W - 1.3, cq = QC + 0.33;
  const n = Math.max(1, Math.round((c1 - c0) / 3.2)), sw = (c1 - c0) / n;
  for (let i = 0; i < n; i++) L.prop('counter', c0 + sw * (i + 0.5), 0, cq, Math.PI, { w: sw - 0.02, d: 0.66, h: 1.0, body: form.body, top: form.top, topMat: 'wood' });
  // the flap, lifted, and its post
  s.furniture(() => { g.mat('wood', form.top); L.box(flap[0] + 0.05, 1.0, cq + 0.28, flap[1] - 0.05, 1.04, cq + 0.33); g.mat('paint', form.body); L.box(ks === 'lo' ? flap[0] : flap[1] - 0.06, 0, cq - 0.3, ks === 'lo' ? flap[0] + 0.06 : flap[1], 1.0, cq + 0.3); });
  const cm = ks === 'lo' ? c0 + (c1 - c0) * 0.42 : c0 + (c1 - c0) * 0.58;
  // the card, the tag book and the spike, the counter lamp
  L.sign({ kind: 'notice', title: 'TWO COPIES FREE', lines: ['A third, 0.11.', 'Bring old sheets back', 'and the third is free too.'], palette: form.sign }, cm - 0.6, 1.2, cq - 0.2, [0, -1], { w: 0.44, h: 0.34 });
  s.detail(() => { g.mat('wood', form.top); L.box(cm - 0.84, 1.0, cq - 0.18, cm - 0.36, 1.02, cq - 0.14); });
  L.prop('tansy.spike', cm + 0.5, 1.0, cq - 0.05, Math.PI, { n: 6 + (hh.open ? 4 : 0) });
  s.detail(() => { g.mat('paper', '#efe6d2'); L.box(cm - 0.2, 1.0, cq - 0.2, cm + 0.2, 1.03, cq + 0.1); g.mat('paper', '#c3cbe0'); L.box(cm - 0.19, 1.03, cq - 0.19, cm + 0.19, 1.034, cq + 0.09); });
  L.prop('lots-halls.tablelamp', cm + 0.95, 1.0, cq + 0.1, Math.PI, { shade: form.dado });
  L.sign({ kind: 'hanging', text: 'TWO COPIES FREE · KEYS CUT', palette: form.sign }, cm, 2.75, cq, [0, -1], { w: 2.6, h: 0.42 });
  K.ctr = { cm, cq, flap, c0, c1 };
  await T();
  // the long table where people copy by hand: along the counter, across from the windows, or under them
  const doorLo = ds === 'lo', far = doorLo ? W * 0.62 : W * 0.38;
  let tb;
  if (lt === 'along') tb = { p: far, q: QC * 0.52, w: Math.min(5.4, W * 0.3), a: 0 };
  else if (lt === 'across') tb = { p: far, q: QC * 0.5, w: Math.min(4.2, QC - 1.6), a: Math.PI / 2 };
  else tb = { p: far, q: 1.35, w: Math.min(5.4, W * 0.3), a: 0, window: true };
  L.prop('table', tb.p, 0, tb.q, tb.a, { w: tb.w, d: 0.9, h: 0.76, wood: form.wood, top: shadeHex(form.top, 0.95) });
  tb.chairs = [];
  const nC = Math.max(2, Math.floor(tb.w / 0.8));
  for (let i = 0; i < nC; i++) {
    const t = -tb.w / 2 + tb.w * (i + 0.5) / nC;
    for (const sd of tb.window ? [1] : [-1, 1]) {
      // shut, the chairs are pushed in square under the table
      const o = hh.shut ? 0.42 : 0.72, pp = tb.a === 0 ? [tb.p + t, tb.q + sd * o] : [tb.p + sd * o, tb.q + t], fa = tb.a === 0 ? (sd > 0 ? Math.PI : 0) : (sd > 0 ? -Math.PI / 2 : Math.PI / 2);
      L.prop('tansy.chair', pp[0], 0, pp[1], fa + (hh.shut ? 0 : ((i * 3 + (sd > 0 ? 1 : 0) + K.seed) % 3 - 1) * 0.1), { k: (i + K.seed) % 5, wood: form.wood });
      tb.chairs.push([pp[0], pp[1], fa]);
    }
  }
  // pencils, a jar, sheets with the blue under the white, a child's careful form at one place
  s.detail(() => {
    for (let i = 0; i < nC; i += 2) { const t = -tb.w / 2 + tb.w * (i + 0.5) / nC, c = tb.a === 0 ? [tb.p + t, tb.q - 0.15] : [tb.p - 0.15, tb.q + t];
      g.mat('paper', '#efe6d2'); L.box(c[0] - 0.15, 0.76, c[1] - 0.11, c[0] + 0.15, 0.765, c[1] + 0.11); g.mat('paper', '#c3cbe0'); L.box(c[0] - 0.13, 0.765, c[1] - 0.12, c[0] + 0.17, 0.768, c[1] + 0.1); }
    g.mat('glaze', form.dado); L.cyl(tb.p, 0.76, tb.q, 0.05, 0.12, { segs: 10 }); g.mat('paint', TS.gold); for (let i = 0; i < 4; i++) L.box(tb.p - 0.03 + i * 0.015, 0.8, tb.q - 0.01, tb.p - 0.025 + i * 0.015, 0.96, tb.q + 0.01);
  });
  K.tb = tb;
  // the waiting bench by the pigeonholes' end of the front wall, the bin by the door with its card
  const bp = doorLo ? W - 2.6 : 2.6;
  L.prop('bench', bp, 0, 0.75, 0, { w: 1.8 });
  K.wait = { p: bp, q: 0.75 };
  const binP = doorLo ? dm + 1.6 : dm - 1.6;
  L.prop('tansy.cp.bin', binP, 0, 0.75, 0, { fill: 0.3 + Math.min(0.65, 0.09 * K.count(K.game, 'sheets')), wood: form.wood });
  L.sign({ kind: 'label', text: BIN_CARD, palette: form.sign }, binP, 1.35, 0.36, [0, 1], { w: 0.8, h: 0.14 });
  K.bin = { p: binP, q: 0.75 };
  void flap; await T();
}

// The pigeonholes along one wall of the front third (the guest's slip among them once copied), the key bench along the
// other, the notice by the door in two copies, the region's board over the back shelves.
async function walls(K) {
  const { s, g, L, W, D, form, hh, QC, ps, ks, wallP, into, dm, ds } = K, T = K.T;
  T.lap('walls');
  // the pigeonholes: two cases side by side, along q from the front wall to the counter
  const pw = wallP(ps), pdir = ps === 'lo' ? 1 : -1, len = QC - 1.4, nCase = len > 4.2 ? 2 : 1, cw = Math.min(2.7, (len - 0.2) / nCase);
  const mine = K.wroteNow('copy') ? 7 + (K.seed % 9) : -1;
  K.pig = [];
  for (let i = 0; i < nCase; i++) {
    const q = 0.9 + cw * (i + 0.5) + 0.1 * i, p = pw + pdir * 0.32;
    L.prop('tansy.cp.pigeon', p, 0, q, into(ps), { w: cw, h: 2.3, seed: K.seed + i * 17, wood: form.wood, fill: hh.shut ? 0.75 : 0.55, mine: i === 0 ? mine : -1 });
    K.pig.push([pw + pdir * 0.9, q]);
  }
  L.sign({ kind: 'label', text: 'COLLECT · YOUR NAME, YOUR SLIP', palette: form.sign }, pw + pdir * 0.02, 2.5, 0.9 + len / 2, [pdir, 0], { w: 1.8, h: 0.16 });
  await T();
  // the key bench and its card, a stool, a lamp
  const kw = wallP(ks), kdir = ks === 'lo' ? 1 : -1, kq = Math.max(2.2, QC * 0.5), kp = kw + kdir * 0.32;
  L.prop('tansy.cp.keybench', kp, 0, kq, into(ks), { w: 2.0, wood: form.wood, cut: 2 + (K.seed % 4) + (hh.open ? 2 : 0), mine: K.wroteNow('key') });
  L.sign({ kind: 'notice', title: 'KEYS', lines: ['Two keys to every door.', 'One for you, one for', 'whoever you trust.', 'Cut while you wait, 0.02.'], palette: form.sign }, kw + kdir * 0.03, 2.25, kq - 1.3, [kdir, 0], { w: 0.5, h: 0.48 });
  if (!hh.open) L.prop('tansy.stool', kp + kdir * 0.75, 0, kq + 0.6, 0, { wood: form.wood });
  K.keys = { p: kp + kdir * 0.95, q: kq, cutter: [kp + kdir * 0.75, kq + 0.25], dir: kdir };
  L.prop('lots-halls.tablelamp', kp - kdir * 0.05, 0.92, kq + 0.75, into(ks), { shade: form.dado });
  await T();
  // the notice by the door, in two copies, and the region's board on the back wall over the shelves
  const nt = NOTICES[K.seed % NOTICES.length], np = ds === 'lo' ? dm + 1.6 : dm - 1.6;
  pair(K, { title: nt[0], lines: nt.slice(1) }, np - (ds === 'lo' ? -0.6 : 0.6), 1.65, 0.36, [0, 1], { w: 0.42, h: 0.5, side: ds === 'lo' ? 1 : -1 });
  K.notice = { p: np - (ds === 'lo' ? -0.6 : 0.6), q: 0.75, nt };
  L.sign({ kind: 'board', title: form.board, lines: ['two copies of each', 'the white in the hole', 'the Spare cart on Monday'], palette: form.sign }, W / 2, 2.85, D - 0.19, [0, -1], { w: 3.4, h: 0.6 });
  void s; void g;
  await T();
}

// Behind the counter: two hand presses (running, down for a new platen, or under covers), the copying table under its
// bright lamp, the drying lines, the paper store along the back wall, the Spare cart by the flap.
async function back(K) {
  const { s, g, L, W, D, form, hh, QC, ks, rid, wallP, into } = K, T = K.T;
  T.lap('back');
  const pq = QC + 2.4, cover = hh.shut;
  const pressP = ks === 'lo' ? [W * 0.42, W * 0.6] : [W * 0.4, W * 0.58];
  K.presses = pressP.map((p, i) => {
    L.prop('tansy.cp.press', p, 0, pq, Math.PI, { body: form.body, down: hh.down && i === 0, cover, cloth: form.cloth });
    return { p, q: pq, w: [p, pq - 0.85] };
  });
  // the press's card: down, or the new platen thanked
  const p0 = pressP[0];
  if (hh.down) L.sign({ kind: 'notice', title: 'PRESS DOWN', lines: ['new platen, Thursday', 'copies by hand till then', 'two hands, if you have them'], palette: [TS.red, TS.cream, TS.gold] }, p0, 1.25, pq - 0.43, [0, -1], { w: 0.42, h: 0.36 });
  else if (K.dayN >= 3 && K.dayN <= 4) L.sign({ kind: 'label', text: 'New platen, fitted Thursday', palette: form.sign }, p0, 0.5, pq - 0.42, [0, -1], { w: 0.8, h: 0.12 });
  await T();
  // the copying table under the bright lamp, on the far side from the flap: sheets, the work of the region
  const ct = { p: ks === 'lo' ? W * 0.8 : W * 0.2, q: pq };
  L.prop('table', ct.p, 0, ct.q, 0, { w: 2.0, d: 1.0, h: 0.86, wood: form.wood, top: '#e9e4d6' });
  L.prop('tansy.stool', ct.p - 0.4, 0, ct.q - 0.75, 0, { wood: form.wood });
  s.detail(() => {
    g.mat('paper', '#efe6d2'); for (let i = 0; i < 5; i++) L.box(ct.p - 0.85 + i * 0.36, 0.86, ct.q - 0.3, ct.p - 0.57 + i * 0.36, 0.865 + (i % 3) * 0.01, ct.q + 0.1);
    if (rid === 'faircopy') { g.mat('paint', '#8f9294'); for (let i = 0; i < 3; i++) L.box(ct.p + 0.3 + i * 0.02, 0.86 + i * 0.16, ct.q + 0.12, ct.p + 0.85 + i * 0.02, 1.0 + i * 0.16, ct.q + 0.45); g.mat('brushed', '#c9b27a'); L.cyl(ct.p - 0.3, 0.86, ct.q + 0.25, 0.05, 0.02, { segs: 10 }); }
    else if (rid === 'stacks') { for (let i = 0; i < 4; i++) { g.mat('paper', '#f4efe2'); L.box(ct.p + 0.2 + (i % 2) * 0.3, 0.86 + Math.floor(i / 2) * 0.09, ct.q + 0.15, ct.p + 0.45 + (i % 2) * 0.3, 0.945 + Math.floor(i / 2) * 0.09, ct.q + 0.4); g.mat('weave', '#b8956a'); L.box(ct.p + 0.31 + (i % 2) * 0.3, 0.86 + Math.floor(i / 2) * 0.09, ct.q + 0.14, ct.p + 0.34 + (i % 2) * 0.3, 0.95 + Math.floor(i / 2) * 0.09, ct.q + 0.41); } }
    else { g.mat('paper', rid === 'houses' ? '#f2d8d0' : rid === 'packing' ? '#e8dcc0' : '#f4efe2'); L.box(ct.p + 0.25, 0.86, ct.q + 0.1, ct.p + 0.8, 0.86 + 0.03 * (2 + (K.seed % 5)), ct.q + 0.42); }
  });
  L.prop('lots-halls.pendant', ct.p, RH, ct.q, 0, { drop: RH - 1.95, shade: form.dado });
  K.ct = ct;
  // the guillotine on its own small table beside the copying table, the ink cupboard by the presses
  const gp = ks === 'lo' ? ct.p - 2.0 : ct.p + 2.0;
  L.prop('table', gp, 0, ct.q, 0, { w: 0.9, d: 0.7, h: 0.86, wood: form.wood, top: form.wood });
  s.detail(() => { g.mat('cast', '#3a3632'); L.box(gp - 0.35, 0.86, ct.q - 0.28, gp + 0.35, 0.9, ct.q + 0.28); L.box(gp + 0.3, 0.9, ct.q - 0.28, gp + 0.34, 1.05, ct.q + 0.28); g.mat('brushed', '#c9ccca'); L.box(gp - 0.33, 0.9, ct.q + 0.18, gp + 0.3, 0.93, ct.q + 0.22); g.mat('paper', '#efe6d2'); L.box(gp - 0.2, 0.9, ct.q - 0.15, gp + 0.15, 0.95, ct.q + 0.12); });
  const ip = ks === 'lo' ? pressP[1] + 1.6 : pressP[0] - 1.6;
  L.solid(ip - 0.45, 0, pq + 0.1, ip + 0.45, 2.0, pq + 0.6);
  s.furniture(() => { g.mat('paint', form.body); L.box(ip - 0.45, 0, pq + 0.1, ip + 0.45, 2.0, pq + 0.6, { bevel: 0.01 }); g.mat('paint', shadeHex(form.body, 1.2)); L.box(ip - 0.41, 0.1, pq + 0.08, ip - 0.01, 1.95, pq + 0.1, { faces: 'z' }); L.box(ip + 0.01, 0.1, pq + 0.08, ip + 0.41, 1.95, pq + 0.1, { faces: 'z' }); g.mat('brushed', '#c9b27a'); L.box(ip - 0.06, 1.0, pq + 0.05, ip - 0.03, 1.15, pq + 0.08); L.box(ip + 0.03, 1.0, pq + 0.05, ip + 0.06, 1.15, pq + 0.08); });
  L.sign({ kind: 'label', text: 'INK · KEEP SHUT', palette: form.sign }, ip, 2.12, pq + 0.09, [0, -1], { w: 0.7, h: 0.12 });
  await T();
  // the sorting table: papers going up to the Spare and coming down from it, in grey boxes with carbon slips
  const so = { p: ks === 'lo' ? W * 0.74 : W * 0.26, q: QC + (D - QC) * 0.5 };
  L.prop('table', so.p, 0, so.q, 0, { w: 3.0, d: 1.2, h: 0.82, wood: form.wood, top: shadeHex(form.top, 0.92) });
  for (const e of [-0.8, 0.8]) L.prop('tansy.stool', so.p + e, 0, so.q - 0.85, 0, { wood: form.wood });
  s.detail(() => {
    for (let i = 0; i < 5; i++) { const x = so.p - 1.3 + i * 0.55, hgt = 0.18 + ((i + K.seed) % 3) * 0.06; g.mat('paint', i % 2 ? '#8f9294' : '#a3a6a8'); L.box(x, 0.82, so.q + 0.05, x + 0.42, 0.82 + hgt, so.q + 0.5); g.mat('paper', '#efe6d2'); L.box(x + 0.05, 0.82 + hgt, so.q + 0.1, x + 0.37, 0.825 + hgt, so.q + 0.45); }
    g.mat('paper', '#c3cbe0'); for (let i = 0; i < 6; i++) L.box(so.p - 1.2 + i * 0.4, 0.82, so.q - 0.45, so.p - 0.95 + i * 0.4, 0.823 + (i % 3) * 0.008, so.q - 0.1);
    g.mat('paint', '#8f9294'); for (let i = 0; i < 4; i++) L.box(so.p + 1.7, i * 0.3, so.q - 0.5 + (i % 2) * 0.05, so.p + 2.15, i * 0.3 + 0.28, so.q + 0.0 + (i % 2) * 0.05);
  });
  K.so = so;
  // shelves of collected copies too many for the holes, along the side walls behind the counter
  const sw = wallP(K.ps), sd = K.ps === 'lo' ? 1 : -1;
  for (const q of [QC + 2.8, QC + 5.4, QC + 8.0]) if (q < D - 2.2) L.prop('tansy.cp.shelf', sw + sd * 0.4, 0, q, into(K.ps), { w: 2.4, h: 2.2 });
  const kw2 = wallP(ks), kd = ks === 'lo' ? 1 : -1;
  for (const q of [QC + 5.4, QC + 8.0]) if (q < D - 2.2) L.prop('tansy.cp.shelf', kw2 + kd * 0.4, 0, q, into(ks), { w: 2.4, h: 2.2 });
  await T();
  // the drying lines between the presses and the store, sheets on them when the press runs
  const lq = D - 3.6;
  for (const p of [W * 0.36, W * 0.62]) L.prop('tansy.cp.line', p, 0, lq, 0, { w: 3.0, n: hh.press ? 7 : hh.open ? 3 : 0, blue: true });
  // the paper store along the back wall
  const nS = Math.max(2, Math.floor((W - 6) / 2.6));
  for (let i = 0; i < nS; i++) L.prop('tansy.cp.shelf', 3 + (W - 6) * (i + 0.5) / nS, 0, D - 0.17 - 0.4, Math.PI, { w: 2.4, h: 2.2 });
  // the Spare cart by the flap: more boxes as the week goes on
  const sp = { p: ks === 'lo' ? 1.9 : W - 1.9, q: QC + 2.2 }, boxes = K.day === 'Tuesday' ? 1 : K.day === 'Wednesday' ? 2 : K.day === 'Thursday' ? 3 : 5;
  L.prop('tansy.boxcart', sp.p, 0, sp.q, ks === 'lo' ? Math.PI / 2 : -Math.PI / 2, { n: boxes, seed: K.seed % 7 });
  L.sign({ kind: 'label', text: 'THE SPARE · MONDAY', palette: [TS.carbon, TS.cream] }, sp.p, 1.05, sp.q - 0.36, [0, -1], { w: 0.7, h: 0.12 });
  K.spare = sp;
  await T();
}

// Two tube lights across the room, the counter lamp and the bright lamp over the copying table, the key bench's lamp;
// shut, one lamp by the pigeonholes (people collect in the night, if they have the slip).
async function lights(K) {
  const { L, W, D, hh, col, clipAll, QC, ct, keys } = K, T = K.T;
  T.lap('lights');
  if (!hh.shut) {
    const tq = [QC * 0.5, QC + (D - QC) * 0.3, QC + (D - QC) * 0.75];
    for (const q of tq) K.light({ at: [1.6, RH - 0.4, q], to: [W - 1.6, RH - 0.4, q], type: 'tube', color: col, power: hh.quiet ? 0.6 : 1.0, range: 6.5, lamp: true, radius: 0.15, clip: clipAll });
    K.light({ at: [ct.p, 1.75, ct.q], type: 'point', color: '#fff2dc', power: 1.6, range: 3.2, lamp: true, clip: clipAll });
    K.light({ at: [K.ctr.cm + 0.95, 1.4, K.ctr.cq], type: 'point', color: '#ffe2b0', power: 0.7, range: 3.0, lamp: false, clip: clipAll });
    K.light({ at: [keys.p - keys.dir * 0.8, 1.35, keys.q + 0.75], type: 'point', color: '#ffe2b0', power: 0.6, range: 2.6, lamp: false, clip: clipAll });
    // the tube bodies
    K.g.mat('plain', '#f6f4ee', { emissive: 3 });
    for (const q of tq) L.box(1.6, RH - 0.42, q - 0.05, W - 1.6, RH - 0.36, q + 0.05);
    K.g.mat('cast', '#3a3632');
    for (const q of tq) for (const p of [2.0, W / 2, W - 2.0]) L.box(p - 0.01, RH - 0.36, q - 0.01, p + 0.01, RH, q + 0.01);
    K.s.flush({ tier: 'd' });
  } else nightLamp(K, [K.pig[0][0], 2.2, K.pig[0][1] + 0.6]);
  L.glowBox(0, 0, 0.3, W, RH, D, { sky: mixHex(K.form.wall, '#ffffff', 0.4), ground: shadeHex(K.form.floor[1], 0.8), power: hh.shut ? 0.03 : 0.12 });
  await T();
}

// The pigeonholes' names: the design's three, three more from the seed, two households from the block.
function pigeonNames(K) {
  const more = [0, 1, 2].map((i) => K.pick(61 + i * 2, PIGEON_MORE)).filter((x, i, a) => a.indexOf(x) === i);
  const fam = [someone(K.seed, 67), someone(K.seed, 69)].map((n) => n.split(' ').pop() + ' (2)');
  return PIGEON_FIXED.concat(more, fam);
}

// What the player can do, who is there at this hour, the walkways, the zone and the sound.
function life(K) {
  const { s, L, W, D, info, rid, hh, QC, ctr, tb, keys, ct, ks, ds, dm } = K;
  const turn = (gm, salt, list) => K.pick(salt + Math.floor((gm.time || performance.now() / 1000) / 5), list);
  const keeper = someone(K.seed, 71), cutter = someone(K.seed, 73), kn = firstOf(keeper) + ', the copy keeper';
  const credit = (gm) => K.count(gm, 'sheets') - K.count(gm, 'freethirds');
  // ---- the counter card (discovery: paper-is-mass)
  K.act(ctr.cm - 0.6, 1.15, ctr.cq - 0.6, 1.2, 'Read the counter card', (gm) => { K.find(gm, 'paper-is-mass'); return K.say(gm, 'On the counter', [COUNTER_CARD, COUNTER_SUM]); });
  // ---- copy your journal page: two copies free, the white in the hole, the blue to keep; a third for 0.11 or a sheet
  K.act(ctr.cm, 1.1, ctr.cq - 0.6, 1.2, (gm) => (K.wrote(gm, 'copy') ? 'Ask for a third copy' : hh.open ? 'Copy your journal page' : 'Look at the counter'), async (gm) => {
    if (!hh.open) return K.say(gm, 'The counter', [K.pick(75, SHUT), COUNTER_CARD]);
    if (!K.wrote(gm, 'copy')) {
      const how = hh.press ? 'She lays your page on the bed, inks, pulls. Thump. Thump. Two sheets come off damp.' : 'The press is ' + (hh.down ? 'down for a new platen' : 'quiet before ten') + ', so she copies it by hand, small, both sides, twice, and reads each back to you.';
      await K.say(gm, kn, ['"Your journal page? Two copies, free. Your name on both."', how, '"Blue copy\'s yours. White goes in the hole." She writes a slip, ' + guestOf(gm) + ' (2), and files the white.']);
      K.sfx(gm, hh.press ? 'shutter' : 'paper', K.presses[0].p, 1.1, K.presses[0].q, { vol: 0.3 });
      if (gm.flags) gm.flags['tansy.copied'] = true;
      K.keep(gm, 'copy', 'two copies of your journal page, made at the copy room in ' + info.name + ': the white in a pigeonhole under ' + guestOf(gm) + ' (2)');
      K.find(gm, 'paper-is-mass', 'Keep a copy');
    }
    const opts = [{ label: 'A third copy, 0.11 kWh', value: 'pay' }];
    if (credit(gm) > 0) opts.unshift({ label: 'A third, for the sheet I brought back', value: 'sheet' });
    opts.push({ label: 'Two will do', value: 'no' });
    const v = await choose(gm, kn, 'A third copy?', opts);
    if (v === 'sheet') { K.bump(gm, 'freethirds'); K.sfx(gm, 'paper', ctr.cm, 1.0, ctr.cq, { vol: 0.3 }); return K.say(gm, kn, ['"One back, one out. That\'s fair." A third copy, free.', '"Write small. Both sides. Paper\'s mass."']); }
    if (v !== 'pay') return K.note(gm, '"Two\'s what most people need," says ' + firstOf(keeper) + '.');
    if (gm.wallet && gm.wallet.spend && !gm.wallet.spend(0.11, 'A third copy')) return K.say(gm, kn, ['"Short? Bring an old sheet back. Then it\'s free."']);
    K.bump(gm, 'thirds'); K.sfx(gm, 'coin', ctr.cm + 0.3, 1.0, ctr.cq, { vol: 0.25 });
    return K.say(gm, kn, ['A third copy, 0.11. "That\'s a new sheet: 4.5 grams of mass from the deck. Look after it."']);
  });
  // ---- the paper-back bin
  K.act(K.bin.p, 0.9, K.bin.q, 1.1, 'Put an old sheet in the bin', (gm) => { const n = K.bump(gm, 'sheets'); K.sfx(gm, 'paper', K.bin.p, 0.8, K.bin.q, { vol: 0.3 }); return K.say(gm, BIN_CARD, [K.pick(77 + n, BIN_SAY), 'Sheets you have brought back here: ' + n + '.']); });
  // ---- the pigeonholes
  K.act(K.pig[0][0], 1.4, K.pig[0][1], 1.6, 'Read the pigeonholes', (gm) => K.say(gm, 'The pigeonholes', [pigeonNames(K).join(' · '), K.wrote(gm, 'copy') ? 'And a blue slip on one: ' + guestOf(gm) + ' (2). Yours, the white copy inside.' : 'Each slip in two copies: the white in the hole, the blue with whoever brought it.']));
  // ---- the key bench: two keys cut while you wait, 0.02
  K.act(keys.p, 1.1, keys.q, 1.3, (gm) => (K.wrote(gm, 'key') ? 'Look at the key on the hook' : hh.open ? 'Have two keys cut' : 'Read the key card'), async (gm) => {
    if (K.wrote(gm, 'key')) return K.say(gm, 'The key bench', ['Your second key hangs on the cut-today hooks with a blue tag, for whoever you trust. The first is on your ring.', KEY_CARD]);
    if (!hh.open) return K.say(gm, 'The key bench', [KEY_CARD, 'The wheel is still, the blanks on their hooks.']);
    if (gm.wallet && gm.wallet.spend && !gm.wallet.spend(0.02, 'Two keys cut')) return K.note(gm, '"0.02, when you have it," says ' + firstOf(cutter) + '.');
    K.sfx(gm, 'scissors', keys.p, 1.0, keys.q, { vol: 0.3 });
    await K.say(gm, firstOf(cutter) + ', who cuts keys', [KEY_CARD, turn(gm, 79, KEYCUT), KEY_DONE]);
    K.keep(gm, 'key', 'two keys cut at the copy room in ' + info.name + ': one on your ring, one on the hook for whoever you trust');
    K.find(gm, null, 'Two keys');
  });
  // ---- the keeper, the press, the copying table, the Spare cart, the notice
  if (hh.open) K.act(ctr.cm + 0.4, 1.4, ctr.cq + 0.2, 1.3, 'Talk to the copy keeper', (gm) => K.say(gm, kn, [turn(gm, 81, KEEPER), turn(gm, 83, KEEPER_HOUR[hh.part] || KEEPER_HOUR.open), KEEPER_REGION[rid] || KEEPER_REGION.stacks]), { kind: 'talk' });
  const pr = K.presses[0];
  K.act(pr.p, 1.2, pr.q - 0.6, 1.4, hh.shut ? 'Look at the presses' : 'Look at the press', (gm) => K.note(gm, hh.shut ? 'Two shapes under cloth, smelling of ink. ' + K.pick(85, SHUT) : hh.down ? PRESS_DOWN : hh.press ? turn(gm, 87, PRESS_RUN) + (K.dayN >= 3 && K.dayN <= 4 ? ' ' + PRESS_UP : '') : 'Quiet before ten. The press waits, inked, for ten o\'clock.'));
  K.act(ct.p, 1.1, ct.q - 0.6, 1.3, 'Look at the copying table', (gm) => K.say(gm, 'Under the bright lamp', [K.pick(89, TABLE[rid] || TABLE.stacks), KEEPER_REGION[rid] || KEEPER_REGION.stacks]));
  K.act(K.spare.p, 1.0, K.spare.q - 0.6, 1.3, 'Read the Spare cart\'s label', (gm) => K.say(gm, 'The Spare cart', SPARE));
  K.act(K.notice.p, 1.5, K.notice.q, 1.2, 'Read the notice', (gm) => K.say(gm, 'By the door', [K.notice.nt.join(' · '), 'The blue copy is pinned beside it, as it should be.']));
  const seat = tb.chairs[(K.seed >>> 3) % tb.chairs.length];
  K.act(tb.p, 1.0, tb.q, Math.max(1.4, tb.w / 2), 'Look at the long table', (gm) => K.say(gm, 'The long table', [hh.open ? 'Pencils in a jar, sheets with the blue under the white, a card: "Copy your own while you wait. Pencils free. Sheets 0.11."' : 'Chairs pushed in, the pencil jar full.', hh.open ? firstOf(someone(K.seed, 91)) + ', at the end: "' + turn(gm, 93, CHILD) + '"' : 'Somebody has left a page half copied, the blue under it, for the morning.']));
  if (hh.open) K.act(K.wait.p, 1.0, K.wait.q + 0.3, 1.2, 'Talk to the man waiting', (gm) => K.say(gm, someone(K.seed, 95) + ', waiting', [turn(gm, 97, OLDMAN)]), { kind: 'talk' });

  // ---- people at this hour
  const tg = (t) => ['copyroom', 'tansy-copyroom'].concat(t);
  if (hh.open) {
    L.spot('counter', ctr.cm + 0.4, 0, ctr.cq + 0.75, Math.PI, { tags: tg(['keeper']) });
    L.spot('work', keys.cutter[0], 0, keys.cutter[1], ks === 'lo' ? -Math.PI / 2 : Math.PI / 2, { tags: tg(['keys']) });
    if (hh.press) L.spot('work', K.presses[1].w[0], 0, K.presses[1].w[1] + 1.65, Math.PI, { tags: tg(['press']) });
    else L.spot('sit', ct.p - 0.4, 0.6, ct.q - 0.75, 0, { tags: tg(['copyist']) });
    L.spot('sit', seat[0], 0.46, seat[1], seat[2], { tags: tg(['children', 'copying']) });
    L.spot('sit', K.wait.p - 0.4, 0.46, K.wait.q, 0, { tags: tg(['elders', 'waiting']) });
    L.spot('browse', K.pig[0][0], 0, K.pig[0][1], K.into(K.ps) + Math.PI, { tags: tg(['collect']) });
    const nq = hh.busy ? 4 : hh.quiet ? 1 : 2;
    for (let i = 0; i < nq; i++) L.spot('stand', ctr.cm - 1.5 + i * 0.9, 0, ctr.cq - 0.9 - (i % 2) * 0.5, Math.PI, { tags: tg(['queue']) });
    if (hh.busy) for (let i = 1; i < tb.chairs.length; i += 2) { const c = tb.chairs[i]; if (c !== seat) L.spot('sit', c[0], 0.46, c[1], c[2], { tags: tg(['copying']) }); }
  }

  // ---- walkways: in at the door, along the front, to the counter, the pigeonholes, the key bench; behind, by the flap
  const fl = ks === 'lo' ? 0.8 : W - 0.8, pp = K.pig[0][0];
  const lines = [[[dm, -0.7], [dm, 1.6]], [[1.0, 1.6], [W - 1.0, 1.6]], [[1.0, QC - 0.7], [W - 1.0, QC - 0.7]], [[pp, 1.6], [pp, QC - 0.7]], [[keys.p + keys.dir * 0.3, 1.6], [keys.p + keys.dir * 0.3, QC - 0.7]],
    [[fl, QC - 0.7], [fl, QC + 1.3]], [[0.9, QC + 1.3], [W - 0.9, QC + 1.3]], [[ct.p, QC + 1.3], [ct.p, ct.q - 0.7]], [[W * 0.49, QC + 1.3], [W * 0.49, D - 1.4]], [[1.2, D - 1.4], [W - 1.2, D - 1.4]]];
  if (tb.a === 0 && !tb.window) lines.push([[tb.p - tb.w / 2 - 0.9, 1.6], [tb.p - tb.w / 2 - 0.9, QC - 0.7]], [[tb.p + tb.w / 2 + 0.9, 1.6], [tb.p + tb.w / 2 + 0.9, QC - 0.7]]);
  walkways(L, lines, 1.0);

  // ---- the zone and the sound: the press's thump, pencils, a file on a key
  K.zone(0, 0, W, D, { place: 'tansy-copyroom', name: 'The copy room', sub: info.name + ' · ' + (SUBS[hh.part] || SUBS.open), ambience: hh.shut ? 'quiet' : 'shop', reverb: 'room', top: RH,
    sound: { babble: hh.busy ? 0.4 : hh.open ? 0.18 : 0 }, env: { exposure: 1.0, autoKey: 0.13, warmth: rid === 'stacks' ? 0.15 : 0.35, bloom: 0.05 } });
  if (hh.press) L.loop('wheel-press', K.presses[1].p, 1.1, K.presses[1].q, { vol: 0.35, radius: 7, param: hh.busy ? 0.7 : 0.4 });
  if (hh.open) L.loop('pencil', tb.p, 0.8, tb.q, { vol: 0.4, radius: 4, param: hh.busy ? 0.8 : 0.4 });
  if (!hh.open) { void ds; return; }
  let wait = 2;
  s.every((dt, gm) => {
    wait -= dt; if (wait > 0 || !gm || !gm.audio) return; wait = (hh.busy ? 1.4 : 2.6) + Math.random() * 3;
    const w = K.where(gm); if (!w || w[1] < -3 || w[1] > D + 2) return;
    const x = Math.random();
    if (hh.press && x < 0.45) { const p = K.presses[Math.floor(Math.random() * 2)]; K.sfx(gm, 'shutter', p.p, 1.1, p.q, { vol: 0.32 }); }
    else if (x < 0.75) K.sfx(gm, 'paper', ctr.cm + (Math.random() - 0.5) * 3, 1.0, ctr.cq, { vol: 0.2 });
    else if (x < 0.88) K.sfx(gm, 'scissors', keys.p, 1.0, keys.q, { vol: 0.15 });
    else K.sfx(gm, 'clunk', K.spare.p, 0.6, K.spare.q, { vol: 0.12 });
  });
}

export const place = { id: 'tansy-lots-special-copyroom', name: 'Tansy: the copy room', order: 3, always: true, build() {} };
