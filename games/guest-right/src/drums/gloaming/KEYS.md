# Gloaming: the keys

Every id a later builder of Gloaming needs, with the design section it comes from (`content/drums/gloaming.md`).
The profile is `profile.js`; regions and their mixes are in `regions.js`, looks and dress in `looks.js`, the Hollow in
`hollow.js`, the painted dusk in `sunline.js` (listed in `places.json`), word lists and notices in `content_city.js`,
cast, places, discoveries, customs, items and tips in `content_world.js`, overheard lines in `content_chatter.js`.

## Regions (section 3)

`cell` is the first block `nearestOfRegion(id, { L: 1, i: 0, j: 3 })` found in the sweep (go there with
`game.city.go({L, i, j})`). The Ballrooms have no Low share, so theirs is on layer 19.
Shares are the design's, low / middle / high.

| id | name | share | tags | cell | design |
|---|---|---|---|---|---|
| `suppers` | the Suppers | 44 / 28 / 4 | families, supper, washing | `cell=1:0:3` | 3.1 |
| `mornings` | the Mornings | 16 / 20 / 8 | earlies, bakers, quiet | `cell=1:6:3` | 3.2 |
| `fairyards` | the Fairyards | 28 / 8 / 0 | fairhands, tents, loud | `cell=1:81:3` | 3.3 |
| `studios` | the Studios | 4 / 14 / 6 | painters, proofs, colour | `cell=1:0:7` | 3.4 |
| `railside` | Railside | 8 / 26 / 22 | scorers, seats, regulars | `cell=1:29:3` | 3.5 |
| `ballrooms` | the Ballrooms | 0 / 4 / 60 | dancers, elderly, teadance | `cell=19:11:3` | 3.6 |

Chatter for the Mornings is tagged `earlies` and `quiet`, never `morning` (the chatter reads that as the hour). Every
region has its own floors and lamp hours: the Mornings' lamps come up at five and go down to a quarter at nine; the
Fairyards keep them at 0.85 till one for the crews; the Studios hold them at 0.78 all day so proofs read true; Railside
dims them to 0.45 from five to eight (everyone is up at the dusk); the Ballrooms go to 0.3 from ten. People keep
other hours too (`people.shift` in `looks.js`): the Mornings 2.5 hours ahead (85 in 100), the Fairyards 7 hours (65
in 100: the courts empty from half past three while the crews are at the fairs), the Ballrooms an hour ahead (60 in 100).

### Pinned quarters (sections 6, 8, 9)

| cell | region | quarter | why |
|---|---|---|---|
| `0:0:3` | suppers | Settlemere | Hollylea, the home block (named: Kettle Sweep, Supper Mews, cook Rosalind Coelho, dumplings, middle `roundabout`) |
| `3:-8:3` | mornings | Early Rise | Bram Teague's block and its first light room (`gloaming-earlyrise-firstlight`) |
| `1:14:4` | fairyards | Gimcrack | Kofi Mendel's tent loft (`gloaming-gimcrack-loft`) |
| `31:9:5` | railside | Terrace Hill | a box room for the Scorebook |
| `44:0:10` | studios | Duskside | the rehearsal drum, decks 290 to 294 (layer 44), Ring Six |
| `54:0:6` | ballrooms | Sticks and Frames | the Gilt Room, deck 355 (layer 54), Ring Four; the Bid Room is deck 357 |

The design puts the station and Hollylea at Ring Five; the engine's home is `0:0:3`, decks 16 to 21, Ring Two, so every
card says Station Ring Two and Hollylea is straight up from it.

## Centres (section 5)

| key | what | where | design |
|---|---|---|---|
| **`centre.supperhall`** | the supper hall: the Mill table under lids, three sittings, a follow strip over the court door | suppers, mornings, fairyards, studios | 5, `supperhall` |
| **`centre.boxroom`** | the box room: dusk boxes in pigeonholes, the seat pool's bid slate, the Dusk Board, the Scorebook | railside | 5, `boxroom` |
| **`centre.ballroom`** | the ballroom: a sprung floor, dais and caller's box, the give it back studs | ballrooms | 5, `ballroom` |

Places: `gloaming-supperhall`, `gloaming-boxroom`, `gloaming-ballroom`; the home block's own hall is
`gloaming-hollylea-hall` (keeper `rosalind`).

## New lot kinds (section 5)

Most important first, in bold: the kinds of ordinary life that have nothing to do with watching the dusk, so that most of
Gloaming reads as blocks that eat, wash, sleep early and dance. All are built, in `lots_own_small.js` and
`lots_own_large.js`, with the room kit (`../roomkit.js`, `../roomkit_props.js`).

