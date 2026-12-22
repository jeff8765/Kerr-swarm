// Parts Rue's blight bars and skate menders share: a glass bell over a pie, a shutter behind the glass when a shop is
// shut, felt panels, a ledge with stools, the player's seat at a counter, and each region's corner of a blight bar.
import { cupL, crockL, lidBowlL } from '../../places/lots_shops_food_kit.js';
import { RUE, LIDS, GLAZES, pickBy, hourOf, within } from './lots_shops_kit.js';
import { SHOP_PROPS } from './lots_shops_props.js';

export const PARTS = SHOP_PROPS;

// A glass bell of radius r and height h standing at (lx, y, q), with a brass knob
export function glassBell(s, F, lx, y, q, r, h) {
  const g = s.g, w = F.L(lx, q);
  g.at(w[0], y, w[1], F.th);
  g.mat('plain', '#e4efe9'); g._col[3] = 40; g._mat[3] = 12;
  g.lathe(0, 0, [[r, 0], [r, h * 0.62], [r * 0.86, h * 0.86], [r * 0.48, h * 0.98], [0, h]], { segs: 14, capBottom: false });
  g._col[3] = 255; g.pop();
  s.flush({ glass: true });
  F.draw(s, 'detail', (gg) => { gg.mat('cast', '#b8a878', { rough: -0.2 }); gg.ball(lx, y + h + 0.018, q, 0.022, 0.02, 0.022, { segs: 8, rings: 4 }); gg.lathe(lx, q, [[r + 0.008, y], [r + 0.008, y + 0.012], [r - 0.004, y + 0.012]], { segs: 14, capBottom: false, capTop: false }); });
}

// A slatted shutter behind the glass, drawn down to y0 across the window spans (beds) of the shell
export function shutter(s, F, beds, y0, tint) {
  F.draw(s, 'furniture', (g) => {
    for (const [l0, l1] of beds) {
      g.mat('paint', tint, { rough: -0.05 }); g.box(l0, y0, 0.24, l1, F.H - 0.1, 0.27);
      g.mat('paint', '#1e1d1c'); for (let y = y0 + 0.12; y < F.H - 0.2; y += 0.16) g.box(l0, y, 0.232, l1, y + 0.014, 0.24, { faces: 'z' });
      g.mat('cast', '#8b8476'); g.box(l0, y0 - 0.05, 0.225, l1, y0, 0.285);
    }
  });
}

// Felt panels on battens along a side wall (side -1 or 1) from q0 to q1, between heights y0 and y1
export function feltPanels(s, F, side, q0, q1, cols, y0, y1) {
  const x = side * F.iw;
  F.draw(s, 'deco', (g) => {
    const n = Math.max(1, Math.round((q1 - q0) / 0.9)), w = (q1 - q0) / n;
    for (let i = 0; i < n; i++) { g.mat('felt', cols[i % cols.length]); g.box(Math.min(x, x - side * 0.05), y0, q0 + i * w + 0.03, Math.max(x, x - side * 0.05), y1, q0 + (i + 1) * w - 0.03, { faces: side > 0 ? 'xyYzZ' : 'XyYzZ', bevel: 0.01 }); }
  });
}

// A ledge along a side wall at 1.02 m with stools under it. Returns the stools as seats [{ lx, q, ly }].
export function ledge(s, F, side, q0, q1, o) {
  const x = side * (F.iw - 0.18), seats = [];
  F.draw(s, 'furniture', (g) => {
    g.mat('wood', o.wood || RUE.fallow, { rough: -0.1 }); g.box(x - 0.18, 1.0, q0, x + 0.18, 1.04, q1, { bevel: 0.008 });
    g.mat('cast', o.metal || RUE.slate); for (const q of [q0 + 0.2, q1 - 0.2]) g.box(x + side * 0.12 - 0.015, 0.7, q - 0.015, x + side * 0.12 + 0.015, 1.0, q + 0.015);
  });
  F.solid(s, x - 0.18, 0.95, q0, x + 0.18, 1.04, q1);
  const n = Math.max(1, Math.floor((q1 - q0) / 0.7));
  for (let k = 0; k < n; k++) {
    const q = q0 + 0.35 + k * (q1 - q0 - 0.7) / Math.max(1, n - 1), lx = x - side * 0.5, ly = side * Math.PI / 2;
    F.prop(s, 'rue.barstool', lx, 0, q, ly, { wood: o.seat || RUE.fallow, metal: o.metal || RUE.slate }, o.open ? { spot: { tags: o.tags } } : { noSpots: true });
    seats.push({ lx, q, ly });
  }
  F.draw(s, 'detail', (g) => { for (let k = 0; k < 3; k++) if (o.cups !== false && (k + (o.seed || 0)) % 2 === 0) cupL(g, x, 1.04, q0 + 0.3 + k * (q1 - q0 - 0.6) / 2, GLAZES[k % GLAZES.length], LIDS[(k + 1) % LIDS.length]); });
  return seats;
}

