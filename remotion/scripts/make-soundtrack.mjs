/* ============================================================
   Wedding-demo SFX. Message "pop" ticks at the exact bubble frames
   (see src/script.ts), a chime on the booking payoff, and a bell as the
   end card rises. SFX only — the music underneath is the real track
   ("Soweto"), layered in the composition. Run: node scripts/make-soundtrack.mjs
   ============================================================ */

import fs from "node:fs";
import { makeTrack, f2s } from "./synth-lib.mjs";

// bubble landing frames -> pops (client bright, Ntombi soft)
const POPS = [
  [90, true], [150, false], [210, true], [265, false],
  [330, true], [395, false], [480, true], [540, false],
];

const buf = makeTrack({
  durationSec: 30,
  musicBed: false, // SFX only — real song is the bed
  normalize: false, // keep ticks subtle under the music
  cues: [
    ...POPS.map(([frame, bright]) => ({ kind: "pop", sec: f2s(frame), bright })),
    // booking payoff chime (frame 645)
    { kind: "chime", sec: f2s(645), freq: 523.25, amp: 0.2 },
    { kind: "chime", sec: f2s(645) + 0.14, freq: 659.25, amp: 0.18 },
    // end-card bell (frame 750)
    { kind: "chime", sec: f2s(750), freq: 783.99, amp: 0.16 },
    { kind: "chime", sec: f2s(752), freq: 1046.5, amp: 0.11 },
  ],
});

const out = new URL("../out/soundtrack-sfx.wav", import.meta.url);
fs.mkdirSync(new URL("../out/", import.meta.url), { recursive: true });
fs.writeFileSync(out, buf);
console.log(`Wrote ${out.pathname} (${(buf.length / 1e6).toFixed(2)} MB)`);
