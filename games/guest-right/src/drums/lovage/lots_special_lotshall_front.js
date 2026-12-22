// special.lotshall: the street front (content/drums/lovage.md, the Lot Streets: "chalk-slate fronts with gilt numerals,
// lovage-green doors, felt-covered doors on the halls, boards lit hard from above. Evening crowds stand three deep at a
// hall door reading the lots ... Outside: slates, boxes of chalk, folding stools for the queue, a caller's water flask
// on a step"). Drawn in the lot's (p, q): q < 0 is the street, and an outside reader faces +q.
import { LOT_H } from '../../city/plan.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { scrawlP } from './lots_shops_kit.js';
import { LV, figures, rightSignBack } from './lots_shops_kit.js';
import { priceText } from './lots_special_lotshall_words.js';

const SAYN = ['no', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen'];
const KIND_WORDS = { dawn: ['dawn plot', 'dawn plots'], plot: ['plot on the Lawn', 'plots on the Lawn'], seat: ['terrace seat', 'terrace seats'], rail: ['length of wedding rail', 'lengths of wedding rail'],
  table: ['table on the Third', 'tables on the Third'], room: ['back room', 'back rooms'], bench: ['terrace bench', 'terrace benches'], flat: ['High-deck flat', 'High-deck flats'] };

// The night's lots as the design's street slates put them: "Ring Five Lots Hall, tonight 21:00. Back rooms, decks 211
// to 220. Three shopfronts. One terrace bench. Reserve: nothing."
export function slateLines(cat, ringName, hm, S) {
  const n = {}, order = [];
  for (const l of cat.lots) { if (!n[l.kind]) { n[l.kind] = 0; order.push(l.kind); } n[l.kind]++; }
  const lines = order.map((k) => { const w = KIND_WORDS[k] || ['lot', 'lots']; return SAYN[n[k]] + ' ' + (n[k] === 1 ? w[0] : w[1]) + '.'; });
  const low = cat.lots.reduce((a, l) => Math.min(a, l.reserve || 0), 99), unit = (cat.lots.find((l) => (l.reserve || 0) === low) || {}).unit;
  lines.push('Reserve from|' + priceText(low, unit));
  return { title: 'Ring ' + ringName + ' Lots Hall, tonight ' + hm(S), lines };
}

// The front: slate panels on the wall between the doors, the fascia, two great slates lit hard from above, the hall's
// number in gilt over the main door, and outside, when the hall is open, stools, chalk, a flask and the crowd's places.
// o: { nm, cat, S, hm, phase, doors, mainLow, seed, ringName, fin, wiped }
export function hallFront(L, o) {
  const s = L.s, g = L.g, W = L.W, mid = W / 2, open = o.phase === 'sale' || o.phase === 'viewing' || o.phase === 'after';
  const d0 = o.doors[0], d1 = o.doors[1], a = d0[0] + d0[1] + 0.55, b = d1[0] - 0.55, ink = LV.ink, slate = LV.slate;
  // the slate facing between the doors, in panels with ink frames and a gilt line at the head
  s.structure(() => {
    const n = Math.max(3, Math.round((b - a) / 3.2)), pw = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const p0 = a + i * pw + 0.05, p1 = a + (i + 1) * pw - 0.05;
      g.mat('slate', mixHex(slate, '#5d6e70', 0.35)); L.box(p0, 0.42, -0.05, p1, LOT_H - 0.75, -0.01);
      g.mat('paint', ink); L.box(p0 - 0.04, 0.38, -0.07, p1 + 0.04, 0.42, -0.01); L.box(p0 - 0.04, LOT_H - 0.75, -0.07, p1 + 0.04, LOT_H - 0.71, -0.01);
    }
    g.mat('paint', o.fin && o.fin.base ? o.fin.base : LV.green); L.box(a - 0.1, 0, -0.08, b + 0.1, 0.38, -0.01);
    g.mat('cast', LV.gilt, { rough: -0.3 }); L.box(a - 0.1, LOT_H - 0.71, -0.075, b + 0.1, LOT_H - 0.68, -0.01);
    // lovage-green door frames with brass kick plates, both doors
    for (const d of o.doors) { g.mat('paint', LV.green); L.box(d[0] - 0.22, 0, -0.12, d[0] - 0.1, 2.82, 0.02); L.box(d[0] + d[1] + 0.1, 0, -0.12, d[0] + d[1] + 0.22, 2.82, 0.02); L.box(d[0] - 0.22, 2.7, -0.12, d[0] + d[1] + 0.22, 2.84, 0.02); }
  });
  // the fascia over the middle of the front
  L.sign({ kind: 'fascia', text: o.nm[0], sub: o.nm[1], palette: [ink, LV.ivory, LV.gilt] }, mid, LOT_H - 0.42, -0.085, [0, -1], { w: Math.min(7.5, (b - a) * 0.4), h: 0.5, glow: o.phase === 'swept' ? 0.5 : 1.2 });
  // the two great slates either side of the middle, lit hard from above
  const sw = Math.min(4.2, (b - a) / 2 - 2.6), sh = 1.75, sy = 0.62 + sh / 2, sl = slateLines(o.cat, o.ringName, o.hm, o.S);
  const rsB = rightSignBack(L), slates = [mid - rsB * (sw / 2 + 1.0), mid + rsB * (sw / 2 + 1.0)];      // the night's lots on the reader's left, the hours on the right
  if (sw > 1.6) {
    s.structure(() => { for (const pc of slates) { g.mat('wood', ink); L.box(pc - sw / 2 - 0.08, sy - sh / 2 - 0.1, -0.14, pc + sw / 2 + 0.08, sy + sh / 2 + 0.08, -0.05); g.mat('wood', shadeHex(ink, 1.3)); L.box(pc - sw / 2 - 0.08, sy - sh / 2 - 0.1, -0.24, pc + sw / 2 + 0.08, sy - sh / 2 - 0.04, -0.05); } });
    const pal = [slate, LV.chalk, LV.gilt];
    if (o.wiped) {
      L.sign({ kind: 'board', title: 'Tonight at ' + o.hm(o.S), lines: ['the board is being painted', 'lots chalked up by three', 'viewing from 15:00'], palette: pal }, slates[0], sy, -0.142, [0, -1], { w: sw, h: sh, board: false });
    } else {
      L.sign({ kind: 'board', title: sl.title, lines: sl.lines.slice(0, 6), palette: pal }, slates[0], sy, -0.142, [0, -1], { w: sw, h: sh, board: false });
    }
    L.sign({ kind: 'board', title: 'The hours', lines: ['dawn|3', 'first noon|9', 'last noon|12', 'dusk|4', 'a lot every twelve minutes', 'proxies at the desk by six'], palette: pal }, slates[1], sy, -0.142, [0, -1], { w: sw, h: sh, board: false });
    for (const pc of slates) {
      s.furniture(() => { g.mat('cast', LV.brass, { rough: -0.3 }); L.box(pc - sw / 2, sy + sh / 2 + 0.3, -0.42, pc + sw / 2, sy + sh / 2 + 0.38, -0.3); L.box(pc - 0.02, sy + sh / 2 + 0.3, -0.32, pc + 0.02, sy + sh / 2 + 0.38, -0.05); });
      L.lamp('strip', pc - sw / 2 + 0.2, sy + sh / 2 + 0.29, -0.36, { to: [pc + sw / 2 - 0.2, sy + sh / 2 + 0.29, -0.36], K: 3200, power: open ? 1.6 : 0.5, range: 3.2, clip: L.clip(0, 0, -4, W, LOT_H + 0.3, 0.3) });
    }
  }
  // chalk on the slate facing: last night's results, a few lines a panel, wherever no board hangs
  {
    const n = Math.max(3, Math.round((b - a) / 3.2)), pw = (b - a) / n, R = new Rng(o.seed ^ 0x2b2b), keep = o.keep || [];
    s.detail(() => {
      g.mat('plain', mixHex(LV.chalk, slate, 0.15), { rough: 0.5 });
      for (let i = 0; i < n; i++) {
        const p0 = a + i * pw + 0.3, p1 = a + (i + 1) * pw - 0.3, pc = (p0 + p1) / 2;
        if (sw > 1.6 && slates.some((x) => Math.abs(x - pc) < sw / 2 + pw / 2)) continue;
        if (keep.some((x) => Math.abs(x - pc) < pw / 2 + 0.9)) continue;
        if (Math.abs(pc - mid) < 1.2) continue;
        scrawlP(L, R, p0, p1, LOT_H - 1.1, -0.052, 2 + (i % 3), { dir: -1, lh: 0.2, h: 0.05 });
        scrawlP(L, R, p0, p0 + (p1 - p0) * 0.45, 1.1, -0.052, 2, { dir: -1, lh: 0.14, h: 0.04 });
      }
    });
  }
  // the hall's number in gilt over the main door
  const md = o.mainLow ? d0 : d1, mc = md[0] + md[1] / 2, num = 10 + (o.seed % 89);
  s.detail(() => { g.mat('cast', LV.gilt, { rough: -0.3, emissive: 0.2 }); figures(L, num, mc, 2.88, -0.13, 0.26, rightSignBack(L), { dir: -1, t: 0.2 }); });
  // outside, while the hall is open: folding stools for the queue, a box of chalk, the caller's water flask on the step
  const spots = [];
  if (open) {
    const sd = o.mainLow ? 1 : -1, p0 = md[0] + (o.mainLow ? md[1] + 0.4 : -0.4);
    for (let k = 0; k < 5; k++) { const pp = p0 + sd * (0.3 + k * 0.62); L.prop('stool', pp, 0, -0.55, Math.PI + (k % 2 ? 0.2 : -0.15), { wood: LV.umber }, { noSpots: true }); spots.push(['sit', pp, 0.45, -0.55, Math.PI]); }
    s.detail(() => {
      g.mat('wood', LV.umber); L.box(mc + 0.8, 0.014, -0.32, mc + 1.06, 0.1, -0.16);
      g.mat('plain', LV.chalk); for (let k = 0; k < 5; k++) L.box(mc + 0.83 + k * 0.045, 0.1, -0.3, mc + 0.86 + k * 0.045, 0.115, -0.18);
      g.mat('brushed', LV.brass, { rough: -0.2 }); L.cyl(mc - 0.85, 0.014, -0.25, 0.04, 0.24, { segs: 10 });
      g.mat('paint', LV.green); L.cyl(mc - 0.85, 0.254, -0.25, 0.025, 0.03, { segs: 8 });
    });
    // three deep at the slates
    if (sw > 1.6 && o.phase !== 'after') for (const pc of slates) for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) spots.push(['stand', pc - 1.0 + k * 1.0 + (r % 2) * 0.4, 0, -0.85 - r * 0.62, 0]);
  }
  return { slates, sw, spots };
}
