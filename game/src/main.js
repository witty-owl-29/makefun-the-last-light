// main.js — boot, game loop, walking, and interaction dispatch for The Last Light.

import { createState, hasItem, giveItem, hintText, saveState, loadState, clearSave, lampPartsInstalled } from './state.js';
import { ROOMS, roomHotspots, findHotspot, hotspotLabel } from './rooms.js';
import { paintRoom } from './art.js';
import { drawElias, drawTomas } from './actors.js';
import { openDialog, chooseTopic, giveThermosToTomas } from './dialog.js';
import { useItemOnTarget, autoUseForTarget, itemName } from './inventory.js';
import { clickFoothold, rotateMirror, lightLamp } from './puzzles.js';
import { drawMessageBar, drawHud, drawHotspotMarkers, drawHotspotLabel, drawHotspotLabels, drawDialogPanel, drawLogbookPanel, drawFinaleOverlay, drawTitleBanner, inventorySlotRect, dialogTopicRect } from './hud.js';
import { attachInput, clickTarget, cycleHotspot } from './input.js';
import { parseShotParams, applyShot } from './shots.js';
import { setMuted, playClick, playTake, playBell, playSuccess, playSlip, playMirror } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = createState();
const ui = { hoverId: null, tabId: null, tabIndex: -1, mouseX: 0, mouseY: 0 };

const { shot } = parseShotParams();
if (shot) {
  setMuted(true);
  applyShot(state, shot);
} else {
  loadState(state);
  state.message = 'The lamp is dead. The storm is rising. Read the logbook.';
}

function say(text, speaker) {
  state.message = text;
  state.speaker = speaker || '';
}

function goToRoom(roomId, entryX) {
  state.room = roomId;
  state.eliasX = entryX; state.eliasTargetX = entryX;
  state.pendingHotspot = null;
  ui.tabId = null; ui.tabIndex = -1;
  say(ROOMS[roomId].title + '. ' + roomWelcome(roomId));
  playClick();
}

function roomWelcome(roomId) {
  if (roomId === 'cottage') return 'Firelight, a radio, and a logbook that knows the night.';
  if (roomId === 'boathouse') return 'Tar, rope and Tomas. The spare parts live here.';
  if (roomId === 'cliff') return 'Wind, surf, and five carved stones.';
  if (roomId === 'stairwell') return 'Stone steps and the keepers’ pinned wisdom.';
  return 'The dead lamp waits. Oil, gear, lens — then the mirrors.';
}

function takeItem(itemId, text) {
  giveItem(state, itemId);
  say(text);
  playTake();
}

function useSelectedOn(hotspot) {
  const itemId = state.selectedItem;
  if (!itemId) return false;
  const result = useItemOnTarget(state, itemId, hotspot.id);
  state.selectedItem = null;
  if (result.dialog === 'thermos') {
    say(giveThermosToTomas(state));
    openDialog(state, 'tomas');
    playSuccess();
    return true;
  }
  say(result.text);
  if (result.ok) playSuccess(); else playClick();
  return true;
}

