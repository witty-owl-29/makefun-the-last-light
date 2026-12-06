// art.js — procedural canvas painting for every room. Storm blues outside, firelight inside.

import { makeRng } from './rng.js';
import { hasItem } from './state.js';
import { FOOTHOLD_ORDER, beamPathPoints, mirrorsAligned, mirrorAngleDegrees } from './puzzles.js';

function rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }

function text(ctx, value, x, y, font, color, align) {
  ctx.fillStyle = color; ctx.font = font; ctx.textAlign = align || 'center';
  ctx.fillText(value, x, y);
}

export function drawRain(ctx, t, intensity) {
  const rng = makeRng(777 + Math.floor(t * 8));
  ctx.strokeStyle = 'rgba(180,205,235,0.45)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 90 * (intensity || 1); i++) {
    const x = rng() * 1320 - 20; const y = rng() * 620;
    ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 22);
  }
  ctx.stroke();
}

export function drawShip(ctx, x, y, scale, turning) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (turning) ctx.rotate(-0.06);
  ctx.fillStyle = '#141d2e';
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.lineTo(52, 20); ctx.lineTo(-52, 20); ctx.closePath(); ctx.fill();
  ctx.fillRect(-34, -20, 52, 20);
  ctx.fillRect(24, -30, 10, 30);
  ctx.fillRect(-6, -44, 4, 24);
  ctx.fillStyle = '#ffd873';
  [-24, -10, 4, 30].forEach((lx) => { ctx.beginPath(); ctx.arc(lx, -9, 3, 0, Math.PI * 2); ctx.fill(); });
  ctx.beginPath(); ctx.arc(-4, -48, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawSea(ctx, t, yTop) {
  const grad = ctx.createLinearGradient(0, yTop, 0, 620);
  grad.addColorStop(0, '#27435f'); grad.addColorStop(1, '#101d30');
  ctx.fillStyle = grad; ctx.fillRect(0, yTop, 1280, 620 - yTop);
  ctx.strokeStyle = 'rgba(210,230,250,0.5)'; ctx.lineWidth = 3;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 32) {
      const y = yTop + 24 + row * 34 + Math.sin(x * 0.02 + t * 2 + row) * 5;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawDoor(ctx, x, y, w, h, color, label) {
  rect(ctx, x, y, w, h, color);
  ctx.strokeStyle = '#0e1626'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#e8b64c'; ctx.beginPath(); ctx.arc(x + w - 14, y + h / 2, 5, 0, Math.PI * 2); ctx.fill();
  if (label) text(ctx, label, x + w / 2, y - 10, 'bold 19px Georgia', '#dfe9f5');
}

function drawFireplace(ctx, t) {
  rect(ctx, 90, 320, 140, 200, '#5a4038');
  rect(ctx, 112, 400, 96, 110, '#241612');
  const flicker = Math.sin(t * 9) * 4 + Math.sin(t * 23) * 2;
  const grad = ctx.createRadialGradient(160, 480, 4, 160, 480, 70);
  grad.addColorStop(0, 'rgba(255,190,90,0.9)'); grad.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(160, 480, 70, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff9d3c';
  ctx.beginPath(); ctx.moveTo(132, 505); ctx.quadraticCurveTo(160, 440 + flicker, 188, 505); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd873';
  ctx.beginPath(); ctx.moveTo(146, 505); ctx.quadraticCurveTo(160, 468 + flicker, 174, 505); ctx.closePath(); ctx.fill();
  rect(ctx, 128, 500, 64, 10, '#3a2418');
}

function paintCottage(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 0, 0, 620);
  wall.addColorStop(0, '#4a3628'); wall.addColorStop(1, '#2e2018');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 620);
  rect(ctx, 0, 520, 1280, 100, '#241812');
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 90) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x - 30, 620); ctx.stroke(); }
  drawFireplace(ctx, t);
  ctx.fillStyle = '#6e3540';
  ctx.beginPath(); ctx.ellipse(640, 572, 300, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 572, 278, 24, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,228,200,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(640, 572, 210, 16, 0, 0, Math.PI * 2); ctx.stroke();
  rect(ctx, 280, 212, 240, 10, '#54381f');
  rect(ctx, 296, 176, 16, 36, '#8c3b2e'); rect(ctx, 316, 170, 14, 42, '#3d5a44'); rect(ctx, 334, 180, 18, 32, '#33405c');
  rect(ctx, 368, 182, 26, 30, '#c9d6e8'); rect(ctx, 372, 174, 18, 8, '#8fa2ba');
  ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.arc(440, 196, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e2018'; ctx.beginPath(); ctx.arc(440, 196, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e2018'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(440, 196); ctx.lineTo(440, 186); ctx.moveTo(440, 196); ctx.lineTo(448, 200); ctx.stroke();
  rect(ctx, 478, 190, 22, 22, '#a85638');
  ctx.strokeStyle = '#5b8c5a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(489, 190); ctx.lineTo(483, 176); ctx.moveTo(489, 190); ctx.lineTo(489, 172); ctx.moveTo(489, 190); ctx.lineTo(496, 177); ctx.stroke();
  rect(ctx, 250, 108, 90, 64, '#54381f');
  rect(ctx, 258, 116, 74, 48, '#27435f');
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(306, 132, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(210,230,250,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(262, 152); ctx.quadraticCurveTo(285, 144, 306, 152); ctx.quadraticCurveTo(320, 158, 330, 152); ctx.stroke();
  // desk with logbook
  rect(ctx, 230, 395, 180, 14, '#6b4a2f'); rect(ctx, 242, 409, 12, 110, '#54381f'); rect(ctx, 386, 409, 12, 110, '#54381f');
  rect(ctx, 262, 352, 96, 44, '#e8dcc0'); rect(ctx, 262, 352, 96, 10, '#8c3b2e');
  text(ctx, 'LOG', 310, 384, 'bold 20px Georgia', '#5a4632');
  // radio
  rect(ctx, 465, 360, 140, 70, '#3c4658'); rect(ctx, 478, 374, 70, 40, '#151d2c');
  ctx.strokeStyle = '#9fb4cc'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(580, 360); ctx.lineTo(640, 290); ctx.stroke();
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(570, 392, 6, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'RADIO', 535, 345, 'bold 19px Georgia', '#dfe9f5');
  rect(ctx, 450, 430, 170, 12, '#6b4a2f');
  // key hook
  rect(ctx, 648, 240, 104, 16, '#54381f');
  if (!hasItem(state, 'brassKey')) {
    ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(700, 282, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(712, 290); ctx.lineTo(726, 312); ctx.stroke();
  }
  text(ctx, 'KEY', 700, 232, 'bold 19px Georgia', '#dfe9f5');
  // lantern table
  rect(ctx, 770, 430, 130, 12, '#6b4a2f'); rect(ctx, 782, 442, 10, 80, '#54381f'); rect(ctx, 878, 442, 10, 80, '#54381f');
  if (!hasItem(state, 'stormLantern')) {
    ctx.strokeStyle = '#cfd8e3'; ctx.lineWidth = 4; ctx.strokeRect(820, 378, 30, 48);
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(835, 402, 7, 12, 0, 0, Math.PI * 2); ctx.fill();
  }
  // shelf + thermos
  rect(ctx, 905, 345, 110, 10, '#54381f');
  if (!hasItem(state, 'thermos')) { rect(ctx, 946, 292, 28, 52, '#c94f38'); rect(ctx, 946, 282, 28, 12, '#e8e2d4'); }
  // window with rain and ship lights
  rect(ctx, 1050, 180, 150, 150, '#16263e');
  ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 8; ctx.strokeRect(1050, 180, 150, 150);
  ctx.beginPath(); ctx.moveTo(1125, 180); ctx.lineTo(1125, 330); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(1050, 255); ctx.lineTo(1200, 255); ctx.stroke();
  rect(ctx, 1042, 330, 166, 10, '#54381f');
  ctx.fillStyle = '#8c3b2e';
  ctx.beginPath(); ctx.moveTo(1052, 182); ctx.lineTo(1082, 182); ctx.lineTo(1076, 238); ctx.lineTo(1056, 238); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1198, 182); ctx.lineTo(1168, 182); ctx.lineTo(1174, 238); ctx.lineTo(1194, 238); ctx.closePath(); ctx.fill();
  drawShip(ctx, 1125, 268, 0.55, false);
  ctx.strokeStyle = 'rgba(180,205,235,0.6)'; ctx.lineWidth = 2;
  const rng = makeRng(31 + Math.floor(t * 6));
  ctx.beginPath();
  for (let i = 0; i < 14; i++) { const x = 1058 + rng() * 134; const y = 188 + rng() * 130; ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); }
  ctx.stroke();
  // coat
  ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.moveTo(575, 430); ctx.lineTo(610, 430); ctx.lineTo(618, 525); ctx.lineTo(567, 525); ctx.closePath(); ctx.fill();
  drawDoor(ctx, 1150, 330, 90, 210, '#3d5a44', 'BOATHOUSE');
  drawDoor(ctx, 28, 330, 72, 210, '#4a3b5e', 'TOWER');
  text(ctx, 'KEEPER COTTAGE', 640, 52, 'bold 30px Georgia', '#f2e4c8');
}

function paintBoathouse(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 0, 0, 620);
  wall.addColorStop(0, '#33414f'); wall.addColorStop(1, '#1d2836');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 620);
  rect(ctx, 0, 525, 1280, 95, '#18222f');
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 3;
  for (let x = 40; x < 1280; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 525); ctx.stroke(); }
  // shelves: gear + oil
  rect(ctx, 160, 360, 320, 12, '#5a4632');
  if (!hasItem(state, 'spareGear') && !state.flags.gearIn) {
    ctx.fillStyle = '#b8c4d4';
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ctx.save(); ctx.translate(240, 320); ctx.rotate(a); ctx.fillRect(24, -6, 14, 12); ctx.restore(); }
    ctx.beginPath(); ctx.arc(240, 320, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22304a'; ctx.beginPath(); ctx.arc(240, 320, 11, 0, Math.PI * 2); ctx.fill();
  }
  text(ctx, 'GEAR', 240, 272, 'bold 19px Georgia', '#dfe9f5');
  if (!hasItem(state, 'oilCan') && !state.flags.oilIn) {
    rect(ctx, 378, 302, 44, 56, '#5b8c5a'); rect(ctx, 392, 288, 16, 16, '#476e46');
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(400, 330, 7, 0, Math.PI * 2); ctx.fill();
  }
  text(ctx, 'OIL', 400, 272, 'bold 19px Georgia', '#dfe9f5');
  // boat on cradle
  ctx.fillStyle = '#7a4a2e';
  ctx.beginPath(); ctx.moveTo(500, 430); ctx.lineTo(760, 430); ctx.lineTo(716, 492); ctx.lineTo(544, 492); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#96603a'; ctx.fillRect(500, 418, 260, 14);
  rect(ctx, 540, 492, 14, 40, '#54381f'); rect(ctx, 706, 492, 14, 40, '#54381f');
  text(ctx, 'TOMAS’S BOAT', 630, 462, 'bold 19px Georgia', '#f2e4c8');
  // rope coil
  if (!state.flags.gotRope) {
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 6;
    for (let r = 34; r > 8; r -= 9) { ctx.beginPath(); ctx.arc(935, 372, r, 0, Math.PI * 2); ctx.stroke(); }
    text(ctx, 'ROPE', 935, 322, 'bold 19px Georgia', '#dfe9f5');
  }
  // nets
  ctx.strokeStyle = 'rgba(200,215,230,0.55)'; ctx.lineWidth = 2;
  for (let x = 1020; x <= 1150; x += 18) { ctx.beginPath(); ctx.moveTo(x, 260); ctx.lineTo(x + 10, 380); ctx.stroke(); }
  for (let y = 260; y <= 380; y += 18) { ctx.beginPath(); ctx.moveTo(1020, y); ctx.lineTo(1150, y + 8); ctx.stroke(); }
  // gull
  ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.ellipse(660, 232, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(684, 222, 9, 0, Math.PI * 2); ctx.fill();
  drawDoor(ctx, 28, 330, 80, 210, '#3d5a44', 'COTTAGE');
  drawDoor(ctx, 1170, 330, 80, 210, '#5e4a3b', 'CLIFF');
  text(ctx, 'BOATHOUSE', 640, 52, 'bold 30px Georgia', '#dfe9f5');
  drawRain(ctx, t, 0.25);
}

