// scenery-stairs.js — paints the tower stairwell: the mirror-angle notice
// board, the stair window on the Petrel, the fog bell, and the first keeper.

import { makeRng } from './rng.js';
import { rect, text, verticalGradient, lightPool, brushTexture, vignette, softShadow, drawSea, drawShip, drawDoor, namePlate } from './paint.js';
import { shipScaleFor, roomTitle } from './scenery-sea.js';

export function paintStairwell(ctx, state, t) {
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
