// audio.js — procedural storm rain and soft interface tones.
// Sound starts only after a user gesture; screenshot mode keeps it silent.

export function createAudio() {
  let ctx = null;
  let rainGain = null;
  let muted = false;

  function ensure() {
    if (muted || ctx) return ctx;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.03 * white) / 1.03;
        data[i] = last * 3.2;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer; source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = 900;
      rainGain = ctx.createGain(); rainGain.gain.value = 0.0;
      source.connect(filter); filter.connect(rainGain); rainGain.connect(ctx.destination);
      source.start();
      rainGain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 2.5);
    } catch (e) { ctx = null; }
    return ctx;
  }

  function tone(freq, dur, type, gain, slide) {
    const ac = ensure();
    if (!ac) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, ac.currentTime + dur);
    g.gain.setValueAtTime(gain || 0.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    osc.connect(g); g.connect(ac.destination);
    osc.start(); osc.stop(ac.currentTime + dur);
  }

  return {
    setMuted(value) { muted = value; },
    unlock() { ensure(); },
    click() { tone(520, 0.07, 'triangle', 0.06); },
    take() { tone(660, 0.14, 'triangle', 0.1, 880); },
    bell() { tone(1046, 0.5, 'sine', 0.08); tone(1568, 0.35, 'sine', 0.04); },
    success() { tone(523, 0.18, 'triangle', 0.1); tone(659, 0.22, 'triangle', 0.1); tone(784, 0.34, 'triangle', 0.1); },
    slip() { tone(300, 0.2, 'sine', 0.09, 170); },
    mirror() { tone(880, 0.16, 'triangle', 0.08, 1180); },
    light() { tone(392, 0.4, 'sine', 0.12); tone(587, 0.5, 'sine', 0.1); tone(880, 0.7, 'sine', 0.08); },
  };
}
