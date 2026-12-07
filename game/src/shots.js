// shots.js — deterministic staging for the four dossier screenshots.
// Each shot sets the state, parks Elias, and aims the cursor so the
// screenshot itself proves the genre: character, hotspots, dialogue, items.

import { addItem } from './state.js';
import { openingDialog, MARA_TOPICS } from './dialog.js';

export function parseShot() {
  const params = new URLSearchParams(location.search);
  const name = params.get('shot');
  if (!name) return null;
  return { name, seed: parseInt(params.get('seed') || '1', 10) || 1 };
}

export function applyShot(state, ui, shot) {
  state.shotName = shot.name;
  state.shotSeed = shot.seed;
  state.elapsedOverride = 754;
  state.startedAt = Date.now() - 754000;
  if (shot.name === 'cover') {
    state.room = 'lamp';
    addItem(state, 'brassKey'); addItem(state, 'stormLantern');
    state.flags.oilIn = true; state.flags.gearIn = true; state.flags.lensIn = true;
    state.flags.footholdsDone = true; state.flags.ropeTied = true;
    state.flags.maraMet = true; state.flags.tomasMet = true;
    state.mirrors = [1, 3, 1];
    state.elias.x = 432; state.elias.facing = 1;
    state.elias.targetX = 432; state.elias.pendingAction = null;
    state.dialog = null;
    state.speaker = 'MARA';
    state.message = 'Petrel is closing on the reef, Elias — light her up!';
    state.petrelOffsetMin = -10;
    state.hintsUsed = 1;
    state.hotspotsExamined = new Set(['reservoir', 'lensMount', 'mirror1', 'mirror2', 'galleryGlass']);
    state.topicsHeard = new Set(['mara:ship', 'tomas:rope']);
    ui.hoverId = 'mirror3';
    ui.hoverLabel = 'Turn Mirror Three';
    ui.mouseX = 1042; ui.mouseY = 272; ui.mouseSeen = true;
  } else if (shot.name === 'cottage') {
    state.room = 'cottage';
    addItem(state, 'brassKey'); addItem(state, 'stormLantern'); addItem(state, 'thermos');
    state.elias.x = 238; state.elias.facing = 1;
    state.elias.targetX = 238; state.elias.pendingAction = null;
    state.flags.maraMet = true;
    state.dialog = { npcId: 'mara', lines: openingDialog('mara', state), topics: MARA_TOPICS, chosen: null };
    state.speaker = 'MARA';
    state.message = state.dialog.lines[0];
    state.petrelOffsetMin = -8;
    state.topicsHeard = new Set(['mara:ship']);
    state.hotspotsExamined = new Set(['logbook', 'radio', 'stove', 'window']);
    ui.mouseX = 640; ui.mouseY = 470; ui.mouseSeen = true;
  } else if (shot.name === 'cliff') {
    state.room = 'cliff';
    addItem(state, 'brassKey'); addItem(state, 'stormLantern'); addItem(state, 'spareGear'); addItem(state, 'oilCan');
    state.flags.boathouseUnlocked = true; state.flags.ropeTied = true;
    state.flags.maraMet = true; state.flags.tomasMet = true;
    state.footholdStep = 2;
    state.elias.x = 608; state.elias.facing = 1;
    state.elias.targetX = 608; state.elias.pendingAction = null;
    state.speaker = 'ELIAS';
    state.message = 'Gull, wave… the song holds. Next: star.';
    state.petrelOffsetMin = -14;
    state.hintsUsed = 1;
    state.hotspotsExamined = new Set(['stoneGull', 'stoneWave', 'ironRing', 'petrelView']);
    state.topicsHeard = new Set(['mara:ship', 'tomas:rope']);
    ui.hoverId = 'stoneStar';
    ui.hoverLabel = 'Step on Star Stone';
    ui.mouseX = 768; ui.mouseY = 472; ui.mouseSeen = true;
  } else if (shot.name === 'finale') {
    state.room = 'lamp';
    addItem(state, 'brassKey'); addItem(state, 'stormLantern');
    state.flags.oilIn = true; state.flags.gearIn = true; state.flags.lensIn = true;
    state.flags.footholdsDone = true; state.flags.ropeTied = true;
    state.flags.maraMet = true; state.flags.tomasMet = true;
    state.mirrors = [1, 3, 2];
    state.flags.lampLit = true; state.flags.ended = true;
    state.elias.x = 470; state.elias.facing = 1;
    state.elias.targetX = 470; state.elias.pendingAction = null;
    state.speaker = 'MARA';
    state.message = 'There she is — the beam! You did it, Elias.';
    state.petrelOffsetMin = -20;
    state.hintsUsed = 2;
    state.hotspotsExamined = new Set(['logbook', 'radio', 'reservoir', 'gearHousing', 'lensMount', 'mirror1', 'mirror2', 'mirror3', 'galleryGlass', 'noticeBoard']);
    state.topicsHeard = new Set(['mara:ship', 'mara:lamp', 'mara:weather', 'tomas:rope', 'tomas:storm', 'tomas:fish']);
    ui.mouseX = 640; ui.mouseY = 470; ui.mouseSeen = true;
  }
}