function drawCarving(ctx, stoneId, cx, cy, lit) {
  ctx.strokeStyle = lit ? '#ffd873' : 'rgba(220,232,245,0.85)';
  ctx.lineWidth = 4; ctx.lineCap = 'round';
  if (stoneId === 'stoneGull') {
    ctx.beginPath(); ctx.moveTo(cx - 16, cy); ctx.quadraticCurveTo(cx - 6, cy - 12, cx, cy - 2);
    ctx.quadraticCurveTo(cx + 6, cy - 12, cx + 16, cy); ctx.stroke();
  } else if (stoneId === 'stoneWave') {
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 6); ctx.quadraticCurveTo(cx - 6, cy - 12, cx + 2, cy + 2);
    ctx.quadraticCurveTo(cx + 8, cy + 12, cx + 16, cy + 4); ctx.stroke();
  } else if (stoneId === 'stoneStar') {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
      const px = cx + Math.cos(a) * 14; const py = cy + Math.sin(a) * 14;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
  } else if (stoneId === 'stoneShell') {
    ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 1.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 1.8); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(cx, cy - 13); ctx.lineTo(cx, cy + 10); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy + 4, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 13, 4, 0, Math.PI * 2); ctx.stroke();
  }
}

function paintCliff(ctx, state, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#1a2a44'); sky.addColorStop(1, '#33506e');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 400);
  // moon behind cloud
  ctx.fillStyle = 'rgba(230,238,248,0.85)'; ctx.beginPath(); ctx.arc(1080, 90, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(26,42,68,0.85)'; ctx.beginPath(); ctx.ellipse(1060, 96, 60, 20, 0, 0, Math.PI * 2); ctx.fill();
  drawSea(ctx, t, 330);
  drawShip(ctx, 170, 300, 1.0, state.flags.lampLit);
  text(ctx, 'SS PETREL', 170, 252, 'bold 19px Georgia', '#ffd873');
  // reef foam
  ctx.strokeStyle = 'rgba(240,248,255,0.8)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(170, 352, 120, 14, 0, 0, Math.PI * 2); ctx.stroke();
  // cliff rock
  ctx.fillStyle = '#2c3547';
  ctx.beginPath(); ctx.moveTo(0, 620); ctx.lineTo(0, 440); ctx.lineTo(360, 400); ctx.lineTo(1280, 430); ctx.lineTo(1280, 620); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#39445c';
  ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(360, 425); ctx.lineTo(1280, 455); ctx.lineTo(1280, 620); ctx.lineTo(0, 620); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,24,40,0.55)'; ctx.lineWidth = 3;
  [[120, 500, 170, 540], [260, 540, 330, 575], [980, 520, 1040, 560], [1120, 545, 1180, 580], [60, 555, 120, 585]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo((x1 + x2) / 2 + 8, (y1 + y2) / 2); ctx.lineTo(x2, y2); ctx.stroke();
  });
  ctx.strokeStyle = 'rgba(140,175,120,0.75)'; ctx.lineWidth = 2.5;
  [[90, 462], [210, 448], [330, 430], [980, 448], [1090, 452], [1210, 455], [150, 520], [1180, 520]].forEach(([gx, gy]) => {
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx - 5, gy - 12);
    ctx.moveTo(gx + 4, gy); ctx.lineTo(gx + 5, gy - 14);
    ctx.moveTo(gx + 8, gy); ctx.lineTo(gx + 13, gy - 10);
    ctx.stroke();
  });
  ctx.fillStyle = 'rgba(220,232,245,0.16)';
  [[180, 585, 26, 7], [420, 565, 20, 6], [960, 585, 30, 8], [1150, 600, 22, 6]].forEach(([px, py, pw, ph]) => {
    ctx.beginPath(); ctx.ellipse(px, py, pw, ph, 0, 0, Math.PI * 2); ctx.fill();
  });
  // lighthouse silhouette
  ctx.fillStyle = '#101828';
  ctx.beginPath(); ctx.moveTo(1160, 340); ctx.lineTo(1172, 170); ctx.lineTo(1208, 170); ctx.lineTo(1220, 340); ctx.closePath(); ctx.fill();
  rect(ctx, 1166, 140, 48, 32, '#101828');
  if (state.flags.lampLit) {
    ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(1190, 156, 10, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(223,233,245,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1178, 200); ctx.lineTo(1202, 200); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1174, 260); ctx.lineTo(1206, 260); ctx.stroke();
  // iron ring + rope
  ctx.strokeStyle = '#aebdd0'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(340, 340, 24, 0, Math.PI * 2); ctx.stroke();
  rect(ctx, 330, 300, 20, 22, '#6b7a90');
  text(ctx, 'IRON RING', 340, 288, 'bold 19px Georgia', '#dfe9f5');
  if (state.flags.ropeTied) {
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(340, 360); ctx.quadraticCurveTo(420, 430, 470, 500); ctx.stroke();
    text(ctx, 'ROPE TIED', 405, 418, 'bold 19px Georgia', '#ffd873');
  }
  // foothold stones
  const stones = [
    ['stoneGull', 470, 497], ['stoneWave', 580, 507], ['stoneStar', 690, 497],
    ['stoneShell', 800, 507], ['stoneAnchor', 910, 497],
  ];
  const litCount = state.flags.footholdsDone ? 4 : state.footholdStep;
  stones.forEach(([id, cx, cy], i) => {
    const done = FOOTHOLD_ORDER.indexOf(id) >= 0 && FOOTHOLD_ORDER.indexOf(id) < litCount;
    ctx.fillStyle = done ? '#6e7f5e' : '#4a5468';
    ctx.beginPath(); ctx.ellipse(cx, cy, 42, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = done ? '#ffd873' : '#20293c'; ctx.lineWidth = 3; ctx.stroke();
    drawCarving(ctx, id, cx, cy, done);
    text(ctx, id.replace('stone', '').toUpperCase(), cx, cy + 44, 'bold 17px Georgia', done ? '#ffd873' : '#c9d6e8');
  });
  // wreck chest
  rect(ctx, 1010, 425, 130, 62, '#6b4a2f');
  ctx.fillStyle = '#54381f'; ctx.beginPath(); ctx.ellipse(1075, 425, 65, 20, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 4; ctx.strokeRect(1010, 425, 130, 62);
  ctx.strokeStyle = '#2e2013'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1012, 440); ctx.lineTo(1138, 440); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1046, 412); ctx.lineTo(1046, 487); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1104, 412); ctx.lineTo(1104, 487); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,233,168,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1012, 444); ctx.lineTo(1138, 444); ctx.stroke();
  rect(ctx, 1066, 434, 18, 22, '#c9a24c');
  ctx.fillStyle = '#2e2013'; ctx.beginPath(); ctx.arc(1075, 445, 3.5, 0, Math.PI * 2); ctx.fill();
  if (state.flags.footholdsDone && !state.flags.gotLens) {
    ctx.fillStyle = 'rgba(159,216,239,0.8)';
    ctx.beginPath(); ctx.ellipse(1075, 412, 14, 20, 0, 0, Math.PI * 2); ctx.fill();
  }
  text(ctx, 'WRECK CHEST', 1075, 392, 'bold 19px Georgia', '#dfe9f5');
  drawDoor(ctx, 28, 380, 72, 160, '#5e4a3b', 'BOATHOUSE');
  text(ctx, 'THE CLIFF', 640, 52, 'bold 30px Georgia', '#dfe9f5');
  drawRain(ctx, t, 1);
}

