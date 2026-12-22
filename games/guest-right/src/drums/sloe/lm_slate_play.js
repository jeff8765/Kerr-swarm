// The Long Slate's set pieces and its day (lm_slate.js).
//
// The bound. At a lane, "Take a rope": choose your line, kick off at 2.0 m a second, rise 2.0 m in 2.0 s at a tenth of a
// g, write at the top, and float down 0.63 m spinward of where you kicked; the flight is the drum's own motion
// (freeAccel), so the numbers the player is told are the ones they flew. Flag sloe.slate, discovery sloe-bound.
// The washers' chair. It winches the player to the 20 m line; "Drop the chalk" lets a stick fall 6.7 s and land 5.3 m anti,
// in the trough of the panel it was dropped beside, with a puff. Flag sloe.chalkdrop, discovery sloe-chalk-falls.
// The day: the washers clear the face from 05:00 to 07:00 (all but the Counts and one kept line) and the writers fill it
// again; the Counts change each day, and at 15:00 on Saturday the counters chalk the last figures while you watch.
import { freeAccel } from '../../core/drum.js';
import { PI, toast, find, hours, sfx, say, flag, hallBed } from './lm_pumps_parts.js';
import { FACE, BAND, LANES, LEARN_X, CHAIR, C, bandPicture, countsPicture, paintCounts, paintBand, movers } from './lm_slate_parts.js';
import { S_CHAIR_DOWN, S_CHAIR_PROMPT, S_CHAIR_TOP, S_CHAIR_UP, S_CHOICES, S_CHOICE_SAT, S_COUNTS_FRI, S_COUNTS_SAT, S_COUNTS_THU, S_DROP, S_KEPT, S_KICK, S_ROPE_PROMPT, S_WASHERS, S_WASH_DAWN, S_WHAT, S_WRITE, boundSum, dropSum } from './lm_slate_words.js';

const ZONES = ['sloe-slate', 'sloe-slate-terrace', 'sloe-slate-foot', 'sloe-slate-lanes', 'sloe-slate-counts', 'sloe-slate-chair'];
const BEDS = {
  day: { bed: 'terrace', sound: { crowd: 0.04, talk: 0, kids: 0.08, tunes: 0, add: [{ kind: 'chalk', level: 1.5 }, { kind: 'chalk', level: 1.0 }, { kind: 'sfx', names: ['brush'], perSecond: 0.9, hours: [5, 7], near: 4, far: 50 }] } },
  night: { bed: 'terrace', sound: { crowd: 0, talk: 0, kids: 0, tunes: 0, add: [{ kind: 'chalk', level: 0.35 }] } },
  dawn: { bed: 'terrace', sound: { crowd: 0, talk: 0, kids: 0, tunes: 0, add: [{ kind: 'sfx', names: ['brush'], perSecond: 1.4, near: 4, far: 60 }, { kind: 'water', water: 'drip', level: 0.4 }] } },
};
const day = (gm) => (gm.clock ? Math.max(1, gm.clock.day || 1) : 1);
const absT = (gm) => day(gm) * 24 + hours(gm);
const lastWash = (gm) => { const h = hours(gm), d = day(gm); return (h >= 5 ? d : d - 1) * 24 + 5; };

export async function buildPlay(game, s, f, st) {
  // the sound: chalk by the hundred, no voices; brushes at dawn
  hallBed(s, game, ZONES, BEDS, (gm) => { const h = hours(gm); return h >= 5 && h < 7 ? 'dawn' : h >= 23 || h < 5 ? 'night' : 'day'; });
  counts(game, s, st);
  band(game, s, st);
  washers(game, s, st);
  bound(game, s, f, st);
  chair(game, s, f, st);
}

