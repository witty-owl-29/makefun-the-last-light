// input.js — mouse, keyboard and the answer-back cursor.
// Left click: walk there and use it. Right click: examine it where you stand.
// Tab walks the hotspots; Enter acts; 1-7 pick inventory items.

import { roomHotspots } from './rooms.js';
import {
  inventorySlotRect, logbookButtonRect, hintButtonRect, dialogTopicRect, dialogCloseRect,
  logbookCloseRect, playAgainRect, SCENE_H, MESSAGE_Y,
} from './hud.js';

function inside(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }

export function hotspotAt(state, x, y) {
  const list = roomHotspots(state);
  for (let i = list.length - 1; i >= 0; i--) {
    const hs = list[i];
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
  }
  return null;
}

export function createInput(canvas, dispatch) {
  const ui = {
    hoverId: null, tabId: null, hoverLabel: null,
    mouseX: 0, mouseY: 0, mouseSeen: false,
    clickCount: 0,
  };

  function toCanvas(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function refreshHover(state) {
    if (state.dialog || state.logbookOpen || state.flags.ended) { ui.hoverId = null; ui.hoverLabel = null; return; }
    const hs = ui.mouseY < SCENE_H ? hotspotAt(state, ui.mouseX, ui.mouseY) : null;
    ui.hoverId = hs ? hs.id : null;
    ui.hoverLabel = hs ? hs.verb + ' ' + hs.name : null;
  }

  canvas.addEventListener('mousemove', (e) => {
    const p = toCanvas(e);
    ui.mouseX = p.x; ui.mouseY = p.y; ui.mouseSeen = true;
    refreshHover(dispatch.getState());
  });

  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const state = dispatch.getState();
    if (state.dialog || state.logbookOpen || state.flags.ended) return;
    const p = toCanvas(e);
    ui.mouseX = p.x; ui.mouseY = p.y; ui.mouseSeen = true;
    const hs = p.y < SCENE_H ? hotspotAt(state, p.x, p.y) : null;
    if (hs) dispatch.examine(hs);
  });

  canvas.addEventListener('click', (e) => {
    const state = dispatch.getState();
    const p = toCanvas(e);
    ui.mouseX = p.x; ui.mouseY = p.y; ui.mouseSeen = true;
    ui.clickCount += 1;
    if (state.flags.ended) {
      const r = playAgainRect();
      if (inside(p.x, p.y, { x: r.x, y: r.y - 60, w: r.w, h: r.h })) dispatch.playAgain();
      return;
    }
    if (state.logbookOpen) {
      if (inside(p.x, p.y, logbookCloseRect())) dispatch.closeLogbook();
      return;
    }
    if (state.dialog) {
      if (inside(p.x, p.y, dialogCloseRect())) { dispatch.closeDialog(); return; }
      state.dialog.topics.forEach((topic, i) => {
        if (inside(p.x, p.y, dialogTopicRect(i))) dispatch.chooseTopic(topic.id);
      });
      return;
    }
    if (p.y >= MESSAGE_Y) {
      if (inside(p.x, p.y, logbookButtonRect())) { dispatch.openLogbook(); return; }
      if (inside(p.x, p.y, hintButtonRect())) { dispatch.hint(); return; }
      state.inventory.forEach((itemId, i) => {
        if (inside(p.x, p.y, inventorySlotRect(i))) dispatch.selectItem(itemId);
      });
      return;
    }
    const hs = hotspotAt(state, p.x, p.y);
    if (hs) dispatch.interact(hs);
    else dispatch.walkTo(p.x, p.y);
  });

  document.addEventListener('keydown', (e) => {
    const state = dispatch.getState();
    const key = e.key.toLowerCase();
    if (key === 'escape') {
      if (state.dialog) dispatch.closeDialog();
      else if (state.logbookOpen) dispatch.closeLogbook();
      return;
    }
    if (state.flags.ended) {
      if (key === 'enter') dispatch.playAgain();
      return;
    }
    if (state.logbookOpen) {
      if (key === 'l' || key === 'enter') dispatch.closeLogbook();
      return;
    }
    if (state.dialog) {
      const n = parseInt(key, 10);
      if (n >= 1 && n <= state.dialog.topics.length) dispatch.chooseTopic(state.dialog.topics[n - 1].id);
      return;
    }
    if (key === 'l') { dispatch.openLogbook(); return; }
    if (key === 'h') { dispatch.hint(); return; }
    if (key === 'tab') {
      e.preventDefault();
      const list = roomHotspots(state);
      if (list.length === 0) return;
      const idx = list.findIndex((hs) => hs.id === ui.tabId);
      const next = list[(idx + 1) % list.length];
      ui.tabId = next.id;
      dispatch.say(next.verb + ' ' + next.name + ' — Enter to use.');
      return;
    }
    if (key === 'enter' && ui.tabId) {
      const hs = roomHotspots(state).find((h) => h.id === ui.tabId);
      if (hs) dispatch.interact(hs);
      return;
    }
    const n = parseInt(key, 10);
    if (n >= 1 && n <= state.inventory.length) dispatch.selectItem(state.inventory[n - 1]);
  });

  return ui;
}