| key | what | where it appears (weight) | design |
|---|---|---|---|
| **`room.dusknursery`** | supper, bath and cots from four till half eleven | fairyards (twice), railside | 5, `dusknursery` |
| **`room.returndesk`** | the evening draw, the Return, the Follow or Plain slate | every region | 5, `returndesk` |
| **`special.firstlight`** | the white ceiling coming up from five over breakfast (XL) | mornings 6, suppers 1 | 5, `firstlight` |
| **`special.cardroom`** | eight tables of four laid along the axis, quiet (L) | ballrooms 6, railside high 0.6 | 5, `cardroom` |
| **`shop.toaster`** | curls, toasted buns, toasted tea | every region's trades (twice in suppers and fairyards) | 5, `toaster` |
| **`shop.blinds`** | felt, masks, ear wool, the dark fitting cupboard | mornings (twice), suppers | 5, `blinds` |
| `room.lamplibrary` | hand lamps lent free, back by midnight | railside, fairyards, studios | 5, `lamplibrary` |
| `special.tentloft` | cutting tables, sewing machines, the drop bay (XL) | fairyards 6 | 5, `tentloft` |
| `special.sugarroom` | spun sugar in small bowls, crates for the fairs (L) | fairyards 4, suppers 0.5 | 5, `sugarroom` |
| `special.proofhall` | rows of lit dusk proofs, green pins (XL) | studios 6, railside 0.8 | 5, `proofhall` |
| `special.scoreroom` | the Scorebook's long table, the League Board (L) | railside 6, studios 2 | 5, `scoreroom` |
| `shop.slides` | slides and gels from bruise to cold white | studios, railside | 5, `slides` |

Places: `gloaming-dusknursery`, `gloaming-returndesk`, `gloaming-firstlight`, `gloaming-cardroom`, `gloaming-toaster`,
`gloaming-blinds`, `gloaming-lamplibrary`, `gloaming-tentloft`, `gloaming-sugarroom`, `gloaming-proofhall`,
`gloaming-scoreroom`, `gloaming-slides`. Shared kinds the mixes also use (all built): school, baths, playhall, theatre,
reading, workshops, dancehall, market, cradle, square, naming, stillroom, dimwood, lamprow, studio; rooms clinic, office,
laundry, nursery, choir, letters, notes, tea; trades baker, greens, larder, herbs, noodles, tea, laundry, mender, tailor,
dyer, chairs, lamps, felt, books, toys, second, crocks.

## Court middles (section 5)

| key | what | where (weight) | design |
|---|---|---|---|
| **`roundabout`** | a hand-pushed roundabout in a ring of sand: under-eights ride, over-eights push | suppers 3, fairyards 3 | 5, `roundabout` |
| **`lamptree`** | an iron tree of sixty hooks, hung with lit lamps after the dusk | railside 3, studios 2 | 5, `lamptree` |
| `dancefloor` | a round sprung floor, 14 m, the brass studs running anti | ballrooms 3, suppers 0.3 | 5, `dancefloor` |

Places: `gloaming-roundabout`, `gloaming-lamptree`, `gloaming-dancefloor`. Hollylea is given `middle: 'roundabout'`;
until it is registered the court shows the plain fallback (tables).

## Landmarks (section 6)

| id | what | where | places | design |
|---|---|---|---|---|
| **`gloaming-rehearsal`** | the rehearsal drum: the Hollow at one to two hundred, the gantry and score rail | Duskside, decks 290 to 294, Ring Six (`44:0:10`) | `-arcade`, `-gantry`, `-plank` | 6.1 |
| **`gloaming-tea`** | the Gilt Room's tea dance, and the Bid Room upstairs | Sticks and Frames, deck 355, Ring Four (`54:0:6`) | `-cloakroom`, `-bidroom` | 6.2 |
| `gloaming-dusk` | the Third at the front wall, with the painter's desk and the earned seats | the Hollow's front wall, tier 10 | `-desk`, `-earned` | 6.3 |
| `gloaming-toast` | the Toasting Floor: six belts, the shade bench, the curl tower | the Keel, decks 8 to 11, under Station Ring Two | `-shade`, `-tower` | 6.4 |
| **`gloaming-bowl`** | the Second Bowl, its basin and the great fair with the Long Step | the Hollow, x 2356, z 1875 (fair at x 2880) | `-fair`, `-longstep` | 6.5 |

Each sub-place is `<landmark id><suffix>`, with `area` set to the landmark id so its chatter can be tagged by it. The
Hollow's other ids: `hollow`, `gloaming-mirror`, `gloaming-lawns`, `gloaming-guestsrail` (the back wall rail).

### The Hollow's coordinates (section 7)

