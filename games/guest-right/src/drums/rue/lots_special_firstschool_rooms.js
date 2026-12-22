// The six classrooms of a Rue first school (content/drums/rue.md §5 firstschool): year nine crammed into its room, the
// small years in one room round a rug, a middle room or two, the shut rooms grilled with their desks stacked under a
// sheet, and one or two school beds. A room is given as { n, side, p0, p1, q0, q1, role, guest, door }; u runs across
// it from the outside wall toward the corridor, v along it from its front end (q0) to its back.
import { RUE, pick, someone, card, onSurface, word, readDir } from './lots_special_kit.js';
import { desk, teacherDesk, stack, schoolBed, basin } from './lots_special_firstschool_parts.js';
import { shadeHex, mixHex } from '../../core/util.js';

const COATS = ['#d6c247', '#7c988e', '#2f3b52', '#cbbf9f', '#b99a92', '#4f6b8a', '#6f7378', '#e9e2d0'];

// room-relative helpers
export function roomFrame(L, rm) {
  const s0 = rm.side === 0, P = (u) => (s0 ? rm.p0 + u : rm.p1 - u), Wd = rm.p1 - rm.p0, Ln = rm.q1 - rm.q0;
  // the angle a sitter faces to look toward the room's front (toward -q) is PI; toward the corridor +p for side 0
  return { P, Wd, Ln, Q: (v) => rm.q0 + v, aFront: Math.PI, aCor: s0 ? Math.PI / 2 : -Math.PI / 2, aOut: s0 ? -Math.PI / 2 : Math.PI / 2 };
}

