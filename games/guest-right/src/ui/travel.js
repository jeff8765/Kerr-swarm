// The board of the Glide: every drum by row, as a station's departures board shows them. The highlighted drum shows
// its kind, its motto, what it is known for and when its lamps come up; the drum you are in and the ones you have been
// to are marked. Picking one asks once ("Take the Glide to Sloe" / "Stay") and resolves with its id, or null.
//   ui.travel.open({ drums: [{ id, name, row, kind, motto, known, says, lamps, here, been }], here }) -> Promise<id|null>
// Keys: arrows or W/S to move, A/D or Left/Right to jump a row, E/Space/Enter to pick, Esc to go back. A gamepad's
// stick or pad moves, A picks, B goes back.

import { h, btn, isKey } from './dom.js';
import { openScreen } from './stack.js';

const CSS = `
.gr-tv { position: relative; width: min(1000px, 100%); max-height: min(94vh, 860px); display: flex; flex-direction: column; padding-top: 22px; }
.gr-tv::before { content: ''; position: absolute; inset: 6px; border: 1px solid var(--line-3); pointer-events: none; border-radius: 2px; }
.gr-tv-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; padding: 0 34px 12px; border-bottom: 1px solid var(--line); }
.gr-tv-title { font: italic 600 clamp(28px, 4.4vw, 38px)/1.05 var(--serif); color: var(--gold); margin-top: 6px; }
.gr-tv-clock { font: 600 13px/1 var(--cond); letter-spacing: .16em; text-transform: uppercase; color: var(--dim); white-space: nowrap; }
.gr-tv-body { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); min-height: 0; flex: 1; }
.gr-tv-list { overflow-y: auto; padding: 8px 18px 16px 22px; border-right: 1px solid var(--line); scrollbar-width: thin; scrollbar-color: rgba(255,217,160,.25) transparent; }
.gr-tv-row { font: 600 11.5px/1 var(--cond); letter-spacing: .2em; text-transform: uppercase; color: var(--lamp); opacity: .8; padding: 14px 16px 6px; }
.gr-tv-row:first-child { padding-top: 6px; }
.gr-tv-item { grid-template-columns: 1fr auto; padding: 8px 16px 9px; border-top: 1px solid var(--line-3); }
.gr-tv-row + .gr-tv-item { border-top: 0; }
.gr-tv-item .gr-item-n { font: 600 21px/1.15 var(--serif); }
.gr-tv-item .gr-tv-k { grid-column: 1 / 2; font: 400 13px/1.3 var(--sans); color: var(--dim); }
.gr-tv-mark { grid-row: 1; grid-column: 2; font: 600 10.5px/1 var(--cond); letter-spacing: .14em; text-transform: uppercase; color: var(--faint); white-space: nowrap; }
.gr-tv-mark.is-here { color: var(--leaf); }
.gr-tv-mark.is-been { color: var(--lamp); }
.gr-tv-item.is-here .gr-item-n { font-style: italic; color: var(--leaf); }
.gr-tv-card { padding: 18px 30px 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
.gr-tv-name { font: italic 600 clamp(32px, 4.6vw, 44px)/1 var(--serif); color: var(--gold); }
.gr-tv-sub { font: 600 12px/1.3 var(--cond); letter-spacing: .16em; text-transform: uppercase; color: var(--dim); }
.gr-tv-motto { font: italic 500 22px/1.25 var(--serif); color: var(--text); border-left: 2px solid var(--lamp); padding: 2px 0 2px 12px; }
.gr-tv-p { font: 400 15.5px/1.5 var(--sans); color: var(--text); }
.gr-tv-p.is-dim { color: var(--dim); font-style: italic; }
.gr-tv-facts { display: flex; gap: 22px; flex-wrap: wrap; margin-top: 2px; }
.gr-tv-fact b { display: block; font: 600 22px/1 var(--cond); color: var(--gold); letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.gr-tv-fact span { font: 600 10.5px/1.2 var(--cond); letter-spacing: .16em; text-transform: uppercase; color: var(--dim); }
.gr-tv-ask { margin-top: auto; padding-top: 14px; border-top: 1px solid var(--line); display: flex; flex-direction: column; gap: 10px; }
.gr-tv-q { font: italic 500 19px/1.3 var(--serif); color: var(--lamp); }
.gr-tv-btns { display: flex; gap: 10px; flex-wrap: wrap; }
.gr-tv-note { font: 600 11px/1.3 var(--cond); letter-spacing: .14em; text-transform: uppercase; color: var(--faint); }
.gr-tv-foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 10px 28px 14px; border-top: 1px solid var(--line); }
.gr-tv-keys { display: flex; gap: 14px; flex-wrap: wrap; font: 600 11px/1 var(--cond); letter-spacing: .12em; text-transform: uppercase; color: var(--dim); }
.gr-tv-keys span { display: inline-flex; align-items: center; gap: 6px; }
@media (max-width: 720px) {
  .gr-tv-body { grid-template-columns: 1fr; grid-template-rows: minmax(0, 1fr) auto; }
  .gr-tv-list { border-right: 0; border-bottom: 1px solid var(--line); max-height: 46vh; }
  .gr-tv-card { padding: 12px 18px 14px; }
  .gr-tv-says, .gr-tv-keys { display: none; }
  .gr-tv-name { font-size: 30px; }
}
`;
function ensureStyle() {
  if (typeof document === 'undefined' || document.getElementById('gr-tv-style')) return;
  const st = document.createElement('style'); st.id = 'gr-tv-style'; st.textContent = CSS; document.head.appendChild(st);
}
const ROW_ORDER = ['Herb Row', 'Hedge Row', 'Gull Row', 'Weather Row', 'Bell Row', 'Kelp Row', 'Pigment Row', 'Grain Row'];
const cap = (t) => (t ? String(t).charAt(0).toUpperCase() + String(t).slice(1) : '');

