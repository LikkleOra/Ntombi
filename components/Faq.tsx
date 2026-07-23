const FAQS: { q: string; a: string }[] = [
  {
    q: "What happens when she can't answer something?",
    a: "She takes a clean message with the caller's name, number and reason, then escalates the genuine ones straight to you — so you only get pulled in when it actually matters.",
  },
  {
    q: "Does she really do WhatsApp?",
    a: "Yes, natively. Most South African customers would rather message than call. Ntombi replies to WhatsApp enquiries in seconds — quotes, availability, addresses and follow-ups.",
  },
  {
    q: "How fast can she start answering my calls?",
    a: "Days, not weeks. We point your number at her, load your business details and booking rules, and she's live. No hardware, no training a new hire.",
  },
  {
    q: "What does she sound like?",
    a: "Warm and local, on purpose. She introduces herself, speaks naturally, and sounds like someone who works at your business — because as far as your callers are concerned, she does.",
  },
  {
    q: "Is my data safe?",
    a: "Every call and message is logged to your own account. It's your data — recordings, transcripts and bookings — visible only to you.",
  },
];

export function Faq() {
  return (
    <div className="max-w-4xl border-t border-ink">
      {FAQS.map((f, i) => (
        <details key={i} className="group border-b border-line" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-2xl text-ink">{f.q}</span>
            <span className="font-mono text-[22px] text-blue">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">–</span>
            </span>
          </summary>
          <p className="max-w-3xl pb-7 text-[17px] leading-relaxed text-stone">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
