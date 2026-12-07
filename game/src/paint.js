// paint.js — painterly canvas helpers: light pools, brush texture, vignette, rain, sea.

import { makeRng } from './rng.js';

export function rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }

export function text(ctx, value, x, y, font, color, align) {
  ctx.fillStyle = color; ctx.font = font; ctx.textAlign = align || 'center';
  ctx.fillText(value, x, y);
}

export function verticalGradient(ctx, y0, y1, stops) {
  const grad = ctx.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([at, color]) => grad.addColorStop(at, color));
  return grad;
}

// A warm pool of light on a surface: the painter's oldest trick.
export function lightPool(ctx, x, y, radius, color, alpha) {
  const grad = ctx.createRadialGradient(x, y, 2, x, y, radius);
  grad.addColorStop(0, color.replace('A', String(alpha)));
  grad.addColorStop(1, color.replace('A', '0'));
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
}

// Short seeded brush strokes so flat fills read as painted, not vector-flat.
export function brushTexture(ctx, seed, x, y, w, h, count, colors, alpha) {
  const rng = makeRng(seed);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const sx = x + rng() * w;
    const sy = y + rng() * h;
    const len = 8 + rng() * 26;
    const ang = (rng() - 0.5) * 0.5;
    ctx.strokeStyle = colors[Math.floor(rng() * colors.length)];
    ctx.lineWidth = 1.5 + rng() * 3.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

export function vignette(ctx, strength) {
  const grad = ctx.createRadialGradient(640, 300, 320, 640, 300, 860);
  grad.addColorStop(0, 'rgba(4,8,16,0)');
  grad.addColorStop(1, 'rgba(4,8,16,' + strength + ')');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 600);
}

export function softShadow(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2); ctx.fill();
}

// Two rain layers: far fine streaks, near bold streaks, both wind-slanted.
export function drawRain(ctx, t, intensity) {
  const layers = [
    { count: 110, len: 16, width: 1.4, alpha: 0.3, speed: 6, seed: 777 },
    { count: 55, len: 30, width: 2.4, alpha: 0.5, speed: 11, seed: 4242 },
  ];
  layers.forEach((layer) => {
    const rng = makeRng(layer.seed + Math.floor(t * layer.speed));
    ctx.strokeStyle = 'rgba(185,210,240,' + layer.alpha + ')';
    ctx.lineWidth = layer.width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < layer.count * (intensity || 1); i++) {
      const x = rng() * 1340 - 30;
      const y = rng() * 620;
      ctx.moveTo(x, y);
      ctx.lineTo(x - layer.len * 0.32, y + layer.len);
    }
    ctx.stroke();
  });
}

