// scenery-cottage.js — paints the keeper cottage: firelight, logbook desk,
// radio set, key hook, lantern table, thermos shelf, and the storm window.

import { makeRng } from './rng.js';
import { hasItem } from './state.js';
import { rect, verticalGradient, lightPool, brushTexture, vignette, softShadow, drawSea, drawShip, drawDoor, namePlate } from './paint.js';
import { shipScaleFor, roomTitle } from './scenery-sea.js';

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

export function paintCottage(ctx, state, t) {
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
  // v4: the keeper's storm chart fills the once-empty center-right wall —
  // coastline, reef marks, the Petrel's dashed track, a compass rose.
  rect(ctx, 656, 76, 308, 160, '#54381f');
  rect(ctx, 664, 84, 292, 144, '#e3d3ac');
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 2; ctx.strokeRect(664, 84, 292, 144);
  ctx.fillStyle = '#b8c9a8';
  ctx.beginPath();
  ctx.moveTo(664, 84); ctx.lineTo(800, 84); ctx.quadraticCurveTo(770, 130, 790, 160);
  ctx.quadraticCurveTo(760, 200, 664, 228); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5a6a42'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(800, 84); ctx.quadraticCurveTo(770, 130, 790, 160); ctx.quadraticCurveTo(760, 200, 664, 228); ctx.stroke();
  ctx.strokeStyle = '#33405c'; ctx.lineWidth = 2.6; ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.moveTo(940, 110); ctx.quadraticCurveTo(880, 140, 846, 168); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#c0392b';
  [[846, 176], [862, 190], [832, 192]].forEach(([rx, ry]) => {
    ctx.beginPath(); ctx.moveTo(rx - 6, ry - 6); ctx.lineTo(rx + 6, ry + 6); ctx.moveTo(rx + 6, ry - 6); ctx.lineTo(rx - 6, ry + 6); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3; ctx.stroke();
  });
  ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillStyle = '#8c3b2e'; ctx.fillText('REEF', 848, 214);
  ctx.fillStyle = '#33405c'; ctx.fillText('PETREL', 914, 100);
  ctx.fillStyle = '#8c6420'; ctx.beginPath(); ctx.arc(786, 118, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.font = 'bold 12px Georgia'; ctx.fillText('LIGHT', 786, 106);
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(916, 196, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(916, 179); ctx.lineTo(916, 213); ctx.moveTo(899, 196); ctx.lineTo(933, 196); ctx.stroke();
  ctx.fillStyle = '#8c6420'; ctx.font = 'bold 13px Georgia'; ctx.fillText('N', 916, 176);
  ctx.strokeStyle = 'rgba(51,64,92,0.55)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(664, 140); ctx.quadraticCurveTo(740, 128, 820, 142); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(664, 196); ctx.quadraticCurveTo(730, 186, 800, 198); ctx.stroke();
  // v4: a lit hanging lamp warms the room's center; a sconce glows by the window
  ctx.strokeStyle = '#101828'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(505, 0); ctx.lineTo(505, 84); ctx.stroke();
  ctx.fillStyle = '#2c3648';
  ctx.beginPath(); ctx.moveTo(479, 108); ctx.lineTo(531, 108); ctx.lineTo(519, 82); ctx.lineTo(491, 82); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 2; ctx.stroke();
  lightPool(ctx, 505, 134, 185, 'rgba(255,214,110,A)', 0.3);
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(505, 112, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(505, 112, 3, 0, Math.PI * 2); ctx.fill();
  lightPool(ctx, 1086, 128, 66, 'rgba(255,214,110,A)', 0.34);
  rect(ctx, 1080, 112, 12, 30, '#2c3648');
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(1086, 124, 4.5, 8, 0, 0, Math.PI * 2); ctx.fill();
  // small framed sketch of the tower, right of the chart
  rect(ctx, 984, 86, 66, 84, '#54381f');
  rect(ctx, 990, 92, 54, 72, '#27435f');
  ctx.fillStyle = '#e6dcc4';
  ctx.beginPath(); ctx.moveTo(1010, 160); ctx.lineTo(1014, 112); ctx.lineTo(1022, 112); ctx.lineTo(1026, 160); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a83a2c'; ctx.fillRect(1012, 128, 12, 8);
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(1018, 106, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,190,0.8)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(1020, 106); ctx.lineTo(1040, 100); ctx.stroke();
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
