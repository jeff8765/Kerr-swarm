# Dulse: the ids

Dulse, Kelp Row: a hall drum. The design is `content/drums/dulse.md`; section numbers below are its own. Every id here
is fixed: later builders use these names, and the records in `content_world.js` (PLACES, DISCOVERIES, CUSTOMS,
ITEMS, CAST) already carry them.

Home and the arrival station are in Ring Two (the design says Ring One; the builder brief wins). The station is named
"Station Ring Two" and its Ledger reads RING TWO.

## Regions (section 3)

| id | name | shares (low/middle/high) | a cell of it | centre | middles |
|---|---|---|---|---|---|
| `windows` | the window courts | 46 / 20 / 6 | home `0:0:3` (Undrawn); Fold `12:0:8` | `kettlehall` (hall: narrow) | stall, tables, garden, tanks |
| `wallside` | the wallside quarters | 4 / 12 / 46 | Swing `0:15:3` | `pullroom` | pegs, stall, tables |
| `ownpot` | the own-pot quarters | 6 / 24 / 24 | Long Simmer `29:0:10` | `potroom` | garden, tables, games |
| `tanks` | the tank quarters | 24 / 6 / 0 | Greenwater `3:0:3` | `kettlehall` (hall: early) | tanks, tables, fountain |
| `landings` | the Landings | 8 / 6 / 4 | First Night `0:-15:3` | `kettlehall` (hall: manypots) | market, tables, bandstand |
| `longtable` | the long-table quarters | 12 / 32 / 20 | Stretch `31:0:5` | `kettlehall` (hall: long) | tables, fountain, bandstand, garden |

Cells are `L:i:j`. The pinned quarters are checked with `quarterOf` (all seven land in the region named).

**Kettle hall variants.** There is one centre key, `centre.kettlehall`, for four regions. Each region carries
`hall: { variant, length, sittings }` (`narrow` 56 m one sitting; `early` breakfast 03:30 to 07:30, supper at five;
`manypots` bays of twenty, each a different drum's dish; `long` 84 m, three sittings, the rota board). Whoever builds
the centre reads `LOOK.region.hall` (or the region from the cell) and builds the variant; the default (no `hall`) is
section 5's full hall: one table 0.9 m wide, four hundred seats, the pass in the middle, lid wall at one end and the
kettle wall (six 200-litre kettles at sixty) at the other. The variant places are `dulse-kettlehall-narrow`,
`-early`, `-manypots`, `-long`.

**Region notices.** The engine reads `NOTICES` drum-wide. The design's per-region notices are on each region as
`notices` and in `content_city.js` `REGION_NOTICES`, for a builder who wants them per region.

## Lot keys (section 5; all built)

Every key below is built, in `lots_own_small.js` and `lots_own_large.js`. The ones marked * are in nearly every Dulse block and matter most.

| key | place id | where |
|---|---|---|
| `centre.kettlehall` * | `dulse-kettlehall` | windows, tanks, landings, longtable |
| `centre.pullroom` | `dulse-pullroom` | wallside |
| `centre.potroom` | `dulse-potroom` | ownpot |
| `shop.toast` * | `dulse-toast` | every region but ownpot |
| `shop.kelp` | `dulse-kelpshop` | every region |
| `room.homework` * | `dulse-homework` | every region |
| `room.screen` | `dulse-screen` | windows |
| `special.strandhall` | `dulse-strandhall` | wallside, landings, longtable |
| `special.lidworks` | `dulse-lidworks` | tanks, longtable |
| `special.lastdrum` | `dulse-lastdrum` | landings, wallside, tanks |
| `special.tally` | `dulse-tally` | windows, ownpot, landings, longtable |
| `special.dryroom` | `dulse-dryroom` | wallside, tanks |
| `middle.stall` * | `dulse-stall` | windows (5 in 10 courts), wallside, home |
| `middle.pegs` | `dulse-pegs` | wallside |
| `middle.tanks` | `dulse-tanks` | tanks, windows |

The design's trades with no shop lot yet use the nearest existing one (`shop.noodles` for the noodle shops, `shop.crocks`
for the crock shops, and so on); the full list is `TRADES` in `content_city.js`.

## Landmarks (section 6)

