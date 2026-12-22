# Kittiwake: the keys

Every id a later builder of Kittiwake needs, with the design section it comes from (`content/drums/kittiwake.md`).
The profile is `profile.js`; regions and their mixes are in `regions.js`, looks in `looks.js`, the station, Hollow,
people and sound in `setting.js`, the Hollow in `hollow.js`, word lists in `content_city.js` (regions' own notices and
stair cards in `content_regions.js`), places, discoveries, customs, items and tips in
`content_world.js`, overheard lines in `content_chatter.js`.

## Regions (section 3)

`cell` is the block `nearestOfRegion(id, { L: 1, i: 0, j: 3 })` returns (go there with `game.city.go({L, i, j})`).

| id | name | share low / middle / high | tags | cell | design |
|---|---|---|---|---|---|
| `common` | the common quarters | 28 / 44 / 14 | ordinary, washing | `cell=1:0:3` | 3, Common quarters |
| `shed` | the shed quarters | 22 / 8 / 4 | cloth, shifts | `cell=1:6:3` | 3, Shed quarters |
| `league` | the league quarters | 34 / 10 / 0 | spinball, heavy | `cell=1:81:3` | 3, League quarters |
| `loft` | the loft quarters | 4 / 20 / 22 | flying, sleeves | `cell=4:30:3` | 3, Loft quarters |
| `night` | the day-sleeper quarters | 12 / 16 / 8 | daysleeper, crews, dim | `cell=1:0:7` | 3, Day-sleeper quarters |
| `terrace` | the terrace quarters | 0 / 2 / 52 | elders, remaking | `cell=22:66:3` | 3, Terrace quarters |

Chatter for the Day-sleeper quarters is tagged `daysleeper`, not `night`: the chatter reads `night` as the hour.

### Pinned quarters (sections 6, 8, 9)

| cell | region | quarter | why |
|---|---|---|---|
| `0:0:3` | common | Laundry Row | Grebesill, the home block (named: Tally Sweep, Bulb Line, Grebesill Bench, cook Wangari Fenwick) |
| `1:12:3` | shed | Shedside | the Long Shed's quarter, deck 27, Ring Two |
| `7:0:10` | league | Heavyside | the League Hall's quarter, decks 58 to 62, Ring Six |
| `45:0:6` | loft | Fin Yard | Fin Yard, decks 296 to 301 (the design says 300 to 306), Ring Four |
| `52:0:7` | terrace | Featherweight | Gunnhild's quarter, deck 344, Ring Four |

Not pinned: Netside (loft, Yared's turn desk) and Netdown (night, Ulrike's home). Both names are in their regions'
quarter lists, so they turn up somewhere; pin them if the story needs a fixed cell.

## New lot kinds (section 5)

Most important first. Nobody has built these yet; until they are registered each falls back to the plain lot of its
kind, and the sweep lists them (its "lot kinds nobody registered").

| key | what | where it appears | design |
|---|---|---|---|
| **`centre.bench`** | the centre in five regions: soup counter, workbenches, lathe, small fabricator, allowance slate | every block but the lofts | 5, `bench` |
| **`centre.loft`** | the loft quarters' centre: cutting tables, the wrist-to-hip frame, the hire rail | every loft block | 5, `loft` |
| **`room.turndesk`** | the block's turn desk: Hollow turns, the petition on facing pages | all six regions | 5, `turndesk` |
| **`shop.bulbs`** | broth in bulbs, lidded | everywhere | 5, `bulbs` |
| **`special.cordhall`** | the swing room, crosswise and lengthwise lanes (XL) | loft (weight 8), common, shed, league | 5, `cordhall` |
| `shop.cobbler` | the cobbler (shoes are the deposit) | everywhere but terrace | 5, `cobbler` |
| `room.shoes` | the shoe library | common, league, loft | 5, `shoes` |
| `shop.seconds` | Long Shed seconds | common, shed (twice), loft | 5, `seconds` |
| `special.spinhall` | the block's spinball hall (XL) | league (weight 4), common, shed | 5, `spinhall` |
| `special.netloft` | where the night net is mended (XL) | night (weight 5), shed | 5, `netloft` |
| `special.patternroom` | the Pattern Book (L) | common, loft, shed | 5, `patternroom` |
| `special.floorroom` | the Walking Club (L) | shed (6), common (6), others a little | 5, `floorroom` |

Their places records are in `PLACES`: `kittiwake-bench`, `kittiwake-bench-shed`, `kittiwake-bench-league`,
`kittiwake-bench-night`, `kittiwake-bench-terrace`, `kittiwake-loft`, `kittiwake-turndesk`, `kittiwake-bulbs`,
`kittiwake-cordhall`, `kittiwake-cobbler`, `kittiwake-shoes`, `kittiwake-seconds`, `kittiwake-spinhall`,
`kittiwake-netloft`, `kittiwake-patternroom`, `kittiwake-floorroom`. Shared kinds the mixes also use (all built):
school, baths, playhall, market, workshops, square, naming, cradle, stillroom, studio, dimwood, lamprow, reading,
dancehall, inn; trades sleeves, kites, dyer, tailor, mender and the food shops.

