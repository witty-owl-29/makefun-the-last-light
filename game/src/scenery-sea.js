// scenery-sea.js — shared scenery helpers: the Petrel's approach scale, room
// title plates, and the gear shape the boathouse shelf and lamp housing share.

import { petrelMinutesOut } from './state.js';
import { text } from './paint.js';

// The ship grows as its minutes-to-reef shrink; every window uses this scale.
export function shipScaleFor(state) {
  const minutes = petrelMinutesOut(state);
  return 0.42 + ((60 - minutes) / 60) * 0.5;
}

export function roomTitle(ctx, title, color) {
  text(ctx, title, 640, 50, 'bold 30px Georgia', color);
  ctx.strokeStyle = 'rgba(201,162,76,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(520, 62); ctx.lineTo(760, 62); ctx.stroke();
}

// One toothed gear, drawn on the boathouse shelf and inside the lamp housing.
export function drawGearShape(ctx, cx, cy, r, color, holeColor, rotation) {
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
