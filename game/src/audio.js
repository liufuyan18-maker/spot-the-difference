// Tiny WebAudio synth: every sound is generated, no audio files are loaded.
let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, start, dur, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + start);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + start); osc.stop(ac.currentTime + start + dur);
}
export function setSoundEnabled(on) { enabled = on; }
export function soundFound() { if (enabled) { tone(880, 0, 0.14); tone(1318, 0.09, 0.22); } }
export function soundWrong() { if (enabled) tone(160, 0, 0.22, "sawtooth", 0.08); }
export function soundHint() { if (enabled) { tone(1046, 0, 0.12, "triangle"); tone(1568, 0.1, 0.18, "triangle"); } }
export function soundWin() {
  if (!enabled) return;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, "triangle", 0.18));
}
export function soundLose() { if (enabled) { tone(392, 0, 0.3, "triangle"); tone(311, 0.25, 0.45, "triangle"); } }
