/* ============================================================
   The conversation timeline. One source of truth for BOTH the
   visual chat and the audio track: a message's `appearFrame` is
   also where its voiceover clip starts, so picture and sound stay
   locked no matter how the pacing is nudged.

   Ntombi's lines are voiced (you HEAR her); the client's texts
   arrive silently (you READ them) — natural for a chat demo and
   keeps 30s breathable. Trimmed to 8 beats, both sass punchlines
   intact: the "out-shine the bride" open and the "I know 😌" close.
   ============================================================ */

export type ChatMessage = {
  id: number;
  from: "ntombi" | "client";
  text: string;
  /** frame at which the bubble lands (and voice, if any, begins) */
  appearFrame: number;
  /** ntombi only — when the typing dots begin, before the bubble */
  typingFromFrame?: number;
  /** ntombi only — voiceover clip in /public and its length in frames */
  voice?: { file: string; durationInFrames: number };
};

// Salon the demo is branded to. Swapped in one place; the header and
// end card both read from here.
export const SALON = {
  name: "Fadezone", // real Veloris client, from the site
  stylist: "Zanele", // named in Ntombi's booking line
};

export const MESSAGES: ChatMessage[] = [
  {
    id: 1,
    from: "client",
    text: "Wedding in 3 weeks 😩 and I have ZERO clue what to do with my hair.",
    appearFrame: 90,
  },
  {
    id: 2,
    from: "ntombi",
    text: "Sawubona 👋 Are you the bride… or trying to out-shine her? 😏",
    typingFromFrame: 110,
    appearFrame: 150,
    voice: { file: "vo-2.mp3", durationInFrames: 95 },
  },
  {
    id: 3,
    from: "client",
    text: "😂 Guest. Make it make sense.",
    appearFrame: 210,
  },
  {
    id: 4,
    from: "ntombi",
    text: "Respect. Indoor, or heels-sinking-in-the-grass outdoor?",
    typingFromFrame: 230,
    appearFrame: 265,
    voice: { file: "vo-4.mp3", durationInFrames: 90 },
  },
  {
    id: 5,
    from: "client",
    text: "Garden. And it's gonna be HOT 🥵",
    appearFrame: 330,
  },
  {
    id: 6,
    from: "ntombi",
    text: "Then hair goes up. Soft braided crown updo — holds through heat, hugs, and every single camera 📸",
    typingFromFrame: 350,
    appearFrame: 395,
    voice: { file: "vo-6.mp3", durationInFrames: 135 },
  },
  {
    id: 7,
    from: "client",
    text: "Okay that's actually perfect 🥹",
    appearFrame: 480,
  },
  {
    id: 8,
    from: "ntombi",
    text: "I know 😌 Booked you Sat 9AM with Zanele. Trial included — no wedding-day surprises 💅",
    typingFromFrame: 500,
    appearFrame: 540,
    voice: { file: "vo-8.mp3", durationInFrames: 125 },
  },
];

// Beat markers used by the composition for the outro.
export const BOOKED_BANNER_FRAME = 645;
export const END_CARD_FROM_FRAME = 750;

// Audio: a real music track ("Soweto" instrumental) as the bed, with the
// generated SFX (message pops / scroll whooshes / chimes) layered on top.
// Each composition passes its own SFX file to <AudioBed>. Flip AUDIO_ENABLED
// to false for a silent render.
export const AUDIO_ENABLED = true;
export const SONG_FILE = "soweto.mp3";
export const SONG_VOLUME = 0.8; // 80%, per brief
export const SONG_START_FRAMES = 300; // start the track from 0:10 (10s * 30fps)
export const WEDDING_SFX_FILE = "soundtrack-sfx.mp3";
