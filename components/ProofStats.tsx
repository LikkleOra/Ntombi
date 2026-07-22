import { PROOF } from "@/lib/config";
import { RollingNumber } from "./RollingNumber";
import { Reveal } from "./Reveal";

export function ProofStats() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {PROOF.map((p, i) => (
        <Reveal
          key={p.client}
          delay={i * 80}
          className="flex flex-col rounded-2xl border border-mist bg-white p-6 sm:p-7"
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-abyss">{p.client}</span>
            {p.provisional && (
              <span className="rounded bg-mist px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-core">
                provisional
              </span>
            )}
          </div>

          <p className="mt-3 text-[15px] leading-relaxed text-inkblack/80">{p.line}</p>

          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-mist pt-5">
            {p.stats.map((s, j) =>
              s.value === null ? null : (
                <div key={j}>
                  <div className="text-3xl font-semibold text-core">
                    <RollingNumber value={s.value} prefix={s.suffix ?? ""} />
                  </div>
                  <div className="mt-1 text-xs text-inkblack/55">{s.label}</div>
                </div>
              ),
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
