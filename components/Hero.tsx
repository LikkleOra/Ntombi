import { TalkToNtombi } from "./TalkToNtombi";

export function Hero() {
  return (
    <section className="px-6 pb-20 pt-16 sm:px-14 sm:pb-24 sm:pt-20">
      <div className="mb-8 font-mono text-[13px] text-slate sm:mb-10">
        01 — THE PROBLEM<span className="text-blue"> // </span>you are the answering machine
      </div>

      <h1 className="max-w-5xl font-mono text-[40px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[66px]">
        You hired someone to answer the phone.
      </h1>
      <h1 className="mb-8 max-w-5xl font-mono text-[40px] font-bold leading-[1.06] tracking-[-0.03em] text-blue sm:mb-10 sm:text-[66px]">
        You&rsquo;re still answering the phone.
      </h1>

      <div className="mb-10 h-0.5 w-full bg-blue" />

      <div className="mb-12 flex max-w-3xl flex-col gap-4 sm:mb-14">
        {[
          "Answers every call & WhatsApp, 24/7, three at a time.",
          "Books jobs, screens time-wasters, and escalates the real ones to you.",
          "The calls you miss don't leave a message. They call the next name on Google.",
        ].map((line, i) => (
          <div key={i} className="flex gap-4 text-lg leading-snug text-stone sm:text-[19px]">
            <span className="font-mono text-blue">&rarr;</span>
            {line}
          </div>
        ))}
      </div>

      {/* terminal demo */}
      <div id="demo" className="max-w-2xl scroll-mt-24 bg-night px-6 py-6 font-mono sm:px-7">
        <div className="mb-4 flex gap-2">
          <span className="h-[11px] w-[11px] rounded-full bg-pink" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
        </div>
        <div className="mb-3 text-[13px] text-mute">
          $ ring --ntombi <span className="text-lime"># she picks up in seconds</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[15px] text-blue">&gt;</span>
          <input
            placeholder="+27 82 000 0000"
            aria-label="Your number"
            className="min-w-0 flex-1 border-b border-edge2 bg-transparent px-0.5 py-2 text-[15px] text-cloud outline-none placeholder:text-mute2"
          />
          <TalkToNtombi variant="pink" className="px-5 py-2.5">
            RING ME
          </TalkToNtombi>
        </div>
        <div className="mt-3.5 text-xs text-mute2">// no sign-up. try to break her — that&rsquo;s the point.</div>
      </div>
    </section>
  );
}