Engine x runs round the floor (x = theta in degrees times 26.18), z along it. Mirrors at x = 0, 2356, 4712 (the seam),
-2356, each in two reaches z 820 to 1580 and 2170 to 2930, 68 m wide, with 12 m channels into a pool basin of radius 96
at z 1875, in a bowl of lawn (radius 264) with a paved ring (120). Flower stripes 34 to 54 m either side of every reach.
Small fairs at x = mirror plus or minus 393, z 1200 and 2550 (a ring of striped tents to radius 72 round trampled
lawn to 56); great fairs at x = mirror plus 524, z 1875 (tents to 214, lawn to 186). From 16:30 to 20:45 the bowls
and the lawns beside every reach are laid with timed ground `crowd` (the evening draw's rugs and people). Promenades at mirror plus 785 and 1571; ring walks at z 700, 1450, 2300, 3050. Ends: plaza 50, wood to
600 (birch, larch), orchard to 820. Spawn on the First Bowl's paved ring (16, 1700) looking down the front reach toward the front wall. The front wall
has grey bands at tiers 10 to 16 (the seats), the back wall a sea-green band at tier 2 (the guests' rail, 95 m up).

### The painted dusk (sections 2, 7, 9)

`sunline.js` paints the sunline from 17:00 to 20:00 through `game.hollow.sunTint`: day one Hesk (ends on green), day
two Ude (gold), day three Sefa (plain), later days Ilunga (rose); in each the last forty minutes put the line out from
both ends toward the middle. `game.dusk = { DUSKS, at(day, minute), tonight(), cut }` is there for follow ceilings,
follow strips and the rehearsal drum's model; set `game.dusk.cut = 4` after the fresh eye's run and Sefa's ending
starts four minutes sooner. Plain dawn is left to the engine (kLow 4200 to kNoon 5800).

## Station (section 8)

| id | what |
|---|---|
| `station`, `station-lobby` | the glide platform and the cab berths |
| `gloaming-duskboard` | the Dusk Board (the departures board's prompt reads the day's exact text; a notice board gives its headings) |
| `gloaming-guestrail` | the Guest Rail desk, Liesl Takahashi |
| `gloaming-counter` | the ring counter: broth with a curl, a rice ball |

## Cast (section 9)

| id | who | work place |
|---|---|---|
| `sefa` | Sefa Arunde, lamp-painter, Studio Eleven; grades toast on the shade bench | `gloaming-toast-shade` |
| `hesk` | Hesk, dusk-painter, Studio Four | `gloaming-rehearsal` |
| `ottoline` | Ottoline Marsh, 103, dancer; home `gloaming-ottoline-flat` | `gloaming-tea` |
| `teodor` | Teodor Valk, 98, her partner | `gloaming-tea` |
| `bram` | Bram Teague, baker, Early Rise | `gloaming-earlyrise-firstlight` |
| `kofi` | Kofi Mendel, the Long Step crew | `gloaming-bowl-longstep` |
| `dalia`, `ama`, `joss` | Dalia Osei, Hollylea's laundry, and her children, next door (`gloaming-hollylea-next`) | `gloaming-hollylea-laundry` |
| `matteo` | Matteo Ferrand, Hollylea's voice for follow | |
| `liesl` | Liesl Takahashi, clerk of the Guest Rail | `gloaming-guestrail` |
| `rosalind` | Rosalind Coelho, cook of the Hollylea supper hall (invented here) | `gloaming-hollylea-hall` |

The home flat is `gloaming-flat` (18·3, the court's third terrace).

## Discoveries, customs, items (section 10)

Discoveries (24): `gloaming-noon-seven`, `gloaming-rents-back`, `gloaming-drop-bay`, `gloaming-six-hundred-thousand`,
`gloaming-three-sittings`, `gloaming-edge-of-light`, `gloaming-one-to-two-hundred`, `gloaming-grain-of-rice`,
`gloaming-give-it-back`, `gloaming-twenty-two-kilos`, `gloaming-third-less-power`, `gloaming-deal-along-axis`,
`gloaming-long-step`, `gloaming-other-bowl`, `gloaming-curls-fall-anti`, `gloaming-quarter-tunnel`,
`gloaming-squalls-tonne`, `gloaming-first-light`, `gloaming-roundabout-rule`, `gloaming-follow-or-plain`,
`gloaming-eight-thousandths`, `gloaming-roundabout-bobs`, `gloaming-sugar-heliox`, `gloaming-dawns-easy`.
Each names the place id a builder should zone it in.

Customs (journal terms, 21): the twelve of section 10, then The painted dusk, The evening draw, The first note, The Dusk
Board, The Six-Thirty motion, Riser flats, Kays, The Margin, Guest-right. `profile.customs` is `['guestRight']`.

Items (12): `gloaming-cord`, `gloaming-fresh-eye`, `gloaming-flat-card`, `gloaming-lamp-chit`, `gloaming-hand-lamp`,
`gloaming-broth`, `gloaming-rice-ball`, `gloaming-curls`, `gloaming-dusk-box`, `gloaming-blind-card`, `gloaming-red-peg`,
`gloaming-earned-seat`.
