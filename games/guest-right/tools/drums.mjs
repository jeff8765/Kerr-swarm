// Every drum, one after another: load it, stand at its station, its home block and its Hollow, then in a block of
// each of its regions, and say what was found. The dev server must be running (python tools/serve.py).
//
//   node tools/drums.mjs                          all sixteen
//   node tools/drums.mjs --drums sloe,rue         some
//   node tools/drums.mjs --page dist/index.html --out out/drums --settle 3 --q "t=13"
//   node tools/drums.mjs --drums sloe --regions   also a block of every region in every band it has a share of
//
// For each stop: frames a second, draw calls, triangles, lights, people, the zone's name and sub line.
// For each drum: what its profile leaves to Chervil, how many regions, lot kinds nobody registered, cab stops.
// Pictures land in out/drums/<drum>/<stop>.png. Console errors are printed per drum and make the exit code 1.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const get = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const ALL = ['chervil', 'sorrel', 'rue', 'lovage', 'tansy', 'yarrow', 'borage', 'sloe', 'kittiwake', 'gloaming', 'squall', 'carillon', 'dulse', 'madder', 'ochre', 'spelt'];
const drums = get('--drums', '') ? get('--drums', '').split(',').map((s) => s.trim()).filter(Boolean) : ALL;
const [w, h] = get('--size', '1280x720').split('x').map(Number);
const port = get('--port', '5190'), pageName = get('--page', ''), outDir = get('--out', 'out/drums'), q = get('--q', 't=13');
const settle = parseFloat(get('--settle', '3')), deep = args.includes('--regions');
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
if (!chrome) { console.log('No Chrome or Edge found.'); process.exit(1); }
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));