// Sit the player at a seat (local lx, q, facing local ly), eyes at a stool's height
export function sitAt(game, F, seat, eye) {
  if (!game.player || !game.player.sit) return;
  const w = F.L(seat.lx, seat.q);
  game.player.sit({ x: w[0], y: 0, z: w[1], yaw: F.th + seat.ly, eye: eye || 1.42 });
  game.player.yaw = Math.PI - (F.th + seat.ly); game.player.pitch = -0.28;
}
export function standUp(game) { if (game.player && game.player.stand) game.player.stand(); }

// ---------------------------------------------------------------------------------------------------------------
// A blight bar's corner, by region: things along the free side wall (side `sd`, from q0 to q1) and by the door.
// o: { open, seed, pal, clip, doorLx, tags }. Returns { seats: [...], use: { lx, y, q, prompt, lines } | null }.
// ---------------------------------------------------------------------------------------------------------------
export function barCorner(s, F, rid, sd, q0, q1, o) {
  const out = { seats: [], use: null }, x = sd * F.iw, qm = (q0 + q1) / 2, seed = o.seed;
  const dl = o.doorLx, dside = dl > 0 ? -1 : 1, nearDoor = dside * (F.iw - 0.5);
  if (rid === 'kitchens') {
    // a rack of puffed starch cooling, crates of greens under a cloth by the door, the lid tower on a steel shelf
    F.draw(s, 'furniture', (g) => { g.mat('brushed', '#b4b6b2'); g.box(x - sd * 0.45, 0, q0, x - sd * 0.02, 0.06, q0 + 1.1, { faces: 'yYxXzZ' }); for (const y of [0.45, 0.85, 1.25]) g.box(Math.min(x - sd * 0.45, x - sd * 0.02), y, q0, Math.max(x - sd * 0.45, x - sd * 0.02), y + 0.02, q0 + 1.1, { faces: 'yYzZ' }); for (const q of [q0 + 0.02, q0 + 1.08]) for (const xx of [x - sd * 0.44, x - sd * 0.03]) g.box(xx - 0.012, 0, q - 0.012, xx + 0.012, 1.3, q + 0.012); });
    F.solid(s, Math.min(x - sd * 0.45, x), 0, q0, Math.max(x - sd * 0.45, x), 1.3, q0 + 1.1);
    for (const y of [0.47, 0.87, 1.27]) F.prop(s, 'rue.starch', x - sd * 0.24, y, q0 + 0.55, Math.PI / 2, { w: 0.9, n: 4 });
    F.prop(s, 'rue.lidtower', x - sd * 0.24, 0.06, q0 + 1.5, 0, { n: 10, seed: seed % 5 });
    const cq = 0.9, cx = nearDoor;
    F.prop(s, 'crate', cx, 0, cq, 0, { w: 0.5, h: 0.3, d: 0.4, wood: RUE.fallow }); F.prop(s, 'crate', cx, 0.3, cq, 0.2, { w: 0.46, h: 0.26, d: 0.36, wood: '#7a5d42' }, { noCollide: true });
    F.draw(s, 'detail', (g) => { g.mat('weave', RUE.kwhite, { sway: 0.1 }); g.ball(cx, 0.56, cq, 0.27, 0.06, 0.22, { segs: 8, rings: 3, bottom: 0 }); g.mat('leafB', '#ffffff'); g.card(cx + 0.1, 0.56, cq, 0.25, 0.18, 0.4); });
    out.use = { lx: x - sd * 0.6, y: 1.0, q: q0 + 0.55, prompt: 'Look at the trays of puffed starch', lines: [pickBy(seed, 'st', ['Trays of puffed starch cooling on the rack, pale and crisp. Somebody has broken a corner off one, to check.', 'Puffed starch in sheets, cooling. Seconds go in paper bags at 0.05. They crackle. They are not steak. Nothing is.', 'The rack of cooling starch ticks as it cools. A card on it: "Hands off till it stops ticking."', 'Three trays cooling, one tray cut. The cut one is tomorrow\'s crackling. The rest is the day after\'s.'])] };
  } else if (rid === 'shifts') {
    // work boots by the door, a hand lamp, plum cushions on the stools, a shift board of first trains
    F.draw(s, 'detail', (g) => {
      for (let k = 0; k < 3; k++) { const q = 0.7 + k * 0.38; g.mat('plain', ['#2b2622', '#3a3028', '#24221f'][k]); for (const dz of [-0.07, 0.07]) { g.box(nearDoor - 0.1, 0, q + dz - 0.05, nearDoor + 0.18, 0.06, q + dz + 0.05); g.box(nearDoor - 0.1, 0.06, q + dz - 0.05, nearDoor, 0.28, q + dz + 0.05); } }
      g.mat('brushed', RUE.slate); g.cyl(nearDoor + 0.25, 0, 2.0, 0.06, 0.2, { segs: 7 }); g.mat('diffuser', '#ffe6b8', { emissive: o.open ? 1.5 : 0.2 }); g.cyl(nearDoor + 0.25, 0.2, 2.0, 0.05, 0.06, { segs: 7 });
    });
    out.seats = ledge(s, F, sd, q0, q1, { open: o.open, tags: o.tags, seat: RUE.plum, metal: '#24221f', seed });
    if (o.open && o.night) s.glowCard(...(() => { const w = F.L(0, 0.2); return [w[0], 2.6, w[1]]; })(), { face: F.face(Math.PI), color: RUE.pink, size: 1.6, strength: 0.35, follow: 'night' });
    out.use = { lx: nearDoor, y: 0.6, q: 1.1, prompt: 'Look at the boots by the door', lines: [pickBy(seed, 'bt', ['Work boots in pairs by the door, white with vat-line wash at the toes. Their owners are at the counter in socks.', 'Three pairs of boots and a hand lamp. A card on the lamp: "Line Five. Do not move my boots, I am eating."', 'Boots by the door, a mug upturned on the step outside. Morning, says the cook. Night, says everyone else.', 'Boots in a row. One pair has skates tied to it by the laces.'])] };
  } else if (rid === 'lodgings') {
    // borrowed curtains at the window, a slate of toasties paid on, more stools than there is room for
    F.draw(s, 'deco', (g) => { const C = [RUE.flower, RUE.denim, RUE.rose, RUE.plum, RUE.leaf]; let k = 0; for (const [l0, l1] of o.beds) { g.mat(k % 2 ? 'stripe' : 'motif', C[(seed + k) % C.length], { sway: 0.15 }); g.sheet([l0, F.H - 0.3, 0.3], [l0 + Math.min(0.9, (l1 - l0) * 0.45), F.H - 0.3, 0.3], [l0 + Math.min(0.9, (l1 - l0) * 0.45), 0.9, 0.34], [l0, 0.9, 0.34], { nu: 3, nv: 2, ripple: 0.02 }); k++; } });
    out.seats = ledge(s, F, sd, q0, q1, { open: o.open, tags: o.tags, seat: [RUE.flower, RUE.denim, RUE.rose][seed % 3], seed });
    const fq = qm, fx = x - sd * 0.02;
    F.draw(s, 'deco', (g) => { g.mat('slate', '#2e3230'); g.box(Math.min(fx, fx - sd * 0.02), 1.5, fq - 0.35, Math.max(fx, fx - sd * 0.02), 2.0, fq + 0.35, { faces: sd > 0 ? 'x' : 'X' }); g.mat('plain', RUE.chalk); for (let i = 0; i < 4 + (seed % 9); i++) g.box(Math.min(fx - sd * 0.021, fx - sd * 0.024), 1.58 + Math.floor(i / 5) * 0.1, fq - 0.28 + (i % 5) * 0.05, Math.max(fx - sd * 0.021, fx - sd * 0.024), 1.66 + Math.floor(i / 5) * 0.1, fq - 0.27 + (i % 5) * 0.05, { faces: sd > 0 ? 'x' : 'X' }); });
    out.use = { lx: x - sd * 0.7, y: 1.6, q: fq, prompt: 'Read the slate of toasties paid on', lines: ['A slate of chalk marks in fives: toasties paid for by somebody, for whoever is short this week. ' + (4 + (seed % 9)) + ' on it now.', pickBy(seed, 'fw', ['Under it: "Take one, no questions. Pay one on when you can, no questions."', 'Under it, in three hands: "thanks" "thanks" "thank you, whoever you are".', 'Under it: "Shares freed in this quarter this month: 31. Toasties paid on: more than that."', 'Under it: "Not charity. Rota."'])] };
  } else if (rid === 'fallows') {
    // a child's step at the counter, a tub of herbs by the door, small plates with painted rims
    F.prop(s, 'crock', nearDoor, 0, 0.75, 0, { glaze: '#a3563a', h: 0.36, r: 0.2 });
    F.draw(s, 'detail', (g) => { g.mat('leafB', '#ffffff', { sway: 0.3 }); for (let i = 0; i < 4; i++) g.card(nearDoor, 0.34, 0.75, 0.32, 0.3, i * 0.8); });
    out.seats = ledge(s, F, sd, q0, q1, { open: o.open, tags: o.tags, seat: RUE.leaf, seed });
    F.draw(s, 'detail', (g) => { for (let i = 0; i < 6; i++) { g.mat('glaze', RUE.white, { rough: -0.3 }); g.cyl(x - sd * 0.18, 1.04 + i * 0.012, q1 - 0.3, 0.075, 0.01, { segs: 10 }); g.mat('glaze', [RUE.flower, RUE.leaf, RUE.rose][i % 3]); g.cyl(x - sd * 0.18, 1.051 + i * 0.012, q1 - 0.3, 0.078, 0.002, { segs: 10, capBottom: false }); } });
    out.use = { lx: x - sd * 0.6, y: 1.1, q: q1 - 0.3, prompt: 'Look at the small plates', lines: [pickBy(seed, 'sp', ['A stack of small plates with painted rims, for the small ones. There are not many small ones. The plates are hardly chipped.', 'Small plates, six of them. A card: "For Pim, and whoever else. There is mostly Pim."', 'Small plates with yellow rims. The cook says they were bought for a busier year and never needed.', 'Small plates in a stack, the top one with crumbs on it. A child has been in, then.'])] };
  } else if (rid === 'stillwater') {
    // felt down the wall, a reading lamp over the ledge, a book left face down on a stool
    feltPanels(s, F, sd, q0, q1, [RUE.lilac, '#8b8496', '#e2dee8'], 1.15, 2.6);
    out.seats = ledge(s, F, sd, q0, q1, { open: o.open, tags: o.tags, seat: '#6e6880', seed, cups: false });
    if (out.seats.length) { const st = out.seats[0]; F.draw(s, 'detail', (g) => { g.mat('paper', '#ede6d6'); g.box(st.lx - 0.1, 0.74, st.q - 0.07, st.lx + 0.1, 0.77, st.q + 0.07, { bevel: 0.006 }); g.mat('weave', RUE.denim); g.box(st.lx - 0.11, 0.77, st.q - 0.075, st.lx + 0.11, 0.78, st.q + 0.075); }); }
    out.use = { lx: x - sd * 0.7, y: 1.1, q: qm, prompt: 'Look at the book on the stool', lines: [pickBy(seed, 'bk', ['A book face down on a stool, open at the middle. Nobody will move it. Its reader will be back.', 'A book left on the stool, spine cracked, a leaf for a bookmark.', 'A book on the stool and a card under it: "Back after the pool."', 'A book face down. The cook says it has been there since Tuesday and nobody has sat on that stool since.'])] };
  } else if (rid === 'handsels') {
    // a bench with rose cushions where the ledge would be, a cane rack by the door
    const bx = x - sd * 0.3, bq = qm, bw = Math.min(1.8, q1 - q0 - 0.2);
    F.prop(s, 'bench', bx, 0, bq, -sd * Math.PI / 2, { w: +bw.toFixed(1), back: true, wood: RUE.fallow }, o.open ? { spot: { tags: o.tags.concat(['elders']) } } : { noSpots: true });
    F.draw(s, 'detail', (g) => { for (let k = 0; k < 2; k++) { g.mat('knit', [RUE.rose, RUE.cream][k]); g.box(bx - 0.2, 0.46, bq - bw / 2 + 0.2 + k * (bw - 0.6), bx + 0.2, 0.53, bq - bw / 2 + 0.6 + k * (bw - 0.6), { bevel: 0.02 }); } });
    F.draw(s, 'detail', (g) => { g.mat('wood', RUE.fallow); g.box(nearDoor - 0.2, 0.0, 0.5, nearDoor + 0.2, 0.08, 0.7); for (let k = 0; k < 3; k++) { g.mat('wood', ['#6e4e3a', '#3a3028', '#8c6b4c'][k]); g.tube([[nearDoor - 0.12 + k * 0.12, 0.08, 0.6], [nearDoor - 0.12 + k * 0.12, 0.9, 0.6], [nearDoor - 0.12 + k * 0.12 + 0.06, 0.95, 0.6]], 0.012, { segs: 4 }); } });
    out.use = { lx: x - sd * 0.8, y: 1.0, q: bq, prompt: 'Look at the bench', lines: [pickBy(seed, 'bn', ['A bench with rose cushions, for whoever would rather not climb a stool. Most of the regulars would rather not.', 'Cushions on the bench, one of them knitted in the colours of somebody\'s handing-down year.', 'The bench is worn pale at both ends and dark in the middle, where nobody sits, because the ends are nearer the door and the counter.', 'A cane hooked on the bench end, and a card: "Mine. I will be back for my pie."'])] };
  } else {
    // the Middlings: plain, a fern in a pot, the ledge
    F.prop(s, 'plant', nearDoor, 0, 0.7, 0, { kind: 'fern', size: 1.1, pot: RUE.grey });
    out.seats = ledge(s, F, sd, q0, q1, { open: o.open, tags: o.tags, seat: RUE.grey, seed });
    out.use = null;
  }
  void crockL; void lidBowlL; void hourOf; void within;
  return out;
}
