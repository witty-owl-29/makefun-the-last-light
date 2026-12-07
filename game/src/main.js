// main.js — boots The Last Light, runs the loop, dispatches clicks and keys,
// and renders every layer: room, keeper, cursor, panels.

import {
  createState, saveState, loadState, clearSave, hintText, hasItem, giveItem, lampPartsInstalled,
} from './state.js';
import { ROOMS, roomHotspots } from './rooms.js';
import { useItemOnTarget, autoUseForTarget, ITEMS } from './inventory.js';
import { clickFoothold, rotateMirror, lightLamp, beamReach } from './puzzles.js';
import { openDialog, chooseTopic, giveThermosToTomas } from './dialog.js';
import { paintRoom } from './scenery.js';
import { drawElias, drawTomas, drawMaraStation } from './actors.js';
import {
  drawMessageBar, drawHud, drawHotspotMarkers, drawHoverLabel, drawCursor,
  drawDialogPanel, drawLogbookPanel, drawFinaleOverlay, drawTitleBanner,
  inventorySlotRect, dialogTopicRect,
} from './hud.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { parseShot, applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let state = createState();
loadState(state);
const audio = createAudio();
const shot = parseShot();

function say(text, speaker) {
  state.message = text;
  state.speaker = speaker || '';
  saveState(state);
}

const TAKE_ITEMS = {
  keyHook: 'brassKey', lanternTable: 'stormLantern', thermosShelf: 'thermos',
  gearShelf: 'spareGear', oilShelf: 'oilCan',
};
const INSTALL_TARGETS = { reservoir: 'oilCan', gearHousing: 'spareGear', lensMount: 'spareLens' };
const MIRROR_INDEX = { mirror1: 0, mirror2: 1, mirror3: 2 };
const STONE_IDS = ['stoneGull', 'stoneWave', 'stoneStar', 'stoneShell', 'stoneAnchor'];

// room-to-room doors: hotspot id -> destination + where Elias steps in
const EXITS = {
  stairDoor: { to: 'stairwell', spawnX: 100 },
  boathouseDoor: { to: 'cottage', spawnX: 1200 },
  cliffDoor: { to: 'cliff', spawnX: 66 },
  cliffBack: { to: 'boathouse', spawnX: 1210 },
  stairsDown: { to: 'cottage', spawnX: 290 },
  stairsUp: { to: 'lampRoom', spawnX: 80 },
  lampStairsDown: { to: 'stairwell', spawnX: 1160 },
};

const GREETINGS = {
  boathouse: 'The boathouse smells of tar and fish. Tomas is mending nets by the boat, shivering.',
  cliff: 'Wind tears at the cliff. Out at sea, the Petrel’s lights ride the swell toward the reef.',
  stairwell: 'The stairwell spirals up. A notice board flutters with the keeper’s maintenance notes.',
  lampRoom: 'The lamp room: reservoir, gear housing, the great lens, and three mirrors aimed at the glass.',
  cottage: 'Back in the cottage. The fire ticks; the radio waits.',
};

function transition(exit) {
  state.room = exit.to;
  state.eliasX = exit.spawnX;
  state.eliasTargetX = exit.spawnX;
  state.eliasFacing = exit.spawnX > 640 ? -1 : 1;
  state.walking = false;
  state.pendingHotspot = null;
  say(GREETINGS[exit.to] || '');
  audio.click();
}

function dialogSay() {
  const line = state.dialog.lines[0].replace(/^(Mara|Tomas):\s*/, '');
  say(line, state.dialog.npcId === 'mara' ? 'MARA' : 'TOMAS');
}

function openNpc(npcId) {
  openDialog(state, npcId);
  dialogSay();
  audio.bell();
}

