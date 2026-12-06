// actors.js — Elias the keeper and Tomas the fisher, drawn as readable silhouettes.

export function drawElias(ctx, x, groundY, walkPhase, facing, hasLantern, t) {
  const bob = Math.sin(walkPhase) * 3;
  const legSwing = Math.sin(walkPhase) * 10;
  ctx.save();
  ctx.translate(x, groundY + bob);
  ctx.scale(facing, 1);
  // legs with boots
  ctx.strokeStyle = '#1c2436'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(legSwing, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(-legSwing, -8); ctx.stroke();
  ctx.fillStyle = '#101828';
  ctx.fillRect(legSwing - 3, -10, 13, 6); ctx.fillRect(-legSwing - 3, -10, 13, 6);
  // oilskin coat: shoulders, tapered waist, flared skirt
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(-19, -116);
  ctx.quadraticCurveTo(-21, -92, -16, -74);
  ctx.lineTo(-24, -52);
  ctx.quadraticCurveTo(0, -46, 24, -52);
  ctx.lineTo(16, -74);
  ctx.quadraticCurveTo(21, -92, 19, -116);
  ctx.quadraticCurveTo(0, -123, -19, -116);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b9862f'; ctx.fillRect(-18, -72, 36, 6);
  ctx.fillStyle = '#8c6420'; ctx.fillRect(-3, -72, 6, 6);
  ctx.strokeStyle = 'rgba(120,80,20,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -116); ctx.lineTo(0, -74); ctx.stroke();
  ctx.fillStyle = '#6e4f16';
  [-104, -94, -84].forEach((by) => { ctx.beginPath(); ctx.arc(4, by, 1.8, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = '#7a4a3a'; ctx.fillRect(-9, -122, 18, 7);
  // arms: lantern arm forward, far arm swinging
  const armSwing = Math.sin(walkPhase) * 6;
  ctx.strokeStyle = '#b9862f'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-14, -108); ctx.lineTo(-22 - armSwing, -74); ctx.stroke();
  ctx.strokeStyle = '#c9973a';
  ctx.beginPath(); ctx.moveTo(14, -108); ctx.lineTo(26 + armSwing * 0.4, -70); ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(26 + armSwing * 0.4, -68, 4, 0, Math.PI * 2); ctx.fill();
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
  if (hasLantern) {
    ctx.strokeStyle = 'rgba(255,233,168,0.95)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(19, -112); ctx.quadraticCurveTo(21, -88, 16, -72); ctx.lineTo(23, -54); ctx.stroke();
    ctx.beginPath(); ctx.arc(10, -132, 9, -0.9, 0.7); ctx.stroke();
  }
  if (hasLantern) {
    const sway = Math.sin(t * 2.2) * 3;
    const lx = 30 + sway; const ly = -58;
    const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 90);
    glow.addColorStop(0, 'rgba(255,214,110,0.55)');
    glow.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(lx, ly, 90, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2b3448'; ctx.lineWidth = 3;
    ctx.strokeRect(lx - 8, ly - 12, 16, 22);
    ctx.fillStyle = '#ffd873';
    ctx.beginPath(); ctx.ellipse(lx, ly, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // soft shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, groundY + 4, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
}

export function drawTomas(ctx, x, groundY, t, warmed) {
  const sway = Math.sin(t * 1.4) * 2;
  ctx.save();
  ctx.translate(x + sway, groundY);
  ctx.strokeStyle = '#22304a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-6, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(8, -8); ctx.stroke();
  ctx.fillStyle = '#101828';
  ctx.fillRect(-12, -10, 13, 6); ctx.fillRect(3, -10, 13, 6);
  // fish basket at his feet, tails up
  ctx.fillStyle = '#8c6a3a';
  ctx.beginPath(); ctx.moveTo(-52, -26); ctx.lineTo(-20, -26); ctx.lineTo(-25, -2); ctx.lineTo(-47, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-50, -18); ctx.lineTo(-22, -18); ctx.moveTo(-48, -10); ctx.lineTo(-24, -10); ctx.stroke();
  ctx.fillStyle = '#9fb4cc';
  ctx.beginPath(); ctx.moveTo(-44, -26); ctx.lineTo(-48, -36); ctx.lineTo(-38, -33); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -26); ctx.lineTo(-27, -37); ctx.lineTo(-21, -31); ctx.closePath(); ctx.fill();
  // sweater with knit bands
  ctx.fillStyle = warmed ? '#7a4a3a' : '#4a5a74';
  ctx.beginPath();
  ctx.moveTo(-19, -116);
  ctx.quadraticCurveTo(-21, -88, -19, -56);
  ctx.lineTo(19, -56);
  ctx.quadraticCurveTo(21, -88, 19, -116);
  ctx.quadraticCurveTo(0, -122, -19, -116);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = warmed ? 'rgba(255,200,150,0.55)' : 'rgba(201,214,232,0.5)'; ctx.lineWidth = 2.4;
  [-96, -84, -68].forEach((sy) => { ctx.beginPath(); ctx.moveTo(-19, sy); ctx.lineTo(19, sy); ctx.stroke(); });
  ctx.strokeStyle = warmed ? '#6b4032' : '#3d4c63'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-14, -106); ctx.lineTo(-30, -70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -106); ctx.lineTo(28, -74); ctx.stroke();
  ctx.strokeStyle = 'rgba(220,232,245,0.65)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(24, -80); ctx.lineTo(38, -58); ctx.moveTo(30, -84); ctx.lineTo(42, -64); ctx.moveTo(22, -70); ctx.lineTo(40, -66); ctx.stroke();
  // head: wool cap with ribs, face, grey beard
  ctx.fillStyle = '#d9a077';
  ctx.beginPath(); ctx.arc(0, -128, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,28,0.9)';
  ctx.beginPath(); ctx.arc(-4, -129, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -129, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfd4da';
  ctx.beginPath(); ctx.ellipse(0, -115, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(140,150,160,0.8)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-4, -120); ctx.lineTo(-4, -108); ctx.moveTo(3, -121); ctx.lineTo(3, -108); ctx.stroke();
  ctx.fillStyle = '#5a3d2b';
  ctx.beginPath(); ctx.arc(0, -136, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(-14, -139, 28, 6);
  ctx.strokeStyle = 'rgba(30,20,12,0.7)'; ctx.lineWidth = 1.6;
  [-9, -4, 1, 6, 11].forEach((rx) => { ctx.beginPath(); ctx.moveTo(rx, -147); ctx.lineTo(rx, -140); ctx.stroke(); });
  ctx.fillStyle = '#8c6a4a'; ctx.beginPath(); ctx.arc(0, -150, 4, 0, Math.PI * 2); ctx.fill();
  if (!warmed) {
    ctx.strokeStyle = 'rgba(200,220,240,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-26, -96); ctx.lineTo(-20, -90); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -92); ctx.lineTo(30, -86); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, groundY + 4, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
}