// ---------------------------------------------------------------------------------------------------------------
// the Counts: Thursday's figures, Friday's, Saturday's last; the counters chalk them at 15:00 on Saturday
// ---------------------------------------------------------------------------------------------------------------
function countsState(gm) {
  const d = day(gm), h = hours(gm);
  if (d >= 4 || (d === 3 && h >= 15)) return 'sat';
  if (d === 3) return 'closed';
  return d === 2 ? 'fri' : 'thu';
}
function countsLines(k) {
  if (k === 'sat') return S_COUNTS_SAT;
  if (k === 'closed') return S_COUNTS_FRI.slice(0, 4).concat(['CLOSED AT NOON · COUNTERS AT 15:00']);
  return k === 'fri' ? S_COUNTS_FRI : S_COUNTS_THU;
}
function counts(game, s, st) {
  let shown = countsState(game), run = null, acc = 0;
  const pic = st.counts = countsPicture(s, game, countsLines(shown), shown === 'sat');
  s.every((dt, gm) => {
    if (run) {
      run.t += dt;
      const k = Math.min(6, Math.floor(run.t / 1.6));
      if (k !== run.k) {
        run.k = k; sfx(gm, 'chalk', s.frame, 0, 1.5, 3, { vol: 0.9 }); sfx(gm, 'chalk', s.frame, -6, 1.5, 3, { vol: 0.7 });
        const L = S_COUNTS_SAT.map((t, i) => (i < k ? t : i === 0 ? t : ''));
        pic.redraw(paintCounts(L, k >= 6));
        if (k >= 6) { run = null; toast(gm, 'The counters step back. FOR 8,611,240 · AGAINST 8,603,977. It goes to the Assembly, with its answer. At the two ends of the Counts, Dilys and Yrsa are both writing.'); flag(gm, 'sloe.counts'); }
      }
      return;
    }
    acc += dt; if (acc < 1) return; acc = 0;
    const now = countsState(gm);
    if (now === shown) return;
    const was = shown; shown = now;
    if (now === 'sat' && was === 'closed' && gm.player.frame === s.frame && hours(gm) < 15.5) { run = { t: 0, k: -1 }; pic.redraw(paintCounts(['TALKING RIDE', '', '', '', ''], false)); toast(gm, 'Three o\'clock. The counters go up the Counts in the washers\' chairs with wet cloths and fresh chalk.'); }
    else pic.redraw(paintCounts(countsLines(now), now === 'sat'));
  });
}

// ---------------------------------------------------------------------------------------------------------------
// the writers' band: washed at five (but for the kept line), written again by the day; the player's own line
// ---------------------------------------------------------------------------------------------------------------
function ownLine(game) { const o = game.save && game.save.get ? game.save.get('sloe.slate.line', null) : null; return o && o.T >= lastWash(game) ? o : null; }
function bandState(gm) { const h = hours(gm); return h >= 5 && h < 6.5 ? 'wet' : h >= 6.5 && h < 7.5 ? 'washed' : 'full'; }
function band(game, s, st) {
  let state = bandState(game), own = ownLine(game);
  const pic = st.band = bandPicture(s, game, own, state === 'full' ? false : state);
  st.redrawBand = () => { state = bandState(game); own = ownLine(game); pic.redraw(paintBand(own, state === 'full' ? false : state)); };
  let acc = 0;
  s.every((dt, gm) => { acc += dt; if (acc < 2) return; acc = 0; const k = bandState(gm), o = ownLine(gm); if (k !== state || (o ? o.T : 0) !== (own ? own.T : 0)) st.redrawBand(); });
}

// ---------------------------------------------------------------------------------------------------------------
// the washers: 05:00 to 07:00, four chairs working down the face section by section; the hands come back by ten
// ---------------------------------------------------------------------------------------------------------------
function washers(game, s, st) {
  const m = movers(s, (G) => {
    G.mat('wood', C.birch); G.box(-0.5, 0, -0.1, 0.5, 0.06, 0.55); G.box(-0.5, 0.06, -0.1, 0.5, 0.5, -0.04);
    G.mat('cast', '#3a3f3c'); G.tube([[-0.5, 0.5, 0.2], [0, 1.8, 0.25], [0.5, 0.5, 0.2]], 0.02, { segs: 4 });
    G.mat('felt', C.bloom); G.box(-0.22, 0.06, 0.05, 0.22, 0.75, 0.4); G.mat('felt', '#c9a88a'); G.box(-0.13, 0.75, 0.12, 0.13, 1.05, 0.38);
    G.mat('weave', '#e6e1d2'); G.box(0.3, 0.55, -0.12, 0.55, 0.75, 0.0);
    G.mat('weave', '#d8cfb6'); G.tube([[0, 1.8, 0.25], [0, 60, 0.25]], 0.015, { segs: 3, caps: false });
  }, 4, { center: [0, 24, 1], radius: 140 });
  let acc = 0;
  s.every((dt, gm) => {
    acc += dt; if (acc < 0.1) return; const step = acc; acc = 0;
    const h = hours(gm);
    // the sections of hands: cleared one by one from the anti end, written again from 07:00
    if (st.sections) st.sections.forEach((mesh, k) => { const gone = h >= 5 + k * 0.2 && h < 7 + k * 0.3; mesh.userData.hidden = gone; });
    if (h < 5 || h >= 7) { for (let i = 0; i < 4; i++) m.hide(i); return; }
    const t = (h - 5) / 0.2, k = Math.min(9, Math.floor(t)), u = t - k;
    for (let i = 0; i < 4; i++) {
      const x = FACE.x0 + k * 24 + 3 + i * 6, y = Math.max(0.8, FACE.h - 1.2 - (u * 1.08 + (i % 2) * 0.06) * (FACE.h - 1));
      m.place(i, x, y, FACE.z + 0.15);
    }
    void step;
  });
  s.interact({ x: CHAIR.x + 2.2, y: 1.4, z: 1.4, radius: 1.2, prompt: 'Read the washers\' slate', onUse: (gm) => say(gm, null, [S_WASHERS, hours(gm) >= 5 && hours(gm) < 7 ? S_WASH_DAWN : 'The washers start at five. The kept line is at the top of the writers\' band, by the bound lanes: ' + S_KEPT + '.']) });
}