function paintStairwell(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 0, 0, 620);
  wall.addColorStop(0, '#3a3f52'); wall.addColorStop(1, '#232838');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 620);
  rect(ctx, 0, 530, 1280, 90, '#1a1f2e');
  // stone courses
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
  for (let y = 60; y < 530; y += 54) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  // notice board
  rect(ctx, 300, 240, 200, 150, '#6b4a2f');
  rect(ctx, 314, 254, 172, 122, '#e8dcc0');
  text(ctx, 'MIRROR ANGLES', 400, 282, 'bold 19px Georgia', '#5a4632');
  text(ctx, 'M1 = 45°', 400, 312, 'bold 20px Georgia', '#33405c');
  text(ctx, 'M2 = 135°', 400, 340, 'bold 20px Georgia', '#33405c');
  text(ctx, 'M3 = 90°', 400, 368, 'bold 20px Georgia', '#33405c');
  // window with ship closer per milestone
  rect(ctx, 700, 180, 140, 180, '#16263e');
  ctx.strokeStyle = '#54381f'; ctx.lineWidth = 8; ctx.strokeRect(700, 180, 140, 180);
  const shipScale = state.flags.gotLens ? 0.75 : state.flags.ropeTied ? 0.6 : 0.45;
  drawShip(ctx, 770, 292, shipScale, state.flags.lampLit);
  text(ctx, 'PETREL', 770, 232, 'bold 17px Georgia', '#ffd873');
  // candle
  const flicker = Math.sin(t * 11) * 2;
  ctx.fillStyle = '#e8e2d4'; ctx.fillRect(588, 356, 14, 44);
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.ellipse(595, 346 + flicker, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
  // portrait
  rect(ctx, 900, 220, 110, 140, '#54381f'); rect(ctx, 910, 230, 90, 120, '#2e3a52');
  ctx.fillStyle = '#d9a077'; ctx.beginPath(); ctx.arc(955, 278, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.ellipse(955, 306, 14, 18, 0, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'FIRST KEEPER', 955, 376, 'bold 16px Georgia', '#dfe9f5');
  // fog bell
  ctx.fillStyle = '#c9a24c';
  ctx.beginPath(); ctx.moveTo(225, 205); ctx.lineTo(245, 260); ctx.lineTo(205, 260); ctx.closePath(); ctx.fill();
  rect(ctx, 195, 260, 60, 8, '#a8843a');
  text(ctx, 'FOG BELL', 225, 190, 'bold 17px Georgia', '#dfe9f5');
  // railing
  ctx.strokeStyle = '#8fa2ba'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(480, 452); ctx.lineTo(700, 452); ctx.stroke();
  for (let x = 490; x <= 700; x += 35) { ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x, 486); ctx.stroke(); }
  // stairs up visual
  ctx.fillStyle = '#2c3448';
  for (let i = 0; i < 5; i++) ctx.fillRect(1100 + i * 8, 500 - i * 40, 120 - i * 8, 14);
  drawDoor(ctx, 1100, 300, 120, 240, '#4a3b5e', 'LAMP ROOM');
  drawDoor(ctx, 58, 330, 92, 210, '#3d5a44', 'COTTAGE');
  text(ctx, 'TOWER STAIRWELL', 640, 52, 'bold 30px Georgia', '#dfe9f5');
}

