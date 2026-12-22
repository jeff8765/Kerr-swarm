// The Pump Hall's two set pieces (lm_pumps.js).
//
// The Gap. At 05:59:30 the keeper of the Change Desk rings the hand bell once. At 06:00 set A's motors cut and the note
// falls over three seconds; for 1.4 seconds nothing in the hall is turning; then set B comes up over four seconds, the
// gallery claps, and the main never knew. It runs whenever the clock crosses the hour with the player in the hall, or
// from the gallery's front bench: "Wait for the change" takes the player to 05:58. Flag sloe.gap, discovery sloe-gap.
//
// Find the tick. A listening rod stands on every pump's inner bearing. Put your ear to one and you hear that pump; pump
// 17 has a tick, once a turn, and has had for nine years. The score is how many rods it took. Flag sloe.tick.
import { PI, PUMPS, GAL, C, toast, find, hours, sfx, say, flag, dutySet } from './lm_pumps_parts.js';
import { sign } from '../../world/signs.js';
import { ROD_17, ROD_SOUNDS, W_GAP_BELL, W_GAP_STOP, W_GAP_TOAST, W_WAIT_TOAST, W_WAIT_TOO_LATE, tickFound } from './lm_pumps_words.js';

const BELL_AT = 5 + 59.5 / 60, CHANGE_AT = 6;

export function buildGap(game, s, f, hall) {
  hall.applySet = (set) => {
    hall.set = set; if (hall.showSet) hall.showSet();
    if (hall.duty && hall.paintDuty) hall.duty.redraw(hall.paintDuty(set));
  };
  gap(game, s, f, hall);
  rods(game, s, f, hall);
}

// ---------------------------------------------------------------------------------------------------------------
function gap(game, s, f, hall) {
  const inHall = (gm) => gm.player.frame === s.frame && gm.zone && String(gm.zone.id).indexOf('sloe-pumps') === 0;
  let last = hours(game), run = null;
  const pos = (x, y, z) => game.toListener ? game.toListener(f, x, y, z) : undefined;
  s.onDispose(() => { if (run && game.clock) game.clock.paused = false; hall.drive = null; });
  s.every((dt, gm) => {
    const h = hours(gm);
    const crossed = (at) => last < at && h >= at && h - last < 0.5;
    if (!run && crossed(BELL_AT) && inHall(gm)) run = { t: -1, stage: 'bell', from: hall.set };
    if (!run && crossed(CHANGE_AT) && inHall(gm)) run = { t: -1, stage: 'bell', from: hall.set, late: true };
    last = h;
    if (!run) return;
    run.t += dt;
    if (run.stage === 'bell') {
      gm.audio && gm.audio.bell(84, { pos: pos(0.6, 1.3, -83.0), size: 'hand', vol: 1.0 });
      toast(gm, W_GAP_BELL); run.stage = 'wait'; run.t = 0; hall.gap = false;
    } else if (run.stage === 'wait') {
      // hold the clock at the hour while the change runs, so the desk clock says 06:00 through it
      if (hours(gm) >= CHANGE_AT || run.late || run.t > 4) {
        if (gm.clock) { if (hours(gm) < CHANGE_AT || hours(gm) > CHANGE_AT + 0.05) gm.clock.minutes = CHANGE_AT * 60; gm.clock.paused = true; }
        run.stage = 'cut'; run.t = 0; run.to = run.from === 'A' ? 'B' : 'A';
        hall.gap = true; if (hall.bed) { hall.bed.force = 'gap'; hall.bed.fade = 3; }
        hall.set = null; if (hall.showSet) hall.showSet();
        for (const z of [-60, 0, 60]) sfx(gm, 'clunk', f, 0, 2, z, { vol: 0.8 });
        const t0 = run;
        hall.drive = () => t0.stage === 'cut' ? Math.max(0, 1 - t0.t / 3) ** 1.6 : t0.stage === 'still' ? 0 : t0.stage === 'up' ? Math.min(1, t0.t / 4) ** 1.4 : 1;
        toast(gm, W_GAP_STOP);
      }
    } else if (run.stage === 'cut' && run.t >= 3) { run.stage = 'still'; run.t = 0; }
    else if (run.stage === 'still' && run.t >= 1.4) {
      run.stage = 'up'; run.t = 0;
      hall.applySet(run.to);
      for (const z of [-60, 0, 60]) sfx(gm, 'clunk', f, 0, 2, z, { vol: 0.8 });
      hall.gap = false; if (hall.bed) { hall.bed.force = null; hall.bed.fade = 4; }
    } else if (run.stage === 'up' && run.t >= 4) {
      run.stage = 'done'; hall.drive = null; hall.speed = 1;
      if (gm.clock) gm.clock.paused = false;
      if (inHall(gm)) {
        sfx(gm, 'applause', f, 0, GAL.y + 0.5, -86, { vol: 0.7 });
        toast(gm, W_GAP_TOAST);
        flag(gm, 'sloe.gap'); find(gm, 'sloe-gap');
      }
      run = null;
    }
  });
  // "Wait for the change": the right half of the gallery's front bench
  const sx = 2.4, sz = -84.7, sy = GAL.y + 0.46;
  s.interact({ x: sx, y: sy + 0.4, z: sz, radius: 0.95,
    prompt: (gm) => (gm.player.seat ? 'Stand up' : 'Wait here for the change at 06:00'),
    async onUse(gm) {
      const p = gm.player; if (p.seat) { p.stand(); return; }
      p.sit({ x: sx, y: sy, z: sz, yaw: PI, eye: 1.15 }); p.yaw = PI; p.pitch = -0.36;
      const h = hours(gm);
      if (h >= 5.9 && h < CHANGE_AT) return;             // nearly time: just wait
      if (!gm.ui || !gm.clock) return;
      gm.busy++;
      try {
        const pick = await gm.ui.choose(null, W_WAIT_TOO_LATE, [{ label: 'Wait till a little before six', value: 'wait' }, { label: 'Just sit for a while', value: 'sit' }]);
        if (pick !== 'wait') return;
        if (gm.ui.fade) await gm.ui.fade(true, 0.8);
        gm.clock.skipTo(5 + 58 / 60);
        last = hours(gm);
        if (gm.ui.fade) await gm.ui.fade(false, 1.0);
        toast(gm, W_WAIT_TOAST);
      } finally { gm.busy--; }
    } });
  // the set on duty also changes if nobody was here at six (lamps and board follow the hour)
  s.every((() => { let acc = 0; return (dt, gm) => { acc += dt; if (acc < 2) return; acc = 0; if (run || hall.gap) return; const want = dutySet(gm); if (want !== hall.set) hall.applySet(want); }; })());
}