// ---------------------------------------------------------------------------------------------------------------
// the bound
// ---------------------------------------------------------------------------------------------------------------
function bound(game, s, f, st) {
  const acc = [0, 0];
  for (const x0 of LANES) s.interact({ x: x0, y: 1.2, z: 1.7, radius: 1.1, prompt: x0 === LEARN_X ? 'Take a rope (the learners\' lane)' : S_ROPE_PROMPT, onUse: async (gm) => {
    if (gm.busy || st.flying) return;
    // the story's list when it has one (the fourth line only once both sides have been heard), else the same rule here
    let lines = null;
    try { if (gm.story && gm.story.slateLines) lines = gm.story.slateLines(gm); } catch (e) { lines = null; }
    if (!Array.isArray(lines) || !lines.length) lines = S_CHOICES.concat(gm.flags && gm.flags['sloe.dilys'] && gm.flags['sloe.yrsa'] ? [S_CHOICE_SAT] : []);
    const opts = lines.map((t) => ({ label: t, value: t }));
    opts.push({ label: 'Not now', value: null });
    gm.busy++;
    let text = null;
    try { text = gm.ui ? await gm.ui.choose(null, S_WHAT, opts) : S_CHOICES[0]; } finally { gm.busy--; }
    if (!text) return;
    const p = gm.player, z = 1.6;
    if (p.seat) p.stand();
    p.locked = true; gm.busy++;
    const seatO = { x: x0, y: 0, z, yaw: 0, eye: p.eye || 1.6 };
    p.sit(seatO); p.yaw = 0; p.pitch = 0.42;
    toast(gm, S_KICK);
    sfx(gm, 'whoosh', f, x0, 0.5, z, { vol: 0.4 });
    st.flying = { x: x0, x0, y: 0, vx: 0, vy: 2.0, t: 0, top: 0, wrote: false, text };
  } });
  s.every((dt, gm) => {
    const b = st.flying; if (!b) return;
    const p = gm.player, n = 4, h = Math.min(dt, 0.05) / n;
    for (let i = 0; i < n; i++) { freeAccel(f, b.y, b.vx, b.vy, acc); b.vx += acc[0] * h; b.vy += acc[1] * h; b.x += b.vx * h; b.y += b.vy * h; b.t += h; }
    b.top = Math.max(b.top, b.y);
    if (p.seat) { p.seat.x = b.x; p.seat.y = Math.max(0, b.y); p.eyeY = p.seat.y + (p.seat.eye || 1.6); }
    if (!b.wrote && b.vy <= 0) {
      b.wrote = true;
      toast(gm, S_WRITE);
      for (let i = 0; i < 4; i++) setTimeout(() => sfx(gm, 'chalk', f, b.x, b.y + 1.4, FACE.z + 0.3, { vol: 0.9 }), i * 220);
      const own = { text: b.text, x: b.x, y: b.y + 1.45, T: absT(gm) };
      st.pending = own;
      if (gm.save && gm.save.set) gm.save.set('sloe.slate.line', own);
      if (st.redrawBand) st.redrawBand();
    }
    if (b.t > 0.5 && b.y <= 0) {
      st.flying = null;
      p.pos.x = b.x; p.pos.y = 0; p.pos.z = 3.8; p.stand(); p.yaw = 0; p.pitch = 0.42; p.locked = false; gm.busy--;
      sfx(gm, 'land', f, b.x, 0, 1.6, { vol: 0.6 });
      const sum = boundSum(b.top, b.t, b.x - b.x0);
      st.lastBound = { up: b.top, secs: b.t, drift: b.x - b.x0 };
      const wrote = st.pending ? st.pending.text : '';
      if (gm.story && gm.story.wroteLine) gm.story.wroteLine(gm, wrote); else if (gm.flags) gm.flags['sloe.line'] = wrote;
      flag(gm, 'sloe.slate'); find(gm, 'sloe-bound');
      if (gm.journal && gm.journal.custom) gm.journal.custom('The Slate');
      say(gm, null, ['You chalked: ' + (st.pending ? st.pending.text : '') + '.', sum]);
    }
  });
}

