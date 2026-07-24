/* ============================================================
   Generates the demo's soundtrack from scratch — no samples, no
   dependencies, so it's original and license-safe. Outputs a 30s
   stereo WAV containing:
     • a warm ambient pad progression (vi–IV–I–V, the "hopeful" loop)
     • a soft sub bass on each chord root
     • a light, understated kick + shaker groove
     • message "pop" SFX baked in at the exact bubble timings
     • a two-note chime on the booking payoff
     • a resolve + fade under the end card

   Because the clip's timing is deterministic (see src/script.ts),
   baking the SFX into one track is simpler and tighter than layering
   many <Audio> clips in Remotion. Run:  node scripts/make-soundtrack.mjs
   ============================================================ */

import fs from "node:fs";

const SR = 44100; // sample rate
const DUR = 30; // seconds
const FPS = 30;
const N = SR * DUR;
const L = new Float64Array(N);
const R = new Float64Array(N);

const f = (frame) => frame / FPS; // frame -> seconds

// ---- helpers -------------------------------------------------
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// short attack/release envelope to kill clicks
const env = (t, dur, atk = 0.01, rel = 0.05) => {
  if (t < 0 || t > dur) return 0;
  if (t < atk) return t / atk;
  if (t > dur - rel) return clamp((dur - t) / rel, 0, 1);
  return 1;
};

function addTone(startSec, dur, freq, amp, pan = 0, partials = [[1, 1]], atk = 0.01, rel = 0.05) {
  const start = Math.floor(startSec * SR);
  const len = Math.floor(dur * SR);
  const lg = Math.cos((pan + 1) * Math.PI / 4); // equal-power pan
  const rg = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const t = i / SR;
    const e = env(t, dur, atk, rel);
    if (e === 0) continue;
    let s = 0;
    for (const [mult, a] of partials) s += a * Math.sin(2 * Math.PI * freq * mult * t);
    s *= amp * e;
    L[idx] += s * lg;
    R[idx] += s * rg;
  }
}

// warm pad: a chord = several detuned voices with slow swell
function addPad(startSec, dur, freqs, amp) {
  freqs.forEach((fr, k) => {
    const pan = (k / (freqs.length - 1) - 0.5) * 0.7; // spread across stereo
    // two slightly detuned sines per note = gentle chorus/warmth
    addTone(startSec, dur, fr * 0.999, amp, pan, [[1, 1], [2, 0.12]], 0.5, 0.6);
    addTone(startSec, dur, fr * 1.001, amp, -pan, [[1, 1], [2, 0.12]], 0.5, 0.6);
  });
}

function addKick(startSec, amp = 0.5) {
  const dur = 0.16;
  const start = Math.floor(startSec * SR);
  const len = Math.floor(dur * SR);
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const t = i / SR;
    const freq = 115 * Math.exp(-t * 22) + 45; // pitch drop
    const e = Math.exp(-t * 18);
    const s = Math.sin(2 * Math.PI * freq * t) * amp * e;
    L[idx] += s;
    R[idx] += s;
  }
}

let seed = 12345;
const rnd = () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return (seed / 0x7fffffff) * 2 - 1;
};

function addShaker(startSec, amp = 0.12) {
  const dur = 0.06;
  const start = Math.floor(startSec * SR);
  const len = Math.floor(dur * SR);
  let hp = 0;
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const t = i / SR;
    const n = rnd();
    hp = 0.7 * (hp + n - (i > 0 ? 0 : 0)); // crude high-pass-ish
    const e = Math.exp(-t * 60);
    const s = n * amp * e;
    L[idx] += s * 0.9;
    R[idx] += s * 1.0;
  }
}

// message "pop": a soft pitched blip. Client sends brighter, Ntombi softer.
function addPop(startSec, bright) {
  const f0 = bright ? 900 : 560;
  const f1 = bright ? 520 : 340;
  const dur = 0.10;
  const start = Math.floor(startSec * SR);
  const len = Math.floor(dur * SR);
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= N) continue;
    const t = i / SR;
    const freq = f0 + (f1 - f0) * (t / dur);
    const e = Math.exp(-t * 26) * (t < 0.006 ? t / 0.006 : 1);
    const s = Math.sin(2 * Math.PI * freq * t) * 0.16 * e;
    const pan = bright ? 0.25 : -0.25;
    L[idx] += s * Math.cos((pan + 1) * Math.PI / 4);
    R[idx] += s * Math.sin((pan + 1) * Math.PI / 4);
  }
}