function interactHotspot(hotspot) {
  state.hotspotsExamined.add(hotspot.id);
  if (useSelectedOn(hotspot)) { saveState(state); return; }
  const f = state.flags;
  const id = hotspot.id;
  const autoItem = autoUseForTarget(state, id);
  const autoTargets = ['ironRing', 'reservoir', 'gearHousing', 'lensMount'];
  if (autoItem && autoTargets.includes(id)) {
    const result = useItemOnTarget(state, autoItem, id);
    say(result.text);
    if (result.ok) playSuccess();
    saveState(state);
    return;
  }
  if (id === 'logbook') {
    f.readLogbook = true;
    state.logbookOpen = true;
    say('You open the logbook. The night, explained by forty years of keepers.');
    playClick();
  } else if (id === 'radio') {
    openDialog(state, 'mara');
    say('You key the radio. Mara answers on the first crackle.');
    playBell();
  } else if (id === 'keyHook') {
    if (hasItem(state, 'brassKey')) say(hotspot.look);
    else takeItem('brassKey', 'You take the Brass Key. The boathouse lock is waiting.');
  } else if (id === 'lanternTable') {
    if (hasItem(state, 'stormLantern')) say(hotspot.look);
    else takeItem('stormLantern', 'You take the Storm Lantern. Its light will read what the dark hides.');
  } else if (id === 'thermosShelf') {
    if (hasItem(state, 'thermos') || f.thermosGiven) say('The shelf holds only a ring where the thermos stood.');
    else takeItem('thermos', 'You take the Thermos. Still warm — someone cold will bless you for it.');
  } else if (id === 'yardDoor') {
    if (!f.boathouseUnlocked) {
      if (hasItem(state, 'brassKey')) {
        f.boathouseUnlocked = true;
        say('The brass key turns with a clunk. The boathouse is open.');
        playSuccess();
        goToRoom('boathouse', 130);
      } else {
        say('Locked. The boathouse key hangs on its hook in the cottage.');
        playClick();
      }
    } else goToRoom('boathouse', 130);
  } else if (id === 'stairDoor' || id === 'stairsDown' || id === 'lampStairsDown') {
    goToRoom(id === 'stairDoor' ? 'stairwell' : id === 'stairsDown' ? 'cottage' : 'stairwell', id === 'stairsDown' ? 110 : 1160);
  } else if (id === 'boathouseDoor') {
    goToRoom('cottage', 1180);
  } else if (id === 'cliffDoor') {
    goToRoom('cliff', 110);
  } else if (id === 'cliffBack') {
    goToRoom('boathouse', 1180);
  } else if (id === 'stairsUp') {
    goToRoom('lampRoom', 120);
  } else if (id === 'gearShelf') {
    if (hasItem(state, 'spareGear') || f.gearIn) say('The shelf holds only an oil ring where the gear lay.');
    else takeItem('spareGear', 'You take the Spare Gear. Heavy, true-toothed, ready.');
  } else if (id === 'oilShelf') {
    if (hasItem(state, 'oilCan') || f.oilIn) say('The oil shelf is empty. The lamp has what it needs.');
    else takeItem('oilCan', 'You take the Oil Can. A dry reservoir drinks a whole can.');
  } else if (id === 'tomas') {
    openDialog(state, 'tomas');
    say(f.thermosGiven ? 'Tomas grins through his beard. Tea works wonders.' : 'Tomas nods, shivering. His fingers look numb.');
    playClick();
  } else if (id === 'ropeCoil') {
    if (f.gotRope) say('The hook is empty. The rope is yours now — or already tied.');
    else if (f.thermosGiven) say('Tomas waves at the coil. "Ask me about the rope, keeper. It’s yours."');
    else say('A rescue coil. Tomas guards it with numb fingers. He looks cold enough to bargain.');
  } else if (id === 'ironRing') {
    if (f.ropeTied) say('Your rope holds fast on the iron ring. The way down is open.');
    else say('An iron ring, set deep. It wants a rope — Tomas keeps a rescue coil in the boathouse.');
  } else if (id.startsWith('stone')) {
    const result = clickFoothold(state, id);
    say(result.text);
    if (result.ok) playTake(); else playSlip();
  } else if (id === 'wreckChest') {
    if (f.gotLens) say('The chest holds only salt and old mail, long since turned to lace.');
    else if (f.footholdsDone) {
      f.gotLens = true;
      takeItem('spareLens', 'Inside, wrapped in oilcloth: a whole spare lens! You lift it like a newborn.');
    } else say('The chest sits beyond the foothold stones. Cross by the old song first — gull, wave, star, shell.');
  } else if (id === 'noticeBoard') {
    say('The board reads: Mirror One 45 degrees, Mirror Two 135, Mirror Three 90. In your own hand, from a calmer night.');
    playClick();
  } else if (id === 'mirror1' || id === 'mirror2' || id === 'mirror3') {
    const index = Number(id.slice(-1)) - 1;
    say(rotateMirror(state, index));
    playMirror();
  } else if (id === 'lampBurner') {
    const wasLit = f.lampLit;
    say(lightLamp(state));
    if (f.lampLit && !wasLit) { playSuccess(); playBell(); }
    else playClick();
  } else if (id === 'reservoir') {
    say(f.oilIn ? 'The reservoir glistens full. One of three, done.' : 'Dry as a bone. It wants the oil can from the boathouse.');
  } else if (id === 'gearHousing') {
    say(f.gearIn ? 'The spare gear turns sweetly by hand. Two of three.' : 'The housing gapes. The spare gear is on the boathouse shelf.');
  } else if (id === 'lensMount') {
    say(f.lensIn ? 'The spare lens stands whole and clear. Three of three.' : 'Empty. The wreck chest below the cliff kept a spare lens.');
  } else {
    say(hotspot.look);
    playClick();
  }
  if (lampPartsInstalled(state) === 3 && !f.lampLit) {
    state.message += ' All three parts are in — true the mirrors!';
  }
  saveState(state);
}

