import Link from "next/link";
import type { Metadata } from "next";
import { BackRoomGate } from "@/components/BackRoomGate";
import { TalkToNtombi } from "@/components/TalkToNtombi";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "The Back Room — Veloris",
  description: "Invite-only. The rest of what Veloris builds, for the businesses already running Ntombi.",
};

// The other offers — everything except the receptionist (that's the flagship, out front).
const OFFERS = SERVICES.filter((s) => s.id !== "agents");

const QUALIFY: [string, string][] = [
  ["You've shipped with us", "Ntombi is already running your front desk. You've seen how we work."],
  ["A template can't hold it", "What you need is shaped by a real constraint, not a package."],
  ["You value the long game", "This is a partnership, not a one-off job you brief and forget."],
  ["You bring the context", "You know your business. We're not starting from a blank page."],
];

export default function BackRoomPage() {
  return (
    <BackRoomGate>
      <div className="min-h-screen bg-night text-cloud">
        {/* top bar */}
        <div className="sticky top-0 z-40 border-b border-edge2 bg-night/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-[18px] sm:px-14">
            <div className="flex items-center gap-3">
              <span className="inline-block h-[20px] w-[20px] bg-white" />
              <span className="font-mono text-lg font-bold text-white">Veloris</span>
              <span className="border border-pink px-1.5 py-0.5 font-mono text-[9px] text-pink">BACK ROOM</span>
            </div>
            <Link href="/" className="font-mono text-[12px] uppercase tracking-wider text-mute hover:text-white">
              ← Ntombi
            </Link>
          </div>
        </div>

        {/* hero */}
        <header className="border-b border-edge2 px-6 py-24 sm:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 font-mono text-[13px] text-pink">YOU&rsquo;RE IN // THE REST OF WHAT WE BUILD</div>
            <h1 className="max-w-[20ch] font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">
              You&rsquo;ve met the receptionist. Now meet the workshop.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
              Out front, Ntombi answers the phone for everyone. Back here it&rsquo;s different — the rest of what
              Veloris builds, for the businesses we already run Ntombi for. A small number of clients each cycle,
              built around your constraints. Not a pitch — access.
            </p>
            <div className="mt-8">
              <TalkToNtombi variant="pink" className="px-7 py-4 text-[15px]">Tell us what you&rsquo;re building →</TalkToNtombi>
            </div>
          </div>
        </header>

        {/* the offers */}
        <section className="border-b border-edge2 px-6 py-20 sm:px-14 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-3 font-mono text-[13px] text-pink">WHAT LIVES HERE</div>
            <h2 className="mb-12 max-w-2xl font-serif text-3xl tracking-tight text-white sm:text-4xl">
              The higher-margin, built-to-fit work.
            </h2>
            <div className="grid gap-0.5 border border-edge2 bg-edge2 sm:grid-cols-2">
              {OFFERS.map((o, i) => (
                <Reveal key={o.id} delay={i * 60} className="flex flex-col gap-4 bg-night p-8 sm:p-9">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-pink">{o.label}</span>
                  <p className="font-serif text-xl leading-snug text-white">{o.symptom}</p>
                  <p className="text-sm leading-relaxed text-mute">{o.build}</p>
                </Reveal>
              ))}
              <Reveal delay={OFFERS.length * 60} className="flex flex-col justify-center gap-3 bg-raised p-8 sm:p-9">
                <span className="font-mono text-[11px] uppercase tracking-wider text-pink">Something else</span>
                <p className="font-serif text-xl leading-snug text-white">
                  A leak you can&rsquo;t name? Tell us. We find it with you, then say honestly whether it&rsquo;s worth building.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* qualification-as-content */}
        <section className="border-b border-edge2 px-6 py-20 sm:px-14 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-3 font-mono text-[13px] text-pink">WHO THE BACK ROOM IS FOR</div>
            <h2 className="mb-12 max-w-2xl font-serif text-3xl tracking-tight text-white sm:text-4xl">
              This isn&rsquo;t a second sales pitch. It&rsquo;s the deeper end.
            </h2>
            <div className="grid gap-0.5 border border-edge2 bg-edge2 sm:grid-cols-2">
              {QUALIFY.map(([h, p], i) => (
                <Reveal key={h} delay={i * 60} className="bg-night p-8 sm:p-9">
                  <div className="text-lg font-semibold text-white">{h}</div>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* close */}
        <section className="px-6 py-24 text-center sm:px-14">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-5xl">
              No menu. No package. Tell us what you&rsquo;re trying to build.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-mute">
              A conversation about the thing that&rsquo;s too specific for the front page — and an honest answer on
              whether it&rsquo;s worth building.
            </p>
            <div className="mt-8 flex justify-center">
              <TalkToNtombi variant="pink" className="px-7 py-4 text-[15px]">Talk to Ntombi →</TalkToNtombi>
            </div>
          </div>
        </section>

        <footer className="border-t border-edge2 px-6 py-8 sm:px-14">
          <div className="mx-auto flex max-w-6xl items-center justify-between font-mono text-[12px] uppercase tracking-wider text-mute2">
            <span>Veloris · Back Room</span>
            <Link href="/" className="hover:text-white">← Ntombi</Link>
          </div>
        </footer>
      </div>
    </BackRoomGate>
  );
}
