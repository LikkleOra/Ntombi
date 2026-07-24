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

The clip is **music-only** by design — no voiceover — so it reads perfectly
whether the viewer has sound on or off (how most people watch feeds). One
generated soundtrack (`public/soundtrack.mp3`) carries everything:

- a warm ambient pad progression (vi–IV–I–V) with a soft sub bass,
- a light, understated kick + shaker groove that fades under the end card,
- **message "pop" SFX baked in at the exact bubble timings** (client sends
  bright, Ntombi soft),
- a two-note chime on the booking payoff, and a bell as the end card rises.

Both clips are scored this way. The wedding demo's pops land on chat bubbles;
the agency demo has its **own** track (`public/soundtrack-veloris.mp3`) whose
cues are timed to the *scroll* — an airy whoosh on each section glide and a
rising chime as the CTA lands. Both are synthesised from scratch by the scripts
(shared engine in `scripts/synth-lib.mjs`) — no samples, no deps, license-safe:

```bash
npm run soundtracks                              # → out/soundtrack*.wav
npx remotion ffmpeg -i out/soundtrack.wav \
  -codec:a libmp3lame -b:a 128k -y public/soundtrack.mp3
npx remotion ffmpeg -i out/soundtrack-veloris.wav \
  -codec:a libmp3lame -b:a 128k -y public/soundtrack-veloris.mp3
```

Set `AUDIO_ENABLED = false` in `src/script.ts` for a silent render. Want a
real voice later? Drop clips in `public/` and layer `<Audio>` in
`NtombiWeddingDemo.tsx` — the per-message `voice`/timing hooks are still in
`src/script.ts` for exactly that.
