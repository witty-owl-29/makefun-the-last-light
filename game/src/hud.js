// hud.js — message bar, inventory strip, counters, hover labels, the cursor,
// dialog and logbook panels, finale overlay, title banner.

import { currentObjective, lampPartsInstalled, petrelMinutesOut, logbookEntries } from './state.js';
import { ITEMS, drawItemIcon } from './inventory.js';
import { totalHotspotCount } from './rooms.js';

export const SCENE_H = 600;
export const MESSAGE_Y = 600;
export const HUD_Y = 652;

export function inventorySlotRect(index) {
  return { x: 384 + index * 98, y: 682, w: 90, h: 106 };
}
export function logbookButtonRect() { return { x: 1096, y: 664, w: 168, h: 50 }; }
export function hintButtonRect() { return { x: 1096, y: 722, w: 168, h: 50 }; }
// v4: topics sit as three chips in one row, so the dialog panel stays low
// and the painted room keeps the frame.
export function dialogTopicRect(index) { return { x: 384 + index * 290, y: 542, w: 280, h: 34 }; }
export function dialogCloseRect() { return { x: 1186, y: 438, w: 56, h: 30 }; }
export function logbookCloseRect() { return { x: 940, y: 120, w: 64, h: 40 }; }
export function playAgainRect() { return { x: 1064, y: 546, w: 180, h: 40 }; }

function panel(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
}

function wrapText(ctx, value, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(value).split(' ');
  let line = ''; let lines = 0;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight); lines += 1; line = word;
      if (lines >= maxLines) return lines;
    } else line = test;
  }
  if (line && lines < maxLines) { ctx.fillText(line, x, y + lines * lineHeight); lines += 1; }
  return lines;
}

export function drawMessageBar(ctx, state) {
  ctx.fillStyle = '#101828'; ctx.fillRect(0, MESSAGE_Y, 1280, 52);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, MESSAGE_Y); ctx.lineTo(1280, MESSAGE_Y); ctx.stroke();
  ctx.fillStyle = '#f2e4c8'; ctx.font = '20px Georgia'; ctx.textAlign = 'left';
  const line = state.speaker ? state.speaker + ': ' + state.message : state.message;
  wrapText(ctx, line, 18, MESSAGE_Y + 33, 1244, 24, 1);
}

export function drawHud(ctx, state) {
  ctx.fillStyle = '#0d1524'; ctx.fillRect(0, HUD_Y, 1280, 148);
  ctx.strokeStyle = '#33405c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, HUD_Y); ctx.lineTo(1280, HUD_Y); ctx.stroke();
  // objective + counters, left
  ctx.fillStyle = '#ffd873'; ctx.font = 'bold 17px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('OBJECTIVE', 16, HUD_Y + 26);
  ctx.fillStyle = '#f2e4c8'; ctx.font = '18px Georgia';
  wrapText(ctx, currentObjective(state), 16, HUD_Y + 50, 348, 21, 3);
  ctx.fillStyle = '#9fd8ef'; ctx.font = 'bold 19px Georgia';
  ctx.fillText('Lamp parts ' + lampPartsInstalled(state) + '/3', 16, HUD_Y + 122);
  ctx.fillStyle = state.flags.lampLit ? '#a8e6a1' : '#ff9d8a';
  const petrel = state.flags.lampLit ? 'Petrel: SAFE' : 'Petrel: ' + petrelMinutesOut(state) + ' min out';
  ctx.fillText(petrel, 190, HUD_Y + 122);
  ctx.fillStyle = '#c9d6e8'; ctx.font = '16px Georgia';
  ctx.fillText('Hints used: ' + state.hintsUsed, 16, HUD_Y + 142);
  // inventory strip
  ctx.fillStyle = '#ffd873'; ctx.font = 'bold 17px Georgia';
  ctx.fillText('INVENTORY — click item, then target (keys 1-7)', 384, HUD_Y + 22);
  state.inventory.forEach((itemId, i) => {
    const r = inventorySlotRect(i);
    const selected = state.selectedItem === itemId;
    ctx.fillStyle = selected ? '#3a4a2e' : '#1a2639';
    ctx.fillRect(r.x, r.y + 8, r.w, r.h - 8);
    ctx.strokeStyle = selected ? '#ffd873' : '#46587a'; ctx.lineWidth = selected ? 4 : 2;
    ctx.strokeRect(r.x, r.y + 8, r.w, r.h - 8);
    drawItemIcon(ctx, itemId, r.x + r.w / 2, r.y + 44, 1.1);
    ctx.fillStyle = '#f2e4c8'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
    ctx.fillText(ITEMS[itemId].name, r.x + r.w / 2, r.y + 92);
    ctx.fillStyle = '#8fa2ba'; ctx.font = '13px Georgia';
    ctx.fillText(String(i + 1), r.x + 12, r.y + 26);
    ctx.textAlign = 'left';
  });
  if (state.inventory.length === 0) {
    ctx.fillStyle = '#8fa2ba'; ctx.font = '18px Georgia';
    ctx.fillText('Empty pockets. The cottage holds your tools.', 384, HUD_Y + 70);
  }
  // buttons
  const lb = logbookButtonRect(); const hb = hintButtonRect();
  ctx.fillStyle = '#24365a'; ctx.fillRect(lb.x, lb.y, lb.w, lb.h);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 2; ctx.strokeRect(lb.x, lb.y, lb.w, lb.h);
  ctx.fillStyle = '#f2e4c8'; ctx.font = 'bold 19px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('LOGBOOK (L)', lb.x + lb.w / 2, lb.y + 32);
  ctx.fillStyle = '#24365a'; ctx.fillRect(hb.x, hb.y, hb.w, hb.h);
  ctx.strokeRect(hb.x, hb.y, hb.w, hb.h);
  ctx.fillStyle = '#f2e4c8';
  ctx.fillText('HINT (H)', hb.x + hb.w / 2, hb.y + 32);
  ctx.textAlign = 'left';
}

