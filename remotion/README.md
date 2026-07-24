# Ntombi — Wedding Hair Demo (Remotion)

A 30-second, 9:16 (1080×1920) vertical clip that shows **Ntombi**, the Veloris
AI receptionist, working a real shift: a wedding guest arrives with *no idea*
what to do with her hair, and Ntombi — warm, a little sassy — reads the room and
books her the perfect style. Built to look like the real product: same palette,
same fonts, same chat UI as the live site.

## Run it

```bash
cd remotion
npm install

npm run dev      # open Remotion Studio to scrub/preview
npm run build    # render → out/ntombi-wedding-demo.mp4
npm run still    # single frame → out/frame.png (sanity check)
```

## How it's built

| File | What it does |
|------|--------------|
| `src/theme.ts` | Palette + fonts lifted verbatim from the live site (`globals.css`). |
| `src/script.ts` | **The one source of truth** — the 8-message conversation, its frame timing, the salon name, and the audio switch. Edit copy/pacing here. |
| `src/NtombiWeddingDemo.tsx` | Assembles the scene: pinned header, bottom-anchored transcript, payoff, end card, audio. |
| `src/components/*` | `ChatHeader`, `Bubble`, `Typing`, `BookedBanner`, `EndCard`. |
| `src/Root.tsx` | Registers the composition + loads Google fonts. |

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

It's synthesised from scratch by `scripts/make-soundtrack.mjs` — no samples,
no dependencies, so it's original and license-safe. To change it:

```bash
node scripts/make-soundtrack.mjs                 # → out/soundtrack.wav
npx remotion ffmpeg -i out/soundtrack.wav \
  -codec:a libmp3lame -b:a 128k -y public/soundtrack.mp3
```

Set `AUDIO_ENABLED = false` in `src/script.ts` for a silent render. Want a
real voice later? Drop clips in `public/` and layer `<Audio>` in
`NtombiWeddingDemo.tsx` — the per-message `voice`/timing hooks are still in
`src/script.ts` for exactly that.