// The storm sea: layered swell rows with moving foam caps.
export function drawSea(ctx, t, yTop) {
  const grad = ctx.createLinearGradient(0, yTop, 0, 620);
  grad.addColorStop(0, '#2c4a6b'); grad.addColorStop(0.5, '#1c3350'); grad.addColorStop(1, '#0e1c30');
  ctx.fillStyle = grad; ctx.fillRect(0, yTop, 1280, 620 - yTop);
  for (let row = 0; row < 5; row++) {
    const baseY = yTop + 20 + row * 30;
    ctx.strokeStyle = 'rgba(200,225,250,' + (0.22 + row * 0.07) + ')';
    ctx.lineWidth = 2 + row * 0.5;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 24) {
      const y = baseY + Math.sin(x * 0.016 + t * (1.6 + row * 0.25) + row * 1.7) * (4 + row);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // foam caps where the swell crests
    ctx.fillStyle = 'rgba(240,248,255,' + (0.35 + row * 0.08) + ')';
    for (let x = 12; x <= 1280; x += 24) {
      const phase = Math.sin(x * 0.016 + t * (1.6 + row * 0.25) + row * 1.7);
      if (phase > 0.86) {
        const y = baseY + phase * (4 + row);
        ctx.beginPath(); ctx.ellipse(x, y, 9 + row * 2, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
}

// The SS Petrel: hull, lit portholes, mast light, a wake of foam.
export function drawShip(ctx, x, y, scale, turning, t) {
  ctx.save(); ctx.translate(x, y + Math.sin((t || 0) * 1.8) * 2 * scale); ctx.scale(scale, scale);
  if (turning) ctx.rotate(-0.07);
  ctx.fillStyle = 'rgba(230,242,255,0.5)';
  ctx.beginPath(); ctx.ellipse(0, 24, 86, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#16233a';
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(72, 0); ctx.lineTo(54, 21); ctx.lineTo(-54, 21); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#223450';
  ctx.fillRect(-36, -21, 54, 21);
  ctx.fillRect(24, -31, 11, 31);
  ctx.fillRect(-7, -45, 4, 25);
  ctx.strokeStyle = 'rgba(215,235,255,0.7)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(72, 0); ctx.stroke();
  ctx.strokeStyle = 'rgba(215,235,255,0.45)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.lineTo(-54, 21); ctx.moveTo(72, 0); ctx.lineTo(54, 21); ctx.stroke();
  ctx.fillStyle = '#ffd873';
  [-26, -12, 2, 30].forEach((lx) => { ctx.beginPath(); ctx.arc(lx, -10, 3.1, 0, Math.PI * 2); ctx.fill(); });
  ctx.beginPath(); ctx.arc(-5, -49, 3.6, 0, Math.PI * 2); ctx.fill();
  const halo = ctx.createRadialGradient(-5, -49, 1, -5, -49, 20);
  halo.addColorStop(0, 'rgba(255,216,115,0.5)'); halo.addColorStop(1, 'rgba(255,216,115,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(-5, -49, 20, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// A door with a painted name plate that always sits inside the frame.
export function drawDoor(ctx, x, y, w, h, color, label) {
  softShadow(ctx, x + w / 2, y + h + 4, w * 0.55, 7);
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, color); grad.addColorStop(0.5, shade(color, 18)); grad.addColorStop(1, shade(color, -14));
  ctx.fillStyle = grad; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#0c1424'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 2;
  ctx.strokeRect(x + 9, y + 12, w - 18, h * 0.42);
  ctx.strokeRect(x + 9, y + h * 0.56, w - 18, h * 0.36);
  ctx.fillStyle = '#e8b64c'; ctx.beginPath(); ctx.arc(x + w - 15, y + h / 2, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8c6420'; ctx.beginPath(); ctx.arc(x + w - 15, y + h / 2, 2, 0, Math.PI * 2); ctx.fill();
  if (label) {
    ctx.font = 'bold 16px Georgia';
    const plateW = Math.min(w + 26, ctx.measureText(label).width + 18);
    const plateX = Math.min(Math.max(x + w / 2 - plateW / 2, 8), 1280 - plateW - 8);
    ctx.fillStyle = 'rgba(10,16,28,0.92)';
    ctx.fillRect(plateX, y - 30, plateW, 24);
    ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 1.6; ctx.strokeRect(plateX, y - 30, plateW, 24);
    text(ctx, label, plateX + plateW / 2, y - 13, 'bold 16px Georgia', '#f2e4c8');
  }
}

export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp((n >> 16) + amount);
  const g = clamp(((n >> 8) & 255) + amount);
  const b = clamp((n & 255) + amount);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

// A brass name plate for objects (RESERVOIR, GEAR, ...), clamped inside the frame.
export function namePlate(ctx, label, cx, y, color) {
  ctx.font = 'bold 17px Georgia';
  const w = ctx.measureText(label).width + 16;
  const x = Math.min(Math.max(cx - w / 2, 8), 1280 - w - 8);
  ctx.fillStyle = 'rgba(10,16,28,0.85)';
  ctx.fillRect(x, y - 17, w, 23);
  ctx.strokeStyle = 'rgba(201,162,76,0.8)'; ctx.lineWidth = 1.4; ctx.strokeRect(x, y - 17, w, 23);
  text(ctx, label, x + w / 2, y, 'bold 17px Georgia', color || '#e8eef4');
}
