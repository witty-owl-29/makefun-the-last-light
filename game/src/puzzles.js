// puzzles.js — the foothold song and the three-mirror beam alignment.

import { hasItem, lampPartsInstalled } from './state.js';

export const FOOTHOLD_ORDER = ['stoneGull', 'stoneWave', 'stoneStar', 'stoneShell'];
export const FOOTHOLD_NAMES = { stoneGull: 'gull', stoneWave: 'wave', stoneStar: 'star', stoneShell: 'shell', stoneAnchor: 'anchor' };

export function clickFoothold(state, stoneId) {
  const f = state.flags;
  if (!f.ropeTied) return { ok: false, text: 'The stones drop away into surf. Without a rope on the ring, no keeper crosses.' };
  if (f.footholdsDone) return { ok: true, text: 'You crossed by the old song. The stones hold their peace now.' };
  if (!hasItem(state, 'stormLantern')) return { ok: false, text: 'The carvings are dark smudges without lantern light. Fetch the storm lantern from the cottage.' };
  if (stoneId === 'stoneAnchor') {
    state.footholdStep = 0;
    return { ok: false, text: 'The anchor stone tilts — the liar! You scramble back to the start, heart hammering.' };
  }
  const expected = FOOTHOLD_ORDER[state.footholdStep];
  if (stoneId === expected) {
    state.footholdStep += 1;
    if (state.footholdStep >= FOOTHOLD_ORDER.length) {
      f.footholdsDone = true;
      return { ok: true, text: 'Gull, wave, star, shell — the song holds. You reach the wreck chest ledge.' };
    }
    return { ok: true, text: 'The ' + FOOTHOLD_NAMES[stoneId] + ' stone holds firm. ' + state.footholdStep + ' of 4. The song continues…' };
  }
  state.footholdStep = 0;
  return { ok: false, text: 'Wrong stone — it shifts under your boot and you slip back to the start. The song begins again: gull first.' };
}

export const MIRROR_TARGETS = [1, 3, 2]; // in 45-degree steps: 45, 135, 90
export const MIRROR_CENTERS = [{ x: 810, y: 305 }, { x: 930, y: 255 }, { x: 1050, y: 315 }];
export const LENS_CENTER = { x: 600, y: 305 };
export const GLASS_POINT = { x: 1186, y: 292 };

export function mirrorAngleDegrees(step) {
  return ((step % 8) + 8) % 8 * 45;
}

export function mirrorIsTrue(state, index) {
  return ((state.mirrors[index] % 8) + 8) % 8 === MIRROR_TARGETS[index];
}

export function rotateMirror(state, mirrorIndex) {
  state.mirrors[mirrorIndex] = (state.mirrors[mirrorIndex] + 1) % 8;
  const angle = mirrorAngleDegrees(state.mirrors[mirrorIndex]);
  if (mirrorsAligned(state)) return 'Mirror ' + (mirrorIndex + 1) + ' clicks to ' + angle + ' degrees — and the preview beam runs unbroken to the sea!';
  return 'Mirror ' + (mirrorIndex + 1) + ' turns to ' + angle + ' degrees. The preview beam bends ' + beamProgress(state) + '.';
}

export function mirrorsAligned(state) {
  return state.mirrors.every((step, i) => ((step % 8) + 8) % 8 === MIRROR_TARGETS[i]);
}

export function beamReach(state) {
  let reached = 0;
  for (let i = 0; i < 3; i++) {
    if (mirrorIsTrue(state, i)) reached = i + 1; else break;
  }
  return reached;
}

export function beamProgress(state) {
  const reached = beamReach(state);
  if (reached === 0) return 'into the wall';
  if (reached === 1) return 'past the first mirror';
  if (reached === 2) return 'past the second mirror';
  return 'out to sea';
}

// The preview beam: lens -> each true mirror in turn -> where it dies (or the sea).
export function beamPathPoints(state) {
  const points = [{ x: LENS_CENTER.x, y: LENS_CENTER.y }];
  const reached = beamReach(state);
  for (let i = 0; i < reached; i++) points.push(MIRROR_CENTERS[i]);
  if (reached === 3) {
    points.push(GLASS_POINT);
    points.push({ x: 1280, y: 282 });
  } else if (reached === 2) {
    points.push({ x: 1010, y: 500 });
  } else if (reached === 1) {
    points.push({ x: 880, y: 500 });
  } else {
    points.push({ x: 745, y: 500 });
  }
  return points;
}

export function canLightLamp(state) {
  return lampPartsInstalled(state) === 3 && mirrorsAligned(state) && !state.flags.lampLit;
}

export function lightLamp(state) {
  if (lampPartsInstalled(state) < 3) return 'The burner sputters. The lamp still wants ' + (3 - lampPartsInstalled(state)) + ' part(s): oil, gear, lens.';
  if (!mirrorsAligned(state)) return 'The flame catches — but the beam dies against the wall. True the mirrors until the preview reaches the sea.';
  state.flags.lampLit = true;
  state.flags.ended = true;
  state.finaleT = 0;
  return 'The lamp blooms into light! The beam sweeps the storm water — and far out, the Petrel begins to turn.';
}
