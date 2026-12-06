// inventory.js — the seven items, their icons, and what using each one does.

import { hasItem, removeItem } from './state.js';

export const ITEMS = {
  brassKey: { name: 'Brass Key', blurb: 'Fits the boathouse door.' },
  stormLantern: { name: 'Storm Lantern', blurb: 'Lights carvings and dark corners.' },
  thermos: { name: 'Thermos', blurb: 'Still warm. Someone cold would love it.' },
  rope: { name: 'Rope', blurb: 'A rescue coil. Strong enough for a keeper.' },
  spareGear: { name: 'Spare Gear', blurb: 'Turns the lens once installed.' },
  oilCan: { name: 'Oil Can', blurb: 'Clear lamp oil for a dry reservoir.' },
  spareLens: { name: 'Spare Lens', blurb: 'Whole glass from the wreck chest.' },
};

export function itemName(itemId) {
  return ITEMS[itemId] ? ITEMS[itemId].name : itemId;
}

export function useItemOnTarget(state, itemId, targetId) {
  const f = state.flags;
  if (itemId === 'brassKey' && targetId === 'yardDoor') {
    f.boathouseUnlocked = true;
    return { ok: true, text: 'The brass key turns with a clunk. The boathouse is open.' };
  }
  if (itemId === 'thermos' && targetId === 'tomas') {
    return { ok: true, text: '', dialog: 'thermos' };
  }
  if (itemId === 'rope' && targetId === 'ironRing') {
    f.ropeTied = true;
    removeItem(state, 'rope');
    return { ok: true, text: 'You tie the rope to the iron ring with a keeper’s knot. The way down is open.' };
  }
  if (itemId === 'oilCan' && targetId === 'reservoir') {
    f.oilIn = true;
    removeItem(state, 'oilCan');
    return { ok: true, text: 'Oil glugs into the reservoir. One of three. The lamp smells alive again.' };
  }
  if (itemId === 'spareGear' && targetId === 'gearHousing') {
    f.gearIn = true;
    removeItem(state, 'spareGear');
    return { ok: true, text: 'The spare gear seats with a click. Two of three. The mechanism turns by hand.' };
  }
  if (itemId === 'spareLens' && targetId === 'lensMount') {
    f.lensIn = true;
    removeItem(state, 'spareLens');
    return { ok: true, text: 'The spare lens settles into the mount, whole and clear. Three of three.' };
  }
  if (itemId === 'stormLantern') {
    return { ok: false, text: 'The lantern’s light spills over the ' + targetId + '. Nothing new — but the dark retreats.' };
  }
  return { ok: false, text: 'That does not belong there. A keeper’s tools each have one true job.' };
}

export function autoUseForTarget(state, targetId) {
  const pairs = [
    ['brassKey', 'yardDoor'], ['thermos', 'tomas'], ['rope', 'ironRing'],
    ['oilCan', 'reservoir'], ['spareGear', 'gearHousing'], ['spareLens', 'lensMount'],
  ];
  for (const [itemId, target] of pairs) {
    if (target === targetId && hasItem(state, itemId)) return itemId;
  }
  return null;
}

export function drawItemIcon(ctx, itemId, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.lineWidth = 3;
  if (itemId === 'brassKey') {
    ctx.strokeStyle = '#e8b64c'; ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.arc(-10, 0, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.fillRect(-2, -2, 24, 4); ctx.fillRect(14, 2, 4, 8); ctx.fillRect(20, 2, 4, 6);
  } else if (itemId === 'stormLantern') {
    ctx.strokeStyle = '#cfd8e3'; ctx.fillStyle = '#ffd873';
    ctx.strokeRect(-10, -16, 20, 30);
    ctx.beginPath(); ctx.arc(0, -20, 7, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 8, 0, 0, Math.PI * 2); ctx.fill();
  } else if (itemId === 'thermos') {
    ctx.fillStyle = '#c94f38'; ctx.fillRect(-9, -14, 18, 28);
    ctx.fillStyle = '#e8e2d4'; ctx.fillRect(-9, -20, 18, 7);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px Georgia'; ctx.textAlign = 'center'; ctx.fillText('~', 0, 4);
  } else if (itemId === 'rope') {
    ctx.strokeStyle = '#d9a05b';
    for (let r = 14; r > 3; r -= 4) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); }
  } else if (itemId === 'spareGear') {
    ctx.fillStyle = '#b8c4d4';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.save(); ctx.rotate(a); ctx.fillRect(10, -3, 7, 6); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22304a'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  } else if (itemId === 'oilCan') {
    ctx.fillStyle = '#5b8c5a'; ctx.fillRect(-12, -8, 24, 22);
    ctx.fillRect(-4, -16, 8, 8);
    ctx.strokeStyle = '#d9e6d0'; ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(16, -20); ctx.stroke();
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(0, 3, 4, 0, Math.PI * 2); ctx.fill();
  } else if (itemId === 'spareLens') {
    ctx.strokeStyle = '#9fd8ef'; ctx.fillStyle = 'rgba(159,216,239,0.35)';
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 10, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
