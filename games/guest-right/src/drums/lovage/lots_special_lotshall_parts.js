// special.lotshall: the pieces of the Lots Hall (content/drums/lovage.md, section 5): the felt-lined shell, the board
// with its gilt numbers, the rostrum and gong, the raked benches, the clerks' tables and the proxy desk. Drawn in the
// lot's own (p, q) through the market kit's `local`; q = 0 is the street front, and the board hangs on its inside face.
import { frontSide } from '../../city/lots.js';
import { LOT_H } from '../../city/plan.js';
import { frontWall, pilaster } from '../../places/street_parts.js';
import { stairs } from '../../world/kit.js';
import { shadeHex, mixHex } from '../../core/util.js';
import { LV, figures, rightSignFront } from './lots_shops_kit.js';

export const HH = 7.0;          // the hall's height inside
export const QB = 0.42;         // the board's face (the front wall's inside face is at 0.34)

// The shell: floor, ceiling, party and back walls to HH, the street front with two felt-covered doorways at its ends.
// c: { W, D, floor, wall, dado, ceil, fin, doors: [[p0, w], ...], felt: [a, b, c] }
export async function shell(L, lot, c, T) {
  const s = L.s, g = L.g, W = L.W, D = L.D;
  L.floor(0, 0, W, D, 0, c.floor[0], c.floor[1]);
  L.ceiling(0, 0, W, D, HH, 'panel', c.ceil);
  const wo = { tint: c.wall, mat: 'plaster', dado: c.dado, skirt: LV.ink };
  L.wallQ(0.08, 0.3, D, 0, HH, wo); L.wallQ(W - 0.08, 0.3, D, 0, HH, wo);
  await T();
  L.wallP(D - 0.08, 0, W, 0, HH, wo);
  const ops = c.doors.map((d) => ({ at: d[0], w: d[1], h: 2.6 }));
  const sd = frontSide(lot);
  frontWall(s, sd, L.o.a0, L.o.a1, LOT_H, ops, c.fin);
  await T();
  L.wallP(0.27, 0, W, 0, HH, { t: 0.14, openings: ops, tint: c.wall, mat: 'plaster', dado: c.dado, skirt: LV.ink });
  for (const d of c.doors) { pilaster(s, sd, L.o.a0 + d[0] - 0.3, LOT_H + 0.37, c.fin.trim); pilaster(s, sd, L.o.a0 + d[0] + d[1] + 0.3, LOT_H + 0.37, c.fin.trim); }
  pilaster(s, sd, L.o.a0 + 0.16, LOT_H + 0.37, c.fin.trim); pilaster(s, sd, L.o.a1 - 0.16, LOT_H + 0.37, c.fin.trim);
  await T();
  // the doorways: slate thresholds; the leaves folded back inside, faced in quilted felt with brass studs
  s.structure(() => {
    for (const d of c.doors) {
      g.mat('slate', LV.slate); L.box(d[0], 0, -0.1, d[0] + d[1], 0.014, 0.42, { faces: 'Y' });
      g.mat('paint', LV.ink); L.box(d[0] - 0.1, 0, -0.06, d[0] - 0.02, 2.7, 0.05); L.box(d[0] + d[1] + 0.02, 0, -0.06, d[0] + d[1] + 0.1, 2.7, 0.05); L.box(d[0] - 0.1, 2.6, -0.06, d[0] + d[1] + 0.1, 2.7, 0.05);
      for (const sg of [0, 1]) {
        const pp = sg ? d[0] + d[1] - 0.07 : d[0] + 0.03, lw = Math.min(1.1, d[1] / 2);
        g.mat('felt', c.felt[0]); L.box(pp, 0.04, 0.38, pp + 0.04, 2.52, 0.38 + lw);
        g.mat('cast', LV.brass, { rough: -0.25 });
        for (let y = 0.3; y < 2.45; y += 0.3) for (let u = 0.15; u < lw - 0.05; u += 0.3) L.box(pp - 0.008, y - 0.012, 0.38 + u - 0.012, pp + 0.048, y + 0.012, 0.38 + u + 0.012);
      }
    }
  });
  await T();
}

