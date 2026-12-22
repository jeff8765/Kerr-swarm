# Spelt: the keys

Ids fixed for the builders after the profile. The design is `content/drums/spelt.md`. All ids are `spelt-`, props are `spelt.`.
Spelt is the player's home. Every line must read as a homecoming, and must also read well for a player who opens Spelt
first, before any other drum (`game.travel.been()` is empty then). The lines that should ask are listed at the end.

## Regions (profile.js)

| id | name | shares (low / middle / high) | centre | a cell from the sweep |
|---|---|---|---|---|
| `ovenside` | Ovenside | 30 / 10 / 0 | `ovenhall` | 10:69:3 Heel End (Hatchgate), 1:0:7 Platenlands (pinned quarter Ovenside) |
| `settles` | the Settles | 34 / 40 / 0 | `crockhall` | 0:0:3 Larkgarth (home, quarter Washday), 22:0:3 Thin Year |
| `press` | the Press | 14 / 20 / 4 | `crockhall` | 22:6:3 Decklelea, 17:0:6 (pinned quarter Galleyhurst) |
| `late` | the Late Clock | 22 / 16 / 6 | `crockhall` | 7:77:3 Late Lamps (Midnight Row), 5:0:3 (pinned quarter Lamplate) |
| `seedrows` | the Seed Rows | 0 / 14 / 30 | `crockhall` | 55:0:3 Proofhope, 54:0:3 (pinned quarter Stookfield) |
| `givenback` | the Given-Back | 0 / 0 / 60 | `crockhall` | 52:0:3 Winnowfield (Second Draw), 51:0:3 (pinned) |

Lamps: Ovenside's streets are at full from 01:30, before the drum's 04:30. The Late Clock is dark from 04:30 to 07:30 and stays
lit from 21:00 to midnight. The drum's own lamps are up at 04:30 and down at 21:00.

Rings: the engine puts home and the arrival station at Ring Two (cell `[0,0,3]`). The design says home is in decks 40 to 45 and
the station is Ring Five. The station's sign and words say Station Ring Two, to match the block cards. Pell's keeps Ring Five
(`[0,0,8]`, Ovenside), and the Long Press keeps Ring Four (`[17,0,6]`).

## Lots (all built)

In `lots_own_small.js` and `lots_own_large.js`, with the room kit (`../roomkit.js`, `../roomkit_props.js`). `special.bootroom` stands on
one block only, `16:12:3` (Heelbury, in the pinned quarter Latchgate; place `spelt-bootroom`; docs/merrow-rows.md). Lines that say
"you've been away" ask `away(gm)` (exported by `lots_own_small.js`).

Most important first. Each has a PLACES record in content_world.js (`spelt-<kind>`), and region mixes already ask for them.

1. `centre.crockhall`: the crock hall. Every block keeps its crocks (sourdough mothers) here, and the Mill table is free. Most blocks have one.
2. `centre.ovenhall`: Ovenside's centre, the commons ovens. Place `spelt-ovenhall`.
3. `special.nightbake`: a night bakehouse (XL). Ovens at 02:00, hatch at 04:30, asleep by 13:00. Place `spelt-nightbake`.
4. `shop.hatch`: the bread hatch, one per street corner, bread you buy. It is the drum's food trade (TRADES id `hatch`). There is no `baker`. Place `spelt-hatch`.
5. `special.proving`: a proving room (L), warm and shut. Place `spelt-proving`.
6. `room.cardroom`: cards from the road read aloud at 19:00, and hand lamps for homecomings. Place `spelt-cardroom`.
7. `special.printworks`: the Press's print halls (XL). Place `spelt-printworks`.
8. `special.latehall`: the Late Clock's late hall (XL). Its band starts at 23:00. Place `spelt-latehall`.
9. `special.seedroom`: the seed jars and strain books for the trial plots (L). Place `spelt-seedroom`.
10. `room.dayrest`: day bunks for bakers and night crews. Place `spelt-dayrest`.
11. `shop.paperworks`: remade paper by weight, and printed cards for a card home. Place `spelt-paperworks`.
12. `shop.stakes`: plot stakes, twine and labels. Place `spelt-stakes`.

