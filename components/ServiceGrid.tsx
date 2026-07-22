import { SERVICES } from "@/lib/services";
import { Reveal } from "./Reveal";

export function ServiceGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => (
        <Reveal
          key={s.id}
          delay={i * 60}
          className="flex flex-col gap-4 bg-white p-6 transition-colors hover:bg-mist/30 sm:p-8"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-core">{s.label}</span>
          <p className="text-lg font-medium leading-snug text-abyss">{s.symptom}</p>
          <p className="mt-auto text-sm leading-relaxed text-inkblack/70">{s.build}</p>
        </Reveal>
      ))}
      {/* sixth cell: the honest catch-all, keeps the 5-item grid balanced */}
      <Reveal
        delay={SERVICES.length * 60}
        className="flex flex-col justify-center gap-3 bg-abyss p-6 text-white sm:p-8"
      >
        <span className="font-mono text-[11px] uppercase tracking-wider text-mist">Something else</span>
        <p className="text-lg font-medium leading-snug">
          A leak you can&rsquo;t quite name? Tell Ntombi. We find it with you, then say honestly whether it&rsquo;s worth building.
        </p>
      </Reveal>
    </div>
  );
}
