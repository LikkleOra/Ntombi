import Link from "next/link";
import type { Metadata } from "next";
import { BackRoomGate } from "@/components/BackRoomGate";
import { TalkToNtombi } from "@/components/TalkToNtombi";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Veloris — The Back Room",
  description: "Invite-only. Bespoke work for the businesses we already build for.",
};

const QUALIFY = [
  ["You've shipped with us", "Ntombi is already running your front desk. You've seen how we work."],
  ["A template can't hold it", "What you need is shaped by a real constraint, not a package."],
  ["You value the long game", "This is a partnership, not a one-off job you brief and forget."],
  ["You bring the context", "You know your business. We're not starting from a blank page."],
];

const WORK = [
  ["Custom agents", "Ntombi, rebuilt around your exact workflow — not the standard script."],
  ["Deep automation", "The messy internal process nobody else will touch, wired end to end."],
  ["Full product builds", "A tool your business needs to exist, built on our stack and owned by you."],
  ["Brand & systems", "An identity and the systems under it that match the work you actually do."],
];

export default function BackRoomPage() {
  return (
    <BackRoomGate>
      <div className="min-h-screen bg-inkblack text-white">
        {/* top bar */}
        <div className="sticky top-0 z-40 border-b border-white/10 bg-inkblack/80 backdrop-blur">
          <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between px-6">
            <span className="text-lg font-semibold tracking-tight">
              Veloris <span className="font-mono text-sm font-normal text-core">/ Back Room</span>
            </span>
            <Link href="/" className="font-mono text-[12px] uppercase tracking-wider text-white/50 transition hover:text-white">
              ← Ntombi
            </Link>
          </div>
        </div>

        {/* hero */}
        <header className="border-b border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-24">
            <span className="font-mono text-[11px] uppercase tracking-wider text-core">You&rsquo;re in</span>
            <h1 className="mt-5 max-w-[18ch] text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              For clients who&rsquo;ve outgrown the template.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              The front of the house sells one thing to everyone. Back here it&rsquo;s different: a small
              number of clients each cycle, bespoke work built around your constraints. Not a pitch — access.
            </p>
            <div className="mt-8">
              <TalkToNtombi>Tell us what you&rsquo;re building</TalkToNtombi>
            </div>
          </div>
        </header>

        {/* qualification-as-content */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <span className="font-mono text-[11px] uppercase tracking-wider text-core">Who the Back Room is for</span>
            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
              This isn&rsquo;t a second sales pitch. It&rsquo;s the deeper end.
            </h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {QUALIFY.map(([h, p], i) => (
                <Reveal key={h} delay={i * 60} className="bg-inkblack p-7">
                  <div className="text-lg font-semibold text-white">{h}</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* what lives here */}
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <span className="font-mono text-[11px] uppercase tracking-wider text-core">What lives here</span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">The higher-margin, built-to-fit work.</h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {WORK.map(([h, p], i) => (
                <Reveal key={h} delay={i * 60} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <div className="text-lg font-semibold text-white">{h}</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* close */}
        <section>
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              No menu. No package. Tell us what you&rsquo;re trying to build.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-white/60">
              A conversation about the thing that&rsquo;s too specific for the front page — and an honest
              answer on whether it&rsquo;s worth building.
            </p>
            <div className="mt-8 flex justify-center">
              <TalkToNtombi className="!px-7 !py-4 text-base">Talk to Ntombi</TalkToNtombi>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8 font-mono text-[12px] uppercase tracking-wider text-white/40">
            <span>Veloris · Back Room</span>
            <Link href="/" className="transition hover:text-white">← Ntombi</Link>
          </div>
        </footer>
      </div>
    </BackRoomGate>
  );
}
