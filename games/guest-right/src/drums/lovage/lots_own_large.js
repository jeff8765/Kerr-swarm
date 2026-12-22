// Lovage's four large rooms (content/drums/lovage.md, section 5): the Noon Room, where a dull afternoon is let by the
// hour; the Keeping House; the Even Room, where nothing has a price; and the Showing Room, where a wedding stands a week.
import { drumLot, kays } from '../roomkit.js';
import { LV } from './lots_shops_kit.js';

const KEYS = { sign: [LV.green, LV.ivory, LV.gilt], frame: LV.green };

// ------------------------------------------------------------------------------------------------ special.noonroom
drumLot('special.noonroom', Object.assign({
  place: 'lovage-noonroom', title: 'The Noon Room', H: 6, hours: { any: [6, 23], shift: [0, 24] }, shut: 'The lamps are resting. So should you be.', works: false,
  floor: { any: ['terrazzo', LV.terrazzo], gilt: ['stone', '#d6ccb8'] }, wall: '#eef0e4', dado: LV.celadon, wood: '#b98d58', tints: [LV.celadon, LV.coral, LV.gilt, LV.sea, LV.ivory], K: 5600,
  glow: { sky: '#f2f6ff', ground: '#cfd8c0', power: 1.0 }, line: 'a seat an hour for 0.40', ambience: 'quiet',
}, KEYS), async (c) => {
  const { W, D, H, g } = c, rows = Math.max(3, Math.floor((D - 11) / 4.4)), cols = Math.floor((W - 9) / 2.5), seats = rows * cols, free = Math.max(9, seats - 12 - c.int(1, 0, 8));
  const lift = c.count('sat') ? 1 : 0;
  // the whole ceiling is lamp: opal panels in a painted grid
  const nx = Math.floor((W - 2) / 3), nz = Math.floor((D - 2) / 3), pw = (W - 2) / nx, pd = (D - 2) / nz;
  c.deco(() => { g.mat('diffuser', '#eef4ff', { emissive: c.open ? 3.4 : 0.15 }); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) c.box(1 + i * pw + 0.09, H - 0.12, 1 + j * pd + 0.09, 1 + (i + 1) * pw - 0.09, H - 0.08, 1 + (j + 1) * pd - 0.09, { faces: 'y' }); });
  c.struct(() => { g.mat('paint', '#dfe4d6'); for (let i = 0; i <= nx; i++) c.box(1 + i * pw - 0.09, H - 0.2, 1, 1 + i * pw + 0.09, H, D - 1); for (let j = 0; j <= nz; j++) c.box(1, H - 0.2, 1 + j * pd - 0.09, W - 1, H, 1 + j * pd + 0.09); });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) c.light({ kind: 'point', at: [W * (i + 0.5) / 4, H - 0.6, D * (j + 0.5) / 3], K: 5600, power: c.open ? 3.6 + lift : 0.3, range: 14 });
  await c.tick();
  // a planted edge on three sides, ivory boxes, fern to the shoulder
  c.trough(W / 2, D - 1.0, W - 3, 1.3, { mat: 'plaster', body: LV.lime, tall: 1.3, dense: 2.4, max: 90 }); c.trough(0.95, D * 0.55, 1.2, D * 0.7, { mat: 'plaster', body: LV.lime, tall: 1.1, dense: 2.4, max: 48 }); c.trough(W - 0.95, D * 0.55, 1.2, D * 0.7, { mat: 'plaster', body: LV.lime, tall: 1.1, dense: 2.4, max: 48 });
  await c.tick();
  const u0 = (W - (cols - 1) * 2.5) / 2, q0 = 7.6;
  for (let j = 0; j < rows; j++) { for (let i = 0; i < cols; i++) { const k = i + j * cols, u = u0 + i * 2.5, q = q0 + j * 4.4, x = (k * 7 + c.seed) % 9; c.lounger(u, q, Math.PI * (j % 2 ? 0 : 1), { wood: '#a9825a', tint: x < 3 ? c.st.tints[k % 5] : null, who: x === 0 ? 'sit' : x === 1 && k % 2 ? 'sleep' : null, tags: ['read'] });
    if (i % 2 === 0 && i < cols - 1) { c.prop('table', u + 1.25, 0, q, 0, { round: true, w: 0.42, h: 0.42, wood: '#b98d58' }, { noSpots: true }); c.det(() => { g.mat('glaze', c.st.tints[k % 5]); c.cyl(u + 1.2, 0.42, q, 0.036, 0.085, { segs: 9 }); if (k % 3 === 0) { g.mat('paper', '#f3ecd8'); c.box(u + 1.27, 0.42, q - 0.1, u + 1.42, 0.45, q + 0.1); } }); } } await c.tick(); }
  // the keeper's desk, the slate, and the rack of dark spectacles by the door
  const du = c.door + 4.4; c.counter(du, 3.2, 2.6, { body: LV.green, top: '#e4dcc8' }); c.staff('counter', du, 3.95, Math.PI, ['keeper']);
  c.stand(du + 2.7, 3.4, Math.PI, 'The Noon Room', ['A seat, an hour|0.40', 'Before eight|0.20', 'Free seats|' + free, 'Dark glasses|on the rack'], { w: 1.3, h: 1.0, say: ['A seat, an hour: 0.40. Half price before eight.', 'Free seats: ' + free + '.', 'Ten thousand lux, the same as a dull afternoon in the Hollow, and nobody\'s plot.'] });
  const ru = c.door - 3.2; c.furn(() => { g.mat('wood', '#a9825a'); c.box(ru - 0.6, 0, 1.2, ru + 0.6, 1.7, 1.28); for (let k = 0; k < 4; k++) c.box(ru - 0.56, 0.6 + k * 0.3, 1.28, ru + 0.56, 0.62 + k * 0.3, 1.42); g.mat('glaze', '#1c2224', { rough: -0.4 }); for (let k = 0; k < 4; k++) for (let i = 0; i < 5; i++) if ((k * 5 + i + c.seed) % 6) for (const e of [-0.035, 0.035]) c.box(ru - 0.44 + i * 0.22 + e - 0.028, 0.64 + k * 0.3, 1.4, ru - 0.44 + i * 0.22 + e + 0.028, 0.68 + k * 0.3, 1.415); }); c.solid(ru - 0.6, 0, 1.15, ru + 0.6, 1.7, 1.45);
  c.act(ru, 1.2, 1.9, 1.3, 'Try the dark spectacles', (gm) => c.tell(gm, 'The rack', ['The room goes the colour of tea.', 'A strap on one pair is mended with ribbon. Another says, in tiny ink, "his, but he shares".']));
  c.read(u0 + 2.5, 1.0, q0 - 1.3, 1.4, 'Look at the crossword', 'A man in spectacles', ['He has done all of it but one.', '"Seven letters. Goes up in the evening. I had LANTERN and it isn\'t."', 'It is. He has spelled it with two Rs.']);
  c.seat(u0, q0, 0.4, Math.PI, 'Take a seat, 0.40 an hour', (gm) => { const early = c.hour < 8, k = early ? 0.2 : 0.4; if (!c.pay(gm, k, 'An hour of noon')) { c.toast(gm, 'The keeper waves it away. "Sit. It\'s only light."'); } c.bump('sat'); c.sfx(gm, 'lamp-click', u0, 2, q0); c.toast(gm, 'Overcast light. Your clock thanks you.', 'gain'); });
  c.talk(du, 2.3, c.first, 'Sit anywhere it is empty. Turn your face up, that is all there is to it.', [
    ['Who comes?', ['"Most come after a night shift. They lie in it for an hour and then go home and sleep in the dark. It\'s the only way round I know."']],
    ['It feels like a luxury', ['"People think it\'s for the rich. The rich have doors."']],
    ['What does the light cost?', ['"A seat is four square metres. Forty watts on each. Call it sixteen hundredths of a kay for the hour."', '"The rest of the forty is rent and me."']],
  ]);
  c.ways([[[c.door, -0.6], [c.door, 5.2]], [[2.6, 5.2], [W - 2.6, 5.2]], [[2.6, 5.2], [2.6, D - 3]], [[W - 2.6, 5.2], [W - 2.6, D - 3]]], 1.3); c.pathed = true; c.loop('air', W / 2, 3, D / 2, { gain: 0.3 });
});

