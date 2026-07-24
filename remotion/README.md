# Ntombi / Veloris — Demo Clips (Remotion)

Two 30-second, 9:16 (1080×1920) vertical clips, both built to look like the real
product — same palette, fonts and UI as the live site:

1. **`NtombiWeddingDemo`** — Ntombi working a real shift: a wedding guest arrives
   with *no idea* what to do with her hair, and Ntombi (warm, a little sassy)
   reads the room and books her the perfect style. Renders the real chat UI.
2. **`VelorisAgencyDemo`** — the agency tour: one continuous scroll from the
   landing hero to the closing CTA, hitting the benchmark strip, the five
   services, the real clients (Fadezone · Sageform · LexisLaw) and pricing on the
   way down — with Ntombi hosting from a docked guide bar.

## Run it

```bash
cd remotion
npm install

npm run dev          # Remotion Studio — pick a composition, scrub/preview
npm run build        # render → out/ntombi-wedding-demo.mp4
npm run build:veloris  # render → out/veloris-agency-demo.mp4
```

> Rendering here uses Chromium's `headless_shell` and ignores the proxy's
> self-signed cert. If a render can't launch a browser or fails on fonts:
> `--browser-executable=<headless_shell> --ignore-certificate-errors` and
> `NODE_EXTRA_CA_CERTS=<proxy-ca>`.

## How it's built

| File | What it does |
|------|--------------|
| `src/theme.ts` | Palette + fonts lifted verbatim from the live site (`globals.css`). |
| `src/script.ts` | Wedding demo's source of truth — the 8-message conversation, timing, salon name, audio switch. |
| `src/NtombiWeddingDemo.tsx` | Wedding scene: pinned header, bottom-anchored transcript, payoff, end card. |
| `src/components/*` | `ChatHeader`, `Bubble`, `Typing`, `BookedBanner`, `EndCard`. |
| `src/veloris/content.ts` | Agency demo's source of truth — sections, scroll keyframes, services, clients, tiers, and Ntombi's host captions (all real site copy). |
| `src/veloris/sections.tsx` | The six recreated site sections (hero → CTA). |
| `src/veloris/NtombiGuide.tsx` | Ntombi's docked host bar + scroll-progress line. |
| `src/VelorisAgencyDemo.tsx` | Assembles the scrolling tour + audio. |
| `src/Root.tsx` | Registers both compositions + loads Google fonts. |
| `scripts/synth-lib.mjs` | Shared, dependency-free audio synth both soundtracks build on. |

## Editing

- **Salon name / stylist:** `SALON` in `src/script.ts`.
- **Copy & pacing:** the `MESSAGES` array. Each message's `appearFrame` is *also*
  where its voiceover begins, so picture and sound stay locked.
- **Sass level:** just the `text` fields — the timing holds.

## Audio

Both clips are **music-only** (no voiceover) so they read with sound on or off.
Two layers, assembled by `src/AudioBed.tsx`:

1. **The music bed — `public/soweto.mp3`** ("Soweto" instrumental). Held at
   **80%**, trimmed to **start at 0:10** (`SONG_START_FRAMES`), with a short
   fade-in and a ~1.5s fade-out under the end card. Change the track by
   dropping a new file in `public/` and pointing `SONG_FILE` at it in
   `src/script.ts` (also adjust `SONG_VOLUME` / `SONG_START_FRAMES`).
   > ⚠️ "Soweto" is a copyrighted commercial track — Content ID may mute/flag
   > it on public IG/TikTok/YouTube posts. Fine for pitches/DMs/internal; swap
   > for a licensed track before a public feed.

2. **Generated SFX** layered on top (subtle, under the music):
   - wedding — `public/soundtrack-sfx.mp3`: message "pop" ticks at each bubble
     (client bright, Ntombi soft), a booking chime, a bell on the end card;
   - agency — `public/soundtrack-veloris-sfx.mp3`: an airy whoosh on each
     section glide, a settle tick per section, a rising chime as the CTA lands.

   These are synthesised from scratch (shared engine `scripts/synth-lib.mjs`,
   `musicBed: false`) — no samples, no deps, license-safe. Regenerate:

   ```bash
   npm run soundtracks                                   # → out/*-sfx.wav
   npx remotion ffmpeg -i out/soundtrack-sfx.wav \
     -codec:a libmp3lame -b:a 128k -y public/soundtrack-sfx.mp3
   npx remotion ffmpeg -i out/soundtrack-veloris-sfx.wav \
     -codec:a libmp3lame -b:a 128k -y public/soundtrack-veloris-sfx.mp3
   ```

Set `AUDIO_ENABLED = false` in `src/script.ts` for a silent render.
