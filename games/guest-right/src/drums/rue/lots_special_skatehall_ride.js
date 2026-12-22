// The skate hall's moving parts: the track (a stadium oval in lot coordinates), the people skating on it (the people
// system's own walkers, put on spots and then carried round the track every frame), and the player's lap (a seat ride
// at 5 m/s with the weight set by side: (1 + v ÷ V)² where v is the spinward part of the skater's velocity).

// A stadium of radius rr round (cp, cq) with straights of half-length ls along p. s runs from 0 at the front straight's
// low end, +p along the front, round the high end, -p along the back. Returns [p, q].
export function stadium(cp, cq, ls, rr, s) {
  const per = 4 * ls + 2 * Math.PI * rr; s = ((s % per) + per) % per;
  if (s < 2 * ls) return [cp - ls + s, cq - rr]; s -= 2 * ls;
  if (s < Math.PI * rr) { const t = -Math.PI / 2 + s / rr; return [cp + ls + rr * Math.cos(t), cq + rr * Math.sin(t)]; } s -= Math.PI * rr;
  if (s < 2 * ls) return [cp + ls - s, cq + rr]; s -= 2 * ls;
  const t = Math.PI / 2 + s / rr; return [cp - ls + rr * Math.cos(t), cq + rr * Math.sin(t)];
}
export function perimeter(ls, rr) { return 4 * ls + 2 * Math.PI * rr; }

// Which way round is anticlockwise seen from the axis, in this lot: +1 if s should increase. On the +z side of the
// floor a skater goes spinward (+x), so whichever straight lies toward +z must be run toward +x.
export function senseOf(L, cp, cq, rr) {
  const back = L.pt(cp, 0, cq + rr), front = L.pt(cp, 0, cq - rr), dp = L.dirOf(1, 0);
  const backPlusZ = back[2] > front[2];
  // with s increasing the back straight runs -p, whose x direction is -dp[0]
  const backRunsPlusX = -dp[0] > 0;
  return backPlusZ === backRunsPlusX ? 1 : -1;
}
// the spinward (x) part of the direction of travel at s, as a fraction of the speed
export function spinwardAt(L, cp, cq, ls, rr, s, sense) {
  const a = stadium(cp, cq, ls, rr, s), b = stadium(cp, cq, ls, rr, s + 0.05 * sense);
  const A = L.pt(a[0], 0, a[1]), B = L.pt(b[0], 0, b[1]), d = Math.hypot(B[0] - A[0], B[2] - A[2]) || 1;
  return (B[0] - A[0]) / d;
}

// The people skating: skaters is a list of { spot, lane, u, s0, pose }. Each frame, for every spot whose person is on
// it, carry them round. Returns the per-frame function (call from s.every).
export function skaterDriver(L, track, skaters, sense) {
  const st = new Map();
  return (dt) => {
    for (const k of skaters) {
      const p = k.spot && k.spot.taken;
      if (!p || p.state !== 'spot' || p.spot !== k.spot) { if (st.has(k)) st.delete(k); continue; }
      let s = st.get(k); if (s === undefined) s = k.s0;
      s += sense * k.u * Math.min(dt, 0.1); st.set(k, s);
      const pq = stadium(track.cp, track.cq, track.ls, track.rr - k.lane, s), w = L.pt(pq[0], 0, pq[1]);
      p.circle = { cx: w[0], cz: w[2], r: 0, a: 0, w: 0 };
      p.override = k.pose; p.faceYaw = null;
    }
  };
}

