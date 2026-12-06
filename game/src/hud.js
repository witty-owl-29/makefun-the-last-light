// hud.js — inventory strip, objective line, counters, dialog and logbook panels, finale.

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
export function dialogTopicRect(index) { return { x: 240, y: 458 + index * 40, w: 800, h: 34 }; }
export function dialogCloseRect() { return { x: 1004, y: 332, w: 64, h: 36 }; }
export function logbookCloseRect() { return { x: 940, y: 120, w: 64, h: 40 }; }
export function playAgainRect() { return { x: 540, y: 560, w: 200, h: 56 }; }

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
    const name = ITEMS[itemId].name;
    ctx.fillText(name, r.x + r.w / 2, r.y + 92);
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

export function drawHotspotMarkers(ctx, state, hotspots, hoverId, tabId) {
  hotspots.forEach((hs) => {
    const active = hs.id === hoverId || hs.id === tabId;
    ctx.strokeStyle = active ? '#ffd873' : 'rgba(255,214,110,0.5)';
    ctx.lineWidth = active ? 4 : 2;
    const c = 12;
    ctx.beginPath();
    ctx.moveTo(hs.x, hs.y + c); ctx.lineTo(hs.x, hs.y); ctx.lineTo(hs.x + c, hs.y);
    ctx.moveTo(hs.x + hs.w - c, hs.y); ctx.lineTo(hs.x + hs.w, hs.y); ctx.lineTo(hs.x + hs.w, hs.y + c);
    ctx.moveTo(hs.x + hs.w, hs.y + hs.h - c); ctx.lineTo(hs.x + hs.w, hs.y + hs.h); ctx.lineTo(hs.x + hs.w - c, hs.y + hs.h);
    ctx.moveTo(hs.x + c, hs.y + hs.h); ctx.lineTo(hs.x, hs.y + hs.h); ctx.lineTo(hs.x, hs.y + hs.h - c);
    ctx.stroke();
  });
}

const LABEL_H = 34;

export function hotspotLabelRect(ctx, hs, label, opts) {
  const o = opts || {};
  const fontPx = o.fontPx || 20;
  ctx.font = 'bold ' + fontPx + 'px Georgia';
  const w = ctx.measureText(label).width + 22;
  const topLimit = o.topLimit != null ? o.topLimit : 8;
  const aboveY = hs.y - 44 - (o.dy || 0);
  let y = aboveY;
  if (aboveY < topLimit) {
    const belowY = hs.y + hs.h + 8;
    y = belowY + LABEL_H <= SCENE_H - 4 ? belowY : Math.max(aboveY, topLimit);
  }
  y = Math.min(Math.max(y, topLimit), SCENE_H - LABEL_H - 4);
  const x = Math.min(Math.max(hs.x + hs.w / 2 - w / 2, 6), 1280 - w - 6);
  return { x, y, w, h: LABEL_H, fontPx };
}

function labelRectsOverlap(a, b) {
  return a.x < b.x + b.w - 2 && b.x < a.x + a.w - 2 && a.y < b.y + b.h - 2 && b.y < a.y + a.h - 2;
}

function drawLabelRect(ctx, rect, label) {
  ctx.fillStyle = 'rgba(13,21,36,0.94)'; ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 2; ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold ' + rect.fontPx + 'px Georgia'; ctx.textAlign = 'center';
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + 24);
  ctx.textAlign = 'left';
}

export function drawHotspotLabel(ctx, hs, label, opts) {
  drawLabelRect(ctx, hotspotLabelRect(ctx, hs, label, opts), label);
}

export function drawHotspotLabels(ctx, entries, topLimit) {
  const placed = [];
  const shifts = [
    [0, 0], [36, 0], [-36, 0], [72, 0], [-72, 0],
    [0, -44], [0, 44], [36, -44], [-36, -44], [36, 44], [-36, 44],
    [0, -88], [0, 88], [72, -44], [-72, -44], [72, 44], [-72, 44],
  ];
  entries.forEach((entry) => {
    const base = hotspotLabelRect(ctx, entry.hs, entry.label, { dy: entry.dy || 0, fontPx: entry.fontPx, topLimit });
    let chosen = base;
    for (const [dx, dy] of shifts) {
      const cand = { ...base, x: base.x + dx, y: base.y + dy };
      if (cand.x < 6 || cand.x + cand.w > 1274) continue;
      if (cand.y < topLimit || cand.y + cand.h > SCENE_H - 4) continue;
      if (placed.some((p) => labelRectsOverlap(cand, p))) continue;
      chosen = cand;
      break;
    }
    placed.push(chosen);
    drawLabelRect(ctx, chosen, entry.label);
  });
}