function actOnHotspot(hs) {
  const f = state.flags;
  if (hs.id === 'yardDoor') {
    if (!f.boathouseUnlocked) {
      if (!hasItem(state, 'brassKey')) {
        say('The yard door is chained shut. The brass key on its hook should fit.');
        return;
      }
      const res = useItemOnTarget(state, 'brassKey', 'yardDoor');
      say(res.text);
      audio.success();
      return;
    }
    transition({ to: 'boathouse', spawnX: 80 });
    return;
  }
  if (EXITS[hs.id]) { transition(EXITS[hs.id]); return; }
  if (TAKE_ITEMS[hs.id]) {
    const itemId = TAKE_ITEMS[hs.id];
    if (hasItem(state, itemId)) { say('Already in your pocket.'); return; }
    giveItem(state, itemId);
    say('Taken: ' + ITEMS[itemId].name + '.');
    audio.take();
    saveState(state);
    return;
  }
  if (hs.id === 'logbook') {
    f.readLogbook = true;
    state.logbookOpen = true;
    audio.click();
    saveState(state);
    return;
  }
  if (hs.id === 'radio') { openNpc('mara'); return; }
  if (hs.id === 'tomas') {
    // talk first; the thermos changes hands only when deliberately offered
    if (state.selectedItem === 'thermos') {
      say(giveThermosToTomas(state));
      state.selectedItem = null;
      audio.success();
      saveState(state);
      return;
    }
    openNpc('tomas');
    return;
  }
  if (hs.id === 'wreckChest') {
    if (f.gotLens) { say('The chest is empty but for wet straw. The spare lens is already yours.'); return; }
    if (!f.footholdsDone) { say('The wreck chest waits across the footholds. Cross first — gull, wave, star, shell.'); return; }
    giveItem(state, 'spareLens');
    f.gotLens = true;
    say('Inside the wreck chest, wrapped in oilcloth: a spare Fresnel lens, whole and gleaming. Taken.');
    audio.take();
    saveState(state);
    return;
  }
  if (hs.id === 'noticeBoard') {
    say('The notice reads: "Mirror angles — ONE 45°, TWO 135°, THREE 90°. Then, and only then, light the lamp."');
    audio.bell();
    saveState(state);
    return;
  }
  if (hs.id === 'ironRing') {
    if (f.ropeTied) { say('The rope is tied fast to the ring, humming in the wind. The footholds wait below.'); return; }
    const item = state.selectedItem || autoUseForTarget(state, 'ironRing');
    if (item) {
      const res = useItemOnTarget(state, item, 'ironRing');
      say(res.text);
      if (res.ok) { audio.success(); state.selectedItem = null; }
      saveState(state);
      return;
    }
    say('An iron ring set in stone. A rope here would make the footholds safe to cross. Tomas keeps rope in the boathouse.');
    return;
  }
  if (STONE_IDS.includes(hs.id)) {
    const res = clickFoothold(state, hs.id);
    say(res.text);
    if (res.ok) audio.success(); else audio.slip();
    saveState(state);
    return;
  }
  if (MIRROR_INDEX[hs.id] != null) {
    say(rotateMirror(state, MIRROR_INDEX[hs.id]));
    audio.mirror();
    saveState(state);
    return;
  }
  if (INSTALL_TARGETS[hs.id]) {
    const item = state.selectedItem || autoUseForTarget(state, hs.id);
    if (item) {
      const res = useItemOnTarget(state, item, hs.id);
      say(res.text);
      if (res.ok) { audio.success(); state.selectedItem = null; }
      saveState(state);
      return;
    }
    if (hs.id === 'reservoir') say(f.oilIn ? 'The reservoir is full of lamp oil.' : 'The reservoir is dry. It wants the oil can from the boathouse.');
    else if (hs.id === 'gearHousing') say(f.gearIn ? 'The spare gear turns sweetly in its housing.' : 'The gear housing is empty. The spare gear hangs in the boathouse.');
    else say(f.lensIn ? 'The Fresnel lens sits true in its mount.' : 'The lens mount is empty. A spare lens rests in the wreck chest across the footholds.');
    return;
  }
  if (hs.id === 'lampBurner') {
    if (f.lampLit) { say('The lamp burns steady. The Petrel is safe.'); return; }
    say(lightLamp(state));
    if (f.lampLit) audio.light(); else audio.slip();
    saveState(state);
    return;
  }
  if (hs.id === 'lighthouseView') {
    say(f.lampLit
      ? 'Your tower blazes against the storm. The Petrel is turning away from the reef.'
      : 'Your tower, dark against the storm. A lighthouse without light is just a tall worry. The cottage stairs climb to it.');
    return;
  }
  if (hs.id === 'cottageWindow' || hs.id === 'seaView' || hs.id === 'stairWindow') {
    say('Beyond the glass: black water, white teeth of reef, and the Petrel’s lights, nearer than before.');
    return;
  }
  say(hs.look);
}

