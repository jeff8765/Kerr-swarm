// special.bandhall: the band hall (content/drums/sloe.md, section 5). 36 to 58 m by 32 to 36 m, seven metres inside
// (the room rises into the deck above, as an extra-large special may). Two felt doors with a lock between; horn racks
// the length of one long wall (trombones of 4.9 m on pegs, tubas of 9.9 m coiled twice, long horns of 6.6 m); a
// gallery 4 m up along the back wall; chairs in arcs round a conductor's box; painted felt baffles overhead; the
// slide-runner's rail. By the door stands a rank of six heralds graded like pipes: the player sounds one, and the
// rank answers (the band at rehearsal, a child's band after school, one player by day, nobody at night).
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast, choose } from '../../places/lots_market_kit.js';
import { Rng, mixHex, shadeHex } from '../../core/util.js';
import { SL, pick, someone, firstOf, regionOf, lookNow, within, hourOf, dayOf, found, custom, tally, bump, sfx, listenerAt, rollQ, shell, windows, feltWalls, roomBed } from './lots_special_kit.js';
import { drawer, trombone, tuba, longHorn, rankHorn, railTrombone } from './lots_special_bandhall_parts.js';
import { HALL_SUBS, whyLines, hireLine, scoreLines, COMPLAINTS, RANK, noteName, rankLen, oldLen, ANSWER, ROD, ROD_CHILD, LIBRARIAN, FRIDAY, NIGHT, TUBA, DRUM } from './lots_special_bandhall_words.js';

const H = 7.0, GY = 4.0;

// The free stretches of [a, b] once the cuts [[c0, c1] ...] are taken out.
function free(a, b, cuts) {
  let out = [[a, b]];
  for (const c of cuts) { const nx = []; for (const s of out) { if (c[1] <= s[0] || c[0] >= s[1]) { nx.push(s); continue; } if (c[0] > s[0]) nx.push([s[0], c[0]]); if (c[1] < s[1]) nx.push([c[1], s[1]]); } out = nx; }
  return out;
}

