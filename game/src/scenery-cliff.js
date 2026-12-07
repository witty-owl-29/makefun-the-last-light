// scenery-cliff.js — paints the cliff: the Petrel over the reef, the dark
// tower, the iron ring, the five carved foothold stones, and the wreck chest.

import { makeRng } from './rng.js';
import { FOOTHOLD_ORDER } from './puzzles.js';
import { rect, text, verticalGradient, lightPool, brushTexture, vignette, softShadow, drawRain, drawSea, drawShip, drawDoor, namePlate } from './paint.js';
import { shipScaleFor, roomTitle } from './scenery-sea.js';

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

export function paintCliff(ctx, state, t) {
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