// Hotspots read as usable: a soft breathing glow on every one, bright corner
// brackets on the one under the cursor (or reached by Tab).
export function drawHotspotMarkers(ctx, state, hotspots, hoverId, tabId, t) {
  hotspots.forEach((hs) => {
    const active = hs.id === hoverId || hs.id === tabId;
    if (!active) {
      const pulse = 0.055 + Math.sin(t * 2.4 + hs.x * 0.01) * 0.025;
      ctx.fillStyle = 'rgba(255,214,110,' + pulse + ')';
      ctx.beginPath(); ctx.roundRect(hs.x + 3, hs.y + 3, hs.w - 6, hs.h - 6, 10); ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,110,0.16)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(hs.x + 3, hs.y + 3, hs.w - 6, hs.h - 6, 10); ctx.stroke();
      return;
    }
    ctx.fillStyle = 'rgba(255,214,110,0.16)';
    ctx.beginPath(); ctx.roundRect(hs.x + 2, hs.y + 2, hs.w - 4, hs.h - 4, 10); ctx.fill();
    ctx.strokeStyle = '#ffd873';
    ctx.lineWidth = 3.4;
    const c = 15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hs.x, hs.y + c); ctx.lineTo(hs.x, hs.y); ctx.lineTo(hs.x + c, hs.y);
    ctx.moveTo(hs.x + hs.w - c, hs.y); ctx.lineTo(hs.x + hs.w, hs.y); ctx.lineTo(hs.x + hs.w, hs.y + c);
    ctx.moveTo(hs.x + hs.w, hs.y + hs.h - c); ctx.lineTo(hs.x + hs.w, hs.y + hs.h); ctx.lineTo(hs.x + hs.w - c, hs.y + hs.h);
    ctx.moveTo(hs.x + c, hs.y + hs.h); ctx.lineTo(hs.x, hs.y + hs.h); ctx.lineTo(hs.x, hs.y + hs.h - c);
    ctx.stroke();
  });
}

const LABEL_H = 34;

// The hover label rides beside the cursor, clamped inside the frame with padding.
export function drawHoverLabel(ctx, label, mouseX, mouseY, hs) {
  ctx.font = 'bold 20px Georgia';
  const w = ctx.measureText(label).width + 24;
  let x = mouseX + 22;
  let y = mouseY - 46;
  if (hs && mouseX === 0 && mouseY === 0) { x = hs.x + hs.w / 2 - w / 2; y = hs.y - 46; }
  x = Math.min(Math.max(x, 10), 1280 - w - 10);
  y = Math.min(Math.max(y, 10), SCENE_H - LABEL_H - 8);
  ctx.fillStyle = 'rgba(13,21,36,0.95)'; ctx.fillRect(x, y, w, LABEL_H);
  ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, LABEL_H);
  ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + 24);
  ctx.textAlign = 'left';
  return { x, y, w, h: LABEL_H };
}

