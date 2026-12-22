// Sloe's hornwright (shop.hornwright), content/drums/sloe.md section 5 and the thread in section 9.
// Horns by the metre: tube on pegs the length of one wall, a coil frame, a mandrel bench, a small lathe for mouthpieces
// at the back and the passport drawer. Three horns stand ready to try, each in its own pitched voice (game.sfxAt with
// horn-note and slide-note). Thursday evening the band tunes; Friday evening the shop is shut, AT THE DIN.
import { registerLot, say, note } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, windowBed, buy } from '../../places/lots_shops_food_kit.js';
import { nearLoop } from '../../places/lots_rooms_kit.js';
import { C, where, SHOP_HOURS, within, hourOf, dayName, hourWord, pickBy, givenOf, has, give, persist, custom, palOf, feltOf, sfx, meter,
  slateSign, tubeL, bellL } from './lots_shops_kit.js';
import { HORN_CARD, HORN_TUNE, HORN_PASSPORT, HORNWRIGHT, HORN_HOUR, HORN_HIRE, HORN_TRY } from './lots_shops_words.js';

const HORN_PLAYER = ['It is two metres too long for my flat. I keep it in the stair. The stair does not mind.', 'I came for a mouthpiece. I have tried eleven. They all sound like me.',
  'Six point six metres and every one of them out of tune till I warm it.', 'My gran left me her mouthpiece. I have never played. I bring it in to be polished, once a year.'];

function note3(gm, s, F, name, lx, y, q, o) { if (gm.sfxAt) { const w = F.L(lx, q); gm.sfxAt(name, s.frame, w[0], y, w[1], o); } }
function hornState(gm, rid) {
  const h = hourOf(gm), d = dayName(gm);
  if (rid === 'unsigned' && d === 'Friday' && h >= 19.5) return 'friday';
  if (!within(h, [9, 21])) return 'closed';
  if (d === 'Thursday' && h >= 19) return 'tuning';
  return 'open';
}

