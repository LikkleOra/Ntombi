/* ============================================================
   Veloris — single source of truth for contacts, booking, proof.
   Swap these for real values before launch. Nothing here is styled;
   it is only data the components render.
   ============================================================ */

export const WHATSAPP_PRIMARY = "27785962689"; // 078 596 2689
export const WHATSAPP_ALT = "27670064969"; // 067 006 4969
export const EMAIL = "helloveloris.ai@gmail.com";

/** Where "book a call" resolves. TODO(launch): swap for the real
 *  Cal.com link once the booking calendar is live. Until then it opens
 *  a pre-filled WhatsApp to the primary line — a real, working handoff. */
export const BOOKING_URL =
  `https://wa.me/${WHATSAPP_PRIMARY}?text=` +
  encodeURIComponent(
    "Hi Veloris — Ntombi sent me. I'd like to book a call about my business.",
  );

export function waLink(message: string, number: string = WHATSAPP_PRIMARY) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function gmailLink(subject: string, body: string) {
  return (
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(EMAIL) +
    "&su=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body)
  );
}

/* ---------- PROOF SYSTEM (real, un-exaggerated) ----------
   The spec is explicit: use TRUE figures, never round up. These are
   PROVISIONAL placeholders so the page and the rolling counters are
   demonstrable — every one is flagged `provisional: true` and shown
   with a visible marker. Replace with measured numbers before launch;
   set a counter to `null` to drop the odometer and keep only the line.  */
export type Proof = {
  client: string;
  line: string;
  stats: { value: number | null; label: string; suffix?: string }[];
  provisional: boolean;
};

export const PROOF: Proof[] = [
  {
    client: "Fadezone",
    line: "Barbershop bookings running without a single phone call.",
    stats: [{ value: 214, label: "appointments booked automatically" }],
    provisional: true,
  },
  {
    client: "LexisLaw",
    line: "A WhatsApp agent chasing collections and comms for a working law practice — battle-tested on a real firm, not a toy.",
    stats: [
      { value: 130, label: "matters handled" },
      { value: 6, label: "hrs/week off the desk", suffix: "~" },
    ],
    provisional: true,
  },
  {
    client: "Afina · Sigma3000",
    line: "30+ creators run through one pipeline, end to end.",
    stats: [
      { value: 90, label: "pieces of UGC shipped" },
      { value: 4, label: "campaigns" },
    ],
    provisional: true,
  },
];