function walkToHotspot(hotspot) {
  state.eliasTargetX = hotspot.walkX;
  state.pendingHotspot = hotspot.id;
  state.eliasFacing = hotspot.walkX >= state.eliasX ? 1 : -1;
}

function handleClick(x, y) {
  const target = clickTarget(game, x, y);
  if (target.kind === 'hotspot') {
    walkToHotspot(target.hotspot);
    playClick();
  } else if (target.kind === 'floor') {
    state.eliasTargetX = Math.max(40, Math.min(1240, x));
    state.pendingHotspot = null;
    state.eliasFacing = state.eliasTargetX >= state.eliasX ? 1 : -1;
  } else if (target.kind === 'inventory') {
    const itemId = state.inventory[target.index];
    state.selectedItem = state.selectedItem === itemId ? null : itemId;
    say(state.selectedItem ? itemName(itemId) + ' selected. Click a target to use it.' : 'Item put away.');
    playClick();
  } else if (target.kind === 'topic') {
    const topic = state.dialog.topics[target.index];
    const note = chooseTopic(state, topic.id);
    say(state.dialog.lines.join(' ') + (note ? ' ' + note : ''));
    playClick();
    saveState(state);
  } else if (target.kind === 'closeDialog') {
    state.dialog = null;
    say('You step back. The storm fills the silence.');
  } else if (target.kind === 'logbook') {
    state.logbookOpen = true;
    state.flags.readLogbook = true;
    playClick();
  } else if (target.kind === 'closeLogbook') {
    state.logbookOpen = false;
  } else if (target.kind === 'hint') {
    askHint();
  } else if (target.kind === 'playAgain') {
    clearSave();
    const fresh = createState();
    Object.assign(state, fresh);
    say('A new storm night. The lamp is dead. Read the logbook.');
  }
}

function askHint() {
  say('Hint: ' + hintText(state));
  state.hintsUsed += 1;
  state.hintLevel = Math.min(state.hintLevel + 1, 2);
  playClick();
}

function handleKey(event) {
  const key = event.key;
  if (key === 'Escape') {
    if (state.dialog) { state.dialog = null; say('You step back.'); }
    else if (state.logbookOpen) state.logbookOpen = false;
    else state.selectedItem = null;
    return;
  }
  if (state.dialog) {
    const num = Number(key);
    if (num >= 1 && num <= state.dialog.topics.length) {
      const topic = state.dialog.topics[num - 1];
      const note = chooseTopic(state, topic.id);
      say(state.dialog.lines.join(' ') + (note ? ' ' + note : ''));
      saveState(state);
    }
    return;
  }
  if (state.logbookOpen) {
    if (key === 'l' || key === 'L') state.logbookOpen = false;
    return;
  }
  if (key === 'Tab') {
    event.preventDefault();
    const hs = cycleHotspot(game, event.shiftKey ? -1 : 1);
    if (hs) say(hotspotLabel(hs, state.selectedItem ? itemName(state.selectedItem) : null) + ' — Enter to act.');
  } else if (key === 'Enter' || key === 'e' || key === 'E') {
    const hs = (ui.tabId && findHotspot(state, ui.tabId)) || nearestHotspot();
    if (hs) walkToHotspot(hs);
  } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
    state.eliasTargetX = Math.max(40, state.eliasX - 120); state.pendingHotspot = null; state.eliasFacing = -1;
  } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
    state.eliasTargetX = Math.min(1240, state.eliasX + 120); state.pendingHotspot = null; state.eliasFacing = 1;
  } else if (key === 'h' || key === 'H') {
    askHint();
  } else if (key === 'l' || key === 'L') {
    state.logbookOpen = true; state.flags.readLogbook = true;
  } else {
    const num = Number(key);
    if (num >= 1 && num <= state.inventory.length) {
      const itemId = state.inventory[num - 1];
      state.selectedItem = state.selectedItem === itemId ? null : itemId;
      say(state.selectedItem ? itemName(itemId) + ' selected. Click a target to use it.' : 'Item put away.');
    }
  }
}

