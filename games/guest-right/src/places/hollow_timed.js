// Ground that is laid only at some hours: an area or green of PROFILE.hollow with at: { from, to, days } (the cloth put
// out on a green from nine to three, a fair's boards on fair nights). It is not part of the land (the far bank, the trees
// and the walks do not change with the hour): while it holds, the ground rings draw it as a layer of their own over the
// ground, sharing the rings' vertices, with a straight edge (see makeRing in hollow_land.js). So it costs nothing to build
// and nothing while it does not hold; when it does, colouring the rings' layer is one distance per vertex, a few
// milliseconds whenever a ring is rebuilt, however many copies `every` makes.
import { HOLLOW } from '../world/land.js';

// Does the span hold at this hour of this day? from/to are hours on the drum's clock; days a list of day numbers. A span
// that runs past midnight belongs to the day it began on: { from: 19.33, to: 1, days: [3] } holds from 19:20 on day 3 to
// 01:00 on day 4 (as region lamp spans do, src/core/state.js easeLamps).
export function timedHolds(at, day, hour) {
  const a = at.from !== undefined ? at.from : 0, b = at.to !== undefined ? at.to : 24, wrap = a > b;
  if (!(wrap ? hour >= a || hour < b : hour >= a && hour < b)) return false;
  return !at.days || at.days.indexOf(wrap && hour < b ? day - 1 : day) >= 0;
}

export function buildTimedGround(game) {
  const list = HOLLOW.timed || []; if (!list.length) return null;
  const items = list.map((t) => ({ t, on: false }));
  const paint = () => { const on = items.filter((it) => it.on).map((it) => it.t); for (const r of game.hollow.rings) if (r.paintTimed) r.paintTimed(on); };
  // shown while their hours hold (checked twice a second, and at once when the clock is set)
  const check = () => {
    const day = game.clock.day, hour = game.clock.hours; let changed = false;
    for (const it of items) { const on = timedHolds(it.t.at, day, hour); if (on !== it.on) { it.on = on; changed = true; } }
    if (changed) {
      const t0 = performance.now(); paint();
      console.log('[hollow] timed ground: ' + items.filter((it) => it.on).length + ' of ' + items.length + ' laid, ' + (performance.now() - t0).toFixed(1) + ' ms');
    }
  };
  let acc = 1;
  game.events.on('update', (dt) => { acc += dt; if (acc >= 0.5) { acc = 0; check(); } });
  game.events.on('clock:jump', check);
  check();
  return { items, check };
}
