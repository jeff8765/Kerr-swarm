# Sloe: the keys the builders after wave one use

Every id below is fixed in this folder's data; build to these. Section numbers are the design's
(`content/drums/sloe.md`). A cell is `L:i:j` for `?drum=sloe&cell=L:i:j`.

## Home and station

- The home block is Rowanfall, cell `0:0:3`, decks 16 to 21, quarter Linden Lees (woodtable), avenue Moss Drove,
  street Cork Snicket, hall The Rowanfall Table, cook Carys Oyama, dish wild garlic noodles (section 8). Its `named` entry pins the
  court middle `grove` and the centre `halfhall`, so those two keys show first at home.
- The engine puts every drum's glide platform under the home block, at Ring Two. The design says Ring Four. The data
  says **Station Ring Two** everywhere (words, station sign, PLACES `station`, chapters). If the engine ever lets a
  drum move its home ring, change those four places together.

## Regions (section 3)

| id | name | a cell in it (from the sweep) | pinned quarter |
|---|---|---|---|
| `hushed` | the hushed quarters | `1:12:7` (Hophedge, Slatehurst) · `19:0:3` (Firhope, Hush) | `17:-7:8` Hush |
| `woodtable` | the wood-and-table quarters | `1:0:3` (Hollinwood, Linden Lees) | `0:0:3` Linden Lees |
| `unsigned` | the unsigned quarters | `1:81:3` (Mapleshaw, Quayward) · `10:0:3` (Medlarfen, Clatter) | `4:27:4` Bellowside |
| `mill` | the mill quarters | `1:75:3` (Dunley, Slate Press) · `7:0:3` (Limedim, Rollers) | `6:0:3` Rollers |
| `night` | the night quarters | `1:0:7` (Rowanholt, Lull) | `1:17:10` Pumpward |
| `talking` | the talking High | `19:6:3` (the Quiet End, Last Word) · `55:0:3` (Teakhope, Old Rakes) | `54:0:3` Old Rakes |

The night quarters keep their own lamp hours (`lamps`: 0.35 from 08:00 to 20:00, full from 20:00 to 08:00).

Region tags (for CHATTER and sounds): hushed `hush quiet wood`, woodtable `families table wood`, unsigned
`loud horns din`, mill `works felt loud`, night `nightshift sleep quiet`, talking `elders talk tea`.

## Lot keys not yet built (section 5)

The mixes already ask for these; until registered they fall back as the README says (a centre to the full hall, a
special or room to plain, a court middle to tables). **Most important first**: the two centres, then `feltmill`,
`bandhall`, `talkroom`, `slates`, then the rest.

| key | what | place id | where it is asked for |
|---|---|---|---|
| **`centre.hushhall`** | the silent hall | `sloe-hushhall` | hushed, night |
| **`centre.halfhall`** | the hall with two ends | `sloe-halfhall` (mill: `sloe-canteen`) | woodtable, mill |
| `centre.loudtable` | the loud table (an ordinary loud hall would do) | `sloe-loudtable` | unsigned |
| `centre.longtea` | the long tea | `sloe-longtea` | talking |
| **`special.feltmill`** | felt mill (xl) | `sloe-feltmill` | mill (8), woodtable low (1) |
| **`special.bandhall`** | band hall (xl) | `sloe-bandhall` | unsigned (6), woodtable low (0.5) |
| `special.talkhouse` | the catching-up rooms (xl) | `sloe-talkhouse` | talking (7), hushed high (0.3) |
| `special.listening` | listening room (l) | `sloe-listening` | hushed (3), woodtable (1) |
| `special.daydark` | day-dark rooms (l) | `sloe-daydark` | night (8), mill (5) |
| **`room.talkroom`** | the speaking room | `sloe-talkroom` | hushed, woodtable ("THE QUIET ROOM"), night |
| `room.dayroom` | the day room | `sloe-dayroom` | mill, night |
| **`shop.slates`** | slates and chalk | `sloe-slates` | every region but talking |
| `shop.soles` | soft soles | `sloe-soles` | hushed, woodtable, mill, night |
| `shop.hornwright` | horns by the metre | `sloe-hornwright` | unsigned (twice) |
| `shop.haircut` | a haircut, no conversation | `sloe-haircut` | hushed |
| `shop.barber` | a haircut, with conversation | `sloe-barber` | unsigned |

Trades `slates`, `soles`, `hornwright` are craft; `haircut`, `barber` are service (content_city.js `TRADES`).