// ------------------------------------------------------------------------------------------------ special.keeping
const LODGED = [['Chair', 5.2, '1 owner and 3 before', 11], ['Standard lamp', 3.4, '2 owners', 6], ['Cradle', 6.8, '9 owners, all grown', 31], ['Sofa, blue', 41, 'the Marsh side', 2], ['Clock, wood', 7.5, 'a grandmother', 208]];
drumLot('special.keeping', Object.assign({
  place: 'lovage-keeping', title: 'The Keeping House', H: 7, hours: { any: [8, 20], shift: [6, 26] }, shut: 'Shut. Everything in here is where you left it.', floor: ['planks', '#a08056'], wall: '#d8cfb6', dado: LV.umber, dadoMat: 'panel', wood: '#8f6a42',
  tints: ['#8a6240', '#a8794f', '#c7a878', LV.green, LV.celadon, LV.coral, '#5d6f78'], K: 3000, glow: { sky: '#ffe6bc', ground: '#a08056', power: 0.42 }, line: '0.01 a kilo a week', ambience: 'quiet',
}, KEYS), async (c) => {
  const { W, D, g } = c, aisle = 4.1, u0 = 6.5, n = Math.max(3, Math.floor((W - u0 - 3) / aisle)), qa = 9.5, qb = D - 7.5, len = qb - qa;
  // racks two storeys high, a gangway of shelf at each, everything tagged
  for (let k = 0; k < n; k++) {
    const u = u0 + k * aisle;
    c.furn(() => { g.mat('wood', LV.umber); for (const s of [-0.62, 0.62]) for (let j = 0; j <= 5; j++) { const q = qa + len * j / 5; c.box(u + s - 0.05, 0, q - 0.05, u + s + 0.05, 5.2, q + 0.05); } g.mat('wood', '#a9825a'); for (const y of [0.18, 1.45, 2.75, 4.05]) c.box(u - 0.66, y, qa - 0.05, u + 0.66, y + 0.06, qb + 0.05); });
    c.solid(u - 0.68, 0, qa - 0.1, u + 0.68, 5.2, qb + 0.1);
    const R = c.r; for (const y of [0.24, 1.51, 2.81, 4.11]) { let q = qa + 0.5; while (q < qb - 0.5) { const t = R.i(0, 6), w = R.f(0.7, 1.3), tint = c.st.tints[R.i(0, 6)], hh = R.f(0.45, 0.95);
      if (t < 2) c.prop('chair', u + R.f(-0.2, 0.2), y, q, R.i(0, 3) * Math.PI / 2, { wood: tint, back: 'slat' }, { noCollide: true, noSpots: true });
      else c.det(() => { if (t === 2) { g.mat('weave', '#d8cbb0'); c.box(u - 0.5, y, q - w / 2, u + 0.5, y + hh, q + w / 2, { bevel: 0.08 }); } else if (t === 3) { g.mat('cast', '#b08a50'); c.cyl(u, y, q, 0.15, 0.03, { segs: 10 }); c.cyl(u, y, q, 0.015, 0.85, { segs: 6 }); g.mat('weave', tint); c.lathe(u, q, [[0.2, y + 0.78], [0.12, y + 1.05]], { segs: 10 }); } else { g.mat('wood', tint); c.box(u - 0.46, y, q - w / 2 + 0.05, u + 0.46, y + hh, q + w / 2 - 0.05, { bevel: 0.012 }); g.mat('cast', LV.brass); c.box(u - 0.47, y + hh * 0.5, q - 0.05, u - 0.455, y + hh * 0.6, q + 0.05); } });
      if (R.chance(0.6)) c.det(() => { g.mat('paper', '#efe3c4'); c.box(u - 0.675, y - 0.02, q - 0.05, u - 0.67, y + 0.1, q + 0.05); });
      q += w + 0.15; } await c.tick(); }
  }
  // the ladder on its rail, and it rolls
  const lu = u0 + aisle / 2 - 0.9 - 0.68, railY = 4.4; c.deco(() => { g.mat('cast', LV.brass, { rough: -0.2 }); c.tube([[u0 + 0.74, railY, qa], [u0 + 0.74, railY, qb]], 0.022, { segs: 6 }); });
  void lu; const L0 = qa + 1.2, L1 = qb - 1.2, lad = c.mover(u0 + 0.8, 0, L0, (M) => { M.mat('wood', '#c49a62'); for (const d of [-0.22, 0.22]) M.tube([[u0 + 1.55, 0.05, L0 + d], [u0 + 0.78, railY + 0.05, L0 + d]], 0.026, { segs: 5 }); for (let k = 1; k < 14; k++) { const f = k / 14; M.tube([[u0 + 1.55 - 0.77 * f, 0.05 + railY * f, L0 - 0.22], [u0 + 1.55 - 0.77 * f, 0.05 + railY * f, L0 + 0.22]], 0.017, { segs: 4 }); } }, { radius: 5 });
  let at = 0; c.does(u0 + 1.9, 1.3, L0, 1.6, 'Send the ladder along its rail', 'It rolls', 3.2, { sfx: 'door-slide', end: 'clunk', move: (f) => { const s = f * f * (3 - 2 * f), p = at ? 1 - s : s; if (lad) lad.to(u0 + 0.8, 0, L0 + (L1 - L0) * p); }, done: () => { at = at ? 0 : 1; } });
  c.act(u0 + 1.9, 1.3, L1, 1.6, 'Look along the aisle', (gm) => c.tell(gm, 'The aisle', ['Chairs, lamps, and four things under sheets. It smells of other people\'s front rooms.']));
  // the weighing floor and its beam
  const su = c.door + 4.2, sq = 4.6; c.furn(() => { g.mat('deckplate', '#8d918c'); c.box(su - 1.1, 0, sq - 0.9, su + 1.1, 0.06, sq + 0.9); g.mat('cast', LV.green); c.box(su - 0.09, 0.06, sq + 0.95, su + 0.09, 2.3, sq + 1.13); g.mat('paint', LV.ivory); c.box(su - 0.5, 1.3, sq + 0.93, su + 0.5, 1.9, sq + 0.95); }); c.solid(su - 0.2, 0, sq + 0.9, su + 0.2, 2.3, sq + 1.15);
  const beam = c.mover(su, 2.3, sq + 0.9, (M) => { M.mat('cast', LV.brass, { rough: -0.25 }); M.box(su - 1.1, 2.27, sq + 0.88, su + 1.1, 2.33, sq + 0.92); M.cyl(su - 0.95, 2.0, sq + 0.9, 0.09, 0.26, { segs: 12 }); M.cyl(su + 0.5, 2.1, sq + 0.9, 0.06, 0.16, { segs: 12 }); }, { radius: 1.4 });
  c.prop('chair', su, 0.06, sq, Math.PI, { wood: '#a8794f', back: 'slat' }, { noSpots: true, noCollide: true });
  c.does(su, 1.0, sq - 0.6, 1.5, 'Weigh the chair', 'The beam finds its level', 2.6, { sfx: 'clunk', move: (f) => { if (beam) beam.spin('q', 0.16 * Math.cos(f * 14) * (1 - f)); }, done: (gm) => c.tell(gm, 'The beam scale', ['5.2 kilos.', 'New, this would cost about 25 kays a kilo. You are standing beside 4,000 kays of other people\'s chairs.']) });
  c.sign({ kind: 'label', text: '25 kays a kilo, new' }, su, 1.75, sq + 0.925, [0, -1], { w: 0.9, h: 0.12 });
  // counter, ledger, rules
  const cu = W - 6, cq = 4.6; c.counter(cu, cq, 3.4, { body: LV.green, top: '#a9825a' }); c.staff('counter', cu - 0.5, cq + 0.75, Math.PI, ['keeper']); c.things(cu - 1.2, cu + 0.2, 0.95, cq, 2, (u, k) => { g.mat('leather', k ? LV.umber : LV.green); c.box(u - 0.24, 0.95, cq - 0.17, u + 0.24, 1.02, cq + 0.17, { bevel: 0.01 }); });
  c.board('far', 4.6, 2.1, 3.2, 1.6, 'The house rules', ['Lent against|half the new price', 'Back within|the booking year', 'Keeping|0.01 a kilo a week', 'Nothing else|on top'], { prompt: 'Read the rule board', say: ['Lent against: half the new price.', 'Back within the booking year.', 'Keeping: 0.01 a kilo a week. Nothing else on top.'] });
  LODGED.slice(0, 4).forEach((x, k) => c.read(u0 + k % n * aisle - 1.1, 1.3, qa + 2 + k * 1.7, 1.2, 'Read a tag', 'A tag', [x[0] + ', ' + x[1] + ' kg, ' + x[2] + '. Lodged ' + x[3] + ' weeks. Keeping ' + kays(x[1] * 0.01) + ' a week.', x[1] > 40 ? 'Under it, in pencil: "Until the new one has been looked at."' : 'The knot is the house\'s own, and has not been undone.']));
  // the back corner: things that wait, and the clock that is visited
  const ku = W - 4, kq = D - 3; c.rug(ku, kq, 3.4, 3); c.sofa(ku - 2.6, D - 1.2, Math.PI, 1.9, { tint: '#4a6f94', empty: true }); c.armchair(ku + 1.8, kq, -Math.PI / 2, { tint: LV.coral, empty: true });
  c.furn(() => { g.mat('wood', '#6e4a2c'); c.box(ku - 0.3, 0, D - 0.75, ku + 0.3, 2.1, D - 0.3, { bevel: 0.02 }); g.mat('paper', '#f4ecd6'); c.box(ku - 0.2, 1.55, D - 0.765, ku + 0.2, 1.95, D - 0.75); g.mat('plain', '#1f2628'); c.box(ku - 0.008, 1.74, D - 0.775, ku + 0.008, 1.9, D - 0.765); c.box(ku - 0.008, 1.74, D - 0.775, ku + 0.11, 1.756, D - 0.765); }); c.solid(ku - 0.3, 0, D - 0.75, ku + 0.3, 2.1, D - 0.3);
  if (c.open) c.spot('stand', ku, 0, D - 1.8, 0, ['visiting']);
  c.read(ku, 1.4, D - 1.6, 1.2, 'Look at the clock', 'A grandmother\'s clock', ['It is wound every Tuesday by a man who lives two decks up and has no wall long enough.', '"I pay ' + kays(0.08) + ' a week," he says. "She charged me more than that in biscuits."']);
  if (c.open) { c.sofa(su - 3.2, 7.2, Math.PI, 1.9, { tint: LV.sea }); c.spot('chat', su - 4.0, 0, 5.9, 0.4, ['family']); c.spot('chat', su - 2.6, 0, 5.8, -0.4, ['family']); c.read(su - 3.2, 1.2, 5.6, 1.2, 'Listen to the family', 'A family', ['"It\'s only till the new one\'s been looked at."', '"We have said that about this sofa since your brother\'s wedding."']); }
  c.lights('lantern', 3, 3, { power: 2.4, drop: 1.4, range: 13 });
  c.talk(cu, cq - 0.9, c.first, 'In, out, or visiting?', [['Who comes here?', (gm) => { return c.tell(gm, c.first, ['"People think this is where you come when you\'re short. It\'s where you come when you\'re careful."']); }], ['How does the loan work?', ['"A chair at five kilos is a hundred and twenty five kays, new. You have sixty two of it today and I have a chair."', '"Bring it back in the year and the chair goes home. No interest. That isn\'t allowed, and we wouldn\'t."']], ['And if they never come back?', ['"Then it goes to the Lots Hall and the difference goes to them. I have done it four times. I remember the chairs."']]]);
  c.ways([[[c.door, -0.6], [c.door, 7.6]], [[2.5, 7.6], [W - 2.5, 7.6]], [[u0 + aisle / 2, 7.6], [u0 + aisle / 2, D - 5]], [[u0 + aisle / 2, D - 5], [W - 3, D - 5]], [[W - 2.5, 7.6], [W - 2.5, D - 5]]], 1.2); c.pathed = true;
});

