// actors.js — Elias the keeper and Tomas the fisher, drawn as readable silhouettes.

export function drawElias(ctx, x, groundY, walkPhase, facing, hasLantern, t) {
  const bob = Math.sin(walkPhase) * 3;
  const legSwing = Math.sin(walkPhase) * 10;
  ctx.save();
  ctx.translate(x, groundY + bob);
  ctx.scale(facing, 1);
  // legs
  ctx.strokeStyle = '#1c2436'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(legSwing, -4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(-legSwing, -4); ctx.stroke();
  // oilskin coat
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(-17, -118); ctx.lineTo(17, -118); ctx.lineTo(21, -58); ctx.lineTo(-21, -58); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b9862f'; ctx.fillRect(-21, -70, 42, 6);
  // arm
  ctx.strokeStyle = '#c9973a'; ctx.lineWidth = 8;
  const armSwing = Math.sin(walkPhase) * 6;
  ctx.beginPath(); ctx.moveTo(12, -108); ctx.lineTo(24 + armSwing, -72); ctx.stroke();
  // head and sou'wester hat
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(2, -130, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#24304a';
  ctx.beginPath(); ctx.ellipse(2, -140, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(2, -142, 12, Math.PI, 0); ctx.fill();
  // beard
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath(); ctx.ellipse(8, -120, 6, 9, 0, 0, Math.PI * 2); ctx.fill();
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
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-6, -4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(8, -4); ctx.stroke();
  // sweater
  ctx.fillStyle = warmed ? '#7a4a3a' : '#4a5a74';
  ctx.beginPath();
  ctx.moveTo(-18, -116); ctx.lineTo(18, -116); ctx.lineTo(20, -56); ctx.lineTo(-20, -56); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = warmed ? '#6b4032' : '#3d4c63'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-14, -106); ctx.lineTo(-30, -70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -106); ctx.lineTo(28, -74); ctx.stroke();
  // head, cap, grey beard
  ctx.fillStyle = '#d9a077';
  ctx.beginPath(); ctx.arc(0, -128, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3d2b';
  ctx.beginPath(); ctx.ellipse(0, -138, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-12, -146, 24, 8);
  ctx.fillStyle = '#cfd4da';
  ctx.beginPath(); ctx.ellipse(0, -114, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
  if (!warmed) {
    ctx.strokeStyle = 'rgba(200,220,240,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-26, -96); ctx.lineTo(-20, -90); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -92); ctx.lineTo(30, -86); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, groundY + 4, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
}