// The player's lap: returns { start(game, opt), active() }. opt: { jump: null | 'light' | 'heavy', onDone(result) }.
export function lapRide(s, L, track, sense, info, deck, cbs) {
  let ride = null;
  const U = 5, per = perimeter(track.ls, track.rr - 1.2);
  function stop(game, result) {
    const pl = game.player; if (pl) { pl.stand(); pl.locked = false; pl.gOverride = null; }
    const r = ride; ride = null; if (r && r.onDone) r.onDone(result);
  }
  s.every((dt, game) => {
    if (!ride) return; const gm = ride.game, pl = gm.player; if (!pl || !pl.seat) { stop(gm, ride.result || 'off'); return; }
    dt = Math.min(dt, 0.1); ride.t += dt;
    const r = ride; let spd = r.fallen ? Math.max(0, r.slide -= dt * 2.4) : Math.min(U, r.v += dt * 2.0);
    r.s += sense * spd * dt; r.dist += spd * dt;
    const pq = stadium(track.cp, track.cq, track.ls, track.rr - 1.2, r.s), w = L.pt(pq[0], 0, pq[1]);
    const f = spinwardAt(L, track.cp, track.cq, track.ls, track.rr - 1.2, r.s, sense), fac = Math.pow(1 + f * spd / deck.V, 2);
    pl.gOverride = (info.g || 1) * fac;
    // the jump: at the middle of the chosen side's straight
    const side = spd < 4 ? null : f > 0.7 ? 'heavy' : f < -0.7 ? 'light' : null;
    if (side && side !== r.lastSide) { r.lastSide = side; if (cbs.side) cbs.side(gm, side, fac); }
    let y = 0, eye = 1.5 - (fac - 1) * 0.6;
    if (r.jump && !r.jumped && (f > 0.9 ? 'heavy' : f < -0.9 ? 'light' : null) === r.jump && spd > 4) { r.jumped = true; r.air = 0; r.airT = 2 * 2.1 / (9.81 * (info.g || 1) * fac); if (gm.sfxAt) gm.sfxAt('whoosh', s.frame, w[0], 1, w[2], { vol: 0.4 }); }
    if (r.air !== undefined && r.air !== null) {
      r.air += dt; const t = r.air / r.airT;
      if (t < 1) y = 4 * 0.45 * t * (1 - t);
      else { r.air = null; if (r.jump === 'heavy') { r.fallen = true; r.slide = U; r.result = 'fell'; if (gm.sfxAt) { gm.sfxAt('land', s.frame, w[0], 0.2, w[2], { vol: 0.9 }); gm.sfxAt('clunk', s.frame, w[0], 0.2, w[2], { vol: 0.6 }); } } else { r.result = 'landed'; r.airMs = Math.round(r.airT * 1000); if (gm.sfxAt) gm.sfxAt('land', s.frame, w[0], 0.2, w[2], { vol: 0.5 }); } }
    }
    if (r.fallen) { eye = 0.55; pl.pitch += (-0.35 - pl.pitch) * Math.min(1, dt * 4); }
    const b = stadium(track.cp, track.cq, track.ls, track.rr - 1.2, r.s + sense * 0.3), wb = L.pt(b[0], 0, b[1]);
    const yaw = Math.atan2(wb[0] - w[0], -(wb[2] - w[2]));
    pl.seat.x = w[0]; pl.seat.z = w[2]; pl.seat.y = y; pl.seat.eye = eye;
    if (!r.fallen) pl.yaw += ((((yaw - pl.yaw) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * Math.min(1, dt * 6);
    if ((r.fallen && spd <= 0 && r.t > 1) || r.dist >= per + 2) stop(gm, r.result || 'lap');
  });
  s.onDispose(() => { if (ride && ride.game) stop(ride.game, 'gone'); });
  return {
    active: () => !!ride,
    start(game, opt) {
      const pl = game.player; if (!pl || ride) return false;
      const s0 = 0.5, pq = stadium(track.cp, track.cq, track.ls, track.rr - 1.2, s0), w = L.pt(pq[0], 0, pq[1]);
      pl.sit({ x: w[0], y: 0, z: w[2], yaw: pl.yaw, eye: 1.5, skate: true }); pl.locked = true;
      ride = { game, t: 0, s: s0, v: 1.2, dist: 0, jump: opt.jump || null, onDone: opt.onDone, lastSide: null };
      return true;
    },
  };
}