function drawSpeakerPortrait(ctx, npcId, x, y) {
  ctx.fillStyle = '#1d2c46'; ctx.fillRect(x, y, 76, 76);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 76, 76);
  const cx = x + 38; const cy = y + 40;
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(cx, cy - 8, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,28,0.85)';
  ctx.beginPath(); ctx.arc(cx - 5, cy - 11, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 5, cy - 11, 1.8, 0, Math.PI * 2); ctx.fill();
  if (npcId === 'mara') {
    ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 10, 17, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(cx - 20, cy - 14, 6, 12); ctx.fillRect(cx + 14, cy - 14, 6, 12);
    ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 16, cy - 3); ctx.lineTo(cx + 7, cy + 3); ctx.stroke();
    ctx.fillStyle = '#7a4a5e';
    ctx.beginPath(); ctx.moveTo(cx - 20, y + 76); ctx.lineTo(cx - 14, cy + 14); ctx.lineTo(cx + 14, cy + 14); ctx.lineTo(cx + 20, y + 76); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(159,216,239,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + 62, y + 16, 5, -0.7, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 62, y + 16, 10, -0.7, 0.9); ctx.stroke();
    ctx.fillStyle = '#9fd8ef'; ctx.beginPath(); ctx.arc(x + 62, y + 16, 2.4, 0, Math.PI * 2); ctx.fill();
  } else if (npcId === 'tomas') {
    ctx.fillStyle = '#cfd4da';
    ctx.beginPath(); ctx.ellipse(cx, cy + 4, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a3d2b';
    ctx.beginPath(); ctx.ellipse(cx, cy - 19, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 13, cy - 27, 26, 9);
    ctx.fillStyle = '#4a5a74';
    ctx.beginPath(); ctx.moveTo(cx - 22, y + 76); ctx.lineTo(cx - 15, cy + 15); ctx.lineTo(cx + 15, cy + 15); ctx.lineTo(cx + 22, y + 76); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(220,232,245,0.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 28); ctx.lineTo(cx + 16, cy + 28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 18, cy + 38); ctx.lineTo(cx + 18, cy + 38); ctx.stroke();
  } else {
    ctx.fillStyle = '#e8e2d4';
    ctx.beginPath(); ctx.ellipse(cx + 3, cy + 3, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#24304a';
    ctx.beginPath(); ctx.ellipse(cx, cy - 20, 21, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy - 21, 12, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#d9a441';
    ctx.beginPath(); ctx.moveTo(cx - 21, y + 76); ctx.lineTo(cx - 15, cy + 14); ctx.lineTo(cx + 15, cy + 14); ctx.lineTo(cx + 21, y + 76); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,233,168,0.95)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 15, cy + 14); ctx.lineTo(cx + 21, y + 74); ctx.stroke();
  }
}

export function drawDialogPanel(ctx, state) {
  if (!state.dialog) return;
  panel(ctx, 200, 320, 880, 270, 'rgba(16,24,40,0.97)');
  drawSpeakerPortrait(ctx, state.dialog.npcId, 240, 334);
  const npcName = state.dialog.npcId === 'mara' ? 'MARA — HARBOR RADIO' : 'TOMAS — FISHER';
  ctx.fillStyle = '#ffd873'; ctx.font = 'bold 23px Georgia'; ctx.textAlign = 'left';
  ctx.fillText(npcName, 332, 356);
  const close = dialogCloseRect();
  ctx.fillStyle = '#5e2e2e'; ctx.fillRect(close.x, close.y, close.w, close.h);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 19px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('ESC', close.x + close.w / 2, close.y + 25);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f2e4c8'; ctx.font = '19px Georgia';
  let y = 384;
  state.dialog.lines.forEach((line) => { y += wrapText(ctx, line, 332, y, 708, 22, 2) * 22 + 4; });
  ctx.fillStyle = '#9fd8ef'; ctx.font = 'bold 17px Georgia';
  ctx.fillText('ASK ABOUT:', 240, 450);
  state.dialog.topics.forEach((topic, i) => {
    const r = dialogTopicRect(i);
    const heard = state.topicsHeard.has(state.dialog.npcId + ':' + topic.id);
    ctx.fillStyle = state.dialog.chosen === topic.id ? '#3a4a2e' : '#24365a';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 2; ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.fillStyle = '#f2e4c8'; ctx.font = 'bold 19px Georgia';
    ctx.fillText((i + 1) + '. ' + topic.label + (heard ? '  ✓' : ''), r.x + 16, r.y + 24);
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
  const elapsed = state.elapsedOverride != null ? state.elapsedOverride : Math.floor((Date.now() - state.startedAt) / 1000);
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
  ctx.fillStyle = 'rgba(10,16,28,0.32)'; ctx.fillRect(0, 0, 1280, 600);
  panel(ctx, 330, 110, 620, 460, '#101828');
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 44px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('THE LAMP IS LIT', 640, 180);
  ctx.fillStyle = '#f2e4c8'; ctx.font = '21px Georgia'; ctx.textAlign = 'left';
  wrapText(ctx, 'The beam sweeps the storm water and the Petrel turns, slow as a held breath let go. Mara’s voice crackles: "There she is — the beam! You did it."', 370, 220, 540, 26, 3);
  const stats = finaleStats(state);
  ctx.font = 'bold 21px Georgia'; ctx.fillStyle = '#9fd8ef'; ctx.textAlign = 'center';
  ctx.fillText('Time: ' + stats.time + '    Hints used: ' + stats.hints, 640, 330);
  ctx.fillText('Hotspots examined: ' + stats.examined + '/' + stats.total + '    Topics heard: ' + stats.topics + '/6', 640, 364);
  ctx.fillStyle = '#e8dcc0'; ctx.font = 'italic 18px Georgia'; ctx.textAlign = 'left';
  wrapText(ctx, 'Logbook, final entry: "The light holds. So does the keeper."', 370, 404, 540, 23, 2);
  const r = playAgainRect();
  ctx.fillStyle = '#3a5a2e'; ctx.fillRect(r.x, r.y - 60, r.w, r.h);
  ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 3; ctx.strokeRect(r.x, r.y - 60, r.w, r.h);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 22px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('PLAY AGAIN', r.x + r.w / 2, r.y - 24);
  ctx.textAlign = 'left';
}

export function drawTitleBanner(ctx) {
  ctx.fillStyle = '#0a101c'; ctx.fillRect(0, 26, 1280, 116);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(1280, 26); ctx.moveTo(0, 142); ctx.lineTo(1280, 142); ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 56px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('THE LAST LIGHT', 640, 90);
  ctx.fillStyle = '#f2e4c8'; ctx.font = 'bold 24px Georgia';
  ctx.fillText('Light the lamp before the ship hits the reef', 640, 126);
  ctx.textAlign = 'left';
}
