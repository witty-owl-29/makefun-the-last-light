// scenery-boathouse.js — paints the boathouse: Tomas's boat on its cradle,
// the gear and oil shelves, the rescue rope, mended nets, and the storm window.

import { makeRng } from './rng.js';
import { hasItem } from './state.js';
import { rect, text, verticalGradient, lightPool, brushTexture, vignette, softShadow, drawRain, drawSea, drawShip, drawDoor, namePlate } from './paint.js';
import { shipScaleFor, roomTitle, drawGearShape } from './scenery-sea.js';

// A small storm window over Tomas's corner: rain, reef foam, the Petrel's lights.
function drawStormWindow(ctx, state, t) {
  const wx = 856; const wy = 92; const ww = 158; const wh = 152;
  rect(ctx, wx, wy, ww, wh, '#16263e');
  ctx.save();
  ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, wy, wy + wh, [[0, '#24405e'], [1, '#16263e']]);
  ctx.fillRect(wx, wy, ww, wh);
  drawSea(ctx, t, wy + 92);
  drawShip(ctx, wx + 79, wy + 100, shipScaleFor(state) * 0.55, state.flags.lampLit, t);
  // reef teeth under the ship
  ctx.fillStyle = '#0e1a2c';
  ctx.beginPath();
  ctx.moveTo(wx + 30, wy + 128); ctx.lineTo(wx + 48, wy + 112); ctx.lineTo(wx + 62, wy + 128);
  ctx.lineTo(wx + 84, wy + 110); ctx.lineTo(wx + 100, wy + 128); ctx.lineTo(wx + 118, wy + 114);
  ctx.lineTo(wx + 132, wy + 128); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(242,249,255,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(wx + 79, wy + 130, 56, 7, 0, 0, Math.PI * 2); ctx.stroke();
  const rng = makeRng(63 + Math.floor(t * 7));
  ctx.strokeStyle = 'rgba(185,210,240,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) { const x = wx + 6 + rng() * (ww - 12); const y = wy + 6 + rng() * (wh - 16); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 13); }
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#54381f'; ctx.lineWidth = 7; ctx.strokeRect(wx, wy, ww, wh);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  rect(ctx, wx - 6, wy + wh, ww + 12, 9, '#54381f');
}

// The net Tomas is mending, draped from the boat's stern to his hands.
function drawMendingNet(ctx) {
  ctx.strokeStyle = 'rgba(215,230,245,0.6)'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i <= 6; i++) {
    const x = 758 + i * 20;
    ctx.moveTo(x, 442 + i * 3);
    ctx.lineTo(x + 8, 508 - i * 2);
  }
  for (let j = 0; j <= 4; j++) {
    const y = 448 + j * 15;
    ctx.moveTo(756, y);
    ctx.quadraticCurveTo(818, y + 8, 884, y + 12);
  }
  ctx.stroke();
  // cork floats along the net's top edge
  ctx.fillStyle = '#d9a05b';
  for (let i = 0; i <= 5; i++) { ctx.beginPath(); ctx.arc(762 + i * 24, 446 + i * 3, 3.4, 0, Math.PI * 2); ctx.fill(); }
  // the mending needle, glinting where his hands work
  ctx.strokeStyle = '#e8eef4'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(866, 458); ctx.lineTo(880, 472); ctx.stroke();
}

