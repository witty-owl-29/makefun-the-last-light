// main.js — boots The Last Light, runs the loop, dispatches clicks and keys,
// and renders every layer: room, keeper, cursor, panels.

import {
  createState, say, saveGame, loadGame, clearSave, hintText, hasItem, addItem, removeItem, lampPartsInstalled,
} from './state.js';
import { getRoom, getHotspots, ALL_HOTSPOTS } from './rooms.js';
import {
  useItemOnTarget, autoUseForTarget, ITEMS,
} from './inventory.js';
import {
  FOOTHOLD_SONG, MIRROR_LABELS, beamReach, canLightLamp, lightLamp,
} from './puzzles.js';
import { openingDialog, topicResponse, MARA_TOPICS, TOMAS_TOPICS } from './dialog.js';
import { paintRoom, paintFinaleBeam } from './scenery.js';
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

let state = loadGame() || createState();
const audio = createAudio();
const shot = parseShot();

const dispatch = {
  getState() { return state; },
  say(text, speaker) { say(state, text, speaker); saveGame(state); },
  selectItem(itemId) {
    audio.unlock(); audio.click();
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    if (state.selectedItem) say(state, 'Selected: ' + ITEMS[itemId].name + '. Now click where to use it.');
    saveGame(state);
  },
  walkTo(x, y) {
    audio.unlock();
    if (state.elias.walking) return;
    const room = getRoom(state);
    state.elias.targetX = Math.max(40, Math.min(1240, x));
    state.elias.facing = state.elias.targetX >= state.elias.x ? 1 : -1;
    state.elias.pendingAction = null;
    state.elias.walking = true;
  },
  interact(hs) {
    audio.unlock();
    if (state.dialog || state.logbookOpen || state.flags.ended) return;
    if (state.elias.walking) return;
    const room = getRoom(state);
    state.elias.targetX = hs.standX;
    state.elias.facing = hs.standX >= state.elias.x ? 1 : -1;
    state.elias.pendingAction = { kind: 'hotspot', hotspotId: hs.id };
    state.elias.walking = true;
    state.hotspotsExamined.add(hs.id);
    audio.click();
  },
  examine(hs) {
    audio.unlock();
    if (state.dialog || state.logbookOpen || state.flags.ended) return;
    state.hotspotsExamined.add(hs.id);
    state.elias.facing = hs.standX >= state.elias.x ? 1 : -1;
    say(state, hs.look);
    audio.click();
    saveGame(state);
  },
  openLogbook() { audio.unlock(); state.logbookOpen = true; audio.click(); },
  closeLogbook() { state.logbookOpen = false; audio.click(); saveGame(state); },
  closeDialog() { state.dialog = null; state.speaker = ''; audio.click(); saveGame(state); },
  hint() {
    audio.unlock();
    state.hintsUsed += 1;
    state.hintLevel = Math.min(3, (state.hintLevel || 0) + 1);
    say(state, hintText(state));
    audio.bell();
    saveGame(state);
  },
  chooseTopic(topicId) {
    if (!state.dialog) return;
    const npcId = state.dialog.npcId;
    const res = topicResponse(npcId, topicId, state);
    state.topicsHeard.add(npcId + ':' + topicId);
    state.dialog.lines = res.lines;
    state.dialog.chosen = topicId;
    say(state, res.lines[0], npcId === 'mara' ? 'MARA' : 'TOMAS');
    audio.bell();
    saveGame(state);
  },
  playAgain() {
    clearSave();
    state = createState();
    say(state, 'Storm night again. Read the logbook, gather your tools, and light the lamp before the Petrel finds the reef.');
    audio.success();
    saveGame(state);
  },
};

function roomTransition(hs) {
  const to = hs.exitTo;
  if (to === 'boathouse' && state.room === 'cottage' && !state.flags.boathouseUnlocked) {
    say(state, 'The yard door is chained shut. Your brass key should fit.');
    return false;
  }
  if (to === 'cliff' && state.room === 'boathouse' && !state.flags.ropeTied) {
    say(state, 'The cliff path is slick with spray. Tie a rope to the iron ring before you trust it.');
    return false;
  }
  if (to === 'lamp' && state.room === 'stairwell' && !state.flags.footholdsDone) {
    say(state, 'The lamp room waits above — but the crossing below comes first.');
    return false;
  }
  state.room = to;
  const room = getRoom(state);
  state.elias.x = hs.standX >= room.eliasStartX ? room.eliasStartX : 1160;
  state.elias.targetX = state.elias.x;
  state.elias.walking = false;
  state.elias.pendingAction = null;
  state.hotspotsExamined.add(hs.id);
  const greetings = {
    boathouse: 'The boathouse smells of tar and fish. Tomas is coiling rope by the workbench.',
    cliff: 'Wind tears at the cliff path. Out at sea, the Petrel’s lights ride the swell toward the reef.',
    stairwell: 'The stairwell spirals up. A notice board flutters with the keeper’s maintenance notes.',
    lamp: 'The lamp room: reservoir, gear housing, the great lens, and three mirrors aimed at the glass.',
    cottage: 'Back in the cottage. The stove ticks; the radio waits.',
  };
  say(state, greetings[to] || '');
  audio.click();
  saveGame(state);
  return true;
}

