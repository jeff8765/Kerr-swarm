// The sign atlas: every painted, chalked or lit piece of text in the world is drawn with the 2D canvas into pages of
// one texture array, which the world shader samples for geometry flagged as "atlas".
//
// Space is handed out in BANDS: strips the full width of a page, BAND px tall (or as tall as a taller sign needs), cut
// from a page's free rows. A band belongs to one owner, and its signs sit on SHELVES of like heights.
//  - A GROUP is a region that loads later (a landmark you ride a cab to, a block of the city streaming in round you): it
//    draws its signs between begin(id) and end(), and release(id) gives its bands back whole, so the space a block used
//    is free again the moment it goes and nothing silts up.
//  - Signs drawn with no group (the places built when the game starts, and anything that outlives a region) are
//    PERMANENT. They take bands from the first pages, groups from the last, and the two meet wherever the drum's own
//    start-up signs end: no page is set aside for either, so a drum with few start-up signs has more room for blocks.
//  - A sign more than one loaded group asks for (a street name seen from two blocks, a notice every block puts up) is
//    COMMON: the second group to ask paints it once more into the common bands, and it is lent from there to every
//    group that asks while any of them is loaded; each common sign is counted, its place reused when the last of its
//    groups goes, and a common band given back when it is empty. (Lending the first group's own copy instead would keep
//    that group's whole band alive after it went, for one sign: in Kittiwake that held three pages.)
// A sign that does not fit makes the texture grow (up to `max` pages), else it is drawn at half size, else left blank,
// and says so. Each sign is drawn on a scratch canvas and only its rectangle is copied into the texture, so no page
// keeps a canvas of its own. What a sign costs, and what a block may hold: ARCHITECTURE.md, "What a sign costs".
import * as THREE from 'three';

const PROBE = typeof location !== 'undefined' && /[?&]signlog\b/.test(location.search);      // ?signlog: a [signs] line for every sign
const MIP_EVERY = 8;             // while signs keep coming, rebuild the mipmaps at most once in this many frames
const BAND = 256;                // the usual height of a band, in pixels of a full-size page
const PAD = 4;                   // pixels kept clear right of and below every sign
// shelf heights: a sign's shelf is the first of these at least as tall as it (with its margin), and it may sit on one
// up to half as tall again, so signs of like heights share shelves and few shelves are left part-filled
const SHELF = []; for (let h = 16; h <= 4096; h += h < 64 ? 8 : h < 128 ? 16 : h < 256 ? 32 : h < 512 ? 64 : 128) SHELF.push(h);
function shelfH(h) { for (const s of SHELF) if (s >= h) return s; return h; }
function owner(id) { return { id, bands: [], shelves: [], cache: new Map(), common: [], keys: [], px: 0 }; }

