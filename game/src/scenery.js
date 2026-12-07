// scenery.js — painted room backgrounds. Storm blues outside, firelight inside,
// one clear focal point per room: the lens, the fire, the boat, the reef, the board.

import { makeRng } from './rng.js';
import { hasItem, petrelMinutesOut } from './state.js';
import { FOOTHOLD_ORDER, beamPathPoints, beamReach, mirrorsAligned, mirrorAngleDegrees, mirrorIsTrue, MIRROR_CENTERS, LENS_CENTER } from './puzzles.js';
import { rect, text, verticalGradient, lightPool, brushTexture, vignette, softShadow, drawRain, drawSea, drawShip, drawDoor, namePlate, shade } from './paint.js';

function shipScaleFor(state) {
  const minutes = petrelMinutesOut(state);
  return 0.42 + ((60 - minutes) / 60) * 0.5;
}

function roomTitle(ctx, title, color) {
  text(ctx, title, 640, 50, 'bold 30px Georgia', color);
  ctx.strokeStyle = 'rgba(201,162,76,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(520, 62); ctx.lineTo(760, 62); ctx.stroke();
}

// ---------------------------------------------------------------- cottage
function drawFireplace(ctx, t) {
  rect(ctx, 64, 300, 160, 220, '#5a4038');
  rect(ctx, 64, 300, 160, 18, '#6e5044');
  rect(ctx, 88, 392, 112, 128, '#1e120c');
  ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = 3; ctx.strokeRect(88, 392, 112, 128);
  const flicker = Math.sin(t * 9) * 4 + Math.sin(t * 23) * 2;
  lightPool(ctx, 144, 470, 150, 'rgba(255,170,80,A)', 0.5);
  lightPool(ctx, 144, 500, 240, 'rgba(255,140,60,A)', 0.18);
  ctx.fillStyle = '#ff9d3c';
  ctx.beginPath(); ctx.moveTo(108, 512); ctx.quadraticCurveTo(144, 428 + flicker, 180, 512); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd873';
  ctx.beginPath(); ctx.moveTo(124, 512); ctx.quadraticCurveTo(144, 462 + flicker, 164, 512); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.moveTo(136, 512); ctx.quadraticCurveTo(144, 482 + flicker, 152, 512); ctx.closePath(); ctx.fill();
  rect(ctx, 104, 506, 80, 12, '#3a2418');
  rect(ctx, 112, 496, 64, 10, '#4a2e1c');
  // mantel dressing
  rect(ctx, 96, 282, 12, 18, '#e8e2d4');
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(102, 276, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
  rect(ctx, 176, 286, 26, 14, '#8c3b2e');
}

function paintCottage(ctx, state, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 620, [[0, '#513b2a'], [0.7, '#3a2a1e'], [1, '#2a1d13']]);
  ctx.fillRect(0, 0, 1280, 620);
  brushTexture(ctx, 101, 0, 0, 1280, 520, 240, ['#5d4630', '#43301f', '#6b5138'], 0.16);
  rect(ctx, 0, 520, 1280, 100, '#221610');
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 86) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x - 34, 620); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,200,140,0.06)';
  for (let x = 40; x < 1280; x += 86) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x - 30, 620); ctx.stroke(); }
  drawFireplace(ctx, t);
  // rug
  ctx.fillStyle = '#6e3540';
  ctx.beginPath(); ctx.ellipse(640, 576, 310, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 576, 286, 24, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,228,200,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(640, 576, 214, 16, 0, 0, Math.PI * 2); ctx.stroke();
  // shelf dressing over the desk
  rect(ctx, 372, 210, 250, 10, '#54381f');
  rect(ctx, 388, 174, 16, 36, '#8c3b2e'); rect(ctx, 408, 168, 14, 42, '#3d5a44'); rect(ctx, 426, 178, 18, 32, '#33405c');
  rect(ctx, 458, 180, 26, 30, '#c9d6e8'); rect(ctx, 462, 172, 18, 8, '#8fa2ba');
  ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.arc(532, 194, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e2018'; ctx.beginPath(); ctx.arc(532, 194, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2018'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(532, 194); ctx.lineTo(532, 184); ctx.moveTo(532, 194); ctx.lineTo(540, 198); ctx.stroke();
  rect(ctx, 572, 188, 22, 22, '#a85638');
  ctx.strokeStyle = '#5b8c5a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(583, 188); ctx.lineTo(577, 174); ctx.moveTo(583, 188); ctx.lineTo(583, 170); ctx.moveTo(583, 188); ctx.lineTo(590, 175); ctx.stroke();
  // framed seascape
  rect(ctx, 372, 104, 96, 68, '#54381f');
  rect(ctx, 380, 112, 80, 52, '#27435f');
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(432, 128, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(210,230,250,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(384, 150); ctx.quadraticCurveTo(408, 142, 430, 150); ctx.quadraticCurveTo(444, 156, 456, 150); ctx.stroke();
  // desk with open logbook
  softShadow(ctx, 450, 524, 110, 10);
  rect(ctx, 376, 402, 190, 14, '#6b4a2f'); rect(ctx, 388, 416, 12, 106, '#54381f'); rect(ctx, 542, 416, 12, 106, '#54381f');
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.moveTo(412, 402); ctx.lineTo(452, 390); ctx.lineTo(452, 402); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(452, 390); ctx.lineTo(494, 402); ctx.lineTo(452, 402); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,50,0.7)'; ctx.lineWidth = 1.6;
  [396, 400].forEach((ly) => { ctx.beginPath(); ctx.moveTo(420, ly); ctx.lineTo(446, ly - 5); ctx.stroke(); });
  [396, 400].forEach((ly) => { ctx.beginPath(); ctx.moveTo(458, ly - 5); ctx.lineTo(484, ly); ctx.stroke(); });
  namePlate(ctx, 'LOGBOOK', 450, 356);
  // radio set on its stand, dial glowing
  softShadow(ctx, 634, 524, 100, 9);
  rect(ctx, 552, 404, 176, 12, '#6b4a2f'); rect(ctx, 562, 416, 10, 104, '#54381f'); rect(ctx, 708, 416, 10, 104, '#54381f');
  rect(ctx, 566, 322, 148, 82, '#3c4658');
  ctx.strokeStyle = '#232d40'; ctx.lineWidth = 3; ctx.strokeRect(566, 322, 148, 82);
  rect(ctx, 578, 336, 76, 52, '#151d2c');
  const dialGlow = 0.75 + Math.sin(t * 3) * 0.15;
  ctx.fillStyle = 'rgba(255,216,115,' + dialGlow + ')';
  ctx.beginPath(); ctx.arc(616, 362, 10, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#9fb4cc'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(700, 322); ctx.lineTo(758, 246); ctx.stroke();
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(758, 246, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9d6e8'; ctx.beginPath(); ctx.arc(686, 352, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(686, 378, 7, 0, Math.PI * 2); ctx.fill();
  if (state.flags.radioTalked && !state.flags.lampLit) {
    ctx.strokeStyle = 'rgba(159,216,239,0.85)'; ctx.lineWidth = 2.4;
    const pulse = (t * 0.9) % 1;
    ctx.beginPath(); ctx.arc(758, 246, 8 + pulse * 22, -0.9, 0.5); ctx.stroke();
  }
  namePlate(ctx, 'RADIO', 634, 312);
  // key hook board
  rect(ctx, 758, 240, 96, 18, '#54381f');
  rect(ctx, 758, 240, 96, 5, '#6b4a2f');
  if (!hasItem(state, 'brassKey')) {
    ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(806, 286, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(818, 294); ctx.lineTo(832, 318); ctx.stroke();
    lightPool(ctx, 806, 292, 40, 'rgba(255,216,115,A)', 0.16);
    namePlate(ctx, 'KEY', 806, 232);
  }
  // lantern table
  softShadow(ctx, 934, 524, 70, 8);
  rect(ctx, 884, 432, 104, 12, '#6b4a2f'); rect(ctx, 894, 444, 10, 76, '#54381f'); rect(ctx, 966, 444, 10, 76, '#54381f');
  if (!hasItem(state, 'stormLantern')) {
    lightPool(ctx, 934, 398, 64, 'rgba(255,214,110,A)', 0.4);
    ctx.strokeStyle = '#cfd8e3'; ctx.lineWidth = 4; ctx.strokeRect(918, 374, 32, 52);
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(934, 400, 7, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(934, 372, 8, Math.PI, 0); ctx.stroke();
  }
  // shelf + thermos
  rect(ctx, 1006, 346, 104, 10, '#54381f');
  if (!hasItem(state, 'thermos') && !state.flags.thermosGiven) {
    rect(ctx, 1044, 292, 28, 54, '#c94f38'); rect(ctx, 1044, 282, 28, 12, '#e8e2d4');
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = 'bold 13px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('~', 1058, 322);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(1052, 272); ctx.quadraticCurveTo(1048, 262, 1054, 254); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1064, 272); ctx.quadraticCurveTo(1060, 262, 1066, 254); ctx.stroke();
  }
  // coat on its hook
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.moveTo(676, 428); ctx.lineTo(712, 428); ctx.lineTo(720, 526); ctx.lineTo(668, 526); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b9862f'; ctx.fillRect(674, 472, 40, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(694, 540, 26, 5, 0, 0, Math.PI * 2); ctx.fill();
  // window: rain, reef, the Petrel drawing closer
  rect(ctx, 1118, 148, 132, 148, '#16263e');
  ctx.save();
  ctx.beginPath(); ctx.rect(1118, 148, 132, 148); ctx.clip();
  drawSea(ctx, t, 238);
  drawShip(ctx, 1184, 252, shipScaleFor(state) * 0.62, state.flags.lampLit, t);
  ctx.restore();
  ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 8; ctx.strokeRect(1118, 148, 132, 148);
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(1184, 148); ctx.lineTo(1184, 296); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1118, 222); ctx.lineTo(1250, 222); ctx.stroke();
  rect(ctx, 1110, 296, 148, 10, '#54381f');
  ctx.fillStyle = '#8c3b2e';
  ctx.beginPath(); ctx.moveTo(1120, 150); ctx.lineTo(1148, 150); ctx.lineTo(1142, 206); ctx.lineTo(1124, 206); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1248, 150); ctx.lineTo(1220, 150); ctx.lineTo(1226, 206); ctx.lineTo(1244, 206); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(180,205,235,0.55)'; ctx.lineWidth = 2;
  const rng = makeRng(31 + Math.floor(t * 6));
  ctx.beginPath();
  for (let i = 0; i < 12; i++) { const x = 1126 + rng() * 116; const y = 156 + rng() * 130; ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); }
  ctx.stroke();
  drawDoor(ctx, 244, 330, 84, 210, '#4a3b5e', 'TOWER');
  drawDoor(ctx, 1164, 330, 92, 210, '#3d5a44', 'BOATHOUSE');
  roomTitle(ctx, 'KEEPER COTTAGE', '#f2e4c8');
  vignette(ctx, 0.32);
}

// ---------------------------------------------------------------- boathouse
function drawGearShape(ctx, cx, cy, r, color, holeColor, rotation) {
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + (rotation || 0);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillRect(r * 0.82, -r * 0.2, r * 0.42, r * 0.4); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = holeColor; ctx.beginPath(); ctx.arc(cx, cy, r * 0.38, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,28,44,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2); ctx.stroke();
}

function paintBoathouse(ctx, state, t) {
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
  // shelves: gear + oil
  softShadow(ctx, 320, 372, 190, 8);
  rect(ctx, 144, 362, 344, 12, '#5a4632');
  rect(ctx, 144, 362, 344, 4, '#7a5f42');
  if (!hasItem(state, 'spareGear') && !state.flags.gearIn) {
    drawGearShape(ctx, 216, 322, 30, '#b8c4d4', '#22304a', 0.4);
    lightPool(ctx, 216, 322, 52, 'rgba(200,220,245,A)', 0.14);
  }
  namePlate(ctx, 'GEAR', 216, 272);
  if (!hasItem(state, 'oilCan') && !state.flags.oilIn) {
    rect(ctx, 356, 302, 46, 58, '#5b8c5a'); rect(ctx, 371, 288, 16, 16, '#476e46');
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(362, 306, 7, 50);
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(379, 332, 7, 0, Math.PI * 2); ctx.fill();
  }
  namePlate(ctx, 'OIL', 379, 272);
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
  // rope coil on its hook
  if (!state.flags.gotRope) {
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 6;
    for (let r = 36; r > 8; r -= 9) { ctx.beginPath(); ctx.arc(1005, 366, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.strokeStyle = '#b9862f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(1005, 330); ctx.lineTo(1005, 318); ctx.stroke();
    namePlate(ctx, 'ROPE', 1005, 316);
  }
  // nets
  ctx.strokeStyle = 'rgba(200,215,230,0.5)'; ctx.lineWidth = 2;
  for (let x = 1076; x <= 1180; x += 16) { ctx.beginPath(); ctx.moveTo(x, 240); ctx.lineTo(x + 10, 364); ctx.stroke(); }
  for (let y = 240; y <= 364; y += 16) { ctx.beginPath(); ctx.moveTo(1076, y); ctx.lineTo(1180, y + 8); ctx.stroke(); }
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
  rect(ctx, 196, 470, 46, 54, '#4a3a2c'); ctx.strokeRect(196, 470, 46, 54);
  drawDoor(ctx, 24, 330, 84, 210, '#3d5a44', 'COTTAGE');
  drawDoor(ctx, 1186, 330, 76, 210, '#5e4a3b', 'CLIFF');
  roomTitle(ctx, 'BOATHOUSE', '#dfe9f5');
  drawRain(ctx, t, 0.22);
  vignette(ctx, 0.3);
}

// ---------------------------------------------------------------- cliff
function drawCarving(ctx, stoneId, cx, cy, lit) {
  ctx.strokeStyle = lit ? '#ffd873' : 'rgba(222,234,248,0.9)';
  ctx.lineWidth = 4; ctx.lineCap = 'round';
  if (stoneId === 'stoneGull') {
    ctx.beginPath(); ctx.moveTo(cx - 17, cy); ctx.quadraticCurveTo(cx - 6, cy - 13, cx, cy - 2);
    ctx.quadraticCurveTo(cx + 6, cy - 13, cx + 17, cy); ctx.stroke();
  } else if (stoneId === 'stoneWave') {
    ctx.beginPath(); ctx.moveTo(cx - 17, cy + 6); ctx.quadraticCurveTo(cx - 6, cy - 13, cx + 2, cy + 2);
    ctx.quadraticCurveTo(cx + 8, cy + 13, cx + 17, cy + 4); ctx.stroke();
  } else if (stoneId === 'stoneStar') {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
      const px = cx + Math.cos(a) * 15; const py = cy + Math.sin(a) * 15;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
  } else if (stoneId === 'stoneShell') {
    ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 1.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 6.5, 0, Math.PI * 1.8); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(cx, cy - 14); ctx.lineTo(cx, cy + 11); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy + 4, 12, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 14, 4.5, 0, Math.PI * 2); ctx.stroke();
  }
}

function paintCliff(ctx, state, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 400, [[0, '#16263f'], [0.6, '#24405e'], [1, '#33506e']]);
  ctx.fillRect(0, 0, 1280, 400);
  brushTexture(ctx, 303, 0, 0, 1280, 330, 160, ['#2c4a6b', '#1c3350', '#3d5d80'], 0.13);
  // moon + drifting cloud
  ctx.fillStyle = 'rgba(232,240,250,0.9)'; ctx.beginPath(); ctx.arc(1076, 88, 35, 0, Math.PI * 2); ctx.fill();
  lightPool(ctx, 1076, 88, 90, 'rgba(220,232,248,A)', 0.22);
  const cloudX = 1030 + Math.sin(t * 0.11) * 26;
  ctx.fillStyle = 'rgba(22,38,63,0.88)';
  ctx.beginPath(); ctx.ellipse(cloudX, 96, 66, 21, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cloudX + 44, 86, 44, 15, 0, 0, Math.PI * 2); ctx.fill();
  drawSea(ctx, t, 318);
  // the Petrel, closer as the night runs out
  const shipScale = shipScaleFor(state) * 1.25;
  drawShip(ctx, 178, 292, shipScale, state.flags.lampLit, t);
  namePlate(ctx, 'SS PETREL', 178, 244, '#ffd873');
  // reef foam + spray
  ctx.strokeStyle = 'rgba(242,249,255,0.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(178, 346, 128, 15, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,249,255,0.4)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(178, 356, 160, 11, 0, 0, Math.PI * 2); ctx.stroke();
  const sprayRng = makeRng(99 + Math.floor(t * 7));
  ctx.fillStyle = 'rgba(240,248,255,0.7)';
  for (let i = 0; i < 16; i++) {
    const sx = 90 + sprayRng() * 180;
    const sy = 338 - sprayRng() * 26;
    ctx.beginPath(); ctx.arc(sx, sy, 1.6 + sprayRng() * 2.2, 0, Math.PI * 2); ctx.fill();
  }
  // rock foreground, layered
  ctx.fillStyle = '#28334a';
  ctx.beginPath(); ctx.moveTo(0, 620); ctx.lineTo(0, 438); ctx.lineTo(360, 402); ctx.lineTo(1280, 432); ctx.lineTo(1280, 620); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#35425c';
  ctx.beginPath(); ctx.moveTo(0, 472); ctx.lineTo(360, 428); ctx.lineTo(1280, 458); ctx.lineTo(1280, 620); ctx.lineTo(0, 620); ctx.closePath(); ctx.fill();
  brushTexture(ctx, 404, 0, 420, 1280, 200, 180, ['#42526e', '#2c3850', '#4d5f7e'], 0.15);
  ctx.strokeStyle = 'rgba(14,22,38,0.55)'; ctx.lineWidth = 3;
  [[120, 508, 172, 548], [260, 548, 332, 584], [980, 528, 1042, 568], [1120, 552, 1182, 588], [60, 562, 122, 592]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo((x1 + x2) / 2 + 8, (y1 + y2) / 2); ctx.lineTo(x2, y2); ctx.stroke();
  });
  ctx.strokeStyle = 'rgba(140,175,120,0.75)'; ctx.lineWidth = 2.5;
  [[90, 470], [210, 456], [330, 438], [980, 456], [1090, 460], [1210, 462], [150, 528], [1180, 528]].forEach(([gx, gy]) => {
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx - 5, gy - 12);
    ctx.moveTo(gx + 4, gy); ctx.lineTo(gx + 5, gy - 14);
    ctx.moveTo(gx + 8, gy); ctx.lineTo(gx + 13, gy - 10);
    ctx.stroke();
  });
  ctx.fillStyle = 'rgba(220,232,245,0.16)';
  [[180, 592, 26, 7], [420, 572, 20, 6], [960, 592, 30, 8], [1150, 606, 22, 6]].forEach(([px, py, pw, ph]) => {
    ctx.beginPath(); ctx.ellipse(px, py, pw, ph, 0, 0, Math.PI * 2); ctx.fill();
  });
  // the dark tower on the headland
  softShadow(ctx, 1200, 356, 60, 8);
  ctx.fillStyle = '#0f1828';
  ctx.beginPath(); ctx.moveTo(1166, 352); ctx.lineTo(1180, 176); ctx.lineTo(1220, 176); ctx.lineTo(1234, 352); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#16223a';
  ctx.beginPath(); ctx.moveTo(1180, 176); ctx.lineTo(1200, 176); ctx.lineTo(1200, 352); ctx.lineTo(1186, 352); ctx.closePath(); ctx.fill();
  rect(ctx, 1174, 144, 52, 34, '#0f1828');
  ctx.beginPath(); ctx.moveTo(1170, 144); ctx.lineTo(1200, 126); ctx.lineTo(1230, 144); ctx.closePath(); ctx.fill();
  if (state.flags.lampLit) {
    lightPool(ctx, 1200, 161, 70, 'rgba(255,233,168,A)', 0.55);
    ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(1200, 161, 10, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#22304a'; ctx.beginPath(); ctx.arc(1200, 161, 9, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(223,233,245,0.32)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1184, 206); ctx.lineTo(1216, 206); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1180, 266); ctx.lineTo(1220, 266); ctx.stroke();
  // iron ring + rope
  rect(ctx, 362, 296, 20, 24, '#6b7a90');
  ctx.strokeStyle = '#aebdd0'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(372, 342, 25, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(372, 342, 25, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke();
  namePlate(ctx, 'IRON RING', 372, 288);
  if (state.flags.ropeTied) {
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(372, 364); ctx.quadraticCurveTo(440, 440, 498, 502); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,80,30,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(372, 364); ctx.quadraticCurveTo(440, 440, 498, 502); ctx.stroke();
    namePlate(ctx, 'ROPE TIED', 436, 424, '#ffd873');
  }
  // foothold stones; lantern light makes the next carving glow
  const stones = [
    ['stoneGull', 498, 500], ['stoneWave', 608, 510], ['stoneStar', 718, 500],
    ['stoneShell', 828, 510], ['stoneAnchor', 938, 500],
  ];
  const litCount = state.flags.footholdsDone ? 4 : state.footholdStep;
  stones.forEach(([id, cx, cy]) => {
    const order = FOOTHOLD_ORDER.indexOf(id);
    const done = order >= 0 && order < litCount;
    const isNext = order === litCount && !state.flags.footholdsDone && state.flags.ropeTied;
    softShadow(ctx, cx, cy + 26, 46, 7);
    const grad = ctx.createLinearGradient(cx, cy - 24, cx, cy + 24);
    grad.addColorStop(0, done ? '#7d8f6a' : '#55637c');
    grad.addColorStop(1, done ? '#4c5a3e' : '#39445c');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.ellipse(cx, cy, 44, 25, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = done ? '#ffd873' : isNext ? 'rgba(255,216,115,0.85)' : '#20293c';
    ctx.lineWidth = done || isNext ? 3.4 : 2.6;
    ctx.stroke();
    if (isNext) lightPool(ctx, cx, cy, 58, 'rgba(255,214,110,A)', 0.22 + Math.sin(t * 3) * 0.06);
    drawCarving(ctx, id, cx, cy, done || isNext);
    text(ctx, id.replace('stone', '').toUpperCase(), cx, cy + 46, 'bold 17px Georgia', done ? '#ffd873' : '#c9d6e8');
  });
  // wreck chest
  softShadow(ctx, 1090, 496, 80, 8);
  rect(ctx, 1018, 424, 144, 66, '#6b4a2f');
  ctx.fillStyle = '#54381f'; ctx.beginPath(); ctx.ellipse(1090, 424, 72, 22, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 4; ctx.strokeRect(1018, 424, 144, 66);
  ctx.strokeStyle = '#2e2013'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1020, 440); ctx.lineTo(1160, 440); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1056, 410); ctx.lineTo(1056, 490); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1124, 410); ctx.lineTo(1124, 490); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,233,168,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1020, 444); ctx.lineTo(1160, 444); ctx.stroke();
  rect(ctx, 1080, 434, 20, 24, '#c9a24c');
  ctx.fillStyle = '#2e2013'; ctx.beginPath(); ctx.arc(1090, 446, 3.5, 0, Math.PI * 2); ctx.fill();
  if (state.flags.footholdsDone && !state.flags.gotLens) {
    lightPool(ctx, 1090, 412, 44, 'rgba(159,216,239,A)', 0.5);
    ctx.fillStyle = 'rgba(190,232,250,0.9)';
    ctx.beginPath(); ctx.ellipse(1090, 410, 14, 20, 0, 0, Math.PI * 2); ctx.fill();
  }
  namePlate(ctx, 'WRECK CHEST', 1090, 392);
  drawDoor(ctx, 24, 386, 76, 140, '#5e4a3b', 'BOATHOUSE');
  roomTitle(ctx, 'THE CLIFF', '#dfe9f5');
  drawRain(ctx, t, 1);
  vignette(ctx, 0.3);
}

// ---------------------------------------------------------------- stairwell
function paintStairwell(ctx, state, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 620, [[0, '#3f465e'], [0.7, '#2a3044'], [1, '#1d2334']]);
  ctx.fillRect(0, 0, 1280, 620);
  brushTexture(ctx, 505, 0, 0, 1280, 530, 170, ['#4a526e', '#333b52', '#565f7c'], 0.13);
  rect(ctx, 0, 530, 1280, 90, '#171d2c');
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
  for (let y = 60; y < 530; y += 54) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  for (let y = 60; y < 530; y += 108) {
    for (let x = (y % 216 === 60 ? 90 : 180); x < 1280; x += 180) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 54); ctx.stroke();
    }
  }
  // notice board — the mirror angles, the room's focal point
  softShadow(ctx, 425, 398, 120, 8);
  rect(ctx, 318, 226, 214, 164, '#6b4a2f');
  rect(ctx, 318, 226, 214, 8, '#7a5f42');
  rect(ctx, 332, 240, 186, 136, '#e8dcc0');
  ctx.fillStyle = 'rgba(90,70,50,0.12)'; ctx.fillRect(332, 240, 186, 20);
  text(ctx, 'MIRROR ANGLES', 425, 268, 'bold 19px Georgia', '#5a4632');
  text(ctx, 'M1 = 45°', 425, 298, 'bold 20px Georgia', '#33405c');
  text(ctx, 'M2 = 135°', 425, 326, 'bold 20px Georgia', '#33405c');
  text(ctx, 'M3 = 90°', 425, 354, 'bold 20px Georgia', '#33405c');
  ctx.fillStyle = '#8c3b2e';
  [[342, 250], [508, 250], [342, 366], [508, 366]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill(); });
  // window: the Petrel crawling closer with every milestone
  rect(ctx, 756, 166, 154, 194, '#16263e');
  drawSea(ctx, t, 286);
  drawShip(ctx, 833, 300, shipScaleFor(state) * 0.8, state.flags.lampLit, t);
  ctx.strokeStyle = '#54381f'; ctx.lineWidth = 8; ctx.strokeRect(756, 166, 154, 194);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(833, 166); ctx.lineTo(833, 360); ctx.stroke();
  namePlate(ctx, 'PETREL', 833, 226, '#ffd873');
  const rng = makeRng(47 + Math.floor(t * 6));
  ctx.strokeStyle = 'rgba(180,205,235,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const x = 764 + rng() * 138; const y = 174 + rng() * 176; ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 13); }
  ctx.stroke();
  // candle niche
  rect(ctx, 584, 330, 72, 80, '#232a3e');
  ctx.strokeStyle = '#4a5468'; ctx.lineWidth = 3; ctx.strokeRect(584, 330, 72, 80);
  const flicker = Math.sin(t * 11) * 2;
  lightPool(ctx, 620, 368, 70, 'rgba(255,200,110,A)', 0.4);
  ctx.fillStyle = '#e8e2d4'; ctx.fillRect(613, 372, 14, 36);
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(620, 362 + flicker, 6, 11, 0, 0, Math.PI * 2); ctx.fill();
  // portrait of the first keeper
  rect(ctx, 946, 206, 124, 154, '#54381f'); rect(ctx, 956, 216, 104, 134, '#2e3a52');
  lightPool(ctx, 1008, 283, 60, 'rgba(255,220,160,A)', 0.12);
  ctx.fillStyle = '#d9a077'; ctx.beginPath(); ctx.arc(1008, 266, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.ellipse(1008, 296, 15, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#24304a';
  ctx.beginPath(); ctx.ellipse(1008, 248, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1008, 247, 13, Math.PI, 0); ctx.fill();
  text(ctx, 'FIRST KEEPER', 1008, 376, 'bold 16px Georgia', '#dfe9f5');
  // fog bell
  ctx.strokeStyle = '#101828'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(176, 186); ctx.lineTo(280, 186); ctx.stroke();
  ctx.fillStyle = '#c9a24c';
  ctx.beginPath(); ctx.moveTo(228, 200); ctx.lineTo(250, 262); ctx.lineTo(206, 262); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c97a';
  ctx.beginPath(); ctx.moveTo(228, 200); ctx.lineTo(238, 262); ctx.lineTo(226, 262); ctx.closePath(); ctx.fill();
  rect(ctx, 196, 262, 64, 9, '#a8843a');
  namePlate(ctx, 'FOG BELL', 228, 186);
  // railing
  ctx.strokeStyle = '#8fa2ba'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(478, 452); ctx.lineTo(722, 452); ctx.stroke();
  ctx.lineWidth = 3.4;
  for (let x = 490; x <= 722; x += 33) { ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x, 486); ctx.stroke(); }
  // stairs rising to the lamp room door
  ctx.fillStyle = '#2c3448';
  for (let i = 0; i < 5; i++) ctx.fillRect(1112 + i * 9, 506 - i * 42, 128 - i * 9, 15);
  ctx.strokeStyle = 'rgba(159,180,204,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1112, 506); ctx.lineTo(1246, 338); ctx.stroke();
  drawDoor(ctx, 1118, 290, 132, 250, '#4a3b5e', 'LAMP ROOM');
  drawDoor(ctx, 48, 330, 92, 210, '#3d5a44', 'COTTAGE');
  roomTitle(ctx, 'TOWER STAIRWELL', '#dfe9f5');
  vignette(ctx, 0.34);
}

