// Sloe's two haircuts: shop.haircut ("NO CONVERSATION", the hushed blocks and the Quiet Arcade) and shop.barber ("WE
// TALK THE WHOLE TIME", the unsigned blocks round the Din). The same trade, the same chairs, the same price, built by one
// function; what differs is the point: felt and a picture board and slates by the mirror on one side, a bench of
// talkers, the news in chalk and a box of free ear wool by the door on the other. Have both and the journal says so.
import { registerLot, say, note } from '../../city/lots.js';
import { Rng, shadeHex } from '../../core/util.js';
import { frameOf, shell, windowBed, buy } from '../../places/lots_shops_food_kit.js';
import { nearLoop } from '../../places/lots_rooms_kit.js';
import { C, where, SHOP_HOURS, within, hourOf, dayName, pickBy, givenOf, custom, has, give, persist, palOf, feltOf, sfx, meter, slateSign, feltWalls,
  slateL } from './lots_shops_kit.js';
import { CUT_PRICE, QUIET_WINDOW, QUIET_WHY, PICTURES, QUIET_CUT, QUIET_SLATES, QUIET_HELD, LOUD_WINDOW, LOUD_TALK, LOUD_NEWS, LOUD_HELD, LOUD_CUT,
  CUT_CLOSED } from './lots_shops_words.js';

const BENCH = ['The Trestles were robbed. I will say it to anyone.', 'My lad has started writing his shopping on a slate. Writing it. To me. In the kitchen.', 'Is that a guest. Hello, guest. Where are you sleeping.',
  'He cut my dad\'s hair, and my dad\'s dad\'s, and he has not stopped talking since the first one.', 'I come in for the company. I have not had hair since the spring.', 'Somebody chalked HUSH on the bandhall door. We wrote NO underneath. In red. Shouting.'];

