// What a zone of the real game sounds like, in figures: loads the game headless (as tools/shot.mjs does), stands the
// player in the zone, sets the hour, then renders offline the bed the zone asks for (with its region's and its own
// `sound`, as zoneSound left it), its room, and every loop playing near the player, and prints level and brightness.
// Headless Chrome plays no sound; this is how a builder proves that a silent room is silent.
//
//   node tools/audio-drum.mjs --zone <zone id | place id | zone name | here> --q "<page query>" [--hour 21 --day 3]
//        [--js "<javascript run in the page first>"] [--seconds 10] [--wait 3]
//   node tools/audio-drum.mjs --zone special.listening --q "drum=sloe&cell=1:9:7&lot=special.listening" --hour 14
//   node tools/audio-drum.mjs --zone listening --q "..." --js "game.audio.zoneSound(game.zone.id, { babble: 0 }, 0.1)"
//
// --q: the query for index.html (auto is added), e.g. drum, cell and lot as for city.go. Without a match the zones
// nearest the player are listed (after --find seconds of looking, default 90). Exits 1 on NaN or a zone not found.

import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const args = process.argv.slice(2);
const get = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const zoneId = get('--zone'), q = get('--q', ''), js = get('--js', '');
const hour = get('--hour') !== undefined ? +get('--hour') : null, day = get('--day') !== undefined ? +get('--day') : null;
const seconds = +get('--seconds', '10'), wait = +get('--wait', '3'), findSecs = +get('--find', '90');
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => fs.existsSync(p));
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));

