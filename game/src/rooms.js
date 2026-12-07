// rooms.js — room data: every hotspot with its verb, walk-to point and Look text.
// Coordinates are laid out so every painted object sits inside the frame with
// room for its hover label; nothing important touches the canvas edge.

function hotspot(id, name, verb, x, y, w, h, walkX, look) {
  return { id, name, verb, x, y, w, h, walkX, look };
}

export const ROOMS = {
  cottage: {
    title: 'Keeper Cottage',
    walkY: 545,
    hotspots: [
      hotspot('fireplace', 'Fireplace', 'Look at', 64, 300, 160, 220, 160, 'The fire ticks and settles. Warmth is a kind of courage on a night like this.'),
      hotspot('stairDoor', 'Tower Stairs', 'Go to', 244, 330, 84, 210, 290, 'The tower stairs climb to the lamp room. Cold air breathes down them.'),
      hotspot('logbook', 'Logbook', 'Read', 380, 340, 140, 90, 450, 'Forty years of keepers wrote in this book. Tonight it is a manual for saving a ship.'),
      hotspot('radio', 'Harbor Radio', 'Talk on', 556, 292, 156, 110, 640, 'The radio crackles with weather. Mara at the harbor never sleeps on a storm night.'),
      hotspot('coatHook', 'Oilskin Coat', 'Look at', 660, 420, 70, 110, 700, 'Your oilskin, still dripping from the last round. It smells of salt and paraffin.'),
      hotspot('keyHook', 'Brass Key', 'Take', 758, 232, 96, 104, 806, 'A brass key hangs here, worn smooth by forty years of thumbs.'),
      hotspot('lanternTable', 'Storm Lantern', 'Take', 882, 336, 104, 96, 934, 'A storm lantern, trimmed and full. It throws light where the dark hides carvings.'),
      hotspot('thermosShelf', 'Thermos', 'Take', 1012, 256, 92, 92, 1058, 'Your thermos, still warm from supper. Tea strong enough to stand a spoon in.'),
      hotspot('cottageWindow', 'Window', 'Look at', 1118, 148, 132, 148, 1160, 'Rain stitches the glass. Out there, a ship is counting on a light that is not lit.'),
      hotspot('yardDoor', 'Yard Door', 'Go to', 1164, 330, 92, 210, 1200, 'The yard door. The boathouse stands across the wet yard.'),
    ],
  },
  boathouse: {
    title: 'Boathouse',
    walkY: 545,
    hotspots: [
      hotspot('boathouseDoor', 'Cottage Door', 'Go to', 24, 330, 84, 210, 80, 'Back across the yard to the cottage, if the rain allows.'),
      hotspot('gearShelf', 'Spare Gear', 'Take', 150, 264, 134, 96, 218, 'A spare drive gear, teeth oiled and true. The lamp mechanism is waiting for it.'),
      hotspot('oilShelf', 'Oil Can', 'Take', 322, 264, 112, 96, 378, 'Lamp oil, the good clear kind. A dry reservoir drinks a whole can.'),
      hotspot('boat', 'Fishing Boat', 'Look at', 470, 370, 280, 150, 600, 'Tomas’s boat rides her cradle, hull scarred by every reef she outlived.'),
      hotspot('gullPerch', 'Sleeping Gull', 'Look at', 640, 184, 96, 64, 688, 'A gull sleeps through the storm with professional indifference.'),
      hotspot('tomas', 'Fisher Tomas', 'Talk to', 788, 286, 124, 234, 752, 'Tomas mends nets with numb fingers. Sixty winters on this water, and he still watches the light.'),
      hotspot('ropeCoil', 'Rope Coil', 'Look at', 948, 316, 114, 96, 1004, 'A coil of good rope. Tomas keeps it for rescues, he says. Tonight may qualify.'),
      hotspot('nets', 'Mended Nets', 'Look at', 1076, 240, 104, 124, 1128, 'Nets hung like curtains. Every knot is a sentence in Tomas’s long argument with the sea.'),
      hotspot('cliffDoor', 'Cliff Path', 'Go to', 1186, 330, 76, 210, 1210, 'The cliff path. Below it, the wreck of the old mail boat keeps its cargo.'),
    ],
  },
  cliff: {
    title: 'The Cliff',
    walkY: 500,
    hotspots: [
      hotspot('seaView', 'The Reef', 'Look at', 52, 176, 250, 196, 170, 'White water over the reef. The Petrel’s lights move there, closer every minute.'),
      hotspot('cliffBack', 'Boathouse Path', 'Go to', 24, 386, 76, 140, 66, 'The path back to the boathouse, slick with rain.'),
      hotspot('ironRing', 'Iron Ring', 'Use', 326, 284, 92, 96, 372, 'An iron ring set deep in the rock by keepers long dead. It has held heavier things than you.'),
      hotspot('stoneGull', 'Gull Stone', 'Step on', 452, 472, 92, 58, 498, 'A flat stone carved with a gull, wings folded. The first of the old song.'),
      hotspot('stoneWave', 'Wave Stone', 'Step on', 562, 482, 92, 58, 608, 'A stone carved with a breaking wave. The second of the old song.'),
      hotspot('stoneStar', 'Star Stone', 'Step on', 672, 472, 92, 58, 718, 'A stone carved with a five-pointed star. The third of the old song.'),
      hotspot('stoneShell', 'Shell Stone', 'Step on', 782, 482, 92, 58, 828, 'A stone carved with a spiral shell. The fourth of the old song.'),
      hotspot('stoneAnchor', 'Anchor Stone', 'Step on', 892, 472, 92, 58, 938, 'A stone carved with an anchor. The logbook calls it the liar.'),
      hotspot('wreckChest', 'Wreck Chest', 'Open', 1018, 386, 144, 104, 1090, 'A sea chest from the old mail wreck, wedged above the tide line. Something glass glints inside.'),
      hotspot('lighthouseView', 'The Dark Tower', 'Look at', 1140, 104, 122, 250, 1180, 'Your tower, dark against the storm. A lighthouse without light is just a tall worry.'),
    ],
  },
  stairwell: {
    title: 'Tower Stairwell',
    walkY: 545,
    hotspots: [
      hotspot('stairsDown', 'Stairs Down', 'Go to', 48, 330, 92, 210, 100, 'Down to the cottage and the fire’s small mercy.'),
      hotspot('bell', 'Fog Bell', 'Look at', 176, 186, 104, 124, 228, 'The fog bell. On nights like this it should be ringing — but the lamp comes first.'),
      hotspot('noticeBoard', 'Notice Board', 'Read', 318, 226, 214, 164, 426, 'Keepers pin their wisdom here. One note, in your own hand: the mirror angles.'),
      hotspot('railing', 'Iron Railing', 'Look at', 478, 428, 244, 52, 600, 'The railing is cold enough to sting. Forty years of palms have polished it bright.'),
      hotspot('candle', 'Candle Niche', 'Look at', 578, 306, 84, 104, 620, 'A candle burns in a niche for keepers who climbed before you. You light it every dusk.'),
      hotspot('stairWindow', 'Stair Window', 'Look at', 756, 166, 154, 194, 832, 'Through the stair window the Petrel’s lights crawl toward the reef.'),
      hotspot('portrait', 'First Keeper', 'Look at', 946, 206, 124, 154, 1008, 'The first keeper, painted stern. He lit this tower with whale oil and stubbornness.'),
      hotspot('stairsUp', 'Stairs Up', 'Go to', 1118, 290, 132, 250, 1160, 'Up to the lamp room, where the dead lamp waits.'),
    ],
  },
  lampRoom: {
    title: 'Lamp Room',
    walkY: 545,
    hotspots: [
      hotspot('lampStairsDown', 'Stairs Down', 'Go to', 24, 330, 82, 210, 80, 'Down the tower stairs, past the notice board, to the cottage fire.'),
      hotspot('toolShelf', 'Tool Shelf', 'Look at', 118, 236, 124, 74, 180, 'Wrenches, a lens cloth, spare wicks. A keeper’s small arsenal.'),
      hotspot('reservoir', 'Reservoir', 'Use', 148, 368, 134, 112, 216, 'The oil reservoir, dry as a bone. It wants a full can of lamp oil.'),
      hotspot('gearHousing', 'Gear Housing', 'Use', 318, 378, 132, 102, 384, 'The drive housing gapes where the cracked gear came out. A spare would turn the lens again.'),
      hotspot('lensMount', 'Lens Mount', 'Use', 508, 196, 184, 216, 600, 'The great Fresnel lens mount. With a whole lens fitted, the flame becomes a beam.'),
      hotspot('lampBurner', 'the Lamp', 'Light', 545, 432, 112, 56, 600, 'The burner. With oil, gear, lens and true mirrors, one spark ends the dark.'),
      hotspot('mirror1', 'Mirror One', 'Turn', 768, 238, 84, 134, 810, 'The first mirror, on its brass stand. It catches the flame and throws it onward. Click to turn it.'),
      hotspot('mirror2', 'Mirror Two', 'Turn', 888, 188, 84, 134, 930, 'The second mirror, high on its bracket. Click to turn it.'),
      hotspot('mirror3', 'Mirror Three', 'Turn', 1008, 248, 84, 134, 1050, 'The third mirror, aimed toward the gallery glass. Click to turn it.'),
      hotspot('galleryWindow', 'Gallery Glass', 'Look at', 1102, 106, 168, 276, 1180, 'Storm glass, streaming with rain. The beam must punch through this and out to sea.'),
    ],
  },
};

export function roomHotspots(state) {
  return ROOMS[state.room].hotspots;
}

export function findHotspot(state, hotspotId) {
  return roomHotspots(state).find((h) => h.id === hotspotId) || null;
}

export function hotspotLabel(hotspot, selectedItemName) {
  if (selectedItemName) return 'Use ' + selectedItemName + ' on ' + hotspot.name;
  return hotspot.verb + ' ' + hotspot.name;
}

export function totalHotspotCount() {
  return Object.values(ROOMS).reduce((sum, room) => sum + room.hotspots.length, 0);
}
