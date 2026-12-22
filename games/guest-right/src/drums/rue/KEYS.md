# Rue: the ids, for the builders after the first

Everything here is exactly as `profile.js` and its modules use it. Section numbers (§) are `content/drums/rue.md`'s.
A cell is `L:i:j` (layer, spinward index, axial row); visit one from the console with
`game.city.go({L, i, j})`, or find one with `game.city.nearestOfRegion(id, {L, i, j})`.

## Regions (§3; `regions.js`, looks in `looks.js`)

| id | name | a cell in it | quarters pinned | what it is |
|---|---|---|---|---|
| `fallows` | the Fallows | `1:0:3` (low), `19:0:3` (middle) | Fallowgate `0:0:3` (home) | where the draw lives: half-empty first schools, cot stores, Mill halls, cream and leaf (§3.1) |
| `lodgings` | the Lodgings | `1:6:3` (low), `22:0:3` (middle), `46:48:3` (high) | | the Thirds, shareless and crowded: rota rooms, book kitchens, every colour on borrowed curtains (§3.2) |
| `kitchens` | the Kitchens | `1:81:3` (low), `16:6:3` (middle), `46:12:3` (high) | | the blight menu: cookhouses, three or four blight bars a block, tile and Rue deep (§3.3) |
| `shifts` | the Shifts | `1:0:7` (low), `37:54:3` (middle) | Light Side `0:0:5` | night hands: day rooms, rinks, slate and plum with pink night signs (§3.4) |
| `middlings` | the Middlings | `1:23:7` (low), `22:6:3` (middle), `55:0:3` (high) | Registry Walk `26:0:8` | most of Rue: plain, grey, the Middle League, the Count Office (§3.5) |
| `stillwater` | Stillwater | `1:12:3` (low), `19:6:3` (middle), `57:0:3` (high) | | swapped-in quiet: still pools, reading halls, lilac (§3.6) |
| `handsels` | the Handsels | `46:0:7`, `52:0:3` (high only) | Handsel Rise `46:0:6` | elders who handed down early, at half a g: tea dances, rose (§3.7) |

Region tags (heard in chatter): fallows `fallow`, `draw`; lodgings `thirds`, `rink`; kitchens `blight`, `cooks`;
shifts `nightside`, `rink`; middlings `middle`; stillwater `still`; handsels `handsel`, `old`.

The home block: `0:0:3`, **Tallymead**, Fallowgate, avenue Tithe Round, street Docket Straight, Tallymead Mill Hall,
cook Gita Farouk (§8), pinned `centre: 'millhall'` and `middle: 'slateboard'`. Home and the arrival station are Ring Two
in every drum, so the design's "Ring One" for both is Ring Two here: the arrival station is **Station Ring Two** and the
Visitors' Desk sends you to "Ring Two, deck 16". The landmark `rue-count` keeps the design's Station Ring One.

The Shifts keep their own hours: lamps half 07:00 to 15:00 and full 23:00 to 06:30 (§2); sound quiet 07:00 to 15:00;
people `shift: -9, shiftShare: 0.8` (asleep from eight till three, §3.4).

## Lot keys that do not exist yet (§5)

Most important first: these are the ones most blocks will show.

