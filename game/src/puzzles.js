// puzzles.js — the foothold song and the three-mirror alignment.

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

export function mirrorAngleDegrees(step) {
  return ((step % 8) + 8) % 8 * 45;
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

export function beamProgress(state) {
  let reached = 0;
  for (let i = 0; i < 3; i++) {
    if (((state.mirrors[i] % 8) + 8) % 8 === MIRROR_TARGETS[i]) reached = i + 1; else break;
  }
  if (reached === 0) return 'into the wall';
  if (reached === 1) return 'past the first mirror';
  if (reached === 2) return 'past the second mirror';
  return 'out to sea';
}

export function beamPathPoints(state) {
  const points = [{ x: 640, y: 320 }];
  const mirrors = [{ x: 835, y: 295 }, { x: 955, y: 255 }, { x: 1075, y: 315 }];
  let reached = 0;
  for (let i = 0; i < 3; i++) {
    points.push(mirrors[i]);
    if (((state.mirrors[i] % 8) + 8) % 8 === MIRROR_TARGETS[i]) reached = i + 1; else break;
  }
  if (reached === 3) points.push({ x: 1280, y: 260 });
  else if (reached === 2) points.push({ x: 1090, y: 470 });
  else if (reached === 1) points.push({ x: 900, y: 470 });
  else points.push({ x: 760, y: 470 });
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
