// shots.js — deterministic screenshot staging: ?shot=cover|cottage|cliff|finale&seed=1

import { giveItem } from './state.js';
import { openDialog } from './dialog.js';

export function parseShotParams() {
  const params = new URLSearchParams(window.location.search);
  return { shot: params.get('shot'), seed: Number(params.get('seed') || 1) };
}

export function applyShot(state, shotName) {
  state.shotMode = shotName;
  state.hintLevel = 0;
  if (shotName === 'cover') {
    state.room = 'lampRoom';
    state.eliasX = 832; state.eliasTargetX = 832; state.eliasFacing = 1;
    state.flags.readLogbook = true; state.flags.radioTalked = true;
    state.flags.boathouseUnlocked = true; state.flags.thermosGiven = true;
    state.flags.gotRope = true; state.flags.ropeTied = true;
    state.flags.footholdsDone = true; state.flags.gotLens = true;
    state.flags.oilIn = true; state.flags.gearIn = true; state.flags.lensIn = false;
    state.mirrors = [1, 3, 1];
    ['brassKey', 'stormLantern', 'thermos', 'rope', 'oilCan', 'spareLens'].forEach((id) => giveItem(state, id));
    state.speaker = 'Mara';
    state.message = 'Petrel is closing on the reef, Elias — light her up!';
    state.hintsUsed = 1;
    ['logbook', 'radio', 'reservoir', 'gearHousing', 'mirror1'].forEach((id) => state.hotspotsExamined.add(id));
  } else if (shotName === 'cottage') {
    state.room = 'cottage';
    state.eliasX = 150; state.eliasTargetX = 150; state.eliasFacing = 1;
    state.flags.readLogbook = true;
    ['brassKey', 'stormLantern', 'thermos'].forEach((id) => giveItem(state, id));
    openDialog(state, 'mara');
    state.speaker = '';
    state.message = 'Mara: "Elias? Thank heaven. The Petrel is an hour from the reef."';
  } else if (shotName === 'cliff') {
    state.room = 'cliff';
    state.eliasX = 285; state.eliasTargetX = 285; state.eliasFacing = 1;
    state.flags.readLogbook = true; state.flags.radioTalked = true;
    state.flags.boathouseUnlocked = true; state.flags.thermosGiven = true;
    state.flags.gotRope = true; state.flags.ropeTied = true;
    state.footholdStep = 2;
    ['brassKey', 'stormLantern', 'spareGear', 'oilCan'].forEach((id) => giveItem(state, id));
    state.speaker = '';
    state.message = 'Cross the footholds — gull, wave, then…';
  } else if (shotName === 'finale') {
    state.room = 'lampRoom';
    state.eliasX = 205; state.eliasTargetX = 205; state.eliasFacing = 1;
    state.flags.readLogbook = true; state.flags.radioTalked = true;
    state.flags.boathouseUnlocked = true; state.flags.thermosGiven = true;
    state.flags.gotRope = true; state.flags.ropeTied = true;
    state.flags.footholdsDone = true; state.flags.gotLens = true;
    state.flags.oilIn = true; state.flags.gearIn = true; state.flags.lensIn = true;
    state.flags.lampLit = true; state.flags.ended = true;
    state.mirrors = [1, 3, 2];
    ['brassKey', 'stormLantern'].forEach((id) => giveItem(state, id));
    state.elapsedOverride = 754;
    state.hintsUsed = 2;
    ['logbook', 'radio', 'keyHook', 'tomas', 'ironRing', 'stoneGull', 'stoneWave', 'stoneStar', 'stoneShell', 'wreckChest', 'noticeBoard', 'reservoir', 'gearHousing', 'lensMount', 'mirror1', 'mirror2', 'mirror3'].forEach((id) => state.hotspotsExamined.add(id));
    ['mara:ship', 'mara:lamp', 'mara:storm', 'tomas:storm', 'tomas:boat', 'tomas:rope'].forEach((id) => state.topicsHeard.add(id));
    state.speaker = 'Mara';
    state.message = 'There she is — the beam! The Petrel is turning. You did it, Elias.';
  }
  state.frame = 0;
  return state;
}