| key | where (by `mix`) | what it is |
|---|---|---|
| **`centre.millhall`** | Fallows, Middlings, Stillwater, Handsels, and the drum default | the block's free Mill table: bays of short tables, the hatch, lid racks, the block board on the end wall (§5 Centres). Zone place `rue-millhall`. Every block not in the three regions below has one. |
| **`shop.blightbar`** | everywhere; Kitchens three or four a block | counter, griddle, small fryer, pie under a glass bell; toastie 0.45, crackling 0.35, pie 0.30 (§5 Shops). Place `rue-blightbar`. |
| **`special.firstschool`** | Fallows (most blocks), Middlings, Lodgings | a 7 m hall and six classrooms, half of them shut; one is a school bed (§5 XL). Place `rue-firstschool`. |
| **`special.cotstore`** | Fallows, Middlings, Handsels | cots racked three high, prams with luggage labels, crates for other drums (§5 Large). Place `rue-cotstore`. |
| **`special.skatehall`** | Shifts (one in two), Lodgings (one in three), Kitchens (one in eight), Middlings | plank oval with HEAVY and LIGHT on the barrier (§5 XL). Place `rue-skatehall`. |
| `centre.cookhouse` | Kitchens (day), Shifts (open 21:00 to 09:00) | two lines of griddles under one hood, a chalked fry board; dishes `FRY_BOARD` and `NIGHT_COUNTER` (§5 Centres). Place `rue-cookhouse`. |
| `centre.bookkitchen` | Lodgings | hotplates booked by the half hour, the pot at the far end; dishes `POTS` (§5 Centres). Place `rue-bookkitchen`. |
| `special.upperschool` | Middlings (most), Fallows, Lodgings | two sittings, shared lockers (§5 XL). Place `rue-upperschool`. |
| `special.parbook` | Kitchens (one in two), Handsels (one in three), Middlings and Lodgings (one in four), Fallows (one in five) | slate wall of years and days, guesses chalked with a stake (§5 Large). Place `rue-parbook`. |
| `room.rotaroom` | Lodgings (nearly every block), Kitchens and Shifts | slates for beds, rooms, laundry, baths and shift swaps (§5 Rooms). Place `rue-rotaroom`. |
| `room.dayroom` | Shifts, Lodgings | felt-hung dormitory for day sleepers (§5 Rooms). Place `rue-dayroom`. |
| `shop.skates` | Shifts, Lodgings, Middlings | skate mender (§5 Shops). Place `rue-skates`. |

The Handsels' Mill halls use the dishes in `TEA_TABLE`. Every other trade id in `TRADES` (baker, greens, larder,
herbs, noodles, tea, mender, tailor, dyer, chairs, lamps, flutes, felt, books, toys, second, crocks, laundry) already
has a shop builder; only the fascia names are Rue's.

## Court middles that do not exist yet (§5 Court middles)

| key | where | what it is |
|---|---|---|
| `slateboard` | the drum default, Fallows, Middlings | the block's slate board: draw news, par guesses, rota, chalk |
| `stillpool` | Stillwater, Handsels | a still, shallow pool. Nothing thrown, floated or dipped |
| `skateoval` | Shifts, Lodgings | a small painted skate oval on the court floor |

Built-in middles used as well: garden, tables, bandstand, fountain, games, market.

## Landmarks (§6)

| id | where | region | what it is |
|---|---|---|---|
| `rue-count` | Station Ring One, decks 1 to 4, Ring One, 1.00 g | (the station) | the Count every 26 m down the platform; the last tile turns every minute or so (§6.1). The station kit now has three static COUNT boards; the live tick and the 26 m run are this landmark's |
| `rue-rink` | the Roundhouse, decks 17 and 18, over Station Ring Three, 0.98 g | `shifts` | round floor 45 m across, mirror ball, open 22:00 to the first train (§6.2) |
| `rue-registry` | the Count Office, end of Registry Walk, decks 177 to 180, Ring Five, 0.77 g | `middlings` (pinned `26:0:8`) | the Draw Room, the tube, 8,624 slots; off it `rue-tileroom` (§6.3) |
| `rue-lines` | Lines Two and Five, Keel decks 6 to 10, Ring Six, 0.99 g | (the Keel) | two vat halls and `rue-library`, the strain library (§6.4) |
| `rue-updesk` | the Up Desk, Handsel Rise, decks 302 to 305, Ring Four, 0.6 g | `handsels` (pinned `46:0:6`) | the Key Wall of rose ribbons (§6.5) |
| `rue-orchard` | the Schools' Orchard, Hollow floor, front end, 1.2 km by 400 m | the Hollow | rows along the axis; the pickers' hall `rue-pickers` at the Ring Two path (§6.6). `setting.js` HOLLOW lays the orchard at x 0 to 400, z 100 to 1300, and reserves the pickers' hall at x 183, z 834 |