| place id | name | where | cast there |
|---|---|---|---|
| `dulse-noodle` | The Third, front wall | front end wall, tier 10 (0.34 g), bay 9; area `wallside` | `abelone` |
| `dulse-kelp` | The Kelp Stacks | the Keel, deck 8, below the station; area `tanks` | `mags` |
| `dulse-windows` | Fold Court | decks 90 to 95, Ring Five: the quarter Fold, `12:0:8`; area `windows` | `lio`, `tove` |
| `dulse-shelf` | The Long Shelf | decks 199 to 201, Ring Six: Long Simmer, `29:0:10`; area `ownpot` | `wim` |
| `dulse-beds` | The Wall Beds | the Hollow floor at the front wall's foot; area `hollow` | `pascale` |

Stretch Hall (the hall league, decks 210 to 215) is named in section 6 as a lesser place: the quarter Stretch at
`31:0:5` is pinned for it.

## Cast (section 9)

`abelone` (78, work `dulse-noodle`), `mags` (Mags Oduya, 46, `dulse-kelp`), `pascale` (Pascale Nwankwo, 63,
`dulse-beds`; teaches at a strand hall in First Night), `wim` (Wim Castellanos, 52, `dulse-shelf`), `lio`
(Lio Haraldsen, 24, home and work `dulse-windows`, flat 4-07), `tove` (Tove Castellanos, 27, home `dulse-windows`,
flat 4-09). Each appears once the landmark holding their place is built. Pascale came from Spelt, like the player:
her lines about it should use `game.travel.cameFrom` / `game.travel.nameOf(id)` and not assume.

## Discoveries (section 10)

`apron-found-where`, `first-game`, `unclaimed-ring`, `abelone-at-nine`, `kept-the-year`, `tap-numbers`,
`forty-one-slates`, `quiet-trombone`, `she-said-yes`, `forty-three-knots`, `one-day`, `hall-oven`,
`heads-of-bay-nine`, `childs-frond`, `nine-days`, `far-side-crock`, `first-volunteers`, `first-plumb`,
`broken-lengths`, `hall-out-vote`, `left-for-ifan`, `pie-for-once`, `whoever-home-first`, `bunk-kept`.
Each names the place it belongs to (`place`); the base content's six city finds stay as well.

## Customs

By term: Breakfast at six, The breakfast chit, The Thursday swing, Rice on Thursdays, Curtains open at supper,
The black thread, Find the end, Lids home, A spoonful back, Gold in the crack, Wave once, Keys, One noodle,
The cook's card, The kettle wall, The far side, Hollow by lottery, Guest-right, The Margin, The Dry Year,
The price of an hour (5.6 kWh), Aunts, Lids.

## Items

`lidded-cup` (Dulse's words for the base item), `dulse-cooks-card` (the nine-stamp card: each stamp is one more
night), `dulse-chit` (breakfast chit, front wall tier 10), `dulse-key` (flat 3-11), `dulse-ticket` (Hollow day
ticket), `dulse-map`, `dulse-rice-ball`, `dulse-apron` (visitor's apron, twelve kays if lost), `dulse-coriander`
(from the Wall Beds for bay 9), `dulse-steamer` (Wim's fourteen-tier steamer), `dulse-dough`, `dulse-crock-note`.

## Brass and pitched voices

The design's one brass instrument is Lio's trombone (sections 3, 6 and 9).

- **Fold Court, flat 4-07, 18:00 to 19:00 every evening**: a slide trombone, a little out, with a mute some nights.
  Use `game.audio.horn(note, { kind: 'slide' })` (the `slide-note` voice) from the flat's window, short phrases with
  rests, ending on the hour; the court claps at 19:00 because it stopped (`applause` once).
- Until then every window court has a stand-in: a `calls` layer (saw, notes 46 to 58) in the windows region's sound,
  hours 18 to 19, with an applause hit at 19:00. Whoever builds Fold Court should replace it there with the horn.
- The Thursday swing (section 6, 19:00 on Thursdays) has no brass in the design; leave it to voices and the pass bell.
- The Landings' festivals (section 3: "a different drum's band") may borrow a pitched voice for a visiting band; the
  design does not ask for one.

## Not done here, and why

- Window courts asked 24 to 30 m wide by 44 to 56 m long; plan.js clamps a court's half-widths, so they are about
  36 by 40 m at the narrowest the engine allows (`courtHalf [18]`, `courtBack [26]`).
- Wallside quarters asked for Rings One, Two, Eight and Nine, and tank quarters for decks 16 to 45 only: regions are
  shared by band, not by ring or deck, so tanks also turn up in the middle band (share 6).