function drawMirror(ctx, cx, cy, angleDeg, aligned) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.fillStyle = aligned ? '#ffe9a8' : '#cfe0f2';
  ctx.fillRect(-7, -42, 14, 84);
  ctx.strokeStyle = '#5a6a82'; ctx.lineWidth = 3; ctx.strokeRect(-7, -42, 14, 84);
  ctx.restore();
  ctx.fillStyle = '#33405c'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
  text(ctx, angleDeg + '°', cx, cy + 66, 'bold 19px Georgia', aligned ? '#ffd873' : '#dfe9f5');
}

function paintLampRoom(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 0, 0, 620);
  wall.addColorStop(0, '#2e3a52'); wall.addColorStop(1, '#1a2338');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 620);
  rect(ctx, 0, 525, 1280, 95, '#141c2c');
  ctx.strokeStyle = 'rgba(159,180,204,0.14)'; ctx.lineWidth = 2;
  [160, 320, 500, 780, 900, 1020].forEach((px) => {
    ctx.beginPath(); ctx.moveTo(px, 64); ctx.lineTo(px, 525); ctx.stroke();
  });
  ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(1120, 150); ctx.stroke();
  ctx.fillStyle = 'rgba(201,214,232,0.4)';
  [160, 320, 500, 780, 900, 1020].forEach((px) => {
    [110, 240, 370, 490].forEach((py) => { ctx.beginPath(); ctx.arc(px + 7, py, 2.4, 0, Math.PI * 2); ctx.fill(); });
  });
  ctx.strokeStyle = 'rgba(201,214,232,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 528); ctx.lineTo(1280, 528); ctx.stroke();
  // gallery glass right with storm + sea
  rect(ctx, 1130, 150, 120, 200, '#1d3552');
  ctx.strokeStyle = '#5a6a82'; ctx.lineWidth = 6; ctx.strokeRect(1130, 150, 120, 200);
  drawShip(ctx, 1190, 288, 0.5, state.flags.lampLit);
  text(ctx, 'TO SEA', 1190, 138, 'bold 17px Georgia', '#dfe9f5');
  ctx.strokeStyle = '#7d90ac'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(1122, 362); ctx.lineTo(1258, 362); ctx.stroke();
  ctx.lineWidth = 3;
  for (let rx = 1132; rx <= 1252; rx += 20) { ctx.beginPath(); ctx.moveTo(rx, 362); ctx.lineTo(rx, 452); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(1122, 452); ctx.lineTo(1258, 452); ctx.stroke();
  // tool shelf
  rect(ctx, 90, 318, 110, 10, '#54381f');
  rect(ctx, 104, 288, 10, 30, '#8fa2ba'); rect(ctx, 126, 296, 22, 22, '#c9d6e8'); rect(ctx, 160, 292, 12, 26, '#e8e2d4');
  // reservoir tank with a visible oil level
  rect(ctx, 195, 385, 90, 60, '#2c3648');
  const oilH = state.flags.oilIn ? 46 : 7;
  rect(ctx, 199, 445 - oilH, 82, oilH, state.flags.oilIn ? '#c9a24c' : '#3a3f30');
  ctx.strokeStyle = state.flags.oilIn ? '#ffe9a8' : '#6b7a90'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(199, 445 - oilH);
  ctx.quadraticCurveTo(220, 445 - oilH - 3, 240, 445 - oilH);
  ctx.quadraticCurveTo(260, 445 - oilH + 3, 281, 445 - oilH);
  ctx.stroke();
  ctx.strokeStyle = '#8fa2ba'; ctx.lineWidth = 3; ctx.strokeRect(195, 385, 90, 60);
  ctx.strokeStyle = 'rgba(223,233,245,0.65)'; ctx.lineWidth = 2;
  [398, 412, 426].forEach((ty) => { ctx.beginPath(); ctx.moveTo(276, ty); ctx.lineTo(284, ty); ctx.stroke(); });
  rect(ctx, 232, 376, 16, 9, '#5a6a82');
  text(ctx, 'RESERVOIR', 240, 374, 'bold 18px Georgia', '#dfe9f5');
  if (state.flags.oilIn) text(ctx, 'OIL ✓', 240, 466, 'bold 17px Georgia', '#a8e6a1');
  // gear housing
  rect(ctx, 355, 380, 90, 70, '#33405c'); ctx.strokeRect(355, 380, 90, 70);
  if (state.flags.gearIn) {
    ctx.fillStyle = '#b8c4d4';
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + t * 0.6; ctx.save(); ctx.translate(400, 415); ctx.rotate(a); ctx.fillRect(16, -4, 10, 8); ctx.restore(); }
    ctx.beginPath(); ctx.arc(400, 415, 19, 0, Math.PI * 2); ctx.fill();
  }
  text(ctx, state.flags.gearIn ? 'GEAR ✓' : 'GEAR HOUSING', 400, 372, 'bold 19px Georgia', state.flags.gearIn ? '#a8e6a1' : '#dfe9f5');
  // lens mount + lens
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(640, 320, 62, 78, 0, 0, Math.PI * 2); ctx.stroke();
  rect(ctx, 624, 398, 32, 54, '#33405c');
  if (state.flags.lensIn) {
    const lensGrad = ctx.createRadialGradient(640, 320, 6, 640, 320, 74);
    lensGrad.addColorStop(0, state.flags.lampLit ? 'rgba(255,233,168,0.95)' : 'rgba(159,216,239,0.5)');
    lensGrad.addColorStop(1, 'rgba(159,216,239,0.12)');
    ctx.fillStyle = lensGrad;
    ctx.beginPath(); ctx.ellipse(640, 320, 56, 72, 0, 0, Math.PI * 2); ctx.fill();
  }
  text(ctx, state.flags.lensIn ? 'LENS ✓' : 'LENS MOUNT', 640, 222, 'bold 19px Georgia', state.flags.lensIn ? '#a8e6a1' : '#dfe9f5');
  // flame / burner
  if (state.flags.lampLit) {
    const flicker = Math.sin(t * 10) * 3;
    ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.ellipse(640, 322, 16, 24 + flicker, 0, 0, Math.PI * 2); ctx.fill();
  }
  const canLight = state.flags.oilIn && state.flags.gearIn && state.flags.lensIn && mirrorsAligned(state);
  rect(ctx, 610, 452, 120, 44, canLight ? '#8c5a1e' : '#33405c');
  text(ctx, state.flags.lampLit ? 'LIT!' : 'LIGHT THE LAMP', 670, 481, 'bold 18px Georgia', canLight ? '#ffe9a8' : '#9fb4cc');
  // mirrors
  const centers = [[835, 295], [955, 255], [1075, 315]];
  centers.forEach(([cx, cy], i) => {
    const angle = mirrorAngleDegrees(state.mirrors[i]);
    const aligned = ((state.mirrors[i] % 8) + 8) % 8 === [1, 3, 2][i];
    drawMirror(ctx, cx, cy, angle, aligned);
    text(ctx, 'MIRROR ' + (i + 1), cx, cy + 92, 'bold 17px Georgia', '#dfe9f5');
  });
  // preview beam
  if (!state.flags.lampLit) {
    const points = beamPathPoints(state);
    ctx.strokeStyle = mirrorsAligned(state) ? 'rgba(255,233,168,0.95)' : 'rgba(255,214,110,0.55)';
    ctx.lineWidth = mirrorsAligned(state) ? 6 : 4;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    points.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
    ctx.stroke();
    ctx.setLineDash([]);
    const beamLabel = mirrorsAligned(state) ? 'BEAM TRUE — LIGHT IT!' : 'preview beam';
    ctx.font = 'bold 19px Georgia';
    const beamW = ctx.measureText(beamLabel).width + 20;
    ctx.fillStyle = 'rgba(13,21,36,0.88)';
    ctx.fillRect(1000 - beamW / 2, 428, beamW, 30);
    ctx.strokeStyle = 'rgba(255,214,110,0.55)'; ctx.lineWidth = 1.5;
    ctx.strokeRect(1000 - beamW / 2, 428, beamW, 30);
    text(ctx, beamLabel, 1000, 450, 'bold 19px Georgia', mirrorsAligned(state) ? '#ffe9a8' : '#c9d6e8');
  }
  drawDoor(ctx, 28, 330, 80, 210, '#4a3b5e', 'STAIRS');
  text(ctx, 'LAMP ROOM', 640, 52, 'bold 30px Georgia', '#dfe9f5');
  drawRain(ctx, t, 0.2);
}

export function paintFinaleBeam(ctx, state, t) {
  // sweeping beam over the sea, drawn on the lamp room backdrop widened
  const angle = Math.sin(t * 0.7) * 0.35;
  const grad = ctx.createLinearGradient(640, 320, 1280, 260);
  grad.addColorStop(0, 'rgba(255,240,190,0.85)');
  grad.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.save();
  ctx.translate(640, 320); ctx.rotate(angle);
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(760, -70); ctx.lineTo(760, 70); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function paintRoom(ctx, state, t) {
  if (state.room === 'cottage') paintCottage(ctx, state, t);
  else if (state.room === 'boathouse') paintBoathouse(ctx, state, t);
  else if (state.room === 'cliff') paintCliff(ctx, state, t);
  else if (state.room === 'stairwell') paintStairwell(ctx, state, t);
  else paintLampRoom(ctx, state, t);
  if (state.flags.lampLit && state.room === 'lampRoom') paintFinaleBeam(ctx, state, t);
}