registerLot('special.bandhall', async (s, lot, plan, game, tick) => {
  const L = local(s, lot), g = s.g, W = L.W, D = L.D, info = plan.info, seed = lot.seed >>> 0, r = new Rng(seed);
  const T0 = meter(s, game, 'bandhall ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const reg = regionOf(info), rg = reg === 'unsigned' ? 'unsigned' : 'woodtable', kids = rg === 'woodtable';
    const look = lookNow(seed + info.style);
    // the hours: rehearsal 16:00 to 22:00 (Friday the band is at the Din); the children's band 15:30 to 18:30
    const phaseAt = (gm) => {
      const h = hourOf(gm), fri = dayOf(gm) === 'Friday';
      if (kids) return within(h, 15.5, 18.5) ? 'children' : within(h, 8, 20) ? 'practice' : 'night';
      if (within(h, 16, 22) && !fri) return 'band';
      return within(h, 9, 23) ? 'practice' : 'night';
    };
    const ph0 = phaseAt(game), lit0 = ph0 !== 'night', fri0 = dayOf(game) === 'Friday';
    // the plan: which long wall holds the racks, where the door is, the order of the rack
    const side = (seed >>> 1) & 1, pr = (d) => (side ? W - d : d), sg = side ? -1 : 1;
    const bx = (d0, y0, q0, d1, y1, q1, o) => { const a = pr(d0), b = pr(d1); L.box(Math.min(a, b), y0, q0, Math.max(a, b), y1, q1, o); };
    const sx = (d0, y0, q0, d1, y1, q1) => { const a = pr(d0), b = pr(d1); L.solid(Math.min(a, b), y0, q0, Math.max(a, b), y1, q1); };
    const pd = W * [0.55, 0.64, 0.47][seed % 3], dW = 2.2;
    const tubasFirst = ((seed >>> 3) & 1) === 1;
    const brassOf = (k) => pick(seed, 60 + k, [SL.brass, SL.brass, '#c9a24a', '#c8ccd0', '#b07a3a']);
    const qr0 = 4.2, qr1 = D - 3.4, gq = D - 2.6;
    const name = info.name || 'The block';
    const librarian = someone(r), conductor = someone(r);

    // ---------------- the shell ----------------
    T0.lap('shell');
    const rackCut = side ? [W - 5.0, W] : [0, 5.0];
    const wins = free(1.2, W - 1.2, [[pd - dW / 2 - 2.2, pd + dW / 2 + 2.2], rackCut]).reduce((a, sp) => a.concat(windows(sp[0], sp[1], 1.5, 1.6)), []);
    const wall = mixHex(look.pal.wall, kids ? SL.birch : '#cfc2b0', 0.4);
    const sh = await shell(L, lot, { H, floor: ['planks', kids ? '#9a7a58' : '#7a5c44'], ceil: ['panel', '#3a3c44'], wall, dado: { h: 1.0, mat: 'panel', tint: shadeHex(look.pal.dado, 0.9) },
      door: [pd - dW / 2, dW, 2.7], wins, fin: Object.assign({}, look.fin), frame: look.pal.frame, doorTint: SL.vermilion,
      fascia: { kind: 'fascia', text: 'BAND HALL', sub: name + ' · ' + pick(seed, 1, HALL_SUBS[rg]), palette: look.pal.sign }, fasciaW: 4.0 }, T);
    const clip = sh.clip;
    const feltCols = kids ? [SL.lichen, SL.oatmeal, SL.moss, '#9a8e7a'] : [SL.bloom, SL.vermilion, SL.yew, '#6a4e3e', SL.brass];
    feltWalls(L, 2.2, 6.5, feltCols, seed, { layers: kids ? 3 : 2, q0: 4.0 });
    await T();
    T0.lap('walls');

    // ---------------- the lock: two felt doors with a short room between ----------------
    const lk0 = pd - 2.0, lk1 = pd + 2.0, lq = 3.4;
    s.structure(() => {
      g.mat('felt', kids ? SL.moss : SL.bloom);
      L.box(lk0 - 0.12, 0, 0.34, lk0, 3.0, lq + 0.12, { bevel: 0.02 }); L.box(lk1, 0, 0.34, lk1 + 0.12, 3.0, lq + 0.12, { bevel: 0.02 });
      L.box(lk0 - 0.12, 3.0, 0.34, lk1 + 0.12, 3.12, lq + 0.12);
      L.box(lk0, 0, lq, pd - 1.0, 3.0, lq + 0.12); L.box(pd + 1.0, 0, lq, lk1, 3.0, lq + 0.12); L.box(pd - 1.0, 2.6, lq, pd + 1.0, 3.0, lq + 0.12);
      // quilted ribs on the lock's faces, so the felt reads as padding
      g.mat('felt', shadeHex(kids ? SL.moss : SL.bloom, 0.8));
      for (let q = 0.8; q < lq; q += 0.6) { L.box(lk0 - 0.15, 0.1, q - 0.02, lk0 + 0.03, 2.9, q + 0.02); L.box(lk1 - 0.03, 0.1, q - 0.02, lk1 + 0.15, 2.9, q + 0.02); }
      // the inner door's two felt leaves, standing open into the hall
      g.mat('felt', SL.vermilion);
      L.box(pd - 1.0, 0.02, lq + 0.12, pd - 0.94, 2.55, lq + 0.98, { bevel: 0.015 }); L.box(pd + 0.94, 0.02, lq + 0.12, pd + 1.0, 2.55, lq + 0.98, { bevel: 0.015 });
      g.mat('brushed', SL.brass); for (const p of [pd - 0.9, pd + 0.9]) L.box(p - 0.03, 1.0, lq + 0.86, p + 0.03, 1.12, lq + 0.92);
    });
    L.solid(lk0 - 0.12, 0, 0.34, lk0, 3.0, lq + 0.12); L.solid(lk1, 0, 0.34, lk1 + 0.12, 3.0, lq + 0.12);
    L.solid(lk0, 0, lq, pd - 0.94, 3.0, lq + 0.98); L.solid(pd + 0.94, 0, lq, lk1, 3.0, lq + 0.98);
    await T();
    T0.lap('lock');

    // ---------------- the racks along the long wall ----------------
    const segLen = qr1 - qr0, fT = kids ? 0.75 : [0.55, 0.62, 0.5][(seed >>> 5) % 3];
    const tq = tubasFirst ? [qr0 + segLen * (1 - fT), qr1] : [qr0, qr0 + segLen * fT];
    const uq = tubasFirst ? [qr0, qr0 + segLen * (1 - fT) - 0.4] : [qr0 + segLen * fT + 0.4, qr1];
    s.structure(() => {
      g.mat('wood', SL.bark); bx(0.22, 0.25, qr0 - 0.2, 0.34, 4.25, qr1 + 0.2, { bevel: 0.01 });
      g.mat('wood', shadeHex(SL.bark, 0.8)); for (let q = qr0; q <= qr1 + 0.01; q += (qr1 - qr0) / Math.max(1, Math.round((qr1 - qr0) / 2.6))) bx(0.2, 0.25, q - 0.05, 0.4, 4.25, q + 0.05);
    });
    const X = drawer(L), rows = kids ? [1.0, 1.6, 2.2, 2.8] : [1.0, 1.6, 2.2, 2.8, 3.45];
    let hung = 0, longest = 9.9;
    const nCol = Math.max(1, Math.floor((tq[1] - tq[0]) / 2.6));
    s.furniture(() => {
      for (let c = 0; c < nCol; c++) {
        const q0 = tq[0] + c * (tq[1] - tq[0]) / nCol + 0.55;
        for (let k = 0; k < rows.length; k++) {
          const y = rows[k];
          g.mat('wood', '#8a6a4a'); bx(0.34, y - 0.08, q0 + 0.25, 0.62, y - 0.04, q0 + 0.31); bx(0.34, y - 0.08, q0 + 1.05, 0.62, y - 0.04, q0 + 1.11);
          if (r.f(0, 1) < (kids ? 0.25 : 0.14)) continue;          // out on hire, or out with its player
          trombone(X, pr(0.5), y, q0, 1, { brass: brassOf(c * 5 + k), ext: r.f(0, 1) < 0.2 ? r.f(0.1, 0.5) : 0 });
          hung++;
        }
      }
    });
    await T();
    // the tubas on a plinth, and the long horns hung over them
    const nTu = Math.max(1, Math.floor((uq[1] - uq[0]) / 1.7));
    s.structure(() => { g.mat('wood', SL.bark); bx(0.34, 0, uq[0], 1.7, 0.36, uq[1], { bevel: 0.02 }); });
    sx(0.34, 0, uq[0], 1.7, 0.36, uq[1]);
    s.furniture(() => {
      for (let k = 0; k < nTu; k++) {
        const q = uq[0] + (k + 0.5) * (uq[1] - uq[0]) / nTu;
        if (kids && k % 2) continue;
        tuba(X, pr(1.0), q, 0.42, 0.42, side ? 0 : Math.PI, { brass: brassOf(30 + k) });
      }
      const nLh = Math.max(1, Math.floor((uq[1] - uq[0]) / 3.9));
      for (let k = 0; k < nLh; k++) for (const y of [3.0, 3.75]) {
        if (r.f(0, 1) < 0.2) continue;
        const q = uq[0] + k * (uq[1] - uq[0]) / nLh + 0.2;
        g.mat('wood', '#8a6a4a'); bx(0.34, y - 0.3, q + 0.6, 0.62, y - 0.26, q + 0.66); bx(0.34, y - 0.3, q + 2.4, 0.62, y - 0.26, q + 2.46);
        longHorn(X, pr(0.5), y, q, 1, 6.6, { brass: brassOf(40 + k) });
      }
    });
    await T();
    T0.lap('racks');
    // ---------------- the slide-runner's rail, and the practice trombone on it ----------------
    const rq0 = tq[0] + 0.4, rq1 = tq[1] - 0.4, railD = 2.1;
    s.structure(() => {
      g.mat('brushed', SL.brass, { rough: -0.2 });
      bx(railD - 0.14, 0, rq0, railD - 0.1, 0.012, rq1, { faces: 'Y' }); bx(railD + 0.1, 0, rq0, railD + 0.14, 0.012, rq1, { faces: 'Y' });
      g.mat('wood', SL.bark); for (let q = rq0; q <= rq1; q += 0.6) bx(railD - 0.16, 0, q - 0.03, railD + 0.16, 0.008, q + 0.03, { faces: 'Y' });
    });
    const tsQ = rq0 + Math.min(3.0, (rq1 - rq0) * 0.3), tsD = 1.25;
    const slide = railTrombone(L, pr(tsD), 1.3, tsQ, 1, sg);
    L.prop('stool', pr(tsD), 0, tsQ - 0.55, 0, { wood: SL.bark }, { noSpots: true });
    await T();
    T0.lap('rail');

    // ---------------- the gallery along the back wall, 4 m up ----------------
    const stD0 = W - 1.35, stD1 = W - 0.2, stQ0 = gq - 20 * 0.29;
    s.structure(() => {
      g.mat('planks', '#6a5040'); bx(0.3, GY - 0.22, gq, W - 0.2, GY, D - 0.16);
      g.mat('felt', kids ? SL.lichen : SL.vermilion); bx(0.3, GY - 0.6, gq - 0.06, W - 0.2, GY - 0.22, gq + 0.02, { bevel: 0.01 });
      g.mat('cast', SL.black);
      for (let d = 1.4; d < W - 0.5; d += 4.4) bx(d - 0.09, 0, gq - 0.04, d + 0.09, GY - 0.22, gq + 0.14);
      for (let d = 0.6; d < W - 0.3; d += 1.5) bx(d - 0.025, GY, gq + 0.03, d + 0.025, GY + 1.0, gq + 0.08);
      bx(0.3, GY + 0.5, gq + 0.03, W - 0.2, GY + 0.54, gq + 0.08);
      g.mat('felt', kids ? SL.moss : SL.bloom); bx(0.3, GY + 0.98, gq - 0.02, W - 0.2, GY + 1.08, gq + 0.13, { bevel: 0.02 });
      // the stair up the far wall
      g.mat('planks', '#6a5040');
      for (let k = 0; k < 20; k++) bx(stD0, k * 0.2, stQ0 + k * 0.29, stD1, (k + 1) * 0.2, stQ0 + (k + 1) * 0.29 + 0.02);
      g.mat('cast', SL.black); L.tube([[pr(stD0 + 0.05), 1.0, stQ0], [pr(stD0 + 0.05), GY + 1.0, gq]], 0.025, { segs: 5 });
    });
    for (let d = 1.4; d < W - 0.5; d += 4.4) sx(d - 0.1, 0, gq - 0.05, d + 0.1, GY, gq + 0.15);
    sx(stD0, 0, stQ0, stD1, GY, gq);
    // long horns leaning out from the gallery rail, bells over the hall (none, one, two or three)
    const nGal = kids ? (seed % 2) : (seed >>> 6) % 4, galD = [];
    s.furniture(() => { for (let k = 0; k < nGal; k++) { const d = W * (0.3 + 0.18 * k) + (seed % 5) * 0.4; galD.push(d); longHorn(X, pr(d), GY + 1.15, gq - 1.0, 1, 6.6, { brass: brassOf(50 + k), bellR: 0.24 }); } });
    await T();
    T0.lap('gallery');

    // ---------------- the chairs in arcs round the conductor's box ----------------
    const fd0 = 3.4, fd1 = W - 2.2, pcD = (fd0 + fd1) / 2, pc = pr(pcD), qc = Math.max(6.2, D * (kids ? 0.4 : 0.34));
    const radii = (kids ? [2.8, 4.0, 5.2, 6.4] : [3.0, 4.3, 5.6, 6.9, 8.2, 9.5]).filter((R) => qc + R < gq - 0.8), span = kids ? 1.0 : 1.05;
    const chairs = [], tubaChairs = [];
    for (let k = 0; k < radii.length; k++) {
      const R = radii[k], n = Math.max(3, Math.floor(R * span * 2 / 1.1));
      for (let i = 0; i < n; i++) {
        const th = -span + (i + 0.5) * span * 2 / n, p = pc + R * Math.sin(th), q = qc + R * Math.cos(th);
        const d = side ? W - p : p;
        if (d < fd0 || d > fd1 || q > gq - 0.8 || q < 3.9) continue;
        const a = Math.atan2(pc - p, qc - q);
        const isTuba = !kids && k === radii.length - 1 && Math.abs(th) < 0.42;
        chairs.push({ p, q, a, k, isTuba });
        if (isTuba) tubaChairs.push(chairs[chairs.length - 1]);
      }
    }
    const chairWood = pick(seed, 70, ['#6b4a2f', '#5a3e2a', '#7a5a3a']), seatC = pick(seed, 71, ['#d9c08a', SL.vermilion, SL.bloom, SL.moss]);
    for (let i = 0; i < chairs.length; i++) {
      const c = chairs[i];
      if (kids && c.k === 0) L.prop('stool', c.p, 0, c.q, c.a, { wood: chairWood, h: 0.4 }, { noSpots: true });
      else L.prop('chair', c.p, 0, c.q, c.a, { wood: chairWood, seat: seatC, back: 'slat' }, { noSpots: true });
      if (i % 12 === 11) await T();
    }
    // music stands, one to each pair; the tubas coiled round their chairs
    s.detail(() => {
      for (let i = 0; i < chairs.length; i += 2) {
        const c = chairs[i], sp = c.p + Math.sin(c.a) * 0.6, sq = c.q + Math.cos(c.a) * 0.6;
        L.at(sp, 0, sq, c.a + Math.PI, (gg) => {
          gg.mat('cast', SL.black); gg.tube([[0, 0.02, 0], [0, 1.0, 0]], 0.012, { segs: 5 }); gg.tube([[-0.18, 0.01, 0.1], [0, 0.04, 0], [0.18, 0.01, 0.1]], 0.008, { segs: 4 });
          gg.quad([-0.24, 0.98, 0.02], [0.24, 0.98, 0.02], [0.24, 1.3, -0.08], [-0.24, 1.3, -0.08], { double: true });
        });
      }
    });
    s.furniture(() => { for (const c of tubaChairs) tuba(X, c.p, c.q, 0.55, 0.52, c.a + Math.PI * 0.75, { brass: brassOf(80 + chairs.indexOf(c)) }); });
    // the conductor's box, its rail and its stand; the drum at the end of the fourth arc
    s.furniture(() => {
      g.mat('wood', SL.bark); L.box(pc - 0.65, 0, qc - 0.65, pc + 0.65, 0.32, qc + 0.65, { bevel: 0.03 });
      g.mat('felt', SL.vermilion); L.box(pc - 0.6, 0.32, qc - 0.6, pc + 0.6, 0.34, qc + 0.6);
      g.mat('brushed', SL.brass); L.tube([[pc - 0.6, 0.34, qc + 0.2], [pc - 0.6, 1.2, qc + 0.2], [pc - 0.6, 1.2, qc - 0.6], [pc + 0.6, 1.2, qc - 0.6], [pc + 0.6, 1.2, qc + 0.2], [pc + 0.6, 0.34, qc + 0.2]], 0.02, { segs: 6 });
    });
    L.at(pc, 0.34, qc + 0.45, 0, (gg) => { gg.mat('cast', SL.black); gg.tube([[0, 0, 0], [0, 1.0, 0]], 0.014, { segs: 5 }); gg.quad([-0.3, 0.98, 0.02], [0.3, 0.98, 0.02], [0.3, 1.32, 0.12], [-0.3, 1.32, 0.12], { double: true }); });
    L.solid(pc - 0.65, 0, qc - 0.65, pc + 0.65, 0.34, qc + 0.65);
    const drumR = radii[Math.min(3, radii.length - 1)], dth = span + 0.18, drP = pc + drumR * Math.sin(dth * -sg), drQ = qc + drumR * Math.cos(dth);
    s.furniture(() => {
      g.mat('wood', SL.vermilion); rollQ(L, drP, 0.42, drQ - 0.22, drQ + 0.22, 0.34, 14);
      g.mat('plain', '#e8e2d0'); rollQ(L, drP, 0.42, drQ - 0.235, drQ - 0.22, 0.33, 14); rollQ(L, drP, 0.42, drQ + 0.22, drQ + 0.235, 0.33, 14);
      g.mat('cast', SL.black); L.box(drP - 0.3, 0, drQ - 0.18, drP + 0.3, 0.1, drQ + 0.18);
      g.mat('wood', '#c8b090'); L.cyl(drP + 0.55, 0.5, drQ, 0.17, 0.14, { segs: 12 }); g.mat('cast', SL.black); L.cyl(drP + 0.55, 0, drQ, 0.02, 0.5, { segs: 5 });
    });
    L.solid(drP - 0.36, 0, drQ - 0.25, drP + 0.36, 0.78, drQ + 0.25);
    await T();
    T0.lap('arcs');
    // ---------------- the rank of six heralds by the door, graded like pipes ----------------
    const rankDir = pc > pd ? -1 : 1, rkQ = 4.6, rkStep = 0.8, longFirst = ((seed >>> 7) & 1) === 1;
    const rkP = (k) => pd + rankDir * (2.7 + (longFirst ? k : 5 - k) * rkStep);
    const rkMid = pd + rankDir * (2.7 + 2.5 * rkStep);
    s.structure(() => {
      g.mat('wood', SL.bark); L.box(Math.min(rkP(0), rkP(5)) - 0.5, 0, rkQ - 0.28, Math.max(rkP(0), rkP(5)) + 0.5, 0.3, rkQ + 0.28, { bevel: 0.02 });
      g.mat('felt', kids ? SL.moss : SL.bloom); L.box(Math.min(rkP(0), rkP(5)) - 0.45, 0.3, rkQ - 0.24, Math.max(rkP(0), rkP(5)) + 0.45, 0.32, rkQ + 0.24);
      g.mat('cast', SL.black); L.box(Math.min(rkP(0), rkP(5)) - 0.5, 1.0, rkQ + 0.2, Math.max(rkP(0), rkP(5)) + 0.5, 1.04, rkQ + 0.24);
    });
    L.solid(Math.min(rkP(0), rkP(5)) - 0.5, 0, rkQ - 0.28, Math.max(rkP(0), rkP(5)) + 0.5, 1.1, rkQ + 0.28);
    const rank = [];
    for (let k = 0; k < 6; k++) rank.push(rankHorn(L, rkP(k), rkQ, rankLen(k), -1, { brass: k === (seed % 6) ? '#c8ccd0' : SL.brass }));
    await T();
    T0.lap('rank');
    // the board above the rank, on the front wall; the complaints box by the lock; the scores slate by the box
    L.sign({ kind: 'board', title: 'WHY THE HORNS ARE LONG', lines: whyLines(seed, 9.9), palette: [SL.slate, SL.chalk, SL.brass] }, rkMid, 3.4, 0.42, [0, 1], { w: 2.1, h: 1.25 });
    await T();
    T0.lap('board');
    const cbP = pd - rankDir * 1.5;
    s.furniture(() => { g.mat('wood', SL.bark); L.box(cbP - 0.22, 1.1, lq + 0.12, cbP + 0.22, 1.5, lq + 0.4, { bevel: 0.015 }); g.mat('cast', '#3a3a3a'); for (let k = 0; k < 5; k++) L.box(cbP - 0.18 + k * 0.09, 1.49, lq + 0.2, cbP - 0.16 + k * 0.09, 1.515, lq + 0.32); g.mat('cast', SL.black); L.box(cbP - 0.1, 1.38, lq + 0.4, cbP + 0.1, 1.4, lq + 0.405); });
    L.sign({ kind: 'plate', text: 'COMPLAINTS', lines: ['QUIET HOUR 3 TO 4 A.M. (TRY IT)'] }, cbP, 1.75, lq + 0.14, [0, 1], { w: 0.56, h: 0.22 });
    await T();
    T0.lap('plate');
    const slP = pc - sg * 1.7, slQ = qc - 0.5;
    s.furniture(() => { g.mat('wood', SL.bark); L.tube([[slP - 0.3, 0, slQ + 0.12], [slP, 1.75, slQ]], 0.02, { segs: 5 }); L.tube([[slP + 0.3, 0, slQ + 0.12], [slP, 1.75, slQ]], 0.02, { segs: 5 }); L.tube([[slP, 0, slQ + 0.45], [slP, 1.6, slQ + 0.02]], 0.018, { segs: 5 }); L.box(slP - 0.4, 0.78, slQ - 0.05, slP + 0.4, 0.82, slQ + 0.14); });
    L.sign({ kind: 'chalk', title: 'SCORES', lines: scoreLines(seed) }, slP, 1.3, slQ - 0.02, [0, -1], { w: 0.72, h: 0.95 });
    await T();
    // the parts librarian's desk in the corner by the racks, the parts on shelves behind
    s.furniture(() => {
      g.mat('wood', '#6a4a32'); bx(2.2, 0.72, 1.55, 3.9, 0.77, 2.25, { bevel: 0.01 }); bx(2.25, 0, 2.1, 3.85, 0.72, 2.2); bx(2.25, 0, 1.6, 2.35, 0.72, 2.2); bx(3.75, 0, 1.6, 3.85, 0.72, 2.2);
      g.mat('wood', SL.bark); for (let k = 0; k < 5; k++) bx(0.45, 0.2 + k * 0.45, 0.38, 4.4, 0.24 + k * 0.45, 0.72);
      bx(0.4, 0, 0.38, 0.45, 2.2, 0.72); bx(4.4, 0, 0.38, 4.45, 2.2, 0.72);
      for (let k = 0; k < 5; k++) for (let i = 0; i < 26; i++) { if (r.f(0, 1) < 0.15) continue; g.mat('plain', pick(seed + i, 72 + k, ['#e8e0c8', '#c8b890', SL.vermilion, SL.bloom, '#8a9a84'])); const d = 0.55 + i * 0.145; bx(d, 0.24 + k * 0.45, 0.42, d + 0.11, 0.24 + k * 0.45 + r.f(0.28, 0.36), 0.68); }
      g.mat('plain', '#ece4cc'); bx(2.6, 0.77, 1.7, 3.0, 0.8, 2.0); g.mat('brushed', '#e0dccf'); bx(3.3, 0.77, 1.75, 3.5, 0.82, 1.9);
    });
    sx(2.2, 0, 1.55, 3.9, 0.8, 2.25); sx(0.4, 0, 0.36, 4.45, 2.2, 0.74);
    L.prop('chair', pr(3.05), 0, 1.15, 0, { wood: chairWood, back: 'slat' }, { noSpots: true });
    await T();
    // painted felt baffles overhead, hung in rows across the hall
    const paints = kids ? [SL.brass, SL.lichen, SL.vermilion, '#7a9ab0'] : [SL.vermilion, SL.brass, SL.chalk, SL.bloom, '#2f5a4e'];
    s.deco(() => {
      let n = 0;
      for (let q = 5.2; q < gq - 0.8; q += 3.4) for (let j = 0; j < 3; j++) {
        const w3 = (W - 1.4) / 3, d0 = 0.7 + j * w3 + 0.3, d1 = 0.7 + (j + 1) * w3 - 0.3, p0 = Math.min(pr(d0), pr(d1)), p1 = Math.max(pr(d0), pr(d1));
        g.mat('felt', pick(seed + n, 74, [SL.oatmeal, '#cfc6b0', SL.birch]));
        L.quad([p0, 5.7, q - 0.6], [p1, 5.7, q - 0.6], [p1, 6.3, q + 0.6], [p0, 6.3, q + 0.6], { double: true });
        const c1 = paints[(n + seed) % paints.length], c2 = paints[(n + seed + 2) % paints.length], m = (p0 + p1) / 2;
        g.mat('paint', c1); L.quad([p0 + 0.2, 5.688, q - 0.55], [m - 0.1, 5.688, q - 0.55], [m - 0.1, 6.288, q + 0.55], [p0 + 0.2, 6.288, q + 0.55], { double: true });
        g.mat('paint', c2); L.quad([m + 0.1, 5.688, q - 0.55], [p1 - 0.2, 5.688, q - 0.55], [p1 - 0.2, 6.288, q + 0.55], [m + 0.1, 6.288, q + 0.55], { double: true });
        g.mat('cast', SL.black); L.tube([[p0 + 0.3, 6.3, q + 0.6], [p0 + 0.3, H - 0.02, q + 0.6]], 0.008, { segs: 4 }); L.tube([[p1 - 0.3, 5.7, q - 0.6], [p1 - 0.3, H - 0.02, q - 0.6]], 0.008, { segs: 4 });
        n++;
      }
    });
    await T();
    T0.lap('things');

    // ---------------- light: warm panels over the arcs and the racks, a spot on the rank ----------------
    const pw = (on) => (lit0 ? on : 0.12);
    for (const [dp, dq] of [[-3.2, 2.6], [3.2, 2.6], [-3.6, 6.2], [3.6, 6.2]]) L.lamp('panel', pc + dp, 5.2, qc + dq, { w: 1.8, d: 0.5, K: 3200, power: pw(2.0) * (ph0 === 'band' || ph0 === 'children' ? 1 : 0.7), clip, range: 11 });
    for (const f of [0.3, 0.75]) L.lamp('panel', pr(3.0), 5.0, qr0 + (qr1 - qr0) * f, { w: 2.0, d: 0.4, K: 3400, power: pw(1.6), clip, range: 9 });
    for (const f of [0.3, 0.7]) L.lamp('bulb', W * f, GY - 0.3, gq + 1.2, { clip, power: pw(0.6), K: 3000, range: 5 });
    L.lamp('spot', rkMid, 4.6, 2.2, { K: 3000, power: lit0 ? 1.6 : 0.6, clip, range: 7, to: [rkMid, 1.4, rkQ] });
    L.lamp('globe', pd, 3.0, 1.9, { drop: 0.3, K: 2900, power: 0.5, clip, r: 0.12 });
    L.lamp('bulb', pr(3.0), 1.6, 1.85, { clip, power: lit0 ? 0.35 : 0.08, K: 2800, range: 3 });
    L.glowBox(0, 0, 0.3, W, H, D, { sky: '#f2e6d2', ground: '#7a5c44', power: lit0 ? 0.35 : 0.08 });
    await T();
    T0.lap('light');
    // ---------------- people ----------------
    const tag = (x) => ({ tags: ['bandhall'].concat(x) });
    if (ph0 === 'band' || ph0 === 'children') {
      for (const c of chairs) if (c.isTuba || r.f(0, 1) < (kids ? 0.55 : 0.6)) L.spot('sit', c.p, 0.46, c.q, c.a, tag(kids ? ['child', 'perform'] : ['perform', c.isTuba ? 'tuba' : 'horn']));
      L.spot('perform', pc, 0.34, qc, 0, tag(['conductor']));
      if (!kids) { L.spot('perform', drP + 0.35, 0, drQ - 0.6, 0, tag(['drum'])); for (const d of galD) L.spot('perform', pr(d), GY, D - 1.4, Math.PI, tag(['gallery', 'horn'])); }
      else for (const dq of [1.6, 3.2]) L.spot('work', pr(railD), 0, tsQ + dq, 0, tag(['slide', 'child']));
    } else if (ph0 === 'practice') {
      for (let k = 0; k < 2; k++) { const c = chairs[(seed + k * 7) % Math.max(1, chairs.length)]; if (c) L.spot('sit', c.p, 0.46, c.q, c.a, tag(['perform', 'horn'])); }
      L.spot('perform', pr(2.9), 0, uq[0] + 1.2, side ? Math.PI / 2 : -Math.PI / 2, tag(['horn']));
      if (hourOf(game) >= 15) L.spot('work', pr(railD), 0, tsQ + 1.8, 0, tag(['slide', 'child']));
    }
    if (ph0 !== 'night') L.spot('work', pr(3.05), 0, 1.25, 0, tag(['librarian']));
    L.path([[pd, -0.7], [pd, lq + 1.4], [pd, qc - 1.2]], { width: 1.4 });
    L.path([[rkMid, rkQ - 1.0], [pd, rkQ - 1.0], [pr(railD + 1.0), rkQ - 1.0], [pr(railD + 1.0), qr1]], { width: 1.0 });
    L.path([[pr(3.05), 2.6], [pr(3.05), rkQ - 1.0]], { width: 0.9 });
    await T();

    // ---------------- what moves: the rank's horns lift as they speak and hum with their notes; the slide runs ----------------
    let t = 0, slideT = -1, hushUntil = -1;
    const lift = rank.map(() => ({ until: -1, amt: 0, cur: 0 }));
    const speak = (k, dur, amt, delay) => { const o = lift[k]; setTimeout(() => { o.until = t + dur; o.amt = amt; }, (delay || 0) * 1000); };
    const slideExt = (u) => (u < 2 ? 1.05 * (0.5 - 0.5 * Math.cos(Math.PI * u / 2)) : u < 2.4 ? 1.05 : u < 4.2 ? 1.05 * (0.5 + 0.5 * Math.cos(Math.PI * (u - 2.4) / 1.8)) : 0);
    s.every((dt) => {
      t += dt;
      for (let k = 0; k < rank.length; k++) {
        const o = lift[k], m = rank[k]; if (!m) continue;
        const want = t < o.until ? o.amt : 0; o.cur += (want - o.cur) * Math.min(1, dt * 6);
        if (o.cur > 0.001 || want > 0) m.by(0, o.cur + (want > 0 ? 0.003 * Math.sin(t * 70 + k) : 0), 0); else m.home();
      }
      if (slideT >= 0 && slide) { slideT += dt; slide.by(0, 0, slideExt(slideT)); if (slideT > 4.3) { slideT = -1; slide.home(); } }
    });
    roomBed(s, game, lot, info, {
      night: { bed: 'quiet', sound: { own: true, crowd: 0.04, add: [{ kind: 'machine', machine: 'fan', level: 0.25 }] } },
      practice: { bed: 'hall', sound: { own: true, crowd: 0.25, add: [{ kind: 'calls', notes: [46, 53, 58], every: 7, count: 1, length: 2.5 }, { kind: 'chalk' }] } },
      band: { bed: 'hall', sound: { own: true, crowd: 0.6, add: [{ kind: 'calls', notes: [41, 46, 53, 57, 60, 65], every: 2.2, count: 5, length: 3 }, { kind: 'sfx', names: ['drum-tap'], perSecond: 0.8 }] } },
      children: { bed: 'hall', sound: { own: true, crowd: 0.5, add: [{ kind: 'calls', notes: [46, 50, 53, 58], every: 3, count: 3, length: 1.6 }, { kind: 'kids', param: 0.35 }] } },
      hush: { bed: 'hall', fade: 0.8, sound: { own: true, crowd: 0.08, add: [{ kind: 'machine', machine: 'fan', level: 0.15 }] } },
    }, () => (t < hushUntil ? 'hush' : phaseAt(game)));

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    const hornAt = (gm, note, p, y, q, o) => { if (gm.audio && gm.audio.horn) gm.audio.horn(note, Object.assign({ pos: listenerAt(L, gm, p, y, q), vol: 0.8, length: 2.0, kind: 'horn', radius: 4 }, o)); };
    act(rkMid, 1.3, rkQ - 1.0, 2.8, 'Sound a horn in the rank', async (gm) => {
      const opts = RANK.map((st, k) => ({ label: rankLen(k).toFixed(2) + ' m · ' + noteName(st), sub: 'a ' + oldLen(k).toFixed(2) + ' m horn in the old air', value: k }));
      const k = await choose(gm, 'The rank', 'Six heralds, graded like pipes. Which one?', opts);
      if (k === null || k === undefined) return;
      const ph = phaseAt(gm), note = 53 + RANK[k];
      hushUntil = t + 9;
      hornAt(gm, note, rkP(k), 2.2, rkQ, { length: 2.4, vol: 0.9, delay: 0.3 });
      speak(k, 2.8, 0.06, 0.2);
      const others = [0, 1, 2, 3, 4, 5].filter((j) => j !== k).sort((a, b) => Math.abs(a - k) - Math.abs(b - k));
      if (ph === 'band') {
        others.forEach((j, i) => { const c = chairs[(i * 5 + seed) % Math.max(1, chairs.length)] || { p: pc, q: qc + 4 }; hornAt(gm, 53 + RANK[j], c.p, 1.3, c.q, { delay: 2.2 + i * 0.45, length: 3.6 - i * 0.3, vol: 0.55 }); speak(j, 3.4 - i * 0.3, 0.012, 2.2 + i * 0.45); });
        for (const c of tubaChairs.slice(0, 3)) hornAt(gm, 41, c.p, 1.0, c.q, { kind: 'slide', delay: 3.4, length: 3.2, vol: 0.5 });
      } else if (ph === 'children') {
        others.forEach((j, i) => { const c = chairs[(i * 3 + seed) % Math.max(1, chairs.length)] || { p: pc, q: qc + 3 }; hornAt(gm, 53 + RANK[j] + r.f(-0.35, 0.35), c.p, 1.1, c.q, { kind: 'slide', delay: 2.0 + i * r.f(0.15, 0.4), length: 1.6 + r.f(0, 1.2), vol: 0.45 }); speak(j, 2.2, 0.01, 2.2 + i * 0.3); });
      } else if (ph === 'practice') {
        const up = RANK[k] + 7 <= 12, st = up ? RANK[k] + 7 : RANK[k] - 5, j = RANK.indexOf(st);
        const c = chairs[(seed + 7) % Math.max(1, chairs.length)] || { p: pc, q: qc + 4 };
        hornAt(gm, 53 + st, c.p, 1.2, c.q, { kind: 'slide', delay: 2.4, length: 2.2, vol: 0.6 });
        if (j >= 0) speak(j, 2.2, 0.012, 2.4);
      } else hornAt(gm, note, pr(W * 0.5), GY + 1.4, D - 1.2, { delay: 1.2, length: 1.6, vol: 0.12 });
      const lines = [rankLen(k).toFixed(2) + ' m of tube gives ' + noteName(RANK[k]) + '. In the old air the same note wanted ' + oldLen(k).toFixed(2) + ' m: sound is 1.8 times as quick here.', pick(seed + tally(gm, 'sloe.band.horn'), 80, ANSWER[ph === 'night' ? 'night' : ph])];
      if (!tally(gm, 'sloe.band.mouth')) { bump(gm, 'sloe.band.mouth'); custom(gm, 'The mouthpiece'); lines.unshift('A mouthpiece from the box, wiped and handed over: yours to keep. The tube stays with the hall.'); }
      bump(gm, 'sloe.band.horn');
      setTimeout(() => { tell(gm, 'The rank', lines); }, 900);
    });
    act(pr(railD + 0.9), 1.1, tsQ + 1.4, 1.7, 'Take the rod', (gm) => {
      if (slideT >= 0) return;
      slideT = 0; found(gm, 'sloe-slide-reach');
      hornAt(gm, 40, pr(tsD), 1.5, tsQ + 1.0, { kind: 'slide', from: 46, glide: 1.8, length: 2.1, vol: 0.7, delay: 0.2 });
      hornAt(gm, 46, pr(tsD), 1.5, tsQ + 1.0, { kind: 'slide', from: 40, glide: 1.6, length: 1.9, vol: 0.7, delay: 2.6 });
      const n = bump(gm, 'sloe.band.rod'), line = pick(seed + n, 81, ROD);
      toast(gm, kids && n % 2 ? 'A child at the rail: "' + ROD_CHILD + '" ' + line : line);
    });
    act(rkMid, 1.6, 1.4, 1.8, 'Read why the horns are long', (gm) => { found(gm, 'sloe-longer-than-tall'); return tell(gm, 'Why the horns are long', whyLines(seed, 9.9)); });
    act(cbP, 1.3, lq + 0.9, 1.2, 'Look at the complaints box', (gm) => { sfx(L, gm, 'knock', cbP, 1.3, lq + 0.2, { vol: 0.4 }); toast(gm, pick(seed + tally(gm, 'sloe.band.box'), 82, COMPLAINTS)); bump(gm, 'sloe.band.box'); });
    act(slP, 1.3, slQ - 0.7, 1.3, 'Read the scores slate', (gm) => tell(gm, 'Scores', scoreLines(seed)));
    act(pr(2.8), 1.4, tq[0] + 1.0, 1.5, 'Read the hire terms', (gm) => { toast(gm, hireLine(seed, tally(gm, 'sloe.band.hire')) + ' ' + hung + ' trombones on the pegs tonight.'); bump(gm, 'sloe.band.hire'); });
    act(pr(3.05), 1.3, 2.7, 1.5, () => (phaseAt(game) === 'night' ? 'Read the note on the desk' : 'Speak to the parts librarian'), (gm) => {
      const ph = phaseAt(gm);
      if (ph === 'night') return toast(gm, pick(seed + Math.floor(t / 30), 83, NIGHT));
      if (!kids && dayOf(gm) === 'Friday' && hourOf(gm) >= 15) return tell(gm, firstOf(librarian), [pick(seed, 84, FRIDAY)]);
      return tell(gm, firstOf(librarian), [pick(seed + Math.floor(t / 20), 85, LIBRARIAN[rg]), pick(seed, 86, LIBRARIAN[rg].slice().reverse())]);
    });
    const tc = tubaChairs[Math.floor(tubaChairs.length / 2)];
    if (tc) act(tc.p, 0.9, tc.q, 1.2, 'Sit in a tuba\'s chair', (gm) => toast(gm, pick(seed + Math.floor(t / 9), 87, TUBA)));
    else act(pr(2.2), 0.9, (uq[0] + uq[1]) / 2, 1.5, 'Look at the tubas', (gm) => toast(gm, pick(seed + Math.floor(t / 9), 87, TUBA)));
    act(drP, 0.8, drQ - 0.6, 1.2, 'Tap the drum', (gm) => { sfx(L, gm, 'drum-tap', drP, 0.6, drQ, { vol: 0.7 }); toast(gm, pick(seed + Math.floor(t / 7), 88, DRUM)); });

    const sub = ph0 === 'band' ? 'rehearsal' : ph0 === 'children' ? 'the children\'s band' : ph0 === 'practice' ? (fri0 && !kids ? 'the band is at the Din' : 'practice') : 'shut for the night';
    s.zoneBox({ id: lot.id, place: 'sloe-bandhall', box: [lot.x0, -0.5, lot.z0, lot.x1, H, lot.z1], name: 'Band hall', sub: name + ' · band hall · ' + sub, ambience: ph0 === 'night' ? 'quiet' : 'hall', reverb: 'hall', cell: info.key, headroom: H - 0.4 });
    void conductor;
  } finally { T0.done(); }
});

export const place = { id: 'sloe-lots-special-bandhall', name: 'Sloe: the band hall', order: 2, always: true, build() {} };
