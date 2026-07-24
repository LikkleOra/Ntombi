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

## Audio (voiceover + music)

Off by default so a clean silent render always works. To switch it on:

1. Drop the files in `public/`:
   - `vo-2.mp3`, `vo-4.mp3`, `vo-6.mp3`, `vo-8.mp3` — Ntombi's four voiced lines.
   - `music-bed.mp3` — the background bed.
2. Set `AUDIO_ENABLED = true` in `src/script.ts`.
3. Adjust each voice clip's `durationInFrames` to its real length, then re-render.

Ntombi's lines are voiced (you *hear* her); the client's texts arrive silently
(you *read* them) — natural for a chat, and it keeps the 30s breathing.
