// scenery-lamp.js — paints the lamp room: reservoir, gear housing, the
// Fresnel lens, three mirrors, the preview beam, the gallery glass on the
// Petrel and the reef — and the lit finale beam sweeping out to sea.

import { makeRng } from './rng.js';
import { beamPathPoints, beamReach, mirrorsAligned, mirrorAngleDegrees, mirrorIsTrue, MIRROR_CENTERS, LENS_CENTER, GLASS_POINT } from './puzzles.js';
import { rect, text, verticalGradient, lightPool, brushTexture, vignette, softShadow, drawRain, drawSea, drawShip, drawDoor, namePlate } from './paint.js';
import { shipScaleFor, roomTitle, drawGearShape } from './scenery-sea.js';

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
  // where the beam dies, it pools on the floorboards; when true, it floods the glass
  if (reach < 3) {
    const end = points[points.length - 1];
    lightPool(ctx, end.x, 512, 70, 'rgba(255,214,110,A)', 0.3);
  } else {
    lightPool(ctx, GLASS_POINT.x, GLASS_POINT.y, 110, 'rgba(255,233,168,A)', 0.42);
    lightPool(ctx, 1240, 284, 70, 'rgba(255,233,168,A)', 0.3);
  }
  const beamLabel = aligned ? 'BEAM TRUE — LIGHT IT!' : 'preview beam';
  ctx.font = 'bold 16px Georgia';
  const beamW = ctx.measureText(beamLabel).width + 18;
  const bx = Math.min(Math.max(1010 - beamW / 2, 8), 1280 - beamW - 8);
  ctx.fillStyle = 'rgba(13,21,36,0.9)';
  ctx.fillRect(bx, 458, beamW, 26);
  ctx.strokeStyle = 'rgba(255,214,110,0.6)'; ctx.lineWidth = 1.5;
  ctx.strokeRect(bx, 458, beamW, 26);
  text(ctx, beamLabel, bx + beamW / 2, 477, 'bold 16px Georgia', aligned ? '#ffe9a8' : '#c9d6e8');
}

// The gallery glass: storm sea, reef teeth, and the Petrel large enough to read.
// v4: the glass is wider and the ship fills it, so the stakes — a ship closing
// on white reef teeth — read in two seconds even at contact-sheet size.
function drawGalleryGlass(ctx, state, t) {
  rect(ctx, 1076, 98, 194, 292, '#1d3552');
  ctx.save();
  ctx.beginPath(); ctx.rect(1076, 98, 194, 292); ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, 98, 390, [[0, '#24405e'], [1, '#16263e']]);
  ctx.fillRect(1076, 98, 194, 292);
  drawSea(ctx, t, 268);
  const lit = state.flags.lampLit;
  drawShip(ctx, 1173, 298, shipScaleFor(state) * (lit ? 1.42 : 1.68), lit, t);
  // reef teeth breaking the surface under the ship, tall and white-capped
  ctx.fillStyle = '#0a1424';
  ctx.beginPath();
  ctx.moveTo(1082, 348); ctx.lineTo(1104, 316); ctx.lineTo(1122, 348);
  ctx.lineTo(1148, 310); ctx.lineTo(1168, 348); ctx.lineTo(1194, 314);
  ctx.lineTo(1212, 348); ctx.lineTo(1236, 320); ctx.lineTo(1252, 348);
  ctx.lineTo(1266, 326); ctx.lineTo(1272, 348);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(242,249,255,0.95)'; ctx.lineWidth = 4.2;
  ctx.beginPath(); ctx.ellipse(1173, 344, 92, 11, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,249,255,0.5)'; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.ellipse(1173, 360, 104, 9, 0, 0, Math.PI * 2); ctx.stroke();
  const spray = makeRng(97 + Math.floor(t * 7));
  ctx.fillStyle = 'rgba(240,248,255,0.85)';
  for (let i = 0; i < 18; i++) {
    const sx = 1092 + spray() * 162;
    const sy = 338 - spray() * 30;
    ctx.beginPath(); ctx.arc(sx, sy, 1.8 + spray() * 2.4, 0, Math.PI * 2); ctx.fill();
  }
  // the stakes, spelled out on the glass itself
  if (!lit) {
    ctx.fillStyle = 'rgba(122,24,20,0.94)';
    ctx.fillRect(1096, 356, 154, 27);
    ctx.strokeStyle = '#ff9d8a'; ctx.lineWidth = 2;
    ctx.strokeRect(1096, 356, 154, 27);
    text(ctx, 'PETREL → REEF', 1173, 375, 'bold 17px Georgia', '#ffe3dc');
  }
  const grng = makeRng(71 + Math.floor(t * 7));
  ctx.strokeStyle = 'rgba(185,210,240,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 18; i++) { const x = 1084 + grng() * 178; const y = 106 + grng() * 274; ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 16); }
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#5a6a82'; ctx.lineWidth = 7; ctx.strokeRect(1076, 98, 194, 292);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(1173, 98); ctx.lineTo(1173, 390); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1076, 244); ctx.lineTo(1270, 244); ctx.stroke();
  if (!state.flags.ended) namePlate(ctx, 'TO SEA', 1173, 92);
  // gallery railing below the glass
  ctx.strokeStyle = '#7d90ac'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1070, 402); ctx.lineTo(1276, 402); ctx.stroke();
  ctx.lineWidth = 3;
  for (let rx = 1082; rx <= 1270; rx += 20) { ctx.beginPath(); ctx.moveTo(rx, 402); ctx.lineTo(rx, 486); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(1070, 486); ctx.lineTo(1276, 486); ctx.stroke();
}