Court middles (section 5, "Court middles"): `grove` (hushed 7, woodtable 3, night 4; place `sloe-grove`),
`slateboard` (hushed, woodtable, mill; `sloe-slateboard`), `hornstand` (unsigned; `sloe-hornstand`). Built-in
middles used too: garden, games, bandstand, market, tables, fountain.

## Landmarks (section 6)

Each landmark's zones should carry its place id; its CHATTER is tagged with the area id (first column).

| area id | landmark | where (design) | places |
|---|---|---|---|
| `sloe-pumps` | the Pump Hall | the Keel, Ring Six, deck 5 | `sloe-pumps`, `-gallery`, `-desk` (Goran), `-casing`, `-lowpressure` |
| `sloe-horns` | the Din | Bellowside, deck 44, Ring Three | `sloe-horns`, `-doors`, `-stalls`, `-scores`, `-gantry` |
| `sloe-hush` | Hush | deck 121, Ring Five | `sloe-hush`, `-arcade`, `-wood`, `-hall`, `-talkroom`, `-galleries` |
| `sloe-slate` | the Long Slate | the front wall, the Tenth | `sloe-slate`, `-terrace`, `-lanes`, `-chair`, `-counts` |
| `sloe-wood` | the silent wood | the Hollow floor | `sloe-wood`, `-glade`, `-yews` (Aud), `-hedges`, `-shore`, `-talkhut`, `-lodge`, `-saphouse`, `-sheds` |

Also: `sloe-theslate` (the Slate at the station ring), `sloe-guestdesk`, `sloe-counter`, `sloe-flat` (the Margin
flat 20·7), `sloe-rowanfall-table`, `sloe-audflat` (Old Rakes 352·9), and `hollow` (the Hollow's zone place).

### The Hollow (section 7, built from `hollow.js`)

Rides along the axis at x = ±785, ±2356, ±3927; round rides at z = 1050, 1875, 2700, each with birch rows and
blackthorn hedges. Sixteen glades (green zones named "a glade", place `sloe-wood-glade`) at the crossings off the
lake, each with six lamps. The long lake at (0, 1875), 2400 by 320, with the yew island (reserved from pavilions) and
causeways at x = ±785. The spawn `hollow` is the west causeway (785, 1880) looking anti. A builder adding the talk
huts, Aud's yews or the lodges registers hollow features (README "Features") from a module in `places.json`.

## Cast (section 9)

`aud` (Aud Brennan, woodwarden), `femke` (the guest desk; the station desk's `who`), `nkosi` (N. Bellamy, the Din),
`dilys`, `pim`, `goran` (the Change Desk), `yrsa`, `carys` (the Rowanfall cook). Their given names are left out of
`GIVEN` so the generated crowd never shares them.

## Discoveries, customs, items

- DISCOVERIES (section 10), all `sloe-`: needle-beds, drip-trays, gap, far-bank, lake-share, steam-leans,
  chalk-falls, bound, longer-than-tall, old-chalk, decade-tickets, shore-turn, sloe-each, gin-price, water-lifted,
  slide-reach, dancers-drift, grove-light, silent-counts, listeners, talk-huts, record, turned-board, sap-syrup.
  Each names the place a builder should zone (`place`).
- CUSTOMS (journal terms): The hush, A held slate, Lids on hooks, Turning the coat, The aunts, Shore turn, A kept
  line, Night morning, The wanderers' board, Late thanks, Decade tickets, Free wool, The mouthpiece, The Slate, The
  Margin, The talking ride, Guest-right, Callings. Profile customs: `halls`, `guestRight`, `ledger`.
- ITEMS: `sloe-lent-slate`, `sloe-chalk`, `sloe-key`, `sloe-felt-bag`, `sloe-cracked-mouthpiece`,
  `sloe-bore-slate`, `sloe-bronze-bush`, `sloe-mouthpiece`, `sloe-invite-slate`, `sloe-ear-wool`, `sloe-soles`.

## Story flags for the three nights (section 9)

`sloe.bag` (the felt bag taken from the guest desk), `sloe.dilys`, `sloe.aud` (Aud reads the slate), `sloe.listen`
(the listening set piece), `sloe.hornwright`, `sloe.bronze` (the bush from the Pump Hall), `sloe.gap` (was in the
gallery at 06:00), `sloe.mouthpiece` (the new one turned), `sloe.yrsa`, `sloe.bellow` (played on Friday at ten),
`sloe.flat` (the Margin flat), `sloe.slate` (a line on the Long Slate), `sloe.card`, `sloe.breakfast` (the silent
breakfast at Hush). Calendar: Thursday, Friday, Saturday, the fourth morning; band night Friday; the petition closes
Saturday noon.