export function paintBoathouse(ctx, state, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 620, [[0, '#36455a'], [0.7, '#243144'], [1, '#18222f']]);
  ctx.fillRect(0, 0, 1280, 620);
  brushTexture(ctx, 202, 0, 0, 1280, 525, 200, ['#41536b', '#2b3a4f', '#4a5d78'], 0.14);
  rect(ctx, 0, 525, 1280, 95, '#141e2c');
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 3;
  for (let x = 40; x < 1280; x += 118) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 525); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 92) { ctx.beginPath(); ctx.moveTo(x, 525); ctx.lineTo(x - 26, 620); ctx.stroke(); }
  // hanging work lamp
  ctx.strokeStyle = '#101828'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(560, 0); ctx.lineTo(560, 74); ctx.stroke();
  ctx.fillStyle = '#2c3648';
  ctx.beginPath(); ctx.moveTo(532, 96); ctx.lineTo(588, 96); ctx.lineTo(574, 72); ctx.lineTo(546, 72); ctx.closePath(); ctx.fill();
  lightPool(ctx, 560, 120, 210, 'rgba(255,214,110,A)', 0.34);
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(560, 100, 7, 0, Math.PI * 2); ctx.fill();
  drawStormWindow(ctx, state, t);
  // v4: Tomas's corner gets a dark backdrop + warm lantern pool so his
  // silhouette separates from the wall behind him.
  rect(ctx, 778, 262, 156, 272, 'rgba(8,14,26,0.42)');
  ctx.strokeStyle = 'rgba(159,180,204,0.2)'; ctx.lineWidth = 2;
  ctx.strokeRect(778, 262, 156, 272);
  lightPool(ctx, 812, 408, 150, 'rgba(255,205,105,A)', 0.3);
  // shelves: gear + oil, on planked backboards that stay dressed
  softShadow(ctx, 320, 372, 190, 8);
  rect(ctx, 150, 268, 128, 94, '#3a2c1e');
  rect(ctx, 322, 268, 112, 94, '#3a2c1e');
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2;
  [300, 330].forEach((py) => {
    ctx.beginPath(); ctx.moveTo(150, py); ctx.lineTo(278, py); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(322, py); ctx.lineTo(434, py); ctx.stroke();
  });
  rect(ctx, 144, 362, 344, 12, '#5a4632');
  rect(ctx, 144, 362, 344, 4, '#7a5f42');
  if (!hasItem(state, 'spareGear') && !state.flags.gearIn) {
    drawGearShape(ctx, 216, 322, 30, '#b8c4d4', '#22304a', 0.4);
    lightPool(ctx, 216, 322, 52, 'rgba(200,220,245,A)', 0.14);
  } else {
    // the hook the gear hung on, and a faint ring where it rested
    ctx.strokeStyle = '#8fa2ba'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(216, 284); ctx.lineTo(216, 298); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,220,245,0.28)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(216, 322, 28, 0, Math.PI * 2); ctx.stroke();
  }
  // dressing that never leaves: a smaller gear, a wrench, loose bolts
  drawGearShape(ctx, 258, 342, 15, '#93a5bc', '#22304a', 0.9);
  ctx.strokeStyle = '#b8c4d4'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(168, 356); ctx.lineTo(188, 330); ctx.stroke();
  ctx.fillStyle = '#b8c4d4';
  [[196, 350], [206, 354], [202, 344]].forEach(([bx, by]) => { ctx.beginPath(); ctx.arc(bx, by, 3, 0, Math.PI * 2); ctx.fill(); });
  namePlate(ctx, 'GEAR', 216, 262);
  if (!hasItem(state, 'oilCan') && !state.flags.oilIn) {
    rect(ctx, 356, 302, 46, 58, '#5b8c5a'); rect(ctx, 371, 288, 16, 16, '#476e46');
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(362, 306, 7, 50);
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(379, 332, 7, 0, Math.PI * 2); ctx.fill();
  } else {
    // an oil ring where the can stood
    ctx.fillStyle = 'rgba(232,201,122,0.22)';
    ctx.beginPath(); ctx.ellipse(379, 356, 26, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  // smaller cans and a funnel that stay on the oil shelf
  rect(ctx, 330, 328, 20, 32, '#b03a2e'); rect(ctx, 335, 320, 10, 9, '#7a2a20');
  rect(ctx, 406, 332, 18, 28, '#3d5a74'); rect(ctx, 411, 325, 8, 8, '#2c4258');
  ctx.fillStyle = '#c9a24c';
  ctx.beginPath(); ctx.moveTo(352, 330); ctx.lineTo(368, 330); ctx.lineTo(362, 344); ctx.lineTo(358, 344); ctx.closePath(); ctx.fill();
  namePlate(ctx, 'OIL', 379, 262);
  // shelf dressing that stays: jars, a twine ball, a spare wick tin
  rect(ctx, 428, 322, 20, 40, '#8fa2ba'); rect(ctx, 432, 314, 12, 8, '#6b7a90');
  rect(ctx, 454, 330, 16, 32, '#c9d6e8');
  ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(478, 346, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(478, 346, 5.5, 0, Math.PI * 2); ctx.stroke();
  // boat on cradle — the room's focal mass
  softShadow(ctx, 610, 536, 170, 10);
  ctx.fillStyle = '#7a4a2e';
  ctx.beginPath(); ctx.moveTo(470, 432); ctx.lineTo(750, 432); ctx.lineTo(704, 496); ctx.lineTo(516, 496); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#96603a'; ctx.fillRect(470, 418, 280, 16);
  ctx.strokeStyle = 'rgba(40,24,12,0.6)'; ctx.lineWidth = 2.4;
  [448, 464, 480].forEach((py) => { ctx.beginPath(); ctx.moveTo(486 + (py - 448), py); ctx.lineTo(734 - (py - 448), py); ctx.stroke(); });
  ctx.fillStyle = 'rgba(255,220,170,0.14)';
  ctx.beginPath(); ctx.moveTo(470, 432); ctx.lineTo(750, 432); ctx.lineTo(736, 452); ctx.lineTo(484, 452); ctx.closePath(); ctx.fill();
  rect(ctx, 512, 496, 14, 40, '#54381f'); rect(ctx, 694, 496, 14, 40, '#54381f');
  text(ctx, 'TOMAS’S BOAT', 610, 466, 'bold 19px Georgia', '#f2e4c8');
  drawMendingNet(ctx);
  // rope coil on its hook
  if (!state.flags.gotRope) {
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 6;
    for (let r = 36; r > 8; r -= 9) { ctx.beginPath(); ctx.arc(1005, 366, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.strokeStyle = '#b9862f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(1005, 330); ctx.lineTo(1005, 318); ctx.stroke();
    namePlate(ctx, 'ROPE', 1005, 316);
  }
  // nets hung to dry
  ctx.strokeStyle = 'rgba(200,215,230,0.5)'; ctx.lineWidth = 2;
  for (let x = 1076; x <= 1180; x += 16) { ctx.beginPath(); ctx.moveTo(x, 240); ctx.lineTo(x + 10, 364); ctx.stroke(); }
  for (let y = 240; y <= 364; y += 16) { ctx.beginPath(); ctx.moveTo(1076, y); ctx.lineTo(1180, y + 8); ctx.stroke(); }
  ctx.fillStyle = '#d9a05b';
  for (let x = 1082; x <= 1174; x += 23) { ctx.beginPath(); ctx.arc(x, 244, 3, 0, Math.PI * 2); ctx.fill(); }
  // gull asleep on the beam
  rect(ctx, 612, 240, 150, 10, '#54381f');
  ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.ellipse(688, 228, 27, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(712, 218, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.moveTo(720, 218); ctx.lineTo(730, 221); ctx.lineTo(720, 224); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,110,140,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(686, 228, 16, 0.3, 2.4); ctx.stroke();
  // barrels + crates dressing
  rect(ctx, 130, 452, 54, 72, '#5e4a3b'); ctx.strokeStyle = '#2e2013'; ctx.lineWidth = 3; ctx.strokeRect(130, 452, 54, 72);
  ctx.beginPath(); ctx.moveTo(130, 476); ctx.lineTo(184, 476); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(130, 500); ctx.lineTo(184, 500); ctx.stroke();
  // v4: a labeled spares crate + oil drum under the shelf, so the shelf
  // corner reads stocked even after gear and oil are in Elias's pockets.
  rect(ctx, 196, 458, 86, 66, '#4a3a2c'); ctx.strokeRect(196, 458, 86, 66);
  ctx.beginPath(); ctx.moveTo(196, 480); ctx.lineTo(282, 480); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(196, 502); ctx.lineTo(282, 502); ctx.stroke();
  text(ctx, 'SPARES', 239, 476, 'bold 15px Georgia', '#e8dcc0');
  drawGearShape(ctx, 222, 512, 9, '#93a5bc', '#2c3648', 0.4);
  rect(ctx, 294, 466, 34, 58, '#476e46'); ctx.strokeRect(294, 466, 34, 58);
  ctx.beginPath(); ctx.moveTo(294, 486); ctx.lineTo(328, 486); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(294, 504); ctx.lineTo(328, 504); ctx.stroke();
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(311, 476, 4, 0, Math.PI * 2); ctx.fill();
  drawDoor(ctx, 24, 330, 84, 210, '#3d5a44', 'COTTAGE');
  drawDoor(ctx, 1186, 330, 76, 210, '#5e4a3b', 'CLIFF');
  roomTitle(ctx, 'BOATHOUSE', '#dfe9f5');
  drawRain(ctx, t, 0.22);
  vignette(ctx, 0.3);
}