## Court middles (section 5, Court middles)

| middle | regions | place | design |
|---|---|---|---|
| `hoops` | common, league (weight 4), loft | `kittiwake-hoops` | three hoops on posts, 12 m from a chalk mark |
| `drop` | common, loft | `kittiwake-drop` | plumb line, brass stud, the chalk ring anti |
| `lines` | shed (weight 3), night | `kittiwake-lines` | drying lines terrace to terrace, drip trays set anti |

Built-in middles used too: garden, market, games, tables, bandstand.

## Landmarks (section 6)

| region id | place | where | design |
|---|---|---|---|
| `kittiwake-looms` | the Long Shed | deck 27, Ring Two, in Shedside (shed) | 6, The Long Shed |
| `kittiwake-draught` | the Draught | line deck 38 to 39, Ring Two | 6, The Draught |
| `kittiwake-league` | the League Hall | decks 58 to 60, Ring Six, in Heavyside (league) | 6, The League Hall |
| `kittiwake-fin-yard` | Fin Yard | decks 300 to 306, Ring Four (loft) | 6, Fin Yard |
| `kittiwake-crosswise` | the front flying hall | the Spindle's front end, gate on the front wall's top terrace | 6, The front flying hall |
| `kittiwake-lawns` | the falling lawns | the Hollow floor, Ring Three (the training band, z 650 to 1250, is laid in `hollow.js`) | 6, The falling lawns |

## Cast (section 9, The people)

| id | who | where |
|---|---|---|
| `bodil` | Bodil Kwarteng, 61, weaver | the Long Shed rank 50; her Floor Room in Shedside; the heavy stand |
| `tuva` | Tuva Kwarteng, 9, teacher of crosswise | the front flying hall; the falling lawns; the League Hall |
| `yared` | Yared Tavita, 34, loft cutter | Fin Yard's linings loft; Netside's turn desk |
| `ulrike` | Ulrike Mbatha, 47, net crew lead | the front wall's top terrace; Netdown |
| `fergal` | Fergal Okumu, 44, tackler and captain | the Long Shed; the League Hall |
| `gunnhild` | Gunnhild Ostrow, 104, remaker | Featherweight, deck 344 |
| `wangari` | Wangari Fenwick, Grebesill Bench's cook | the home block's bench (named in the profile) |

## Discoveries (section 10, Twenty-four discoveries)

`shuttle-axis`, `two-hundred-twelve`, `five-in-six` (the Long Shed); `bench-allowance` (a bench);
`colour-weighs-nothing`, `pattern-book` (a pattern room); `home-lighter` (a Floor Room); `drop-ring` (drop court);
`hoops-every-deck` (hoops court); `heavy-side` (spinball hall); `drips-anti` (lines court); `four-times-fast` (bulbs);
`shoes-deposit` (shoe library); `net-weight` (net loft); `class-nights` (turn desk); `wanderers-home` (lobby board);
`an-eighth`, `black-cross` (Fin Yard); `seventy-wide` (the front flying hall); `thirty-sixth` (the Draught);
`eighteen` (a loft); `one-in-three` (the Ledger); `half-g-fall` (the falling lawns); `short-cords` (a cord hall).

## Customs (section 10, Twelve customs; then the drum's own wording)

The design's twelve: Big aunt, Shoes as the deposit, The clap at the hoop, Paid in turns, Aim wide, The carry board,
A strip at a naming, The Walking Club, Both counts posted, The heavy stand, Rose ribbon, Pattern Book names.
Added: Guest-right, The bench, The Margin, The Turn Board, Hollow turns, The price of an hour, Crosswise and
lengthwise, Spinball, Lids. Profile customs: `guestRight`, `ledger`, `longFlight`, `lids`.

## Items (sections 8 and 9)

| id | item | when |
|---|---|---|
| `lidded-cup` | a lidded bulb (overrides the shared cup) | the ring counter, any bench |
| `kw-strip` | a strip of jay bar | the ring counter, step 1 |
| `kw-flat-card` | flat card: Grebesill, deck 18, terrace 3, flat 31; guest tag 4,412 | the guest desk, step 1 |
| `kw-hour-slip` | a booked hour: the front hall, Sunday at ten | the guest desk |
| `kw-map` | a map of Ring Two | the guest desk |
| `kw-carry-note` | the carry note from B. Kwarteng | the carry board, step 1 |
| `kw-lining` | two metres of kingfisher shot | Bodil, step 3 |
| `kw-sleeves` | a child's sleeves | Fin Yard and Featherweight, steps 5 and 6 |
| `kw-hire-tag` | half a hire tag | any hire counter |

## Clock (section 9, The calendar)

Days Friday, Saturday, Sunday, Monday; arrival day 1 at 09:40; lamps up 06:30, down 23:00. The net goes out at
17:20, the band opens 17:35, the core 17:57; the count is read Saturday at 21:00.