async function buildCut(s, lot, plan, game, tick0, loud) {
  const key = loud ? 'shop.barber' : 'shop.haircut', M = meter(s, game, lot, key, tick0), tick = M.tick;
  const F = frameOf(lot), r = new Rng(lot.seed), W = where(plan), info = W.info, rid = W.rid, pal = palOf(r);
  const iw = F.iw, H = F.H, bq = F.bq, bs = r.sign(), felt = feltOf(r, 3), hours = SHOP_HOURS[rid] || (loud ? SHOP_HOURS.unsigned : SHOP_HOURS.hushed);
  const open = () => within(hourOf(game), hours) && !(loud && dayName(game) === 'Friday' && hourOf(game) >= 19.5), openNow = open();
  const SH = shell(s, F, lot, { floor: loud ? ['tile', '#d8d0c0'] : ['felt', shadeHex(felt[0], 1.05)], wall: pal.wall, wallMat: 'plaster', dado: { h: 1.0, mat: loud ? 'tile' : 'wood', tint: loud ? '#2f5a52' : pal.dado }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign, doorLx: bs * r.f(0.4, iw - 1.6), beam: C.bark, felt, awningOn: loud,
    pipeSide: bs, pipe: loud ? C.brass : '#7a7e80', frieze: loud ? C.vermilion : felt[1], glow: { sky: openNow ? '#efe8da' : '#a0a2a8', ground: '#7a7266', power: (openNow ? 0.24 : 0.13) * (loud ? 1.1 : 0.75) } });
  const doorLx = SH.doorLx, clip = SH.clip;
  const kname = givenOf(lot.seed, loud ? 'barber' : 'cut'), who = { name: kname, colour: loud ? '#e8b890' : '#c8d0c8' };
  await tick();

  // the window: the rule on a slate standing on the bed, facing the street
  const rule = (loud ? LOUD_WINDOW : QUIET_WINDOW)[(lot.seed >>> 0) % 4].split(' · ');
  const wide = SH.beds.reduce((b, x, k) => (x[1] - x[0] > SH.beds[b][1] - SH.beds[b][0] ? k : b), 0);
  SH.beds.forEach(([l0, l1], i0) => { const i = i0 === wide ? 0 : 1;
    windowBed(s, F, l0, l1, { body: pal.frame, valance: felt[2], cloth: loud ? C.vermilion : C.lichen });
    if (i === 0 && l1 - l0 > 0.8) slateSign(s, F, rule[0], rule.slice(1).concat(i === 0 && rule.length < 2 ? [CUT_PRICE.split(' · ')[0]] : []), (l0 + l1) / 2, 1.35, 0.32, Math.PI, 0.62, 0.5);
    else if (l1 - l0 > 0.8) F.draw(s, 'detail', (g) => { g.push(); g.move((l0 + l1) / 2, 0.95, 0.4); g.rotY(Math.PI); slateL(g, 0, 0, 0, 0.3, 0.22, { frame: C.birchWood, lines: 2, seed: lot.seed }); g.pop(); });
  });
  await tick();

  // ---- the mirror wall: two to four chairs, a mirror and a shelf at each ----
  const mw = -bs * (iw - 0.02), cLx = -bs * (iw - 0.75), q0 = 1.9, n = Math.max(2, Math.min(4, Math.floor((bq - 1.6 - q0) / 1.45) + 1)), step = Math.min(1.6, (bq - 1.6 - q0) / Math.max(1, n - 1));
  const chairs = [];
  for (let i = 0; i < n; i++) {
    const q = q0 + i * step; chairs.push(q);
    F.prop(s, 'sloe.sh-cutchair', cLx, 0, q, -bs * Math.PI / 2, { pad: loud ? '#8a3a30' : C.moss, metal: loud ? '#c0c4c4' : C.black, cloth: loud ? '#e8e4dc' : felt[i % 3] }, openNow ? undefined : { noSpots: true });
  }
  F.draw(s, 'furniture', (g) => {
    for (const q of chairs) {
      g.mat('wood', loud ? '#3a2a20' : C.birchWood); g.box(Math.min(mw, mw + bs * 0.05), 0.95, q - 0.5, Math.max(mw, mw + bs * 0.05), 2.05, q + 0.5, { faces: 'xXyYzZ' });
      g.mat('brushed', '#e2eaee', { rough: -0.5 }); g.box(Math.min(mw + bs * 0.05, mw + bs * 0.055), 1.0, q - 0.45, Math.max(mw + bs * 0.05, mw + bs * 0.055), 2.0, q + 0.45, { faces: bs > 0 ? 'X' : 'x' });
      g.mat('wood', loud ? '#3a2a20' : C.bark); g.box(Math.min(mw, mw + bs * 0.24), 0.9, q - 0.5, Math.max(mw, mw + bs * 0.24), 0.94, q + 0.5, { faces: 'xXyYzZ' });
      g.mat('plain', '#2a2e30'); g.box(mw + bs * 0.1 - 0.015, 0.94, q - 0.3, mw + bs * 0.1 + 0.015, 0.945, q - 0.1);
      g.mat('cast', '#b8bcc0', { rough: -0.3 }); g.box(mw + bs * 0.16 - 0.01, 0.94, q + 0.05, mw + bs * 0.16 + 0.01, 0.95, q + 0.2);
      g.mat('wood', C.bark); g.cyl(mw + bs * 0.12, 0.94, q + 0.33, 0.03, 0.12, { segs: 6 }); g.mat('weave', loud ? '#e8e4dc' : C.oat); g.cyl(mw + bs * 0.12, 1.06, q + 0.33, 0.04, 0.06, { segs: 8 });
      if (!loud) { g.push(); g.move(mw + bs * 0.2, 0.94, q - 0.02); g.rotY(-bs * Math.PI / 2); g.rotX(-0.25); slateL(g, 0, 0, 0, 0.2, 0.15, { frame: C.birchWood, lines: 1, seed: lot.seed + q * 10 }); g.pop(); }
      g.mat('felt', loud ? '#3a3632' : '#5a5048'); for (let k = 0; k < 6; k++) g.ball(cLx + bs * (0.1 + (k % 3) * 0.12) - 0.05, 0.003, q - 0.2 + (k * 0.37) % 0.5, 0.05, 0.004, 0.04, { segs: 5, rings: 1, bottom: 0 });
    }
  });
  for (let i = 0; i < n; i += 2) { const q = (chairs[i] + (chairs[i + 1] || chairs[i])) / 2; F.lamp(s, 'bulb', cLx + bs * 0.4, H - 0.7, q, { clip, power: openNow ? 0.7 : 0.2, K: loud ? 3600 : 3000, range: 3.2 });
    F.prop(s, 'shops-food.shade', cLx + bs * 0.4, H, q, 0, { L: 0.65, col: loud ? '#e8e4dc' : C.slate, inner: '#fbefd6' }); }
  await tick();

  // ---- the waiting side: a bench (quiet) or a bench and two chairs (loud), and the back wall: pictures or the news ----
  const bxL = bs * (iw - 0.32), bq0 = 1.6, bL = Math.min(2.2, Math.max(1.4, bq - 3.6 - bq0));
  F.prop(s, 'bench', bxL, 0, bq0 + bL / 2, -bs * Math.PI / 2, { w: +bL.toFixed(1), back: true, wood: loud ? '#6a4a34' : C.bark }, { noSpots: true });
  const seats = [];
  for (let k = 0; k < Math.floor(bL / 0.6); k++) seats.push(bq0 + 0.3 + k * 0.6);
  if (openNow) for (const q of seats) F.spot(s, 'sit', bs * (iw - 0.34), 0.46, q, -bs * Math.PI / 2, { tags: ['shop', loud ? 'barber' : 'haircut', 'wait', loud ? 'chat' : 'quiet'] });
  if (loud) { for (let k = 0; k < 2; k++) { const q = bq0 + bL + 0.5 + k * 0.7; if (q < bq - 1.4) F.prop(s, 'chair', bs * (iw - 0.5), 0, q, -bs * Math.PI / 2 + bs * 0.3, { wood: '#6a4a34' }, openNow ? undefined : { noSpots: true }); } }
  else F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) { g.push(); g.move(bs * (iw - 0.15), 0.62, bq0 + 0.3 + k * 0.5); g.rotY(-bs * Math.PI / 2); slateL(g, 0, 0, 0, 0.2, 0.15, { frame: C.birchWood, cord: felt[k], seed: k }); g.pop(); } });
  F.lamp(s, 'bulb', bs * (iw - 1.0), H - 0.5, bq0 + bL / 2, { clip, power: openNow ? 0.35 : 0.05, K: 2800, range: 2.8 });
  const boardLx = bs * Math.min(0.6, iw * 0.15);
  if (loud) { const nw = LOUD_NEWS[(lot.seed >>> 3) % LOUD_NEWS.length]; F.sign(s, { kind: 'chalk', title: nw[0], lines: nw.slice(1) }, boardLx, 1.7, bq - 0.01, Math.PI, { w: 1.2, h: 0.9 }); }
  else F.sign(s, { kind: 'board', title: 'Point at the picture', lines: PICTURES.map((p, i) => (i + 1) + '. ' + p.label + '|'), palette: [C.slate, C.chalk, '#c9b88a'] }, boardLx, 1.7, bq - 0.01, Math.PI, { w: 1.2, h: 0.85 });
  if (!loud) F.draw(s, 'detail', (g) => { for (let i = 0; i < 4; i++) { const x = boardLx - 0.75 + i * 0.5; g.mat('wood', C.birchWood); g.box(x - 0.18, 2.2, bq - 0.03, x + 0.18, 2.62, bq - 0.01, { faces: 'zZxXyY' }); g.mat('paper', '#e8e0cc'); g.box(x - 0.15, 2.23, bq - 0.035, x + 0.15, 2.59, bq - 0.03, { faces: 'z' });
    g.mat('knit', ['#3a3028', '#5a4030', '#2a2420', '#7a6a50'][i]); g.ball(x, 2.44, bq - 0.04, 0.07, 0.08 + (i === 2 ? 0.04 : 0), 0.004, { segs: 8, rings: 4 }); g.mat('plain', '#c8a080'); g.ball(x, 2.38, bq - 0.042, 0.05, 0.06, 0.003, { segs: 8, rings: 4 }); } });
  // the basin cabinet in the back corner on the mirror side
  const baLx = -bs * (iw - 0.45);
  F.draw(s, 'furniture', (g) => { g.mat('wood', loud ? '#3a2a20' : C.bark); g.box(baLx - 0.35, 0, bq - 0.6, baLx + 0.35, 0.85, bq - 0.05, { bevel: 0.01 }); g.mat('glaze', '#eceae4', { rough: -0.3 }); g.ball(baLx, 0.86, bq - 0.32, 0.22, 0.09, 0.18, { segs: 12, rings: 4, bottom: -1, top: 0 });
    g.mat('cast', '#b8bcc0', { rough: -0.3 }); g.tube([[baLx, 0.86, bq - 0.08], [baLx, 1.05, bq - 0.08], [baLx, 1.05, bq - 0.2]], 0.012, { segs: 5 });
    g.mat('weave', loud ? '#e8e4dc' : felt[2]); for (let k = 0; k < 4; k++) g.box(baLx - 0.3 + k * 0.15, 1.2, bq - 0.04, baLx - 0.18 + k * 0.15, 1.5, bq - 0.02, { faces: 'zZxX' }); });
  F.solid(s, baLx - 0.35, 0, bq - 0.6, baLx + 0.35, 0.95, bq - 0.05);
  if (!loud) feltWalls(s, F, felt, { y0: 1.05, y1: 2.3, q0: bq0 + bL + 0.3, q1: bq - 0.3, sides: bs > 0 ? 'r' : 'l', pw: 0.8 });
  slateSign(s, F, loud ? 'A CUT 1.20' : 'A CUT 1.20', loud ? ['a trim 0.60', 'children 0.60', 'talking free'] : ['a trim 0.60', 'children 0.60', 'silence included'], bs * (iw - 0.01), 1.75, Math.min(bq - 1.6, bq0 + bL + (loud ? 1.9 : 0.5)), -bs * Math.PI / 2, 0.45, 0.6);
  await tick();

  // ---- a wide shop: the middle of the floor. Quiet: two armchairs and a low table of slates, a fern. Loud: a tea urn and a ring of
  // chairs where the bench overflows, everyone facing everyone ----
  let mid = null;
  if (iw > 3.6) {
    const mx = (cLx + bs * 1.3 + bs * (iw - 1.0)) / 2, mq = Math.min(bq - 2.4, (q0 + bq - 1.0) / 2 + 0.3);
    mid = [mx, mq];
    if (loud) {
      F.prop(s, 'table', mx, 0, mq, 0, { w: 0.8, d: 0.8, round: true, wood: '#6a4a34' });
      F.draw(s, 'detail', (g) => { g.mat('cast', '#c0c4c4', { rough: -0.3 }); g.cyl(mx, 0.74, mq, 0.13, 0.42, { segs: 12 }); g.mat('cast', C.black); g.cyl(mx, 1.16, mq, 0.06, 0.04, { segs: 8 }); g.box(mx + 0.12, 0.85, mq - 0.01, mx + 0.18, 0.87, mq + 0.01);
        g.mat('glaze', '#e8e4dc'); for (let k = 0; k < 4; k++) { const a = k * 1.6 + 0.4; g.cyl(mx + Math.cos(a) * 0.3, 0.74, mq + Math.sin(a) * 0.3, 0.035, 0.08, { segs: 8 }); } });
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.3, cx = mx + Math.cos(a) * 0.95, cq = mq + Math.sin(a) * 0.95; F.prop(s, 'chair', cx, 0, cq, Math.atan2(mx - cx, mq - cq), { wood: '#6a4a34' }, openNow ? undefined : { noSpots: true }); }
    } else {
      F.prop(s, 'sloe.sh-mat', mx, 0, mq, 0, { col: felt[1] });
      F.prop(s, 'table', mx, 0, mq, 0, { w: 0.9, d: 0.55, h: 0.42, wood: C.birchWood });
      for (const dq of [-0.85, 0.85]) F.prop(s, 'sloe.sh-armchair', mx, 0, mq + dq, dq < 0 ? 0 : Math.PI, { felt: felt[dq < 0 ? 0 : 2], wood: C.bark }, openNow ? undefined : { noSpots: true });
      F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) { g.push(); g.move(mx - 0.25 + k * 0.22, 0.42 + k * 0.002, mq + (k % 2) * 0.06); g.rotX(-Math.PI / 2); slateL(g, 0, -0.08, 0, 0.2, 0.15, { frame: C.birchWood, lines: k, seed: k + 3 }); g.pop(); } });
      F.prop(s, 'plant', mx + bs * 0.75, 0, mq, 0, { kind: 'fern', size: 0.9, pot: C.yew });
    }
    F.lamp(s, 'bulb', mx, H - 0.6, mq, { clip, power: openNow ? 0.3 : 0.04, K: 2900, range: 2.6 });
  }

  // ---- the loud door: a box of free ear wool; the quiet door: a felt mat and a slate for the guest ----
  const ewLx = doorLx + (doorLx > 0 ? -1 : 1) * 0.85;
  F.draw(s, 'detail', (g) => {
    if (loud) { g.mat('wood', '#6a4a34'); g.box(ewLx - 0.18, 1.0, 0.93, ewLx + 0.18, 1.2, 1.17, { bevel: 0.01 }); g.mat('weave', '#ece8de'); for (let k = 0; k < 7; k++) g.ball(ewLx - 0.12 + (k % 4) * 0.08, 1.2, 0.99 + Math.floor(k / 4) * 0.1, 0.035, 0.025, 0.035, { segs: 6, rings: 3 });
      g.mat('cast', '#8a8e90'); g.cyl(ewLx + 0.26, 1.0, 1.05, 0.05, 0.1, { segs: 8 }); g.mat('wood', '#6a4a34'); g.box(ewLx - 0.03, 0, 1.02, ewLx + 0.03, 1.0, 1.08); }
    else { g.mat('felt', C.yew); g.box(doorLx - 0.55, 0.012, 0.25, doorLx + 0.55, 0.026, 1.05, { faces: 'YxXzZ' }); }
  });

  // ---- people ----
  if (openNow) {
    const busy = loud ? n : Math.max(1, n - 1);
    for (let i = 0; i < busy; i++) F.spot(s, i === 0 ? 'counter' : 'work', cLx + bs * 0.62, 0, chairs[i] + 0.15, -bs * Math.PI / 2, { tags: ['shop', loud ? 'barber' : 'haircut', 'work', 'service'] });
    if (loud) F.spot(s, 'stand', bs * (iw - 1.2), 0, bq0 + bL + 0.4, -bs * 1.9, { tags: ['shop', 'barber', 'chat'] });
  }
  const aisle = cLx + bs * 1.3;
  F.path(s, [[doorLx, -0.7], [doorLx, 1.2], [aisle, 1.6], [aisle, chairs[n - 1] + 0.5], [baLx + bs * 0.7, bq - 0.9]], { width: 1.0 });
  F.path(s, [[doorLx, 1.2], [bs * (iw - 0.9), bq0 + bL / 2]], { width: 0.9 });
  if (mid) F.path(s, [[aisle, 1.6], [mid[0] - bs * 1.3, mid[1]]], { width: 0.9 });
  F.path(s, [[aisle, chairs[n - 1] + 0.5], [boardLx, bq - 0.8]], { width: 0.9 });

  // ---- things to do ----
  const trade = loud ? 'barber' : 'haircut';
  const cutTime = async (gm, toast) => {
    if (gm.ui && gm.ui.fade) await gm.ui.fade(true, 0.6);
    for (let k = 0; k < 3; k++) sfx(gm, s, F, 'scissors', cLx, 1.3, chairs[0], { vol: 0.5 });
    if (gm.clock && typeof gm.clock.minutes === 'number') { gm.clock.minutes += 20; if (gm.clock.minutes >= 1440) { gm.clock.minutes -= 1440; gm.clock.day++; } if (gm.events) gm.events.emit('clock:jump'); }
    if (gm.ui && gm.ui.fade) await gm.ui.fade(false, 0.6);
    note(gm, toast, 'gain');
    gm.flags['sloe.cut.' + (loud ? 'loud' : 'quiet')] = true;
    if (gm.flags['sloe.cut.loud'] && gm.flags['sloe.cut.quiet'] && !gm.flags['sloe.cut.both']) {
      gm.flags['sloe.cut.both'] = true;
      note(gm, 'Two haircuts in one drum, the same chair, the same scissors, the same 1.20. One where nobody asked you anything, one where everybody did. You find you cannot say which was the rest.');
    }
    persist(gm);
  };
  const ITEMS = [{ id: 'cut', name: 'A cut', price: 1.2, desc: 'Twenty minutes in the chair, at the drum\'s four kilowatt-hours an hour, and the cloth washed after.' },
    { id: 'trim', name: 'A trim', price: 0.6, desc: 'Ten minutes. Ears, neck, the front.' },
    { id: 'child', name: 'A child\'s cut', price: 0.6, desc: 'Children 0.60, on the board on the box seat.', when: () => false }];
  F.interact(s, cLx + bs * 0.3, 1.0, chairs[0], { radius: 1.1, prompt: () => (open() ? (loud ? 'Sit in the chair and be talked at' : 'Sit in the chair') : 'An empty chair'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [CUT_CLOSED[loud ? 'unsigned' : 'hushed']]); return; }
    const slate = has(gm, 'sloe-lent-slate');
    let pick = null;
    if (gm.ui) {
      const opts = loud ? [{ label: 'Talk', sub: 'it is expected', value: 'talk' }, { label: 'Say nothing', sub: 'he will talk for both of you', value: 'quiet' }]
        : PICTURES.map((p, i) => ({ label: 'Point at ' + p.label, value: i }));
      if (slate) opts.push({ label: 'Hold up your slate', sub: loud ? 'he will read it out' : 'the guest\'s way', value: 'slate' });
      gm.busy++; try { pick = await gm.ui.choose(loud ? who : { name: kname + ' (says nothing)', colour: who.colour }, loud ? '"Sit, sit. What are we doing. Tell me everything."' : 'The barber points at the chair, then at the pictures.', opts); } finally { gm.busy--; }
      if (pick === null || pick === undefined) return;
    }
    if (loud && pick !== 'slate') await say(gm, who, LOUD_TALK[(lot.seed + (gm.flags['sloe.barbered'] || 0)) % LOUD_TALK.length]);
    const it = await buy(gm, F, lot.name, loud ? 'WE TALK THE WHOLE TIME' : 'NO CONVERSATION', ITEMS, loud ? who : { name: kname, colour: who.colour }, W.band);
    if (!it) return;
    let toast;
    if (pick === 'slate') { toast = pickBy(lot.seed + (gm.flags['sloe.barbered'] || 0), 'held', loud ? LOUD_HELD : QUIET_HELD); custom(gm, 'A held slate'); }
    else if (loud) toast = LOUD_CUT[(lot.seed + (gm.flags['sloe.barbered'] || 0)) % LOUD_CUT.length] + (pick === 'quiet' ? ' You said nothing at all. He did not notice.' : '');
    else toast = PICTURES[pick] ? PICTURES[pick].toast + ' ' + QUIET_CUT[(lot.seed + pick) % QUIET_CUT.length] : QUIET_CUT[lot.seed % QUIET_CUT.length];
    gm.flags['sloe.barbered'] = (gm.flags['sloe.barbered'] || 0) + 1;
    await cutTime(gm, toast);
  } });
  F.interact(s, cLx + bs * 0.9, 1.5, chairs[Math.min(1, n - 1)] + 0.2, { radius: 1.1, kind: 'talk', priority: -0.1, prompt: () => (open() ? (loud ? 'Talk to ' + kname : 'Catch ' + kname + '\'s eye') : 'Nobody at the chairs'), onUse: async (gm) => {
    if (!open()) { await say(gm, lot.name, [CUT_CLOSED[loud ? 'unsigned' : 'hushed']]); return; }
    const k = Math.floor(hourOf(gm) * 2);
    if (loud) { await say(gm, who, LOUD_TALK[(lot.seed + k) % LOUD_TALK.length].slice(0, 2)); return; }
    sfx(gm, s, F, 'chalk', cLx, 1.0, chairs[0]);
    await say(gm, lot.name, [kname + ' looks up, wipes the slate by the mirror and writes on it: ' + QUIET_SLATES[(lot.seed + k) % QUIET_SLATES.length] + '. Then goes back to the scissors.']);
  } });
  F.interact(s, boardLx, 1.6, bq - 0.6, { radius: 1.1, priority: -0.2, prompt: loud ? 'Read the news, chalked' : 'Read the picture board', onUse: async (gm) => {
    if (loud) { const nw = LOUD_NEWS[(lot.seed >>> 3) % LOUD_NEWS.length]; await say(gm, lot.name, [nw.join(' · '), 'Under it, smaller: THE BARBER WILL ALSO TELL YOU ALL OF THIS.']); }
    else await say(gm, lot.name, ['Four pictures in birch frames, numbered, each a head from behind: ' + PICTURES.map((p) => p.label).join(' · ') + '.', pickBy(lot.seed, 'why', QUIET_WHY)]);
  } });
  F.interact(s, bs * (iw - 0.6), 1.0, bq0 + bL / 2, { radius: 1.2, priority: -0.1, prompt: loud ? 'Sit on the bench and listen' : 'Sit and wait', onUse: async (gm) => {
    if (loud) { sfx(gm, s, F, 'laugh', bxL, 1.2, bq0 + bL / 2, { vol: 0.6 }); await say(gm, { name: 'The bench', colour: '#d8b898' }, [pickBy(lot.seed + Math.floor(hourOf(gm) * 4), 'bench', BENCH), pickBy(lot.seed + Math.floor(hourOf(gm) * 4), 'bench2', BENCH)]); }
    else await say(gm, lot.name, ['You sit. Somebody along the bench is reading. Somebody has their eyes shut. The scissors go on. Nobody looks at you, and it is not unfriendly.', 'A slate on a cord hangs at each seat. One says, in a child\'s hand: I CAME WITH MY GRAN. SHE IS IN THE CHAIR.']);
  } });
  if (loud) F.interact(s, ewLx, 1.15, 1.05, { radius: 0.9, prompt: 'Take a twist of ear wool: free to children and guests', onUse: async (gm) => {
    custom(gm, 'Free wool');
    if (give(gm, 'sloe-ear-wool')) note(gm, 'A twist of vat-fibre wool. Free to children and guests; everyone else pays the tin, 0.02. The quiet blocks put a box like this on every loud door. So, it turns out, does the loud side.', 'gain');
    else await say(gm, lot.name, ['You have a twist already. The box says: ONE EACH. WE ARE LOUD, NOT GREEDY.']);
  } });

  s.zoneBox({ id: lot.id, place: loud ? 'sloe-barber' : 'sloe-haircut', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: lot.name, sub: info.name + ' · ' + (loud ? 'we talk the whole time' : 'no conversation'), ambience: loud ? 'arcade' : 'quiet', reverb: loud ? 'tile' : 'felt', cell: info.key });
  if (openNow) {
    if (loud) nearLoop({ s, P: F.L }, 'murmur', bs * (iw - 0.8), 1.3, bq0 + bL / 2, (h) => (within(h, hours) ? 0.55 : 0), { radius: 6 });
    s.every((dt, gm) => { if (Math.random() < dt * (loud ? 0.5 : 0.3)) sfx(gm, s, F, 'scissors', cLx, 1.3, chairs[Math.floor(Math.random() * n)], { vol: loud ? 0.35 : 0.5 });
      if (loud && Math.random() < dt * 0.04) sfx(gm, s, F, 'laugh', bxL, 1.2, bq0 + bL / 2, { vol: 0.5 });
      if (!loud && Math.random() < dt * 0.03) sfx(gm, s, F, 'chalk', cLx, 1.0, chairs[0], { vol: 0.35 }); });
  }
  M.done();
}

registerLot('shop.haircut', (s, lot, plan, game, tick) => buildCut(s, lot, plan, game, tick, false));
registerLot('shop.barber', (s, lot, plan, game, tick) => buildCut(s, lot, plan, game, tick, true));

export const place = { id: 'sloe-lots-shops-c', name: 'Sloe: the two haircuts', order: 2, always: true, build() {} };