export class Atlas {
  constructor(renderer, opts = {}) {
    this.renderer = renderer; this.gl = renderer.getContext();
    this.size = opts.size || 2048; this.pages = opts.pages || 4; this.dyn = opts.dynamic || 0;
    this.total = this.pages + this.dyn;            // pages to start with; `pages` and `dynamic` only say how many
    this.scale = this.size / 2048;                 // drawing scale (1 at full size)
    this.band = Math.max(64, Math.round(BAND * this.scale));
    // a canvas kept in memory, not on the GPU: every sign is read straight back out of it, and a GPU canvas makes each read a round trip
    this.scratch = document.createElement('canvas'); this.sctx = this.scratch.getContext('2d', { willReadFrequently: true });
    const gl = this.gl;
    this.glTex = gl.createTexture();
    renderer.state.bindTexture(gl.TEXTURE_2D_ARRAY, this.glTex);
    const levels = Math.floor(Math.log2(this.size)) + 1;
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, gl.RGBA8, this.size, this.size, this.total);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const ext = renderer.extensions.get('EXT_texture_filter_anisotropic');
    if (ext) gl.texParameterf(gl.TEXTURE_2D_ARRAY, ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, renderer.capabilities.getMaxAnisotropy()));
    renderer.state.unbindTexture();
    this._params = [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]];
    this._aniso = ext ? [ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, renderer.capabilities.getMaxAnisotropy())] : null;
    // when every page is full: `step` more at a time, up to `max` (opts.max; 0 never grows)
    this.step = opts.step || 2;
    this.max = Math.min(opts.max === undefined ? this.total + 6 : opts.max, gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS) || 256);
    // hand the raw texture to three.js
    this.texture = new THREE.Texture();
    const props = renderer.properties.get(this.texture);
    props.__webglTexture = this.glTex; props.__webglInit = true;
    this.perm = owner('permanent');
    this.cache = this.perm.cache;    // permanent signs by key
    this.groups = new Map();         // id -> { id, bands, shelves, cache, common (common signs it holds), keys (signs it painted), px }
    this.commons = owner('common');  // the common bands; commons.cache: key -> its slot
    this.seen = new Map();           // key -> group id: a sign painted by a group still loaded
    this.rows = []; for (let i = 0; i < this.total; i++) this.rows.push([[2, this.size - 2]]);    // the free rows [y0, y1) of each page
    this.bandPx = { perm: 0, pool: 0, common: 0 };
    this.group = null;               // the group now being drawn, or null
    this.mips = false;               // mipmaps need rebuilding
    this.fresh = false;              // something was painted since the last flush()
    this.mipAge = MIP_EVERY;         // frames since the mipmaps were last rebuilt
    this.count = 0;
    // what add() did (common: painted again as a common sign; shared: lent a common sign), and the ms painting and uploading took
    this.stats = { painted: 0, common: 0, shared: 0, hits: 0, ms: 0, halved: 0, blank: 0, grew: 0 };
    this._warned = new Set();
  }
  // Signs added from now until end() belong to a group.
  begin(id) { this.group = id; if (!this.groups.has(id)) this.groups.set(id, owner(id)); }
  end() { this.group = null; }
  // Give a group's bands back, and its hold on common signs. Anything still drawn with its rects will show whatever is
  // drawn there next.
  release(id) {
    const g = this.groups.get(id); if (!g) return;
    for (const k of g.keys) if (this.seen.get(k) === id) this.seen.delete(k);
    for (const b of g.bands) this._freeBand(b);
    const C = this.commons;
    for (const sl of g.common) {
      if (--sl.refs > 0) continue;
      if (sl.key && C.cache.get(sl.key) === sl) C.cache.delete(sl.key);
      sl.shelf.holes.push({ x: sl.x, w: sl.w + PAD });
      if (--sl.band.live === 0) { this._freeBand(sl.band); C.bands = C.bands.filter((b) => b !== sl.band); C.shelves = C.shelves.filter((s) => s.band !== sl.band); }
    }
    this.groups.delete(id); if (this.group === id) this.group = null;
    if (this.onRelease) { try { this.onRelease(id); } catch (e) { console.error('[atlas] ' + e); } }
  }
  // How the atlas is used, as shares of all of it (0..1): permanent signs, groups (with the common signs), common signs,
  // free; of: pages in all. groups: each loaded group's signs as a share of one page (a block may use more than one page:
  // the limit is what is free, not a page).
  usage() {
    const page = this.size * this.size, all = page * this.total, groups = {}, B = this.bandPx;
    for (const [id, g] of this.groups) groups[id] = Math.round(100 * (g.px || 0) / page) + '%';
    return { permanent: B.perm / all, pool: (B.pool + B.common) / all, common: B.common / all, free: 1 - (B.perm + B.pool + B.common) / all, of: this.total, groups };
  }
  // A band h px tall: permanent ones from the top of the first pages down, the others from the bottom of the last pages up.
  _newBand(h, kind) {
    const perm = kind === 'perm';
    for (let n = 0; n < this.total; n++) {
      const page = perm ? n : this.total - 1 - n, rows = this.rows[page];
      for (let i = perm ? 0 : rows.length - 1; perm ? i < rows.length : i >= 0; i += perm ? 1 : -1) {
        const r = rows[i]; if (r[1] - r[0] < h) continue;
        let y0, y1; if (perm) { y0 = r[0]; y1 = y0 + h; r[0] = y1; } else { y1 = r[1]; y0 = y1 - h; r[1] = y0; }
        if (r[1] - r[0] <= 0) rows.splice(i, 1);
        this.bandPx[kind] += h * this.size;
        return { page, y0, y1, top: 0, live: 0, kind };
      }
    }
    return null;
  }
  _freeBand(b) {
    if (b.free) return; b.free = true;
    const rows = this.rows[b.page]; rows.push([b.y0, b.y1]); rows.sort((p, q) => p[0] - q[0]);
    for (let i = rows.length - 2; i >= 0; i--) if (rows[i][1] >= rows[i + 1][0]) { rows[i][1] = Math.max(rows[i][1], rows[i + 1][1]); rows.splice(i + 1, 1); }
    this.bandPx[b.kind] -= (b.y1 - b.y0) * this.size;
  }
  // Room for pw x ph in an owner's bands: the lowest shelf it fits (a gap a common sign left, else the shelf's end), else
  // a new shelf in the first band with height to spare, else a new band.
  _place(O, kind, pw, ph) {
    const w = pw + PAD, h = shelfH(ph + PAD), S = this.size;
    if (h > S - 4 || w > S - 4) return null;
    let sh = null, hole = null;
    for (const q of O.shelves) {
      if (q.h < h || q.h > h * 1.5 + 8 || (sh && q.h >= sh.h)) continue;
      const g = q.holes.find((o) => o.w >= w);
      if (g || q.x + w <= S - 2) { sh = q; hole = g || null; }
    }
    if (!sh) {
      let b = null; for (const q of O.bands) if (q.y1 - q.y0 - q.top >= h) { b = q; break; }
      if (!b) { b = this._newBand(h <= this.band ? this.band : h, kind); if (!b) return null; O.bands.push(b); }
      sh = { band: b, y: b.y0 + b.top, h, x: 2, holes: [] }; b.top += h; O.shelves.push(sh);
    }
    let x;
    if (hole) { x = hole.x; hole.x += w; hole.w -= w; if (hole.w < 8) sh.holes.splice(sh.holes.indexOf(hole), 1); } else { x = sh.x; sh.x += w; }
    sh.band.live++;
    return { page: sh.band.page, x, y: sh.y, w: pw, h: ph, band: sh.band, shelf: sh, key: null, refs: 1 };
  }
  // cw, ch: the size of the slot when it is bigger than the sign (the rest is cleared, so nothing of an old sign shows)
  // Only the sign's own rectangle is sent to the graphics card; the mipmaps follow in flush().
  _paint(page, x, y, pw, ph, w, h, draw, cw, ch, k) {
    const c = this.scratch, S = this.scale * (k || 1), T0 = performance.now();
    c.width = cw || pw; c.height = ch || ph;        // resizing clears it and resets the context
    const ctx = this.sctx;
    ctx.save(); ctx.scale(S, S);
    try { draw(ctx, w, h); } catch (e) { console.error('[atlas] draw failed', e); }
    ctx.restore();
    if (PROBE) { const T = performance.now(); ctx.getImageData(0, 0, 1, 1); this._raster = performance.now() - T; }      // the canvas records what it is told and draws it when read: make it draw now, to time the two apart
    const T1 = performance.now();
    const gl = this.gl, st = this.renderer.state;
    st.bindTexture(gl.TEXTURE_2D_ARRAY, this.glTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, x, y, page, c.width, c.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, c);
    st.unbindTexture();
    const T2 = performance.now();
    this.mips = true; this.fresh = true; this.stats.ms += T2 - T0;
    return [T1 - T0, T2 - T1];
  }
  // Reserve w x h pixels (at full-size scale) and draw into them. draw(ctx, w, h) is called with the origin at the rect's corner.
  // Returns { page, u0, v0, u1, v1, w, h } (v0 is the top edge). key: optional cache key. A sign with a key is painted once
  // per group: a group asking for a key finds it among its own signs, then among the permanent ones, then among the
  // common ones; one that another loaded group painted is painted once more, as a common sign, and lent from then on.
  add(w, h, draw, key) {
    const G = this.group ? this.groups.get(this.group) : null, cache = G ? G.cache : this.cache, C = this.commons;
    let O = G || this.perm, kind = G ? 'pool' : 'perm';
    if (key) {
      let r = cache.get(key);
      if (r) { this.stats.hits++; return r; }
      if (G) {
        r = this.cache.get(key);
        if (r && !r.blank) { G.cache.set(key, r); this.stats.hits++; return r; }
        const sl = C.cache.get(key);
        if (sl) {
          sl.refs++; G.common.push(sl); G.px += sl.w * sl.h; G.cache.set(key, sl.r); this.stats.shared++;
          if (PROBE) console.log('[signs] share ' + String(key).slice(0, 60));
          return sl.r;
        }
        const by = this.seen.get(key);
        if (by !== undefined && by !== G.id && this.groups.has(by)) { O = C; kind = 'common'; }
      }
    }
    const S = this.scale; let pw = Math.max(1, Math.ceil(w * S)), ph = Math.max(1, Math.ceil(h * S)), k = 1;
    // a picture too big for a page (with its margins) is drawn a little smaller, not left out
    const lim = this.size - 16;
    if (pw > lim || ph > lim) { k = Math.min(lim / pw, lim / ph); pw = Math.max(1, Math.floor(pw * k)); ph = Math.max(1, Math.floor(ph * k)); }
    let at = this._place(O, kind, pw, ph);
    if (!at && this._grow()) at = this._place(O, kind, pw, ph);
    if (!at) {
      // full: draw it at half size (still legible close to), and only then leave it blank
      const pw2 = Math.max(1, Math.floor(pw * 0.5)), ph2 = Math.max(1, Math.floor(ph * 0.5));
      at = this._place(O, kind, pw2, ph2);
      const who = this.group || 'permanent';
      if (!this._warned.has(who)) { this._warned.add(who); console.warn('[atlas] full' + (this.group ? ' (group ' + this.group + ')' : '') + ': its later signs are drawn at half size, or left blank ' + JSON.stringify(this.usage())); }
      if (!at) { this.stats.blank++; const r0 = { page: 0, u0: 0.001, v0: 0.001, u1: 0.002, v1: 0.002, w, h, blank: true }; if (key) cache.set(key, r0); return r0; }
      this.stats.halved++; k *= 0.5; pw = pw2; ph = ph2;
    }
    const q = this._paint(at.page, at.x, at.y, pw, ph, w, h, draw, pw + PAD, ph + PAD, k);      // the margin is cleared too: a band given back holds old signs
    if (PROBE) console.log('[signs] ' + (kind === 'common' ? 'common ' : 'add ') + pw + 'x' + ph + ' draw ' + q[0].toFixed(1) + ' (raster ' + (this._raster || 0).toFixed(1) + ') upload ' + q[1].toFixed(1) + ' (' + (key ? String(key).slice(0, 60) : '-') + ')');
    const r = { page: at.page, u0: (at.x + 0.5) / this.size, v0: (at.y + 0.5) / this.size, u1: (at.x + pw - 0.5) / this.size, v1: (at.y + ph - 0.5) / this.size, w, h };
    if (k !== 1) r.k = k;
    if (G) G.px += pw * ph; else this.perm.px += pw * ph;
    if (kind === 'common') { at.key = key; at.r = r; C.cache.set(key, at); G.common.push(at); this.stats.common++; }
    else if (G && key) { this.seen.set(key, G.id); G.keys.push(key); }
    if (key) { r.key = key; cache.set(key, r); }
    this.count++; this.stats.painted++;
    return r;
  }
  // More pages, when the ones there are fill: a new texture array with `step` more, the old pages copied across on the
  // graphics card (a few milliseconds), up to `max` pages. Each 2048 px page is 22 MB of graphics memory with its mipmaps.
  _grow() {
    const add = Math.min(this.step, this.max - this.total); if (add <= 0) return false;
    const gl = this.gl, st = this.renderer.state, n = this.total + add, levels = Math.floor(Math.log2(this.size)) + 1, T0 = performance.now();
    const tex = gl.createTexture();
    st.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, gl.RGBA8, this.size, this.size, n);
    for (const [p, v] of this._params) gl.texParameteri(gl.TEXTURE_2D_ARRAY, p, v);
    if (this._aniso) gl.texParameterf(gl.TEXTURE_2D_ARRAY, this._aniso[0], this._aniso[1]);
    const fb = gl.createFramebuffer(), prev = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb);
    for (let i = 0; i < this.total; i++) {
      gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, this.glTex, 0, i);
      gl.copyTexSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, 0, 0, this.size, this.size);
    }
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, prev); gl.deleteFramebuffer(fb);
    st.unbindTexture();
    gl.deleteTexture(this.glTex); this.glTex = tex;
    this.renderer.properties.get(this.texture).__webglTexture = tex;
    for (let i = this.total; i < n; i++) this.rows.push([[2, this.size - 2]]);
    this.total = n; this.mips = true; this.mipAge = MIP_EVERY; this.stats.grew++;
    console.log('[atlas] grew to ' + n + ' pages in ' + (performance.now() - T0).toFixed(1) + ' ms');
    return true;
  }
  // Redraw an existing rect (a changing board). It is no longer the sign its key named, so nobody else is given it.
  redraw(r, draw) {
    if (r.key) {
      const k = r.key, sl = this.commons.cache.get(k), by = this.seen.get(k);
      if (sl && sl.r === r) { this.commons.cache.delete(k); sl.key = null; }
      if (by !== undefined && this.groups.has(by) && this.groups.get(by).cache.get(k) === r) this.seen.delete(k);
      if (this.cache.get(k) === r) this.cache.delete(k);
      r.key = null;
    }
    const S = this.scale, k = r.k || 1, x = Math.round(r.u0 * this.size - 0.5), y = Math.round(r.v0 * this.size - 0.5);
    let pw = Math.max(1, Math.ceil(r.w * S)), ph = Math.max(1, Math.ceil(r.h * S));
    if (k !== 1) { pw = Math.max(1, Math.floor(pw * k)); ph = Math.max(1, Math.floor(ph * k)); }
    this._paint(r.page, x, y, pw, ph, r.w, r.h, draw, undefined, undefined, k);
  }
  // Rebuild the mipmaps if anything was drawn. Call once a frame (cheap when nothing changed). Rebuilding them is one
  // pass over every page (a few milliseconds of the graphics card), so while signs keep coming (a block being built, its
  // signs not yet seen) it is done at most once in MIP_EVERY frames, and again in the first frame with nothing new.
  flush() {
    const fresh = this.fresh; this.fresh = false;
    if (!this.mips || (fresh && this.mipAge < MIP_EVERY)) { this.mipAge++; return; }
    const gl = this.gl, st = this.renderer.state;
    st.bindTexture(gl.TEXTURE_2D_ARRAY, this.glTex);
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    st.unbindTexture();
    this.mips = false; this.mipAge = 0;
  }
}
