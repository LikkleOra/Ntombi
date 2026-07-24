/* ============================================================
   Shared, dependency-free audio synth. Both demo soundtracks are
   built from this — original waveforms only, so they're license-safe.
   A track = a warm pad progression + soft groove (shared) plus a list
   of timed SFX cues (per demo). See make-soundtrack*.mjs.
   ============================================================ */

export const SR = 44100;
const FPS = 30;
export const f2s = (frame) => frame / FPS;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// vi–IV–I–V in A-minor / C-major — warm and hopeful.
const CHORDS = [
  { root: 55.0, notes: [110.0, 130.81, 164.81, 196.0] }, // Am7
  { root: 43.65, notes: [87.31, 110.0, 130.81, 164.81] }, // Fmaj7
  { root: 65.41, notes: [130.81, 164.81, 196.0, 246.94] }, // Cmaj7
  { root: 49.0, notes: [98.0, 123.47, 146.83, 196.0] }, // G
];

/**
 * Build a stereo WAV Buffer.
 * @param {object} o
 * @param {number} o.durationSec
 * @param {number} [o.bpm]
 * @param {number} [o.chordLen] seconds per chord
 * @param {number} [o.grooveStartSec]
 * @param {number} [o.grooveEndSec]
 * @param {number} [o.padQuietFromSec] pad drops in volume from here (end card)
 * @param {boolean} [o.musicBed=true] false = SFX only (no pad/bass/groove)
 * @param {boolean} [o.normalize=true] false = keep raw cue amplitudes
 * @param {Array}  o.cues  [{sec, kind:'pop'|'chime'|'whoosh', ...}]
 */