const browser = await puppeteer.launch({
  executablePath: chrome, headless: 'new', protocolTimeout: 1200000,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--window-size=960,540', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
  defaultViewport: { width: 960, height: 540 },
});
let code = 1;
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' && !/favicon|status of 404/.test(t)) errors.push(t); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await page.goto(`http://127.0.0.1:5190/?auto&${q}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForFunction(() => window.game && window.game.ready, { timeout: 120000 });
  await sleep(wait);
  // find the zone (a block the query asks for is built a little after the game starts), set the hour, stand in it
  let found = null, first = true;
  const t0 = Date.now();
  for (;;) {
  found = await page.evaluate((o) => {
    const g = window.game, W = g.world;
    if (g.audio) g.audio.unlock();
    if (o.hour !== null && g.clock) g.clock.set(o.day !== null ? o.day : g.clock.day, o.hour);
    const want = (z) => z.id === o.zone || z.place === o.zone || z.name === o.zone;
    const z = o.zone === 'here' ? g.zone : W.zones.find(want) || W.zones.find((zz) => String(zz.id || '').indexOf(o.zone) >= 0 || String(zz.name || '').toLowerCase().indexOf(String(o.zone).toLowerCase()) >= 0);
    if (!z) {
      const p = g.player.pos, near = W.zones.filter((zz) => zz.frame === g.player.frame)
        .map((zz) => ({ id: zz.id, name: zz.name, place: zz.place, d: Math.hypot((zz.x0 + zz.x1) / 2 - p.x, (zz.z0 + zz.z1) / 2 - p.z) }))
        .sort((a, b) => a.d - b.d).slice(0, 25);
      return { error: 'no zone matches ' + o.zone, near };
    }
    if (g.zone !== z) g.player.place(z.frame, (z.x0 + z.x1) / 2, Math.max(z.y0, Math.min(z.y1 - 1.8, 0)), (z.z0 + z.z1) / 2, 0, 0);
    return { id: z.id, name: z.name, place: z.place, ambience: z.ambience, reverb: z.reverb, cell: z.cell, sound: z.sound || null };
  }, { zone: zoneId, hour: first ? hour : null, day });
  first = false;
  if (!found.error || Date.now() - t0 > findSecs * 1000) break;
  await sleep(2);
  }
  if (found.error) {
    console.log(found.error + '. Zones nearest the player:');
    for (const n of found.near) console.log(`  ${String(n.id).padEnd(28)} ${String(n.name || '').padEnd(30)} ${n.place || ''}  ${n.d.toFixed(0)} m`);
  } else {
    await sleep(wait);
    if (js) { await page.evaluate(js); await sleep(Math.max(1, wait)); }
    const res = await page.evaluate(async (o) => {
      const g = window.game, z = g.zone;
      const live = g.audio.debug(), loops = g.audio.liveLoops();
      const { createAudio } = await import('/src/audio/audio.js');
      const SR = 44100, ctx = new OfflineAudioContext(2, Math.ceil(SR * o.seconds), SR);
      const errs = [], ow = console.warn;
      console.warn = (...x) => { errs.push(x.join(' ')); ow.apply(console, x); };
      const a = createAudio(g, { context: ctx, limiter: false, seed: 4321 });
      a.unlock();
      for (let k = 1; k * 0.05 < o.seconds - 0.01; k++) ctx.suspend(k * 0.05).then(() => { try { a.update(0.05); } catch (e) { errs.push(e.message); } ctx.resume(); });
      a.ambience((z && z.ambience) || 'none', { fade: 0.05, cell: (z && z.cell) || null, zone: z });
      a.reverb((z && z.reverb) || 'room');
      for (const L of loops) if (L.pos && Math.hypot(L.pos[0], L.pos[1], L.pos[2]) < 60) a.loop(L.name, { vol: L.vol, param: L.param, radius: L.radius, pos: L.pos, people: L.people, through: L.through });
      a.update(0);
      const dbg = a.debug();
      const buf = await ctx.startRendering();
      console.warn = ow; a.dispose();
      // level, peak and spectral centroid (after the first half second, when the fades are done)
      const L0 = buf.getChannelData(0), R0 = buf.getChannelData(1), s0 = Math.floor(SR * 0.5);
      let sum = 0, peak = 0, nan = 0;
      for (let i = s0; i < L0.length; i++) { const m = (L0[i] + R0[i]) / 2; if (!isFinite(m)) { nan++; continue; } sum += m * m; peak = Math.max(peak, Math.abs(L0[i]), Math.abs(R0[i])); }
      const N = 2048, re = new Float64Array(N), im = new Float64Array(N);
      let wsum = 0, fsum = 0;
      for (let i0 = s0; i0 + N <= L0.length; i0 += N * 4) {
        for (let k = 0; k < N; k++) { re[k] = (L0[i0 + k] + R0[i0 + k]) * 0.5 * (0.5 - 0.5 * Math.cos(2 * Math.PI * k / N)); im[k] = 0; }
        for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
        for (let len = 2; len <= N; len <<= 1) {
          const ang = -2 * Math.PI / len;
          for (let i = 0; i < N; i += len) for (let k = 0; k < len / 2; k++) {
            const wr = Math.cos(ang * k), wi = Math.sin(ang * k), a1 = i + k, b1 = i + k + len / 2;
            const xr = re[b1] * wr - im[b1] * wi, xi = re[b1] * wi + im[b1] * wr;
            re[b1] = re[a1] - xr; im[b1] = im[a1] - xi; re[a1] += xr; im[a1] += xi;
          }
        }
        for (let k = 1; k < N / 2; k++) { const p = re[k] * re[k] + im[k] * im[k]; wsum += p; fsum += p * k * SR / N; }
      }
      const db = (x) => (x > 0 ? 20 * Math.log10(x) : -Infinity);
      return { rms: db(Math.sqrt(sum / Math.max(1, L0.length - s0))), peak: db(peak), centroid: wsum > 0 ? Math.round(fsum / wsum) : 0, nan, errs,
        zone: z ? z.id : null, hour: g.clock ? g.clock.label() : '', live: { bed: live.bed, built: live.built, zone: live.zone, zoneSound: live.zoneSound, layers: live.layers, room: live.room },
        built: { built: dbg.built, layers: dbg.layers, mix: dbg.mix, room: dbg.room, zoneSound: dbg.zoneSound }, loops: loops.filter((L) => L.pos).map((L) => L.name + '@' + Math.hypot(L.pos[0], L.pos[1], L.pos[2]).toFixed(1) + 'm') };
    }, { seconds });
    const f = (x) => (Number.isFinite(x) ? x.toFixed(1) : '-inf');
    console.log(`zone ${found.id} (${found.name || ''}${found.place ? ', ' + found.place : ''}) at ${res.hour}: asks ${found.ambience || 'none'}, ${found.reverb || 'room'}${found.sound ? ', own sound ' + JSON.stringify(found.sound) : ''}`);
    console.log(`  in the game now: bed ${res.live.built} in zone ${res.live.zone}, room ${res.live.room}${res.live.zoneSound ? ', zone sound ' + JSON.stringify(res.live.zoneSound) : ''}`);
    console.log(`  rendered: bed ${res.built.built}, layers [${res.built.layers.join(' ')}], room ${res.built.room}, mix ${res.built.mix ? JSON.stringify(res.built.mix) : 'as built'}`);
    console.log(`  loops near: ${res.loops.length ? res.loops.join(' ') : 'none'}`);
    console.log(`  rms ${f(res.rms)} dB   peak ${f(res.peak)} dB   centroid ${res.centroid} Hz${Number.isFinite(res.rms) ? '' : '   (silent)'}`);
    if (res.nan) console.log('  NaN samples: ' + res.nan);
    for (const e of res.errs) console.log('  warning: ' + e);
    code = res.nan ? 1 : 0;      // the game's own console errors are printed below, but are not the sound's
  }
  if (errors.length) { console.log('console errors:'); for (const e of errors.slice(0, 12)) console.log('  ' + e); }
} catch (e) {
  console.error('audio-zone failed:', e.message);
} finally {
  await browser.close();
}
process.exit(code);
