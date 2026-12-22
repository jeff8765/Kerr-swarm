# Yarrow: the ids

Written by the drum's first builder (p-yarrow). Everyone after uses these ids exactly. Section numbers are those of the
design, `content/drums/yarrow.md`. Files: `profile.js` (drum-wide fields, pins, the named block, station, drum sound,
content), `regions.js` (the six regions: mixes, plans, names, sound), `looks.js` (one look per region plus the base, and
how people dress), `hollow.js` (the school lawns), `content_city.js` (names, trades, dishes, pride, notices, band and
stair lines, court cards, and each region's own halves, pride and notices), `content_world.js` (CAST, PLACES),
`content_journal.js` (DISCOVERIES, CUSTOMS, ITEMS, TIPS), `content_chatter.js` (CHATTER). `places.json` lists the two lot modules.

A lot module reads where it stands from `LOOK.region` (`src/world/look.js`): `LOOK.region.id` is one of the region ids
below. Use it to vary one kind by region (the rack keeps early hours in the Knock-down and takes requests on the Old
Benches; the slack room is furnished from the lending hall in a Bare block).

## Regions (section 3)

| id | name | a block in it (`cell=L:i:j`) | shares low / middle / high | centre | court middles |
|---|---|---|---|---|---|
| `yards` | the Yards | `4:0:3` (Lathe Yard, pinned) | 24 / 22 / 2 | `centre.rack` | firstwall 3, market 2, garden 2, tables 2 |
| `schools` | the Schools | `7:0:6` (the School Quarter, pinned); `7:7:6` (Pencil Lane, pinned) | 26 / 8 / 0 | `centre.crit` | firstwall 6, kitetrack 2, games 2 |
| `knockdown` | the Knock-down | `1:-12:3` (Pin Drift, pinned); `7:0:3` | 22 / 10 / 0 | `centre.rack` (early hours: place `yarrow-rack-early`) | tables 3, boules 3, games 2, garden 1 |
| `sitters` | Sitters' quarters | `0:0:3` (Hollyshaw, the home block); `26:0:6` (Long Afternoon, pinned) | 20 / 40 / 14 | `centre.rack` | fountain, bandstand, garden, games, kitetrack 2 each; tables, boules 1 |
| `bare` | Bare quarters | `1:12:3` (Bare Wall, pinned) | 8 / 14 / 6 | `centre.lending` | games 2, garden 2, tables 2, fountain 1, hammockgrove 1 |
| `oldbench` | the Old Benches | `51:0:3` (Taught Rise, pinned) | 0 / 6 / 78 | `centre.rack` (takes requests, loudly) | benchcourt 5, garden 2, bandstand 1, fountain 1 |

Floors (`look.street`): yards planks with a stripe runner, plank courts, wooden footsteps; schools planks, block courts;
knockdown deckplate, concrete courts, metal footsteps; sitters terrazzo with a rush runner, terrazzo courts; bare
concrete; oldbench planks with a carpet runner, plank courts. Lamp hours: the Knock-down's lamps (a day trade, the rack
at 06:00) come up at 05:30 and go down at 21:30 (`regions.js` `lamps`); everywhere else they keep the drum's 06:00 to
23:00. The named block Kerfholt pins `centre: 'rack'`.

Region `tags` (heard by chatter as well as the id): yards `trade workshop makers`; schools `apprentices school makers`;
knockdown `takeback afternoons`; sitters `frontroom families`; bare `lending enough`; oldbench `masters taughtroll`.

**The home block is in Ring Two.** The design puts Kerfholt on deck 21 over Ring Seven; the engine's home block is
`0:0:3`, which `ringOfCell(3)` calls Ring Two, and the glide platform sits under it. The station is therefore "Station
Ring Two", and every card says Ring Two.