export function paintLampRoom(ctx, state, t) {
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
  drawGalleryGlass(ctx, state, t);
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
  namePlate(ctx, state.flags.gearIn ? 'GEAR ✓' : 'GEAR HOUSING', 350, 380, state.flags.gearIn ? '#a8e6a1' : '#e8eef4');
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

// The lit beam: lens to mirror to mirror to glass, then a golden cone out
// across the water to the turning Petrel. Sweep angle follows finaleT only,
// so a staged finale frame is identical on every run.
export function paintFinaleBeam(ctx, state) {
  const sweep = Math.sin(state.finaleT * 0.7) * 0.14;
  const path = [LENS_CENTER, ...MIRROR_CENTERS, GLASS_POINT];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const passes = [
    { width: 52, style: 'rgba(255,224,140,0.16)' },
    { width: 30, style: 'rgba(255,233,168,0.3)' },
    { width: 13, style: 'rgba(255,243,200,0.85)' },
    { width: 5, style: 'rgba(255,250,230,0.95)' },
  ];
  passes.forEach((pass) => {
    ctx.strokeStyle = pass.style; ctx.lineWidth = pass.width;
    ctx.beginPath();
    path.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
    ctx.stroke();
  });
  // the cone beyond the glass, widening toward the ship as it turns away
  ctx.save();
  ctx.translate(GLASS_POINT.x, GLASS_POINT.y);
  ctx.rotate(sweep);
  const cone = ctx.createLinearGradient(0, 0, 150, 0);
  cone.addColorStop(0, 'rgba(255,240,190,0.55)');
  cone.addColorStop(1, 'rgba(255,240,190,0.05)');
  ctx.fillStyle = cone;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(150, -52); ctx.lineTo(150, 52); ctx.closePath(); ctx.fill();
  ctx.restore();
  lightPool(ctx, 1186, 292, 120, 'rgba(255,233,168,A)', 0.45);
  lightPool(ctx, LENS_CENTER.x, LENS_CENTER.y, 180, 'rgba(255,224,140,A)', 0.3);
}

// v4 finale: the payoff outside. The tower on its cliff, the beam sweeping
// the storm water, and the Petrel — large, bow turned away — leaving the
// reef behind her. Elias stands small on the gallery (drawn by main.js at
// gallery scale). Everything here keys off finaleT and the seeded frame,
// so a staged finale frame is identical on every run.
function drawFinaleShip(ctx, x, y, s, t) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.8) * 3);
  ctx.rotate(-0.045);
  ctx.scale(s, s);
  // hull, bow pointing left — away from the reef
  ctx.fillStyle = '#101c2e';
  ctx.beginPath();
  ctx.moveTo(-118, 2); ctx.lineTo(96, 2); ctx.lineTo(78, 30); ctx.lineTo(-72, 30);
  ctx.quadraticCurveTo(-104, 20, -118, 2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,238,255,0.75)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-118, 2); ctx.lineTo(96, 2); ctx.stroke();
  // superstructure + funnel + mast
  ctx.fillStyle = '#1d2c46';
  ctx.fillRect(-58, -30, 84, 32);
  ctx.fillRect(34, -44, 16, 46);
  ctx.fillRect(-14, -62, 5, 34);
  ctx.strokeStyle = 'rgba(200,220,240,0.5)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-14, -62); ctx.lineTo(-104, -2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -62); ctx.lineTo(84, -2); ctx.stroke();
  // funnel smoke trailing behind the turn
  ctx.fillStyle = 'rgba(200,214,232,0.35)';
  ctx.beginPath(); ctx.ellipse(58, -52, 16, 8, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(80, -58, 22, 10, 0.3, 0, Math.PI * 2); ctx.fill();
  // lit portholes and mast light
  ctx.fillStyle = '#ffd873';
  [-46, -30, -14, 2, 18, 42].forEach((lx) => { ctx.beginPath(); ctx.arc(lx, -14, 4, 0, Math.PI * 2); ctx.fill(); });
  [-70, -40, -10, 20, 50].forEach((lx) => { ctx.beginPath(); ctx.arc(lx, 11, 3.2, 0, Math.PI * 2); ctx.fill(); });
  ctx.beginPath(); ctx.arc(-11, -68, 4.6, 0, Math.PI * 2); ctx.fill();
  const halo = ctx.createRadialGradient(-11, -68, 1, -11, -68, 26);
  halo.addColorStop(0, 'rgba(255,216,115,0.55)'); halo.addColorStop(1, 'rgba(255,216,115,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(-11, -68, 26, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'PETREL', -8, 27, 'bold 14px Georgia', '#dfe9f5');
  ctx.restore();
}

export function paintFinaleExterior(ctx, state, t) {
  // storm sky
  ctx.fillStyle = verticalGradient(ctx, 0, 620, [[0, '#0a1424'], [0.55, '#16263e'], [1, '#0e1c30']]);
  ctx.fillRect(0, 0, 1280, 620);
  ctx.fillStyle = 'rgba(230,238,250,0.14)';
  ctx.beginPath(); ctx.arc(150, 150, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(16,26,44,0.75)';
  [[240, 140, 150, 26], [520, 120, 190, 30], [900, 132, 220, 28], [1150, 150, 150, 24]].forEach(([cx, cy, w, h]) => {
    ctx.beginPath(); ctx.ellipse(cx, cy, w, h, 0, 0, Math.PI * 2); ctx.fill();
  });
  // the sea
  drawSea(ctx, t, 336);
  // the cliff the tower stands on
  ctx.fillStyle = '#131f30';
  ctx.beginPath();
  ctx.moveTo(0, 620); ctx.lineTo(0, 428); ctx.lineTo(180, 408); ctx.lineTo(430, 400);
  ctx.lineTo(520, 472); ctx.lineTo(560, 620);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(159,180,204,0.28)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 428); ctx.lineTo(180, 408); ctx.lineTo(430, 400); ctx.lineTo(520, 472); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,110,140,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(120, 440); ctx.lineTo(170, 520); ctx.moveTo(300, 430); ctx.lineTo(350, 530); ctx.moveTo(440, 420); ctx.lineTo(490, 500); ctx.stroke();
  // foam where the sea worries the cliff foot
  ctx.strokeStyle = 'rgba(242,249,255,0.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(520, 500, 52, 8, 0, 0, Math.PI * 2); ctx.stroke();
  // the keeper cottage at the cliff foot, one window lit
  ctx.fillStyle = '#1a2436';
  ctx.fillRect(36, 362, 104, 46);
  ctx.beginPath(); ctx.moveTo(28, 362); ctx.lineTo(88, 334); ctx.lineTo(148, 362); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd873'; ctx.fillRect(74, 378, 16, 18);
  ctx.fillStyle = 'rgba(200,214,232,0.3)';
  ctx.beginPath(); ctx.ellipse(124, 330, 10, 6, 0.4, 0, Math.PI * 2); ctx.fill();
  // path lights from cottage to tower
  ctx.fillStyle = 'rgba(255,216,115,0.8)';
  [[168, 402], [196, 406], [224, 404]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill(); });
  // the tower: cream with red bands, tapering up to the gallery
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(214, 408); ctx.lineTo(232, 214); ctx.lineTo(298, 214); ctx.lineTo(316, 408);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#e6dcc4'; ctx.fillRect(210, 210, 110, 200);
  ctx.fillStyle = '#a83a2c'; ctx.fillRect(210, 262, 110, 34); ctx.fillRect(210, 340, 110, 36);
  ctx.fillStyle = 'rgba(20,30,48,0.22)'; ctx.fillRect(282, 210, 30, 200);
  ctx.restore();
  ctx.strokeStyle = '#0c1424'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(214, 408); ctx.lineTo(232, 214); ctx.lineTo(298, 214); ctx.lineTo(316, 408); ctx.stroke();
  ctx.fillStyle = '#ffd873'; ctx.fillRect(256, 316, 14, 20);
  ctx.strokeStyle = '#0c1424'; ctx.lineWidth = 2; ctx.strokeRect(256, 316, 14, 20);
  // gallery deck + railing; Elias stands at its seaward edge (main.js)
  rect(ctx, 206, 204, 132, 11, '#1c2436');
  ctx.strokeStyle = '#7d90ac'; ctx.lineWidth = 2.6;
  for (let rx = 212; rx <= 334; rx += 14) { ctx.beginPath(); ctx.moveTo(rx, 204); ctx.lineTo(rx, 188); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(208, 188); ctx.lineTo(336, 188); ctx.stroke();
  // the lit lamp room under its red roof
  lightPool(ctx, 265, 182, 210, 'rgba(255,224,140,A)', 0.5);
  rect(ctx, 238, 158, 54, 48, '#ffe9a8');
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 3; ctx.strokeRect(238, 158, 54, 48);
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(256, 158); ctx.lineTo(256, 206); ctx.moveTo(274, 158); ctx.lineTo(274, 206); ctx.stroke();
  ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.ellipse(265, 182, 9, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8c2f26';
  ctx.beginPath(); ctx.moveTo(230, 158); ctx.lineTo(265, 126); ctx.lineTo(300, 158); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(265, 122, 3.4, 0, Math.PI * 2); ctx.fill();
  // the beam sweeping out to the turning ship
  const sweep = Math.sin(state.finaleT * 0.7) * 0.045;
  ctx.save();
  ctx.translate(265, 182); ctx.rotate(sweep);
  const cone = ctx.createLinearGradient(0, 0, 660, 0);
  cone.addColorStop(0, 'rgba(255,240,190,0.5)');
  cone.addColorStop(1, 'rgba(255,240,190,0.06)');
  ctx.fillStyle = cone;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(660, 118); ctx.lineTo(660, 262); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,210,0.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(660, 190); ctx.stroke();
  ctx.restore();
  lightPool(ctx, 905, 392, 190, 'rgba(255,233,168,A)', 0.4);
  // the Petrel, turning away: curved wake trailing toward the reef she leaves
  ctx.strokeStyle = 'rgba(240,248,255,0.7)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1010, 424); ctx.quadraticCurveTo(1120, 448, 1196, 500); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,248,255,0.4)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(1004, 436); ctx.quadraticCurveTo(1108, 466, 1178, 516); ctx.stroke();
  drawFinaleShip(ctx, 905, 392, 2.05, t);
  namePlate(ctx, 'PETREL — TURNING AWAY', 905, 296, '#a8e6a1');
  // the reef she is leaving: black teeth, white foam, foreground right
  ctx.fillStyle = '#0a1424';
  ctx.beginPath();
  ctx.moveTo(1024, 540); ctx.lineTo(1060, 478); ctx.lineTo(1088, 540);
  ctx.lineTo(1128, 466); ctx.lineTo(1160, 540); ctx.lineTo(1200, 482);
  ctx.lineTo(1228, 540); ctx.lineTo(1256, 496); ctx.lineTo(1280, 540);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(242,249,255,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(1150, 534, 120, 12, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,249,255,0.45)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.ellipse(1150, 552, 140, 10, 0, 0, Math.PI * 2); ctx.stroke();
  const spray = makeRng(131 + Math.floor(t * 7));
  ctx.fillStyle = 'rgba(240,248,255,0.8)';
  for (let i = 0; i < 14; i++) {
    const sx = 1040 + spray() * 230;
    const sy = 528 - spray() * 34;
    ctx.beginPath(); ctx.arc(sx, sy, 1.8 + spray() * 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(122,24,20,0.94)';
  ctx.fillRect(1104, 440, 92, 26);
  ctx.strokeStyle = '#ff9d8a'; ctx.lineWidth = 2; ctx.strokeRect(1104, 440, 92, 26);
  text(ctx, 'REEF', 1150, 459, 'bold 17px Georgia', '#ffe3dc');
  drawRain(ctx, t, 0.85);
  vignette(ctx, 0.3);
}
