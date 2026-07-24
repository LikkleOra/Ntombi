/* ============================================================
   Veloris agency-tour SFX. Timed to the SCROLL, not chat bubbles: an
   airy "whoosh" on each section glide, a soft tick as sections settle,
   and a rising chime as the CTA lands. SFX only — the real track
   ("Soweto") is the bed, layered in the composition.
   Run: node scripts/make-soundtrack-veloris.mjs
   ============================================================ */

import fs from "node:fs";
import { makeTrack, f2s } from "./synth-lib.mjs";

// scroll glides between sections (see src/veloris/content.ts SCROLL_KEYS)
const GLIDES = [100, 220, 490, 640, 760];
// section arrivals -> soft settle tick
const ARRIVALS = [120, 240, 510, 660, 780];

const buf = makeTrack({
  durationSec: 30,
  musicBed: false, // SFX only — real song is the bed
  normalize: false, // keep ticks subtle under the music
  cues: [
    // whoosh on each downward glide
    ...GLIDES.map((frame) => ({ kind: "whoosh", sec: f2s(frame), amp: 0.13 })),
    // gentle settle tick when a section parks
    ...ARRIVALS.map((frame) => ({ kind: "pop", sec: f2s(frame), bright: false })),
    // CTA lands (frame 780) — a rising two-note chime, brand sign-off
    { kind: "chime", sec: f2s(786), freq: 659.25, amp: 0.2 }, // E5
    { kind: "chime", sec: f2s(786) + 0.16, freq: 987.77, amp: 0.16 }, // B5
    { kind: "chime", sec: f2s(786) + 0.32, freq: 1318.51, amp: 0.12 }, // E6
  ],
});

const out = new URL("../out/soundtrack-veloris-sfx.wav", import.meta.url);
fs.mkdirSync(new URL("../out/", import.meta.url), { recursive: true });
fs.writeFileSync(out, buf);
console.log(`Wrote ${out.pathname} (${(buf.length / 1e6).toFixed(2)} MB)`);
