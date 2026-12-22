// Words for Sloe's two block rooms: the talkroom (and the wood-and-table's quiet room) and the day room.
// content/drums/sloe.md section 5 (`talkroom`, `dayroom`), the overheard lines of section 10, and new lines in the same
// voice. Plain words, British spelling, prices in kWh.

// ---- the talkroom: talking with the door shut ----
// the booking slate on the outer door, by the half hour; the first four are the design's, the rest are new
export const BOOKINGS = [
  ['10:00 THE AKERMANS, A BIRTHDAY', '11:30 BLOCK OFFICE, AN ARGUMENT', '14:00 KALLE, PRACTISING A SPEECH', '16:00 FREE'],
  ['09:00 CHOIR, SECTION THAT IS FLAT', '12:00 TWO PEOPLE, NONE OF YOUR BUSINESS', '15:30 FREE'],
  ['ALL DAY: A FAMILY FROM THE LOW DECKS, VISITING. BE KIND.'],
  ['08:30 A CHILD WHO HAS TO SHOUT', '10:00 HORN LESSON, MOUTHPIECE ONLY', '13:00 TWO SISTERS, AGAIN', '17:30 FREE'],
  ['09:30 THE BLOCK OFFICE, A HARDER CONVERSATION', '11:00 A NAMING, PRACTISED', '14:30 FREE', '16:00 SOMEBODY LAUGHING FOR AN HOUR'],
  ['07:00 BREAKFAST, OUT LOUD, ONE FAMILY', '12:30 THE COURT, DISAGREEING', '15:00 FREE', '19:00 SINGING. SORRY.'],
];
// the night quarters: the block's morning is the evening
export const BOOKINGS_NIGHT = [
  ['18:00 THE OKAFORS, BREAKFAST ARGUMENT', '20:30 NIGHT NURSES, A BIRTHDAY', '23:00 FREE', '03:00 A SHIFT, LETTING OFF STEAM'],
  ['19:00 THE DAY ROOM CHILDREN, SHOUTING PRACTICE', '21:00 FREE', '01:30 TWO PEOPLE, NONE OF YOUR BUSINESS'],
  ['ALL NIGHT: THE PUMP CREW, TALKING. THE DAY SLEEPERS THANK THE FELT.'],
];
// the wood-and-table's room, used the other way round: by people who want to be quiet
export const BOOKINGS_QUIET = [
  ['09:00 DILYS, A NAP', '11:00 A FATHER OF FOUR, SITTING', '14:00 FREE', '16:30 NOBODY. ON PURPOSE.'],
  ['08:00 A TEACHER, BEFORE SCHOOL', '12:30 FREE', '15:00 GRAN, WITH THE DOOR SHUT', '18:00 READING, NOT ALOUD'],
  ['ALL DAY: THE TWINS\' MOTHER. DO NOT KNOCK.'],
];
export const INNER_CARD = ['WHAT IS SAID HERE STAYS HERE. THE FELT SEES TO IT.', 'SHOUTING ALLOWED. THROWING, NO.', 'SHUT BOTH DOORS. THEN TALK.', 'IF YOU CAN HEAR THE ARCADE, SO CAN THE ARCADE HEAR YOU.'];
export const INNER_CARD_QUIET = ['THIS IS THE QUIET ROOM. THE REST OF THE BLOCK IS FOR TALKING.', 'SHUT BOTH DOORS. THEN SAY NOTHING.', 'NAPS ALLOWED. SNORING, WITHIN REASON.'];
export const BOOK_TOAST = 'You chalk your name at 16:00. Then you realise you have nobody to talk to, and leave it there anyway.';
export const BOOK_TOAST_QUIET = 'You chalk your name at 16:00. Half an hour of nobody asking you anything. The children in the corridor are already reading it aloud.';
export const KETTLE = 'THE KETTLE DOES NOT WHISTLE.';
// what you hear inside, in a talkroom that is booked now (one of these sets; the first is section 10's two sisters)
export const OVERHEARD = [
  [['A sister', 'You wrote it in red. Red is for shouting, Maj.'], ['Maj', 'I was shouting.']],
  [['A man rehearsing', 'Friends. Neighbours. The stair lamp.'], ['A man rehearsing', 'No. Friends. The stair lamp, which some of you have strong feelings about.']],
  [['A grandmother', 'Ninety-one. Ninety-one. Sing it louder, I cannot hear you, I am ninety-one.']],
  [['A child', 'I AM SHOUTING BECAUSE I AM ALLOWED.'], ['A father', 'You are. Ten more minutes of it, and then the arcade.']],
  [['The block office', 'We have had a slate about your herbs.'], ['A neighbour', 'Which slate.'], ['The block office', 'All of them.']],
  [['Two friends', 'So I said it. Out loud, in the hall.'], ['Two friends', 'You did not.'], ['Two friends', 'I wrote it. Large.']],
];
export const OVERHEARD_QUIET = [
  [['Somebody in an armchair', '(says nothing, very contentedly, for some time)']],
  [['A slate held up', 'NOT ASLEEP. LISTENING.']],
  [['A slate on a knee', 'FOUR CHILDREN. TWENTY MINUTES. PLEASE.']],
];
export const TALK_EMPTY = ['The room is empty. The chairs are in a ring facing nobody. The felt makes your own breathing sound close, like a coat pulled up.', 'Nobody booked. The kettle is cold and the cups are washed and upside down on the tray.'];
export const TALK_CHAIRS = 'Mismatched chairs in a ring: one from every flat in the stair, the block office says, so nobody owns the room.';