// ------------------------------------------------------------------------------------------------ special.evenroom
drumLot('special.evenroom', Object.assign({
  place: 'lovage-evenroom', title: 'The Even Room', H: 4, hours: [8, 22], shut: 'Leave it by the door. Somebody will need it.', floor: { any: ['terrazzo', LV.terrazzo], dims: ['rush', '#b69a66'] }, wall: LV.lime, dado: LV.celadon, wood: '#b98d58', K: { any: 3400, dims: 2800 },
  tints: [LV.coral, LV.celadon, LV.gilt, LV.cobalt, LV.rose, LV.sea, '#8a6240'], line: 'nothing here is for sale',
}, KEYS), async (c) => {
  const { W, D, g } = c, took = c.count('took');
  const bays = [['back', 1.0, W * 0.32, 'jars', 'Pots and lids'], ['back', W * 0.36, W * 0.64, 'cloth', 'Clothes'], ['back', W * 0.68, W - 1.0, 'books', 'Books'], ['near', D * 0.3, D * 0.62, 'boxes', 'Tools'], ['near', D * 0.67, D - 1.2, 'shoes', 'Shoes, any size'], ['far', D * 0.3, D - 1.2, ['cloth', 'boxes', 'jars', 'shoes'], 'Children']];
  for (const b of bays) { c.shelves(b[0], b[1], b[2], { fill: b[3], rows: 4, h: 1.95, d: 0.42 }); const F = c.wall(b[0]), t = (b[1] + b[2]) / 2, p = F.pt(t, 0.03); c.sign({ kind: 'label', text: b[4] }, p[0], 2.3, p[1], F.out, { w: 1.7, h: 0.24, glow: 0.2 }); c.staff('browse', ...F.pt(t, 1.15), F.a + Math.PI, ['browse']); await c.tick(); }
  // the long table for what has just been brought
  const tu = W / 2, tq = D * 0.55; c.furn(() => { g.mat('weave', LV.ivory); c.box(tu - 3.1, 0.75, tq - 0.55, tu + 3.1, 0.756, tq + 0.55); }); c.table(tu, tq, 6, 1.0, { seats: 0 });
  const THINGS = ['cup', 'bowl', 'crock', 'cup', 'bowl', 'crock', 'cup']; THINGS.forEach((n, k) => c.prop(n, tu - 2.6 + k * 0.42, 0.756, tq + (k % 2 ? 0.2 : -0.22), k, { glaze: c.st.tints[k], lid: c.st.tints[(k + 3) % 7] }, { noCollide: true })); c.stack(tu + 0.9, 0.756, tq, 5); c.stack(tu + 1.5, 0.756, tq - 0.1, 3, { mat: 'leather', w: 0.2, d: 0.26 });
  c.det(() => { g.mat('cast', '#b4703e', { rough: -0.2 }); c.lathe(tu + 2.2, tq, [[0, 0.756], [0.13, 0.756], [0.15, 0.82], [0.1, 0.96], [0.03, 1.0], [0, 1.0]], { segs: 14 }); c.tube([[tu + 2.33, 0.84, tq], [tu + 2.45, 0.95, tq]], 0.014, { segs: 5 }); c.tube([[tu + 2.1, 0.97, tq], [tu + 2.12, 1.1, tq], [tu + 2.28, 1.1, tq], [tu + 2.3, 0.97, tq]], 0.009, { segs: 5 }); });
  // the door: a scale marked twice over, the sign, the slate of wants
  const su = c.door + 3.4, sq = 2.4; c.scale(su, sq, Math.PI, { tint: LV.green });
  c.does(su, 1.1, sq - 0.9, 1.3, 'Weigh a kettle', 'The needle settles', 1.6, { sfx: 'clunk', done: (gm) => c.tell(gm, 'The scale', ['1.2 kg. New, 30 kays. Here, a kettle.', 'The dial is marked in kilos on the outside and kays on the inside, twenty five to one.']) });
  c.stand(c.door - 3.2, 2.6, Math.PI, 'The Even Room', ['Nothing here is for sale.', 'Take what you need.', 'Leave what you don\'t.'], { kind: 'notice', w: 1.4, h: 1.0, prompt: 'Read the sign', say: ['Nothing here is for sale. Take what you need. Leave what you don\'t.'] });
  c.stand(W - 4.2, 2.8, Math.PI, 'Wanted', ['A ladle that doesn\'t bend', 'A child\'s coat, size seven', 'Somebody who can fix a lamp'], { w: 1.3, h: 1.0, prompt: 'Read the wanted slate', say: ['Wanted: a ladle that doesn\'t bend. A child\'s coat, size seven. Somebody who can fix a lamp.', 'The last line has a tick beside it, and under the tick, "and he stayed to supper".'] });
  const gone = c.mover(tu - 2.6, 0.756, tq + 0.42, (M) => { M.mat('glaze', LV.coral); M.cyl(tu - 2.6, 0.756, tq + 0.42, 0.045, 0.1, { segs: 12 }); M.mat('cast', LV.gilt); M.tube([[tu - 2.645, 0.79, tq + 0.42], [tu - 2.63, 0.84, tq + 0.375], [tu - 2.6, 0.85, tq + 0.373]], 0.004, { segs: 4 }); }, { hidden: !!took, radius: 0.3 });
  c.act(tu - 2.6, 1.0, tq - 0.95, 1.4, () => (c.count('took') > c.count('left') ? 'Leave something for the room' : 'Take the mended cup'), (gm) => { if (c.count('took') > c.count('left')) { c.bump('left'); if (gone) gone.hide(false); c.sfx(gm, 'cup', tu, 1, tq); return c.tell(gm, 'The table', ['You leave a thing of yours where the cup was.', 'The slate is rubbed clean with a sleeve. "Even," says somebody, to nobody.']); } c.bump('took'); if (gone) gone.hide(true); c.sfx(gm, 'cup', tu, 1, tq); return c.tell(gm, 'The table', ['A small red cup, its crack filled with gold paint.', 'Owed to the room: one thing, when you have one.']); });
  if (c.open) { c.spot('chat', tu + 2.4, 0, tq - 1.1, -0.5, ['swap']); c.spot('chat', tu + 1.4, 0, tq - 1.2, 0.5, ['swap']); c.read(tu + 1.9, 1.2, tq - 1.9, 1.2, 'Listen to the two at the table', 'Two neighbours', ['One has a kettle. One has a lamp. They change over.', '"I feel bad," says the one with the lamp.', '"So do I," says the one with the kettle, who does not look it.']); }
  c.bench(2.6, D * 0.48, Math.PI / 2, 1.5, { tags: ['shoes'] }); c.rug(W - 3.6, D * 0.65, 2.6, 2.2); c.prop('stool', W - 3.6, 0, D * 0.65, 0, { h: 0.3, wood: LV.coral }, { noSpots: true });
  c.counter(W * 0.62, D * 0.26, 1.8, { body: LV.celadon }); c.staff('counter', W * 0.62, D * 0.26 + 0.7, Math.PI, ['volunteer']);
  c.lights('globe', 3, 2, { power: 1.7, range: 10 });
  c.talk(W * 0.62, D * 0.26 - 0.9, c.first, 'Bringing, taking, or warming your hands?', [['Whose idea was it?', ['"The Low decks\'. People here couldn\'t win a lot, so they stopped having one."', '"There\'s a table on Farthing Walk that started it, if you ask Farthing Walk."']], ['What if somebody takes everything?', ['"One did. Four chairs in a week. Turned out they had four grandparents arriving."', '"They brought back six."']], ['Why weigh things?', ['"So you can see what you\'ve been given. Twenty five kays a kilo, new. An even swap saves both sides of it."']]]);
  c.ways([[[c.door, -0.6], [c.door, D * 0.38]], [[2.2, D * 0.38], [W - 2.2, D * 0.38]], [[2.2, D * 0.38], [2.2, D - 2.2]], [[W - 2.2, D * 0.38], [W - 2.2, D - 2.2]], [[2.2, D - 2.2], [W - 2.2, D - 2.2]]], 1.1); c.pathed = true;
});

