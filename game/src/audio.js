// audio.js — synthesized sound only (WebAudio, no audio files).
// Every effect is a short oscillator note so the game needs no network and no assets.

let ctx = null;
let muted = false;

function audioCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function unlockAudio() {
  audioCtx();
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0) {
  if (muted) return;
  const ac = audioCtx();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// One soft tick for each tile picked.
export function tick() {
  tone(620, 0.07, 'triangle', 0.08);
}

// A chime that climbs higher as the chain grows.
export function acceptChime(chain) {
  const base = 440 + Math.min(chain, 5) * 60;
  tone(base, 0.12, 'sine', 0.12);
  tone(base * 1.25, 0.14, 'sine', 0.1, 0.07);
  tone(base * 1.5, 0.18, 'sine', 0.1, 0.14);
}

// A low buzz when the chain breaks.
export function breakBuzz() {
  tone(140, 0.3, 'sawtooth', 0.1);
  tone(105, 0.35, 'sawtooth', 0.09, 0.08);
}

// A quick swish for the shuffle.
export function shuffleSwish() {
  tone(300, 0.1, 'triangle', 0.07);
  tone(520, 0.1, 'triangle', 0.07, 0.06);
  tone(760, 0.12, 'triangle', 0.07, 0.12);
}

// A warning tick when the clock runs low.
export function warnTick() {
  tone(880, 0.06, 'square', 0.05);
}

// A short jingle when the game ends.
export function overJingle() {
  const notes = [523, 659, 784, 1046];
  notes.forEach((f, i) => tone(f, 0.22, 'sine', 0.11, i * 0.13));
}

// A dull thud for a rejected word.
export function rejectThud() {
  tone(180, 0.12, 'square', 0.07);
}