function addChime(startSec, freq, amp = 0.22) {
  addTone(startSec, 1.2, freq, amp, 0, [[1, 1], [2, 0.5], [3, 0.25], [4, 0.12]], 0.005, 1.1);
}

// ---- arrangement --------------------------------------------
// vi–IV–I–V in A-minor / C-major, warm and hopeful.
const CHORDS = [
  { root: 55.0, notes: [110.0, 130.81, 164.81, 196.0] }, // Am7
  { root: 43.65, notes: [87.31, 110.0, 130.81, 164.81] }, // Fmaj7
  { root: 65.41, notes: [130.81, 164.81, 196.0, 246.94] }, // Cmaj7
  { root: 49.0, notes: [98.0, 123.47, 146.83, 196.0] }, // G
];

const CHORD_LEN = 3.0; // seconds per chord
for (let c = 0; c * CHORD_LEN < DUR; c++) {
  const start = c * CHORD_LEN;
  const chord = CHORDS[c % CHORDS.length];
  const len = Math.min(CHORD_LEN, DUR - start);
  // pad quietens under the end card so the text breathes
  const padAmp = start >= 25 ? 0.05 : 0.075;
  addPad(start, len + 0.4, chord.notes, padAmp);
  addTone(start, len + 0.2, chord.root, 0.14, 0, [[1, 1], [2, 0.2]], 0.08, 0.4); // sub bass
}

// light groove — kick on beats, shaker on offbeats. Fades in, drops at end card.
const BPM = 80;
const beat = 60 / BPM;
for (let t = 0.75; t < 25; t += beat) {
  const gain = clamp((t - 0.5) / 3, 0, 1) * (t > 22 ? clamp((25 - t) / 3, 0, 1) : 1);
  addKick(t, 0.42 * gain);
  addShaker(t + beat / 2, 0.10 * gain);
}

// message pops at each bubble's exact landing frame (mirrors src/script.ts)
const APPEARS = [
  [90, false], // client (bright=false? client should be bright) -> set below
];
// client msgs 1,3,5,7 bright; Ntombi 2,4,6,8 soft
const POPS = [
  [90, true], [150, false], [210, true], [265, false],
  [330, true], [395, false], [480, true], [540, false],
];
for (const [frame, bright] of POPS) addPop(f(frame), bright);

// booking payoff — a warm two-note chime (frame 645)
addChime(f(645), 523.25, 0.20); // C5
addChime(f(645) + 0.14, 659.25, 0.18); // E5

// end-card resolve — a soft high bell as the cream card rises (frame 750)
addChime(f(750), 783.99, 0.16); // G5
addChime(f(752), 1046.5, 0.11); // C6

// ---- master: gentle limiter + fades + write WAV ----------------
const fadeIn = 1.0 * SR;
const fadeOut = 1.6 * SR;
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = peak > 0 ? 0.85 / peak : 1;

const buf = Buffer.alloc(44 + N * 4);
// WAV header (16-bit PCM stereo)
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // channels
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); // byte rate
buf.writeUInt16LE(4, 32); // block align
buf.writeUInt16LE(16, 34); // bits
buf.write("data", 36);
buf.writeUInt32LE(N * 4, 40);

const softclip = (x) => Math.tanh(x * 1.1); // gentle limiter
for (let i = 0; i < N; i++) {
  let fade = 1;
  if (i < fadeIn) fade = i / fadeIn;
  if (i > N - fadeOut) fade = Math.min(fade, (N - i) / fadeOut);
  const l = softclip(L[i] * norm) * fade;
  const r = softclip(R[i] * norm) * fade;
  buf.writeInt16LE(clamp(Math.round(l * 32767), -32768, 32767), 44 + i * 4);
  buf.writeInt16LE(clamp(Math.round(r * 32767), -32768, 32767), 44 + i * 4 + 2);
}

const outPath = new URL("../out/soundtrack.wav", import.meta.url);
fs.mkdirSync(new URL("../out/", import.meta.url), { recursive: true });
fs.writeFileSync(outPath, buf);
console.log(`Wrote ${outPath.pathname} (${(buf.length / 1e6).toFixed(2)} MB, ${DUR}s)`);