// Felt three layers deep on the side walls, the back wall and the front wall beside the board (design: "walls hung with
// felt three layers deep"). Layer one whole, layer two staggered, layer three in narrow strips, each a hand proud.
export function felt(L, c, bp0, bp1) {
  const s = L.s, g = L.g, W = L.W, D = L.D, y0 = 1.3, y1 = HH - 0.45;
  const runs = [['q', 0.16, 1.2, D - 0.6, 1], ['q', W - 0.16, 1.2, D - 0.6, -1], ['p', D - 0.16, 0.6, W - 0.6, -1], ['f', 0.34, 3.4, bp0 - 0.6, 1], ['f', 0.34, bp1 + 0.6, W - 3.4, 1]];
  for (const [ax, at, a0, a1, dir] of runs) {
    if (a1 - a0 < 1.2) continue;
    s.deco(() => {
      const put = (u0, u1, ya, yb, off, th) => {
        const c0 = at + dir * off, c1 = at + dir * (off + th);
        if (ax === 'q') L.box(Math.min(c0, c1), ya, u0, Math.max(c0, c1), yb, u1, { bevel: 0.015 });
        else L.box(u0, ya, Math.min(c0, c1), u1, yb, Math.max(c0, c1), { bevel: 0.015 });
      };
      const n1 = Math.max(1, Math.round((a1 - a0) / 2.4));
      g.mat('felt', c.felt[0]); for (let i = 0; i < n1; i++) put(a0 + (a1 - a0) * i / n1 + 0.04, a0 + (a1 - a0) * (i + 1) / n1 - 0.04, y0, y1, 0.0, 0.04);
      g.mat('felt', c.felt[1]); for (let u = a0 + 1.2; u + 1.6 < a1; u += 2.4) put(u, u + 1.6, y0 + 0.35, y1 - 0.4, 0.09, 0.04);
      g.mat('felt', c.felt[2]); for (let u = a0 + 0.3; u + 0.5 < a1; u += 2.4) put(u, u + 0.5, y0 + 0.7, y1 - 0.8, 0.18, 0.04);
      g.mat('cast', LV.brass, { rough: -0.2 }); for (let u = a0 + 0.3; u + 0.5 < a1; u += 2.4) put(u + 0.05, u + 0.45, y1 - 0.86, y1 - 0.8, 0.22, 0.012);
    });
  }
}

// The roof: beams across, felt baffles between them in the three colours, and the lamp bars.
export function roof(L, c) {
  const s = L.s, g = L.g, W = L.W, D = L.D;
  s.structure(() => {
    g.mat('panel', LV.ink, { rough: -0.1 });
    for (let q = 3.5; q < D - 1; q += 4.0) L.box(0.1, HH - 0.42, q - 0.15, W - 0.1, HH, q + 0.15);
  });
  s.deco(() => {
    let k = 0;
    for (let q = 5.5; q < D - 2; q += 4.0) for (let p = 2.5; p < W - 2.5; p += 3.2, k++) { g.mat('felt', c.felt[k % 3]); L.box(p - 1.2, HH - 1.05, q - 0.03, p + 1.2, HH - 0.42, q + 0.03, { bevel: 0.01 }); }
  });
}

