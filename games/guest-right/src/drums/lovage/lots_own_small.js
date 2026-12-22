// Lovage's Duty Room and Licensed Cellar (content/drums/lovage.md, section 5): where spirit is tested for nothing and
// nobody is asked where it came from, and the one shop where it may be bought.
import { drumLot, kays } from '../roomkit.js';
import { LV } from './lots_shops_kit.js';

const FL = { any: ['terrazzo', LV.terrazzo], shift: ['deckplate', '#8a8f8c'], dims: ['planks', '#8b6a48'], gilt: ['carpet', '#6d3a30'] };
const GLASSES = ['#8fae8c', '#b9cdb4', '#d8d2a8', '#7f5a34', '#a9c4c9'];

// ------------------------------------------------------------------------------------------------ room.duty
drumLot('room.duty', {
  place: 'lovage-duty', title: 'The Duty Room', hours: { any: [9, 21], shift: [0, 24] }, shut: 'Shut. If you are not sure of a bottle, do not open it. Bring it at nine.',
  floor: { any: ['tile', '#d8d6c8'], dims: ['tile', '#c4b498'] }, wall: LV.ivory, wallMat: 'tile', dado: { any: LV.celadon, shift: '#4a6a7a', dims: LV.umber }, dadoMat: 'tile', frame: LV.green, wood: LV.umber, tints: GLASSES,
  K: { any: 3900, dims: 2900 }, line: { any: 'spirit tested free', shift: 'spirit tested free, all hours' }, reverb: 'tile', sign: [LV.green, LV.ivory, LV.gilt],
}, async (c) => {
  const { W, D, g } = c, cu = W * 0.56, cq = D - 2.6, cw = Math.min(3.4, W - 3.6), tested = 380 + c.int(1, 0, 90), red = c.int(2, 1, 5);
  c.counter(cu, cq, cw, { body: LV.green, top: '#c9cfc8' });
  // the notice, large, on the far wall, lit on its own
  c.board('far', D * 0.45, 1.75, Math.min(3.6, D * 0.42), 1.5, 'METHANOL KILLS', ['It looks like gin. It smells like gin.', 'Four people died of it last year.', 'Bring the bottle here first.', 'Nobody will ask where you got it.'], { kind: 'notice', frame: LV.vermilion, prompt: 'Read the notice' });
  c.board('back', cu, 2.0, 2.2, 0.8, 'Tested this week', ['bottles|' + tested, 'green|' + (tested - red), 'red|' + red, 'asked who|0'], {});
  // the tester: a glass column on a brass foot between two lamps, one green and one red
  const tu = cu - cw * 0.22, lampAt = (k) => tu + (k ? 0.16 : -0.16);
  c.det(() => {
    g.mat('cast', LV.brass, { rough: -0.3 }); c.box(tu - 0.24, 0.95, cq - 0.12, tu + 0.24, 0.99, cq + 0.12, { bevel: 0.01 }); for (const k of [0, 1]) c.cyl(lampAt(k), 0.99, cq, 0.035, 0.1, { segs: 10 });
    c.tube([[tu - 0.06, 0.99, cq + 0.04], [tu - 0.06, 1.42, cq + 0.04], [tu + 0.06, 1.42, cq + 0.04], [tu + 0.06, 0.99, cq + 0.04]], 0.008, { segs: 5 });
    g.mat('glaze', '#dbe8e2', { rough: -0.45 }); c.cyl(tu, 0.99, cq, 0.035, 0.36, { segs: 12 });
    for (let k = 0; k < 7; k++) { g.mat('glaze', '#e8eee6', { rough: -0.4 }); c.cyl(cu + cw * 0.12 + k * 0.09, 0.95, cq - 0.1 + (k % 2) * 0.12, 0.028, 0.07, { segs: 8 }); }
    // a crate of bottles handed in and not collected, each with its slip
    for (let k = 0; k < 5; k++) { g.mat('glaze', GLASSES[k], { rough: -0.35 }); c.cyl(cu + cw * 0.4, 0.95, cq - 0.18 + k * 0.09, 0.036, 0.22, { segs: 8 }); }
  });
  const bulb = (k, col) => c.mover(lampAt(k), 1.12, cq, (H) => { H.mat('diffuser', col, { emissive: 5 }); H.ball(lampAt(k), 1.12, cq, 0.045); }, { hidden: true, radius: 0.3 });
  const dull = (k, col) => c.mover(lampAt(k), 1.12, cq, (H) => { H.mat('glaze', col); H.ball(lampAt(k), 1.12, cq, 0.043); }, { radius: 0.3 });
  dull(0, '#3e6a48'); dull(1, '#7a3a30'); const GR = bulb(0, '#58e88a'), RD = bulb(1, '#ff5a3c');
  // the stamped bottles waiting for the people who brought them; the empties; a sink for the red ones
  c.shelves('back', 0.7, Math.min(cu - 1.3, W * 0.36) + 0.4, { fill: 'bottles', rows: 5, tints: GLASSES, wood: LV.umber });
  c.shelves('near', D * 0.55, D - 0.5, { fill: ['boxes', 'bottles', 'ledgers'], rows: 4, tints: [LV.umber, LV.green, LV.celadon, LV.ivory], wood: LV.umber });
  const su = W - 1.0;
  c.furn(() => { g.mat('glaze', '#e9ece4', { rough: -0.3 }); c.box(su - 0.45, 0.62, D - 0.75, su + 0.45, 0.9, D - 0.22, { bevel: 0.03 }); g.mat('plain', '#4a5652'); c.box(su - 0.37, 0.9, D - 0.69, su + 0.37, 0.902, D - 0.28); g.mat('cast', LV.brass); c.tube([[su, 1.1, D - 0.22], [su, 1.28, D - 0.3], [su, 1.26, D - 0.44], [su, 1.18, D - 0.46]], 0.016, { segs: 6 }); g.mat('paint', LV.green); c.box(su - 0.4, 0, D - 0.68, su + 0.4, 0.62, D - 0.24); });
  c.solid(su - 0.45, 0, D - 0.75, su + 0.45, 0.9, D - 0.2);
  { const p = c.wall('back').pt(su, 0.02); c.sign({ kind: 'label', text: 'Red ones go down here. Water after.' }, p[0], 1.6, p[1], [0, -1], { w: 0.8, h: 0.12 }); }
  c.bench(c.door + 2.9, 0.75, 0, 1.5, { tags: ['waiting'] }); c.plant(W - 0.6, 0.8);
  c.lights('globe', 2, 1, { power: 1.1 }); c.lamp('spot', cu, c.H - 0.05, cq - 0.9, { dir: [0, -1, 0.35], cone: [38, 22], K: 4000, power: c.open ? 0.8 : 0.1 });
  c.staff('counter', cu, cq + 0.75, Math.PI, ['clerk']); c.staff('queue', cu - 0.5, cq - 0.95, 0, ['innocent']);
  c.path([[c.door, -0.6], [c.door, 1.4], [cu, cq - 1.3]], 1.1); c.pathed = true;

  const run = c.runner(), R3 = [['Green.', '"It\'s gin. Badly made gin, but gin."'], ['Green.', '"Plum, I think. Or it was near a plum once. Drink it slowly."'], ['Green.', '"Sorrel\'s. You can tell by the label being true."']];
  c.act(tu, 1.2, cq - 0.5, 1.3, () => (!c.open ? 'The tester, under its cloth' : run.busy ? 'The spirit climbs the glass' : 'Watch a test'), (gm) => {
    if (!c.open) return c.tell(gm, c.title, [c.shutLine]);
    if (run.busy) return null;
    const n = c.bump('tests'), bad = n % 5 === 3, L = bad ? RD : GR; GR.hide(true); RD.hide(true); c.sfx(gm, 'pour', tu, 1.1, cq);
    run.go(2.6, (f) => { if (L) L.hide(f < 0.55 || (f < 0.9 && Math.floor(f * 22) % 2 === 0)); }, () => {
      c.sfx(gm, bad ? 'clunk' : 'bell', tu, 1.1, cq); if (bad) c.found(gm, 'spirit-tax');
      c.tell(gm, c.first, bad ? ['Red.', 'The clerk takes the bottle by the neck, walks it to the sink and pours all of it away with the tap running.', '"Whoever brought that in has just had a very good day. They are allowed not to know it yet."'] : R3[n % 3]);
    }); return null;
  });
  c.talk(cu + 0.5, cq - 0.9, c.first, 'Bottle on the counter. No names, no story.', [
    ['Why methanol?', ['"The food plant runs on it, the better part of a kilo a head a day. A dozen ways to die in every one."', '"It leaks out in jam jars. Bring it here first."']],
    ['What do you stamp?', (gm) => { c.custom(gm, 'Two bottles'); return c.tell(gm, c.first, ['"Two bottles a visitor, duty free. Stamped, they\'re yours. A third is ' + kays(17) + ' of duty, and then it\'s yours as well."']); }],
    ['Does anyone lie to you?', ['"Everyone. A friend\'s bottle. A cupboard. An aunt who died."', '"I test the bottle, not the aunt."']],
  ]);
  c.read(su, 1.2, D - 1.2, 1.1, 'Look at the sink', 'The sink', ['It is scrubbed white. A tally in grease pencil on the tile above it counts the red ones since the new year: ' + (red * 9 + c.int(5, 2, 8)) + '.']);
});

