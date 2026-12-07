// actors.js — Elias the keeper, Tomas the fisher, and Mara at her harbor station.
// Characters read by silhouette first: sou'wester and oilskin, wool cap and beard,
// headset and harbor charts.

import { lightPool, softShadow, text, rect } from './paint.js';
import { drawSea } from './paint.js';
import { makeRng } from './rng.js';

// Elias, the lighthouse keeper. `scale` lets the cover stage him as the hero.
export function drawElias(ctx, x, groundY, walkPhase, facing, hasLantern, t, scale) {
  const s = scale || 1;
  const bob = Math.sin(walkPhase) * 3 * s;
  const legSwing = Math.sin(walkPhase) * 11 * s;
  // lantern light first, so the keeper stands inside his own glow
  if (hasLantern) {
    const sway = Math.sin(t * 2.2) * 3 * s;
    const lx = x + facing * (30 * s + sway);
    const ly = groundY - 58 * s;
    lightPool(ctx, lx, ly, 130 * s, 'rgba(255,214,110,A)', 0.42);
    lightPool(ctx, x, groundY - 40 * s, 90 * s, 'rgba(255,190,90,A)', 0.16);
  }
  softShadow(ctx, x, groundY + 5 * s, 30 * s, 7 * s);
  ctx.save();
  ctx.translate(x, groundY + bob);
  ctx.scale(facing * s, s);
  // legs with boots
  ctx.strokeStyle = '#1c2436'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(legSwing / s, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(-legSwing / s, -8); ctx.stroke();
  ctx.fillStyle = '#101828';
  ctx.fillRect(legSwing / s - 3, -10, 13, 6); ctx.fillRect(-legSwing / s - 3, -10, 13, 6);
  // oilskin coat: shoulders, tapered waist, flared skirt, wet sheen
  const coat = ctx.createLinearGradient(-22, -120, 22, -50);
  coat.addColorStop(0, '#e2ae4a'); coat.addColorStop(0.55, '#d9a441'); coat.addColorStop(1, '#b9862f');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-19, -116);
  ctx.quadraticCurveTo(-21, -92, -16, -74);
  ctx.lineTo(-24, -52);
  ctx.quadraticCurveTo(0, -46, 24, -52);
  ctx.lineTo(16, -74);
  ctx.quadraticCurveTo(21, -92, 19, -116);
  ctx.quadraticCurveTo(0, -123, -19, -116);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,200,0.35)';
  ctx.beginPath(); ctx.moveTo(8, -118); ctx.quadraticCurveTo(18, -92, 15, -58); ctx.lineTo(20, -56); ctx.quadraticCurveTo(20, -92, 16, -116); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b9862f'; ctx.fillRect(-18, -72, 36, 6);
  ctx.fillStyle = '#8c6420'; ctx.fillRect(-3, -72, 6, 6);
  ctx.strokeStyle = 'rgba(120,80,20,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -116); ctx.lineTo(0, -74); ctx.stroke();
  ctx.fillStyle = '#6e4f16';
  [-104, -94, -84].forEach((by) => { ctx.beginPath(); ctx.arc(4, by, 1.8, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = '#7a4a3a'; ctx.fillRect(-9, -122, 18, 7);
  // arms: lantern arm forward and raised, far arm swinging
  const armSwing = Math.sin(walkPhase) * 6;
  ctx.strokeStyle = '#b9862f'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-14, -108); ctx.lineTo(-22 - armSwing, -74); ctx.stroke();
  ctx.strokeStyle = '#c9973a';
  ctx.beginPath(); ctx.moveTo(14, -108); ctx.quadraticCurveTo(26, -92, 27 + armSwing * 0.3, -72); ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(27 + armSwing * 0.3, -70, 4, 0, Math.PI * 2); ctx.fill();
  // head: face, nose hint, sou'wester with a clear brim
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(2, -130, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,28,0.9)';
  ctx.beginPath(); ctx.arc(7, -131, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(160,100,60,0.9)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(12, -128); ctx.lineTo(14, -125); ctx.lineTo(11, -124); ctx.stroke();
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath(); ctx.ellipse(6, -119, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(170,160,140,0.8)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(2, -124); ctx.lineTo(3, -112); ctx.moveTo(8, -125); ctx.lineTo(9, -112); ctx.stroke();
  ctx.fillStyle = '#24304a';
  ctx.beginPath(); ctx.arc(1, -141, 12, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1, -140, 23, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-14, -137, 9, 4.5, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#101828'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-6, -138); ctx.lineTo(-4, -126); ctx.stroke();
  // rim light from the lantern on coat edge and face
  if (hasLantern) {
    ctx.strokeStyle = 'rgba(255,233,168,0.95)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(19, -112); ctx.quadraticCurveTo(21, -88, 16, -72); ctx.lineTo(23, -54); ctx.stroke();
    ctx.beginPath(); ctx.arc(10, -132, 9, -0.9, 0.7); ctx.stroke();
  }
  // the storm lantern itself, swinging gently
  if (hasLantern) {
    const sway = Math.sin(t * 2.2) * 3;
    const lx = 30 + sway; const ly = -56;
    ctx.strokeStyle = '#2b3448'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(27, -70); ctx.lineTo(lx, ly - 14); ctx.stroke();
    ctx.strokeRect(lx - 8, ly - 12, 16, 22);
    ctx.fillStyle = '#ffd873';
    ctx.beginPath(); ctx.ellipse(lx, ly, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.ellipse(lx, ly + 1, 2, 4, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawTomas(ctx, x, groundY, t, warmed) {
  const sway = Math.sin(t * 1.4) * 2;
  // v4: warm lantern glow from Elias's side separates Tomas from the wall —
  // he reads by silhouette first: dark mass, dark outline, warm rim light.
  lightPool(ctx, x - 34, groundY - 72, 128, 'rgba(255,205,105,A)', 0.4);
  softShadow(ctx, x, groundY + 5, 32, 7);
  ctx.save();
  ctx.translate(x + sway, groundY);
  ctx.strokeStyle = '#141e30'; ctx.lineWidth = 9.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-6, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(8, -8); ctx.stroke();
  ctx.fillStyle = '#0a1220';
  ctx.fillRect(-12, -10, 13, 6); ctx.fillRect(3, -10, 13, 6);
  // fish basket at his feet, tails up
  ctx.fillStyle = '#7a5a30';
  ctx.beginPath(); ctx.moveTo(-54, -26); ctx.lineTo(-20, -26); ctx.lineTo(-25, -2); ctx.lineTo(-49, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2e2013'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.strokeStyle = '#4a3823'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-52, -18); ctx.lineTo(-22, -18); ctx.moveTo(-50, -10); ctx.lineTo(-24, -10); ctx.stroke();
  ctx.fillStyle = '#b8cce0';
  ctx.beginPath(); ctx.moveTo(-46, -26); ctx.lineTo(-50, -37); ctx.lineTo(-39, -33); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-31, -26); ctx.lineTo(-28, -38); ctx.lineTo(-21, -31); ctx.closePath(); ctx.fill();
  // sweater with knit bands; warmer color once the tea lands.
  // v4: deep, dark mass with a hard outline so the silhouette holds small.
  const sweater = ctx.createLinearGradient(-22, -120, 22, -56);
  sweater.addColorStop(0, warmed ? '#7a4632' : '#2f4258');
  sweater.addColorStop(1, warmed ? '#472b20' : '#182638');
  ctx.fillStyle = sweater;
  ctx.beginPath();
  ctx.moveTo(-21, -116);
  ctx.quadraticCurveTo(-23, -88, -21, -56);
  ctx.lineTo(21, -56);
  ctx.quadraticCurveTo(23, -88, 21, -116);
  ctx.quadraticCurveTo(0, -123, -21, -116);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#081020'; ctx.lineWidth = 3.6; ctx.stroke();
  ctx.strokeStyle = warmed ? 'rgba(255,205,150,0.7)' : 'rgba(190,210,235,0.55)'; ctx.lineWidth = 2.6;
  [-96, -84, -68].forEach((sy) => { ctx.beginPath(); ctx.moveTo(-20, sy); ctx.lineTo(20, sy); ctx.stroke(); });
  // rust scarf: Tomas's silhouette signature against Elias's sou'wester
  ctx.fillStyle = '#a03d2a';
  ctx.fillRect(-13, -121, 26, 8);
  ctx.strokeStyle = '#081020'; ctx.lineWidth = 2; ctx.strokeRect(-13, -121, 26, 8);
  ctx.beginPath(); ctx.moveTo(8, -114); ctx.lineTo(15, -114); ctx.lineTo(13, -94); ctx.lineTo(7, -96); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = warmed ? '#3d241c' : '#141f31'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-15, -106); ctx.lineTo(-31, -70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(15, -106); ctx.lineTo(29, -74); ctx.stroke();
  // netting in his hands
  ctx.strokeStyle = 'rgba(225,238,250,0.75)'; ctx.lineWidth = 1.9;
  ctx.beginPath(); ctx.moveTo(24, -80); ctx.lineTo(38, -58); ctx.moveTo(30, -84); ctx.lineTo(42, -64); ctx.moveTo(22, -70); ctx.lineTo(40, -66); ctx.stroke();
  // head: wool cap with ribs, face, grey beard — all dark-outlined
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(0, -128, 12.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#081020'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = 'rgba(40,26,18,0.95)';
  ctx.beginPath(); ctx.arc(-4, -129, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -129, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#dde3ea';
  ctx.beginPath(); ctx.ellipse(0, -114, 10.5, 12.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5a6675'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,132,145,0.85)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-4, -120); ctx.lineTo(-4, -107); ctx.moveTo(3, -121); ctx.lineTo(3, -107); ctx.stroke();
  ctx.fillStyle = '#6e2f22';
  ctx.beginPath(); ctx.arc(0, -136, 13.5, Math.PI, 0); ctx.fill();
  ctx.fillRect(-14.5, -139, 29, 6.5);
  ctx.strokeStyle = '#081020'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -136, 13.5, Math.PI, 0); ctx.stroke();
  ctx.strokeRect(-14.5, -139, 29, 6.5);
  ctx.strokeStyle = 'rgba(20,10,6,0.75)'; ctx.lineWidth = 1.6;
  [-9, -4, 1, 6, 11].forEach((rx) => { ctx.beginPath(); ctx.moveTo(rx, -147); ctx.lineTo(rx, -140); ctx.stroke(); });
  ctx.fillStyle = '#a8843a'; ctx.beginPath(); ctx.arc(0, -150, 4, 0, Math.PI * 2); ctx.fill();
  // warm rim light down the lantern side: cap, shoulder, arm, beard edge
  ctx.strokeStyle = 'rgba(255,222,140,0.98)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -136, 13.5, Math.PI * 0.92, Math.PI * 1.38); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-21, -112); ctx.quadraticCurveTo(-23, -88, -21, -60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -104); ctx.lineTo(-30, -72); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -114, 10.5, 12.5, 0, Math.PI * 0.95, Math.PI * 1.45); ctx.stroke();
  if (!warmed) {
    // shiver marks until the tea arrives
    const shiver = Math.sin(t * 22) * 1.6;
    ctx.strokeStyle = 'rgba(200,220,240,0.75)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-27 + shiver, -96); ctx.lineTo(-21 + shiver, -90); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(23 - shiver, -92); ctx.lineTo(29 - shiver, -86); ctx.stroke();
  } else {
    // steam curls from the thermos in his hands
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-30, -78); ctx.quadraticCurveTo(-34, -90, -29, -100); ctx.stroke();
  }
  ctx.restore();
}

// Mara at her harbor radio station, shown as an inset while she talks:
// headset on, charts pinned, the storm at her window, the Petrel's lights out there.
export function drawMaraStation(ctx, x, y, w, h, t, lampLit) {
  ctx.save();
  // frame
  ctx.fillStyle = '#101828'; ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 3; ctx.strokeRect(x - 6, y - 6, w + 12, h + 12);
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  // station interior
  const wall = ctx.createLinearGradient(0, y, 0, y + h);
  wall.addColorStop(0, '#3a2f3e'); wall.addColorStop(1, '#241c2c');
  ctx.fillStyle = wall; ctx.fillRect(x, y, w, h);
  // her window: rain and the ship's lights
  const winX = x + w - 118; const winY = y + 18; const winW = 96; const winH = 104;
  rect(ctx, winX, winY, winW, winH, '#16263e');
  ctx.save();
  ctx.beginPath(); ctx.rect(winX, winY, winW, winH); ctx.clip();
  drawSea(ctx, t, winY + 62);
  ctx.fillStyle = '#ffd873';
  ctx.beginPath(); ctx.arc(winX + 48, winY + 58, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(winX + 38, winY + 62, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(winX + 58, winY + 62, 2.2, 0, Math.PI * 2); ctx.fill();
  if (lampLit) {
    ctx.fillStyle = 'rgba(255,240,190,0.5)';
    ctx.beginPath(); ctx.moveTo(winX + 96, winY + 30); ctx.lineTo(winX + 48, winY + 58); ctx.lineTo(winX + 96, winY + 66); ctx.closePath(); ctx.fill();
  }
  const rng = makeRng(88 + Math.floor(t * 6));
  ctx.strokeStyle = 'rgba(185,210,240,0.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 9; i++) { const rx = winX + 4 + rng() * (winW - 8); const ry = winY + 4 + rng() * (winH - 12); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 11); }
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#54381f'; ctx.lineWidth = 5; ctx.strokeRect(winX, winY, winW, winH);
  // pinned harbor chart
  rect(ctx, x + 16, y + 16, 86, 64, '#e8dcc0');
  ctx.strokeStyle = '#8c6420'; ctx.lineWidth = 2; ctx.strokeRect(x + 16, y + 16, 86, 64);
  ctx.strokeStyle = '#33405c'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(x + 24, y + 62); ctx.quadraticCurveTo(x + 52, y + 34, x + 94, y + 58); ctx.stroke();
  ctx.fillStyle = '#c94f38'; ctx.beginPath(); ctx.arc(x + 66, y + 46, 3.4, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'REEF', x + 66, y + 38, 'bold 11px Georgia', '#8c3b2e');
  // desk + radio set with a glowing dial
  rect(ctx, x + 10, y + h - 52, w - 20, 10, '#54381f');
  rect(ctx, x + w - 150, y + h - 92, 92, 42, '#3c4658');
  ctx.strokeStyle = '#232d40'; ctx.lineWidth = 2.4; ctx.strokeRect(x + w - 150, y + h - 92, 92, 42);
  ctx.fillStyle = 'rgba(255,216,115,' + (0.7 + Math.sin(t * 3) * 0.2) + ')';
  ctx.beginPath(); ctx.arc(x + w - 128, y + h - 71, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#9fb4cc'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x + w - 70, y + h - 92); ctx.lineTo(x + w - 44, y + h - 128); ctx.stroke();
  // Mara herself: seated, headset, one hand on the key
  const mx = x + 92; const my = y + h - 52;
  lightPool(ctx, mx + 30, my - 60, 90, 'rgba(255,214,110,A)', 0.22);
  ctx.fillStyle = '#7a4a5e';
  ctx.beginPath(); ctx.moveTo(mx - 26, my); ctx.lineTo(mx - 18, my - 52); ctx.quadraticCurveTo(mx, my - 60, mx + 18, my - 52); ctx.lineTo(mx + 26, my); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(mx, my - 68, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a2e22';
  ctx.beginPath(); ctx.arc(mx, my - 76, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillRect(mx - 16, my - 76, 6, 22); ctx.fillRect(mx + 10, my - 76, 6, 22);
  ctx.fillStyle = 'rgba(60,40,28,0.9)';
  ctx.beginPath(); ctx.arc(mx - 5, my - 68, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(mx + 5, my - 68, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(mx, my - 70, 19, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.fillStyle = '#ffd873';
  ctx.fillRect(mx - 22, my - 74, 7, 14); ctx.fillRect(mx + 15, my - 74, 7, 14);
  ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(mx + 18, my - 62); ctx.lineTo(mx + 8, my - 55); ctx.stroke();
  ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(mx + 8, my - 55, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6b4032'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx + 16, my - 44); ctx.lineTo(mx + 44, my - 34); ctx.stroke();
  ctx.fillStyle = '#e8b48c'; ctx.beginPath(); ctx.arc(mx + 46, my - 33, 4, 0, Math.PI * 2); ctx.fill();
  // signal arcs from her headset while she talks
  ctx.strokeStyle = 'rgba(159,216,239,0.85)'; ctx.lineWidth = 2;
  const pulse = (t * 1.1) % 1;
  ctx.beginPath(); ctx.arc(mx + 30, my - 84, 6 + pulse * 12, -0.7, 0.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(mx + 30, my - 84, 12 + pulse * 12, -0.7, 0.9); ctx.stroke();
  ctx.restore();
  // caption plate
  ctx.font = 'bold 15px Georgia';
  const label = 'MARA — HARBOR STATION';
  const labelW = ctx.measureText(label).width + 16;
  ctx.fillStyle = 'rgba(10,16,28,0.92)';
  ctx.fillRect(x + 2, y + h - 24, labelW, 22);
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 1.6; ctx.strokeRect(x + 2, y + h - 24, labelW, 22);
  text(ctx, label, x + 2 + labelW / 2, y + h - 8, 'bold 15px Georgia', '#ffe9a8');
}
