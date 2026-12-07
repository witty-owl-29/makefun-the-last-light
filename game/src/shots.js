// shots.js — deterministic staging for the four dossier screenshots.
// Each shot sets the state, parks Elias, and aims the cursor so the
// screenshot itself proves the genre: character, hotspots, dialogue, items.

import { giveItem } from './state.js';
import { openDialog } from './dialog.js';

export function parseShot() {
  const params = new URLSearchParams(location.search);
  const name = params.get('shot');
  if (!name) return null;
  return { name, seed: parseInt(params.get('seed') || '1', 10) || 1 };
}

function park(state, x, facing) {
  state.eliasX = x;
  state.eliasTargetX = x;
  state.eliasFacing = facing;
  state.walking = false;
  state.pendingHotspot = null;
}

export function applyShot(state, ui, shot) {
  state.shotMode = shot.name;
  state.startedAt = Date.now() - 754000;
  if (shot.name === 'cover') {
    state.room = 'lampRoom';
    giveItem(state, 'brassKey'); giveItem(state, 'stormLantern');
    Object.assign(state.flags, {
      readLogbook: true, radioTalked: true, boathouseUnlocked: true, thermosGiven: true,
      gotRope: true, ropeTied: true, footholdsDone: true, gotLens: true,
      oilIn: true, gearIn: true, lensIn: true,
    });
    state.mirrors = [1, 3, 2];
    // v4: parked clear of the LIGHT THE LAMP burner plate at x545.
    park(state, 412, 1);
    state.dialog = null;
    state.speaker = 'MARA';
    state.message = 'Petrel is closing on the reef, Elias — light her up!';
    state.hintsUsed = 1;
    state.hotspotsExamined = new Set(['reservoir', 'lensMount', 'mirror1', 'mirror2', 'galleryWindow']);
    state.topicsHeard = new Set(['mara:ship', 'tomas:rope']);
    ui.hoverId = 'mirror3';
    ui.hoverLabel = 'Turn Mirror Three';
    // v4: cursor high on mirror three so its label clears the Petrel's hull.
    ui.mouseX = 1022; ui.mouseY = 252; ui.mouseSeen = true;
  } else if (shot.name === 'cottage') {
    state.room = 'cottage';
    giveItem(state, 'brassKey'); giveItem(state, 'stormLantern'); giveItem(state, 'thermos');
    state.flags.readLogbook = true;
    park(state, 238, 1);
    openDialog(state, 'mara');
    state.speaker = 'MARA';
    state.message = state.dialog.lines[0].replace(/^Mara:\s*/, '');
    state.topicsHeard = new Set(['mara:ship']);
    state.hotspotsExamined = new Set(['logbook', 'radio', 'fireplace', 'cottageWindow']);
    ui.mouseX = 640; ui.mouseY = 470; ui.mouseSeen = true;
  } else if (shot.name === 'boathouse') {
    state.room = 'boathouse';
    giveItem(state, 'brassKey'); giveItem(state, 'stormLantern'); giveItem(state, 'thermos');
    giveItem(state, 'spareGear'); giveItem(state, 'oilCan');
    Object.assign(state.flags, {
      readLogbook: true, radioTalked: true, boathouseUnlocked: true,
    });
    state.selectedItem = 'thermos';
    // Elias caught mid-stride on his way to Tomas, thermos in hand
    state.eliasX = 565;
    state.eliasTargetX = 752;
    state.eliasFacing = 1;
    state.walking = true;
    state.pendingHotspot = null;
    state.walkPhase = 1.4;
    state.speaker = 'TOMAS';
    state.message = 'You remembered the tea, keeper? Warm my hands, and the rescue coil is yours.';
    state.hintsUsed = 1;
    state.hotspotsExamined = new Set(['gearShelf', 'oilShelf', 'boat', 'ropeCoil', 'tomas']);
    state.topicsHeard = new Set(['mara:ship', 'tomas:storm']);
    ui.hoverId = 'tomas';
    ui.hoverLabel = 'Use Thermos on Tomas';
    // v4: cursor low at Tomas's side so the label clears his face.
    ui.mouseX = 800; ui.mouseY = 470; ui.mouseSeen = true;
  } else if (shot.name === 'finale') {
    state.room = 'lampRoom';
    giveItem(state, 'brassKey'); giveItem(state, 'stormLantern');
    Object.assign(state.flags, {
      readLogbook: true, radioTalked: true, boathouseUnlocked: true, thermosGiven: true,
      gotRope: true, ropeTied: true, footholdsDone: true, gotLens: true,
      oilIn: true, gearIn: true, lensIn: true, lampLit: true, ended: true,
    });
    state.mirrors = [1, 3, 2];
    state.finaleT = 2;
    // v4: the finale is exterior — Elias on the gallery (main.js stages him).
    park(state, 318, 1);
    state.speaker = 'MARA';
    state.message = 'There she is — the beam! You did it, Elias.';
    state.hintsUsed = 2;
    state.hotspotsExamined = new Set(['logbook', 'radio', 'reservoir', 'gearHousing', 'lensMount', 'mirror1', 'mirror2', 'mirror3', 'galleryWindow', 'noticeBoard']);
    state.topicsHeard = new Set(['mara:ship', 'mara:lamp', 'mara:storm', 'tomas:rope', 'tomas:storm', 'tomas:boat']);
    ui.mouseX = 1154; ui.mouseY = 566; ui.mouseSeen = true;
  }
}