function nearestHotspot() {
  let best = null; let bestDist = Infinity;
  roomHotspots(state).forEach((hs) => {
    const dist = Math.abs(hs.walkX - state.eliasX);
    if (dist < bestDist) { bestDist = dist; best = hs; }
  });
  return best;
}

function update(dt) {
  state.frame += 1;
  if (state.flags.ended) state.finaleT += dt;
  const dx = state.eliasTargetX - state.eliasX;
  if (Math.abs(dx) > 4) {
    const step = Math.sign(dx) * Math.min(Math.abs(dx), 300 * dt);
    state.eliasX += step;
    state.walkPhase += dt * 11;
    state.walking = true;
    state.eliasFacing = dx >= 0 ? 1 : -1;
  } else {
    state.walking = false;
    if (state.pendingHotspot) {
      const hs = findHotspot(state, state.pendingHotspot);
      state.pendingHotspot = null;
      if (hs) interactHotspot(hs);
    }
  }
}

function render() {
  const t = state.frame / 60;
  paintRoom(ctx, state, t);
  const hotspots = roomHotspots(state);
  drawHotspotMarkers(ctx, state, hotspots, ui.hoverId, ui.tabId);
  if (state.room === 'boathouse') drawTomas(ctx, 775, ROOMS.boathouse.walkY, t, state.flags.thermosGiven);
  drawElias(ctx, state.eliasX, ROOMS[state.room].walkY, state.walkPhase, state.eliasFacing, hasItem(state, 'stormLantern'), t);
  const selectedName = state.selectedItem ? itemName(state.selectedItem) : null;
  const labelsHidden = Boolean(state.dialog || state.logbookOpen || state.flags.ended);
  if (!labelsHidden && state.shotMode) {
    let stoneIndex = 0;
    const entries = hotspots.map((hs) => {
      const isStone = hs.id.startsWith('stone');
      return {
        hs,
        label: hotspotLabel(hs, null),
        dy: isStone ? (stoneIndex++ % 2) * 44 : 0,
        fontPx: isStone ? 18 : 20,
      };
    });
    drawHotspotLabels(ctx, entries, state.shotMode === 'cover' ? 150 : 8);
  } else if (!labelsHidden) {
    const focusId = ui.hoverId || ui.tabId;
    const focus = focusId ? findHotspot(state, focusId) : null;
    if (focus) drawHotspotLabel(ctx, focus, hotspotLabel(focus, selectedName));
  }
  if (state.shotMode === 'cover') drawTitleBanner(ctx);
  drawMessageBar(ctx, state);
  drawHud(ctx, state);
  drawDialogPanel(ctx, state);
  drawLogbookPanel(ctx, state);
  drawFinaleOverlay(ctx, state);
}

const game = { state, ui, handleClick, handleKey };
attachInput(canvas, game);

window.__game = {
  state,
  ui,
  hotspotCenter(id) {
    const hs = findHotspot(state, id);
    return hs ? { x: hs.x + hs.w / 2, y: hs.y + hs.h / 2 } : null;
  },
  inventoryCenter(index) {
    const r = inventorySlotRect(index);
    return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  },
  topicCenter(index) {
    const r = dialogTopicRect(index);
    return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  },
  snapshot() {
    return {
      room: state.room, inventory: [...state.inventory], flags: { ...state.flags },
      footholdStep: state.footholdStep, mirrors: [...state.mirrors],
      message: state.message, hintsUsed: state.hintsUsed,
      dialog: state.dialog ? state.dialog.npcId : null,
      selectedItem: state.selectedItem, walking: state.walking,
      pending: state.pendingHotspot, eliasX: state.eliasX,
    };
  },
};

if (shot) {
  for (let i = 0; i < 40; i++) { update(1 / 60); }
  render();
  window.__shotReady = true;
} else {
  let last = performance.now();
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
