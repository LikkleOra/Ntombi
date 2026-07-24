/* ============================================================
   Palette + typography lifted verbatim from the live Ntombi /
   Veloris site (app/globals.css, components/NtombiChat.tsx) so the
   clip reads as the real product, not a mock-up.
   ============================================================ */

export const COLORS = {
  // dark surface — the chat runs on the site's dark theme
  night: "#0b0b0c", // base
  raised: "#111114", // lifted chat surface
  cloud: "#edede8", // primary text on dark
  edge: "#1c1c20", // Ntombi's bubble / hairline
  edge2: "#26262a", // borders
  mute: "#8a8a90", // muted text
  mute2: "#5a5a60", // faint text

  pink: "#ff4e93", // hot-pink accent — avatar, buttons, typing dots
  blue: "#1f44e0", // royal blue — the client's bubbles
  sky: "#4b72ff", // link blue on dark
  lime: "#4ade80", // online / positive status

  // light surface — cream sections + end card
  paper: "#f4f2eb", // warm cream base
  card: "#faf9f6", // lifted card on cream
  ink: "#0c0c0d", // near-black text/borders
  line: "#d9d7cf", // light hairline
  slate: "#6b6b70", // muted text on light
  stone: "#4a4a50", // body text on light
} as const;

// Font family strings. Loaded via @remotion/google-fonts in Root.tsx.
// "Noto Color Emoji" is appended so every emoji renders in color.
// Placed BEFORE the generic families: per-glyph fallback resolves an emoji
// codepoint here (color) instead of a monochrome system symbol font.
const EMOJI = `"Noto Color Emoji"`;
export const FONTS = {
  sans: `"Hanken Grotesk", ${EMOJI}, system-ui, sans-serif`,
  serif: `Newsreader, ${EMOJI}, Georgia, serif`,
  mono: `"Space Mono", ${EMOJI}, ui-monospace, monospace`,
} as const;

// Composition constants.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_SECONDS = 30;
export const DURATION_FRAMES = FPS * DURATION_SECONDS; // 900