// The furniture and life of one room. ctx: { s, g, r, seed, info, open, night, H1, pal, look, rid }. Returns what the
// caller needs for lights and interactions.
export async function furnish(L, ctx, rm, T) {
  const s = ctx.s, g = ctx.g, r = ctx.r, F = roomFrame(L, rm), H1 = ctx.H1, open = ctx.open;
  const clip = L.clip(Math.min(F.P(0.1), F.P(F.Wd - 0.1)), 0, rm.q0 + 0.08, Math.max(F.P(0.1), F.P(F.Wd - 0.1)), H1 + 0.05, rm.q1 - 0.08);
  const out = { clip, lamps: [], spots: 0 };
  // the slate board on the front wall, chalk on it, a picture rail of drawings in the used rooms
  const used = rm.role !== 'shut' && rm.role !== 'bed';
  const brdW = Math.min(3.6, F.Wd - 2.4), bu = F.Wd * 0.5;
  s.structure(() => {
    g.mat('slate', RUE.board); L.box(F.P(bu - brdW / 2), 0.9, rm.q0 + 0.08, F.P(bu + brdW / 2), 2.1, rm.q0 + 0.12);
    g.mat('wood', RUE.fallow); L.box(F.P(bu - brdW / 2 - 0.05), 0.86, rm.q0 + 0.08, F.P(bu + brdW / 2 + 0.05), 0.9, rm.q0 + 0.2);
  });
  if (used || rm.role === 'bed') s.deco(() => {
    // chalk on the board: a sum, a few lines, a drawing of the drum as a circle
    const S = onSurface('p', rm.q0 + 0.12, 1, 0.004), dir = readDir(L, 'p', 1);
    g.mat('plain', RUE.chalk, { rough: 0.4 });
    const u0 = F.P(bu) - dir * brdW * 0.4;
    for (let k = 0; k < 4; k++) L.tube([S(u0, 1.85 - k * 0.2), S(u0 + dir * (0.6 + ((ctx.seed >> k) & 7) * 0.18), 1.85 - k * 0.2)], 0.008, { segs: 3 });
    if (rm.role === 'nine' || rm.role === 'y78' || rm.role === 'y7' || rm.role === 'y8') word(L, S, (rm.role === 'nine' ? '9' : rm.role === 'y8' ? '8' : '7') + ' ' + (5 * (1 + (ctx.seed % 7))) + '%', F.P(bu) + dir * 0.4, 1.3, 0.22, { dir, r: 0.008, segs: 3 });
    else { const c = S(F.P(bu) + dir * 0.9, 1.45); const pts = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2; pts.push(S(F.P(bu) + dir * (0.9 + 0.32 * Math.cos(a)), 1.45 + 0.32 * Math.sin(a))); } L.tube(pts, 0.008, { segs: 3 }); void c; }
    if (used) {
      // children's drawings on the side wall at child height
      const Sw = onSurface('q', F.P(0.09), rm.side === 0 ? 1 : -1, 0.004);
      for (let v = 1.4; v < F.Ln - 1.0; v += 0.55 + r.f(0, 0.25)) { g.mat('paper', [RUE.paper, '#f3e6c8', '#e9eef0'][r.i(0, 2)]); const a = Sw(rm.q0 + v, 1.05 + r.f(0, 0.25)); L.box(a[0] - 0.003, a[1], a[2] - 0.2, a[0] + 0.003, a[1] + 0.3, a[2] + 0.2); g.mat('plain', COATS[r.i(0, COATS.length - 1)]); const b = Sw(rm.q0 + v + r.f(-0.08, 0.08), a[1] + 0.15); L.box(b[0] - 0.004, b[1] - 0.06, b[2] - 0.07, b[0] + 0.004, b[1] + 0.06, b[2] + 0.07); }
    }
  });
  await T();
  if (rm.role === 'nine') {
    // 33 to 38 desks in a room built for 24: six across, rows to the back wall
    teacherDeskAt(L, F, 1.25);
    const cols = Math.max(5, Math.min(7, Math.floor((F.Wd - 1.4) / 1.18))), du = (F.Wd - 1.6) / cols;
    const at = [];
    for (let row = 0; at.length < rm.n9 && row < 9; row++) for (let c = 0; c < cols && at.length < rm.n9; c++) { const v = 2.55 + row * 0.98; if (v > F.Ln - 0.75) break; at.push([F.P(0.95 + du * (c + 0.5)), rm.q0 + v]); }
    rm.n9shown = at.length;
    s.furniture(() => { at.forEach((d, k) => desk(L, d[0], d[1], Math.PI, { coat: (k * 7 + ctx.seed) % 3 === 0 ? COATS[(k + ctx.seed) % COATS.length] : null, book: k % 4 === 1 ? '#e9e2d0' : null })); });
    for (const d of at) L.solid(d[0] - 0.31, 0, d[1] - 0.23, d[0] + 0.31, 0.7, d[1] + 0.23);
    if (open) for (let c = 0; c < cols; c += 2) for (let row = 0; row < 3; row++) { L.spot('sit', F.P(0.95 + du * (c + 0.5)), 0.4, rm.q0 + 2.55 + row * 0.98 + 0.53, Math.PI, { tags: ['school', 'kids', 'rue-firstschool'] }); out.spots++; }
    if (open) L.spot('work', F.P(F.Wd * 0.5), 0, rm.q0 + 0.75, 0, { tags: ['school', 'write', 'teach'] });
    out.lamps = [[F.Wd * 0.5, F.Ln * 0.33], [F.Wd * 0.5, F.Ln * 0.72]];
  } else if (rm.role === 'small' || rm.role === 'small48') {
    // a horseshoe of small desks round a rug, a reading corner, low shelves
    const n = rm.nSmall, cu = F.Wd * 0.5, cv = F.Ln * 0.56, R = Math.min(2.3, F.Wd * 0.3);
    s.furniture(() => {
      for (let k = 0; k < n; k++) { const a = Math.PI * (0.15 + 0.7 * k / Math.max(1, n - 1)); const u = cu + Math.cos(a) * R * 1.2, v = cv + Math.sin(a) * R; desk(L, F.P(u), rm.q0 + v, Math.atan2(cu - u, cv - v) * (rm.side === 0 ? 1 : -1) + 0, { k: 0.8, coat: COATS[(k + ctx.seed) % COATS.length] }); }
      L.prop('rug', F.P(cu), 0, rm.q0 + cv - 0.6, 0, { w: 2.6, d: 1.8, a: RUE.leaf, b: RUE.cream }, { noCollide: true });
      g.mat('wood', RUE.fallow); L.box(F.P(0.12), 0, rm.q0 + F.Ln - 3.2, F.P(0.45), 0.9, rm.q0 + F.Ln - 0.6, { bevel: 0.01 });
      for (let k = 0; k < 14; k++) { g.mat('paper', COATS[(k * 3 + ctx.seed) % COATS.length]); const v = F.Ln - 3.1 + k * 0.17; L.box(F.P(0.16), 0.9, rm.q0 + v, F.P(0.38), 0.9 + 0.16 + (k % 3) * 0.03, rm.q0 + v + 0.12); }
    });
    teacherDeskAt(L, F, 1.25);
    if (open) { for (let k = 0; k < Math.min(5, n); k++) { const a = Math.PI * (0.25 + 0.5 * k / 4); L.spot('play', F.P(cu + Math.cos(a) * 0.9), 0, rm.q0 + cv - 0.6 + Math.sin(a) * 0.5, 0, { tags: ['floor', 'kids', 'rue-firstschool'] }); out.spots++; } L.spot('work', F.P(cu), 0, rm.q0 + 1.0, 0, { tags: ['school', 'write', 'teach'] }); }
    if (open && ctx.rid === 'middlings' && ctx.reading) L.spot('sit', F.P(cu), 0.45, rm.q0 + cv + 0.4, Math.PI, { tags: ['read', 'rue-firstschool'] });
    out.chair = [F.P(cu), rm.q0 + cv - 0.2, Math.PI];
    out.lamps = [[F.Wd * 0.5, F.Ln * 0.4], [F.Wd * 0.5, F.Ln * 0.75]];
  } else if (rm.role === 'y7' || rm.role === 'y8' || rm.role === 'y78') {
    const n = rm.role === 'y78' ? 10 + r.i(0, 3) : 5 + r.i(0, 3);
    teacherDeskAt(L, F, 1.25);
    s.furniture(() => { for (let k = 0; k < n; k++) { const row = Math.floor(k / 5), c = k % 5; desk(L, F.P(1.4 + c * (F.Wd - 2.6) / 4), rm.q0 + 3.0 + row * 1.25, Math.PI, { k: 0.92, coat: k % 3 ? null : COATS[(k + 2) % COATS.length] }); } });
    s.furniture(() => stack(L, F.P(F.Wd * 0.5), rm.q0 + F.Ln - 0.7, 0, 6, { sheet: RUE.cream }));
    if (open) for (let k = 0; k < Math.min(4, n); k++) { L.spot('sit', F.P(1.4 + k * (F.Wd - 2.6) / 4), 0.38, rm.q0 + 3.0 + 0.49, Math.PI, { tags: ['school', 'kids', 'rue-firstschool'] }); out.spots++; }
    out.lamps = [[F.Wd * 0.5, F.Ln * 0.45]];
  } else if (rm.role === 'shut') {
    // desks two high against the back, chairs upside down on them, a sheet over half, and the dust
    s.furniture(() => { stack(L, F.P(F.Wd * 0.35), rm.q0 + F.Ln - 0.6, 0, 8, { sheet: RUE.cream }); stack(L, F.P(F.Wd * 0.78), rm.q0 + F.Ln - 0.6, 0, 4, {}); stack(L, F.P(0.6), rm.q0 + F.Ln * 0.5, Math.PI / 2, 6, { sheet: rm.study ? null : '#d8d0bc' }); });
    if (rm.study) {
      // the Lodgings' Thirds have room six after six: four desks out of the store, a kettle, curtains of every colour
      s.furniture(() => { for (let k = 0; k < 4; k++) desk(L, F.P(2.2 + (k % 2) * 2.4), rm.q0 + 2.6 + Math.floor(k / 2) * 1.8, Math.PI, { book: COATS[k] }); });
      s.deco(() => { const cl = ctx.look.cloth; for (let k = 0; k < 4; k++) { g.mat('weave', cl[k % cl.length]); const v0 = 0.6 + k * (F.Ln - 1.2) / 4; L.sheet([F.P(0.14), 2.9, rm.q0 + v0], [F.P(0.14), 2.9, rm.q0 + v0 + (F.Ln - 1.2) / 4], [F.P(0.16), 0.9, rm.q0 + v0 + (F.Ln - 1.2) / 4], [F.P(0.16), 0.9, rm.q0 + v0], { sag: 0.05, ripple: 0.04, nu: 3, nv: 3 }); } });
      if (ctx.studyOn) { for (let k = 0; k < 4; k++) L.spot('sit', F.P(2.2 + (k % 2) * 2.4), 0.4, rm.q0 + 2.6 + Math.floor(k / 2) * 1.8 + 0.53, Math.PI, { tags: ['read', 'rue-firstschool'] }); out.lamps = [[F.Wd * 0.45, F.Ln * 0.4]]; }
    }
  } else if (rm.role === 'bed') {
    // two beds, a lamp on the left, a hook, a chair, a basin, a folded towel; the desks under a sheet at the back
    const bagC = rm.guest ? COATS[(ctx.seed + rm.n) % COATS.length] : null;
    s.furniture(() => {
      schoolBed(L, F.P(1.3), rm.q0 + F.Ln * 0.42, rm.side === 0 ? Math.PI / 2 : -Math.PI / 2, { made: true, bag: bagC, blanket: RUE.leaf, towel: RUE.flower });
      schoolBed(L, F.P(1.3), rm.q0 + F.Ln * 0.42 + 2.4, rm.side === 0 ? Math.PI / 2 : -Math.PI / 2, { made: true, blanket: shadeHex(RUE.leaf, 0.85), towel: RUE.white });
      stack(L, F.P(F.Wd * 0.55), rm.q0 + F.Ln - 0.55, 0, 8, { sheet: RUE.cream });
      basin(L, F.P(F.Wd - 1.6), rm.q0 + 0.45, 0);
      L.prop('chair', F.P(2.6), 0, rm.q0 + F.Ln * 0.42 - 1.1, F.aCor, { wood: RUE.fallow, back: 'slat' });
    });
    s.detail(() => {
      // the bedside lamp on a small table on the left of the first bed, and a hook with a coat if there is a guest
      g.mat('wood', RUE.fallow); L.box(F.P(0.35), 0, rm.q0 + F.Ln * 0.42 - 1.55, F.P(0.75), 0.6, rm.q0 + F.Ln * 0.42 - 1.15, { bevel: 0.01 });
      g.mat('cast', RUE.slate); L.cyl(F.P(0.55), 0.6, rm.q0 + F.Ln * 0.42 - 1.35, 0.012, 0.32);
      g.mat('diffuser', '#fff1d0', { emissive: rm.lit ? 3 : 0.2, lamp: true }); L.cyl(F.P(0.55), 0.86, rm.q0 + F.Ln * 0.42 - 1.35, 0.11, 0.14, { r1: 0.07 });
      g.mat('cast', '#7e7a72'); L.tube([[F.P(0.1), 1.7, rm.q0 + 0.9], [F.P(0.22), 1.72, rm.q0 + 0.9]], 0.012, { segs: 4 });
      if (rm.guest) { g.mat('weave', bagC); L.box(F.P(0.12), 1.0, rm.q0 + 0.72, F.P(0.24), 1.68, rm.q0 + 1.08, { bevel: 0.03 }); }
    });
    if (rm.lit) out.lamps = [[0.55, F.Ln * 0.42 - 1.35, 'bed']];
  }
  void someone; void mixHex; void card; void pick;
  await T();
  return out;
}
function teacherDeskAt(L, F, v) { L.s.furniture(() => teacherDesk(L, F.P(F.Wd * 0.62), F.Q ? F.Q(v) : v, 0)); }