// ---------------------------------------------------------------------------------------------------------------
function rods(game, s, f, hall) {
  const g = s.g, tried = new Set();
  let found = false;
  s.detail(() => {
    for (const p of PUMPS) {
      const x = p.sx * 8.75, z = p.z;
      g.mat('cast', C.brass, { rough: -0.25 });
      g.tube([[x, 1.72, z - 0.36], [x, 1.62, z - 0.9], [x, 1.55, z - 1.25]], 0.018, { segs: 5 });
      g.lathe(x, z - 1.25, [[0.02, 1.47], [0.06, 1.5], [0.075, 1.56], [0.06, 1.6]], { segs: 10, capBottom: false });
      g.mat('felt', C.feltDk); g.lathe(x, z - 1.25, [[0.075, 1.56], [0.08, 1.6], [0, 1.61]], { segs: 10 });
    }
  });
  const rodAt = (p) => async (gm) => {
    if (gm.busy) return;
    const pos = gm.toListener ? gm.toListener(f, p.x - p.sx * 1.25, 1.72, p.z) : undefined;
    const note = 33 + ((p.n * 7) % 5) * 0.15;
    if (gm.audio) gm.audio.horn(note, { pos, kind: 'slide', length: 3.2, vol: 0.9, from: note, glide: 0.01 });
    const first = !tried.has(p.n); tried.add(p.n);
    if (p.n === 17) {
      for (let i = 0; i < 5; i++) setTimeout(() => sfx(gm, 'knock', f, p.x - p.sx * 1.25, 1.72, p.z, { vol: 0.35, pitch: 1.6 }), 300 + i * 625);
      if (!found) {
        found = true;
        await say(gm, null, [ROD_17, tickFound(tried.size)]);
        flag(gm, 'sloe.tick');
        if (gm.flags) gm.flags['sloe.rods'] = tried.size;
      } else toast(gm, ROD_17);
      return;
    }
    toast(gm, 'Pump ' + p.n + '. ' + ROD_SOUNDS[p.n % ROD_SOUNDS.length] + (first && !found ? ' (' + tried.size + (tried.size === 1 ? ' rod' : ' rods') + ' tried)' : ''));
  };
  for (const p of PUMPS) s.interact({ x: p.sx * 8.75, y: 1.5, z: p.z - 1.85, radius: 1.0, prompt: 'Put your ear to the rod on pump ' + p.n, onUse: rodAt(p) });
  // the crew's chalk board by the desk: the test for new hands
  sign(s, { kind: 'chalk', title: 'New hands', lines: ['FIND THE TICK BY EAR', 'ONE PUMP OF FORTY-EIGHT', 'RODS ON THE INNER BEARINGS', 'BEST THIS YEAR: 4 RODS', 'MOST TAKE ABOUT NINE'] }, 4.4, 1.55, -81.4, { face: 'Z', w: 1.0, h: 1.3 });
  s.furniture(() => { g.mat('wood', '#5f5044'); for (const dx of [-0.42, 0.42]) g.tube([[4.4 + dx, 0, -81.2], [4.4 + dx * 0.9, 2.15, -81.45]], 0.025, { segs: 5 }); g.tube([[4.4, 0, -81.9], [4.4, 1.9, -81.5]], 0.025, { segs: 5 }); });
  s.interact({ x: 4.4, y: 1.4, z: -80.5, radius: 1.3, prompt: 'Read the crew\'s board', onUse: (gm) => say(gm, null, ['NEW HANDS: FIND THE TICK BY EAR. ONE PUMP OF FORTY-EIGHT. RODS ON THE INNER BEARINGS. BEST THIS YEAR: 4 RODS. MOST TAKE ABOUT NINE.', tried.size ? 'You have tried ' + tried.size + (tried.size === 1 ? ' rod' : ' rods') + (found ? ' and found it.' : ' so far.') : 'Each rod is on the bearing nearest the middle aisle, between one pump and the next.']) });
}
