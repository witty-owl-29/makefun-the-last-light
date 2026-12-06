// rooms.js — room data: every hotspot with its verb, walk-to point and Look text.

function hotspot(id, name, verb, x, y, w, h, walkX, look) {
  return { id, name, verb, x, y, w, h, walkX, look };
}

export const ROOMS = {
  cottage: {
    title: 'Keeper Cottage',
    walkY: 540,
    hotspots: [
      hotspot('logbook', 'Logbook', 'Read', 250, 330, 120, 70, 310, 'Forty years of keepers wrote in this book. Tonight it is a manual for saving a ship.'),
      hotspot('radio', 'Harbor Radio', 'Talk on', 470, 300, 130, 90, 535, 'The radio crackles with weather. Mara at the harbor never sleeps on a storm night.'),
      hotspot('keyHook', 'Key Hook', 'Take', 660, 250, 80, 90, 700, 'A brass key hangs here, worn smooth by forty years of thumbs.'),
      hotspot('lanternTable', 'Storm Lantern', 'Take', 790, 340, 90, 90, 835, 'A storm lantern, trimmed and full. It throws light where the dark hides carvings.'),
      hotspot('thermosShelf', 'Thermos', 'Take', 920, 270, 80, 80, 960, 'Your thermos, still warm from supper. Tea strong enough to stand a spoon in.'),
      hotspot('fireplace', 'Fireplace', 'Look at', 90, 320, 140, 200, 160, 'The fire ticks and settles. Warmth is a kind of courage on a night like this.'),
      hotspot('cottageWindow', 'Window', 'Look at', 1050, 180, 150, 150, 1125, 'Rain stitches the glass. Out there, a ship is counting on a light that is not lit.'),
      hotspot('yardDoor', 'Yard Door', 'Go to', 1150, 330, 90, 210, 1190, 'The yard door. The boathouse stands across the wet yard.'),
      hotspot('stairDoor', 'Tower Stairs', 'Go to', 30, 330, 70, 210, 80, 'The tower stairs climb to the lamp room. Cold air breathes down them.'),
      hotspot('coatHook', 'Oilskin Coat', 'Look at', 560, 420, 70, 110, 595, 'Your oilskin, still dripping from the last round. It smells of salt and paraffin.'),
    ],
  },
  boathouse: {
    title: 'Boathouse',
    walkY: 545,
    hotspots: [
      hotspot('gearShelf', 'Spare Gear', 'Take', 180, 280, 120, 80, 240, 'A spare drive gear, teeth oiled and true. The lamp mechanism is waiting for it.'),
      hotspot('oilShelf', 'Oil Can', 'Take', 350, 280, 100, 90, 400, 'Lamp oil, the good clear kind. A dry reservoir drinks a whole can.'),
      hotspot('tomas', 'Fisher Tomas', 'Talk to', 720, 300, 110, 220, 690, 'Tomas mends nets with numb fingers. Sixty winters on this water, and he still watches the light.'),
      hotspot('boat', 'Fishing Boat', 'Look at', 500, 380, 260, 140, 600, 'Tomas’s boat rides her cradle, hull scarred by every reef she outlived.'),
      hotspot('ropeCoil', 'Rope Coil', 'Look at', 880, 330, 110, 80, 920, 'A coil of good rope. Tomas keeps it for rescues, he says. Tonight may qualify.'),
      hotspot('nets', 'Mended Nets', 'Look at', 1020, 260, 130, 120, 1080, 'Nets hung like curtains. Every knot is a sentence in Tomas’s long argument with the sea.'),
      hotspot('boathouseDoor', 'Cottage Door', 'Go to', 30, 330, 80, 210, 80, 'Back across the yard to the cottage, if the rain allows.'),
      hotspot('cliffDoor', 'Cliff Path', 'Go to', 1170, 330, 80, 210, 1200, 'The cliff path. Below it, the wreck of the old mail boat keeps its cargo.'),
      hotspot('gullPerch', 'Sleeping Gull', 'Look at', 620, 200, 80, 60, 650, 'A gull sleeps through the storm with professional indifference.'),
    ],
  },
  cliff: {
    title: 'The Cliff',
    walkY: 520,
    hotspots: [
      hotspot('ironRing', 'Iron Ring', 'Use', 300, 300, 80, 80, 340, 'An iron ring set deep in the rock by keepers long dead. It has held heavier things than you.'),
      hotspot('stoneGull', 'Gull Stone', 'Step on', 430, 470, 80, 55, 470, 'A flat stone carved with a gull, wings folded. The first of the old song.'),
      hotspot('stoneWave', 'Wave Stone', 'Step on', 540, 480, 80, 55, 580, 'A stone carved with a breaking wave. The second of the old song.'),
      hotspot('stoneStar', 'Star Stone', 'Step on', 650, 470, 80, 55, 690, 'A stone carved with a five-pointed star. The third of the old song.'),
      hotspot('stoneShell', 'Shell Stone', 'Step on', 760, 480, 80, 55, 800, 'A stone carved with a spiral shell. The fourth of the old song.'),
      hotspot('stoneAnchor', 'Anchor Stone', 'Step on', 870, 470, 80, 55, 910, 'A stone carved with an anchor. The logbook calls it the liar.'),
      hotspot('wreckChest', 'Wreck Chest', 'Open', 1010, 400, 130, 90, 1070, 'A sea chest from the old mail wreck, wedged above the tide line. Something glass glints inside.'),
      hotspot('seaView', 'The Reef', 'Look at', 60, 200, 220, 180, 160, 'White water over the reef. The Petrel’s lights move there, closer every minute.'),
      hotspot('cliffBack', 'Boathouse Path', 'Go to', 30, 380, 70, 160, 70, 'The path back to the boathouse, slick with rain.'),
      hotspot('lighthouseView', 'The Dark Tower', 'Look at', 1120, 120, 130, 220, 1160, 'Your tower, dark against the storm. A lighthouse without light is just a tall worry.'),
    ],
  },
  stairwell: {
    title: 'Tower Stairwell',
    walkY: 545,
    hotspots: [
      hotspot('noticeBoard', 'Notice Board', 'Read', 300, 240, 200, 150, 400, 'Keepers pin their wisdom here. One note, in your own hand: the mirror angles.'),
      hotspot('stairWindow', 'Stair Window', 'Look at', 700, 180, 140, 180, 770, 'Through the stair window the Petrel’s lights crawl toward the reef.'),
      hotspot('stairsUp', 'Stairs Up', 'Go to', 1100, 300, 120, 240, 1150, 'Up to the lamp room, where the dead lamp waits.'),
      hotspot('stairsDown', 'Stairs Down', 'Go to', 60, 330, 90, 210, 100, 'Down to the cottage and the fire’s small mercy.'),
      hotspot('candle', 'Candle Niche', 'Look at', 560, 320, 70, 90, 595, 'A candle burns in a niche for keepers who climbed before you. You light it every dusk.'),
      hotspot('portrait', 'First Keeper', 'Look at', 900, 220, 110, 140, 955, 'The first keeper, painted stern. He lit this tower with whale oil and stubbornness.'),
      hotspot('bell', 'Fog Bell', 'Look at', 180, 200, 90, 110, 220, 'The fog bell. On nights like this it should be ringing — but the lamp comes first.'),
      hotspot('railing', 'Iron Railing', 'Look at', 480, 430, 220, 40, 590, 'The railing is cold enough to sting. Forty years of palms have polished it bright.'),
    ],
  },
  lampRoom: {
    title: 'Lamp Room',
    walkY: 540,
    hotspots: [
      hotspot('reservoir', 'Reservoir', 'Use', 180, 360, 120, 90, 240, 'The oil reservoir, dry as a bone. It wants a full can of lamp oil.'),
      hotspot('gearHousing', 'Gear Housing', 'Use', 340, 360, 120, 90, 400, 'The drive housing gapes where the cracked gear came out. A spare would turn the lens again.'),
      hotspot('lensMount', 'Lens Mount', 'Use', 560, 240, 160, 160, 640, 'The great lens mount stands empty, its split lens already carted away. It wants a whole lens.'),
      hotspot('mirror1', 'Mirror One', 'Turn', 800, 240, 70, 110, 835, 'The first mirror. It catches the flame and throws it onward. Click to turn it.'),
      hotspot('mirror2', 'Mirror Two', 'Turn', 920, 200, 70, 110, 955, 'The second mirror, high on its bracket. Click to turn it.'),
      hotspot('mirror3', 'Mirror Three', 'Turn', 1040, 260, 70, 110, 1075, 'The third mirror, aimed toward the gallery glass. Click to turn it.'),
      hotspot('lampBurner', 'Light the Lamp', 'Light', 610, 420, 110, 60, 665, 'The burner. With oil, gear, lens and true mirrors, one spark ends the dark.'),
      hotspot('lampStairsDown', 'Stairs Down', 'Go to', 30, 330, 80, 210, 80, 'Down the tower stairs to the cottage.'),
      hotspot('galleryWindow', 'Gallery Glass', 'Look at', 1130, 150, 120, 200, 1180, 'Storm glass, streaming with rain. The beam must punch through this and out to sea.'),
      hotspot('toolShelf', 'Tool Shelf', 'Look at', 90, 250, 110, 70, 140, 'Wrenches, a lens cloth, spare wicks. A keeper’s small arsenal.'),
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