const dispatch = {
  getState() { return state; },
  say(text, speaker) { say(text, speaker); },
  selectItem(itemId) {
    audio.unlock(); audio.click();
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    if (state.selectedItem) say('Selected: ' + ITEMS[itemId].name + '. Now click where to use it.');
    saveState(state);
  },
  walkTo(x) {
    audio.unlock();
    if (state.walking) return;
    state.eliasTargetX = Math.max(40, Math.min(1240, x));
    state.eliasFacing = state.eliasTargetX >= state.eliasX ? 1 : -1;
    state.pendingHotspot = null;
    state.walking = true;
  },
  interact(hs) {
    audio.unlock();
    if (state.dialog || state.logbookOpen || state.flags.ended) return;
    if (state.walking) return;
    state.eliasTargetX = hs.walkX;
    state.eliasFacing = hs.walkX >= state.eliasX ? 1 : -1;
    state.pendingHotspot = hs.id;
    state.walking = true;
    state.hotspotsExamined.add(hs.id);
    audio.click();
  },
  examine(hs) {
    audio.unlock();
    if (state.dialog || state.logbookOpen || state.flags.ended) return;
    state.hotspotsExamined.add(hs.id);
    state.eliasFacing = hs.walkX >= state.eliasX ? 1 : -1;
    say(hs.look);
    audio.click();
  },
  openLogbook() {
    audio.unlock();
    state.flags.readLogbook = true;
    state.logbookOpen = true;
    audio.click();
    saveState(state);
  },
  closeLogbook() { state.logbookOpen = false; audio.click(); saveState(state); },
  closeDialog() { state.dialog = null; state.speaker = ''; audio.click(); saveState(state); },
  hint() {
    audio.unlock();
    state.hintsUsed += 1;
    say(hintText(state));
    state.hintLevel = Math.min(2, state.hintLevel + 1);
    audio.bell();
  },
  chooseTopic(topicId) {
    if (!state.dialog) return;
    chooseTopic(state, topicId);
    dialogSay();
    audio.bell();
  },
  playAgain() {
    clearSave();
    state = createState();
    say('Storm night again. Read the logbook, gather your tools, and light the lamp before the Petrel finds the reef.');
    audio.success();
  },
};

function update(dt) {
  state.frame += dt;
  if (state.walking) {
    const dx = state.eliasTargetX - state.eliasX;
    const step = 260 * dt;
    if (Math.abs(dx) <= step) {
      state.eliasX = state.eliasTargetX;
      state.walking = false;
      const pending = state.pendingHotspot;
      state.pendingHotspot = null;
      if (pending) {
        const hs = roomHotspots(state).find((h) => h.id === pending);
        if (hs) actOnHotspot(hs);
      }
    } else {
      state.eliasX += Math.sign(dx) * step;
      state.walkPhase += dt * 9;
      state.eliasFacing = dx > 0 ? 1 : -1;
    }
  } else {
    state.walkPhase += dt * 0.6;
  }
  if (state.flags.lampLit) state.finaleT += dt;
}

function eliasGroundY() {
  // v4 finale: Elias stands on the gallery deck of the exterior tower.
  if (state.flags.ended) return 205;
  if (state.shotMode === 'cliff' && state.room === 'cliff') return 516;
  return ROOMS[state.room].walkY;
}

function eliasScale() {
  if (state.flags.ended) return 0.46;
  if (state.shotMode === 'cover' && state.room === 'lampRoom') return 1.32;
  return 1;
}

