import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { CostCalculator } from "@/components/CostCalculator";
import { Faq } from "@/components/Faq";
import { NtombiChat } from "@/components/NtombiChat";
import { TalkToNtombi } from "@/components/TalkToNtombi";
import { Reveal } from "@/components/Reveal";
import { TIERS } from "@/lib/pricing";

export default function NtombiPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* BENCHMARK STRIP */}
        <section className="bg-night px-6 py-16 text-cloud sm:px-14">
          <div className="grid gap-px border border-edge2 bg-edge2 sm:grid-cols-3">
            {[
              ["24/7", "Every call, every hour, every weekend.", "text-white"],
              ["0", "Missed calls, sick days, resignations.", "text-pink"],
              ["3", "Real businesses she answers for today.", "text-white"],
            ].map(([n, label, color]) => (
              <div key={label} className="bg-night px-8 py-9">
                <div className={`font-mono text-5xl font-bold ${color}`}>{n}</div>
                <div className="mt-2.5 text-sm text-mute">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 — HOW SHE WORKS */}
        <section id="how" className="scroll-mt-20 px-6 py-20 sm:px-14 sm:py-24">
          <div className="mb-3 font-mono text-[13px] text-slate">02 — HOW SHE WORKS</div>
          <h2 className="mb-12 max-w-2xl font-serif text-4xl tracking-tight sm:mb-14 sm:text-5xl">
            One receptionist. Three places at once.
          </h2>
          <div className="grid gap-0.5 border-2 border-ink bg-ink sm:grid-cols-3">
            {[
              ["A / VOICE", "She answers the phone", "Picks up on the first ring in a warm local voice, handles the question, books the job, and takes a message only when it's actually for you."],
              ["B / WHATSAPP", "She replies on WhatsApp", "The channel your customers actually use. Quotes, availability, addresses, follow-ups — answered in seconds, not tomorrow morning."],
              ["C / AFTER HOURS", "She never clocks out", "The 8pm call, the Sunday enquiry, the second caller while you're mid-job. All caught, all logged, all waiting for you in the morning."],
            ].map(([tag, h, p], i) => (
              <Reveal key={i} delay={i * 60} className="bg-paper px-8 py-10">
                <div className="mb-6 font-mono text-[13px] text-blue">{tag}</div>
                <h3 className="mb-3.5 font-serif text-2xl">{h}</h3>
                <p className="text-base leading-relaxed text-stone">{p}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 03 — THE COMPARISON */}
        <section className="bg-night px-6 py-20 text-cloud sm:px-14 sm:py-24">
          <div className="mb-3 font-mono text-[13px] text-pink">03 — THE COMPARISON</div>
          <h2 className="mb-12 max-w-3xl font-serif text-4xl tracking-tight text-white sm:text-5xl">
            The person you hired vs. the one who never leaves.
          </h2>
          <div className="grid border border-edge2 md:grid-cols-2">
            <div className="border-b border-edge2 p-9 md:border-b-0 md:border-r">
              <div className="mb-7 font-serif text-2xl text-mute">A receptionist</div>
              {["R14 000 / month + UIF + leave pay", "One person, one call at a time", "Office hours only — nothing after 5", "Sick days, leave, lunch breaks", "Trains for weeks, then resigns"].map((l, i, a) => (
                <div key={i} className={`flex gap-3.5 py-3.5 text-base text-dim ${i < a.length - 1 ? "border-b border-edge" : ""}`}>
                  <span className="font-mono text-mute2">×</span>
                  {l}
                </div>
              ))}
            </div>
            <div className="bg-raised p-9">
              <div className="mb-7 font-serif text-2xl text-white">Ntombi<span className="text-pink">.</span></div>
              {["From R950 / month, flat", "Answers three callers at once", "24/7, weekends, public holidays", "Never sick, never on leave", "Answering your calls in days, forever"].map((l, i, a) => (
                <div key={i} className={`flex gap-3.5 py-3.5 text-base text-cloud ${i < a.length - 1 ? "border-b border-edge" : ""}`}>
                  <span className="font-mono text-pink">→</span>
                  {l}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — WHO SHE ANSWERS FOR */}
        <section className="px-6 py-20 sm:px-14 sm:py-24">
          <div className="mb-3 font-mono text-[13px] text-slate">04 — WHO SHE ANSWERS FOR</div>
          <h2 className="mb-12 max-w-3xl font-serif text-4xl tracking-tight sm:mb-14 sm:text-5xl">
            Three real businesses. One receptionist between them.
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ["Fadezone", "BARBERSHOP", "Books cuts while the chairs are full. No more phone ringing over the clippers."],
              ["Sageform", "STUDIO", "Screens enquiries and qualifies leads before they ever reach the team."],
              ["LexisLaw", "LAW FIRM", "Takes after-hours intake so no client in a crisis ever hits voicemail."],
            ].map(([name, tag, p], i) => (
              <Reveal key={i} delay={i * 60} className="border border-line bg-card px-8 py-9">
                <div className="mb-2 font-serif text-3xl">{name}</div>
                <div className="mb-5 font-mono text-xs text-blue">{tag}</div>
                <p className="text-[15px] leading-relaxed text-stone">{p}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 05 — THE ARITHMETIC */}
        <section className="bg-night px-6 py-20 text-cloud sm:px-14 sm:py-24">
          <div className="mb-3 font-mono text-[13px] text-pink">05 — THE ARITHMETIC</div>
          <h2 className="mb-3 max-w-3xl font-serif text-4xl tracking-tight text-white sm:text-5xl">
            What is a missed call actually costing you?
          </h2>
          <p className="mb-12 max-w-xl text-[17px] text-mute">Your inputs, your number. We don&rsquo;t claim it — you can see the maths.</p>
          <CostCalculator />
        </section>

        {/* 06 — PRICING */}
        <section id="pricing" className="scroll-mt-20 px-6 py-20 sm:px-14 sm:py-24">
          <div className="mb-3 font-mono text-[13px] text-slate">06 — PRICING</div>
          <h2 className="mb-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">
            Published, in Rands. No &ldquo;contact sales&rdquo;.
          </h2>
          <p className="mb-14 text-[17px] text-slate">No contracts. Cancel any month.</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`relative bg-card px-8 py-10 ${t.featured ? "border-2 border-blue" : "border border-line"}`}
              >
                {t.featured && (
                  <div className="absolute -top-3.5 left-8 bg-blue px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-white">
                    Most popular
                  </div>
                )}
                <div className="mb-6 font-mono text-[13px] text-blue">{t.name.toUpperCase()}</div>
                <div className="font-mono text-[44px] font-bold leading-none">{t.price}</div>
                <div className="mb-1 mt-2 text-sm text-slate">per month</div>
                <div className="mb-7 font-mono text-[11px] text-slate">{t.setup}</div>
                <div className="mb-8 flex flex-col gap-3 text-[15px] text-stone">
                  {t.features.map((f) => (
                    <div key={f}>→ {f}</div>
                  ))}
                </div>
                <TalkToNtombi
                  variant={t.featured ? "blue" : "outline"}
                  className={`w-full justify-center px-4 py-3.5 ${t.featured ? "" : ""}`}
                >
                  {t.cta}
                </TalkToNtombi>
              </div>
            ))}
          </div>
        </section>

        {/* 07 — TALK TO HER */}
        <section className="bg-night px-6 py-20 text-cloud sm:px-14 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-3 font-mono text-[13px] text-pink">07 — TALK TO HER</div>
              <h2 className="mb-5 font-serif text-4xl tracking-tight text-white sm:text-5xl">
                Don&rsquo;t take our word for it. Ask her yourself.
              </h2>
              <p className="mb-8 max-w-md text-lg leading-relaxed text-mute">
                Ntombi will answer anything — what she costs, what she does after hours, what happens when she
                can&rsquo;t help. No form, no email wall.
              </p>
              <TalkToNtombi variant="pink" className="px-7 py-4 text-[15px]">
                START A CONVERSATION →
              </TalkToNtombi>
            </div>
            <div className="overflow-hidden border border-edge2">
              <NtombiChat variant="inline" />
            </div>
          </div>
        </section>

        {/* 08 — QUESTIONS */}
        <section className="px-6 py-20 sm:px-14 sm:py-24">
          <div className="mb-3 font-mono text-[13px] text-slate">08 — QUESTIONS</div>
          <h2 className="mb-12 max-w-xl font-serif text-4xl tracking-tight sm:mb-14 sm:text-5xl">
            The things everyone asks.
          </h2>
          <Faq />
        </section>
      </main>
      <Footer />
    </>
  );
}