function openDialog(npcId) {
  state.dialog = {
    npcId,
    lines: openingDialog(npcId, state),
    topics: npcId === 'mara' ? MARA_TOPICS : TOMAS_TOPICS,
    chosen: null,
  };
  say(state, state.dialog.lines[0], npcId === 'mara' ? 'MARA' : 'TOMAS');
  audio.bell();
  saveGame(state);
}

function actOnHotspot(hs) {
  if (hs.exitTo) { roomTransition(hs); return; }
  if (hs.npc) {
    if (hs.npc === 'mara') state.flags.maraMet = true;
    if (hs.npc === 'tomas') state.flags.tomasMet = true;
    openDialog(hs.npc);
    return;
  }
  if (hs.takeItem) {
    if (hasItem(state, hs.takeItem)) { say(state, 'Already in your pocket.'); return; }
    addItem(state, hs.takeItem);
    say(state, 'Taken: ' + ITEMS[hs.takeItem].name + '.');
    audio.take();
    saveGame(state);
    return;
  }
  if (hs.id === 'logbook') { dispatch.openLogbook(); return; }
  if (hs.id === 'stove') {
    if (!hasItem(state, 'thermos') && !state.flags.thermosGiven) {
      say(state, 'The kettle sings. Take the thermos first — Tomas would bless hot tea.');
    } else if (state.flags.thermosGiven) {
      say(state, 'The kettle rests. Tomas has his tea; the rope is yours.');
    } else {
      say(state, 'The thermos is full and steaming. Tomas, out in the boathouse, could use it.');
    }
    return;
  }
  if (hs.id === 'window') {
    say(state, 'Beyond the glass: black water, white teeth of reef, and the Petrel’s lights, nearer than before.');
    return;
  }
  if (hs.id === 'radio') { state.flags.maraMet = true; openDialog('mara'); return; }
  if (hs.id === 'workbench') {
    say(state, 'Rope ends, fishhooks, and Tomas’s careful knots. He watches you, shivering in his sweater.');
    return;
  }
  if (hs.id === 'petrelView') {
    say(state, 'The Petrel rides the swell toward the reef teeth. Without the beam, she will find them in the dark.');
    return;
  }
  if (hs.id === 'noticeBoard') {
    state.flags.noticeRead = true;
    say(state, 'The notice reads: "Mirror angles — ONE 45°, TWO 135°, THREE 90°. Then, and only then, light the lamp."');
    audio.bell();
    saveGame(state);
    return;
  }
  if (hs.id === 'ironRing') {
    if (state.flags.ropeTied) { say(state, 'The rope is tied fast to the ring, humming in the wind. The cliff path is safe to walk.'); return; }
    if (hasItem(state, 'rope')) {
      const res = useItemOnTarget(state, 'rope', hs.id);
      say(state, res.text);
      if (res.ok) audio.success();
      saveGame(state);
      return;
    }
    say(state, 'An iron ring set in stone. A rope here would make the cliff path safe. Tomas keeps rope in the boathouse.');
    return;
  }
  if (hs.id === 'stoneAnchor') {
    if (state.flags.footholdsDone) { say(state, 'The crossing is behind you. The stones hold their song.'); return; }
    state.footholdStep = 0;
    say(state, 'The anchor stone resets the song. The crossing starts over: gull, wave, star, shell.');
    audio.slip();
    saveGame(state);
    return;
  }
  if (hs.stoneId) {
    if (state.flags.footholdsDone) { say(state, 'You already crossed. The stairwell waits above.'); return; }
    if (!hasItem(state, 'stormLantern')) {
      say(state, 'The footholds vanish in the dark. You need your storm lantern to read the carvings.');
      return;
    }
    const expected = FOOTHOLD_SONG[state.footholdStep];
    if (hs.stoneId === expected) {
      state.footholdStep += 1;
      if (state.footholdStep >= FOOTHOLD_SONG.length) {
        state.flags.footholdsDone = true;
        say(state, 'Gull, wave, star, shell — the last stone clicks under your boot. The wreck chest and the stairwell are yours.');
        audio.success();
      } else {
        say(state, 'The ' + hs.stoneId + ' stone holds. The song continues: ' + FOOTHOLD_SONG.slice(0, state.footholdStep).join(', ') + '…');
        audio.bell();
      }
    } else {
      state.footholdStep = 0;
      say(state, 'Wrong stone — it shifts and you scramble back to the start. The song is gull, wave, star, shell.');
      audio.slip();
    }
    saveGame(state);
    return;
  }
  if (hs.id === 'wreckChest') {
    if (hasItem(state, 'spareLens') || state.flags.lensIn) { say(state, 'The chest is empty but for wet straw. The spare lens is already yours.'); return; }
    if (!state.flags.footholdsDone) { say(state, 'The wreck chest waits across the footholds. Cross first.'); return; }
    addItem(state, 'spareLens');
    say(state, 'Inside the wreck chest, wrapped in oilcloth: a spare Fresnel lens, whole and gleaming. Taken.');
    audio.take();
    saveGame(state);
    return;
  }
  if (hs.mirrorIndex != null) {
    const i = hs.mirrorIndex;
    state.mirrors[i] = (state.mirrors[i] + 1) % 4;
    say(state, 'Mirror ' + ['One', 'Two', 'Three'][i] + ' clicks to ' + MIRROR_LABELS[state.mirrors[i]] + '.');
    audio.mirror();
    saveGame(state);
    return;
  }
  if (hs.id === 'burner') {
    if (state.flags.lampLit) { say(state, 'The lamp burns steady. The Petrel is safe.'); return; }
    const check = canLightLamp(state);
    if (!check.ok) { say(state, check.reason); audio.slip(); return; }
    lightLamp(state);
    say(state, 'Oil, gear, lens, mirrors — the lamp catches with a soft whump. The beam spears the storm!', 'MARA');
    audio.light();
    saveGame(state);
    return;
  }
  if (hs.installTarget) {
    const item = state.selectedItem || autoUseForTarget(state, hs.installTarget);
    if (item) {
      const res = useItemOnTarget(state, item, hs.installTarget);
      say(state, res.text);
      if (res.ok) { audio.success(); state.selectedItem = null; }
      saveGame(state);
      return;
    }
    if (hs.installTarget === 'reservoir') say(state, state.flags.oilIn ? 'The reservoir is full of lamp oil.' : 'The reservoir is dry. It wants the oil can from the boathouse.');
    else if (hs.installTarget === 'gearHousing') say(state, state.flags.gearIn ? 'The spare gear turns sweetly in its housing.' : 'The gear housing is empty. The spare gear hangs in the boathouse.');
    else if (hs.installTarget === 'lensMount') say(state, state.flags.lensIn ? 'The Fresnel lens sits true in its mount.' : 'The lens mount is empty. A spare lens rests in the wreck chest across the footholds.');
    return;
  }
  say(state, hs.look);
}