async function buildHorn(s, lot, plan, game, tick0) {
  const M = meter(s, game, lot, 'shop.hornwright', tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, H = F.H, bq = F.bq, bs = r.sign(), felt = feltOf(r, 3);
  const st0 = hornState(game, rid), openNow = st0 === 'open' || st0 === 'tuning', open = () => { const x = hornState(game, rid); return x === 'open' || x === 'tuning'; };
  const bronze = r.chance(0.35), brass = bronze ? '#a8763e' : C.brass;
  const SH = shell(s, F, lot, { floor: rid === 'unsigned' ? ['wood', '#6a4a34'] : pal.floor, wall: pal.wall, wallMat: 'plaster', dado: { h: 1.1, mat: 'wood', tint: C.bark }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, doorLx: bs * r.f(0.5, iw - 1.4), beam: C.bark, felt, awningOn: rid === 'unsigned',
    pipeSide: bs, pipe: brass, frieze: rid === 'unsigned' ? C.vermilion : felt[0], glow: { sky: openNow ? '#f0e2c0' : '#a09a90', ground: '#7a6040', power: openNow ? 0.24 : 0.13 } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = givenOf(lot.seed, 'horn'), who = { name: kname, colour: '#e0c890' }, player = { name: 'A player', colour: '#c8b8a0' };
  await tick();

  // the window: a bell on a stand and mouthpieces in a row on felt
  for (const [l0, l1] of SH.beds) {
    const y = windowBed(s, F, l0, l1, { body: pal.frame, valance: felt[1], cloth: C.night });
    F.draw(s, 'detail', (g) => { const n = Math.max(2, Math.floor((l1 - l0) / 0.16)); g.mat('cast', brass, { rough: -0.3 });
      for (let i = 0; i < n; i++) { const x = l0 + 0.15 + i * (l1 - l0 - 0.3) / (n - 1); g.lathe(x, 0.5, [[0.012, y], [0.008, y + 0.04], [0.02, y + 0.07], [0.017, y + 0.075]], { segs: 8 }); }
      if (l1 - l0 > 1.2) { const x = (l0 + l1) / 2; g.mat('wood', C.bark); g.cyl(x, y, 0.35, 0.02, 0.5, { segs: 6 }); bellL(g, x, y + 0.5, 0.35, 0.22, 0.4); } });
  }
  await tick();

  // ---- the tube wall: brass on pegs the length of one wall, so the shop runs back ----
  const tq0 = 1.0, tq1 = bq - 0.35, tL = Math.max(3, tq1 - tq0), tw = -bs * (iw - 0.12);
  F.prop(s, 'sloe.sh-tubes', tw, 0, (tq0 + tq1) / 2, bs * Math.PI / 2, { len: +tL.toFixed(1), rows: 6, seed: lot.seed % 13 }, { tint: bronze ? [0.9, 0.78, 0.66] : undefined });
  F.prop(s, 'shops-food.shade', -bs * (iw - 1.0), H, (tq0 + tq1) / 2, 0, { L: 0.9, col: C.black, inner: '#fbefd6' });
  F.lamp(s, 'bulb', -bs * (iw - 1.0), H - 0.95, (tq0 + tq1) / 2, { clip, power: openNow ? 0.6 : 0.2, K: 3000, range: 3.6 });
  // the hire card and the tuning card on the tube wall's front end; the hire slate by the door
  slateSign(s, F, 'TUNED IN THIS AIR', ['in old air it would', 'play ten notes flat'], bs * (iw - 0.01), 1.75, 0.95, -bs * Math.PI / 2, 0.55, 0.62);
  await tick();

  // ---- the lathe at the back: mouthpieces; the passport drawer beside it ----
  const laLx = bs * r.f(-0.4, 0.6), laq = bq - 0.5;
  F.prop(s, 'craft.lathe', laLx, 0, laq, Math.PI, { len: 1.3 });
  F.prop(s, 'shops-food.shade', laLx, H, laq - 0.4, 0, { L: 1.2, col: C.black, inner: '#fbefd6' });
  F.lamp(s, 'bulb', laLx, H - 1.25, laq - 0.4, { clip, power: openNow ? 0.85 : 0.08, K: 3600, range: 3.2 });
  const hcLx = Math.max(-iw + 0.9, Math.min(iw - 0.9, laLx - bs * 1.1));
  F.sign(s, { kind: 'board', title: 'Hired by the metre', lines: ['A metre, an evening|0.05', 'Trombone, 4.9 m|0.25', 'Long horn, 6.6 m|0.33', 'Tuba, by the coil|0.50', 'Bells|extra'], palette: [C.black, C.chalk, C.brass2] },
    hcLx, 2.05, bq - 0.01, Math.PI, { w: 1.0, h: 0.68 });
  const pdLx = bs * (iw - 0.65);
  F.prop(s, 'craft.drawers', pdLx, 0, bq - 0.24, Math.PI, { w: 1.0, h: 1.1, cols: 3, rows: 5, wood: C.bark });
  F.draw(s, 'detail', (g) => { g.mat('cast', C.brass2, { rough: -0.3 }); g.box(pdLx - 0.18, 1.12, bq - 0.4, pdLx + 0.18, 1.14, bq - 0.3); g.mat('paper', '#e8dcc0'); for (let i = 0; i < 4; i++) g.box(pdLx - 0.12 + i * 0.05, 1.14, bq - 0.38 + (i % 2) * 0.02, pdLx - 0.08 + i * 0.05, 1.143, bq - 0.32 + (i % 2) * 0.02); });
  // the mouthpiece tray, glass topped, on a small table by the door
  const mtLx = bs * (iw - 0.55), mtq = Math.min(2.2, bq * 0.25);
  F.draw(s, 'furniture', (g) => { g.mat('wood', C.bark); g.box(mtLx - 0.32, 0, mtq - 0.5, mtLx + 0.32, 0.86, mtq + 0.5, { bevel: 0.01 }); g.mat('felt', C.night); g.box(mtLx - 0.28, 0.86, mtq - 0.46, mtLx + 0.28, 0.87, mtq + 0.46, { faces: 'Y' });
    g.mat('cast', brass, { rough: -0.3 }); for (let i = 0; i < 12; i++) { const x = mtLx - 0.18 + (i % 3) * 0.18, z = mtq - 0.38 + Math.floor(i / 3) * 0.24; g.push(); g.move(x, 0.89, z); g.rotX(Math.PI / 2); g.lathe(0, -0.05, [[0.008, 0], [0.01, 0.05], [0.016 + (i % 4) * 0.002, 0.08], [0.014, 0.085]], { segs: 8 }); g.pop(); }
    g.mat('wood', C.bark); for (const sx of [-1, 1]) g.box(mtLx + sx * 0.3 - 0.02, 0.86, mtq - 0.5, mtLx + sx * 0.3 + 0.02, 0.92, mtq + 0.5, { faces: 'xXyY' }); });
  F.solid(s, mtLx - 0.32, 0, mtq - 0.5, mtLx + 0.32, 0.96, mtq + 0.5);
  await tick();

  // ---- the trial horns: a long horn on its trestles, a trombone on its rod, the tuba in the coil frame ----
  const mq0 = mtq + 1.2, mq1 = laq - 1.6, cLx = bs * (iw - 0.7);
  const lhLx = -bs * Math.max(0.2, iw - 2.0), lh0 = mq0, lh1 = Math.min(mq1, mq0 + 4.2);
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', C.bark); for (const q of [lh0 + 0.4, lh1 - 0.4]) { g.box(lhLx - 0.3, 0.88, q - 0.05, lhLx + 0.3, 0.94, q + 0.05, { bevel: 0.01 }); for (const sx of [-1, 1]) g.tube([[lhLx + sx * 0.28, 0, q], [lhLx + sx * 0.08, 0.9, q]], 0.025, { segs: 5 }); }
    g.push(); g.move(lhLx, 0, 0); g.rotY(-Math.PI / 2); tubeL(g, lh0, lh1 - 0.35, 1.0, 0, 0.022); bellL(g, lh1 - 0.35, 1.0, 0, 0.26, 0.45); g.pop();
    g.mat('cast', brass, { rough: -0.25 }); g.lathe(lhLx, lh0 - 0.05, [[0.01, 1.0], [0.018, 1.0]], { segs: 6 });
  });
  F.solid(s, lhLx - 0.32, 0, lh0, lhLx + 0.32, 1.3, lh1);
  F.prop(s, 'sloe.sh-coil', cLx, 0, Math.max(mq0 + 0.4, Math.min(mq1, mq0 + 2.4)), -bs * Math.PI / 2, { r: 0.46, wound: r.chance(0.7) ? 1 : 0.6 }, { tint: bronze ? [0.9, 0.78, 0.66] : undefined });
  const tbq = Math.max(mq0 + 0.4, Math.min(mq1, mq0 + 2.4)) + 1.2, tbLx = bs * (iw - 0.6);
  if (tbq < laq - 1.0) F.draw(s, 'detail', (g) => { g.mat('wood', C.bark); g.cyl(tbLx, 0, tbq, 0.18, 0.03, { segs: 10 }); g.cyl(tbLx, 0.03, tbq, 0.018, 1.4, { segs: 6 });
    g.push(); g.move(tbLx, 1.2, tbq); g.rotZ(Math.PI / 2); g.mat('cast', brass, { rough: -0.25 }); g.tube([[0, -0.8, 0], [0, 0.8, 0]], 0.012, { segs: 6 }); g.tube([[0, -0.8, 0.09], [0, 0.8, 0.09]], 0.012, { segs: 6 }); g.tube([[0, 0.8, 0], [0, 0.85, 0.045], [0, 0.8, 0.09]], 0.012, { segs: 6 }); g.pop();
    bellL(g, tbLx - 0.1, 1.38, tbq, 0.15, 0.35); });
  // the mandrel bench along the side wall beside the lathe
  const mandrel = laq - 2.45 > tbq + 0.4 || tbq >= laq - 1.0;
  if (mandrel) F.prop(s, 'craft.bench', bs * (iw - 0.4), 0, laq - 1.7, -bs * Math.PI / 2, { w: 1.5, d: 0.6, wood: C.bark });
  if (mandrel) F.draw(s, 'detail', (g) => { g.mat('cast', '#5a5e60', { rough: -0.2 }); g.push(); g.move(bs * (iw - 0.4), 0.9, laq - 1.7); g.rotX(Math.PI / 2); g.lathe(0, -0.6, [[0.008, 0], [0.03, 1.2]], { segs: 8 }); g.pop(); });
  F.lamp(s, 'bulb', bs * (iw - 0.9), H - 0.6, mandrel ? laq - 1.7 : tbq, { clip, power: openNow ? 0.45 : 0.05, K: 3000, range: 2.6 });
  await tick();

  // ---- a wide shop: the bending table down the middle, tube and crooks laid on it, and a rack of bells hung over it ----
  let btLx = null, bt0 = 0, bt1 = 0;
  if (iw > 5.0) {
    btLx = (lhLx + cLx) / 2 + bs * 0.2; bt0 = mq0 + 0.2; bt1 = Math.min(laq - 1.6, mq0 + 3.2);
    F.draw(s, 'furniture', (g) => {
      g.mat('wood', '#7a5a3e', { rough: -0.05 }); g.box(btLx - 0.45, 0.82, bt0, btLx + 0.45, 0.88, bt1, { bevel: 0.01 });
      g.mat('wood', C.bark); for (const q of [bt0 + 0.1, bt1 - 0.1]) for (const sx of [-0.4, 0.4]) g.box(btLx + sx - 0.03, 0, q - 0.03, btLx + sx + 0.03, 0.82, q + 0.03, { faces: 'xXzZ' });
      g.box(btLx - 0.4, 0.2, bt0 + 0.1, btLx + 0.4, 0.22, bt1 - 0.1, { faces: 'yY' });
      g.push(); g.move(btLx, 0, 0); g.rotY(-Math.PI / 2); for (let k = 0; k < 3; k++) tubeL(g, bt0 + 0.15 + k * 0.1, bt1 - 0.3 - k * 0.25, 0.9 + k * 0.012, -0.25 + k * 0.2, 0.012 + k * 0.004, k === 1 ? 1 : 0); g.pop();
      g.mat('cast', '#3a3e40'); g.box(btLx + 0.3, 0.88, bt1 - 0.4, btLx + 0.42, 1.0, bt1 - 0.2, { bevel: 0.01 });
      g.mat('cast', '#7a7e80'); g.tube([[btLx - 0.3, 0.9, bt0 + 0.3], [btLx - 0.3, 0.9, bt0 + 1.0]], 0.006, { segs: 4 });
      g.mat('cast', C.black); g.tube([[btLx, H - 0.02, bt0 + 0.2], [btLx, H - 0.6, bt0 + 0.2]], 0.01, { segs: 4 }); g.tube([[btLx, H - 0.02, bt1 - 0.2], [btLx, H - 0.6, bt1 - 0.2]], 0.01, { segs: 4 });
      g.mat('wood', C.bark); g.box(btLx - 0.04, H - 0.66, bt0 + 0.15, btLx + 0.04, H - 0.6, bt1 - 0.15, { faces: 'xXyYzZ' });
      const nb = Math.max(3, Math.floor((bt1 - bt0) / 0.5));
      for (let k = 0; k < nb; k++) { const q = bt0 + 0.35 + k * (bt1 - bt0 - 0.7) / (nb - 1), rr = 0.12 + (k % 3) * 0.05; g.push(); g.move(btLx, H - 0.66, q); g.rotZ(Math.PI / 2); bellL(g, 0, 0, 0, rr, 0.3 + rr); g.pop(); }
    });
    F.solid(s, btLx - 0.45, 0, bt0, btLx + 0.45, 0.9, bt1);
    F.lamp(s, 'bulb', btLx, H - 0.85, (bt0 + bt1) / 2, { clip, power: openNow ? 0.45 : 0.05, K: 3200, range: 3.0 });
  }

  // ---- the region's own things ----
  if (rid === 'unsigned') {
    F.sign(s, { kind: 'notice', title: 'BAND NIGHT', lines: ['every Friday', 'since anyone remembers', 'the Bellow at ten'], palette: ['#e8dcc0', '#1f2230', C.vermilion] }, bs * (iw - 0.01), 1.7, Math.min(laq - 2.8, mtq + 1.3), -bs * Math.PI / 2, { w: 0.5, h: 0.66 });
    F.draw(s, 'detail', (g) => { g.mat('knit', C.vermilion); g.box(lhLx - 0.18, 0.94, lh0 + 1.2, lhLx + 0.18, 0.97, lh0 + 1.5, { bevel: 0.01 }); });
  } else if (rid === 'mill') slateSign(s, F, 'SHIFT HORNS', ['tuned to the floor', 'one note, ten seconds'], bs * (iw - 0.01), 1.7, Math.min(laq - 2.8, mtq + 1.3), -bs * Math.PI / 2, 0.5, 0.6);
  else slateSign(s, F, 'TRY AFTER FOUR', ['door shut', 'we are proud of our neighbours'], bs * (iw - 0.01), 1.7, Math.min(laq - 2.8, mtq + 1.3), -bs * Math.PI / 2, 0.5, 0.6);

  // ---- people ----
  if (openNow) {
    F.spot(s, 'work', laLx, 0, laq - 0.75, 0, { tags: ['shop', 'hornwright', 'craft', 'work', 'counter'] });
    F.spot(s, 'browse', mtLx - bs * 0.75, 0, mtq, bs * Math.PI / 2, { tags: ['shop', 'hornwright', 'try'] });
    F.spot(s, 'stand', lhLx + bs * 0.65, 0, lh0 + 0.2, Math.PI * 0.9, { tags: ['shop', 'hornwright', 'player'] });
  }
  const aisle = btLx === null ? (lhLx + cLx) / 2 : (btLx + bs * 0.45 + cLx - bs * 0.55) / 2;
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [aisle, mq0], [aisle, laq - 0.75], [laLx, laq - 0.75]], { width: 1.0 });
  F.path(s, [[doorLx, 1.2], [mtLx - bs * 0.75, mtq]], { width: 0.9 });

  // ---- things to do ----
  const pos = (lx, q) => [lx, 1.3, q];
  const tryHorn = async (gm, kind) => {
    if (!open()) { await say(gm, lot.name, [HORN_HOUR[hornState(gm, rid)] || HORN_HOUR.closed]); return; }
    if (kind === 'long') { const p = pos(lhLx, lh1); note3(gm, s, F, 'horn-note', p[0], p[1], p[2], { note: 45 + r.i(0, 2), dur: 3.5, vol: 0.9 }); }
    else if (kind === 'trombone') { note3(gm, s, F, 'slide-note', tbLx, 1.3, tbq, { note: 46, dur: 2.6, vol: 0.85 }); setTimeout(() => note3(gm, s, F, 'slide-note', tbLx, 1.3, tbq, { note: 41, dur: 2.0, vol: 0.8, from: 3, glide: 0.4 }), 2600); }
    else { note3(gm, s, F, 'horn-note', cLx, 1.0, mq0 + 2.0, { note: 29, dur: 4.5, vol: 1 }); }
    await say(gm, lot.name, [HORN_TRY[kind]]);
  };
  F.interact(s, lhLx, 1.1, (lh0 + lh1) / 2, { radius: 1.3, prompt: () => (open() ? 'Try the long horn, 6.6 metres' : 'A long horn on trestles'), onUse: (gm) => tryHorn(gm, 'long') });
  F.interact(s, cLx, 1.1, Math.max(mq0 + 0.4, Math.min(mq1, mq0 + 2.4)), { radius: 1.1, prompt: () => (open() ? 'Sit in the tuba\'s coil and blow' : 'A tuba in its coil frame'), onUse: (gm) => tryHorn(gm, 'tuba') });
  if (tbq < laq - 1.0) F.interact(s, tbLx, 1.2, tbq, { radius: 1.0, prompt: () => (open() ? 'Walk out the trombone\'s slide' : 'A trombone on its rod'), onUse: (gm) => tryHorn(gm, 'trombone') });
  F.interact(s, mtLx, 1.0, mtq, { radius: 1.1, prompt: () => (open() ? 'Try a mouthpiece, or hire a horn' : 'The mouthpiece tray'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [HORN_HOUR[hornState(gm, rid)] || HORN_HOUR.closed]); return; }
    const items = [
      { id: 'cup-s', name: 'Try a shallow cup', price: 0, tag: 'try', desc: 'Bright and high. The trumpets\' kind.' },
      { id: 'cup-d', name: 'Try a deep cup', price: 0, tag: 'try', desc: 'Dark and round. The tubas\' kind.' },
      { id: 'trombone', name: 'Hire a trombone, an evening', price: 0.25, desc: '4.9 metres of tube at 0.05 a metre. Back by midnight.' },
      { id: 'long', name: 'Hire a long horn, an evening', price: 0.33, desc: '6.6 metres. The runners carry the far end.' },
      { id: 'tuba', name: 'Hire a tuba, by the coil', price: 0.5, desc: '9.9 metres in three turns. Nobody carries a tuba alone.' },
    ];
    const it = await buy(gm, F, lot.name, HORN_CARD, items, who, W.band);
    if (!it) return;
    if (it.id === 'cup-s' || it.id === 'cup-d') { custom(gm, 'The mouthpiece'); note3(gm, s, F, 'horn-note', mtLx, 1.4, mtq, { note: it.id === 'cup-s' ? 64 : 48, dur: 1.2, vol: 0.7 }); await say(gm, who, [it.id === 'cup-s' ? 'Bright. You will want it for the Bellow\'s answer, not the Bellow.' : 'Deep. That one sounds like a door shutting a long way off. People like it here.']); return; }
    await say(gm, who, [pickBy(lot.seed + it.price * 100, 'hire', HORN_HIRE), 'Chalked on the hire slate under your name. ' + (dayName(gm) === 'Friday' ? 'Bring it to the Din by eight.' : 'Band night is Friday.')]);
    gm.flags['sloe.hired'] = it.id; persist(gm);
  } });
  if (btLx !== null) F.interact(s, btLx, 1.0, (bt0 + bt1) / 2, { radius: 1.2, priority: -0.1, prompt: 'Look at the bending table', onUse: async (gm) => {
    await say(gm, lot.name, ['Tube is bent full of sand, round a block, slowly. The crooks lie in order of length. Over the table the bells hang by size, each with a paper tag: BELLS EXTRA.', HORN_TUNE]);
  } });
  F.interact(s, pdLx, 1.1, bq - 0.5, { radius: 1.0, prompt: 'Read the passport drawer', onUse: async (gm) => {
    await say(gm, lot.name, [HORN_PASSPORT, 'Inside, each piece of metal in its paper: where it came from, how long it served, what it weighs. Brass tube is about four hundred grams a metre: ten kilowatt-hours a metre new. A trombone\'s 4.9 metres would be forty-nine of brass. Hence hire.']);
  } });
  F.interact(s, hcLx, 1.6, bq - 0.9, { radius: 1.0, priority: -0.4, prompt: 'Read the hire card', onUse: async (gm) => { await say(gm, lot.name, [HORN_CARD, HORN_TUNE, 'Sound runs nearly twice as fast in this air as the old tables give. A note wants nearly twice the tube.']); } });
  F.interact(s, lhLx + bs * 0.65, 1.5, lh0 + 0.2, { radius: 1.0, kind: 'talk', priority: -0.3, prompt: () => (openNow ? 'Talk to the player' : 'The trestles'), onUse: async (gm) => { if (!open()) return; await say(gm, player, [pickBy(lot.seed + Math.floor(hourOf(gm)), 'pl', HORN_PLAYER)]); } });
  F.interact(s, laLx, 1.4, laq - 0.75, { radius: 1.2, kind: 'talk', prompt: () => (open() ? 'Talk to ' + kname + ' at the lathe' : 'The lathe, cold'), onUse: (gm) => talkHorn(gm, s, F, lot, rid, who, laLx, laq) });

  s.zoneBox({ id: lot.id, place: 'sloe-hornwright', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · horns hired by the metre · mouthpieces turned', ambience: 'shop', reverb: 'room', cell: info.key });
  if (openNow) {
    nearLoop({ s, P: F.L }, 'hum-lamp', laLx, 1.0, laq, (h) => (within(h, [9, 21]) ? 0.25 : 0), { radius: 4 });
    let t = 6 + r.f(0, 10);
    s.every((dt, gm) => { t -= dt; if (t > 0) return; const tune = hornState(gm, rid) === 'tuning'; t = tune ? 1.5 + Math.random() * 2.5 : 18 + Math.random() * 20;
      const n = [45, 46, 48, 50, 53, 57][Math.floor(Math.random() * 6)];
      note3(gm, s, F, Math.random() < 0.3 ? 'slide-note' : 'horn-note', lhLx, 1.2, lh0 + 0.3, { note: n, dur: tune ? 1.8 : 0.6, vol: tune ? 0.6 : 0.4, from: tune ? (Math.random() - 0.5) * 1.2 : 0 }); });
  }
  M.done();
}

// the hornwright at the lathe, and the thread's three visits (content/drums/sloe.md section 9, steps 4 and 7): each
// step is guarded by what the player carries and the flags already set, so a story script that does the same is harmless
async function talkHorn(gm, s, F, lot, rid, who, laLx, laq) {
  const st = hornState(gm, rid), fl = gm.flags || {};
  if (st !== 'open' && st !== 'tuning') { await say(gm, lot.name, [HORN_HOUR[st] || HORN_HOUR.closed]); return; }
  const day = gm.clock ? gm.clock.day : 1, h = hourOf(gm);
  if (has(gm, 'sloe-bore-slate') && !fl['sloe.hornwright']) {
    await say(gm, who, ['The hornwright reads the slate twice, turning it to the lamp.', 'Bronze. I have none with papers. The Pump Hall keeps a drawer. Ask for Goran. He is on nights. Go at six, for the gap.']);
    fl['sloe.hornwright'] = true; note(gm, 'The Pump Hall, down in the Keel. Goran, on nights. Six o\'clock, for the gap.'); persist(gm); return;
  }
  if (has(gm, 'sloe-bronze-bush') && !fl['sloe.turning'] && !has(gm, 'sloe-mouthpiece') && !fl['sloe.mouthpiece']) {
    sfx(gm, s, F, 'clunk', laLx, 0.9, laq);
    await say(gm, who, ['The hornwright weighs the bush in one hand and reads its passport. A hundred and forty grams. Four hundred and twelve years in a pump.', h < 14 ? 'Today, four o\'clock.' : 'Tomorrow, four o\'clock.']);
    if (gm.inv && gm.inv.take) gm.inv.take('sloe-bronze-bush');
    // handed over before 14:00 it is turned the same afternoon (the Friday bronze comes at six, the Bellow is that night)
    fl['sloe.turning'] = day; fl['sloe.turnready'] = h < 14 ? day : day + 1; persist(gm); return;
  }
  if (fl['sloe.turning'] && !has(gm, 'sloe-mouthpiece') && !fl['sloe.mouthpiece']) {
    const rd = typeof fl['sloe.turnready'] === 'number' ? fl['sloe.turnready'] : fl['sloe.turning'] + 1;
    const ready = day > rd || (day === rd && h >= 16);
    if (!ready) { await say(gm, who, [(day === rd ? 'Four o\'clock.' : 'Tomorrow, four o\'clock.') + ' Not before. Bronze will not be hurried, and the slate says slow.']); return; }
    sfx(gm, s, F, 'lid-up', laLx, 1.0, laq);
    give(gm, 'sloe-mouthpiece');
    await say(gm, who, ['Turned slow, to the bore on the slate. A hundred and twenty grams. The shavings go back to the Pump Hall with the passport: twenty grams of bronze is half a kilowatt-hour, and it is theirs.', 'Tell Nkosi it will crack in a hundred years, at the cup, like they all do.']);
    note(gm, 'The new mouthpiece, in bronze, warm from the lathe.', 'gain'); persist(gm); return;
  }
  const k = Math.floor(h / 2);
  const lines = [HORNWRIGHT[(lot.seed + k) % HORNWRIGHT.length]];
  if (st === 'tuning') lines.push(HORN_HOUR.tuning);
  else if (rid === 'unsigned' && dayName(gm) === 'Friday') lines.push('Band night. I shut at half past seven and go and listen to my own tubes being blown by other people.');
  await say(gm, who, lines);
}

registerLot('shop.hornwright', buildHorn);

export const place = { id: 'sloe-lots-shops-b', name: 'Sloe: the hornwright', order: 2, always: true, build() {} };