// ------------------------------------------------------------------------------------------------ shop.cellar
const STOCK = [['Lovage gin, the bottle', 19.8], ['Sorrel gin, duty paid', 19.8], ['Gin, the glass', 1.3], ['Wine, the glass', 0.6], ['Beer', 0.38]];
drumLot('shop.cellar', {
  place: 'lovage-cellar', hours: { any: [11, 23], shift: [6, 26], gilt: [15, 24] }, shut: 'Shut. The cellar keeps the hours on its licence and no others.', H: 3.0,
  floor: FL, wall: { any: '#cdbf9e', gilt: '#3c3a34', shift: '#c4c8c0' }, dado: { any: LV.green, gilt: LV.ink, shift: '#3f5c6c' }, dadoMat: 'panel', frame: LV.ink, wood: LV.umber, tints: GLASSES, K: 2800, glow: { sky: '#ffdca8', ground: '#7a5a3c', power: 0.3 },
  sign: [LV.ink, LV.ivory, LV.gilt], awning: [LV.green, LV.ivory],
}, async (c) => {
  const { W, D, g } = c, plan = c.seed % 3, cq = D - 2.2, cu = plan === 2 ? W * 0.42 : W * 0.5, cw = Math.min(W - 3.2, 4.4);
  c.counter(cu, cq, cw, { body: LV.ink, top: '#7a4f30' });
  c.shelves('back', 0.6, W - 0.6, { fill: 'bottles', rows: 6, h: 2.45, d: 0.3, tints: GLASSES, wood: LV.umber });
  // barrels along one side, racked on their bellies in a cradle, taps to the room
  const bw = 'far', F = c.wall(bw), t0 = 2.2, nb = Math.max(2, Math.floor((cq - 1.2 - t0) / 0.95));
  c.furn(() => {
    for (let row = 0; row < 2; row++) for (let k = 0; k < nb - row; k++) {
      const t = t0 + 0.45 + k * 0.95 + row * 0.47, y = 0.5 + row * 0.72; g.mat('wood', k % 2 ? '#8a5c36' : '#9a6a40');
      const p0 = F.pt(t, 0.05), ring = (n) => { const p = F.pt(t, n); return [p[0], y, p[1]]; };
      void p0; c.tube([ring(0.03), ring(0.2), ring(0.45), ring(0.7), ring(0.86)], [0.3, 0.37, 0.4, 0.37, 0.3], { segs: 14, caps: true });
      g.mat('cast', '#4a4a46'); for (const n of [0.16, 0.72]) c.tube([ring(n), ring(n + 0.04)], 0.385, { segs: 14 });
      g.mat('cast', LV.brass, { rough: -0.3 }); const q = F.pt(t, 0.95); c.tube([ring(0.86), ring(0.95), [q[0], y - 0.07, q[1]]], 0.014, { segs: 5 });
    }
    g.mat('wood', LV.ink); F.box(t0, 0, 0.1, t0 + nb * 0.95, 0.14, 0.2); F.box(t0, 0, 0.6, t0 + nb * 0.95, 0.14, 0.7);
  });
  F.solid(t0, 0, 0, t0 + nb * 0.95, 1.7, 0.92);
  await c.tick();
  // the tasting rail: a narrow shelf, three stools, a brass gutter
  const N = c.wall('near'), r0 = 2.6, r1 = Math.min(cq - 1.0, r0 + 2.6);
  c.furn(() => { g.mat('wood', '#7a4f30', { rough: -0.15 }); N.box(r0, 1.02, 0, r1, 1.06, 0.36, { bevel: 0.01 }); g.mat('cast', LV.brass, { rough: -0.3 }); N.box(r0, 1.06, 0.32, r1, 1.08, 0.35); for (const t of [r0 + 0.2, r1 - 0.2]) N.box(t - 0.02, 0.8, 0, t + 0.02, 1.02, 0.28); });
  for (let k = 0; k < 3; k++) { const p = N.pt(r0 + 0.45 + k * (r1 - r0 - 0.9) / 2, 0.66); c.prop('stool', p[0], 0, p[1], 0, { h: 0.72, wood: LV.umber }, { noSpots: true }); if (c.open && k !== c.seed % 3) c.spot('sit', p[0], 0.72, p[1], -Math.PI / 2, ['taster']); }
  c.board('near', (r0 + r1) / 2, 1.85, Math.min(2.4, r1 - r0), 1.0, 'Duty paid', STOCK.map((x) => x[0] + '|' + kays(x[1])), { prompt: 'Read the price slate', say: STOCK.map((x) => x[0] + ', ' + kays(x[1]) + '.') });
  // the licence, framed and lit; the ladder for the top shelf; crates by the door
  { const p = c.wall('back').pt(cu, 0.34); c.sign({ kind: 'notice', title: 'LICENSED', lines: ['to sell spirit in this block', 'Every bottle stamped', 'No. ' + (400 + c.int(9, 1, 480)) + ' · renewed at the lots'] }, p[0], 1.72, p[1], [0, -1], { w: 0.5, h: 0.66, glow: 0.3 }); }
  c.furn(() => { const lu = W * 0.82; g.mat('wood', '#a9825a'); for (const d of [-0.2, 0.2]) c.tube([[lu + d, 0, D - 1.1], [lu + d, 2.5, D - 0.52]], 0.022, { segs: 5 }); for (let k = 1; k < 9; k++) c.tube([[lu - 0.2, k * 0.27, D - 1.1 + k * 0.0626], [lu + 0.2, k * 0.27, D - 1.1 + k * 0.0626]], 0.014, { segs: 4 }); });
  for (let k = 0; k < 3; k++) c.prop('crate', c.door + 1.6 + k * 0.62, 0, 0.75, 0, { w: 0.55, h: 0.36 + (k % 2) * 0.12, d: 0.42, wood: ['#a8794f', '#8a6240', '#b98a5a'][k] });
  c.det(() => { for (let k = 0; k < 8; k++) { g.mat('glaze', '#e6ece4', { rough: -0.45 }); c.cyl(cu - cw / 2 + 0.3 + k * 0.1, 0.95, cq + 0.1, 0.03, 0.1, { segs: 8 }); } });
  const bottle = c.mover(cu, 0.95, cq - 0.05, (H) => { H.mat('glaze', GLASSES[c.seed % 5], { rough: -0.4 }); H.cyl(cu, 0.95, cq - 0.05, 0.042, 0.2, { segs: 10 }); H.cyl(cu, 1.15, cq - 0.05, 0.017, 0.1, { segs: 8 }); H.mat('paper', LV.gilt); H.cyl(cu, 1.01, cq - 0.05, 0.0435, 0.08, { segs: 10 }); }, { hidden: !c.count('bought'), radius: 0.4 });
  c.lights('globe', 2, 1, { power: 0.95, drop: 0.7 }); c.lamp('spot', cu, c.H - 0.05, D - 1.3, { dir: [0, -0.6, 0.8], cone: [50, 30], K: 2700, power: 0.7 });
  c.staff('counter', cu, cq + 0.75, Math.PI, ['cellarer']); c.staff('customer', cu + cw * 0.3, cq - 0.9, 0, ['considering']);
  c.path([[c.door, -0.6], [c.door, 1.5], [cu, cq - 1.2]], 1.1); c.pathed = true;
  c.talk(cu, cq - 0.85, c.first, ['One bottle or one glass. Either way I write it down.', 'Take your time. That one has been taking theirs since eleven.'][c.seed & 1], [
    ['A glass of gin', (gm) => { if (!c.pay(gm, 1.3, 'A glass of gin')) return c.tell(gm, c.first, ['"Water is free and nobody regrets it."']); c.sfx(gm, 'pour', cu, 1, cq); return c.tell(gm, c.first, ['It tastes of coriander, and of the thirteen parts in fifteen that went to the Drum House.', '"Fifteen glasses a bottle. I have never once got sixteen."']); }, 1.3],
    ['A bottle, to take away', (gm) => { if (!c.pay(gm, 19.8, 'Lovage gin, duty paid')) return c.tell(gm, c.first, ['"It\'s a day\'s wallet, near enough. Come back when you have one spare."']); c.bump('bought'); if (bottle) bottle.hide(false); c.custom(gm, 'Two bottles'); c.found(gm, 'shoe-a-bottle'); c.sfx(gm, 'clunk', cu, 1, cq); return c.tell(gm, c.first, ['The cellarer stands it on the counter, stamps the label twice and ties a card to the neck with your name on.', '"I\'ll keep it here till you go. It is a pair of shoes, that. Think about your feet."']); }, 19.8],
    ['Nineteen eighty?', (gm) => { c.found(gm, 'spirit-tax'); return c.tell(gm, c.first, ['"Two eighty of gin and seventeen of duty."', '"Yes, it\'s a shoe a bottle. That\'s the point of it. We\'d rather sell you a shoe."']); }],
    ['And the visitors from Sorrel?', ['"They bring two bottles each, free. We are not looking forward to it at all."', '"Then they buy our wine, because they have nothing to follow it with. So."']],
  ]);
  if (c.open) c.read(cu + cw * 0.3, 1.4, cq - 1.1, 1.0, 'Listen to the customer', 'A customer', c.pick(4, [['"It is for my sister."', 'A long pause. "It is not for my sister."'], ['"If I put it back now, I have saved nineteen eighty."', '"You could do that every day," says ' + c.first + ', "and be rich."'], ['"Is that one better than that one?"', '"It is taller."']]));
});

export const place = { id: 'lovage-lots-own-small', name: 'Lovage: the Duty Room and the cellar', order: 4, always: true, build() {} };