Other place ids given records in `PLACES` for later builders: `rue-visitors` (the Visitors' Desk, §8, in the arrival
station, Ring Two), `rue-ringcounter` (§8, the same), `rue-blightkitchen` (§6.1, with `rue-count` at Ring One), `rue-tileroom`, `rue-library`, `rue-pickers`,
`rue-tallymead-school` and `rue-room4` (§8, the home block's school and the player's bed). Zone places the frames use:
`station`, `station-lobby`, `hollow`, and the `city-*` kinds.

## People (§9)

No `CAST` is written yet. Their names are kept out of `GIVEN` and `FAMILY` so the generator never makes a namesake.

| cast id | who |
|---|---|
| `wenna` | Wenna Pelletier, 23, cook at the Blight Kitchen; a Third, lodges in Thirdsfield |
| `ottilie` | Ottilie Barza, 33, teaches years 4 to 6 at Tallymead First School; in the draw four years |
| `kasim` | Kasim, Ottilie's partner (surname not given); voted to hold |
| `cassius` | Cassius Mbatha, 58, a keeper of the draw, from Sorrel |
| `aldo` | Aldo Rautio, 97, Elderford; handed down in year five; runs the orchard's volunteer list |
| `dov` | Dov Akkerman, 46, skate hire at the Roundhouse; lives in Light Side |
| `hester` | Hester Ngata, 67, clerk at the Up Desk; lives in Registry Walk |
| `isolde` | Isolde Vos, 41, the first-school teacher at the orchard (§6.6) |
| `rafe` | Rafe, named in the design's given names only; free for a minor part |

The design also names Kask among its family names; it is left out of `FAMILY` as well, for whoever uses it.

## Discoveries (§10; `content_world.js` DISCOVERIES)

`the-count`, `warm-tap`, `the-thirds`, `half-empty`, `two-sittings`, `school-bed`, `blight-kitchen`, `fry-once`,
`lines-went`, `rue-library`, `heavy-light`, `fall-light`, `four-minutes`, `worn-tube`, `keepers-outside`, `handsel`,
`lighter-boxes`, `thinner-commons`, `every-61`, `night-lawns`, `along-row`, `star-seeds`, `cots-row`, `the-fitting`.
Each has a `place` naming where it is found. `every-61` is the design's "not Sorrel's 56", reworded so no line states
Sorrel's turns.

## Customs (§10; `content_world.js` CUSTOMS, by term)

Guest-right (Rue's version, replacing the shared one), The Count, Drawn, A Third, At par, Yes, we know, The handsel,
The handsel key, Fall light, School beds, The night lawns, The fitting cake, Fry once, Clap for every name, The par
book, The block board, The price of an hour. The profile's `customs: ['lids']` keeps the shared Lids entry.

## Items (§9; `content_world.js` ITEMS)

| id | what | given by |
|---|---|---|
| `guest-card` | the yellow guest card | the Visitors' Desk, day one |
| `nan-vinegar` | Wenna's nan's black vinegar in a jar | Wenna, day one |
| `library-slip` | the strain library's slip | the library counter, day two |
| `pickers-chit` | Aldo's pickers' chit | Aldo, day three |
| `one-apple` | one apple from the orchard | the pickers' hall, day three |
| `shoe-ticket` | ticket for your shoes at the rink | Dov, night one |

## Words other files use

- `content_city.js` exports `POTS`, `FRY_BOARD`, `NIGHT_COUNTER`, `TEA_TABLE` ([name, line] lists) for the regions'
  centres, and `CITY` for the generator.
- `setting.js` exports `PEOPLE`, `STATION`, `HOLLOW`, `SOUND`.
- Sounds: the station bed has the busker from 16:00 to 23:00 and tile shutters every 19 s.