let code = 0;
for (const drum of drums) {
  const browser = await puppeteer.launch({
    executablePath: chrome, headless: 'new',
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--enable-unsafe-swiftshader', `--window-size=${w},${h}`, '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
    defaultViewport: { width: w, height: h },
  });
  try {
    const page = await browser.newPage();
    let errors = [], warns = [];
    page.on('console', (m) => { const t = m.text(); if (/favicon|status of 404/.test(t)) return; if (m.type() === 'error') errors.push(t.slice(0, 600)); else if (m.type() === 'warning') warns.push(t.slice(0, 600)); });
    page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
    const t0 = Date.now();
    await page.goto(`http://127.0.0.1:${port}/${pageName}?auto&drum=${drum}&${q}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const ok = await page.waitForFunction(() => window.game && window.game.ready, { timeout: +get('--timeout', '240000') }).then(() => true).catch(() => false);
    if (!ok) { console.log(`\n== ${drum}: DID NOT START\n` + errors.join('\n')); code = 1; continue; }
    const dir = path.join(outDir, drum); fs.mkdirSync(dir, { recursive: true });
    const head = await page.evaluate(() => {
      const g = window.game, P = g.profile || {};
      return { name: P.name, stub: !!P.stub, regions: (g.city && g.city.regions || []).map((r) => r.id), spawns: Object.keys(g.spawns), stops: g.cab ? g.cab.stops.map((s) => s.id) : [], places: Object.keys(g.places).length, landmarks: g.regions ? g.regions.list().map((r) => r.id) : [] };
    });
    console.log(`\n== ${drum} (${head.name}${head.stub ? ', a stub' : ''}): loaded in ${((Date.now() - t0) / 1000).toFixed(1)} s · ${head.places} places · ${head.regions.length} regions · ${head.landmarks.length} landmarks · ${head.stops.length} cab stops`);
    for (const t of warns.filter((x) => /borrows/.test(x))) console.log('   ' + t);
    const stat = async (name) => {
      await sleep(settle);
      const s = await page.evaluate(async () => {
        const g = window.game, st = g.pipeline.stats, z = g.zone, p = g.player;
        const fps = await new Promise((res) => { let n = 0; const t = performance.now(); const f = () => { n++; if (performance.now() - t < 1000) requestAnimationFrame(f); else res(n); }; requestAnimationFrame(f); });
        return { fps, calls: st.calls, tris: st.tris, lights: st.lights, people: g.people && g.people.count ? g.people.count() : 0, zone: z ? z.name : '(no zone)', sub: z ? z.sub || '' : '', frame: p.frame ? p.frame.id : '(nowhere)', pos: [p.pos.x, p.pos.y, p.pos.z].map((v) => +v.toFixed(1)) };
      }).catch((e) => ({ err: e.message }));
      try { await page.screenshot({ path: path.join(dir, name.replace(/[^a-z0-9.]+/gi, '_') + '.png') }); } catch (e) { /* ignore */ }
      if (s.err) { console.log(`   ${name.padEnd(26)} ${s.err}`); return; }
      console.log(`   ${name.padEnd(26)} ${String(s.fps).padStart(3)} fps ${String(s.calls).padStart(4)} calls ${(s.tris / 1000).toFixed(0).padStart(5)}k tris ${String(s.lights).padStart(3)} lights ${String(s.people).padStart(5)} people · ${s.zone}${s.sub ? ' · ' + s.sub : ''}${s.frame === '(nowhere)' ? ' · NOWHERE' : ''}`);
      if (s.zone === '(no zone)') console.log('     (standing in no zone at ' + s.frame + ' ' + s.pos.join(', ') + ')');
    };
    for (const sp of ['start', 'home', 'hollow']) {
      if (!head.spawns.includes(sp)) { console.log(`   ${sp.padEnd(26)} no such spawn`); if (drum !== 'chervil' || sp !== 'home') code = 1; continue; }
      await page.evaluate((id) => (window.game.goTo ? window.game.goTo(id) : window.game.go(id)), sp).catch((e) => errors.push('[go ' + sp + '] ' + e.message));
      await stat(sp);
    }
    for (const rid of head.regions) {
      const cells = await page.evaluate((id, deep) => {
        const g = window.game, out = [], seen = new Set();
        for (const L0 of (deep ? [1, 8, 20, 32, 44, 54] : [1])) { const c = g.city.nearestOfRegion(id, { L: L0, i: 0, j: 3 }); if (c && !seen.has(c.key) && !g.city.info(c).built) { seen.add(c.key); out.push(c); } }
        return out;
      }, rid, deep);
      if (!cells.length) { console.log(`   region ${rid}: no quarter of it anywhere`); code = 1; continue; }
      for (const c of cells) {
        const r = await page.evaluate(async (cell) => { const g = window.game; const x = await g.city.go(cell, null); const info = g.city.info(cell); return x ? { name: info.name, quarter: info.quarter, band: info.band, kinds: x.plan.lots.map((l) => g.city.keyOf(l)).filter((k, i, a) => a.indexOf(k) === i && !/^(lobby)$/.test(k)).join(' ') } : null; }, c).catch((e) => ({ err: e.message }));
        if (!r || r.err) { console.log(`   region ${rid} ${c.key}: ${r ? r.err : 'did not build'}`); code = 1; continue; }
        await stat('region ' + rid + ' ' + c.key);
        console.log(`     ${r.name}, ${r.quarter} (${r.band}): ${r.kinds}`);
      }
    }
    const errs = [...new Set(errors)];
    if (errs.length) { code = 1; console.log('   ERRORS (' + errs.length + '):'); for (const e of errs.slice(0, 12)) console.log('     ' + e.split('\n').slice(0, 3).join(' | ')); }
    const other = [...new Set(warns.filter((x) => !/borrows/.test(x)))];
    if (other.length) { console.log('   warnings (' + other.length + '):'); for (const e of other.slice(0, 6)) console.log('     ' + e.split('\n')[0]); }
  } catch (e) { console.log(`\n== ${drum}: ${e.message}`); code = 1; } finally { await browser.close(); }
}
process.exit(code);
