// shop.hours: Hours, Bought and Sold (content/drums/lovage.md, section 5). Resold Hollow plots, a tenth to the broker;
// the slate of this week's plots by hour and place, the Hollow under glass with pins, a rack of ribboned gift slips.
// What changes with the clock: today's spares are struck off the slate as their hour passes, and a spare's price falls
// as its hour comes near, so a slip bought at the turn of dusk costs half what it did at noon.
import { registerLot } from '../../city/lots.js';
import { local, meter, tell, toast, choose } from '../../places/lots_market_kit.js';
import { local as roomLocal, shell } from '../../places/lots_rooms_kit.js';
import { Rng, mixHex } from '../../core/util.js';
import { LV, RIBBONS, pick, someone, firstOf, regionOf, within, hourOf, dayOf, hm, custom, bump, tally, flagOf, setFlag, spend, mover } from './lots_shops_kit.js';
import { wallFrame, wallSlate, strike, hollowMap, mapCase, slipRack, cardWall } from './lots_shops_parts.js';
import { HOURS_NAMES, HOURS_OPEN, SLATE_FIXED, SLOT, SLOT_PRICE, SPARE_PLACES, REGION_PRICE, MAP_LINES, ASK_LINES, TENTH, BROKER, COUPLE, REGULARS, SHUT_CARD, SLIP_LINES, SELL_LINES, RIBBON_NAMES, THANKS } from './lots_shops_words.js';
import { priceText } from './lots_special_lotshall_words.js';

export const STYLE = {
  middling: { floor: ['terrazzo', LV.terrazzo], wall: LV.ivory, dado: { h: 1.1, mat: 'tile', tint: LV.celadon }, frame: LV.green, awning: [LV.celadon, LV.ivory], body: LV.umber, K: 3500 },
  gilt: { floor: ['carpet', mixHex(LV.vermilion, LV.ink, 0.6)], wall: LV.lime, dado: { h: 1.0, mat: 'panel', tint: LV.ink }, frame: LV.ink, awning: [LV.ink, LV.gilt], body: LV.ink, K: 4000 },
  lots: { floor: ['terrazzo', mixHex(LV.terrazzo, LV.slate, 0.25)], wall: LV.lime, dado: { h: 1.2, mat: 'panel', tint: LV.slate }, frame: LV.green, awning: [LV.green, LV.chalk], body: mixHex(LV.umber, LV.ink, 0.4), K: 3200 },
  shift: { floor: ['deckplate', '#8a8f8c'], wall: '#d9dcd6', dado: { h: 1.1, mat: 'paint', tint: LV.crew }, frame: LV.crew, awning: [LV.crew, LV.vermilion], body: LV.crew, K: 3800 },
  dims: { floor: ['planks', '#8b6a48'], wall: mixHex(LV.lime, '#c8b89a', 0.4), dado: { h: 1.0, mat: 'paint', tint: LV.umber }, frame: LV.umber, awning: [LV.umber, LV.ivory], body: LV.umber, K: 2700 },
};
STYLE.rota = STYLE.middling;

const r1 = (v) => Math.round(v * 10) / 10;
// u along a wall frame for a lot point
const uAt = (F, p, q) => (p - F.base[0]) * F.along[0] + (q - F.base[1]) * F.along[1];

