// Parts drawn into a shop's local frame (F, from lots_shops_food_kit's frameOf): felt hung on battens down a side wall
// ("every wall is felt hung on battens", section 5), a runner from the door, a tall table to drink at.
import { cupL } from '../../places/lots_shops_food_kit.js';
import { C } from './lots_shops_kit.js';
import { shadeHex, mixHex } from '../../core/util.js';

// Felt panels on battens along a side wall (side -1 or 1) from q0 to q1, between y0 and y1, standing off the wall by
// `off` (a quarter wave is 0.62 m in heliox: a shop hangs it thin, the quiet houses hang it deep). cols: felt colours.
export function feltPanels(s, F, side, q0, q1, cols, o = {}) {
  const x = side * F.iw, y0 = o.y0 || 1.12, y1 = o.y1 || 2.28, off = o.off || 0.06, n = Math.max(1, Math.round((q1 - q0) / (o.panel || 1.15)));
  const pw = (q1 - q0) / n;
  F.draw(s, 'deco', (g) => {
    g.mat('wood', o.batten || shadeHex(C.brown, 0.85), { rough: -0.05 });
    g.box(Math.min(x, x - side * (off + 0.03)), y1, q0, Math.max(x, x - side * (off + 0.03)), y1 + 0.05, q1, { faces: 'yYxX' });
    g.box(Math.min(x, x - side * (off + 0.03)), y0 - 0.05, q0, Math.max(x, x - side * (off + 0.03)), y0, q1, { faces: 'yYxX' });
    for (let i = 0; i < n; i++) {
      const a = q0 + i * pw + 0.03, b = q0 + (i + 1) * pw - 0.03, xf = x - side * off;
      g.mat('felt', cols[i % cols.length]); g.box(Math.min(xf, xf - side * 0.02), y0, a, Math.max(xf, xf - side * 0.02), y1, b, { faces: side > 0 ? 'xzZ' : 'XzZ', bevel: 0.01 });
      if (o.stitch) { g.mat('weave', o.stitch); g.box(Math.min(xf, xf - side * 0.023), y0 + 0.08, a + 0.06, Math.max(xf, xf - side * 0.023), y0 + 0.095, b - 0.06, { faces: side > 0 ? 'x' : 'X' }); }
    }
  });
}
// The same along the back wall (between lx0 and lx1)
export function feltPanelsBack(s, F, lx0, lx1, cols, o = {}) {
  const q = F.bq, y0 = o.y0 || 1.12, y1 = o.y1 || 2.28, off = o.off || 0.06, n = Math.max(1, Math.round((lx1 - lx0) / (o.panel || 1.15))), pw = (lx1 - lx0) / n;
  F.draw(s, 'deco', (g) => {
    g.mat('wood', o.batten || shadeHex(C.brown, 0.85)); g.box(lx0, y1, q - off - 0.03, lx1, y1 + 0.05, q, { faces: 'yYz' }); g.box(lx0, y0 - 0.05, q - off - 0.03, lx1, y0, q, { faces: 'yYz' });
    for (let i = 0; i < n; i++) { g.mat('felt', cols[i % cols.length]); g.box(lx0 + i * pw + 0.03, y0, q - off - 0.02, lx0 + (i + 1) * pw - 0.03, y1, q - off, { faces: 'zxX', bevel: 0.01 }); }
  });
}
// A runner from the door toward a point, in felt or rush
export function runner(s, F, x0, q0, x1, q1, col, mat) {
  const len = Math.hypot(x1 - x0, q1 - q0); if (len < 1) return;
  F.prop(s, 'rug', (x0 + x1) / 2, 0, (q0 + q1) / 2, Math.atan2(x1 - x0, q1 - q0) + Math.PI / 2, { w: +len.toFixed(1), d: 0.9, mat: mat || 'felt', a: col, b: shadeHex(col, 0.7) }, { noCollide: true });
}
// A tall round table to stand at, with cups on it; returns spots placed round it if `spots`
export function tallTable(s, F, x, q, o = {}) {
  F.prop(s, 'table', x, 0, q, 0, { w: 0.64, h: 1.05, round: true, wood: o.wood || C.brown });
  const lids = o.lids || [C.plum, C.bronze, C.indigo];
  F.draw(s, 'detail', (g) => { cupL(g, x - 0.12, 1.05, q + 0.06, '#e8dfcb', lids[0]); cupL(g, x + 0.13, 1.05, q - 0.08, '#d8d0bc', lids[1 % lids.length]); if (o.three) cupL(g, x + 0.02, 1.05, q + 0.16, '#bcb2a1', lids[2 % lids.length]); });
  if (o.spots) for (const a of [0.7, 2.8, 4.9]) F.spot(s, 'chat', x + Math.sin(a) * 0.62, 0, q + Math.cos(a) * 0.62, a + Math.PI, { tags: o.tags || ['shop'] });
}

// The shop shell in Carillon's way: a felt ceiling in oatmeal (charcoal in the felt quarters), walls warmed toward oatmeal,
// a felt dado in the felt quarters, deckplate in ringside. Wraps lots_shops_food_kit's shell; o as there, plus rid.
export function cShell(shellFn, s, F, lot, pal, rid, o) {
  const felt = rid === 'felt', ring = rid === 'ringside', hands = rid === 'hands';
  return shellFn(s, F, lot, Object.assign({
    floor: ring ? ['deckplate', '#8a96a4'] : rid === 'listening' ? ['planks', '#9a7a5a'] : pal.floor,
    ceil: ['felt', felt ? '#5a5850' : hands ? '#e8e4da' : C.oatmeal],
    wall: hands ? pal.wall : mixHex(pal.wall, felt ? '#8a8478' : C.oatmeal, felt ? 0.45 : 0.3), wallMat: 'plaster',
    dado: { h: 1.05, mat: felt ? 'felt' : ring ? 'panel' : 'tile', tint: felt ? C.charcoal : pal.dado }, skirt: pal.plinth,
    frame: pal.frame, plinth: pal.plinth, awning: pal.awning, sign: pal.sign,
    awningOn: !hands && !felt, beam: shadeHex(C.brown, 0.9),
  }, o));
}
