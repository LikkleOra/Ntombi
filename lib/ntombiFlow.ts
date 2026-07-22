/* ============================================================
   Ntombi's intake flow — a deterministic conversation that qualifies
   the visitor's business, routes to one of the five services, and books.
   This is a scripted stand-in for the LLM agent that will run on Convex;
   the shape (steps in -> intent out -> route -> book) is what the real
   brain plugs into, so the UI never has to change when she gets smart.
   ============================================================ */

import { SERVICE_BY_ID, type ServiceId } from "./services";

export type QuickReply = { label: string; value: string };

export type NtombiTurn = {
  /** what Ntombi says */
  say: string[];
  /** buttons offered to the visitor after she speaks */
  replies?: QuickReply[];
  /** if this turn routes to a service, which one */
  route?: ServiceId;
  /** terminal turn -> show the "book a call" action */
  book?: boolean;
};

/** Opening turn. */
export const OPENING: NtombiTurn = {
  say: [
    "Sawubona 👋 I'm Ntombi.",
    "Tell me what's eating your time — I'll show you what I'd take off your plate.",
  ],
  replies: [
    { label: "Missed calls & bookings", value: "agents" },
    { label: "Chasing clients / admin", value: "automation" },
    { label: "My website", value: "websites" },
    { label: "Content & posting", value: "content" },
    { label: "Not sure yet", value: "unsure" },
  ],
};

/** Keyword router for free-typed input (deterministic, no LLM). */
export function routeText(text: string): ServiceId | "unsure" {
  const t = text.toLowerCase();
  const has = (...w: string[]) => w.some((x) => t.includes(x));
  if (has("call", "phone", "book", "answer", "whatsapp", "agent", "chatbot", "reception"))
    return "agents";
  if (has("admin", "invoice", "quote", "paperwork", "follow", "automate", "automation", "spreadsheet"))
    return "automation";
  if (has("site", "website", "web ", "landing", "page"))
    return "websites";
  if (has("content", "video", "photo", "film", "shoot", "ugc"))
    return "content";
  if (has("social", "post", "instagram", "tiktok", "market", "ads", "campaign"))
    return "marketing";
  return "unsure";
}

/** Turn Ntombi gives once she's identified a service. */
export function routedTurn(id: ServiceId): NtombiTurn {
  const s = SERVICE_BY_ID[id];
  return {
    say: [
      `Got it — that's ${s.label.toLowerCase()}.`,
      s.build,
      "Want me to book you a 15-minute call to set it up? No pitch — we look at your numbers together.",
    ],
    route: id,
    replies: [
      { label: "Yes, book the call", value: "__book" },
      { label: "Tell me more first", value: "__more" },
    ],
  };
}

/** When she isn't sure, she narrows instead of guessing. */
export const UNSURE_TURN: NtombiTurn = {
  say: [
    "No problem — most people feel a few of these at once.",
    "Which one costs you the most right now?",
  ],
  replies: [
    { label: "Losing enquiries", value: "agents" },
    { label: "Drowning in admin", value: "automation" },
    { label: "Looking unprofessional", value: "websites" },
    { label: "No content to post", value: "content" },
  ],
};

/** "Tell me more" branch — one honest paragraph, then re-offer the call. */
export function moreTurn(id: ServiceId): NtombiTurn {
  const s = SERVICE_BY_ID[id];
  return {
    say: [
      s.symptom,
      `That's the leak. ${s.build} We build it around how your business actually runs — not a template.`,
      "Ready when you are.",
    ],
    replies: [{ label: "Okay, book the call", value: "__book" }],
    route: id,
  };
}

/** Final turn once the visitor asks to book. */
export const BOOK_TURN: NtombiTurn = {
  say: [
    "Lekker. I'll hand you to the booking now.",
    "Bring your last month's numbers if you have them — it makes the call sharper.",
  ],
  book: true,
};