// The board: slate 12 m by 5 m in a frame, a chalk ledge, gilt rules, the lot numbers in gilt, the chalker's rail and
// ladder. Returns where each row's line and sold column are (for the signs and the chalk drawn later).
export function board(L, c, cat) {
  const s = L.s, g = L.g, W = L.W, mid = W / 2, bp0 = mid - 6, bp1 = mid + 6, by0 = 1.75, by1 = 6.75;
  // measured from the left edge as somebody in the hall sees it (rs: +1 if +p is their right hand)
  const rs = rightSignFront(L), u = (x) => (rs > 0 ? bp0 + x : bp1 - x);
  const halves = [{ x0: 0 }, { x0: 6 }], NUMW = 0.9, SIGNW = 4.3, SOLDW = 0.8, SH = 3.6, STOP = 5.95;
  for (const h of halves) { h.p0 = Math.min(u(h.x0), u(h.x0 + 6)); h.num = u(h.x0 + NUMW / 2); h.sign = u(h.x0 + NUMW + SIGNW / 2); h.sold = u(h.x0 + NUMW + SIGNW + SOLDW / 2); }
  const rowY = (i) => STOP - SH * (0.15 + 0.1 * i);          // where line i of a half's sign sits (signs.js paintBoard, no title)
  s.structure(() => {
    g.mat('slate', LV.slate); L.box(bp0, by0, 0.34, bp1, by1, QB);
    g.mat('wood', LV.ink); L.box(bp0 - 0.14, by0 - 0.1, 0.32, bp0, by1 + 0.1, QB + 0.04); L.box(bp1, by0 - 0.1, 0.32, bp1 + 0.14, by1 + 0.1, QB + 0.04);
    L.box(bp0 - 0.14, by1, 0.32, bp1 + 0.14, by1 + 0.12, QB + 0.05); L.box(bp0 - 0.14, by0 - 0.12, 0.32, bp1 + 0.14, by0, QB + 0.16);
    g.mat('wood', shadeHex(LV.ink, 1.4)); L.box(bp0, by0, QB, bp1, by0 + 0.04, QB + 0.13);
    g.mat('cast', LV.gilt, { rough: -0.3 });
    L.box(bp0 + 0.1, STOP + 0.06, QB, bp1 - 0.1, STOP + 0.085, QB + 0.006); L.box(bp0 + 0.1, by1 - 0.09, QB, bp1 - 0.1, by1 - 0.065, QB + 0.006);
    L.box(mid - 0.012, by0 + 0.1, QB, mid + 0.012, STOP + 0.06, QB + 0.006);
  });
  // the gilt lot numbers, fourteen rows (eight on the left half, six on the right; the right's last two lines are notes)
  const rows = [];
  for (let i = 0; i < cat.lots.length; i++) { const h = halves[i < 8 ? 0 : 1], j = i < 8 ? i : i - 8; rows.push({ num: h.num, sign: h.sign, sold: h.sold, y: rowY(j) }); }
  s.detail(() => { g.mat('cast', LV.gilt, { rough: -0.3, emissive: 0.15 }); for (let i = 0; i < rows.length; i++) figures(L, cat.lots[i].n, rows[i].num, rows[i].y - 0.11, QB, 0.22, rs, { t: 0.22 }); });
  // the chalker's rail along the top, and the rolling ladder on it
  s.furniture(() => {
    g.mat('cast', LV.brass, { rough: -0.3 });
    L.tube([[bp0 - 0.3, by1 + 0.24, 0.58], [bp1 + 0.3, by1 + 0.24, 0.58]], 0.025, { segs: 8 });
    for (const pp of [bp0 - 0.3, mid, bp1 + 0.3]) L.box(pp - 0.02, by1 + 0.2, 0.34, pp + 0.02, by1 + 0.27, 0.6);
    const lp = c.ladderAt, top = by1 + 0.24, foot = 1.75;
    g.mat('wood', mixHex(LV.umber, '#b08d5e', 0.4));
    for (const dp of [-0.24, 0.24]) L.tube([[lp + dp, top, 0.64], [lp + dp, 0, foot]], 0.022, { segs: 6 });
    for (let k = 1; k < 18; k++) { const t = k / 18, y = top * (1 - t), q = 0.64 + (foot - 0.64) * t; L.box(lp - 0.24, y - 0.015, q - 0.015, lp + 0.24, y + 0.015, q + 0.015); }
    g.mat('cast', LV.brass); L.box(lp - 0.3, top - 0.05, 0.56, lp + 0.3, top + 0.04, 0.66);
  });
  L.solid(c.ladderAt - 0.3, 0, 1.4, c.ladderAt + 0.3, 1.0, 1.85);
  return { bp0, bp1, by0, by1, mid, halves, rows, SH, STOP, SIGNW, rowY, rs };
}