// ------------------------------------------------------------------------------------------------ special.showing
const SIDES = ['Achterberg', 'Vass', 'Okonjo', 'Paget', 'Oyelaran', 'Marsh'];
drumLot('special.showing', Object.assign({
  place: 'lovage-showing', title: 'The Showing Room', H: 4, hours: [10, 21], shut: 'Shut. The sofa is resting.', floor: { any: ['terrazzo', '#e3dccb'], gilt: ['carpet', '#7a4a3a'] }, wall: LV.ivory, dado: LV.celadon, dadoMat: 'panel', wood: '#b98d58', K: 3200, tints: [LV.rose, LV.celadon, LV.gilt, LV.cobalt, LV.coral, LV.violet],
  line: 'a wedding, for one week',
}, KEYS), async (c) => {
  const { W, D, H, g } = c, A = c.pick(1, SIDES), B = SIDES[(SIDES.indexOf(A) + 1 + c.int(2, 0, 4)) % 6], mu = W / 2, mq = D * 0.56, n = 18 + c.int(3, 0, 8), col = c.pick(5, [LV.rose, LV.sea, '#c96a3c', LV.violet]);
  // the sofa, on its dais, under its own lamps, behind its rope
  c.dais(mu - 2.6, mq - 1.8, mu + 2.6, mq + 1.8, 0.16, { mat: 'carpet', tint: LV.green });
  c.furn(() => c.at(mu, 0.16, mq, Math.PI, () => { g.mat('wood', '#a5713f'); for (const x of [-1, 1]) for (const z of [-0.36, 0.36]) g.cyl(x * 0.98, 0, z, 0.035, 0.16, { segs: 8 }); g.mat('felt', col); g.box(-1.1, 0.16, -0.46, 1.1, 0.36, 0.46, { bevel: 0.05 }); g.box(-1.1, 0.16, -0.5, 1.1, 0.92, -0.24, { bevel: 0.09 }); for (const x of [-1, 1]) g.box(x > 0 ? 0.92 : -1.1, 0.16, -0.46, x > 0 ? 1.1 : -0.92, 0.66, 0.46, { bevel: 0.07 }); g.mat('felt', c.mix(col, '#ffffff', 0.12)); for (let k = 0; k < 3; k++) g.box(-0.91 + k * 0.61, 0.35, -0.24, -0.31 + k * 0.61, 0.52, 0.47, { bevel: 0.06 }); g.mat('knit', LV.gilt); g.box(-0.8, 0.52, -0.22, -0.42, 0.86, -0.08, { bevel: 0.06 }); g.box(0.42, 0.52, -0.22, 0.8, 0.86, -0.08, { bevel: 0.06 }); }));
  c.solid(mu - 1.1, 0.16, mq - 0.5, mu + 1.1, 1.0, mq + 0.5);
  c.furn(() => { const P = [[-3, -2.2], [-1, -2.2], [1, -2.2], [3, -2.2], [3, 0], [3, 2.2], [-3, 2.2], [-3, 0]]; g.mat('cast', LV.brass, { rough: -0.25 }); for (const p of P) { c.cyl(mu + p[0], 0, mq + p[1], 0.14, 0.03, { segs: 12 }); c.cyl(mu + p[0], 0, mq + p[1], 0.022, 0.92, { segs: 8 }); c.ball(mu + p[0], 0.95, mq + p[1], 0.04); } g.mat('weave', LV.green); for (let k = 0; k < 8; k++) { const a = P[k], b = P[(k + 1) % 8]; if (k === 1) continue; c.tube([0, 0.25, 0.5, 0.75, 1].map((f) => [mu + a[0] + (b[0] - a[0]) * f, 0.86 - 0.16 * Math.sin(Math.PI * f), mq + a[1] + (b[1] - a[1]) * f]), 0.02, { segs: 6 }); } });
  for (const s of [-1, 1]) c.lamp('spot', mu + s * 2.2, H - 0.05, mq - 2.4, { dir: [-s * 0.5, -1, 0.6], cone: [40, 24], K: 3000, power: c.open ? 1.6 : 0.1 });
  await c.tick();
  // round it, plinths and their cards
  const GIFTS = [['A set of nine bowls', 'From the hall. Eight, and one for whoever comes.'], ['A lamp, much mended', 'From an aunt. "It has never once been the lamp\'s fault."'], ['The old chair, remade', '4 kg. Back from the dresser, with his grandfather\'s initials left where they were.'], ['A quilt', 'Eleven neighbours, eleven squares, one of them upside down.'], ['A kettle', '1.2 kg, new. From the ' + B + ' side.'], ['A key', 'To next door. From next door.']];
  const at = [[2.8, D * 0.36], [2.8, D * 0.62], [2.8, D * 0.86], [W - 2.8, D * 0.36], [W - 2.8, D * 0.62], [W - 2.8, D * 0.86]];
  at.forEach((p, k) => {
    c.plinth(p[0], p[1], 0.8, 0.8); const y = 0.8;
    c.det(() => { if (k === 0) { for (let j = 0; j < 9; j++) { g.mat('glaze', c.st.tints[j % 6]); c.cyl(p[0] - 0.2 + (j % 3) * 0.2, y + Math.floor(j / 3) * 0.055, p[1] - 0.1 + (j % 2) * 0.12, 0.06, 0.06, { r1: 0.085, segs: 12 }); } } else if (k === 1) { g.mat('cast', LV.brass); c.cyl(p[0], y, p[1], 0.11, 0.03, { segs: 12 }); c.cyl(p[0], y, p[1], 0.015, 0.4, { segs: 6 }); g.mat('weave', LV.gilt, { emissive: 0.5 }); c.lathe(p[0], p[1], [[0.2, y + 0.3], [0.1, y + 0.52]], { segs: 14 }); } else if (k === 3) { for (let j = 0; j < 4; j++) { g.mat('knit', c.st.tints[j]); c.box(p[0] - 0.32, y + j * 0.07, p[1] - 0.26, p[0] + 0.32, y + j * 0.07 + 0.065, p[1] + 0.26, { bevel: 0.025 }); } } else if (k === 4) { g.mat('cast', '#b4703e', { rough: -0.3 }); c.lathe(p[0], p[1], [[0, y], [0.13, y], [0.16, y + 0.07], [0.1, y + 0.22], [0.02, y + 0.26], [0, y + 0.26]], { segs: 14 }); c.tube([[p[0] + 0.14, y + 0.1, p[1]], [p[0] + 0.26, y + 0.21, p[1]]], 0.015, { segs: 5 }); } else if (k === 5) { g.mat('felt', LV.green); c.box(p[0] - 0.18, y, p[1] - 0.18, p[0] + 0.18, y + 0.06, p[1] + 0.18, { bevel: 0.025 }); g.mat('cast', LV.brass); c.box(p[0] - 0.08, y + 0.06, p[1] - 0.01, p[0] + 0.05, y + 0.072, p[1] + 0.01); c.cyl(p[0] + 0.07, y + 0.06, p[1], 0.03, 0.012, { segs: 10 }); } });
    if (k === 2) c.prop('chair', p[0], y, p[1], k < 3 ? Math.PI / 2 : -Math.PI / 2, { wood: '#8a5a34', back: 'slat' }, { noCollide: true, noSpots: true });
    const s = k < 3 ? 1 : -1; c.sign({ kind: 'label', text: GIFTS[k][0] }, p[0] + s * 0.405, 0.62, p[1], [s, 0], { w: 0.66, h: 0.13 }); c.read(p[0] + s * 0.9, 1.0, p[1], 1.1, 'Read the card', GIFTS[k][0], [GIFTS[k][1]]);
  });
  const mean = Math.round(1000 / n * 10) / 10;
  c.read(mu, 0.9, mq - 2.5, 1.5, 'Read the sofa\'s card', 'The sofa', ['New. 40 kg. From the ' + A + ' side, ' + n + ' of us, a year of saving.', 'A thousand kays, near enough. ' + mean + ' each.']);
  c.board('back', mu, 1.95, 3.6, 1.5, 'Hours in the Hollow', ['Six lake plots, last noon|the ' + B + ' side', 'A lamp square, a Friday|the choir', 'One hour, any|her teacher', 'Bid jointly|all of these'], { frame: LV.gilt, prompt: 'Read the Hollow slips', say: ['Six lake plots, last noon, from the ' + B + ' side. Bid jointly.', 'One hour, any, from her teacher, who has written "do not spend it marking".'] });
  // the visitors' book
  const bu = c.door + 3.4, bq = 3.0; c.furn(() => c.at(bu, 0, bq, Math.PI, () => { g.mat('wood', '#8a5a34'); g.box(-0.05, 0, -0.05, 0.05, 1.0, 0.05); g.box(-0.25, 0, -0.2, 0.25, 0.05, 0.2); g.quad([-0.34, 1.0, 0.2], [0.34, 1.0, 0.2], [0.34, 1.16, -0.2], [-0.34, 1.16, -0.2], { double: true }); g.mat('paper', '#f6efdc'); for (const x of [-1, 1]) g.quad([x < 0 ? -0.29 : 0.01, 1.03, 0.15], [x < 0 ? -0.01 : 0.29, 1.03, 0.15], [x < 0 ? -0.01 : 0.29, 1.165, -0.16], [x < 0 ? -0.29 : 0.01, 1.165, -0.16], { double: true }); })); c.solid(bu - 0.3, 0, bq - 0.2, bu + 0.3, 1.1, bq + 0.2);
  c.act(bu, 1.2, bq - 0.7, 1.2, 'Read the visitors\' book', async (gm) => { await c.tell(gm, 'The visitors\' book', ['"Lovely sofa. Ours was from 1,900 years ago and you can tell."', '"Is it comfortable. Somebody should sit on it."', '"It is lovely. (So was the last one.)"']); const p = await c.choose(gm, 'The pencil is on a string', 'Write something?', [{ label: '"It is lovely."', value: 1 }, { label: '"I have come a long way and it was worth it."', value: 2 }, { label: 'Leave it', value: 0 }]); if (p) { c.bump('signed'); c.sfx(gm, 'paper', bu, 1.1, bq); c.custom(gm, 'Lovely'); c.toast(gm, 'The cousin reads it upside down and stands a little taller.', 'gain'); } });
  c.staff('stand', c.door + 1.9, 4.6, -0.6, ['cousin']); if (c.open) { c.spot('chat', mu - 1.2, 0, mq - 3.2, 0.3, ['aunt']); c.spot('chat', mu - 0.2, 0, mq - 3.3, -0.2, ['visitor']); c.spot('browse', 4.0, 0, D * 0.62, -Math.PI / 2, ['visitor']); c.spot('browse', W - 4.0, 0, D * 0.36, Math.PI / 2, ['visitor']); if (c.hour > 18 && c.day % 7 === 2) { c.spot('sit', mu - 0.4, 0.68, mq - 0.1, Math.PI, ['couple']); c.spot('sit', mu + 0.4, 0.68, mq - 0.1, Math.PI, ['couple']); } c.read(mu - 0.7, 1.4, mq - 3.5, 1.2, 'Listen to the aunt', 'An aunt', ['"Now that is a proper stitch. You run your eye along it. Not your hand."', '"My eye," says the visitor.', '"There you are, then."']); }
  c.bench(W * 0.3, 1.1, 0, 1.6); c.plant(W * 0.66, 1.1, { size: 1.5 }); c.plant(1.0, D - 1.0, { size: 1.5 }); c.plant(W - 1, D - 1, { size: 1.5 }); c.lights('globe', 2, 2, { power: 1.3, range: 11 });
  c.talk(c.door + 1.9, 4.0, 'the cousin', 'Come in, come in. Wipe your feet, not on that.', [['What do I do?', ['"You walk round, you read the cards, you say it\'s lovely. That\'s the whole of it."', '"It is lovely."']], ['Who paid for the sofa?', ['"' + n + ' of us, for a year. ' + mean + ' each. I gave up buns on the walk home."', '"I miss the walk home more, to be honest."']], ['And after the week?', ['"They take it home and nobody is allowed to look at it like this again."', '"We come to supper and sit on it."']]]);
  c.ways([[[c.door, -0.6], [c.door, D * 0.24]], [[4.4, D * 0.24], [W - 4.4, D * 0.24]], [[4.4, D * 0.24], [4.4, D - 1.8]], [[W - 4.4, D * 0.24], [W - 4.4, D - 1.8]], [[4.4, D - 1.8], [W - 4.4, D - 1.8]]], 1.1); c.pathed = true;
});

export const place = { id: 'lovage-lots-own-large', name: 'Lovage: the Noon Room, the Keeping House, the Even Room and the Showing Room', order: 4, always: true, build() {} };
