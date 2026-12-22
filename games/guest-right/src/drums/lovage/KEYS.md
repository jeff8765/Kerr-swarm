# Lovage: the ids

Written by the drum's first builder (p-lovage). Everyone after uses these ids exactly. Section numbers are those of the
design, `content/drums/lovage.md`. Files: `profile.js` (drum-wide fields, pins, named block), `regions.js` (the six
regions: mixes, plans, dress, sound), `looks.js` (colours: one look per region plus the base), `profile_world.js`
(station, Hollow, drum-wide sound), `content_city.js` (names, trades, dishes, notices, band and stair lines, court cards,
each region's centre names and dishes), `content_world.js` (PLACES, DISCOVERIES, CUSTOMS, TIPS, ITEMS, CAST),
`content_talk.js` (CHATTER).

A lot module reads where it stands from `LOOK.region` (`src/world/look.js`): `LOOK.region.id` is one of the region ids
below. Use it to vary one kind by region (the Common is plain in the Dims, all hours in the Shift Rows, a rota board in
the Rota blocks; a tub tree is lemon in the Dims and olive in the Gilt).

## Regions (section 3)

| id | name | a block in it (`cell=L:i:j`) | shares low / middle / high | centre | court middles |
|---|---|---|---|---|---|
| `middling` | the Middlings | `1:6:3` (the Bright Arcade is pinned at `0:6:3`); the Rise foot is pinned at `45:30:7` | 15 / 40 / 10 | `centre.common` | market 25, games 20, tubtree 20, board 20, fountain 15 |
| `dims` | the Dims | `4:0:3`; Lowlamp (Farthing Walk) is pinned at `2:40:3` | 40 / 5 / 0 | `centre.common` (plain: lidded pots, no lit table) | games 30, boules 30, garden 20, tubtree 10, tables 10 |
| `gilt` | the Gilt | `34:0:3`, `43:0:7`; Highmarket is pinned at `45:36:7`, Gilding at `48:30:7` | 0 / 5 / 55 | `centre.gardenhall` | garden 35, fountain 30, tubtree 25, tables 10 |
| `lots` | the Lot Streets | `7:0:3`, `22:6:3`; Coin Yard is pinned at `32:20:9`, Auction Walk at `32:26:9` | 5 / 20 / 10 | `centre.lotroom` | board 35, market 25, tables 25, fountain 15 |
| `shift` | the Shift Rows | `0:0:3` (the home block, Weighpost), `10:0:3`; Cratefall is pinned at `0:-6:3` | 30 / 10 / 0 | `centre.common` (all hours: "the night table") | tables 35, market 25, games 20, board 20 |
| `rota` | the Rota blocks | `7:12:3` (Bountytower, the Kettle Rota), `19:6:3`; High decks e.g. `46:0:3`, `52:0:3` | 10 / 20 / 25 | `centre.common` (with the rota board: "the Turn Room") | garden 30, bandstand 25, board 25, tubtree 20 |

Region lamp hours (`lamps`): dims 0.78 from 06:00 to 23:00; shift 0.65 from 09:00 to 16:00 and 0.85 from 23:00 to
06:00; rota 0.45 from 20:00 to 23:00. Floors (`look.street`):

| region | street | runner | court | underfoot |
|---|---|---|---|---|
| middling | terrazzo | tile | terrazzo | tile |
| dims | tile | rush | block | tile |
| gilt | stone | carpet | stone | stone |
| lots | slate | stripe | slate | stone |
| shift | concrete | deckplate | concrete | metal |
| rota | block | tile | block | stone |

Weighpost's `named` entry pins `middle: 'board'` and `centre: 'common'`.

Region `tags` (heard by chatter as well as the id): middling `middlings ordinary`; dims `dim offlist`; gilt `gilded up`;
lots `clerks auction`; shift `crews night`; rota `rota allot`.

Pinned quarters (`profile.pinned`) and the named block: `0:0:3` Weighpost Quarter (shift). The home block is
**Weighpost**, straight over the station: avenue Quay Concourse, street Crate Steps, hall "The Weighpost Common", cook
Orla Paget, the night table. Home and the station are Ring Two, as in every drum (the design's Ring One yields); the station is Station Ring Two.
`0:-6:3` Cratefall (shift), `0:6:3` the Bright Arcade (middling), `2:40:3` Lowlamp (dims: Farthing Walk is one of
its streets, deck 31), `32:20:9` Coin Yard and `32:26:9` Auction Walk (lots, over line deck 213, Ring Five),
`45:30:7` Lamplight Rise (middling, the foot of the Rise, deck 296, Ring Four), `45:36:7` Highmarket and `48:30:7`
Gilding (gilt, off the Rise).

## Lot keys the mixes name (all built)

They matter most in this order: **`centre.common`** (four regions in six: most blocks on the Low and Middle decks),
**`room.meter`**, **`middle.tubtree`**, **`middle.board`**, **`special.lotshall`**, **`shop.hours`**, then the rest.
All of these are built. The ones in `lots_own_small.js` and `lots_own_large.js` use the room kit (`../roomkit.js`, `../roomkit_props.js`).

Centres (section 5):
- `centre.common`: the Common. The Mill table three times a day (08:00, 13:00, 18:00), lidded pots on a long counter,
  lit tables at overcast light down one side, a noticeboard wall to the ceiling, and on Fridays the rents' dish. By
  region: `dims` plain (no lit tables, chairs from home); `shift` open all hours with a night keeper from 22:00;
  `rota` with the rota board across the head wall. Place `lovage-common` (and `lovage-nighttable`, `lovage-turnroom`).
- `centre.lotroom` (lots): the block's own small sale, retired clerks calling rooms to let and turns of the court's
  light; sealed bids are wooden balls dropped from the rail. Place `lovage-lotroom`.
- `centre.gardenhall` (gilt): one bed of lemon, bay and tomatoes lit at overcast light down a hall, kept by twenty
  households by subscription, free to walk through. Place `lovage-gardenhall`.

Specials (section 5; the mix name is the kind, the lot key `special.<kind>`):
- `lotshall` (XL; lots 6, middling 0.4): the evening sales hall, a slate board 12 m wide, three layers of felt. Place
  `lovage-lotshall`.
- `noonroom` (XL; middling, gilt, shift): a room lit like a dull afternoon in the Hollow, a seat an hour for 0.40.
  Place `lovage-noonroom`.
- `keeping` (XL; middling, gilt, shift): racks two storeys high of things lodged by the kilo and the week. Place
  `lovage-keeping`.
- `evenroom` (L; middling, dims, rota): shelves of things to swap without a price. Place `lovage-evenroom`.
- `showing` (L; middling, gilt, lots): a week of wedding gifts with their cards. Place `lovage-showing`.

Rooms (`room.<use>`): `meter` (middling, dims, lots: the block's light office and its pool; place `lovage-meter`),
`duty` (middling, dims, shift: spirit tested free, two bottles stamped; place `lovage-duty`).

Shops (`shop.<trade>`; the trades are in `content_city.js` TRADES): `cellar` (middling, gilt, shift: the licensed
cellar, gin 19.80 a bottle; place `lovage-cellar`), `hours` (middling, gilt, lots: Hollow plots resold and gift slips;
place `lovage-hours`).

Court middles (`registerCourtMiddle`): `tubtree` (a tree in a brass tub under a 4.8 m lit disc, benches round it, the
week's fruit by draw on a slate; lemon by default, olive in the Gilt, bay in the Rota), `boules` (dims: a lane along the
axis with a chalk slate "lost to the floor"), `board` (a slate board on a stand: the block's own lots in `lots`, the
rota in `rota`, the Longer Night petition count in `shift`).

Shared kinds the mixes use that exist already: specials school, baths, playhall, market, inn, workshops, reading,
dancehall, garden, theatre, square, naming, dimwood, cradle, lamprow, stillroom, studio; rooms clinic, office, laundry,
nursery, toys, tea, letters, choir; middles market, games, fountain, garden, tables, bandstand.

## Landmarks (section 6): each one's `region` id, and its place

| id (region and place) | what | where |
|---|---|---|
| `lovage-rise` | Lamplight Rise: 264 steps round a 12 m well, decks 296 to 307, the plumb chain of globes | the quarter pinned `45:30:7` (Ring Four) |
| `lovage-lemon` | Farthing Walk: the lemon tree under its disc of noon, the kept chairs | a street in Lowlamp, `2:40:3` (deck 31) |
| `lovage-noon` | the Third at noon: the wedding rails over the Hollow, and Noon, seven courses | the back wall terrace, a third of a g |
| `lovage-clearing` | the Fifth Clearing: the night clerks, the brass map of the Hollow | over line deck 213, near `32:20:9` |
| `lovage-plots` | the Plot Lawn: plots 12 m square with brass posts (a place in the Hollow, area `hollow`) | round the lake, z 1,640 to 2,560 |

Other places (section 8): `lovage-guestrooms` (the Guest Rooms over Weighpost Court; the player's room is deck 18,
room 14), `lovage-crock` (the Crock on Crate Steps), `lovage-rotunda` (the island in the lake). The Hollow's zone place
is `hollow`; the station's are `station` and `station-lobby`.

## The Hollow (section 7)

Kinds the profile adds: `glasshouse`, `herbs`, `trial` (the Rented Strips), `square`, `lampsquare`, `walk`, `limes`,
`allee`, `plots`; trees `pear`, `lemon`, `cherry`, `lime`. Lake at (2240, 2080), 610 by 410, island r 45 at (2105,
2185), kept clear of pavilions by `reserve` for the rotunda (a feature for the next builder). The Unsold Strip is a
green named "the Unsold Strip" at x -2,357 to -2,161 (design x 7,068 to 7,264). Spawn (2210, 1590) on the Middle
Avenue looking at the lake. Not laid yet: a fountain in every square, a gilded dome at every second square (pavilion
tints are gilt), the footbridge to the island, the Glasshouse's three houses.

## Cast (section 9)

`mags` (Mags Okonjo, Farthing Walk), `corin` (Corin Vass, the Fifth Clearing), `halima` (Halima Oyelaran, deck 307 on
the Rise), `sefa` (Sefa Lindqvist, the Crock and the Guest Rooms), `perry` (Perry Achterberg, the hours shop on
Highmarket). Their home and work are the places above; they appear only where those are built. `castDays` is left to
the story's builder.

## Discoveries, customs, items (section 10)

Discoveries: `money-lives-up`, `spirit-tax`, `short-night`, `fall-line`, `hand-anti`, `tree-87`, `reel-walks`,
`apple-star`, `shoe-a-bottle`, `clerk-rule`, `rights-for-sale`, `plumb-not-true`, `off-the-list`, `map-curves`,
`floor-takes-more`, `kept-not-lent`, `sweet-broth`, `crock-starter`, `the-question`, `rents-in-out`,
`birthday-cucumber`, `unsold-strip`, `hollow-drop`, `sofa-seen`.

Customs (journal terms): Guest-right, Bid jointly, An hour for a present, Off the list, The Clerks' Rule, The apple
star, The Showing, Gone up, Two bottles, The lemon draw, Lost to the floor, The kept chair, Lovely, The rents, The
Allotment Question, Eight to eight. Profile `customs`: `['lids']`.

Items: `lovage-key`, `common-card`, `dawn-chit`, `methanol-card`, `lovage-map`, `country-loaf`, `walk-lemon`,
`rail-token`, `gift-slip`.

Chatter tags beyond the region ids: `city-hall` and `lovage-common` (any Common), `city-lobby`, `station`, `hollow`,
and the landmark ids `lovage-rise`, `lovage-noon`, `lovage-clearing` (lines ready for when those are built).