Court middles (`mix.court`): `stakeplot` (a block's trial strip in tubs), `ovenstone` (a stone bench warmed by the loop), `lateclock`
(the clock three hours behind), `lampup` (the 04:30 board). Places `spelt-stakeplot`, `spelt-ovenstone`,
`spelt-lateclock`, `spelt-lampup`.

## Landmarks (areas; each has PLACES records already)

| area | what | places |
|---|---|---|
| `spelt-bakehouse` | Pell's, on the Baker's Arcade, deck 17, Ring Five, Ovenside | `spelt-bakehouse`, `-arcade`, `-hatch`, `-ovens`, `spelt-crockroom` |
| `spelt-blend` | the Blend: the grain gantry, the carts, the board, the spoon bench | `spelt-blend`, `-gantry`, `-carts`, `-board`, `spelt-spoonbench` |
| `spelt-press` | the Long Press, decks 120 to 122: the vat, the gallery, the type, the Return Room | `spelt-press`, `-vat`, `-gallery`, `-types`, `-return` |
| `spelt-loaf` | the trial plots' harvest: the threshing yard and the bakehouse by the lake (both reserved in hollow.js) | `spelt-loaf`, `-yard`, `-line`, `-bakehouse`, `-orchard` |
| `spelt-seeds` | the seed bank: the rail, the jars, the strain lines, the terrace | `spelt-seeds`, `-rail`, `-jars`, `-lines`, `-terrace` |

Home: `spelt-larkgarth-hall` (The Larkgarth Crock Hall, cook Ysolde Kalnins), `spelt-flat` (Halla's place, the player's home),
`spelt-room`, `spelt-lomas-hatch` (the hatch on the corner, kept by Corin). Station: `spelt-sincetwo` (the Since Two Board),
`spelt-spoondesk`, `spelt-counter`, `spelt-gate`. Also `spelt-latehall-lamplate` (Isaura's late hall).

## Cast, items, discoveries, customs (content_world.js)

- Cast: `pell`, `halla`, `brisa`, `dov`, `wenonah`, `isaura`, `corin`, `edda`, `ulla`, `femke`, `tobin`, `xochi`, `ysolde`.
- Items: `spelt-crock`, `spelt-home-card`, `spelt-loaf`, `spelt-read-card`, `spelt-reprieve`, `spelt-row`, `spelt-heel`, `spelt-paper-card`.
- Discoveries (24): `spelt-under-two`, `spelt-lamps-430`, `spelt-no-grain`, `spelt-loaf-heat`, `spelt-heat-kays`, `spelt-chutes-lean`,
  `spelt-carts-core`, `spelt-gate-first`, `spelt-half-lies`, `spelt-two-heels`, `spelt-crock-wall`, `spelt-paper-line`, `spelt-five-books`,
  `spelt-reprieved`, `spelt-late-clock`, `spelt-yesterday`, `spelt-row-each`, `spelt-296-blocks`, `spelt-grain-falls`,
  `spelt-wedding-handful`, `spelt-nine-thousand`, `spelt-quarter-g`, `spelt-given-back`, `spelt-home-today`.
- Customs: the design's twelve, plus The Since Two Board, The Margin, Guest-right, The late clock, Plot turns, The crock wall.
- Engine customs: `['guestRight', 'ledger']`. It is an open maker drum with guest-right and a Margin. It has no cooked halls,
  because blocks eat at a free Mill table, so `halls` is left out. There is no Long Flight and there are no lent lids.
- Flags for the story (unused so far, names fixed): `spelt_home_signed` (the home book at the Spoon Desk), `spelt_spoon_left`,
  `spelt_crock_fed`, `spelt_card_read`, `spelt_reprieved`, `spelt_row_reaped`, `spelt_lamp_back`.

## Lines that should ask game.travel

None of these ask yet. The later builder should give each one two forms: one for a player who has been away, and one for a
player who opened Spelt first.

- The Gate (`spelt-gate`, discovery `spelt-gate-first`): give the drum count from `game.travel.been().length`. If it is 0,
  say "your first wander starts here".
- Pell, at `spelt-bakehouse-hatch`: "Did it take, in Chervil?" (the starter the player carried) should ask
  `game.travel.did('chervil','home_bakery')`. If the player has not been to Chervil, ask instead where they will take a spoon first.
- Home lines in Chervil (`home_*` flags): ask `did('chervil', ...)` for each `home_*` flag Chervil sets. Halla's welcome and
  the homecoming breakfast's table can name the dish the player helped with there.
- Isaura's Carillon line, and the Seed Rows chatter "Somebody in Carillon gets married with a handful of this"
  (content_chatter.js). These are fine as they are. Isaura's can say "you've been" if `been()` includes `carillon`.
- The Return Room's reprieve (`spelt-reprieve`): "You've been there" should ask `been()` for the drum the book is from.
- Chatter "You've been away. You've got the boots." / "the face" (Settles and the station, content_chatter.js): these read
  wrong for a first-drum player. Tag them for `been().length > 0` once chatter can ask.
- The card home (`words.friend` is `Marit Vell, at Chervil`; item `spelt-home-card`): if the player has met no one elsewhere,
  address it to Halla at Larkgarth, "for when you are away".
- The Spoon Desk's HOME window (profile.js `station.desk`): "Welcome back" is right for both. A later line could name the
  last drum from `been()`.