// The rostrum against the front wall, 1.2 m up, with its steps, rail and lectern; the gong on its frame beside it.
export function rostrum(L, c) {
  const s = L.s, g = L.g, mid = L.W / 2, q0 = 0.6, q1 = 2.9, top = 1.2, side = c.stepSide;
  L.block(mid - 1.8, 0, q0, mid + 1.8, top, q1, 'panel', LV.ink, { bevel: 0.02 });
  s.structure(() => {
    g.mat('felt', c.felt[0]); L.box(mid - 1.7, 0.12, q1, mid + 1.7, top - 0.12, q1 + 0.03);
    g.mat('cast', LV.brass, { rough: -0.3 }); L.box(mid - 1.82, top - 0.06, q0 - 0.02, mid + 1.82, top, q1 + 0.04);
    g.mat('carpet', c.felt[1]); L.box(mid - 1.7, top, q0 + 0.1, mid + 1.7, top + 0.01, q1 - 0.1, { faces: 'Y' });
  });
  // steps up the side away from the gong
  const sp = side > 0 ? mid + 1.8 + 1.9 : mid - 1.8 - 1.9, st = L.P(sp, 1.75);
  stairs(s, st[0], 0, st[1], L.face(-side, 0), top, 1.9, 1.0, { mat: 'wood', tint: LV.ink, nosing: LV.brass });
  // the rail round the open sides, the lectern facing the room
  s.furniture(() => {
    g.mat('cast', LV.brass, { rough: -0.3 });
    const r = top + 0.95, e = side > 0 ? mid + 1.75 : mid - 1.75, o = -side * 3.5;
    L.tube([[e + o, r, q0 + 0.1], [e + o, r, q1 - 0.1], [e, r, q1 - 0.1]], 0.025, { segs: 8 });
    for (const [pp, qq] of [[e + o, q0 + 0.1], [e + o, q1 - 0.1], [mid, q1 - 0.1]]) L.tube([[pp, top, qq], [pp, r, qq]], 0.022, { segs: 6 });
    g.mat('wood', mixHex(LV.umber, LV.ink, 0.4)); L.box(mid - 0.45, top, q1 - 0.55, mid + 0.45, top + 1.05, q1 - 0.25, { bevel: 0.015 });
    g.mat('wood', shadeHex(LV.umber, 1.15)); L.box(mid - 0.55, top + 1.05, q1 - 0.68, mid + 0.55, top + 1.1, q1 - 0.18, { bevel: 0.01 });
    g.mat('glaze', LV.ivory); L.cyl(mid + 0.38, top + 1.1, q1 - 0.3, 0.035, 0.12, { segs: 10 });
  });
  L.solid(mid - 0.55, top, q1 - 0.7, mid + 0.55, top + 1.1, q1 - 0.15);
  // the gong: two posts and a bar, a brass disc 1 m across, the beater on a hook
  const gp = mid - side * 2.7, gq = 2.4;
  s.furniture(() => {
    g.mat('wood', LV.ink); for (const dp of [-0.62, 0.62]) L.box(gp + dp - 0.05, 0, gq - 0.05, gp + dp + 0.05, 1.95, gq + 0.05); L.box(gp - 0.7, 1.9, gq - 0.05, gp + 0.7, 2.0, gq + 0.05);
    L.box(gp - 0.75, 0, gq - 0.3, gp - 0.5, 0.06, gq + 0.3); L.box(gp + 0.5, 0, gq - 0.3, gp + 0.75, 0.06, gq + 0.3);
  });
  s.furniture(() => {
    L.at(gp, 1.18, gq, 0, (gg) => { gg.mat('cast', LV.brass, { rough: -0.35 }); gg.rotX(Math.PI / 2); gg.cyl(0, -0.02, 0, 0.5, 0.04, { segs: 28 }); gg.cyl(0, -0.03, 0, 0.14, 0.06, { segs: 16 }); });
    g.mat('weave', LV.vermilion); L.tube([[gp - 0.35, 1.9, gq], [gp - 0.3, 1.62, gq]], 0.008, { segs: 3 }); L.tube([[gp + 0.35, 1.9, gq], [gp + 0.3, 1.62, gq]], 0.008, { segs: 3 });
    g.mat('wood', LV.umber); L.tube([[gp + 0.62, 1.4, gq + 0.08], [gp + 0.62, 1.05, gq + 0.08]], 0.016, { segs: 5 }); g.mat('felt', LV.ivory); L.ball(gp + 0.62, 1.02, gq + 0.08, 0.06, 0.06, 0.06, { segs: 8, rings: 6 });
  });
  L.solid(gp - 0.75, 0, gq - 0.3, gp + 0.75, 2.0, gq + 0.3);
  return { gp, gq, top, q1 };
}