function update(dt) {
  state.time += dt;
  const elias = state.elias;
  if (elias.walking) {
    const dx = elias.targetX - elias.x;
    const step = 260 * dt;
    if (Math.abs(dx) <= step) {
      elias.x = elias.targetX;
      elias.walking = false;
      const pending = elias.pendingAction;
      elias.pendingAction = null;
      if (pending && pending.kind === 'hotspot') {
        const hs = getHotspots(state).find((h) => h.id === pending.hotspotId);
        if (hs) actOnHotspot(hs);
      }
    } else {
      elias.x += Math.sign(dx) * step;
      elias.walkPhase += dt * 9;
      elias.facing = dx > 0 ? 1 : -1;
    }
  } else {
    elias.walkPhase += dt * 0.6;
  }
  if (state.flags.lampLit && !state.flags.ended) {
    state.finaleTimer = (state.finaleTimer || 0) + dt;
    if (state.finaleTimer > 1.2) {
      state.flags.ended = true;
      saveGame(state);
    }
  }
}

function eliasGroundY() {
  if (state.shotName === 'cliff' && state.room === 'cliff') return 516;
  return getRoom(state).walkY;
}

function eliasScale() {
  if (state.shotName === 'cover' && state.room === 'lamp') return 1.32;
  return 1;
}

function render() {
  const t = state.time;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  paintRoom(ctx, state, t);
  const hotspots = getHotspots(state);
  if (!state.dialog && !state.logbookOpen && !state.flags.ended) {
    drawHotspotMarkers(ctx, state, hotspots, ui.hoverId, ui.tabId, t);
  }
  if (state.room === 'boathouse') {
    const hs = hotspots.find((h) => h.id === 'tomas');
    if (hs) drawTomas(ctx, hs.x + hs.w / 2, getRoom(state).walkY, t, state.flags.thermosGiven);
  }
  if (state.dialog && state.dialog.npcId === 'mara') {
    drawMaraStation(ctx, 24, 24, 292, 200, t, state.flags.lampLit);
  }
  drawElias(ctx, state.elias.x, eliasGroundY(), state.elias.walkPhase, state.elias.facing, hasItem(state, 'stormLantern'), t, eliasScale());
  if (state.flags.lampLit && state.room === 'lamp') paintFinaleBeam(ctx, state, t);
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
  if (state.shotName === 'cover') drawTitleBanner(ctx);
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
    const hs = getHotspots(state).find((h) => h.id === id) || ALL_HOTSPOTS.find((h) => h.id === id);
    if (!hs) return null;
    return { x: hs.x + hs.w / 2, y: hs.y + hs.h / 2, standX: hs.standX };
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
      walking: state.elias.walking,
      eliasX: state.elias.x,
      beamReach: beamReach(state.mirrors),
    };
  },
};

if (shot) {
  audio.setMuted(true);
  applyShot(state, ui, shot);
  state.time = 3.4;
  for (let i = 0; i < 40; i++) update(1 / 60);
  render();
  window.__shotReady = true;
} else {
  say(state, 'Storm night. Read the logbook, gather your tools, and light the lamp before the Petrel finds the reef.');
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