// ---- the day room: children of night workers, minded quietly ----
export const DAY_SLATE = ['TODAY WE ARE BEING TREES.', 'TODAY: FELT SHAPES. MAKE A YEW. MAKE A BIRCH. MAKE YOUR AUNT.', 'TODAY: WHISPER CHAMPIONSHIPS. NOBODY WINS.', 'TODAY: WRITING BACKWARDS, FOR READING ACROSS A TABLE.',
  'TODAY: THE QUIETEST GAME. THE LOSER IS WHOEVER WAKES THE FLATS.', 'TODAY: COUNTING CARRIAGES ON THE GLIDE, ON FINGERS.'];
export const MINDERS = [['VEDA', 'NNAMDI', 'VEDA AGAIN', 'WHOEVER IS AWAKE'], ['ODILE', 'BRAM', 'ODILE', 'BRAM\'S MOTHER'], ['SUNNIVA', 'TEO', 'TEO AGAIN', 'WHOEVER IS AWAKE'], ['HALLE', 'KOFI', 'HALLE', 'THE FIRST PARENT UP']];
export const CHILD_SLATES = ['ARE YOU THE WANDERER', 'MY MUM IS ASLEEP', 'I CAN WRITE SPINWARD', 'SHH', 'MY DAD MAKES FELT. I AM MAKING A YEW.', 'IS IT FIVE YET'];
export const GAMES_SHELF = 'Every piece is felt. Drop the whole box and it sounds like somebody sitting down.';
export const MINDER_LINES = ['Your mum wakes at five. Then you can tell her the whole thing, loudly.', 'Shoes off on the felt. Socks are fine. Socks are better.', 'Whisper, love. The flats are sleeping. All of them, over our heads, the whole block.',
  'We go out to the court at four and run about, as far from the windows as it goes.', 'This one has been asleep since two. Leave him. He is growing.'];
export const DAY_HOURS = { night: 'DAY ROOM: CHILDREN MINDED 15:00 TO 17:00, AND ALL DAY IN THE HOLIDAYS.', mill: 'DAY ROOM: CHILDREN MINDED 05:30 TO 08:30 AND 14:00 TO 18:00, FOR THE SHIFTS.' };
export const DAY_CLOSED = ['The day room is shut. The mats are rolled and stacked, the slates wiped. A slate on the door: BACK AT THREE. THE CHILDREN ARE AT SCHOOL, OR ASLEEP, OR BOTH.', 'Nobody minding. The felt floor has been brushed in long stripes, like the grit in the wood.'];