Pinned quarters (`profile.pinned`): `0:0:3` Hollyshaw (sitters; Kerfholt, decks 16 to 21); `7:0:6` the School Quarter
(schools; the court of first tries, deck 58, and Nine, deck 61, are over this quarter, Ring Four); `7:7:6` Pencil Lane
(schools; Tamsin's household); `4:0:3` Lathe Yard (yards); `1:12:3` Bare Wall (bare; Noor's Lending); `1:-12:3` Pin
Drift (knockdown; Bettany's quarter, near line deck 63); `26:0:6` Long Afternoon (sitters; the Idle Court, decks 180 to
185); `51:0:3` Taught Rise (oldbench; Aurelie's bench). Long Afternoon should hold its courts at late afternoon, rose
overhead and gold low on the spinward wall (section 2): a region look is per region, not per quarter, so a lot or
court module must do it by quarter name (`cellInfo(L, i, j).quarter === 'Long Afternoon'`).

The named block (`profile.named`): **Kerfholt** (section 8), avenue Holly Camber, street Kerf Grain, hall "The
Kerfholt Rack", cook Zainab Gyamfi (cast `zainab`), dish "the long bowl". Its places: `yarrow-kerfholt-rack`,
`yarrow-flat` (flat 4-21, a Margin flat, the card "What is wrong with these chairs?"), `yarrow-kerfholt-frontroom`.

## Lot keys the mixes name (all built)

They matter most in this order: **`centre.rack`** (four regions of six: nearly every block on every band),
**`special.frontroom`** (every Sitters' block, the drum's largest region), **`special.craftschool`** (nearly every
school block, one Yards block in three), **`middle.firstwall`** (the Schools' court and a Yards court in three),
**`room.markroom`**, **`shop.secondtry`**, **`special.slack`**, **`special.stockhouse`**, **`centre.crit`**,
**`centre.lending`**, then the rest. All are built, in `lots_own_small.js` and `lots_own_large.js`,
with the room kit (`../roomkit.js`, `../roomkit_props.js`).

Centres (section 5):
- `centre.rack` (yards, knockdown, sitters, oldbench): the block's free Mill table, cooked by a person; the counter
  faces the cooks the room's whole length; the rack of numbered bottles; the bell; the back table. Place `yarrow-rack`
  (`yarrow-rack-early` in the Knock-down: breakfast 06:00, lunch 11:00, shut at 14:30).
- `centre.crit` (schools): trestles under raking lamps, a platform with three chairs, the tag table, a short rack
  counter at the court end. Place `yarrow-crit`.
- `centre.lending` (bare): a hall of things lent by the day, a small rack counter at the court end. Place
  `yarrow-lending`; Noor's own is `yarrow-lending-barewall` (Bare Wall).

Specials (the mix name is the kind; the lot key `special.<kind>`):
- `craftschool` (XL; schools 9, yards 3): five open workshops round a 7 m hall, the proving corner (place
  `yarrow-proving`: the drop rig's second cross). Place `yarrow-craftschool`.
- `stockhouse` (XL; knockdown 7, yards 1, schools 1): the allowance weighed out against chits. Place `yarrow-stockhouse`.
- `slack` (L; knockdown 3, sitters 2, yards 1, bare 1): a block's twelve-hammock Idle Court. Place `yarrow-slack`.
- `frontroom` (L; sitters 8, bare 1): the shared parlour of inherited chairs. Place `yarrow-frontroom`.

Block rooms (`room.<use>`):
- `markroom` (yards, schools, sitters, oldbench): the Mark Register and, on the Old Benches, the Taught Roll. Place
  `yarrow-markroom`.
- `offcuts` (schools, knockdown, bare): offcuts free by weight. Place `yarrow-offcuts`.

Shops (`shop.<trade>`; TRADES in `content_city.js` gives each its names and sub line):
- `secondtry` (yards, schools, sitters, oldbench): apprentices' seconds, signed underneath. Place `yarrow-secondtry`.
- `edge` (yards, schools, knockdown, oldbench): edges ground while you wait. Place `yarrow-edge`.
- `cord` (yards, schools, knockdown, sitters): line by the metre. Place `yarrow-cord`.
- `oldtools` (oldbench): old tools, bought, sold and argued over. Place `yarrow-oldtools`.
- `parts` (knockdown): hinges and fittings out of the knock-down at a fifth of new. Place `yarrow-parts`.

Court middles (`registerMiddle(<id>)`):
- `firstwall` (schools, yards): a wall of first tries, 30 m by two terraces. Place `yarrow-firstwall`.
- `kitetrack` (schools, sitters): a walking loop for court kites. Place `yarrow-kitetrack`.
- `hammockgrove` (bare; the design also wants it in Long Afternoon only, of the Sitters). Place `yarrow-hammockgrove`.
- `benchcourt` (oldbench): benches under a glass roof and bench light, for anyone. Place `yarrow-benchcourt`.
- `boules` (knockdown, sitters): the court sand. Place `yarrow-boules`.

Shared kinds the mixes use as they are: rooms clinic, choir, tea, office, laundry, nursery, worlds, letters, notes;
specials baths, school, playhall, theatre, workshops, dancehall, reading, square, naming, stillroom, dimwood, lamprow;
middles fountain, bandstand, garden, market, games, tables.

## Landmarks (section 6), for the builders after

| id | what | where (design) | places in `PLACES` | cast |
|---|---|---|---|---|
| `yarrow-firsts` | the court of first tries (6.1) | deck 58, Apprentice Street, the School Quarter, Ring Four | `yarrow-firsts`, `-street`, `-tower`, `-signing`, `-kiteloft`, `-rail9` | `tamsin` (Kite loft) |
| `yarrow-nine` | Nine (6.2) | deck 61, the head of Apprentice Street | `yarrow-nine`, `-stool`, `-rack` | `casimir` |
| `yarrow-knockdown` | the Knock-down Hall (6.3) | line deck 63, Ring Two | `yarrow-knockdown`, `-wall`, `-markdesk`, `-chutes`, `-assay` | `bettany` |
| `yarrow-idle` | the Idle Court (6.4) | decks 180 to 185, Long Afternoon | `yarrow-idle`, `-desk`, `-clock`, `-door` | `hesper` |
| `yarrow-kites` | the kite lawns (6.5) | the Hollow floor | `yarrow-kites`, `-pavilion` (pavilion 57), `-ring` (the Ring, field 31), `-judges` | |
| `yarrow-dawnrail` | the dawn rail (6.6) | the front wall's Third | `yarrow-dawnrail`, `-slate`, `-desk`, `-cart` | `ulla` (the painter) |

Each landmark's places have `area` set to its own id, so chatter tagged `yarrow-firsts` (and so on) is heard there.
The Hollow's green "the Ring, field 31" is already laid in `hollow.js` with place `yarrow-kites-ring`, and reserved
from pavilions. The Hollow's own places: `hollow` (the zone), `yarrow-hollow-frontwood`, `-backwood`, `-orchard`,
`-canal`, `-walks`. Other people's places: `yarrow-aurelie-bench` (Aurelie, Taught Rise).

## The station (section 8)

Places `station`, `station-lobby`, `yarrow-board` (the Ledger and the Mark Board), `yarrow-bench` (the Visitors'
Bench; keeper `orrin`, Orrin Haugland), `yarrow-counter` (the ring counter: broth and a first-try spoon).

## Cast (section 9, and the home block)

`tamsin` (Tamsin, 15), `hesper` (Hesper Quaye, 64), `bettany` (Bettany Oyelaran, 47), `casimir` (Casimir Ilunga, 58),
`noor` (Noor Halloran, 34), `aurelie` (Aurelie Banda, 86), `ulla` (Ulla Nieminen, 19, the dawn painter, 6.6 and 9),
`orrin` (the Visitors' Bench keeper; invented here), `zainab` (Zainab Gyamfi, the Kerfholt rack cook; invented here).

## Discoveries (section 10, twenty-four)

`yarrow-kites-rim`, `yarrow-comes-home`, `yarrow-two-metres`, `yarrow-lazy-clock`, `yarrow-court-kites`,
`yarrow-ring-side`, `yarrow-slow-rock`, `yarrow-second-cross`, `yarrow-long-flutes`, `yarrow-lids`, `yarrow-lysine`,
`yarrow-chair-price`, `yarrow-allowance`, `yarrow-dawn-cost`, `yarrow-passport`, `yarrow-chairs-each`,
`yarrow-taught-roll`, `yarrow-seventy-one`, `yarrow-margin`, `yarrow-cup-rail`, `yarrow-far-bank`, `yarrow-chute`,
`yarrow-meal-of-nine`, `yarrow-who-makes`. Each names the place it is found in (`place`).

## Customs (section 10, twelve, then terms)

Make it twice · The tag · Signed underneath · The front room · The Taught Roll · The last apprentice · The apprentice
heir · Facing the cook · The back table · Lids face down · The homecoming card · Whittling counts; then The rack · The
allowance · The Mark Register · Sitting days · Sitters · The guest's ticket · Guest-right · Apprentice dawns · The
Margin. `profile.customs` is `['guestRight', 'ledger', 'lids']` (no cooked halls: the rack is Yarrow's own).

## Items (section 9's thread)

`yarrow-ticket` (the guest's ticket), `yarrow-spoon` (a first-try spoon), `yarrow-key` (the flat), `yarrow-line` (kite
line, 300 m, tagged hammock 31), `yarrow-knife` and `yarrow-needle` (lent by the Lending), `yarrow-offcuts`,
`yarrow-first-kite`, `yarrow-tag` (a tag card), `yarrow-idle-tag` (the warden's tag), `yarrow-second-kite`,
`yarrow-card-home`.

## Story (section 9), for its builder

Days: day 1 Tuesday, day 2 Wednesday (the first of the month: apprentice dawn, test day, Hanging Day), day 3 Thursday
(second-try dawn, Tamsin's chair sells at 11:00, the apprentice's plate). Arrival 09:50 day 1. Chapters `arrival`,
`home`, `hollow`. Flags are the story builder's to name, prefixed `yarrow-`.
