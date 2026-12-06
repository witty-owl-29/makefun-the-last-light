// input.js — mouse and keyboard: hover labels, click to walk and act, Tab cycling, item keys.

import { roomHotspots } from './rooms.js';
import { inventorySlotRect, logbookButtonRect, hintButtonRect, dialogTopicRect, dialogCloseRect, logbookCloseRect, playAgainRect, SCENE_H } from './hud.js';
import { startAudio } from './audio.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 800,
  };
}

export function hotspotAt(state, x, y) {
  const list = roomHotspots(state);
  for (let i = list.length - 1; i >= 0; i--) {
    const hs = list[i];
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
  }
  return null;
}

function inside(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h;
}

export function attachInput(canvas, game) {
  const state = game.state;
  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPoint(canvas, event);
    game.ui.mouseX = p.x; game.ui.mouseY = p.y;
    const hs = p.y < SCENE_H ? hotspotAt(state, p.x, p.y) : null;
    game.ui.hoverId = hs ? hs.id : null;
    canvas.style.cursor = hs ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (event) => {
    startAudio();
    const p = canvasPoint(canvas, event);
    game.handleClick(p.x, p.y);
  });

  window.addEventListener('keydown', (event) => {
    startAudio();
    game.handleKey(event);
  });
}

export function clickTarget(game, x, y) {
  const state = game.state;
  const p = { x, y };
  if (state.flags.ended) {
    const r = playAgainRect();
    if (inside(p, { x: r.x, y: r.y - 60, w: r.w, h: r.h })) return { kind: 'playAgain' };
  }
  if (state.dialog) {
    if (inside(p, dialogCloseRect())) return { kind: 'closeDialog' };
    for (let i = 0; i < state.dialog.topics.length; i++) {
      if (inside(p, dialogTopicRect(i))) return { kind: 'topic', index: i };
    }
    return { kind: 'none' };
  }
  if (state.logbookOpen) {
    if (inside(p, logbookCloseRect())) return { kind: 'closeLogbook' };
    return { kind: 'none' };
  }
  if (inside(p, logbookButtonRect())) return { kind: 'logbook' };
  if (inside(p, hintButtonRect())) return { kind: 'hint' };
  for (let i = 0; i < state.inventory.length; i++) {
    if (inside(p, inventorySlotRect(i))) return { kind: 'inventory', index: i };
  }
  if (y < SCENE_H) {
    const hs = hotspotAt(state, x, y);
    if (hs) return { kind: 'hotspot', hotspot: hs };
    return { kind: 'floor', x };
  }
  return { kind: 'none' };
}

export function cycleHotspot(game, direction) {
  const list = roomHotspots(game.state);
  if (!list.length) return null;
  game.ui.tabIndex = ((game.ui.tabIndex + direction) % list.length + list.length) % list.length;
  game.ui.tabId = list[game.ui.tabIndex].id;
  return list[game.ui.tabIndex];
}