export function createTravel(ctx) {
  let cur = null;

  function open(spec) {
    ensureStyle();
    if (cur) cur.close(null);
    const o = spec || {};
    const drums = (Array.isArray(o.drums) ? o.drums : []).filter((d) => d && d.id);
    const hereId = o.here || (drums.find((d) => d.here) || {}).id || null;
    const hereName = (drums.find((d) => d.id === hereId) || {}).name || '';
    // group by row, rows in the order the Glide runs
    const rows = [], byRow = new Map();
    for (const d of drums) { const r = d.row || 'Elsewhere'; if (!byRow.has(r)) { byRow.set(r, []); rows.push(r); } byRow.get(r).push(d); }
    const ri = (r) => { const i = ROW_ORDER.indexOf(r); return i < 0 ? 99 : i; };
    rows.sort((a, b) => ri(a) - ri(b));
    const list = h('div', 'gr-tv-list');
    list.setAttribute('role', 'listbox');
    const items = [];
    rows.forEach((r, rIndex) => {
      list.appendChild(h('div', 'gr-tv-row', r));
      for (const d of byRow.get(r)) {
        const isHere = d.id === hereId;
        const mark = isHere ? h('div', 'gr-tv-mark is-here', 'You are here') : d.been ? h('div', 'gr-tv-mark is-been', 'Been') : h('div', 'gr-tv-mark', d.lamps ? 'Lamps ' + d.lamps : '');
        const row = btn('gr-item gr-tv-item' + (isHere ? ' is-here' : ''), [h('div', 'gr-item-n', d.name || d.id), mark, h('div', 'gr-tv-k', cap(d.kind))]);
        row.setAttribute('role', 'option');
        row.tabIndex = -1;
        const i = items.length;
        row.addEventListener('mouseenter', () => { if (!asking) setFocus(i, true); });
        row.addEventListener('focus', () => { if (!asking) setFocus(i, false); });
        row.addEventListener('click', () => { setFocus(i, false); pick(i); });
        list.appendChild(row);
        items.push({ row, d, isHere, r: rIndex });
      }
    });
    if (!items.length) list.appendChild(h('div', 'gr-tv-row', 'The board is blank.'));
    const card = h('div', 'gr-tv-card');
    card.setAttribute('aria-live', 'polite');
    const head = h('div', 'gr-tv-head', [
      h('div', '', [h('div', 'gr-kicker', 'The Glide'), h('div', 'gr-tv-title', hereName ? 'Departures from ' + hereName : 'Departures')]),
      h('div', 'gr-tv-clock', 'Sixteen drums · cars on the turn'),
    ]);
    const leave = btn('gr-btn is-quiet', ['Leave the board', h('span', 'gr-key is-small', 'Esc')]);
    leave.addEventListener('click', () => handle.close(null));
    const keys = h('div', 'gr-tv-keys', [
      h('span', '', [h('span', 'gr-key is-small', 'W'), h('span', 'gr-key is-small', 'S'), 'Drum']),
      h('span', '', [h('span', 'gr-key is-small', 'A'), h('span', 'gr-key is-small', 'D'), 'Row']),
      h('span', '', [h('span', 'gr-key is-small', 'E'), 'Choose']),
    ]);
    const panel = h('div', 'gr-tv gr-panel gr-rise', [head, h('div', 'gr-tv-body', [list, card]), h('div', 'gr-tv-foot', [keys, leave])]);

    let focus = -1, asking = false, go = null, stay = null;
    function fill(it) {
      card.textContent = '';
      if (!it) return;
      const d = it.d;
      const facts = h('div', 'gr-tv-facts', [
        d.lamps ? h('div', 'gr-tv-fact', [h('b', '', d.lamps), h('span', '', 'Lamps up')]) : null,
        h('div', 'gr-tv-fact', [h('b', '', it.isHere ? 'Here' : d.been ? 'Been' : 'New'), h('span', '', it.isHere ? 'You are in it' : d.been ? 'You have been' : 'Not yet visited')]),
      ]);
      card.appendChild(h('div', '', [h('div', 'gr-tv-sub', (d.row || '') + (d.kind ? ' · ' + d.kind : '')), h('div', 'gr-tv-name', d.name || d.id)]));
      if (d.motto) card.appendChild(h('div', 'gr-tv-motto', d.motto));
      if (d.known) card.appendChild(h('div', 'gr-tv-p', d.known));
      if (d.says) card.appendChild(h('div', 'gr-tv-p is-dim gr-tv-says', d.says));
      card.appendChild(facts);
      const ask = h('div', 'gr-tv-ask');
      go = stay = null;
      if (it.isHere) ask.appendChild(h('div', 'gr-tv-note', 'You are in ' + (d.name || d.id) + '. Choose another drum to ride to it.'));
      else if (!asking) ask.appendChild(h('div', 'gr-tv-note', 'Choose ' + (d.name || d.id) + ' to take the next car'));
      else {
        go = btn('gr-btn is-primary', ['Take the Glide to ' + (d.name || d.id)]);
        stay = btn('gr-btn is-quiet', ['Stay']);
        go.addEventListener('click', () => { ctx.sfx('click'); handle.close(d.id); });
        stay.addEventListener('click', () => back());
        ask.appendChild(h('div', 'gr-tv-q', 'The next car for ' + (d.name || d.id) + ' leaves on the turn.'));
        ask.appendChild(h('div', 'gr-tv-btns', [go, stay]));
      }
      card.appendChild(ask);
    }
    function setFocus(i, sound) {
      if (!items[i]) return;
      if (i !== focus) {
        focus = i;
        items.forEach((x, j) => x.row.classList.toggle('is-focus', j === i));
        fill(items[i]);
        if (sound) ctx.sfx('hover');
      }
      try { items[i].row.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
      items[i].row.scrollIntoView({ block: 'nearest' });
    }
    function move(dn) { if (!items.length) return; setFocus(((focus < 0 ? 0 : focus) + dn + items.length) % items.length, true); }
    function jumpRow(dn) {
      if (!items.length) return;
      const r = items[focus < 0 ? 0 : focus].r, nr = rows.length;
      for (let k = 1; k <= nr; k++) { const want = (r + dn * k + nr * 4) % nr, j = items.findIndex((x) => x.r === want); if (j >= 0) { setFocus(j, true); return; } }
    }
    function pick(i) {
      const it = items[i]; if (!it) return;
      if (it.isHere) { ctx.sfx('deny'); it.row.classList.remove('is-deny'); void it.row.offsetWidth; it.row.classList.add('is-deny'); return; }
      ctx.sfx('click'); asking = true; fill(it);
      try { go.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    }
    function back() { if (!asking) return; asking = false; ctx.sfx('click'); const i = focus; focus = -1; setFocus(i, false); }
    function toggle() { if (!go) return; const t = document.activeElement === go ? stay : go; try { t.focus({ preventScroll: true }); } catch (err) { /* ignore */ } ctx.sfx('hover'); }
    function activate() { if (asking) { if (document.activeElement === stay) back(); else if (go) go.click(); } else pick(focus < 0 ? 0 : focus); }
    function firstFocus() {
      const hi = items.findIndex((x) => x.isHere);
      if (hi < 0) return 0;
      const sameRow = items.findIndex((x, j) => j > hi && x.r === items[hi].r);
      return sameRow >= 0 ? sameRow : (hi + 1) % items.length;
    }

    const handle = openScreen(ctx, {
      name: 'travel', panel, label: 'The Glide departures board',
      focus: () => (asking ? go : items[focus < 0 ? firstFocus() : focus] ? items[focus < 0 ? firstFocus() : focus].row : leave),
      key: (e) => {
        const k = e.key;
        if (asking) {
          if (k === 'Escape' || isKey(e, 'q')) { e.preventDefault(); back(); return true; }
          if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown' || isKey(e, 'a', 'd', 'w', 's')) { e.preventDefault(); toggle(); return true; }
          if (isKey(e, 'e')) { e.preventDefault(); if (!e.repeat) activate(); return true; }
          return false;                    // Enter and Space press the focused button
        }
        if (k === 'ArrowDown' || isKey(e, 's')) { e.preventDefault(); move(1); return true; }
        if (k === 'ArrowUp' || isKey(e, 'w')) { e.preventDefault(); move(-1); return true; }
        if (k === 'ArrowRight' || isKey(e, 'd')) { e.preventDefault(); jumpRow(1); return true; }
        if (k === 'ArrowLeft' || isKey(e, 'a')) { e.preventDefault(); jumpRow(-1); return true; }
        if (isKey(e, 'e', ' ', 'Enter')) {
          if (document.activeElement === leave) return false;
          e.preventDefault(); if (!e.repeat) pick(focus < 0 ? firstFocus() : focus); return true;
        }
        return false;
      },
      onClose: () => { if (cur === handle) cur = null; stopPad(); },
    });
    cur = handle;
    if (items.length) setFocus(firstFocus(), false);

    // a gamepad: stick or pad to move, A to choose, B to go back (edges only, with a held repeat)
    let raf = 0, prev = null, holdT = 0, holdDir = '';
    function padState() {
      let gp = null; try { const ps = navigator.getGamepads ? navigator.getGamepads() : null; if (ps) for (const p of ps) if (p && p.connected) { gp = p; break; } } catch (err) { /* no pads */ }
      if (!gp) return null;
      const b = (n) => !!(gp.buttons[n] && gp.buttons[n].pressed), ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
      return { up: b(12) || ay < -0.55, down: b(13) || ay > 0.55, left: b(14) || ax < -0.55, right: b(15) || ax > 0.55, a: b(0), b: b(1) };
    }
    function padTick(t) {
      if (handle.closed) return;
      raf = requestAnimationFrame(padTick);
      const s = padState(); if (!s) { prev = null; return; }
      if (!prev) { prev = s; return; }                 // whatever is held when the board opens does nothing
      const dir = s.up ? 'up' : s.down ? 'down' : s.left ? 'left' : s.right ? 'right' : '';
      let fire = '';
      if (dir && dir !== holdDir) { fire = dir; holdT = t + 380; } else if (dir && t > holdT) { fire = dir; holdT = t + 140; }
      holdDir = dir;
      if (fire) {
        if (asking) toggle();
        else if (fire === 'up') move(-1); else if (fire === 'down') move(1); else if (fire === 'left') jumpRow(-1); else jumpRow(1);
      }
      if (s.a && !prev.a) activate();
      if (s.b && !prev.b) { if (asking) back(); else handle.close(null); }
      prev = s;
    }
    function stopPad() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    raf = requestAnimationFrame(padTick);
    return handle.promise;
  }

  return { open, close: () => { if (cur) cur.close(null); }, get isOpen() { return !!cur; } };
}