registerLot('shop.hours', async (s, lot, plan, game, tick) => {
  const T0 = meter(s, game, 'hours ' + lot.id, tick), T = async () => { await T0(); };
  try {
    const info = plan.info, reg = regionOf(info), st = STYLE[reg], seed = lot.seed >>> 0, r = new Rng(seed ^ 0x6f6f);
    const RL = roomLocal(s, lot, T), L = local(s, lot), g = s.g, W = L.W, D = L.D, H = 3.1;
    const h = hourOf(game), hrs = HOURS_OPEN[reg] || HOURS_OPEN.middling, open = within(h, hrs[0], hrs[1] % 24), day = dayOf(game), dayN = game.clock ? game.clock.day : 1;
    const v = seed % 3, left = ((seed >>> 2) & 1) === 1, dp = left ? 1.5 : W - 1.5, sd = left ? 1 : -1;
    const nm = pick(seed, 3, HOURS_NAMES[reg] || HOURS_NAMES.middling); lot.name = nm[0]; lot.sub = nm[1];
    const broker = someone(r), B = BROKER[(seed >>> 4) % BROKER.length];
    const clip = await shell(RL, info, { H, floor: st.floor, ceil: ['paint', mixHex(st.wall, '#ffffff', 0.3)], wall: { tint: st.wall, mat: 'plaster', dado: st.dado, skirt: LV.ink },
      glow: { sky: '#fff3dc', ground: st.floor[1], power: open ? 0.4 : 0.12 },
      front: { style: 'glazed', door: { p: dp, w: 1.2 }, sign: { palette: [st.frame, LV.ivory, LV.gilt], w: Math.min(3.6, W - 2) }, frame: st.frame, plinth: st.frame, awning: st.awning, doorTint: st.frame } });
    T0.lap('shell');

    // ---------------- today's spares: three hours going spare, struck off as they pass ----------------
    const slots = Object.keys(SLOT), spares = [];
    for (let i = 0; i < 3; i++) {
      const pl = pick(seed + dayN * 7, 10 + i, SPARE_PLACES), sl = slots[(seed + dayN + i * 2) % 4];
      if (spares.some((x) => x.slot === sl && x.place === pl[0])) continue;
      spares.push({ i, place: pl[0], slot: sl, price: r1(SLOT_PRICE[sl] * pl[1] * (REGION_PRICE[reg] || 1)) });
    }
    spares.sort((a, b) => SLOT[a.slot][0] - SLOT[b.slot][0]);
    const lines = ['This week|kays'].concat(SLATE_FIXED.map((x) => x[0] + '|' + x[1]), spares.map((x) => 'Today, ' + x.place.toLowerCase() + ', ' + x.slot + '|' + priceText(x.price)));
    const fk = 'lv.hours.' + lot.id, rec0 = flagOf(game, fk), rec = rec0 && rec0.day === dayN ? rec0 : { day: dayN, slips: 0, took: [] };

    // ---------------- the layout, by seed: the map case across the room, in the middle, or in the window ----------------
    const back = wallFrame(L, 'back'), sideFar = wallFrame(L, left ? 'hi' : 'lo'), sideNear = wallFrame(L, left ? 'lo' : 'hi');
    let mc, slateF, slateU, slateW, rackF, rackU, brokerAt, counterAt, cardF;
    if (v === 0) {
      mc = { p: W / 2 + sd * 0.5, q: D - 2.7, w: Math.min(2.4, W - 3.6), d: 0.8 };
      brokerAt = [mc.p, D - 1.75, Math.PI]; slateF = back; slateU = 0; slateW = Math.min(3.0, W - 2.2);
      rackF = sideFar; rackU = uAt(sideFar, left ? W : 0, D * 0.42); cardF = sideNear;
    } else if (v === 1) {
      mc = { p: W / 2, q: D * 0.5 + 0.2, w: Math.min(2.2, W - 4.2), d: 0.9 };
      counterAt = [left ? W - 2.0 : 2.0, D - 1.0, 1.6]; brokerAt = [counterAt[0], D - 0.45, Math.PI];
      slateF = sideNear; slateU = uAt(sideNear, left ? 0 : W, D * 0.58); slateW = Math.min(2.8, D - 4.5);
      rackF = back; rackU = uAt(back, left ? W * 0.3 : W * 0.7, D); cardF = sideFar;
    } else {
      mc = { p: left ? W - 2.3 : 2.3, q: 1.35, w: Math.min(2.0, W - 5.2), d: 0.75 };
      counterAt = [W / 2, D - 1.6, Math.min(2.4, W - 3.5)]; brokerAt = [W / 2, D - 0.95, Math.PI];
      slateF = back; slateU = 0; slateW = Math.min(3.6, W - 2.2);
      rackF = sideNear; rackU = uAt(sideNear, left ? 0 : W, D * 0.62); cardF = sideFar;
    }
    const paperY = mapCase(L, mc.p, mc.q, mc.w, mc.d, { body: st.body, plinth: LV.ink });
    const pinsN = 8 + (seed % 9) + (reg === 'gilt' ? 6 : 0), free = hollowMap(L, mc.p, mc.q, mc.w, mc.d, paperY, seed, pinsN);
    // gilt pins for slips sold here today, hidden until the slip is tied
    const gilt = [];
    for (let k = 0; k < 4 && k < free.length; k++) {
      const f = free[(k * 5 + seed) % free.length];
      gilt.push(mover(L, [f[0], paperY, f[1]], (Hm) => { Hm.mat('cast', '#d0d0c8', { rough: -0.3 }); Hm.cyl(f[0], paperY + 0.004, f[1], 0.0025, 0.03, { segs: 4 }); Hm.mat('cast', LV.gilt, { rough: -0.4, emissive: 0.5 }); Hm.ball(f[0], paperY + 0.036, f[1], 0.009); }, { radius: 0.3, hidden: k >= rec.slips }));
    }
    if (counterAt) L.prop('counter', counterAt[0], 0, counterAt[1], 0, { w: counterAt[2], d: 0.6, h: 0.95, body: st.body, top: mixHex(LV.umber, LV.ivory, 0.3) }, { noSpots: true });
    await T();
    T0.lap('case');

    // ---------------- the slate, the rack, the window, today's figures ----------------
    const S = wallSlate(L, slateF, slateU, 1.95, slateW, 1.5, lines, { frame: st.frame });
    const strikes = spares.map((x, k) => { const c = slateF.pt(S.uc, 0.04); return mover(L, [c[0], S.lineY(5 + k), c[1]], strike(slateF, S, 5 + k), { radius: 2, hidden: true }); });
    const passed = (x, hh) => hh >= SLOT[x.slot][1] || rec.took.indexOf(x.i) >= 0;
    spares.forEach((x, k) => { if (strikes[k] && passed(x, h)) strikes[k].hide(false); });
    slipRack(L, rackF, rackU, 0.95, Math.min(2.0, rackF.len - 2.5), 4, seed);
    { const c = rackF.pt(rackU, 0.02); L.sign({ kind: 'label', text: 'Gift slips · ribbon free' }, c[0], 1.82, c[1], rackF.out, { w: 0.8, h: 0.14 }); }
    // the thank-you cards by the door, and a bench under them for whoever is waiting
    const cardU = uAt(cardF, cardF.base[0], 2.6 + (cardF === back ? 0 : 0)), cardQ = cardF === back ? D : 2.9;
    const cU = cardF === back ? uAt(back, W / 2, D) : uAt(cardF, cardF.base[0], cardQ);
    cardWall(L, cardF, cU, 1.35, 2.15, 1.5, 14 + (seed % 12), seed);
    { const c = cardF.pt(cU, 0.3); L.prop('bench', c[0], 0, c[1], Math.atan2(cardF.out[0], cardF.out[1]), { w: 1.3, back: true, wood: LV.umber, metal: LV.brass }, { noSpots: !open }); void cardU; }
    L.prop('plant', left ? W - 0.6 : 0.6, 0, D - 0.6, 0, {}, { noSpots: true });
    // the window: a little easel with one slip, ribboned, and a chalked card
    const wp = left ? (W + 2.4) / 2 : (W - 2.4) / 2, wq = 0.62;
    if (v !== 2) {
      s.detail(() => {
        g.mat('wood', LV.umber); L.box(wp - 0.25, 0.5, wq - 0.02, wp + 0.25, 0.53, wq + 0.25); L.tube([[wp, 0.53, wq + 0.2], [wp, 0.95, wq + 0.05]], 0.012, { segs: 4 });
        g.mat('paper', LV.paper[seed % LV.paper.length]); L.box(wp - 0.16, 0.7, wq + 0.04, wp + 0.16, 0.92, wq + 0.06);
        g.mat('weave', RIBBONS[seed % RIBBONS.length]); L.box(wp - 0.012, 0.7, wq + 0.03, wp + 0.012, 0.93, wq + 0.035); L.box(wp - 0.16, 0.8, wq + 0.03, wp + 0.16, 0.82, wq + 0.035);
      });
    }
    L.sign({ kind: 'chalk', title: 'A plot is a present', lines: ['an hour with nothing to do', 'in the best light in the Row', 'ribbon free'] }, v === 2 ? (left ? 1.4 : W - 1.4) : wp + 0.55 * sd, 0.75, 0.75, [0, -1], { w: 0.55, h: 0.8 });
    const span = (hrs[1] - hrs[0]), k = open ? Math.max(0, Math.min(1, ((h < hrs[0] ? h + 24 : h) - hrs[0]) / span)) : 1, R = new Rng(seed ^ dayN);
    const nIn = Math.round(R.i(3, 9) * k), nOut = Math.round(R.i(4, 12) * k), nSlip = Math.round(R.i(2, 8) * k) + rec.slips;
    const fig = { kind: 'notice', title: open ? 'Today' : 'Yesterday', lines: ['plots in|' + nIn, 'plots out|' + nOut, 'slips tied|' + nSlip, 'broker\'s tenth|' + priceText(r1(nOut * 6.5 * 0.1 + nIn * 0.3))] };
    const figAt = counterAt ? [counterAt[0] + counterAt[2] / 2 - 0.25, counterAt[1] - 0.31] : [mc.p + mc.w / 2 - 0.1, mc.q - mc.d / 2 - 0.1];
    L.sign(fig, figAt[0], 1.03, figAt[1], [0, -1], { w: 0.26, h: 0.34 });
    s.detail(() => { g.mat('wood', LV.umber); L.box(figAt[0] - 0.14, 0.92, figAt[1] - 0.02, figAt[0] + 0.14, 0.95, figAt[1] + 0.1); });
    await T();
    T0.lap('slate');

    // ---------------- light ----------------
    const lc = L.clip(0, 0, 0, W, H, D), K = st.K;
    L.lamp('globe', mc.p, H - 0.05, mc.q, { drop: 1.0, K, power: open ? 1.3 : 0.06, clip: lc, range: 5 });
    { const c = slateF.pt(S.uc, 1.7); L.lamp('spot', c[0], H - 0.08, c[1], { dir: [-slateF.out[0] * 0.8, -0.55, -slateF.out[1] * 0.8], cone: [40, 26], K, power: open ? 0.18 : 0.05, clip: lc, range: 4 }); }
    if (open) L.lamp('globe', dp, H - 0.05, 1.6, { drop: 0.7, K: K - 300, power: 0.8, clip: lc, range: 4.5 });
    { const c = rackF.pt(rackU, 0.3); L.lamp('sconce', c[0], 2.15, c[1], { face: rackF.out, K: K - 400, power: open ? 0.7 : 0.1, clip: lc, range: 3 }); }
    if (open || h >= 18 || h < 6) L.lamp('spot', v === 2 ? mc.p : wp, H - 0.2, 0.7, { dir: [0, -1, 0.15], cone: [40, 22], K: 2900, power: open ? 0.9 : 0.45, clip: lc, range: 3.5 });
    await T();
    T0.lap('light');

    // ---------------- people: the broker, a couple choosing a birthday plot, a regular ----------------
    const tg = (x) => ['hours', reg].concat(x || []);
    const cpS = [mc.p - 0.45, mc.q - mc.d / 2 - 0.55], cpS2 = [mc.p + 0.45, mc.q - mc.d / 2 - 0.55];
    if (open) {
      L.spot('counter', brokerAt[0], 0, brokerAt[1], brokerAt[2], { tags: tg(['broker']) });
      L.spot('browse', cpS[0], 0, cpS[1], 0, { tags: tg(['couple']) }); L.spot('browse', cpS2[0], 0, cpS2[1], 0, { tags: tg(['couple']) });
      if (seed % 2 === 0) { const c = slateF.pt(slateU + 0.3, 1.0); L.spot('browse', c[0], 0, c[1], 0, { tags: tg(['regular']) }); }
      if (seed % 3 !== 1) { const c = rackF.pt(rackU - 0.4, 0.8); L.spot('browse', c[0], 0, c[1], 0, { tags: tg(['regular']) }); }
    } else if (within(h, hrs[1] % 24, (hrs[1] + 1) % 24)) L.spot('work', brokerAt[0], 0, brokerAt[1], brokerAt[2], { tags: tg(['broker', 'counting']) });
    L.path([[dp, -0.6], [dp, 1.2], [W / 2, mc.q - mc.d / 2 - 0.9]], { width: 1.0 });
    await T();

    // ---------------- the clock on the slate: a spare struck off as its hour passes ----------------
    s.every(() => {
      const hh = hourOf(game);
      spares.forEach((x, k) => {
        if (!strikes[k] || strikes[k].mesh.visible || !passed(x, hh)) return;
        strikes[k].hide(false);
        if (RL.inside(game, 0, 0, W, D)) { L.sfx(game, 'chalk', S.uc, 1.9, D - 0.3); toast(game, 'The broker strikes off ' + x.place.toLowerCase() + ', ' + x.slot + '. The hour has gone.'); }
      });
    });

    // ---------------- things to do ----------------
    const act = (p, y, q, radius, prompt, onUse) => L.interact({ p, q, y, radius, prompt, onUse });
    const bn = firstOf(broker);
    const nextSpare = (hh) => spares.filter((x) => !passed(x, hh)).map((x) => {
      const a = SLOT[x.slot][0], until = a - hh, f = until <= 0 ? 0.5 : until < 2 ? 0.6 : until < 5 ? 0.8 : 1;
      return Object.assign({}, x, { now: r1(Math.max(0.5, x.price * f)), until });
    })[0];
    const tie = (gm, what, price, ribbon) => {
      if (!spend(gm, price, 'A gift slip: ' + what)) { tell(gm, bn, ['Short. A slip is a present; it can wait for payday.']); return false; }
      if (gm.inv && gm.inv.give) gm.inv.give('gift-slip');
      rec.slips++; setFlag(gm, fk, rec); bump(gm, 'lv.hours.slips');
      const pin = gilt[Math.min(gilt.length - 1, rec.slips - 1)]; if (pin) pin.hide(false);
      custom(gm, 'An hour for a present');
      L.sfx(gm, 'paper', brokerAt[0], 1.0, brokerAt[1] - 0.5);
      tell(gm, bn, SLIP_LINES(what, priceText(price), ribbon).concat(['A pin goes into the map, gilt-headed, where your hour is.']));
      return true;
    };
    const slateRead = () => ['Lake, Saturday, last noon: 14. Squares, row two, first noon: 7. Plot Lawn, dawn: 3. Back squares, dusk: 4.'].concat(spares.map((x) => 'Today, ' + x.place.toLowerCase() + ', ' + x.slot + ': ' + priceText(x.price) + (passed(x, hourOf(game)) ? '. Struck through.' : '.')));
    { const c = slateF.pt(S.uc, 1.0); act(c[0], 1.7, c[1], 1.8, 'Read the slate', (gm) => tell(gm, open ? 'The slate' : 'The slate, through the glass', slateRead())); }
    act(mc.p, 1.0, mc.q, 1.5, 'Look at the map under the glass', (gm) => tell(gm, 'The Hollow under glass', MAP_LINES.concat([(pinsN + rec.slips) + ' pins in it, red, ivory and gilt: plots sold over this glass this week. Gilt for the presents.'])));
    act(brokerAt[0], 1.4, brokerAt[1] - 0.9, 1.7, () => (open ? 'Talk to ' + bn : 'The counter'), async (gm) => {
      if (!open) return tell(gm, 'A card on the counter', SHUT_CARD(hm(hrs[0])));
      const won = tally(gm, 'lv.hall.won') > tally(gm, 'lv.hours.soldback');
      const opts = [{ label: 'What is a plot for', value: 1 }, { label: 'Do you go yourself', value: 2 }, { label: 'Anything going spare', value: 3 }, { label: 'What do you take', value: 4 }];
      if (won) opts.push({ label: 'Sell back the plot you won at the hall', value: 5 });
      opts.push({ label: 'Nothing, thank you', value: 0 });
      const ch = await choose(gm, bn, pick(seed + dayN, 31, B.hello), opts);
      if (ch === 1) return tell(gm, bn, ASK_LINES[0]);
      if (ch === 2) return tell(gm, bn, ASK_LINES[1]);
      if (ch === 4) return tell(gm, bn, [TENTH]);
      if (ch === 5) {
        const hh = hourOf(gm);
        if (hh >= 5 && hh < 8) return tell(gm, bn, ['A dawn plot, at dawn. Go and lie on it. Nobody buys an hour that is already happening.']);
        const price = r1(3 * (REGION_PRICE[reg] || 1)), got = Math.round(price * 0.9 * 100) / 100;
        if (gm.wallet && gm.wallet.earn) gm.wallet.earn(got, 'A plot sold back, less a tenth');
        bump(gm, 'lv.hours.soldback'); return tell(gm, bn, SELL_LINES(priceText(price), priceText(got)));
      }
      if (ch === 3) {
        const x = nextSpare(hourOf(gm));
        if (!x) return tell(gm, bn, [B.none]);
        const why = x.until <= 0 ? ' It is running now. Half, and run.' : x.until < 2 ? ' The hour is nearly here, so it is cheap.' : x.until < 5 ? ' A little off, for the hour coming.' : '';
        const c2 = await choose(gm, bn, B.spare + x.place.toLowerCase() + ', ' + x.slot + ', today. ' + priceText(x.now) + '.' + why, [{ label: 'Take it, ribboned', value: 1, cost: x.now }, { label: 'Leave it', value: 0 }]);
        if (c2 !== 1) return null;
        if (tie(gm, x.place.toLowerCase() + ', ' + x.slot + ', today', x.now, RIBBON_NAMES[(seed + rec.slips) % RIBBON_NAMES.length])) { rec.took.push(x.i); setFlag(gm, fk, rec); const k2 = spares.indexOf(spares.find((y) => y.i === x.i)); if (strikes[k2]) strikes[k2].hide(false); }
      }
      return null;
    });
    { const c = rackF.pt(rackU, 0.9); act(c[0], 1.3, c[1], 1.5, open ? 'Choose a gift slip' : 'The rack of gift slips', async (gm) => {
      if (!open) return tell(gm, 'The rack', ['Slips in their pigeonholes, each tied with a ribbon. ' + SHUT_CARD(hm(hrs[0]))[0]]);
      const ch = await choose(gm, bn, 'Which hour. The ribbon is free; the ribbon is the point.', SLATE_FIXED.map((x, i) => ({ label: x[0], value: i + 1, cost: x[1] })).concat([{ label: 'Not today', value: 0 }]));
      if (!ch) return null;
      const x = SLATE_FIXED[ch - 1]; return tie(gm, x[0].toLowerCase(), x[1], RIBBON_NAMES[(seed + rec.slips + ch) % RIBBON_NAMES.length]);
    }); }
    if (open) act(mc.p, 1.4, cpS[1] - 0.2, 1.4, 'Listen to the couple', (gm) => { custom(gm, 'An hour for a present'); return tell(gm, 'A couple at the map', pick(seed + dayN, 33, COUPLE)); });
    if (open && seed % 3 !== 1) { const c = rackF.pt(rackU - 0.4, 1.0); act(c[0], 1.4, c[1], 1.2, 'Listen', (gm) => tell(gm, 'A regular', [pick(seed, 34, REGULARS[reg] || REGULARS.middling)])); }
    { const c = cardF.pt(cU, 0.8); act(c[0], 1.7, c[1], 1.5, 'Read the thank-you cards', (gm) => tell(gm, 'Cards pinned by the door', pick(seed, 35, THANKS))); }
    act(figAt[0], 1.05, figAt[1] - 0.3, 1.0, 'Read today\'s figures', (gm) => tell(gm, bn + '\'s figures', ['Plots in: ' + nIn + '. Plots out: ' + nOut + '. Slips tied: ' + nSlip + '.', TENTH]));
    if (!open) {
      act(dp, 1.5, -0.4, 1.4, 'Read the card on the door', (gm) => tell(gm, 'The card', SHUT_CARD(hm(hrs[0]))));
      // the cloth over the map for the night, and the card hung in the door glass
      s.detail(() => {
        g.mat('weave', mixHex(st.frame, LV.ivory, 0.55)); L.box(mc.p - mc.w / 2 - 0.12, paperY + 0.08, mc.q - mc.d / 2 - 0.12, mc.p + mc.w / 2 + 0.12, paperY + 0.1, mc.q + mc.d / 2 + 0.12);
        L.box(mc.p - mc.w / 2 - 0.12, paperY - 0.25, mc.q - mc.d / 2 - 0.13, mc.p + mc.w / 2 + 0.12, paperY + 0.1, mc.q - mc.d / 2 - 0.11);
        g.mat('paper', LV.ivory); L.box(dp - 0.18, 1.35, 0.16, dp + 0.18, 1.6, 0.17); g.mat('plain', LV.ink); L.box(dp - 0.12, 1.5, 0.155, dp + 0.12, 1.52, 0.16); L.box(dp - 0.1, 1.44, 0.155, dp + 0.06, 1.455, 0.16);
      });
    }

    s.zoneBox({ id: lot.id, place: 'lovage-hours', box: [lot.x0, -0.5, lot.z0, lot.x1, 3.4, lot.z1], name: nm[0].charAt(0) + nm[0].slice(1).toLowerCase(), sub: info.name + ' · ' + (open ? 'open till ' + hm(hrs[1]) : 'shut till ' + hm(hrs[0])), ambience: open ? 'shop' : 'quiet', reverb: 'room', cell: info.key, trade: lot.trade, headroom: H - 0.3 });
    void clip; void day;
  } finally { T0.done(); }
});

export const place = { id: 'lovage-lots-shops-hours', name: 'Lovage: Hours, Bought and Sold', order: 3, always: true, build() {} };