export function makeTrack(o) {
  const DUR = o.durationSec;
  const N = SR * DUR;
  const L = new Float64Array(N);
  const R = new Float64Array(N);

  const env = (t, dur, atk = 0.01, rel = 0.05) => {
    if (t < 0 || t > dur) return 0;
    if (t < atk) return t / atk;
    if (t > dur - rel) return clamp((dur - t) / rel, 0, 1);
    return 1;
  };

  const addTone = (startSec, dur, freq, amp, pan, partials, atk, rel) => {
    const start = Math.floor(startSec * SR);
    const len = Math.floor(dur * SR);
    const lg = Math.cos((pan + 1) * Math.PI / 4);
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
  };

  const addPad = (startSec, dur, freqs, amp) => {
    freqs.forEach((fr, k) => {
      const pan = (k / (freqs.length - 1) - 0.5) * 0.7;
      addTone(startSec, dur, fr * 0.999, amp, pan, [[1, 1], [2, 0.12]], 0.5, 0.6);
      addTone(startSec, dur, fr * 1.001, amp, -pan, [[1, 1], [2, 0.12]], 0.5, 0.6);
    });
  };

  const addKick = (startSec, amp) => {
    const dur = 0.16;
    const start = Math.floor(startSec * SR);
    const len = Math.floor(dur * SR);
    for (let i = 0; i < len; i++) {
      const idx = start + i;
      if (idx < 0 || idx >= N) continue;
      const t = i / SR;
      const freq = 115 * Math.exp(-t * 22) + 45;
      const s = Math.sin(2 * Math.PI * freq * t) * amp * Math.exp(-t * 18);
      L[idx] += s;
      R[idx] += s;
    }
  };

  let seed = 12345;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed / 0x7fffffff) * 2 - 1;
  };

  const addShaker = (startSec, amp) => {
    const dur = 0.06;
    const start = Math.floor(startSec * SR);
    const len = Math.floor(dur * SR);
    for (let i = 0; i < len; i++) {
      const idx = start + i;
      if (idx < 0 || idx >= N) continue;
      const t = i / SR;
      const s = rnd() * amp * Math.exp(-t * 60);
      L[idx] += s * 0.9;
      R[idx] += s * 1.0;
    }
  };

  const addPop = (startSec, bright) => {
    const f0 = bright ? 900 : 560;
    const f1 = bright ? 520 : 340;
    const dur = 0.1;
    const start = Math.floor(startSec * SR);
    const len = Math.floor(dur * SR);
    const pan = bright ? 0.25 : -0.25;
    for (let i = 0; i < len; i++) {
      const idx = start + i;
      if (idx < 0 || idx >= N) continue;
      const t = i / SR;
      const freq = f0 + (f1 - f0) * (t / dur);
      const e = Math.exp(-t * 26) * (t < 0.006 ? t / 0.006 : 1);
      const s = Math.sin(2 * Math.PI * freq * t) * 0.16 * e;
      L[idx] += s * Math.cos((pan + 1) * Math.PI / 4);
      R[idx] += s * Math.sin((pan + 1) * Math.PI / 4);
    }
  };

  // airy scroll "whoosh" — filtered noise swell, soft and short.
  const addWhoosh = (startSec, amp = 0.12) => {
    const dur = 0.34;
    const start = Math.floor(startSec * SR);
    const len = Math.floor(dur * SR);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const idx = start + i;
      if (idx < 0 || idx >= N) continue;
      const t = i / SR;
      lp = 0.86 * lp + 0.14 * rnd(); // low-pass -> airy, not hissy
      const e = Math.sin(Math.PI * (t / dur)); // swell in and out
      const s = lp * amp * e;
      L[idx] += s;
      R[idx] += s;
    }
  };

  const addChime = (startSec, freq, amp) =>
    addTone(startSec, 1.2, freq, amp, 0, [[1, 1], [2, 0.5], [3, 0.25], [4, 0.12]], 0.005, 1.1);

  const musicBed = o.musicBed !== false;
  if (musicBed) {
    // --- pad + sub bass ---
    const chordLen = o.chordLen ?? 3.0;
    const padQuiet = o.padQuietFromSec ?? Infinity;
    for (let c = 0; c * chordLen < DUR; c++) {
      const start = c * chordLen;
      const chord = CHORDS[c % CHORDS.length];
      const len = Math.min(chordLen, DUR - start);
      const padAmp = start >= padQuiet ? 0.05 : 0.075;
      addPad(start, len + 0.4, chord.notes, padAmp);
      addTone(start, len + 0.2, chord.root, 0.14, 0, [[1, 1], [2, 0.2]], 0.08, 0.4);
    }

    // --- groove ---
    const bpm = o.bpm ?? 80;
    const beat = 60 / bpm;
    const gStart = o.grooveStartSec ?? 0.75;
    const gEnd = o.grooveEndSec ?? DUR;
    for (let t = gStart; t < gEnd; t += beat) {
      const gain = clamp((t - gStart + 0.25) / 3, 0, 1) * (t > gEnd - 3 ? clamp((gEnd - t) / 3, 0, 1) : 1);
      addKick(t, 0.42 * gain);
      addShaker(t + beat / 2, 0.1 * gain);
    }
  }

  // --- cues ---
  for (const q of o.cues) {
    if (q.kind === "pop") addPop(q.sec, q.bright);
    else if (q.kind === "whoosh") addWhoosh(q.sec, q.amp ?? 0.12);
    else if (q.kind === "chime") addChime(q.sec, q.freq, q.amp ?? 0.18);
  }

  // --- master: normalize + soft-clip + fades ---
  // SFX-only tracks keep raw amplitudes (normalize:false) so the ticks sit
  // subtly UNDER a real music track rather than being blown up to full scale.
  let peak = 0;
  for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const norm = o.normalize === false ? 1 : peak > 0 ? 0.85 / peak : 1;
  const fadeIn = 1.0 * SR;
  const fadeOut = 1.6 * SR;
  const softclip = (x) => Math.tanh(x * 1.1);

  const buf = Buffer.alloc(44 + N * 4);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + N * 4, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) {
    let fade = 1;
    if (i < fadeIn) fade = i / fadeIn;
    if (i > N - fadeOut) fade = Math.min(fade, (N - i) / fadeOut);
    const l = softclip(L[i] * norm) * fade;
    const r = softclip(R[i] * norm) * fade;
    buf.writeInt16LE(clamp(Math.round(l * 32767), -32768, 32767), 44 + i * 4);
    buf.writeInt16LE(clamp(Math.round(r * 32767), -32768, 32767), 44 + i * 4 + 2);
  }
  return buf;
}