// The raked benches: eight rows rising 0.3 m a row toward the back, aisles stepped, a standing gangway behind the top
// row with a rail. o: { q0, rowD, aisles: [[p0, p1], ...], fan, wood, nosing, riser }. Returns the seats (for spots).
export async function rake(L, o, T) {
  const s = L.s, g = L.g, W = L.W, D = L.D, q0 = o.q0, rd = o.rowD, rise = 0.3, seats = [];
  const qTop = q0 + 8 * rd;
  for (let k = 1; k <= 8; k++) {
    const qa = q0 + k * rd, qb = k === 8 ? D - 0.3 : qa + rd, y = rise * k;
    L.block(0.3, 0, qa, W - 0.3, y, qb, 'planks', o.wood, { cast: false, noCollide: false });
    s.structure(() => { g.mat('paint', o.riser); L.box(0.3, 0.02, qa - 0.006, W - 0.3, y - 0.03, qa, { faces: 'q' }); g.mat('cast', o.nosing, { rough: -0.25 }); L.box(0.3, y - 0.03, qa - 0.012, W - 0.3, y + 0.004, qa + 0.04, { faces: 'qY' }); });
    if (k % 2 === 0) await T();
  }
  // steps in every aisle, one flight a row
  for (const a of o.aisles) {
    const pc = (a[0] + a[1]) / 2, w = a[1] - a[0] - 0.1;
    for (let k = 1; k <= 8; k++) { const st = L.P(pc, q0 + k * rd - 0.62); stairs(s, st[0], rise * (k - 1), st[1], L.face(0, 1), rise, 0.6, w, { mat: 'planks', tint: shadeHex(o.wood, 0.9), nosing: o.nosing }); }
  }
  await T();
  // the back rail along the gangway's front edge is the top row's back; a rail at the very back against the felt
  s.furniture(() => { g.mat('cast', o.nosing, { rough: -0.3 }); L.tube([[0.6, rise * 8 + 1.0, D - 0.7], [W - 0.6, rise * 8 + 1.0, D - 0.7]], 0.03, { segs: 8 }); for (let p = 1.0; p < W - 0.6; p += 3.0) L.tube([[p, rise * 8, D - 0.7], [p, rise * 8 + 1.0, D - 0.7]], 0.02, { segs: 5 }); });
  // the benches between the aisles: a long bench a row, cut at each aisle; the outer blocks turned in a little in a fan
  const blocks = []; let p = 0.3;
  for (const a of o.aisles.slice().sort((x, y) => x[0] - y[0])) { if (a[0] - p > 1.4) blocks.push([p + 0.15, a[0] - 0.15]); p = a[1]; }
  if (W - 0.3 - p > 1.4) blocks.push([p + 0.15, W - 0.45]);
  for (let k = 0; k < 8; k++) {
    const y = rise * k, qb = q0 + k * rd + rd * 0.55;
    for (let b = 0; b < blocks.length; b++) {
      const [pa, pb] = blocks[b], len = pb - pa, n = Math.max(1, Math.round(len / 2.6)), turn = o.fan && blocks.length > 2 ? (b === 0 ? -0.16 : b === blocks.length - 1 ? 0.16 : 0) : 0;
      for (let i = 0; i < n; i++) {
        const w = len / n - 0.08, pc = pa + len * (i + 0.5) / n, dq = turn ? (pc - (pa + pb) / 2) * Math.sin(turn) * 0.6 : 0;
        L.prop('bench', pc, y, qb + dq, Math.PI + turn, { w, back: true, wood: o.bench, metal: o.metal }, { noSpots: true });
        const m = Math.max(1, Math.floor(w / 0.62));
        for (let j = 0; j < m; j++) { const u = -w / 2 + (j + 0.5) * w / m; seats.push({ p: pc + u * Math.cos(turn), q: qb + dq - u * Math.sin(turn) * 0.6 + 0.02, y: y + 0.46, a: Math.PI + turn, row: k }); }
      }
    }
    if (k % 2 === 1) await T();
  }
  return { seats, qTop, yTop: rise * 8, blocks };
}

