/* ============================================================
   Content + timing for the Veloris agency journey. All copy is
   lifted from the live site (app/page.tsx, lib/services.ts,
   lib/pricing.ts, components/Hero.tsx, Footer.tsx) so the clip is
   the real product. One vertical scroll from the landing hero to
   the closing CTA, Ntombi hosting from a docked guide bar.
   ============================================================ */

import { HEIGHT } from "../theme";

// Each section is one full 9:16 screen, stacked into a tall column that
// the composition scrolls through. `from` = the frame the section is
// parked in view (used for its internal reveal timing).
export type SectionId =
  | "hero"
  | "bench"
  | "services"
  | "clients"
  | "pricing"
  | "cta";

export const SECTIONS: { id: SectionId; from: number }[] = [
  { id: "hero", from: 0 },
  { id: "bench", from: 120 },
  { id: "services", from: 240 },
  { id: "clients", from: 510 },
  { id: "pricing", from: 660 },
  { id: "cta", from: 780 },
];

export const sectionTop = (i: number) => i * HEIGHT;

// Scroll keyframes: hold on a section, then a quick glide to the next.
// Frame -> vertical offset (in section indices; multiplied by HEIGHT).
export const SCROLL_KEYS = {
  frames: [0, 100, 120, 220, 240, 490, 510, 640, 660, 760, 780, 900],
  index: [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
};

// The five things Veloris does — symptom-first, capability named quietly.
export const SERVICES = [
  { n: "01", label: "AI agents & chatbots", build: "Answers, qualifies, books — hands you the tricky parts." },
  { n: "02", label: "Automation", build: "The repeat admin — quotes, invoices, follow-ups — gone." },
  { n: "03", label: "Websites", build: "Fast, clear, built to convert. Not to win awards." },
  { n: "04", label: "Content & video", build: "Photography and video that looks as real as you are." },
  { n: "05", label: "Social & digital marketing", build: "Planned, shot, scheduled. It just happens without you." },
] as const;

// Real businesses she answers for (page.tsx — "Who she answers for").
export const CLIENTS = [
  { name: "Fadezone", tag: "BARBERSHOP", line: "Books cuts while the chairs are full." },
  { name: "Sageform", tag: "STUDIO", line: "Screens enquiries before they reach the team." },
  { name: "LexisLaw", tag: "LAW FIRM", line: "After-hours intake — no crisis hits voicemail." },
] as const;

// Pricing (lib/pricing.ts).
export const TIERS = [
  { name: "Rescue", price: "R950", featured: false },
  { name: "Receptionist", price: "R3 950", featured: true },
  { name: "Front Desk", price: "R6 950", featured: false },
] as const;

// Benchmark strip (page.tsx).
export const BENCH = [
  { n: "24/7", label: "Every call, every hour, every weekend.", accent: "white" },
  { n: "0", label: "Missed calls, sick days, resignations.", accent: "pink" },
  { n: "3", label: "Real businesses she answers for today.", accent: "white" },
] as const;

// Ntombi's host line for each section, keyed by the frame it starts.
export const CAPTIONS: { from: number; text: string }[] = [
  { from: 0, text: "You didn't start a business to answer phones. I've got it." },
  { from: 120, text: "24/7. Zero missed. Three businesses already sorted." },
  { from: 240, text: "Phones, admin, your site, content, the posting — all of it 😌" },
  { from: 510, text: "A barber, a studio, a law firm. I answer for all of them." },
  { from: 660, text: "From R950. No contracts, no “contact sales”." },
  { from: 780, text: "Meet Veloris. Then come talk to me 💅" },
];

export const captionAt = (frame: number) =>
  CAPTIONS.reduce((cur, c) => (frame >= c.from ? c : cur), CAPTIONS[0]);