function render() {
  const t = state.frame;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  paintRoom(ctx, state, t);
  const hotspots = roomHotspots(state);
  if (!state.dialog && !state.logbookOpen && !state.flags.ended) {
    drawHotspotMarkers(ctx, state, hotspots, ui.hoverId, ui.tabId, t);
  }
  if (state.room === 'boathouse') {
    const hs = hotspots.find((h) => h.id === 'tomas');
    if (hs) drawTomas(ctx, hs.x + hs.w / 2, ROOMS.boathouse.walkY, t, state.flags.thermosGiven);
  }
  if (state.dialog && state.dialog.npcId === 'mara') {
    drawMaraStation(ctx, 24, 24, 292, 200, t, state.flags.lampLit);
  }
  // v4 finale staging: on the gallery's seaward edge, facing the ship.
  const eliasDrawX = state.flags.ended ? 318 : state.eliasX;
  const eliasDrawFacing = state.flags.ended ? 1 : state.eliasFacing;
  drawElias(ctx, eliasDrawX, eliasGroundY(), state.walkPhase, eliasDrawFacing, hasItem(state, 'stormLantern'), t, eliasScale());
  const activeId = ui.hoverId || ui.tabId;
  if (activeId && !state.dialog && !state.logbookOpen && !state.flags.ended) {
    const hs = hotspots.find((h) => h.id === activeId);
    if (hs) {
      const label = state.selectedItem
        ? 'Use ' + ITEMS[state.selectedItem].name + ' on ' + hs.name
        : hs.verb + ' ' + hs.name;
      const mx = ui.mouseSeen ? ui.mouseX : hs.x + hs.w / 2;
      const my = ui.mouseSeen ? ui.mouseY : hs.y + hs.h / 2;
      drawHoverLabel(ctx, label, mx, my, hs);
    }
  }
  if (state.shotMode === 'cover') drawTitleBanner(ctx);
  drawMessageBar(ctx, state);
  drawHud(ctx, state);
  drawDialogPanel(ctx, state);
  drawLogbookPanel(ctx, state);
  drawFinaleOverlay(ctx, state);
  if (ui.mouseSeen) drawCursor(ctx, ui.mouseX, ui.mouseY, !!activeId && !state.dialog && !state.logbookOpen, t);
}

const ui = createInput(canvas, dispatch);

window.__game = {
  get state() { return state; },
  get ui() { return ui; },
  hotspotCenter(id) {
    let hs = roomHotspots(state).find((h) => h.id === id);
    if (!hs) {
      for (const room of Object.values(ROOMS)) {
        hs = room.hotspots.find((h) => h.id === id);
        if (hs) break;
      }
    }
    if (!hs) return null;
    return { x: hs.x + hs.w / 2, y: hs.y + hs.h / 2, walkX: hs.walkX };
  },
  inventoryCenter(itemId) {
    const i = state.inventory.indexOf(itemId);
    if (i < 0) return null;
    const r = inventorySlotRect(i);
    return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  },
  topicCenter(topicId) {
    if (!state.dialog) return null;
    const i = state.dialog.topics.findIndex((t) => t.id === topicId);
    if (i < 0) return null;
    const r = dialogTopicRect(i);
    return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  },
  snapshot() {
    return {
      room: state.room,
      inventory: [...state.inventory],
      selectedItem: state.selectedItem,
      flags: { ...state.flags },
      mirrors: [...state.mirrors],
      footholdStep: state.footholdStep,
      parts: lampPartsInstalled(state),
      examined: state.hotspotsExamined.size,
      topics: state.topicsHeard.size,
      hints: state.hintsUsed,
      dialog: state.dialog ? state.dialog.npcId : null,
      logbookOpen: state.logbookOpen,
      message: state.message,
      speaker: state.speaker,
      walking: state.walking,
      eliasX: state.eliasX,
      beamReach: beamReach(state),
    };
  },
};

if (shot) {
  audio.setMuted(true);
  applyShot(state, ui, shot);
  state.frame = 3.4;
  for (let i = 0; i < 40; i++) update(1 / 60);
  render();
  window.__shotReady = true;
} else {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