// The game's own cursor: a brass-ringed arrow that says what answers back.
export function drawCursor(ctx, x, y, active, t) {
  if (active) {
    const pulse = 11 + Math.sin(t * 5) * 1.6;
    ctx.strokeStyle = 'rgba(255,216,115,0.9)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x + 2, y + 2, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,216,115,0.18)';
    ctx.beginPath(); ctx.arc(x + 2, y + 2, pulse, 0, Math.PI * 2); ctx.fill();
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = active ? '#ffe9a8' : '#f2e4c8';
  ctx.strokeStyle = '#101828'; ctx.lineWidth = 2.2; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 24);
  ctx.lineTo(6.5, 18.5);
  ctx.lineTo(10.5, 27);
  ctx.lineTo(14.5, 25.4);
  ctx.lineTo(10.6, 17.4);
  ctx.lineTo(17.5, 17.4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawSpeakerPortrait(ctx, npcId, x, y, size) {
  const s = size || 76;
  ctx.fillStyle = '#1d2c46'; ctx.fillRect(x, y, s, s);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3; ctx.strokeRect(x, y, s, s);
  const cx = x + s / 2; const cy = y + s * 0.52;
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(cx, cy - s * 0.1, s * 0.17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,28,0.85)';
  ctx.beginPath(); ctx.arc(cx - s * 0.06, cy - s * 0.14, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + s * 0.06, cy - s * 0.14, 1.8, 0, Math.PI * 2); ctx.fill();
  if (npcId === 'mara') {
    ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - s * 0.13, s * 0.22, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(cx - s * 0.26, cy - s * 0.18, 6, 12); ctx.fillRect(cx + s * 0.18, cy - s * 0.18, 6, 12);
    ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + s * 0.2, cy - s * 0.04); ctx.lineTo(cx + s * 0.09, cy + s * 0.04); ctx.stroke();
    ctx.fillStyle = '#7a4a5e';
    ctx.beginPath(); ctx.moveTo(cx - s * 0.26, y + s); ctx.lineTo(cx - s * 0.18, cy + s * 0.18); ctx.lineTo(cx + s * 0.18, cy + s * 0.18); ctx.lineTo(cx + s * 0.26, y + s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(159,216,239,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + s - 14, y + 16, 5, -0.7, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s - 14, y + 16, 10, -0.7, 0.9); ctx.stroke();
    ctx.fillStyle = '#9fd8ef'; ctx.beginPath(); ctx.arc(x + s - 14, y + 16, 2.4, 0, Math.PI * 2); ctx.fill();
  } else if (npcId === 'tomas') {
    ctx.fillStyle = '#cfd4da';
    ctx.beginPath(); ctx.ellipse(cx, cy + s * 0.05, s * 0.13, s * 0.16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a3d2b';
    ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.25, s * 0.21, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - s * 0.17, cy - s * 0.35, s * 0.34, 9);
    ctx.fillStyle = '#4a5a74';
    ctx.beginPath(); ctx.moveTo(cx - s * 0.28, y + s); ctx.lineTo(cx - s * 0.19, cy + s * 0.19); ctx.lineTo(cx + s * 0.19, cy + s * 0.19); ctx.lineTo(cx + s * 0.28, y + s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(220,232,245,0.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - s * 0.2, cy + s * 0.36); ctx.lineTo(cx + s * 0.2, cy + s * 0.36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - s * 0.23, cy + s * 0.48); ctx.lineTo(cx + s * 0.23, cy + s * 0.48); ctx.stroke();
  }
}

// The dialog panel sits low and wide so the room — and Mara's station inset —
// stay visible above it. v4: a slimmer panel (top at 430, not 390) with the
// three topics as one row of chips; the desk, radio and storm chart stay in
// the picture above it.
export function drawDialogPanel(ctx, state) {
  if (!state.dialog) return;
  panel(ctx, 360, 430, 890, 164, 'rgba(16,24,40,0.97)');
  drawSpeakerPortrait(ctx, state.dialog.npcId, 378, 442, 58);
  const npcName = state.dialog.npcId === 'mara' ? 'MARA — HARBOR RADIO' : 'TOMAS — FISHER';
  ctx.fillStyle = '#ffd873'; ctx.font = 'bold 21px Georgia'; ctx.textAlign = 'left';
  ctx.fillText(npcName, 448, 462);
  const close = dialogCloseRect();
  ctx.fillStyle = '#5e2e2e'; ctx.fillRect(close.x, close.y, close.w, close.h);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 17px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('ESC', close.x + close.w / 2, close.y + 21);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f2e4c8'; ctx.font = '18px Georgia';
  let y = 484;
  state.dialog.lines.forEach((line) => { y += wrapText(ctx, line, 448, y, 782, 20, 2) * 20 + 1; });
  ctx.fillStyle = '#9fd8ef'; ctx.font = 'bold 15px Georgia';
  ctx.fillText('ASK ABOUT:', 386, 534);
  state.dialog.topics.forEach((topic, i) => {
    const r = dialogTopicRect(i);
    const heard = state.topicsHeard.has(state.dialog.npcId + ':' + topic.id);
    ctx.fillStyle = state.dialog.chosen === topic.id ? '#3a4a2e' : '#24365a';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 2; ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.fillStyle = '#f2e4c8'; ctx.font = 'bold 17px Georgia'; ctx.textAlign = 'center';
    ctx.fillText((i + 1) + '. ' + topic.label + (heard ? '  ✓' : ''), r.x + r.w / 2, r.y + 23);
    ctx.textAlign = 'left';
  });
}

export function drawLogbookPanel(ctx, state) {
  if (!state.logbookOpen) return;
  panel(ctx, 240, 100, 800, 460, 'rgba(24,18,12,0.98)');
  ctx.fillStyle = '#ffd873'; ctx.font = 'bold 26px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('KEEPER LOGBOOK', 280, 148);
  const close = logbookCloseRect();
  ctx.fillStyle = '#5e2e2e'; ctx.fillRect(close.x, close.y, close.w, close.h);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 20px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('ESC', close.x + close.w / 2, close.y + 27);
  ctx.textAlign = 'left';
  let y = 186;
  logbookEntries(state).forEach((entry) => {
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 19px Georgia';
    ctx.fillText(entry.title, 280, y); y += 24;
    ctx.fillStyle = '#e8dcc0'; ctx.font = '17px Georgia';
    y += wrapText(ctx, entry.text, 280, y, 720, 21, 3) * 21 + 12;
  });
  ctx.fillStyle = '#8fa2ba'; ctx.font = '16px Georgia';
  ctx.fillText('New entries appear as the night unfolds. Press L or Esc to close.', 280, 536);
}

export function finaleStats(state) {
  const elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
  const mm = Math.floor(elapsed / 60); const ss = elapsed % 60;
  return {
    time: mm + ':' + String(ss).padStart(2, '0'),
    hints: state.hintsUsed,
    examined: state.hotspotsExamined.size,
    total: totalHotspotCount(),
    topics: state.topicsHeard.size,
  };
}

export function drawFinaleOverlay(ctx, state) {
  if (!state.flags.ended) return;
  // The ending stays outside: a banner crowns the scene, a stats strip
  // grounds it, and the beam, the lens and the turning ship hold the middle.
  ctx.fillStyle = '#080d18'; ctx.fillRect(0, 0, 1280, 104);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 104); ctx.lineTo(1280, 104); ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 44px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('THE LAMP IS LIT', 640, 52);
  ctx.fillStyle = '#f2e4c8'; ctx.font = '19px Georgia';
  ctx.fillText('The beam sweeps the storm water — and the Petrel turns, slow as a held breath let go.', 640, 84);
  const stats = finaleStats(state);
  panel(ctx, 16, 536, 1248, 58, 'rgba(13,21,36,0.94)');
  ctx.fillStyle = '#9fd8ef'; ctx.font = 'bold 19px Georgia'; ctx.textAlign = 'left';
  const line = 'Time ' + stats.time + '  ·  Hotspots examined ' + stats.examined + '/' + stats.total
    + '  ·  Topics heard ' + stats.topics + '/6  ·  Lamp parts 3/3  ·  Petrel SAFE  ·  Hints ' + stats.hints;
  ctx.fillText(line, 36, 573);
  const r = playAgainRect();
  ctx.fillStyle = '#3a5a2e'; ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 3; ctx.strokeRect(r.x, r.y, r.w, r.h);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 20px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('PLAY AGAIN', r.x + r.w / 2, r.y + 27);
  ctx.textAlign = 'left';
}

// A slimmer banner than v1: the painted scene carries the cover, the title crowns it.
export function drawTitleBanner(ctx) {
  const grad = ctx.createLinearGradient(0, 14, 0, 118);
  grad.addColorStop(0, 'rgba(8,13,24,1)');
  grad.addColorStop(1, 'rgba(8,13,24,0.99)');
  ctx.fillStyle = grad; ctx.fillRect(0, 14, 1280, 104);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(1280, 14); ctx.moveTo(0, 118); ctx.lineTo(1280, 118); ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 52px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('THE LAST LIGHT', 640, 74);
  ctx.fillStyle = '#f2e4c8'; ctx.font = 'bold 22px Georgia';
  ctx.fillText('Light the lamp before the ship hits the reef', 640, 106);
  ctx.textAlign = 'left';
}