// A clerks' table: a long table with slips in stacks, two green-shaded lamps, two chairs, a spike file.
export function clerksTable(L, pc, qc, c) {
  const s = L.s, g = L.g;
  L.prop('table', pc, 0, qc, 0, { w: 2.6, d: 0.8, h: 0.76, wood: mixHex(LV.umber, LV.ink, 0.3) }, {});
  s.detail(() => {
    g.mat('felt', LV.green); L.box(pc - 1.2, 0.76, qc - 0.35, pc + 1.2, 0.765, qc + 0.35, { faces: 'Y' });
    for (let k = 0; k < 6; k++) { g.mat('paper', LV.paper[(k + c.seed) % LV.paper.length]); const pp = pc - 1.0 + k * 0.4, h = 0.02 + ((k * 7 + c.seed) % 5) * 0.012; L.box(pp - 0.1, 0.765, qc - 0.25, pp + 0.1, 0.765 + h, qc - 0.02); }
    for (const dp of [-0.8, 0.8]) { g.mat('cast', LV.brass); L.cyl(pc + dp, 0.765, qc + 0.18, 0.07, 0.02, { segs: 10 }); L.tube([[pc + dp, 0.78, qc + 0.18], [pc + dp, 1.12, qc + 0.18]], 0.008, { segs: 4 }); g.mat('glaze', LV.green); L.cyl(pc + dp, 1.08, qc + 0.12, 0.16, 0.09, { r1: 0.06, segs: 12 }); }
    g.mat('cast', LV.ink); L.cyl(pc, 0.765, qc + 0.25, 0.04, 0.012, { segs: 8 }); L.tube([[pc, 0.77, qc + 0.25], [pc, 0.95, qc + 0.25]], 0.003, { segs: 3 });
  });
  for (const dp of [-0.7, 0.7]) L.prop('chair', pc + dp, 0, qc - 0.72, 0, { wood: LV.ink, back: 'slat' }, { noSpots: true });
}

// The proxy desk by the door: a counter with a felt-lined box, slips on a spike, a bell; queue posts with a cord.
export function proxyDesk(L, pc, qc, c) {
  const s = L.s, g = L.g;
  L.prop('counter', pc, 0, qc, 0, { w: 2.4, d: 0.6, h: 1.0, body: LV.ink, top: mixHex(LV.umber, '#b08d5e', 0.5) }, {});
  s.detail(() => {
    g.mat('wood', LV.umber); L.box(pc - 0.9, 1.0, qc - 0.18, pc - 0.4, 1.12, qc + 0.18, { bevel: 0.008 }); g.mat('felt', c.felt[0]); L.box(pc - 0.86, 1.1, qc - 0.14, pc - 0.44, 1.121, qc + 0.14, { faces: 'Y' });
    for (let k = 0; k < 5; k++) { g.mat('paper', LV.paper[k % 5]); L.box(pc - 0.8 + k * 0.07, 1.06, qc - 0.12, pc - 0.79 + k * 0.07, 1.14, qc + 0.1); }
    g.mat('cast', LV.brass, { rough: -0.3 }); L.lathe(pc + 0.7, qc + 0.1, [[0.05, 1.0], [0.045, 1.04], [0.02, 1.07], [0.008, 1.1]], { segs: 12 });
    for (const dq of [0.8, 1.6, 2.4]) { L.lathe(pc - 0.4, qc + dq, [[0.12, 0], [0.04, 0.05], [0.025, 0.95], [0.04, 1.0]], { segs: 10 }); }
    g.mat('weave', LV.vermilion); L.tube([[pc - 0.4, 0.93, qc + 0.8], [pc - 0.4, 0.88, qc + 1.2], [pc - 0.4, 0.93, qc + 1.6], [pc - 0.4, 0.88, qc + 2.0], [pc - 0.4, 0.93, qc + 2.4]], 0.015, { segs: 4 });
  });
  for (const dq of [0.8, 1.6, 2.4]) L.solid(pc - 0.46, 0, qc + dq - 0.06, pc - 0.34, 1.0, qc + dq + 0.06);
}