// A child's drawing pinned to a wall: paper and a figure in crayon strokes. B is { mat, box, tube } in lot points (the
// scope's own buffer or a mover's); (p, q) the wall face point, along 'p' or 'q', out +1 / -1 the face's side.
export function drawing(B, p, y, q, along, out, seed, big) {
  const w = big ? 0.5 : 0.42, h = big ? 0.38 : 0.32, d = 0.006 * out;
  const at = (u, v) => (along === 'q' ? [p + d * 2, y + v, q + u] : [p + u, y + v, q + d * 2]);
  B.mat('paper', '#f4efe2');
  if (along === 'q') B.box(p, y - h / 2, q - w / 2, p + d, y + h / 2, q + w / 2); else B.box(p - w / 2, y - h / 2, q, p + w / 2, y + h / 2, q + d);
  const C = ['#d6c247', '#7c988e', '#2f3b52', '#c9552e', '#6e2c5a', '#4f6b8a'], k = seed >>> 0;
  const col = (i) => C[(k + i * 3) % C.length];
  // a crayon border all round, and a pin at each top corner
  B.mat('plain', col(5)); B.tube([at(-w / 2 + 0.02, -h / 2 + 0.02), at(w / 2 - 0.02, -h / 2 + 0.02), at(w / 2 - 0.02, h / 2 - 0.02), at(-w / 2 + 0.02, h / 2 - 0.02), at(-w / 2 + 0.02, -h / 2 + 0.02)], 0.006, { segs: 3 });
  B.mat('plain', '#c9552e'); for (const u of [-w / 2 + 0.03, w / 2 - 0.03]) B.box(...boxAt(at(u - 0.01, h / 2 - 0.04), at(u + 0.01, h / 2 - 0.02)));
  // a tall figure with a bag; a stripe of sunline; a name line
  B.mat('plain', col(0)); B.tube([at(-0.06, -0.12), at(-0.02, 0.02), at(0.02, -0.12)], 0.006, { segs: 3 }); B.tube([at(-0.02, 0.02), at(-0.02, 0.1)], 0.006, { segs: 3 });
  B.mat('plain', col(1)); B.tube([at(-0.1, 0.06), at(-0.02, 0.08), at(0.06, 0.04)], 0.006, { segs: 3 });
  const hp = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI * 2; hp.push(at(-0.02 + Math.cos(a) * 0.03, 0.13 + Math.sin(a) * 0.03)); } B.mat('plain', col(2)); B.tube(hp, 0.005, { segs: 3 });
  B.mat('plain', col(3)); B.box(...boxAt(at(0.07, -0.03), at(0.13, 0.05)));
  B.mat('plain', '#d6c247'); B.tube([at(-w / 2 + 0.03, h / 2 - 0.04), at(w / 2 - 0.03, h / 2 - 0.04)], 0.007, { segs: 3 });
  B.mat('plain', col(4)); B.tube([at(-0.12, -h / 2 + 0.05), at(0.12, -h / 2 + 0.05)], 0.005, { segs: 3 });
}
function boxAt(a, b) { return [Math.min(a[0], b[0]) - 0.002, Math.min(a[1], b[1]), Math.min(a[2], b[2]) - 0.002, Math.max(a[0], b[0]) + 0.002, Math.max(a[1], b[1]), Math.max(a[2], b[2]) + 0.002]; }
