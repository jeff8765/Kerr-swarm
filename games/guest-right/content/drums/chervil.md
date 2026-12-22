# Chervil (Herb Row): the regions

*Drum id `chervil`. For the builders of the sixteen-drum Guest-Right. Chervil is already built: Station Ring 2, Candlewick, the Hollow, two dozen landmarks and the three nights stay exactly as they are. This file does one thing: it cuts Chervil's generated city into regions, so that the drum the game began in is a country and not one neighbourhood repeated. It writes only sections 1, 2, 3, 4, 5, 10 and 11 of `content/drums-brief.md`; sections 6 to 9 are the game as built. Canon is `docs/`. Sources are in brackets; every invention is listed in section 11.*

## 1. The drum in a page

- **What is already true and stays true.** An open hall drum on Herb Row, "loud, crowded, fed by people" (open-drums.md). Motto "Nobody eats alone after six." Lamps up 06:30, fading at 23:00. Hollow hours by lottery and in festivals; Margin flats lent to the young (merrow-rows.md, The drums at a glance). A Margin of 3%, 5,940,000 unused shares, 2,673,000 places held by the drum, about 410,000 guests a night on guest-right, an hour at about 6 kWh, about 40% of wallets spent on each other's time (open-drums.md). Sorrel thinks it lovely and a little pleased with itself; Lovage thinks it dim and charming. The player arrives at Station Ring 2 and is lent a flat in Candlewick, as now.
- **What this file adds.** Seven kinds of neighbourhood, and the numbers behind them. The drum's own line says a long table to every block. True, and a visitor who walks a kilometre from Candlewick in any direction should find out what that line leaves out: a block where the long table is a guest attraction its own neighbours queue for, a quarter that spins the lids and never sits down at six, households that cook their own and say so, couples in lent flats eating toast standing up (open-drums.md: "a hall drum has people who eat toast standing up"), painters who voted for the sun, and elders who run the halls and want it known.
- **Three things a visitor gets wrong.**
  1. *That Chervil eats at the hall every night.* On an ordinary evening about one person in four does. On a Thursday about one in three. What nearly everybody does is eat at the hall some evenings and at home the rest.
  2. *That the halls are cooked by cooks.* Each has one paid cook. The rest is volunteers, and in most halls most of them are over seventy (open-drums.md, Marit's eleven, nine over seventy). The halls run on the old and on strangers (merrow-rows.md).
  3. *That everybody voted hall fund.* It won by four points. Nearly half the drum wanted the hour of sun (open-drums.md), and in some quarters the sun won by twenty.

### The famous thing and its numbers

Figures are for the whole drum of 194,060,000. Invented figures are sums from the region shares in section 3 and are marked.

| | How many | Sum and source |
|---|---|---|
| Eat at their block's hall on an ordinary evening | ~48 M, one in four | a hall seats ~400 a sitting and the average block runs ~1.9 sittings: 760 ÷ 3,000 = 25%. Invented |
| On a Thursday | ~65 M, one in three | Thursday is the hall meal (Guest-Right, `drums/README.md` customs); most halls add a sitting. Invented |
| At a hall at least once a week | ~7 in 10 | invented |
| At a hall less than once a month | ~1 in 8, ~24 M | mostly the Small Tables (§3.4). Invented |
| Eat supper alone on a given evening | ~1 in 30 | "possible and unusual" (open-drums.md). Invented |
| Paid hall cooks | ~65,800, one a block | one a hall (open-drums.md); the game's 65,807 blocks |
| Hall volunteers | ~720,000 | ~11 a hall (eating-out.md, Marit's) × 65,807. Invented as an average |
| Volunteers over seventy | ~8 in 10 | Marit's hall is 9 in 11 (open-drums.md). Invented as a drum figure |
| Make the halls' things for a living (lids, crocks, tables, linen, flour boards, carrying) | ~3 M, most in the Lidworks (§3.3) | invented |
| Voted hall fund on Booking Day | 52 in 100 | "by four points" (open-drums.md): 52 to 48 |
| Voted for the hour of sun | 48 in 100 | the same |
| Could not say | the guests, ~410,000, who cannot vote, and the under-eighteens | |
| Doing the washing | most of the drum, most evenings | |

### How many keep each custom

| Custom | Who keeps it | Source |
|---|---|---|
| Guest-right | every block lends; about one person in 470 is a guest on any night, and a guest a block a night on average, ~6 | 410,000 ÷ 194 M; 410,000 ÷ 65,807 = 6.2 (open-drums.md) |
| A child's table and aunts | nearly every child. About one person in seven is a child, with three or four aunts each, so about half of grown Chervil is somebody's aunt at any time | open-drums.md; the half is a sum, ~28 M × 3.5 = 98 M places, held two or three at a time |
| The block court | every block sits weekly; about one resident in ten comes to an ordinary sitting, two in three to one that gives a leave | the court is canon; attendance invented |
| Leave for a third | about one family in seven, up from one in nine at the Count; ~9,000 thirds a year given without room | open-drums.md |
| The Quiet | worlds and messages are off for everyone; about six in ten spend it at a hall, the rest at home | open-drums.md; the six in ten invented |
| The Long Flight | about one resident in fifteen goes up, ~13 M | raft-habitat.md via merrow-rows.md |
| A painted dawn watched from the terraces | a few hundred thousand on a famous painter's morning; most of the drum has never watched one live | invented |
| Visible mending | nearly everyone owns a coat with a shown mend | open-drums.md |
| Gin after six, in the halls only | the law; about a third of grown Chervil drinks a glass in a week | open-drums.md; the third invented |
| Placeless and childless, and proud of it | about one adult in twenty is childless, "more than they were, and prouder" | open-drums.md |

## 2. Look, light and sound

Only what differs by region. Chervil's base look is the existing code's (`src/world/look.js`, `src/city/court.js`, `src/city/lots.js`, `src/places/street_parts.js`) and is kept, unchanged, as **Ringside's** look, which is Candlewick's. Every other region lays its own look over it (section 3 gives each region's palette in full).

| Region | Street lamp | Level (`street.power`, base 15) | Courts | Floors | Walls |
|---|---|---|---|---|---|
| Ringside | 2,850 K (as now) | 15 | as now: overcast-day ceiling, painted by the block's lamp-painters | tile, planks, terrazzo (as now) | plaster, paint, flute (as now) |
| The Sittings | 3,000 K | 14 | an even white overcast, no painting | terrazzo, speckle | paint, plaster |
| The Lidworks | 3,600 K | 18 | bright and plain, 06:00 to 18:00 | deckplate, concrete, tile | block, brushed, panel |
| The Small Tables | 2,700 K | 11 | dimmer, warm; the light comes from the flats' windows on the court | planks, rush | plaster, wood |
| The Lent Decks | 3,400 K | 10 | a court at half the usual level, by vote, for cheapness | speckle, concrete, carpet in the stairs | paint, block |
| Lamplough | 2,900 K, and the court ceilings tinted | 13 | the brightest courts in the drum, re-coloured at dawn and dusk by whoever has the gel drawer | terrazzo, glaze | plaster, paint, mosaic |
| The Aprons | 2,800 K | 19 | warm and bright, for old eyes | carpet, planks | plaster, wood, felt |

- **Sound by region.** Ringside: the hall room tone loudest, ringing arcades, trolleys of luggage on tile, the Ledger's figures turning. Sittings: a court at half past five full of children, then a quiet one at half past seven, laundry drums, chalk. Lidworks: lathes (a soft *brush* and *scissors* family of small sounds), lids stacked (*lids*), a kiln fan, carriers' trolleys, the *bare ringing arcade* reverb; a reel band after the late table. Small Tables: many small sounds behind doors, *pours*, *cups*, a choir of lids at six in different flats, *felt* reverb in the cookhouse. Lent Decks: low, late, a plucked lute through a door, a kettle at midnight, the *room* reverb. Lamplough: very quiet before six in the morning, *chimes* when a court's light is changed, *one flute* at dusk, the *open* reverb in courts. Aprons: a choir in the afternoon, a clock, cast lids (a heavier *lid* sound), the tea dance's small band, *felt* reverb.
- **Dress by region** is in section 3, as `people` overrides.

## 3. Regions

Seven kinds. Shares are of each band's quarters and add to 100 a band. Every kind keeps its courts. People by kind use bands of about 65 M (Low), 100 M (Middle) and 29 M (High), which is Chervil's 194 M cut the way raft-habitat.md cuts a drum.

| Kind | id | Low | Middle | High | People | What it thinks of the halls |
|---|---|---|---|---|---|---|
| Ringside | `ringside` | 20 | 6 | 0 | ~19 M | proud of them, and a little tired of sharing them with the whole Row |
| The Sittings | `sittings` | 26 | 36 | 4 | ~54 M | plainly ordinary: the hall is where you eat on a Tuesday, at the sitting your flat number gives you |
| The Lidworks | `lidworks` | 18 | 8 | 0 | ~20 M | they make the halls' lids, crocks and tables and eat at eleven, standing, before anybody else sits down |
| The Small Tables | `smalltables` | 14 | 14 | 10 | ~26 M | never took to it: every flat has a kitchen and the block's centre is a cookhouse |
| The Lent Decks | `lent` | 22 | 12 | 0 | ~26 M | Thursdays and Booking Day; the rest of the week they are twenty-six and tired |
| Lamplough | `lamplough` | 0 | 22 | 30 | ~31 M | they like the halls and vote against the hall fund every year, for the sun |
| The Aprons | `aprons` | 0 | 2 | 56 | ~18 M | they are the halls: four volunteers in five are over seventy, and the Aprons say so |

*Sum: 19.0 + 54.1 + 19.7 + 26.0 + 26.3 + 30.7 + 18.2 = 194.0 M.*

**Pinned.** Candlewick's quarter, `[0, 0, 3]`, is **Aunts' Court** (canon name), region `ringside`. Its neighbours Ropewalk, Pennyfold, Lindenhall, Saffron Yard, Hassock, Copperdown, Marrowfield and Tessera fall in the same quarter and keep their names. Ringside's look is the present one, so nothing Candlewick or its neighbours show today changes.

**Leans, if the engine takes them** (otherwise shares alone): Ringside ×2 on layers 0 to 6, the decks nearest the station rings, and ×0 above layer 20; the Lidworks ×2 on layers 0 to 4, over the Keel's freight lifts; Lamplough ×1.5 on the top six layers, under the Hollow floor.

### 3.1 Ringside (`ringside`): the postcard

- **Share:** Low 20, Middle 6, High 0. `map: '#c45a36'`. Tags: `ringside`, `guests`, `halls`.
- **Quarters (22):** Aunts' Court (canon; Candlewick's, pinned), Ringside (canon), Ledgerside, Quayhead, Glide End, Platform Rise, Guestgate, Broth Hatch, Counterside, Three Nights, Keyhooks, Spoonleave, Sprigside, Homecoming, Lamp-dawn, Capsule Cross, Gateside, Berths, Long Seat, Draw Board, Pinned Thread, Galley Steps.
- **Who:** the blocks over the station rings and their lifts, the first thing a guest sees and the Chervil of the Row's guidebooks. Families who have held their places for centuries, hall cooks with a ladle in the Herb Row Eating Society's guide (eating-out.md), guest-desk keepers, ring-counter staff, Gate hands, inn keepers, the Quaysides traders. Ordinary to good wallets, more children than average, more wanderers than anywhere: of the drum's ~137,000 arrivals a day (410,000 on three-night stays), about a third are lent a flat in Ringside, ~21 guests a block a night against a drum average of six. *Sum: 137,000 ÷ 3 ÷ 6,300 Ringside blocks ≈ 7 arrivals a block a day, × 3 nights ≈ 21.*
- **The halls:** proud, and tired. Ringside's halls are the famous ones. Day glides bring Sorrelers and Lovage people over to eat at a hall with a name (Sorrelers selling hours here is canon, open-drums.md; coming to eat is invented), so the best-known halls keep a **seat desk** (§5) and a rule: until a quarter past the hour, two seats in five are the block's own. Residents grumble that they cannot get a seat at their own table on a Thursday, and some eat at the noodle bench round the corner and say they prefer it. Nobody here has stopped being proud of it.
- **Streets:** exactly as Candlewick's: warm plaster, teal dados, brick red and ochre, dark wood, brass, festival cloth hung more often than elsewhere, the Ledger repeated on small boards at every lift lobby. Outside doors: luggage straps on hooks, a slate saying how many guests the flat has had this year, a basket of spare lids, a herb pot, a pair of guest slippers. Busy at ten, when the glide cars come in, and at six.
- **Palette:** none of its own. Use the base tables as they are: fronts (`fin`) terracotta plaster `#c45a36` with teal tile dado `#2f6f73`, teal paint `#2f6f73` with dark wood `#5b3a26`, ochre plaster `#d9a441`, navy `#33407a`, cream `#e5d3b0` with brick dado `#8a2f3c`; doors navy, brick red `#a8412b`, teal, olive `#6b7a3a`; shop awnings `#c9552e` on `#f1e6cf`; street beams `#7d3526`, brass `#b8914a`, lamp shades `#2f5146`; lamps 2,850 K at power 15.
- **Centre:** the hall, in all four of its present kinds, with the refectory and the whitewash most common. A Ringside hall has a guidebook ladle in the window more often than not and a "Seated next to someone" plate over the door (merrow-rows.md, "That's the point"). **Court middles:** tables 3, bandstand 2, fountain 2, market 1. **Court:** `plan: { courtHalf: [24, 28], courtBack: [16, 20], decks: [4, 6] }`, the big six-deck courts of the postcard.
- **Mix.** *Shops:* baker, greens, larder, herbs, herbs, noodles, noodles, tea, tea, mender, dyer, flutes, books, second, sleeves, kites, laundry. *Rooms:* `seats` (most blocks), clinic, office, laundry, letters, nursery. *Large:* naming 2, square 2, cradle 1, dimwood 1. *XL:* inn 3, school 2, baths 2, market 2, playhall 1. `xlChance: 0.65`.
- **People:** Chervil's own palettes unchanged, plus the guests, who dress as they came. Shares: `satchel: 0.24` (guests and their bags), `apron: 0.08`, `kerchief: 0.15`.
- **Sound:** the hall room tone loudest, a ringing arcade, trolleys on tile, every accent on Herb Row, the Ledger's figures turning. Music: a small band in the hall most nights; a choir from the terraces on Thursdays (merrow-rows.md).

### 3.2 The Sittings (`sittings`): plainly ordinary

- **Share:** Low 26, Middle 36, High 4. `map: '#8fa889'`. Tags: `sittings`, `ordinary`, `school`.
- **Quarters (22):** Long Table (canon), Second Bell, Halfpast Green, Seven Sharp, Rota Hill, Towel Green, School Steps, Spinball Rise, Tuesday Wash, Clean Plate, Pegline, Two Sittings, Lunchbox, Homework Hill, Bath Night, Stair Nine, Common Cups, Rinsewater, The Yeses, Satchel Cross, Plain Lids, Midweek.
- **Who:** most of Chervil. Households with places, two children and sometimes three, teachers, nurses, clerks of the block office, laundry keepers, cab-core fitters, the drum's assembly-by-lot when it is drawn (open-drums.md). Ordinary wallets, ordinary rents, ages of every kind. The Sittings talk about school, the spinball league, whose turn the Hollow is, the laundry's night price and who is getting leave for a third.
- **The halls:** routine. A Sittings block is too big for one sitting of 400, so the hall runs two: **half past five** for households with children and **half past seven** for everyone else, and your flat's number on the office board says which you are down for (swaps by the board). About four in ten eat at the hall on a weeknight. The table is long, the talk is the same as anywhere, and the cook is somebody's cousin. Nobody here describes it as a custom.
- **The Yeses.** A handful of Sittings quarters are known on the Ledger for giving leave for thirds they have no room for (open-drums.md: ~9,000 a year, "the people who read the Ledger know where those come from"). Their courts are full of prams. Neighbouring quarters' notice boards have opinions about it (section 10).
- **Streets:** Chervil faded by use: the plaster paler, the teal gone sage, the brick gone a softer clay. 3,000 K at power 14. Outside doors: scooters, a pram under a cover, a slate with the week's sitting and the laundry slot, school shoes in pairs, a pot of mint, a spinball in a net.
- **Palette:** walls biscuit plaster `#d9c3a0` and pale stone paint `#e4d8c2`; dados sage tile `#7f9a86`; doors slate blue `#4a5e7a` and clay `#b0684a`; trim cream `#efe6d2`; awnings clay `#b8743f` on cream `#f1e6cf`; sign grounds slate blue `#3c4a5e`, lettering `#f1e6cf`; floors terrazzo `#cbbfa8` and speckle `#bdb4a4`; court field `#cfc3a8`, band `#7f9a86`, rail `#3c4a5e`, ceiling `#f6f2ea` to `#e8eef2`; street beams `#8a5a44`, brass `#a8915a`, shades `#4a5e66`. Lamps 3,000 K, power 14.
- **Centre:** the hall, refectory 3, felts 2, whitewash 1: one unbroken table, two sittings, a rota board for the volunteers beside the pass. **Court middles:** games 3, garden 2, tables 2, fountain 1. **Court:** `plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [3, 5] }`.
- **Mix.** *Shops:* baker, baker, greens, larder, herbs, noodles, tea, mender, tailor, toys, toys, second, crocks, laundry, laundry. *Rooms:* clinic, nursery, office, laundry, toys, choir; worlds and letters on the Middle decks. *Large:* square 2, dimwood 2, cradle 2, naming 1. *XL:* school 4, baths 2, playhall 2, market 1, workshops 1 (Middle). `xlChance: 0.6`.
- **People:** `tops: ['#b8743f', '#7f9a86', '#4a5e7a', '#d9c3a0', '#8a2f3c', '#e0b04a', '#5f7f9a', '#a6866a']`; `apron: 0.1` (the half past five sitting), `satchel: 0.2` (school bags), `kerchief: 0.1`, `patch: 0.4`; `garment: { short: 0.4, long: 0.2, skirt: 0.2, none: 0.2 }`. Children in every colour, aunts in sage cardigans.
- **Sound:** court at half past five loud with children, quiet by eight; laundry drums; chalk on the sitting board; a spinball against a wall. Music: the block choir on Tuesdays, which is not very good and knows it.

### 3.3 The Lidworks (`lidworks`): the back of house

- **Share:** Low 18, Middle 8, High 0. `map: '#b06a3b'`. Tags: `lidworks`, `makers`, `works`.
- **Quarters (22):** Spinners' Reach, Kilnhead, Slipwater, Clayside, Trestle Yard, Linen Lofts, Pass Hill, Carriers' Cut, Freight Rise, Rimmer's End, Dentwell, Glostside, Pugmills, Saggar Cross, Lathe End, Board Cross, Damask Steps, Late Table, Eleven O'Clock, Burnish Steps, Flange Hill, Cooks' School.
- **Who:** the trades that keep 65,807 halls in lids, crocks, tables, benches, cloths and noodle boards, and the carriers who bring the halls' stock up from the Keel each afternoon. Lid spinners and burnishers, potters at the kilns (fired electric, at the night price), table joiners, linen weavers, the people who re-cane hall benches, and the drum's school for hall cooks. Low decks over the Keel's freight lifts. Ordinary wallets and a trade's pride; younger than most of Chervil, many in their thirties; two in three were apprenticed at fifteen.
- **The halls:** they make them and seldom sit at one at six, because six is when a carrier is still on the lifts and a burnisher is finishing the day's dented lids for tomorrow. A Lidworks hall serves at **eleven** (the "eleven o'clock", for people who started at six) and at **half past ten at night** (the "late table", for carriers and for hall cooks coming off service elsewhere). In between it is a canteen with a Mill table. They eat standing at the counter as often as sitting. They know a hall from underneath: "I've spun eleven thousand lids and I couldn't tell you what's under one on a Thursday."
- **Streets:** copper, tin and clay: the street is a workshop's. 3,600 K at power 18, bright for close work. Outside doors: crates of lids with dents chalked round in white, a stack of crock saggars, a trolley chained to a rail, boots, a bench with a cup on it, offcuts of tablecloth sold by weight. Loud from six to six, then suddenly quiet; loud again at half past ten.
- **Palette:** walls block `#a7aaa4` (tin grey) and brushed panel `#c2b8a8`; dados glaze green tile `#4f7f6a`; doors lid copper `#b06a3b` (Chervil's festival colour "Lid Copper", Guest-Right `content/menus.js`) and kiln clay `#9a5f45`; trim `#e2d6c0`; awnings striped copper `#b06a3b` on tin `#d6d2c8`; sign grounds deep glaze `#2f4f44`, lettering copper `#e0a46a`; floors deckplate `#6f6a62` and concrete `#9c968c`; court field `#bdb6a8`, band `#4f7f6a`, rail `#5b4636`, ceiling `#f8f6f0` to `#eef0ea`; street beams `#5b4636`, brass `#b06a3b`, shades `#3e4a44`. Lamps 3,600 K, power 18.
- **Centre:** the hall in a form of its own, the **pass hall**: the long table is shorter (56 m, the minimum) and the front half of the lot is a standing counter along the pass, with hooks for caps. It is the refectory kind, built plain; the dish board lists the eleven o'clock and the late table. **Court middles:** market 3 (an offcut and seconds market, every day), tables 2, games 1. **Court:** `plan: { courtHalf: [20, 22], courtBack: [14, 16], decks: [2, 4] }`, low courts: the open height is spent on the lid floors.
- **Mix.** *Shops:* `standing` 2, noodles, noodles, baker, crocks, crocks, felt, chairs, mender, second, laundry, tea. *Rooms:* clinic, office, laundry, choir, nursery (Low). *Large:* studio 1, square 1, stillroom 1. *XL:* `lidfloor` 2, workshops 3, baths 2 (the kilns come up hot and so do the burnishers), market 2. `xlChance: 0.75`.
- **People:** `tops: ['#b06a3b', '#a7aaa4', '#4f7f6a', '#5b4636', '#d6d2c8', '#2f4f44', '#c9a46a']`; `aprons: ['#5b4636', '#7a5a40', '#3e4a44']`, `apron: 0.45`, `hat: 0.18` (caps), `kerchief: 0.2`, `sash: 0.2`, `patch: 0.5`; `garment: { short: 3, none: 2, long: 1 }`; `hairStyles` weighted to cropped, tied and cap. Copper dust on the cuffs is not a stain here.
- **Sound:** lathes, the soft ring of lids stacked forty high, a kiln fan, trolley wheels on deckplate, the bare ringing arcade. Music: a reel band after the late table, three nights a week, loud.

### 3.4 The Small Tables (`smalltables`): the never-joined

- **Share:** Low 14, Middle 14, High 10. `map: '#5d7fa3'`. Tags: `smalltables`, `against`, `home`.
- **Quarters (22):** Own Doors, Kitchen Hill, Potside, Drawn Curtains, Hob End, Simmering, Saucepan Green, Four Chairs, Homeplate, Supperside, Ladle Home, Stockpot Rise, Family Cross, Window Lamps, The Cookhouses, Doorstep, Lidded Pots, Little Table, Back Kitchens, Six O'Clock, Own Bread, Washing-Up.
- **Who:** households who cook their own and eat it at their own table, often three generations in one place, grandparents doing the stirring. Every wallet; more large flats than average, because a kitchen takes room. When the halls spread through the drum after the Margin was kept, these blocks voted to keep their kitchens and turned the hall's lot into a cookhouse, and they have voted the same way whenever asked since. The last time was thirty-one years ago: 1,840 to 412 in the block that asked.
- **The halls:** against, politely. Their answer to the motto is painted in more than one cookhouse: "Nobody eats alone after six. Nobody eats with strangers either." They are not unfriendly: guest-right holds, and a guest in a Small Tables block is fed at a household's table by a posted rota called **the guest's chair**, where each household on the list sets one more place for a week. They think the halls cook for four hundred and taste of it. They eat at a hall perhaps twice a year, for a naming in another block, and come home saying it was lovely and very loud. On Booking Day they vote for the sun or for a brighter dim wood, never the hall fund. They keep the Quiet better than anyone, at home, with the curtains open.
- **Streets:** domestic and narrow-feeling, though the street is the same width: inner windows on the street lit at supper, each household's door a different colour, curtains, a pot cooling on a sill under a felt cosy. 2,700 K at power 11, so the windows do most of the lighting after six. Outside doors: a boot scraper, a shelf of herbs in pots, an empty pot washed and put out to go back to a neighbour, a child's stool, a slate that says what is cooking and whether there is enough for one more.
- **Palette:** walls linen plaster `#ece4d4` and pale oak wood `#c9a87c`; dados kitchen blue tile `#5d7fa3`; doors in turn kitchen blue `#5d7fa3`, pot green `#6d7f4a`, curtain yellow `#e6c35c`, plum `#7a4a5c`, white `#f2efe8`; trim `#3e3a34`; curtains checked yellow `#e6c35c` and blue `#9ab3cc`; awnings blue `#5d7fa3` on linen `#ece4d4`; sign grounds pot green `#4d5f34`, lettering `#f4ecd8`; floors planks `#b08a5e` and rush `#c8b48a`; court field `#d4c8ae`, band `#5d7fa3`, rail `#3e3a34`, ceiling `#fff2dc` to `#ffe6c0`; street beams `#6d5440`, brass `#b89a5a`, shades `#3e5068`. Lamps 2,700 K, power 11.
- **Centre:** `cookhouse` (§5), not a hall: a long room of household stoves booked by the half hour, a shared wash-up, a Mill table at the far end (the commons, open to anyone), and the guest's chair rota by the door. **Court middles:** garden 3, `tables` 1 (small round ones, four chairs each), fountain 1, games 1. **Court:** `plan: { courtHalf: [20, 22], courtBack: [14, 16], decks: [4, 6] }`: smaller courts, tall, so more flats have a window on one.
- **Mix.** *Shops:* greens, greens, larder, larder, herbs, herbs, baker, crocks, tea, mender, tailor, chairs, toys, second. *Rooms:* clinic, office, laundry, nursery, choir, letters; tea and notes on the High decks. *Large:* dimwood 3, naming 2, square 1, cradle 1 (Low). *XL:* school 3 (Low), baths 2, market 2, garden 2 (High), reading 1. `xlChance: 0.5`.
- **People:** `tops: ['#5d7fa3', '#6d7f4a', '#e6c35c', '#7a4a5c', '#ece4d4', '#9ab3cc', '#b0684a', '#3e3a34']`; `aprons: ['#e6c35c', '#9ab3cc', '#f2efe8']`, `apron: 0.22` (worn out of doors after five), `shawl: 0.14`, `shawlElder: 0.4`, `kerchief: 0.16`, `patch: 0.3`; `garment: { long: 0.3, skirt: 0.28, short: 0.22, none: 0.2 }`. A tea towel over a shoulder counts as dress here.
- **Sound:** many small sounds behind doors: pours, cups, lids in different flats, a hush with talk in it; the cookhouse's room tone, felt reverb. Music: one flute from a window; the choir in the cookhouse after the wash-up on Fridays.

### 3.5 The Lent Decks (`lent`): the unsuited and the resting

- **Share:** Low 22, Middle 12, High 0. `map: '#5f9e8f'`. Tags: `lent`, `young`, `margin`, `late`.
- **Quarters (22):** Count End, Fiveyears, Lentside, The Loans, Boxrooms, Dimside, Spare Keys, Kettle Light, First Rooms, Sofa Hill, Sublets, Lodger's Cross, Refuge Steps, Long Wait, Till-a-Place, Second Key, Paper Lamps, Night Toast, Moving Day, Margin Green, Two Mugs, Lamp Swap.
- **Who:** where the Margin is thickest. The Count of about 340 years ago (open-drums.md) left some quarters with more heirless places than others, the drum took them, and here about one flat in five is still the drum's. In them: couples of twenty-five to thirty on five-year loans, waiting for a place before they have children (open-drums.md, Marry young); placeless couples lent a flat for life, mostly childless, "more than they were, and prouder"; the year's refuge arrivals from dark drums, about 20,000 a year across the drum, in their first flats (open-drums.md, the Margin down 29,000, 20,000 of it refuge); and the quarter of couples still waiting at five years, renting rooms from old couples with room to spare. Few children, many sofas, small wallets spent on time out. The dim decks go "to whoever's left" (open-drums.md), and these are them.
- **The halls:** they go on Thursdays and Booking Day and are glad of them. The rest of the week they are twenty-six, tired from a day's teaching or nursing or cab-core work, and they eat noodles at the bench, toast standing up at the counter, or something the two of them attempted. A Lent hall cooks four nights, Thursday to Sunday; its cook is lent to a Sittings block Monday to Wednesday. Refuge families who came from drums where people eat at home learn the long table here first, a Thursday at a time. The Lent Decks put up with the Quiet rather than keep it: they stay in, play cards and are restless by four.
- **Streets:** dim and cool and lived-in by the young: paper lamps in doorways that the couples hang themselves, couples' names on paper plates over the drum's brass ones, crates of books not yet unpacked. 3,400 K at power 10. Outside doors: two pairs of shoes, a scooter, a crate of empties, a stack of borrowed chairs going back, a slate with "IN" or "OUT" and a drawing.
- **Palette:** walls lent grey paint `#8d8f96` and block `#a3a19a`; dados loan blue `#3e5470`; doors Margin green `#5f9e8f` (the colour of the Margin line on the Ledger, invented), night plum `#4a3550`, sofa mustard `#c9a23a`; trim `#d8d4cc`; paper lamps in doorways `#f2d9a0`, `#e8a07a`, `#a8d0c8`; awnings loan blue `#3e5470` on grey `#cfcbc4`; sign grounds night plum `#3a2a40`, lettering `#efe6d8`; floors speckle `#8f8a84` and concrete `#9a958c`, carpet in the stairs `#5a4a5a`; court field `#a9a69c`, band `#5f9e8f`, rail `#3a2a40`, ceiling `#e8ecf0` to `#d8e2ea`; street beams `#4a4650`, brass `#9a8a62`, shades `#2f3a48`. Lamps 3,400 K, power 10; courts at half the usual level, by vote.
- **Centre:** the hall, felts kind 3, refectory 1: three tables under hung felt instead of one, because a sitting here is small. **Court middles:** games 2 (cards and boards as much as spinball), bandstand 2 (somebody's band, practising), tables 1, garden 1. **Court:** `plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] }`.
- **Mix.** *Shops:* `standing` 2, noodles, noodles, tea, tea, second, second, laundry, laundry, mender, lamps, books, baker. *Rooms:* laundry, office, clinic, worlds, letters, choir. *Large:* studio 2, dimwood 2, stillroom 1, square 1. *XL:* market 3, workshops 2, baths 2, theatre 1 (Middle), playhall 1. `xlChance: 0.55`.
- **People:** `tops: ['#3e5470', '#5f9e8f', '#c9a23a', '#4a3550', '#8d8f96', '#e8a07a', '#2f3a48', '#d8d4cc']`; `apron: 0.03`, `hat: 0.1`, `satchel: 0.22`, `shawl: 0.06`, `patch: 0.45` (mends shown, and new), `dyed: 0.22`; `garment: { short: 0.38, none: 0.32, long: 0.16, skirt: 0.14 }`; `hairStyles` weighted to short, cropped, tied and dyed. Height and builds as the drum's.
- **Sound:** low and late: a plucked lute through a door, a kettle at midnight, two people laughing on a stair, the room reverb. Music: bands practising in the court in the early evening; nobody minds until ten.

### 3.6 Lamplough (`lamplough`): the sun side

- **Share:** Low 0, Middle 22, High 30. `map: '#e3925f'`. Tags: `lamplough`, `painters`, `morning`, `sun`.
- **Quarters (22):** Lamplough (canon), Gelside, Far Bank, Firstlight, Rose Hill, Bruise End, Goldwater, Sunside, Orchard Stair, Graft Hill, Brushcrew, Kite Rise, Sleevewell, Terrace Foot, Dawnwatch, Another Hour, Twenty Minutes, Model Green, Wire Sun, Espalier, Early Rise, Upper Lamps.
- **Who:** the quarters nearest the Hollow, and the people who work it and paint it: lamp-painters and their apprentices, light-studio keepers, lamp-row keepers, orchard and brush crews, Hollow wardens, sleeve-hire and kite-field keepers, gel dyers. Light-painting is the high art of open drums (open-drums.md); about one Lamplough household in twelve has a painter in it, and every block has a waiting list for the light studio. Mixed wallets, spent on light: a bright lamp row is the local vanity. Up at half past four for the dawn and in bed by ten.
- **The halls:** they like them and vote against the hall fund every year. The sun won here 61 to 39 on the Booking Day the drum went hall fund by four points. Their hall is a **morning hall**: the big meal is breakfast at a quarter past nine, after the dawn has been watched and argued over, and supper is a cold plate left under lids at five for whoever wants it. "Nobody eats alone after six" is true here only because everybody is asleep by ten.
- **Streets:** the colours of a dawn, painted on purpose: walls warm through rose to pale gold along a street, ceilings tinted by gel, lamp test boards on the walls. 2,900 K at power 13; the courts are the brightest in the drum, and changed in colour at dawn and dusk. Outside doors: a pair of terrace boots, a folding stool for the back terraces, a gel sample pinned to the door, a rug rolled for the Dawn Stand's queue, a pruning knife in a sheath.
- **Palette:** from Oona's River dawn (three-nights `15-canon.js`, Chervil's palette: `#3d2a3f`, `#8a4f6a`, `#e3925f`, `#fff1d0`). Walls far-bank gold plaster `#f3e2b8`, rose paint `#e4b0a0`, apricot `#e8b48a`; dados bruise tile `#3d2a3f` and mosaic `#8a4f6a`; doors rose `#8a4f6a`, dawn apricot `#e3925f`, bruise `#3d2a3f`; trim `#fff1d0`; awnings apricot `#e3925f` on gold `#fff1d0`; sign grounds bruise `#3d2a3f`, lettering gold `#f6d68a`; floors terrazzo `#e2d2b8` and glaze `#c98a6a`; court field `#e6d6b4`, band `#8a4f6a`, rail `#3d2a3f`, ceiling `#fff1d0` to `#ffd0b0`; street beams `#5a3a48`, brass `#d4a85a`, shades `#4a2f40`. Lamps 2,900 K, power 13.
- **Centre:** the hall, whitewash kind 4, elders' kind 1 (High): the colonnade and the lamp-painted dawn panel over the table, with the morning's painter and title chalked under it. **Court middles:** `modelhollow` 3 (§5), garden 3, fountain 1. **Court:** `plan: { courtHalf: [24, 28], courtBack: [16, 20], decks: [4, 6] }`.
- **Mix.** *Shops:* lamps, lamps, dyer, dyer, kites, sleeves, greens, baker, tea, herbs, books, mender. *Rooms:* clinic, office, laundry, choir, letters; tea and notes on the High decks. *Large:* studio 4, lamprow 3, square 2, stillroom 1. *XL:* garden 3, reading 2, theatre 1 (Middle), baths 1, dancehall 1 (High). `xlChance: 0.6`.
- **People:** `tops: ['#8a4f6a', '#e3925f', '#f3e2b8', '#3d2a3f', '#e4b0a0', '#6b8f4e', '#c9a46a', '#fff1d0']`; `hat: 0.16` (brims, for the terraces), `shawl: 0.18`, `satchel: 0.2` (gel cases), `kerchief: 0.1`, `patch: 0.3`, `dyed: 0.18`; `garment: { long: 0.34, short: 0.26, skirt: 0.2, none: 0.2 }`. Paint and gel stains at the cuffs, a brush behind an ear, orchard crews in bark-brown with a knife pouch.
- **Sound:** very quiet before six; the court's chime when the light is changed; one flute at dusk; the open reverb in the bright courts. Music: a slow many-voiced piece on the mornings a painter's dawn is played.

### 3.7 The Aprons (`aprons`): the old who run the halls

- **Share:** Low 0, Middle 2, High 56. `map: '#2e4a6b'`. Tags: `aprons`, `elders`, `halls`, `high`.
- **Quarters (22):** Apron Hill, Nine Over Seventy, Hundred Board, Cast Lids, The Settles, Early Supper, Monday Breakfast, Shawl End, Aunts' Rise, Namings, Old Hands, Slow Stair, Teatime, Half-g Green, Rota Board, Five Sharp, Darned Elbows, Long Memory, Sit Down, Cab Down, Hemweights, Good Chairs.
- **Who:** the elders of the High decks, at 0.50 to 0.60 g, and the halls' volunteers. *Sum: deck 302, r = 3,000 − 4 × 301 = 1,796 m, 0.60 g; deck 375, r = 1,504 m, 0.50 g.* Most are over eighty; many stood as aunts at dozens of namings. Every afternoon at three about 360,000 of them, sixty-odd a block, take the cabs down to the Low and Middle decks to cook in other blocks' halls, and come back up at nine (Marit's nine over seventy, open-drums.md). Wallets steady, time plentiful, opinions firm.
- **The halls:** they are the halls, and say so. Their own halls are the elders' kind (settles with backs, cast lids heavier than the bowls because light ones ride up at half a g, a clock, the hundred board: Guest-Right, `places/lots_halls*.js`), with supper at **five**, cooked by the aunts in turns beside the paid cook. On Sundays the young come up to eat with them, and are told how it used to be done. And not every elder wants an apron: some quarters keep a **Sit Down club**, elders who volunteered for fifty years and have hung the apron up, and the Apron board and the club's board face each other across more than one court.
- **Streets:** warm, bright, carpeted, slow. Rails at hand height on both sides, settles every forty metres, the Apron board in every lobby (who is cooking where tonight, and which cab). 2,800 K at power 19, for old eyes. Outside doors: a pair of soft shoes, a walking stick in a pot, a folded apron on the step for the cab, a plant that is older than the neighbour, a slate with a namings tally.
- **Palette:** walls apron white plaster `#efeae0` and warm oak wood `#a8794f`; dados aunt blue tile `#2e4a6b`; doors aunt blue `#2e4a6b`, plum `#6a3b4f`, pewter-green `#5a6e5a`; trim `#d8c8a8`; curtains `#c9b48a`; awnings plum `#6a3b4f` on cream `#efe2c6`; sign grounds aunt blue `#2e4a6b`, lettering `#f2e6cc`, accent pewter `#8c8c86`; floors carpet `#7a4a4a` and planks `#9a7450`; court field `#d6c8ac`, band `#2e4a6b`, rail `#3a2a24`, ceiling `#fff4e2` to `#ffe8c8`; street beams `#5a3a2a`, brass `#c4a060`, shades `#2e3e50`; felt hangings plum and blue. Lamps 2,800 K, power 19.
- **Centre:** the hall, elders' kind 5, felts 1. **Court middles:** `settles` 4 (§5), garden 2, bandstand 1. **Court:** `plan: { courtHalf: [20, 24], courtBack: [14, 18], decks: [2, 4] }`: low courts, short walks.
- **Mix.** *Shops:* tea, tea, chairs, chairs, tailor (hem weights), mender, herbs, baker, larder, books, lamps, laundry. *Rooms:* clinic (bone days), choir (elders'), office, laundry, tea, notes. *Large:* lamprow 3, stillroom 2, dimwood 1, square 1. *XL:* garden 3, baths 3, dancehall 2, reading 2. `xlChance: 0.6`.
- **People:** `tops: ['#2e4a6b', '#6a3b4f', '#efeae0', '#5a6e5a', '#c9b48a', '#8c8c86', '#a8794f', '#7a4a4a']`; `aprons: ['#efeae0', '#2e4a6b', '#d8c8a8']`, `apron: 0.38` (worn to the cab), `shawl: 0.3`, `shawlElder: 0.55`, `hat: 0.12`, `patch: 0.5` (every coat a story), `dyed: 0.05`; `garment: { long: 0.42, skirt: 0.22, short: 0.2, none: 0.16 }`; `hairStyles` weighted to bun, short, bald and scarf. Most people met here are over seventy; hems weighted.
- **Sound:** a choir at three, a clock, the heavier lid sound of cast lids, a tea dance's small band on Thursdays, felt reverb. Music: the elders' choir, which is better than the Sittings' and knows that too.

## 4. Names

Per region, in the shapes of `src/content/city.js`. The rules there hold for every list here: each `BLOCK_FIRST` is 23 long and each `BLOCK_WHOLE` 11 (both prime, neither a forbidden length); every `BLOCK_LAST` begins with one of w, f, y, g, c, b, h, s and no `BLOCK_FIRST` ends in one of those letters or in "ck"; nothing made from an animal, nothing that burns, no other drum's name, none of Candlewick's neighbours' names, and nothing copied from Chervil's present lists. `FAMILY` and `GIVEN` stay Chervil's, drum-wide: names are worn from every language and do not cluster by quarter.

**Ringside** keeps every present list unchanged (block names, avenues and streets, the 44 hall dishes, the 54 pride lines), so Candlewick's surroundings read as they do now. It adds:
- `HALL_DISHES` (added): ["the guidebook stew", "The one they wrote up. We have cooked it every Thursday for nineteen years and are allowed to be tired of it."]; ["three-drum dumplings", "Folded three ways, Sorrel's, Dulse's and ours, because a third of the table is from somewhere else."]; ["the guest's broth", "Mill broth and a sprig of whatever the hall cut today, for anybody off the morning glide who has not slept."]; ["hand-pulled ramen", "Broth since Tuesday, noodles pulled at ten. A lid on every bowl, all four hundred."]
- `BLOCK_PRIDE` (added): "Fed 2,140 guests last year, from 61 drums, and asked every one of them where they had slept." · "A ladle in the Herb Row Eating Society's guide 23 years running." · "Two seats in five kept for the block until a quarter past, every night for 40 years." · "1,312 cards home pinned on the inn's board, and none of them ours." · "Its seat desk has not turned away a child in 31 years."

**The Sittings**
- `BLOCK_FIRST`: Pinafore, Mitten, Slipper, Sponge, Bucket, Satchel, Pencil, Crayon, Ruler, Duster, Blanket, Rota, Hamper, Airer, Tumble, Rinse, Lather, Cupboard, Cushion, Doormat, Teacup, Biscuit, Muffin.
- `BLOCK_LAST`: ham, green, by, bury, hill, combe, sted, gate, haven.
- `BLOCK_WHOLE`: Two Sittings, Half Past Five, Seven Sharp, The Rota, Clean Towels, School Run, Washing Up, Plates Back, Wet Floor, Bath Night, The Thursdays.
- `AVENUE_LAST`: Drive, Rise, Terrace, Mall, Broadwalk. `STREET_LAST`: Path, Twitchel, Snicket, Vennel, Drift.
- `STREET_FIRST`: Crayon, Towel, Homework, Spinball, Rota, Sitting, Bath, Lunch, Pram, Scooter, Tuesday, Plate, Ruler, Mop, Clean, Halfpast, Doormat.
- `centreNames`: "{block} Hall", "The {avenue} Hall", "{cook}'s Hall".
- `HALL_DISHES`: ["school-night noodles", "Mild, quick and the same every Tuesday, which is what the half past five sitting wants."]; ["tray bake of greens and vat cheese", "Cut in squares at the pass. The corners go to whoever cleared last week."]; ["rice and three pickles", "The pickles are the block's crocks. The rice is the Mill's, and free."]; ["starch pancakes", "The Mill's starch, fried once at the evening price, under one big lid."]; ["mild curry and flatbread", "Mild at half past five. At half past seven the chilli comes out of the cupboard."]; ["custard and stewed berries", "Pudding on Fridays. Vat egg set on the loop, berries from the larder."]
- `BLOCK_PRIDE`: "Two sittings a night for 96 years, and the half past five has never started late." · "Third in the Low-deck spinball league, four seasons running." · "Its laundry has reunited 11,406 odd socks with their owners." · "Gave leave for 3 thirds this year and had room for 2. We know." · "Its choir has 38 members and has been told it improved, once."

**The Lidworks**
- `BLOCK_FIRST`: Spinner, Burnisher, Swage, Kiln, Slip, Saggar, Pugmill, Trestle, Dowel, Roller, Handle, Hinge, Tinplate, Pewter, Flange, Crimp, Mandrel, Board, Scraper, Linen, Damask, Calico, Glost.
- `BLOCK_LAST`: works, shed, bay, gate, cote, field, wharf, ford, staithe.
- `BLOCK_WHOLE`: The Lid Floor, Forty Thousand Lids, Spun Rim, Pass End, Clay Store, The Long Trestle, Linen Press, Tablewrights, Seconds Shelf, Planished, Turned Feet.
- `AVENUE_LAST`: Haul, Gantry, Ramp, Causeway, Spine. `STREET_LAST`: Bay, Slip, Chute, Dock, Siding.
- `STREET_FIRST`: Spinner, Kiln, Slip, Clay, Trestle, Linen, Carrier, Freight, Dent, Burnish, Saggar, Board, Damask, Rim, Pass, Haul, Glost.
- `centreNames`: "The Pass at {block}", "{block} Pass Hall", "The Eleven O'Clock".
- `HALL_DISHES`: ["the eleven o'clock", "Rice, broth, a mycelium skewer and a pickle, at eleven, for people who started at six."]; ["late-table noodles", "Thick noodles in a broth held since noon, for carriers and cooks off service at half past ten."]; ["standing buns", "Steamed, filled with vat cheese and greens, made to be eaten with one hand."]; ["kiln-night stew", "Held on the loop all night while the kilns fire at the night price. Ready when they are."]; ["offcut pie", "A Mill crust round whatever the larder had too little of. Nobody gets the same slice."]; ["burnisher's rice", "Fried once, for everybody, at the minute the lathes stop."]
- `BLOCK_PRIDE`: "Trued 37,000 lids last year and dented none of them on purpose." · "Its kilns have fired every night but the Quiet for 210 years." · "Its joiners made the Ring 2 hall's table: 124 m, in 31 lengths." · "Carried 6,300 crates up from the Keel this year without a broken crock." · "Its late table has fed hall cooks from 1,100 blocks."

**The Small Tables**
- `BLOCK_FIRST`: Skillet, Griddle, Casserole, Ramekin, Steamer, Wok, Hotpot, Saucepan, Stockpot, Tumbler, Napkin, Dresser, Curtain, Sill, Doorstep, Kitchen, Sideboard, Platter, Spatula, Coddle, Braise, Simnel, Hotplate.
- `BLOCK_LAST`: home, stead, cot, house, garden, sett, bield, holm, worth.
- `BLOCK_WHOLE`: Own Kitchen, Four at Table, Supper at Home, Our Pot, A Pot Each, Home by Six, Six Chairs, Lamp in the Window, The Back Kitchens, Shut Door, Family Plates.
- `AVENUE_LAST`: Terrace, Crescent, Gardens, Green, Mews. `STREET_LAST`: Place, Court, Yard, Steps, Corner.
- `STREET_FIRST`: Pot, Skillet, Napkin, Curtain, Dresser, Supper, Gravy, Hotpot, Sill, Window, Family, Doorstep, Cosy, Stockpot, Simmer, Platter, Saucepan.
- `centreNames`: "{block} Cookhouse", "The Cookhouse", "The {street} Stoves".
- `HALL_DISHES` (what the cookhouse offers today): ["the swap pot", "Four households cooked double tonight. Bring a dish, take a dish, bring it back washed."]; ["a lesson in dumplings", "Flat 4 · 12 is folding at five for anyone who wants to learn. Bring Mill flour and patience."]; ["the stove rota", "Stoves 1 to 12 free from half past four. Stove 7 runs hot. Everybody knows."]; ["the Mill table", "Rice, broth and the Nine at the far end, free, for anyone, as in every block."]; ["slow beans", "On the loop since morning in the corner pot. Ask before you lift the lid: it is somebody's."]; ["the guest's plate", "This week's guest's chair is at flat 6 · 3. They cook mild. Say if you want it hot."]
- `BLOCK_PRIDE`: "Voted 1,840 to 412 to keep its kitchens, and would again." · "Fed 31 guests at the guest's chair this year, at 19 different tables." · "48 stoves in the cookhouse and a waiting list for none of them." · "Three generations under one door in 1 flat in 4." · "Its oldest pot has been in one family 260 years and is still on stove 9."

**The Lent Decks**
- `BLOCK_FIRST`: Sofa, Crate, Boxroom, Promise, Sublet, Lodger, Futon, Ribbon, Banner, Postcard, Spare, Tenant, Blind, Shutter, Corkboard, Gift, Lamplit, Teaspoon, Dimmer, Toaster, Twin, Couple, Inkpot.
- `BLOCK_LAST`: flat, step, berth, span, cove, grove, hope, gap, fast.
- `BLOCK_WHOLE`: Five Years, Till a Place, Spare Keys, Count End, Lent Rooms, First Rooms, Boxes Still, Borrowed Light, Night Kettle, Two Mugs, Second Key.
- `AVENUE_LAST`: Concourse, Esplanade, Mall, Ramble, Strand. `STREET_LAST`: Spur, Loop, Link, Hatchway, Stair.
- `STREET_FIRST`: Sofa, Crate, Promise, Key, Loan, Paper, Futon, Toast, Mug, Lodger, Sublet, Spare, Night, Banner, Postcard, Ribbon, Refuge.
- `centreNames`: "{block} Thursdays", "The Felt Tables", "{cook}'s, Thursday to Sunday".
- `HALL_DISHES`: ["Thursday noodles", "The night everybody comes. Broth since Monday, when the cook was lent to another block."]; ["toast and the Nine", "Hall shut tonight. Toast at the standing counter, a bowl of the Nine, and no remarks."]; ["first-flat curry", "The recipe last year's refuge families brought. We cooked it wrong for months and they were kind."]; ["Sunday fried rice", "Fried once for the whole room, with what the couples brought of their own attempts in the week."]; ["cold sesame noodles", "Cheap, quick, eaten at the felt tables in about four minutes."]; ["soup for two", "A pot for two with one lid, because most of this hall comes in pairs."]
- `BLOCK_PRIDE`: "Lent 38 flats this year; 26 couples moved on to a place of their own." · "Took in 9 refuge families this year. Their names are on the doors, under ours." · "1,600 paper lamps, every one made by whoever hung it." · "Its band has practised in the court for 3 years and will play in public soon." · "Its hall cooks 4 nights a week and is full on all 4."

**Lamplough**
- `BLOCK_FIRST`: Gel, Prism, Filter, Rosewater, Gilt, Lustre, Hue, Tint, Sunline, Daybreak, Orchard, Graft, Espalier, Blossom, Bruise, Rose, Gold, Opal, Halo, Twilight, Lumen, Kelvin, Sconce.
- `BLOCK_LAST`: bank, brae, sward, shaw, crest, wold, glade, howe, bourne.
- `BLOCK_WHOLE`: Far Bank, Twenty Minutes Gold, Another Hour, First Light, Orchard Rows, The Rail, Gel Drawer, Brush Crew, Painted Morning, Bruise and Rose, Sun Side.
- `AVENUE_LAST`: Prospect, Rise, Lookout, Brow, Vista. `STREET_LAST`: Glade, Stair, Light, Steps, Ride.
- `STREET_FIRST`: Gel, Prism, Rose, Gold, Bruise, Orchard, Graft, Sunline, Gilt, Tint, Brush, Pruning, Firstlight, Hue, Opal, Wire, Easel.
- `centreNames`: "The Morning Hall", "{block} Morning Hall", "{cook}'s Breakfasts".
- `HALL_DISHES`: ["dawn porridge", "At a quarter past nine, after the dawn. Preserved berries on top in the morning's colours, roughly."]; ["the painter's breakfast", "Vat eggs, flatbread and green sauce. Whoever painted this morning eats first and is not asked about it until they have."]; ["windfall compote", "The Hollow's bruised fruit that cannot be given, cooked down with Mill sugar. A spoon each."]; ["honeycomb steamed cake", "The Dawn Stand's recipe, traded for a week of our gel drawer."]; ["the five o'clock cold plate", "Under lids on the pass: pickles, cheese, bread, a salad if the racks were kind. Help yourself and go to bed."]; ["tomato toast", "One tomato to eight slices, cut thin enough to see the lamp through."]
- `BLOCK_PRIDE`: "Has painted 14 of the drum's dawns in the last 50 years." · "Voted sun 61 to 39, and is not sorry." · "Its lamp row has 88 beds and a waiting list of 140." · "The model Hollow in its court has rehearsed 2,000 dawns." · "Its brush crew brought in 6.2 tonnes of apples this year."

**The Aprons**
- `BLOCK_FIRST`: Settle, Shawl, Knitwear, Bonnet, Spectacle, Cane, Armchair, Footstool, Lavender, Camphor, Sampler, Crochet, Antimacassar, Locket, Heirloom, Keepsake, Clockface, Pendulum, Aunt, Teatime, Nightcap, Patience, Cribbage.
- `BLOCK_LAST`: grange, barton, height, fell, brow, chase, hope, gables, shiel.
- `BLOCK_WHOLE`: The Hundred Board, Cast Lids, Nine Over Seventy, Early Supper, Five Sharp, The Settles, Old Aprons, Ninety Namings, Mended Twice, Monday Breakfast, Slow Stair.
- `AVENUE_LAST`: Amble, Saunter, Broad, Cloisters, Long Walk. `STREET_LAST`: Rest, Nook, Ease, Snug, Bend.
- `STREET_FIRST`: Apron, Shawl, Settle, Knitwear, Naming, Hundred, Cast, Clock, Lavender, Camphor, Sampler, Crochet, Teatime, Pendulum, Footstool, Aunt, Monday.
- `centreNames`: "The Aunts' Hall", "{cook}'s Table", "{block} Hall".
- `HALL_DISHES`: ["Monday breakfast", "For everyone who turned a hundred this year, and their table. Porridge, soft eggs, and a speech nobody asked for."]; ["soft noodles", "Cooked longer, cut shorter. The old ask for them and the young pretend not to."]; ["the aunts' braise", "Six aunts, six pots, one braise. Each says theirs is the real one."]; ["five o'clock soup", "Cooked by those of us not cooking downstairs tonight. Supper at five."]; ["rice pudding", "Mill rice and vat milk, held on the loop since two, under a cast lid, because at half a g a light one rides up."]; ["congee and the pickle plate", "Congee for the teeth, pickles for the conversation."]
- `BLOCK_PRIDE`: "1,240 aunts, who have stood at 9,800 namings between them." · "Sends 64 volunteers down by cab every afternoon." · "Its oldest volunteer is 109 and still cuts the apples." · "61 names on the hundred board this year." · "Its Sit Down club has 212 members and a waiting list, which they find very funny."

## 5. Lots

### What each region favours of the lots that exist

| Region | Shops leaned on | Rooms | Large | Extra-large | Court middles | Centre |
|---|---|---|---|---|---|---|
| Ringside | herbs, noodles, tea, sleeves, kites | `seats`, letters, nursery | naming, square | inn, school, baths, market | tables, bandstand, fountain | hall (refectory, whitewash) |
| The Sittings | baker, toys, laundry | nursery, toys, choir | square, dimwood, cradle | school, playhall, baths | games, garden, tables | hall (refectory, felts) |
| The Lidworks | `standing`, noodles, crocks, felt, chairs | clinic, office, choir | studio, stillroom | `lidfloor`, workshops, baths | market, tables | the pass hall (refectory, short) |
| The Small Tables | greens, larder, herbs, crocks | letters, nursery | dimwood, naming | school, market, garden | garden, small tables | `cookhouse` |
| The Lent Decks | `standing`, noodles, tea, second, laundry | worlds, letters | studio, dimwood | market, workshops, theatre | games, bandstand | hall (felts) |
| Lamplough | lamps, dyer, kites, sleeves | letters, tea | studio, lamprow | garden, reading, theatre | `modelhollow`, garden | the morning hall (whitewash) |
| The Aprons | tea, chairs, tailor | clinic, tea, notes | lamprow, stillroom | garden, baths, dancehall | `settles`, garden | hall (elders') |

### Six new kinds

**1. The cookhouse** (`centre.cookhouse`)
- **Size and where:** the centre lot, 56 to 84 m by 13.5 m, on the court's front side. Every Small Tables block, in place of the hall. Nowhere else.
- **What it is for:** households cook their own suppers on stoves booked by the half hour and carry them home under lids. The Mill table, which is the commons, stands at its far end and is free to anyone, as in every block. Guests are fed through the guest's chair.
- **Layout:** bays of 6 m along the back wall, each with two hotplates on a tiled counter at 0.9 m, a hood lamp and a rail of household pot hooks with name tags. A 3 m aisle. Along the court side, a wash-up trough the length of the room with drying racks over it. At the near end, by the door: the stove rota, the guest's chair board, and the swap shelf, pots cooling under felt cosies. At the far end, the Mill table and three small round tables with four chairs each. Ceiling 3.2 m, felt baffles every second bay.
- **People:** six to fourteen cooks at the stoves from 16:30 to 19:00, a grandparent at stove 9 directing, children doing homework at the round tables, one person washing up and singing. Empty but for the Mill table after eight.
- **To do and read:**
  - The rota: "STOVES BY THE HALF HOUR · Write your flat. Rub it out when you are done. Stove 7 runs hot."
  - The guest's chair: "THE GUEST'S CHAIR · This week: flat 6 · 3. They will set a place for you. You need only knock."
  - The swap shelf: "Take a pot, leave a pot. Bring it back washed. Name on the lid, not on the pot."
  - The vote board: "HALL OR KITCHENS · Last asked 31 years ago · Kitchens 1,840 · Hall 412 · Anyone may ask again at any sitting."
  - Lift a cosy: "Felt, double-walled, the household's colour. A pot carried home bare is cold before the stair."
  - The Mill table: a free bowl of broth and rice, and the Nine.
- **Varies:** 24 to 48 stoves; tile in the region's palette; how many pots are on the swap shelf; whose turn the guest's chair is.
- **Sum:** heliox pulls heat from food about four times faster than air (brief.md). A 100 m walk home at 1.3 m/s takes 77 s, which costs a bare pot as much heat as 77 × 4 = 308 s, about five minutes, would in air. Hence the cosies. A hotplate at 1.5 kW for half an hour is 0.75 kWh from the household's own meter; holding a pot on the 65 °C loop is free (brief.md).
- **Room tone:** `hall`, low; felt reverb; lids, pours, a tap.

**2. The lid floor** (`special.lidfloor`)
- **Size and where:** extra-large, 36 to 58 m by 32 to 36 m, 7 m tall inside. The Lidworks, weight 4 (about one block in six there). Nowhere else.
- **What it is for:** truing the drum's dented hall lids. Halls send their dents here in crates once a week, about sixty blocks to a floor, and get them back true. A new lid is spun only when a hall returns the metal of a lost one.
- **Layout:** along one long wall, a plinth 0.4 m high carrying eight to sixteen spinning lathes. Down the middle, two rows of burnishing benches. Across the back wall, racks of crates labelled by block, the left half "IN · DENTED", the right half "OUT · TRUE". By the door, a gauge table with brass rings for each size of lid, and the tally board. A gallery at 4 m holds discs of metal stacked by weight.
- **People:** spinners at the lathes, burnishers at the benches, a tallier with chalk, two carriers loading a trolley, an apprentice sorting by number.
- **To do and read:**
  - Watch a lid trued: "The spinner sets it on the chuck, runs the roller over the dent twice, and hands it back true. Six minutes. She does not look up."
  - The tally: "THIS WEEK · in 712 · trued 704 · melted and respun 8 · new 0."
  - The prices: "TRUED 0.60 · NEW 8.75 · We would rather true it."
  - The lost-lid board: crates of lids that came back to the wrong block, and one line chalked at the bottom: "No. 211, the Ring 2 hall: still not here."
  - The gauge rings: "BOWL · LADLE POT · STOCKPOT · THE ONE FOR THE LONG PIE."
- **Varies:** the number of lathes; copper or tin by seed; which blocks' crates are on the racks.
- **Sum:** new mass costs about 25 kWh a kilogram (brief.md), so a 0.35 kg lid new is 0.35 × 25 = 8.75 kWh. Truing it is six minutes of a spinner's hour at 6 kWh, 0.60 kWh: about fifteen times cheaper (8.75 ÷ 0.60 = 14.6). The drum keeps about 406 lids for every 400 seats (a present pride line), 406 × 65,807 ≈ 26.7 M hall lids.
- **Room tone:** `shop`, with the bare ringing arcade reverb; brushes, lids, a lathe's whirr.

**3. The standing counter** (`shop.standing`)
- **Size and where:** a shop, 8 to 10 m of front. The Lent Decks and the Lidworks, two to a block; one in a Sittings block in eight.
- **What it is for:** eating on your feet. Toast, broth, a bowl of noodles, the Nine; open 06:00 to 01:00. Couples between shifts, carriers, anybody whose hall is shut tonight.
- **Layout:** a counter down the length of the shop at 1.1 m, a brass foot rail, coat hooks underneath, no stools. Behind it, a grill, a broth urn on the loop, a board of four things.
- **People:** two to six standing, one keeper, usually somebody reading.
- **To do and read:** the board ("TOAST 0.04 · TOAST AND VAT BUTTER 0.08 · BROTH 0.10 · THE NINE, FREE"); the notice ("NO STOOLS. THAT IS THE POINT."); the tally ("TOAST TODAY: 412"); buy toast and eat it standing.
- **Varies:** the name ("Upright", "Elbows", "Two Minutes", "On Your Feet", "The Rail", "Toast Standing"), the tally, the fourth item.
- **Room tone:** `shop`; the grill, cups, a chair-less quiet.

**4. The seat desk** (`room.seats`)
- **Size and where:** a block room, 9 to 12 m by 9.5 m, next to the hall. Most Ringside blocks.
- **What it is for:** a famous hall has more people who want a seat than seats. The desk keeps the hall's 400 seats on a peg board: 160 for the block till a quarter past, then whoever is waiting; guests on guest-right free; visitors from other drums at the guide's price.
- **Layout:** a counter across the room with the peg board behind it, 400 pegs in the shape of the table, red for the block, green for guests, white for visitors; a bench along the side wall for the queue; a complaint book on a chain.
- **People:** a keeper, often an aunt; a short queue of guests with bags and Sorrelers with a guidebook.
- **To do and read:**
  - The board: "TONIGHT · 400 SEATS · 160 kept for the block till 19:15 · guests 40 · visitors 200 · You will be seated next to someone."
  - The rule: "Guests on guest-right: free. Visitors from other drums: 2.7, as in the guide. Children: no price."
  - The complaint book: "Third Thursday running I ate at the noodle bench. A neighbour." Under it: "Come at five. We know you."
  - Take a chit: a green peg is moved, and you are given a seat number.
- **Sum:** about 21 guests a Ringside block a night (§3.1), so a famous hall's 40 green pegs are its own guests and a neighbour's.
- **Room tone:** room; the hall's noise through the wall.

**5. The model Hollow** (`modelhollow`, a court middle)
- **Where:** Lamplough courts, weight 3; one in forty Ringside courts.
- **What it is:** the Hollow at one to five hundred, where the block's painters rehearse dawns. The Hollow is 9.4 km round and 3.75 km long (drums-brief.md), so the model is 18.8 m round, a half-cylinder 6 m across and 7.5 m long cut open on the near side, set on a plinth 0.9 m high. A wire sunline runs down its axis between two posts. Inside: a glazed lake, orchards in blossom, lawns, the end walls' terraces. Footprint about 8 by 7 m, clear of the walkway rings.
- **People:** a painter and an apprentice at a desk of dimmers, children on the plinth's step, an elder with a stool.
- **To do and read:**
  - The plate: "ONE TO FIVE HUNDRED · The far bank is six metres over the near one, as it is three kilometres."
  - Press the brass button: this morning's dawn runs on the model in three minutes, bruise to rose to gold.
  - The rota: "MODEL · 05:00 to 06:00 painters by turn · after school: anyone, gently · after dusk: nobody."
  - The slate: "Say what you saw." Underneath, another hand: "And when."
- **Varies:** which dawn is loaded; the lake's glaze; the names on the rota.
- **Sum:** the wire lamp is 60 W, so a three-hour dawn rehearsed at full length is 0.06 × 3 = 0.18 kWh, and the three-minute run 0.003 kWh. Colour and timing barely cost (open-drums.md).
- **Sound:** court; a chime when the light changes.

**6. The settles** (`settles`, a court middle)
- **Where:** the Aprons' courts, weight 4; one Sittings court in twenty on the High decks.
- **What it is:** four high-backed settles, each 2.4 m long with a back 1.6 m tall, set square round a warm slab of tile 3 m by 3 m laid over the baths' return pipe. A tea urn on a stand, a basket of rugs, a rack for sticks, and the Apron board on a post.
- **People:** six to twelve elders sitting, an urn keeper; at 14:45, aprons on, the volunteers waiting for the cab down.
- **To do and read:**
  - Sit: "Warm underfoot, and the back is high enough to lean your head on. Nobody here gets up quickly."
  - The Apron board: "TONIGHT DOWNSTAIRS · Okoro to deck 44 · the Achebe sisters to deck 61 · Tavares to deck 19 · cab at 15:05 from core B."
  - The Sit Down club's board, facing it: "SIT DOWN CLUB · members 212 · aprons hung up 212 · aprons regretted 0."
  - The slab's plate: "WARMED BY THE BATHS' WATER ON ITS WAY BACK · in at 65 · here at 40."
  - Tea from the urn, free.
- **Sum:** at deck 350, r = 3,000 − 4 × 349 = 1,604 m, 0.53 g, so rising from a settle takes about half the effort it does at the rim. The seats are still built 5 cm higher than a Low-deck bench, because knees are knees at any weight.
- **Sound:** court, with felt; cups, a clock, talk.

## 10. Things said and things found

Twelve overheard lines and six notices for each region. Each line is tagged *(place · hour · who)*; the region's id is the heading's, for chatter's `where: [...]`. These replace the eight notices and six lines section 3 would otherwise carry. Chervil's present chatter, notices, discoveries and customs stay as they are and are heard everywhere; these are laid over them in their regions.

### Ringside (`ringside`)
- *(platform · morning · anyone)* "Where have you slept?" / "On the glide, mostly." / "Then you've not eaten either. Come on."
- *(street · evening · anyone)* "Is that the Thursday queue already?" / "It's Wednesday." / "Then who are all these people?"
- *(hall · evening · elders)* "Forty years I've had this seat. Tonight a man from Lovage is in it, writing about it."
- *(lobby · morning · anyone)* "Six guests on our deck this week. One of them mended the stair rail. I'd keep that one."
- *(street · midday · children)* "She's from Dulse. You can tell, she's counting the noodles."
- *(court · evening · anyone)* "We're in the guide again." / "Oh no."
- *(inn · night · anyone)* "Card home's written. Now there's nothing to do but sleep, and I can't."
- *(noodle bench · evening · anyone)* "I eat here on Thursdays. My own hall's full of people who've read about it."
- *(street · morning · anyone)* "The Gate held a crate of Tansy berries for an hour. The whole lane went quiet waiting."
- *(laundry · night · anyone)* "Guest sheets, guest sheets, guest sheets, our sheets. That's the week."
- *(school · midday · children)* "We had a girl from Kittiwake in class. She threw the spinball and it went where she meant."
- *(lobby · evening · elders)* "Two hundred years my family's had this flat. Every year somebody asks if it's a guest flat, and every year I say yes, come in."

Notices:
- "GUESTS TONIGHT, THIS BLOCK: 23 · Sorrel 6 · Lovage 4 · Tansy 3 · Dulse 2 · Kittiwake 2 · others 6 · wanderers among them 9 · asked where they slept 23"
- "To the visitors queueing on the stair: the stair is also how we get home. Queue on the left, please. Deck 18."
- "Spare guest slippers, 40 pairs, washed, in the laundry. The odd ones are from people who went home in one."
- "PETITION: keep three seats in five for the block on Thursdays, not two. For 611. Against 402." Under it: "Against, because we were guests once. The 402."
- "Found on the glide platform: one wing-sleeve, Kittiwake cut, left arm. At the desk with a label."
- "THIS BLOCK, THIS YEAR · born 31 · died 29 · guests 2,140 · wanderers home 12 · lids lost 3"

### The Sittings (`sittings`)
- *(lobby · evening · anyone)* "Which sitting are we?" / "Half past five. We've got the children." / "We haven't had the children for six years." / "Nobody's told the board."
- *(laundry · night · anyone)* "The night price starts at eleven, and so does the queue."
- *(school · midday · children)* "Her mum got leave for a third." / "That's five in our class with three now."
- *(court · morning · anyone)* "The Yeses gave four leaves again with room for two. It'll be on the Ledger by Booking Day for everyone to read."
- *(street · evening · anyone)* "Spinball Thursday, us against Halfpast Green. We lost by one last time, and the floor was fair."
- *(hall · evening · anyone)* "What is it tonight?" / "Tuesday." / "I meant the dish." / "So did I."
- *(stair · morning · children)* "Race you to deck nine." / "You always take the anti side." / "Then you take it."
- *(clinic · midday · anyone)* "Bone day for the sevens. Bring the card and the child, in that order."
- *(court · evening · elders)* "The choir's improving." / "Who told you that?" / "The choir."
- *(office · morning · anyone)* "Can I swap to half past seven?" / "Bring me someone who wants half past five." / "Nobody wants half past five." / "Then no."
- *(laundry · evening · anyone)* "My sock's been in the odd basket since Knotnight. I've decided it's happy there."
- *(lobby · evening · anyone)* "Hollow turn's ours on the ninth." / "Lake?" / "Lawns." / "Lawns is fine."

Notices:
- "SITTINGS · decks 40 to 42 · half past five: flats 1 to 60 · half past seven: flats 61 to 118 · swaps at the office · no swapping a swap"
- "LOW-DECK SPINBALL, after nine weeks · Seven Sharp 14 · Halfpast Green 12 · Rota Hill 12 · us 11 · Towel Green 3 (they know)"
- "Lost: one school shoe, left foot, laces knotted twice. The other one is very sad."
- "To the Yeses, from Halfpast Green's court: four leaves with room for two. We would like our share of the Hollow draw back." Under it: "Come and hold one of the babies and say that."
- "Laundry: machine 3 is mended. Machine 4 is not. Machine 4 has never been mended. Machine 4 is a shelf now."
- "Choir, Tuesdays at 19:00, after the second sitting. 38 members. Altos wanted. Altos would be lovely."

### The Lidworks (`lidworks`)
- *(lid floor · morning · anyone)* "Seven hundred and twelve in this week. Somebody in Ring Four sits on theirs."
- *(street · midday · anyone)* "Eleven o'clock's on." / "It's ten to." / "It's on in my stomach."
- *(standing counter · night · anyone)* "Off at half ten, late table, bed by midnight, kilns by six. Don't tell me about long tables."
- *(workshop · morning · anyone)* "Thirty-one lengths in that table. The joint at nineteen is mine, and nobody at the Ring 2 hall knows it."
- *(court · evening · anyone)* "Reel band tonight?" / "Tuesday, Thursday, Saturday." / "It's Thursday." / "Then you know."
- *(workshop · night · anyone)* "Night price from one. Load the saggars at half twelve and go and sleep in the chair."
- *(lid floor · midday · anyone)* "Number 211 again. Every apprentice asks. It's the Ring 2 hall's, and it's never coming back."
- *(street · morning · anyone)* "Carriers up at three, halls by four, back down at six. I've never once sat at a hall at six. I've carried the soup to nine hundred of them."
- *(baths · evening · anyone)* "Burnisher's elbow. Ten minutes in the hot pool and it's an ordinary elbow again."
- *(cooks' school · midday · anyone)* "Thirty seconds a side. Lid on. Don't wait for it to look done: it finishes under the lid."
- *(court · night · children)* "My aunt makes the lids." / "Which ones?" / "Nearly all of them."
- *(standing counter · morning · anyone)* "Toast." / "Toast." / "Same as yesterday." / "Same as always."

Notices:
- "LID FLOOR · this week · in 712 · trued 704 · melted and respun 8 · new 0 · No. 211 still not here"
- "Kiln rota: firing at the night price, 01:00 to 05:00. Open a kiln to look, and you fire the next one."
- "LATE TABLE at half past ten. Hall cooks off service eat free. Carriers eat free. Everyone else 0.40, and bring your own lid."
- "Offcut market in the court, daily: tablecloth by weight 0.6 a kilo · bench slats 0.2 · lids past saving 0.05, for planters"
- "To whoever leaves a trolley across the street at six: the carriers know your name. The carriers know everyone's name."
- "Apprentices wanted, fifteen and over: spinning, burnishing, joinery, the kilns. Six years. You will be good at it by the fifth."

### The Small Tables (`smalltables`)
- *(cookhouse · evening · anyone)* "Stove seven's free." / "Nobody wants stove seven." / "I do. I like it hot."
- *(street · evening · elders)* "Hall drum, they call us. I've eaten in a hall four times in eighty years, and two of those were namings."
- *(cookhouse · evening · children)* "Can I lift the lid?" / "Whose pot is it?" / "Ours." / "Then yes."
- *(lobby · morning · anyone)* "We've got the guest's chair this week. I'm doing the beans. Everybody likes the beans."
- *(court · evening · anyone)* "Smells like the Okafors are doing the red one." / "They do that on Fridays." / "It's not Friday." / "Then something's happened."
- *(street · night · anyone)* "Window lamps all down the street. You can tell who's eating what by the steam on the glass."
- *(cookhouse · midday · elders)* "My mother's pot, and her mother's. It lives on stove nine. You put it back on nine when you're done."
- *(school · midday · children)* "We had hall dinner on the school trip. It was so loud. I liked it. Don't tell Gran."
- *(cookhouse · evening · anyone)* "Swap pot: I left lentils, I took dumplings. Good night."
- *(street · morning · anyone)* "Booking Day I'm voting sun again. Somebody in this family has to be consistent."
- *(lobby · evening · anyone)* "Nobody eats alone after six." / "Nobody eats with strangers either." / "You say that every time." / "It's on the wall."
- *(court · evening · elders)* "The Quiet's the best day of the year here. No worlds, everyone home, curtains open."

Notices:
- "THE GUEST'S CHAIR · this week flat 6 · 3 · next week flat 9 · 14 · the week after: free. Sign at the cookhouse."
- "HALL OR KITCHENS · last asked 31 years ago · Kitchens 1,840 · Hall 412 · Anyone may ask again. Nobody has."
- "Found on the swap shelf: a blue pot, no name, very good soup in it. Owner please claim the pot. The soup is gone."
- "Stove 7 has been looked at. It runs hot. That is how it runs. Please stop writing it on the rota."
- "Felt cosies remade at the tailor, 0.3 each, in your household's colour. Three weeks' wait before Knotnight."
- "BOOKING DAY, this block · Sun 71 · Hall fund 29. The twenty-nine are welcome at the cookhouse all the same."

### The Lent Decks (`lent`)
- *(standing counter · night · anyone)* "Toast again." / "We're saving ourselves for Thursday."
- *(stair · evening · anyone)* "Four years and three months on the loan." / "And a place?" / "His grandmother says she's very well, thank you, and she means it."
- *(court · evening · anyone)* "Band practice till ten. After ten we're a quiet band."
- *(laundry · night · anyone)* "We've two of everything and one of the other thing, and I can't remember which was mine."
- *(hall · evening · anyone)* "Thursday, the one night it's full. The cook's back from the Sittings and you can tell she missed us."
- *(lobby · morning · anyone)* "New family at 22 · 7, from a drum that went dark. Their boy's nine and has never seen a spinball." / "He will by Friday."
- *(street · night · anyone)* "The Quiet tomorrow. No worlds." / "Cards, then." / "You cheat at cards." / "I cheat at worlds too."
- *(office · morning · anyone)* "Loan ends after Knotnight. We've a room with an old couple on deck 60. She's already told us the rules."
- *(court · evening · anyone)* "Placeless, and staying placeless. A flat for life, forty plants, no regrets."
- *(street · evening · anyone)* "Paper lamp for the door. Made it myself. It's crooked." / "They're all crooked. That's how you know they're ours."
- *(standing counter · morning · anyone)* "Night shift at the clinic, then here, then bed. I've eaten toast at this counter four hundred times."
- *(court · night · anyone)* "Next year we might have a place." / "You said that last year." / "I was right last year too. I was early."

Notices:
- "MARGIN FLATS, this block, this year · lent 38 · loans ended 35 · to a place 26 · renting rooms 7 · swapped to another drum 2 · lent for life 4"
- "Hall: Thursday to Sunday. Monday to Wednesday our cook is lent to Rota Hill, who give her back fed. The Mill table never shuts."
- "Welcome to the Bakshi family at 22 · 7, in by refuge on Tuesday. They need chairs, a kettle and somebody to explain spinball."
- "Band practice in the court till 22:00. Complaints to the drummer, who is also the complaints officer."
- "Room on deck 60 for a couple whose loan has ended. 0.9 a day. Lids on, shoes off, and tell me about your day."
- "Lost: our second key, on a green ribbon. Also our first key, also on a green ribbon. We are on the stair."

### Lamplough (`lamplough`)
- *(terrace · morning · anyone)* "Whose dawn is it?" / "A first-timer from Rose Hill." / "Then be kind about the middle."
- *(hall · morning · anyone)* "Breakfast at a quarter past nine, after the dawn. The only meal anybody here is awake for."
- *(court · morning · children)* "Can I press the button?" / "Gently. It's this morning's."
- *(studio · midday · anyone)* "Two kays left on the rota for the month and six painters wanting them."
- *(street · evening · elders)* "In bed by ten, up at half four. My grandchildren in the Lent Decks think I'm a rumour."
- *(street · midday · anyone)* "Windfalls to the morning hall. Good ones to the lake pavilion. Bruised ones to the compote."
- *(lobby · evening · anyone)* "Sun again, sixty-one to thirty-nine. The drum went hall fund. We'll ask again next year. We always do."
- *(lamp row · evening · anyone)* "Two kays a day for four square metres, and the best two kays I spend."
- *(court · evening · anyone)* "Who's got the gel drawer tonight?" / "The Mensah twins." / "Then it'll be green."
- *(street · morning · anyone)* "Brush crew at seven. Bring a hat: the terraces glare by ten."
- *(dyer · midday · anyone)* "This year's festival colour is whatever she paints, and nobody knows yet. We're dyeing everything bruise to be safe."
- *(court · night · elders)* "I painted one dawn, forty years ago. They still call it mine when they run it on the model."

Notices:
- "DAWNS FROM THESE TERRACES · 4th Rose Hill (a first dawn) · 11th Gelside · 19th Far Bank · Booking Day: the drum's painter, as announced"
- "BOOKING DAY · this quarter: Sun 61 · Hall fund 39 · the drum: Hall fund 52 · Sun 48 · next year: the same question, we hope"
- "Lamp row: 88 beds, waiting list 140, two kays a day each. A bed falls free about once a month. Be patient, or be old."
- "Quiet before six, please. Painters are walking to the terraces, and some of them are composing."
- "Gel drawer out to the Mensah twins till Thursday. If the court is green, that is why."
- "Cold plate on the pass from five. Take what you want, put the lid back, go to bed."

### The Aprons (`aprons`)
- *(lobby · midday · elders)* "Cab at five past three. Apron, ladle, my own knife." / "Forty years you've cooked down there." / "Forty-three."
- *(court · evening · elders)* "I joined the Sit Down club. I sit down. It's marvellous."
- *(hall · evening · elders)* "Supper at five. On Sundays the young come up and tell us we've changed it."
- *(tea dance · evening · elders)* "Count four for the lift and three for the landing. At half a g you've time to think in the air."
- *(clinic · morning · elders)* "They weigh me sitting down. I weighed less the day I came up, and I hadn't lost a gram."
- *(settles · midday · elders)* "Ninety-one namings I've stood at." / "Ninety-two. You've forgotten the Okoro twins." / "Twins are one naming." / "They are not."
- *(street · evening · anyone)* "Downstairs they think the halls run themselves. They run on us and a cab."
- *(court · morning · elders)* "Three new names on the hundred board this week. Monday breakfast will be crowded."
- *(choir · midday · elders)* "Elders' choir at three. Better than the Sittings' choir." / "Everyone is better than the Sittings' choir."
- *(lobby · evening · elders)* "My grandson asked what I do all day. I told him I cook for four hundred people he'll never meet."
- *(stair · evening · elders)* "Twelve decks of slow stair, once a week, to prove I can."
- *(settles · night · elders)* "This shawl's on its third owner. The mend at the shoulder is my aunt's. The one at the cuff will be somebody's I'll never meet."

Notices:
- "TONIGHT DOWNSTAIRS · 64 of us · cabs from core B at 15:05, 15:10 and 15:15 · back from 21:00 · aprons washed by morning"
- "SIT DOWN CLUB · members 212 · aprons hung up 212 · aprons regretted 0 · meetings whenever, sitting down"
- "From the Apron board to the Sit Down club: we miss you at the pass, and the deck 61 hall still asks after your pickles."
- "HUNDRED BOARD · new this week: Faisal Wu, Birte Eklund, Joaquina Santos · Monday breakfast: soft eggs, a speech, no singing (we tried)"
- "Bone days: the Tuesday cab goes down to deck 20 at nine, for a morning near full weight. Bring a book: the weighing is quick and the talk is not."
- "NAMINGS ON THESE DECKS THIS MONTH · 3 · aunts standing 14 · aunts over ninety 11 · gifts remade at the chair shop 2"

## 11. Canon ledger

### Taken from docs/
- Chervil as an open hall drum, "loud, crowded, fed by people"; the Margin of 3% (5,940,000 shares, 2,673,000 places held by the drum); ~410,000 guests; the hour at ~6 kWh and ~40% of wallets spent on time; one long table a block with a paid cook and volunteers; eating alone "possible and unusual"; gin only in the halls after six (open-drums.md).
- Margin flats lent to couples at about twenty-five for five years or until a place, ~1 M on loan; the draw for terraces and the Hollow's edge and "the dim decks to whoever's left"; a quarter still waiting at five years, renting rooms from old couples; placeless couples lent flats for life; the childless "more than they were, and prouder" (open-drums.md).
- The Count about 340 years ago and the old Count board; the Margin down 29,000 on the year, 20,000 of it refuge (open-drums.md).
- Third-child leave by the block court; the Ledger's third-child line from one family in nine to one in seven; ~9,000 thirds a year given without room, "and the people who read the Ledger know where those come from" (open-drums.md).
- The hall fund winning its Booking Day question by four points against an extra hour of sun (open-drums.md).
- Tables and aunts; one person in seven a child; the block court weekly; the Quiet; the Long Flight; light-painting as the open drums' high art, colour and timing costing almost nothing; visible mending (open-drums.md).
- "A hall drum has people who eat toast standing up" (open-drums.md, Kinds of open drum).
- Marit's hall: four hundred seats, one paid cook and eleven volunteers, nine over seventy; the Herb Row Eating Society's guide and its ladle; 2.7 kWh, free on guest-right (eating-out.md). Sorrelers selling their hours in Chervil (open-drums.md).
- The motto, the lamp hours, the Hollow and High-deck rules, what the Row says, and the neighbourhood names Long Table, Aunts' Court, Lamplough and Ringside, and the streets Hall Street and the Ledger Arcade (merrow-rows.md, The drums at a glance). Aunts' Court as the Ring 2 hall's court (merrow-rows.md, The Ring 2 hall).
- "A drum is a country" and its list of whom a famous thing leaves out (merrow-rows.md).
- Deck weights and radii, the 65 °C loop, heliox and lids, ~25 kWh a kilogram of new mass (brief.md, from docs).

### Taken from earlier games
- Oona's River dawn palette, `#3d2a3f`, `#8a4f6a`, `#e3925f`, `#fff1d0`, used for Lamplough (three-nights `src/15-canon.js`).
- From Guest-Right itself (not canon, `content/not-canon.md`): Candlewick and its neighbours; the 65,807 blocks; every present word list, kept whole for Ringside; the hall kinds (refectory, whitewash, felts, elders'); cast lids at half a g and the hundred board with its Monday breakfast; the 406 lids for 400 seats; lid no. 211 lost at the Ring 2 hall; the Tuesday bone-day cab; the laundry's night price; "Lid Copper" as a festival colour; the baths' pipe plates, in at 65 and out at 40; the lamp row at about two kays a day; Thursday as the hall meal (`src/drums/README.md`, customs).

### Every invention
- The seven region kinds, their ids, shares by band, people by kind, map tints, tags and leans.
- All 154 quarter names except the four canon ones.
- Every region palette, lamp temperature and level, court plan, mix and dress override.
- The hall figures: one in four on an ordinary evening, one in three on a Thursday, seven in ten weekly, one in eight less than monthly, one supper in thirty eaten alone, ~1.9 sittings a block, ~720,000 volunteers, eight in ten of them over seventy.
- The custom figures: about half of grown Chervil somebody's aunt (a sum); one in ten at a court sitting and two in three at a leave; six in ten spending the Quiet at a hall; a third drinking gin in a week.
- Ringside: day visitors from other drums coming to eat at named halls; a third of guests lodged there, ~21 a block; the seat desk; two seats in five kept for the block till a quarter past; the petition 611 to 402.
- The Sittings: two sittings, half past five and half past seven, by flat number; the Yeses as named quarters.
- The Lidworks: the hall trades as a region; the eleven o'clock and the late table; the pass hall; the cooks' school; carriers bringing stock up each afternoon; the Ring 2 hall's table made there in 31 lengths; the lid floor and its prices (sums from canon rates).
- The Small Tables: blocks that kept their kitchens; the cookhouse; the guest's chair; the vote 1,840 to 412, thirty-one years ago; "Nobody eats alone after six. Nobody eats with strangers either."
- The Lent Decks: the Margin thickest where the Count left heirless places, one flat in five; the Lent hall cooking four nights with its cook lent out; paper door lamps; "Margin green" as the Ledger's colour for the Margin line; refuge families learning the long table there.
- Lamplough: one household in twelve with a painter; the sun winning 61 to 39 there; the morning hall at a quarter past nine and the cold plate at five; the model Hollow; the gel drawer lent round a block.
- The Aprons: about 360,000 elders cooking in other blocks' halls each afternoon, by cab at three and back at nine; supper at five; the young coming up on Sundays; the Apron board; the Sit Down club; the settles.
- The standing counter, its prices and its "NO STOOLS" rule.
- Every block name, avenue and street word, centre name, dish, pride line, overheard line and notice in sections 4 and 10, and every household and person named in them.

### Where the sources disagree, and sums
- **The Ring 2 hall's court.** merrow-rows.md calls it Aunts' Court on the Ledger Arcade; Guest-Right draws the same hall on Wick Court and Ladle Row in Candlewick, and says its own places are not canon. This file does not move anything: it names the quarter round Candlewick **Aunts' Court**, so the canon name is on the map over the hall it belongs to, and the block keeps the game's names.
- **Long Table** is canon only as a name. This file gives it to the plainly ordinary Sittings rather than to Ringside, because a long table is most of all an ordinary thing.
- **Thursday as the hall meal** is Guest-Right's (from Marit's Thursday ramen, eating-out.md), not a canon rule for every block. The Lent Decks' four-night hall leans on it.
- **Sums that rest on assumptions:** the 1.9 sittings an evening and the 720,000 volunteers are averages chosen to fit Marit's hall, not derived. The lid floor's weekly 712 assumes a hall lid needs truing about every eight months. The Aprons' 360,000 is sixty a block across ~6,070 Aprons blocks, within the ~576,000 volunteers over seventy. Every other sum is shown where it is used.