// ---------------------------------------------------------------------------------------------------------------
// the washers' chair, to the 20 m line, and the dropped chalk
// ---------------------------------------------------------------------------------------------------------------
function chair(game, s, f, st) {
  const g = s.g, X = CHAIR.x, Z = FACE.z + 0.75, TOPY = FACE.h + 0.6;
  // the gantry on the coping: a beam, the jib, the winch drum
  s.furniture(() => {
    g.mat('cast', '#3a3f3c'); g.box(X - 2.2, TOPY, -0.2, X + 2.2, TOPY + 0.3, 0.6); g.box(X - 0.12, TOPY, 0.4, X + 0.12, TOPY + 0.22, Z + 0.4);
    g.mat('cast', C.brass); g.box(X - 0.25, TOPY - 0.3, Z + 0.15, X + 0.25, TOPY, Z + 0.45);
    g.mat('cast', '#2c3038'); g.box(X + 1.1, 0, FACE.z, X + 1.8, 1.3, FACE.z + 0.6, { bevel: 0.03 });
    g.mat('cast', C.brass); g.cyl(X + 1.45, 1.3, FACE.z + 0.3, 0.22, 0.08, { segs: 14 });
  });
  s.solid(X + 1.1, 0, FACE.z, X + 1.8, 1.3, FACE.z + 0.6);
  const chairM = movers(s, (G) => {
    G.mat('wood', C.birch); G.box(-0.45, 0, -0.25, 0.45, 0.06, 0.3); G.box(-0.45, 0.06, -0.3, 0.45, 0.6, -0.24);
    G.mat('cast', '#3a3f3c'); G.tube([[-0.45, 0.6, 0.0], [0, 1.9, 0.02], [0.45, 0.6, 0.0]], 0.02, { segs: 4 }); G.box(-0.47, 0.3, -0.25, -0.43, 0.34, 0.3); G.box(0.43, 0.3, -0.25, 0.47, 0.34, 0.3);
  }, 1, { center: [X, 10, 1], radius: 30 });
  const cable = movers(s, (G) => { G.mat('weave', '#d8cfb6'); G.tube([[0, 0, 0], [0, 1, 0]], 0.015, { segs: 3, caps: false }); }, 1, { center: [X, 24, 1], radius: 30 });
  const stick = movers(s, (G) => { G.mat('paint', C.chalk); G.box(-0.012, -0.05, -0.012, 0.012, 0.05, 0.012); }, 1, { center: [X, 10, 1], radius: 30 });
  const puff = movers(s, (G) => { G.mat('paint', '#f4f1e6', { emissive: 0.2 }); G.box(-0.05, -0.05, -0.05, 0.05, 0.05, 0.05); }, 10, { center: [X - 5, 1, 1], radius: 10 });
  const place = (cy) => { chairM.place(0, X, cy, Z); cable.place(0, X, cy + 1.9, Z, 1, Math.max(0.1, TOPY - cy - 1.9), 1); };
  place(0);
  st.chair = { y: 0, v: 0, target: 0, rider: false, drop: null, puff: null };
  s.interact({ x: X, y: 0.9, z: Z + 0.6, radius: 1.0, prompt: (gm) => (st.chair.rider ? '' : S_CHAIR_PROMPT), onUse: async (gm) => {
    const c = st.chair; if (gm.busy || c.rider) return;
    gm.busy++; c.rider = true;
    const p = gm.player; if (p.seat) p.stand();
    p.locked = true; p.sit({ x: X, y: 0.06, z: Z + 0.3, yaw: 0, eye: 1.15 }); p.yaw = PI; p.pitch = -0.1; chairM.visible(false);
    sfx(gm, 'clunk', f, X, 1, Z); toast(gm, S_CHAIR_UP);
    c.target = CHAIR.top;
    await until(() => Math.abs(c.y - c.target) < 0.02);
    toast(gm, S_CHAIR_TOP);
    let again = true;
    while (again) {
      const pick = gm.ui ? await gm.ui.choose(null, 'The 20 metre line.', [{ label: S_DROP, value: 'drop' }, { label: S_CHAIR_DOWN, value: 'down' }]) : 'down';
      if (pick === 'drop') {
        p.pitch = -1.25; p.yaw = -PI / 2;
        c.drop = { x: X - 0.25, y: c.y + 0.5, vx: 0, vy: 0, t: 0, x0: X - 0.25 };
        sfx(gm, 'paper', f, X, c.y + 1, Z, { vol: 0.4 });
        await until(() => !c.drop);
        await wait(1200);
      } else again = false;
    }
    c.target = 0;
    await until(() => Math.abs(c.y - c.target) < 0.02);
    sfx(gm, 'clunk', f, X, 1, Z);
    p.pos.x = X; p.pos.y = 0; p.pos.z = Z + 1.0; p.stand(); p.locked = false; p.yaw = PI;
    c.rider = false; gm.busy--; chairM.visible(true);
  } });
  const a2 = [0, 0];
  s.every((dt, gm) => {
    const c = st.chair;
    // the winch: up at about 1.6 m a second, easing at the ends
    if (Math.abs(c.target - c.y) > 0.001) {
      const dir = Math.sign(c.target - c.y), want = Math.min(1.6, Math.abs(c.target - c.y) * 1.2 + 0.15);
      c.y += dir * Math.min(Math.abs(c.target - c.y), want * dt); place(c.y);
      if (c.rider && gm.player.seat) { gm.player.seat.y = c.y + 0.06; gm.player.eyeY = gm.player.seat.y + 1.15; }
      c.tick = (c.tick || 0) + dt; if (c.tick > 0.6) { c.tick = 0; sfx(gm, 'clunk', f, X + 1.45, 1.2, FACE.z + 0.4, { vol: 0.25 }); }
    }
    // the chalk: the drum's own motion, until it is in the trough (its bed is 0.47 m up)
    const d = c.drop;
    if (d) {
      const n = 4, h = Math.min(dt, 0.05) / n;
      for (let i = 0; i < n; i++) { freeAccel(f, d.y, d.vx, d.vy, a2); d.vx += a2[0] * h; d.vy += a2[1] * h; d.x += d.vx * h; d.y += d.vy * h; d.t += h; }
      stick.place(0, d.x, Math.max(0.47, d.y), Z - 0.15, 1, 1, 1, d.t * 3);
      if (d.y <= 0.47) {
        c.drop = null; stick.hide(0);
        sfx(gm, 'chalk', f, d.x, 0.5, Z, { vol: 1.0 }); sfx(gm, 'brush', f, d.x, 0.5, Z, { vol: 0.4 });
        c.puff = { x: d.x, t: 0 };
        st.lastDrop = { secs: d.t, drift: d.x - d.x0 };
        toast(gm, dropSum(d.t, d.x - d.x0));
        flag(gm, 'sloe.chalkdrop'); find(gm, 'sloe-chalk-falls');
      }
    }
    // the puff of white in the trough
    const q = c.puff;
    if (q) {
      q.t += dt; const k = q.t / 1.6;
      for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; if (k >= 1) puff.hide(i); else puff.place(i, q.x + Math.cos(a) * 0.5 * k, 0.5 + 0.35 * k + (i % 3) * 0.05, Z - 0.15 + Math.sin(a) * 0.25 * k, 1.5 - k, 1.5 - k, 1.5 - k); }
      if (k >= 1) c.puff = null;
    }
  });
}

function wait(ms) { return new Promise((res) => setTimeout(res, ms)); }
async function until(fn, max = 60000) { const t0 = performance.now(); while (!fn() && performance.now() - t0 < max) await wait(50); }