// ---------------------------------------------------------------- lamp room
function drawMirrorStand(ctx, cx, cy, angleDeg, aligned) {
  // pedestal stand from the floor
  ctx.strokeStyle = '#5a6a82'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, 528); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx - 22, 528); ctx.lineTo(cx + 22, 528); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 500); ctx.lineTo(cx - 18, 528); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 500); ctx.lineTo(cx + 18, 528); ctx.stroke();
  // the mirror plate: brass frame, reflective face
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((angleDeg * Math.PI) / 180);
  const face = ctx.createLinearGradient(-8, -46, 8, 46);
  face.addColorStop(0, aligned ? '#fff6d8' : '#d9e8f8');
  face.addColorStop(0.5, aligned ? '#ffe9a8' : '#aebfd8');
  face.addColorStop(1, aligned ? '#f5d67a' : '#7d90ac');
  ctx.fillStyle = face; ctx.fillRect(-8, -46, 16, 92);
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 3.4; ctx.strokeRect(-8, -46, 16, 92);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-3, -38); ctx.lineTo(-3, 30); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#33405c'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a24c'; ctx.beginPath(); ctx.arc(cx, cy, 3.4, 0, Math.PI * 2); ctx.fill();
  if (aligned) lightPool(ctx, cx, cy, 56, 'rgba(255,233,168,A)', 0.3);
}

