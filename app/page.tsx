import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ProofStats } from "@/components/ProofStats";
import { NtombiChat } from "@/components/NtombiChat";
import { Reveal } from "@/components/Reveal";
import { TalkToNtombi } from "@/components/TalkToNtombi";

export default function NtombiPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* WHAT SHE DOES — the loop that is the pitch */}
        <section id="what" className="border-t border-mist/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-wider text-core">What she does</span>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-abyss sm:text-4xl">
                One loop, running while you work.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Understands", "Reads the enquiry in plain language — no menus, no forms."],
                ["02", "Captures", "Pulls out what the customer actually needs and who they are."],
                ["03", "Routes", "Sends it to the right service, or the right person."],
                ["04", "Books", "Puts it in the diary and confirms — or hands the tricky part to you."],
              ].map(([n, h, p], i) => (
                <Reveal key={n} delay={i * 60} className="bg-white p-6 sm:p-7">
                  <div className="font-mono text-sm text-core">{n}</div>
                  <div className="mt-3 text-lg font-semibold text-abyss">{h}</div>
                  <p className="mt-2 text-sm leading-relaxed text-inkblack/65">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* LIVE DEMO — the product, running, on the page */}
        <section id="demo" className="border-t border-mist/70 bg-mist/20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-wider text-core">Live demo</span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-abyss sm:text-4xl">
                Don&rsquo;t take our word for it. Talk to her.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-inkblack/70">
                This is the real thing, not a video. Tell Ntombi what&rsquo;s eating your time — watch her
                work out the need, route it, and offer to book. That loop is exactly what she&rsquo;d run for
                your customers.
              </p>
              <div className="mt-7">
                <TalkToNtombi>Open her full-screen</TalkToNtombi>
              </div>
            </Reveal>

            <Reveal delay={80} className="overflow-hidden rounded-2xl border border-mist bg-white shadow-xl">
              <NtombiChat variant="inline" />
            </Reveal>
          </div>
        </section>

        {/* PROOF — receipts, rolling counters */}
        <section id="proof" className="border-t border-mist/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-wider text-core">Proof</span>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-abyss sm:text-4xl">
                Twelve months of shipping. Specific beats big.
              </h2>
            </Reveal>
            <div className="mt-12">
              <ProofStats />
            </div>
          </div>
        </section>

        {/* SERVICES — the five leaks */}
        <section id="services" className="border-t border-mist/70 bg-mist/20">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-wider text-core">What we build</span>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-abyss sm:text-4xl">
                Five places a business leaks. We close them.
              </h2>
            </Reveal>
            <div className="mt-12">
              <ServiceGrid />
            </div>
          </div>
        </section>

        {/* CLOSE */}
        <section className="border-t border-mist/70">
          <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
            <Reveal>
              <h2 className="text-3xl font-semibold tracking-tight text-abyss sm:text-5xl">
                Every missed enquiry is a customer in someone else&rsquo;s chair.
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-lg text-inkblack/70">
                Talk to Ntombi for two minutes. She&rsquo;ll show you what she&rsquo;d take off your plate,
                then book a call. No pitch.
              </p>
              <div className="mt-8 flex justify-center">
                <TalkToNtombi className="!px-7 !py-4 text-base">Talk to Ntombi</TalkToNtombi>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
