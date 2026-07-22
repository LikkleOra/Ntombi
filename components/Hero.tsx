"use client";

import { useEffect, useState } from "react";
import { TalkToNtombi } from "./TalkToNtombi";

/** Ntombi's typing flourish — the one signature motion, tied to her rhythm. */
const LINES = [
  "What kind of business do you run?",
  "When did you last miss a call?",
  "Want me to book that for you?",
  "I can put that straight in your diary.",
];

function TypingLine() {
  const [line, setLine] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "erasing">("typing");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const full = LINES[line];
    if (reduce) {
      setText(full);
      const t = setTimeout(() => setLine((l) => (l + 1) % LINES.length), 2600);
      return () => clearTimeout(t);
    }
    let t: number;
    if (phase === "typing") {
      if (text.length < full.length) {
        t = window.setTimeout(() => setText(full.slice(0, text.length + 1)), 42);
      } else {
        t = window.setTimeout(() => setPhase("hold"), 1400);
      }
    } else if (phase === "hold") {
      t = window.setTimeout(() => setPhase("erasing"), 900);
    } else {
      if (text.length > 0) {
        t = window.setTimeout(() => setText(full.slice(0, text.length - 1)), 22);
      } else {
        setLine((l) => (l + 1) % LINES.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, line]);

  return (
    <div className="inline-flex items-center gap-3 rounded-2xl rounded-bl-sm border border-mist bg-white px-4 py-3 shadow-sm">
      <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-core font-mono text-xs font-semibold text-white">
        N
      </span>
      <span className="font-mono text-sm text-abyss">
        {text}
        <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-core align-middle" />
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft blue wash, no decoration-for-decoration's-sake */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-mist/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pt-28">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mist bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-core">
          <span className="h-1.5 w-1.5 rounded-full bg-core" />
          Now onboarding SA businesses
        </div>

        <h1 className="max-w-[16ch] text-4xl font-semibold leading-[1.05] tracking-tight text-abyss sm:text-6xl">
          Meet Ntombi. She runs the front of your business.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-inkblack/70">
          She answers the enquiry, works out what the customer needs, and books it — nights, weekends,
          while you&rsquo;re working. She does for you what we build for every Veloris client:{" "}
          <span className="text-abyss">she is the product and the demo at once.</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <TalkToNtombi className="!px-6 !py-3.5 text-base">Talk to Ntombi</TalkToNtombi>
          <a href="#demo" className="text-sm font-medium text-core underline-offset-4 hover:underline">
            or watch her work ↓
          </a>
        </div>

        <div className="mt-12">
          <TypingLine />
        </div>
      </div>
    </section>
  );
}
