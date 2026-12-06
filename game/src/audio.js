// audio.js — procedural WebAudio: rain, a distant ship bell, clicks, a success chord.
// Starts only after a user gesture and never throws when audio is unavailable.

let audioCtx = null;
let rainGain = null;
let muted = false;

export function setMuted(value) { muted = value; }

export function startAudio() {
  if (muted || audioCtx) return;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return;
    audioCtx = new Ctor();
    const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 2, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      data[i] = last * 2.4;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer; source.loop = true;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 900;
    rainGain = audioCtx.createGain(); rainGain.gain.value = 0.05;
    source.connect(filter); filter.connect(rainGain); rainGain.connect(audioCtx.destination);
    source.start();
  } catch (err) { audioCtx = null; }
}

function tone(freq, dur, type, gainValue, delay) {
  if (!audioCtx || muted) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = audioCtx.currentTime + (delay || 0);
    osc.type = type || 'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainValue || 0.08, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(start); osc.stop(start + dur + 0.05);
  } catch (err) { /* audio is decoration */ }
}

export function playClick() { tone(660, 0.07, 'triangle', 0.05); }
export function playTake() { tone(523, 0.1, 'triangle', 0.06); tone(784, 0.12, 'triangle', 0.05, 0.07); }
export function playBell() { tone(392, 1.4, 'sine', 0.07); tone(587, 1.1, 'sine', 0.04, 0.02); }
export function playSuccess() { [392, 523, 659, 784].forEach((f, i) => tone(f, 0.5, 'triangle', 0.06, i * 0.09)); }
export function playSlip() { tone(196, 0.25, 'sawtooth', 0.04); }
export function playMirror() { tone(880, 0.09, 'square', 0.03); }