function drawFresnelLens(ctx, state, t) {
  const cx = LENS_CENTER.x; const cy = LENS_CENTER.y;
  const lit = state.flags.lampLit;
  const fitted = state.flags.lensIn;
  // pedestal + burner housing
  softShadow(ctx, cx, 532, 120, 10);
  rect(ctx, cx - 26, 392, 52, 138, '#2c3648');
  ctx.strokeStyle = '#4a5468'; ctx.lineWidth = 3; ctx.strokeRect(cx - 26, 392, 52, 138);
  rect(ctx, cx - 44, 520, 88, 12, '#232d40');
  // brass frame
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(cx, cy, 84, 102, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(cx, cy, 92, 110, 0, 0, Math.PI * 2); ctx.stroke();
  // frame bolts
  ctx.fillStyle = '#e8c97a';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 88, cy + Math.sin(a) * 106, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  if (fitted) {
    // glass body with prism rings
    const glass = ctx.createRadialGradient(cx - 18, cy - 26, 8, cx, cy, 100);
    glass.addColorStop(0, lit ? 'rgba(255,244,200,0.98)' : 'rgba(196,228,248,0.85)');
    glass.addColorStop(0.55, lit ? 'rgba(255,222,130,0.9)' : 'rgba(150,200,235,0.5)');
    glass.addColorStop(1, lit ? 'rgba(255,190,90,0.75)' : 'rgba(110,160,205,0.3)');
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.ellipse(cx, cy, 78, 96, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = lit ? 'rgba(255,250,220,0.85)' : 'rgba(220,240,255,0.6)';
    [0.82, 0.62, 0.42, 0.24].forEach((k, i) => {
      ctx.lineWidth = 2.6 - i * 0.3;
      ctx.beginPath(); ctx.ellipse(cx, cy, 78 * k, 96 * k, 0, 0, Math.PI * 2); ctx.stroke();
    });
    // prism facets: short radial ticks
    ctx.strokeStyle = lit ? 'rgba(255,255,240,0.5)' : 'rgba(230,245,255,0.4)';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 66, cy + Math.sin(a) * 82);
      ctx.lineTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 94);
      ctx.stroke();
    }
    // highlight sweep
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(cx, cy, 70, 88, 0, Math.PI * 1.12, Math.PI * 1.42); ctx.stroke();
    if (lit) {
      const flicker = Math.sin(t * 10) * 3;
      lightPool(ctx, cx, cy, 240, 'rgba(255,224,140,A)', 0.5);
      ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.ellipse(cx, cy, 17, 27 + flicker, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 10, 17 + flicker, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      lightPool(ctx, cx, cy, 150, 'rgba(190,225,250,A)', 0.18);
      // pilot glow: the lamp is ready, waiting for its spark
      const pilot = 0.5 + Math.sin(t * 4) * 0.14;
      ctx.fillStyle = 'rgba(255,216,115,' + pilot + ')';
      ctx.beginPath(); ctx.ellipse(cx, cy + 30, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // empty mount: dark socket with a ghost of the missing lens
    ctx.fillStyle = 'rgba(16,24,40,0.85)';
    ctx.beginPath(); ctx.ellipse(cx, cy, 78, 96, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(159,216,239,0.35)'; ctx.lineWidth = 2.4; ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.ellipse(cx, cy, 58, 74, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(201,214,232,0.25)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 40, cy + 60); ctx.lineTo(cx + 40, cy + 60); ctx.stroke();
  }
}

function drawPreviewBeam(ctx, state, t) {
  if (state.flags.lampLit) return;
  const points = beamPathPoints(state);
  const aligned = mirrorsAligned(state);
  const reach = beamReach(state);
  // outer glow pass, then a bright core: a beam of light, not a diagram line
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = aligned ? 'rgba(255,224,140,0.35)' : 'rgba(255,214,110,0.2)';
  ctx.lineWidth = aligned ? 17 : 12;
  ctx.beginPath();
  points.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
  ctx.stroke();
  ctx.strokeStyle = aligned ? 'rgba(255,240,190,0.95)' : 'rgba(255,224,150,0.75)';
  ctx.lineWidth = aligned ? 6 : 4.4;
  ctx.beginPath();
  points.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
  ctx.stroke();
  // sparkles travelling along the beam
  const rng = makeRng(55 + Math.floor(t * 9));
  ctx.fillStyle = 'rgba(255,246,210,0.9)';
  for (let seg = 0; seg < points.length - 1; seg++) {
    const a = points[seg]; const b = points[seg + 1];
    for (let i = 0; i < 3; i++) {
      const k = rng();
      ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, 1.8 + rng() * 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }
  // where the beam dies, it pools on the floorboards
  if (reach < 3) {
    const end = points[points.length - 1];
    lightPool(ctx, end.x, 512, 70, 'rgba(255,214,110,A)', 0.3);
  } else {
    lightPool(ctx, 1186, 292, 90, 'rgba(255,233,168,A)', 0.35);
  }
  const beamLabel = aligned ? 'BEAM TRUE — LIGHT IT!' : 'preview beam';
  ctx.font = 'bold 18px Georgia';
  const beamW = ctx.measureText(beamLabel).width + 20;
  const bx = Math.min(Math.max(1010 - beamW / 2, 8), 1280 - beamW - 8);
  ctx.fillStyle = 'rgba(13,21,36,0.9)';
  ctx.fillRect(bx, 448, beamW, 29);
  ctx.strokeStyle = 'rgba(255,214,110,0.6)'; ctx.lineWidth = 1.5;
  ctx.strokeRect(bx, 448, beamW, 29);
  text(ctx, beamLabel, bx + beamW / 2, 469, 'bold 18px Georgia', aligned ? '#ffe9a8' : '#c9d6e8');
}

function paintLampRoom(ctx, state, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 620, [[0, '#31405e'], [0.65, '#22304a'], [1, '#16203a']]);
  ctx.fillRect(0, 0, 1280, 620);
  brushTexture(ctx, 606, 0, 0, 1280, 525, 190, ['#3d5072', '#2a3a58', '#46587c'], 0.13);
  rect(ctx, 0, 525, 1280, 95, '#111a2c');
  // iron panel seams + rivets
  ctx.strokeStyle = 'rgba(159,180,204,0.13)'; ctx.lineWidth = 2;
  [140, 300, 470, 720, 850, 980, 1100].forEach((px) => {
    ctx.beginPath(); ctx.moveTo(px, 66); ctx.lineTo(px, 525); ctx.stroke();
  });
  ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(1100, 150); ctx.stroke();
  ctx.fillStyle = 'rgba(201,214,232,0.38)';
  [140, 300, 470, 720, 850, 980].forEach((px) => {
    [112, 242, 372, 492].forEach((py) => { ctx.beginPath(); ctx.arc(px + 7, py, 2.4, 0, Math.PI * 2); ctx.fill(); });
  });
  // floorboards catching the light
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 88) { ctx.beginPath(); ctx.moveTo(x, 525); ctx.lineTo(x - 30, 620); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,233,168,0.1)';
  ctx.beginPath(); ctx.moveTo(0, 528); ctx.lineTo(1280, 528); ctx.stroke();
  // gallery glass: the storm, the reef, the ship — the story in one window
  rect(ctx, 1102, 106, 168, 276, '#1d3552');
  ctx.save();
  ctx.beginPath(); ctx.rect(1102, 106, 168, 276); ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, 106, 382, [[0, '#24405e'], [1, '#16263e']]);
  ctx.fillRect(1102, 106, 168, 276);
  drawSea(ctx, t, 268);
  drawShip(ctx, 1186, 282, shipScaleFor(state) * 0.72, state.flags.lampLit, t);
  ctx.strokeStyle = 'rgba(242,249,255,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(1186, 322, 62, 9, 0, 0, Math.PI * 2); ctx.stroke();
  const grng = makeRng(71 + Math.floor(t * 7));
  ctx.strokeStyle = 'rgba(185,210,240,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) { const x = 1110 + grng() * 152; const y = 114 + grng() * 258; ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 16); }
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#5a6a82'; ctx.lineWidth = 7; ctx.strokeRect(1102, 106, 168, 276);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(1186, 106); ctx.lineTo(1186, 382); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1102, 244); ctx.lineTo(1270, 244); ctx.stroke();
  namePlate(ctx, 'TO SEA', 1186, 100);
  // gallery railing below the glass
  ctx.strokeStyle = '#7d90ac'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1096, 394); ctx.lineTo(1276, 394); ctx.stroke();
  ctx.lineWidth = 3;
  for (let rx = 1108; rx <= 1270; rx += 20) { ctx.beginPath(); ctx.moveTo(rx, 394); ctx.lineTo(rx, 486); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(1096, 486); ctx.lineTo(1276, 486); ctx.stroke();
  // tool shelf
  rect(ctx, 118, 306, 124, 10, '#54381f');
  rect(ctx, 132, 276, 10, 30, '#8fa2ba'); rect(ctx, 154, 284, 22, 22, '#c9d6e8'); rect(ctx, 188, 280, 12, 26, '#e8e2d4');
  ctx.strokeStyle = '#8fa2ba'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(206, 306); ctx.lineTo(222, 282); ctx.stroke();
  // reservoir: a riveted brass tank with a gauge glass
  softShadow(ctx, 215, 486, 80, 8);
  const tankGrad = ctx.createLinearGradient(156, 380, 274, 380);
  tankGrad.addColorStop(0, '#8c6420'); tankGrad.addColorStop(0.35, '#c9a24c'); tankGrad.addColorStop(0.6, '#a8843a'); tankGrad.addColorStop(1, '#6e4f16');
  ctx.fillStyle = tankGrad;
  ctx.beginPath(); ctx.ellipse(215, 386, 59, 12, 0, Math.PI, 0); ctx.fill();
  ctx.fillRect(156, 386, 118, 92);
  ctx.beginPath(); ctx.ellipse(215, 478, 59, 12, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = '#5a4310'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(156, 386); ctx.lineTo(156, 478); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(274, 386); ctx.lineTo(274, 478); ctx.stroke();
  ctx.fillStyle = '#e8c97a';
  [404, 428, 452].forEach((ry) => {
    ctx.beginPath(); ctx.arc(164, ry, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(266, ry, 2.6, 0, Math.PI * 2); ctx.fill();
  });
  // gauge glass with the oil level
  rect(ctx, 250, 396, 14, 72, 'rgba(20,30,48,0.9)');
  const oilH = state.flags.oilIn ? 60 : 8;
  rect(ctx, 252, 466 - oilH, 10, oilH, state.flags.oilIn ? '#e8c97a' : '#3a3f30');
  ctx.strokeStyle = '#dfe9f5'; ctx.lineWidth = 2; ctx.strokeRect(250, 396, 14, 72);
  rect(ctx, 200, 368, 30, 12, '#6e4f16');
  // pipe from tank toward the burner
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(274, 462); ctx.lineTo(330, 462); ctx.lineTo(330, 486); ctx.stroke();
  namePlate(ctx, state.flags.oilIn ? 'RESERVOIR ✓' : 'RESERVOIR', 215, 364, state.flags.oilIn ? '#a8e6a1' : '#e8eef4');
  // gear housing: cast iron, gears meshing once fitted
  softShadow(ctx, 384, 486, 80, 8);
  rect(ctx, 326, 388, 116, 90, '#2c3648');
  ctx.strokeStyle = '#4a5468'; ctx.lineWidth = 3; ctx.strokeRect(326, 388, 116, 90);
  ctx.fillStyle = '#8fa2ba';
  [[334, 396], [434, 396], [334, 470], [434, 470]].forEach(([bx, by]) => { ctx.beginPath(); ctx.arc(bx, by, 3, 0, Math.PI * 2); ctx.fill(); });
  if (state.flags.gearIn) {
    drawGearShape(ctx, 372, 434, 24, '#b8c4d4', '#22304a', t * 0.7);
    drawGearShape(ctx, 410, 420, 15, '#93a5bc', '#22304a', -t * 1.1 + 0.3);
  } else {
    ctx.strokeStyle = 'rgba(159,180,204,0.4)'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.arc(384, 434, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  namePlate(ctx, state.flags.gearIn ? 'GEAR ✓' : 'GEAR HOUSING', 384, 380, state.flags.gearIn ? '#a8e6a1' : '#e8eef4');
  // the lens and its burner
  drawFresnelLens(ctx, state, t);
  namePlate(ctx, state.flags.lensIn ? 'LENS ✓' : 'LENS MOUNT', 600, 182, state.flags.lensIn ? '#a8e6a1' : '#e8eef4');
  const canLight = state.flags.oilIn && state.flags.gearIn && state.flags.lensIn && mirrorsAligned(state);
  softShadow(ctx, 600, 496, 66, 7);
  rect(ctx, 545, 438, 110, 48, canLight ? '#8c5a1e' : '#2c3648');
  ctx.strokeStyle = canLight ? '#ffd873' : '#4a5468'; ctx.lineWidth = 2.6; ctx.strokeRect(545, 438, 110, 48);
  if (canLight && !state.flags.lampLit) lightPool(ctx, 600, 462, 80, 'rgba(255,214,110,A)', 0.3 + Math.sin(t * 4) * 0.08);
  text(ctx, state.flags.lampLit ? 'LIT!' : 'LIGHT THE LAMP', 600, 469, 'bold 17px Georgia', canLight ? '#ffe9a8' : '#9fb4cc');
  // mirrors on their stands, angle plates beneath
  MIRROR_CENTERS.forEach((c, i) => {
    const angle = mirrorAngleDegrees(state.mirrors[i]);
    drawMirrorStand(ctx, c.x, c.y, angle, mirrorIsTrue(state, i));
    namePlate(ctx, 'M' + (i + 1) + ' · ' + angle + '°', c.x, c.y + 84, mirrorIsTrue(state, i) ? '#ffd873' : '#c9d6e8');
  });
  drawPreviewBeam(ctx, state, t);
  drawDoor(ctx, 24, 330, 82, 210, '#4a3b5e', 'STAIRS');
  roomTitle(ctx, 'LAMP ROOM', '#dfe9f5');
  drawRain(ctx, t, 0.18);
  vignette(ctx, 0.3);
}

export function paintFinaleBeam(ctx, state, t) {
  // the lit beam sweeping out through the gallery glass to the turning ship
  const sweep = Math.sin(t * 0.7) * 0.16;
  ctx.save();
  ctx.translate(LENS_CENTER.x, LENS_CENTER.y);
  ctx.rotate(sweep);
  const grad = ctx.createLinearGradient(0, 0, 720, 0);
  grad.addColorStop(0, 'rgba(255,240,190,0.8)');
  grad.addColorStop(0.7, 'rgba(255,240,190,0.35)');
  grad.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(720, -64); ctx.lineTo(720, 64); ctx.closePath(); ctx.fill();
  ctx.restore();
  lightPool(ctx, 1186, 292, 110, 'rgba(255,233,168,A)', 0.4);
}

export function paintRoom(ctx, state, t) {
  if (state.room === 'cottage') paintCottage(ctx, state, t);
  else if (state.room === 'boathouse') paintBoathouse(ctx, state, t);
  else if (state.room === 'cliff') paintCliff(ctx, state, t);
  else if (state.room === 'stairwell') paintStairwell(ctx, state, t);
  else paintLampRoom(ctx, state, t);
  if (state.flags.lampLit && state.room === 'lampRoom') paintFinaleBeam(ctx, state, t);
}
