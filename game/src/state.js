// state.js — the whole game state: flags, inventory, objectives, milestones, save.

export const ITEM_IDS = ['brassKey', 'stormLantern', 'thermos', 'rope', 'spareGear', 'oilCan', 'spareLens'];

export function createState() {
  return {
    room: 'cottage',
    eliasX: 640,
    eliasTargetX: 640,
    eliasFacing: 1,
    walking: false,
    walkPhase: 0,
    pendingHotspot: null,
    inventory: [],
    selectedItem: null,
    flags: {
      readLogbook: false,
      radioTalked: false,
      boathouseUnlocked: false,
      thermosGiven: false,
      gotRope: false,
      ropeTied: false,
      footholdsDone: false,
      gotLens: false,
      oilIn: false,
      gearIn: false,
      lensIn: false,
      lampLit: false,
      ended: false,
    },
    footholdStep: 0,
    mirrors: [0, 0, 0],
    message: 'The lamp is dead. The storm is rising. Read the logbook.',
    speaker: '',
    dialog: null,
    logbookOpen: false,
    hintLevel: 0,
    hintsUsed: 0,
    hotspotsExamined: new Set(),
    topicsHeard: new Set(),
    startedAt: Date.now(),
    frame: 0,
    shotMode: null,
    finaleT: 0,
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function giveItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

export function lampPartsInstalled(state) {
  const f = state.flags;
  return (f.oilIn ? 1 : 0) + (f.gearIn ? 1 : 0) + (f.lensIn ? 1 : 0);
}

export function petrelMinutesOut(state) {
  const f = state.flags;
  if (f.lampLit) return 0;
  if (lampPartsInstalled(state) === 3) return 14;
  if (f.gotLens) return 22;
  if (f.ropeTied) return 30;
  if (hasItem(state, 'spareGear')) return 38;
  if (f.boathouseUnlocked) return 46;
  if (f.radioTalked) return 52;
  return 60;
}

export function currentObjective(state) {
  const f = state.flags;
  if (f.ended) return 'The Petrel is safe. The light holds.';
  if (f.lampLit) return 'Watch the beam turn the Petrel away from the reef.';
  if (lampPartsInstalled(state) === 3) {
    const trueAngles = [1, 3, 2];
    const aligned = state.mirrors.every((step, i) => ((step % 8) + 8) % 8 === trueAngles[i]);
    return aligned ? 'The beam runs true — light the lamp!' : 'Align the three mirrors, then light the lamp.';
  }
  if (!f.lensIn && hasItem(state, 'spareLens') && f.oilIn && f.gearIn) return 'Fit the spare lens, then align the three mirrors.';
  if (!f.lensIn && hasItem(state, 'spareLens')) return 'Fit the spare lens in the lamp room.';
  if (f.lensIn && lampPartsInstalled(state) < 3) {
    if (!f.oilIn && hasItem(state, 'oilCan')) return 'Pour the oil into the reservoir.';
    if (!f.gearIn && hasItem(state, 'spareGear')) return 'Fit the spare gear in the lamp room.';
    return 'Fetch the remaining lamp parts from the boathouse.';
  }
  if (lampPartsInstalled(state) > 0 && !f.gotLens) {
    if (!f.gearIn && hasItem(state, 'spareGear')) return 'Fit the spare gear in the lamp room.';
    if (!f.oilIn && hasItem(state, 'oilCan')) return 'Pour the oil into the reservoir.';
    return 'Fetch the spare lens from the wreck chest below the cliff.';
  }
  if (f.gotLens) return 'Carry the parts up: oil, gear and lens into the lamp room.';
  if (f.ropeTied) return 'Cross the footholds and take the spare lens from the wreck chest.';
  if (f.gotRope) return 'Tie the rope to the iron ring on the cliff.';
  if (f.boathouseUnlocked) return 'Take the spare gear and oil. Tomas guards a rope — he looks cold.';
  if (hasItem(state, 'brassKey')) return 'Unlock the boathouse with the brass key.';
  if (f.readLogbook) return 'Take the brass key, the storm lantern and the thermos.';
  return 'Light the lamp before the ship hits the reef. Start with the logbook.';
}

export function logbookEntries(state) {
  const f = state.flags;
  const entries = [
    { title: 'Entry 1 — The dead lamp', text: 'Wind took the lamp at dusk. The reservoir is dry, the drive gear cracked, the great lens split. Three things to mend, and the night to do it in.' },
    { title: 'Entry 2 — What the keeper keeps', text: 'Brass key on its hook. Storm lantern on the table. Thermos on the shelf, still warm. The boathouse holds the spare gear and the oil.' },
  ];
  if (f.radioTalked) entries.push({ title: 'Entry 3 — The footholds', text: 'Below the cliff, five stones are carved: gull, wave, star, shell, anchor. Cross in the order the old keepers sang: gull, wave, star, shell. The anchor is the liar — never step on it. You will need lantern light to read the carvings.' });
  if (f.gotLens) entries.push({ title: 'Entry 4 — The mirrors', text: 'Three mirrors turn the beam out to sea. The stairwell board remembers their angles. Watch the preview beam: when it runs unbroken to the water, the lamp can be lit.' });
  if (f.lampLit) entries.push({ title: 'Entry 5 — The last light', text: 'The beam swept the water and the Petrel turned, slow as a held breath let go. The light holds. So does the keeper. — E.' });
  return entries;
}

export function hintText(state) {
  const f = state.flags;
  const level = Math.min(state.hintLevel, 2);
  const table = [];
  if (!f.readLogbook) table.push('Something in the cottage explains the night.', 'The logbook on the desk is written for exactly this.', 'Click the Logbook on the cottage desk.');
  else if (!hasItem(state, 'brassKey')) table.push('A keeper keeps his tools close.', 'Look at the hook, the table and the shelf.', 'Take the Brass Key, Storm Lantern and Thermos in the cottage.');
  else if (!f.boathouseUnlocked) table.push('The spare parts are not in the cottage.', 'The brass key fits one door here.', 'Use the Brass Key on the boathouse door (yard door, then the boathouse).');
  else if (!f.gotRope) table.push('Tomas has something you need, and needs something first.', 'He is shivering. Your thermos is still warm.', 'Give the Thermos to Tomas, then ask him about the rope.');
  else if (!f.ropeTied) table.push('The cliff needs an anchor before a descent.', 'There is an iron ring set in the cliff rock.', 'Use the Rope on the Iron Ring at the cliff.');
  else if (!f.footholdsDone) table.push('The carved stones remember an order.', 'Logbook entry 3 sings it. Lantern light reads the carvings.', 'Step gull, wave, star, shell. Never the anchor.');
  else if (lampPartsInstalled(state) < 3) table.push('The lamp wants three things.', 'Oil for the reservoir, gear for the housing, lens for the mount.', 'In the lamp room: Oil Can on Reservoir, Spare Gear on Gear Housing, Spare Lens on Lens Mount.');
  else if (!f.lampLit) table.push('The mirrors turn the beam; the board remembers how.', 'Click a mirror to turn it 45 degrees. Follow the preview beam.', 'Set mirror 1 to 45, mirror 2 to 135, mirror 3 to 90, then light the lamp.');
  else table.push('It is done.', 'Watch the water.', 'The Petrel is safe.');
  return table[level];
}

const SAVE_KEY = 'the-last-light-save-v2';

export function saveState(state) {
  try {
    const data = {
      room: state.room, eliasX: state.eliasX, inventory: state.inventory,
      flags: state.flags, footholdStep: state.footholdStep, mirrors: state.mirrors,
      hintsUsed: state.hintsUsed,
      examined: [...state.hotspotsExamined], topics: [...state.topicsHeard],
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (err) { /* storage may be unavailable; the game still plays */ }
}

export function loadState(state) {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    state.room = data.room; state.eliasX = data.eliasX; state.eliasTargetX = data.eliasX;
    state.inventory = data.inventory || []; state.flags = { ...state.flags, ...data.flags };
    state.footholdStep = data.footholdStep || 0; state.mirrors = data.mirrors || [0, 0, 0];
    state.hintsUsed = data.hintsUsed || 0;
    state.hotspotsExamined = new Set(data.examined || []);
    state.topicsHeard = new Set(data.topics || []);
    return true;
  } catch (err) { return false; }
}

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
}
