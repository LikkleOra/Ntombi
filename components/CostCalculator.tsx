"use client";

import { useState } from "react";

// Deterministic ZA-style grouping (space thousands) — avoids SSR/browser
// Intl differences that cause hydration mismatches.
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** "What is a missed call actually costing you?" — your inputs, your number. */
export function CostCalculator() {
  const [calls, setCalls] = useState(12);
  const [job, setJob] = useState(1500);
  const [rate, setRate] = useState(60);

  const recovered = calls * 4.33 * job * (rate / 100);

  return (
    <div className="grid items-center gap-10 border border-edge2 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-10">
        <Slider label="MISSED CALLS / WEEK" value={`${calls}`}>
          <input type="range" min={1} max={50} value={calls} onChange={(e) => setCalls(+e.target.value)} className="w-full" />
        </Slider>
        <Slider label="AVERAGE JOB VALUE (R)" value={`R${fmt(job)}`}>
          <input type="range" min={200} max={20000} step={100} value={job} onChange={(e) => setJob(+e.target.value)} className="w-full" />
        </Slider>
        <Slider label="CALLS NTOMBI RECOVERS" value={`${rate}%`} accent>
          <input type="range" min={10} max={90} step={5} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full" />
        </Slider>
      </div>

      <div className="border border-edge2 bg-raised p-10">
        <div className="mb-4 font-mono text-[13px] text-mute">REVENUE SHE PUTS BACK / MONTH</div>
        <div className="mb-6 font-mono text-5xl font-bold leading-none text-pink sm:text-[56px]">R{fmt(recovered)}</div>
        <div className="mb-6 h-px bg-edge2" />
        <div className="flex flex-col gap-3 text-[15px] text-dim">
          <div className="flex justify-between">
            <span>Missed / year at this rate</span>
            <span className="text-cloud">R{fmt(recovered * 12)}</span>
          </div>
          <div className="flex justify-between">
            <span>A receptionist costs / year</span>
            <span className="text-cloud">~R168 000</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  accent,
  children,
}: {
  label: string;
  value: string;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <span className="font-mono text-[13px] text-mute">{label}</span>
        <span className={`font-mono text-[22px] font-bold ${accent ? "text-pink" : "text-white"}`}>{value}</span>
      </div>
      {children}
    </div>
  );
}
