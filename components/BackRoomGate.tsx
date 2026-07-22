"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TalkToNtombi } from "./TalkToNtombi";

/**
 * Back Room access gate.
 *
 * This is a deliberate STUB for Clerk. In production the gate is a Clerk
 * session check (only existing clients are provisioned an account), and this
 * component becomes `<SignedIn> / <SignedOut>`. Here it uses a local flag so
 * the gated experience is demonstrable end-to-end without external auth.
 * It is NOT real security — it only shows the shape of the funnel.
 */
const ACCESS_KEY = "veloris_backroom_access";
const DEMO_CODE = "insider"; // placeholder invite code; Clerk replaces this entirely

export function BackRoomGate({ children }: { children: React.ReactNode }) {
  const [granted, setGranted] = useState<boolean | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setGranted(
      typeof window !== "undefined" && window.localStorage.getItem(ACCESS_KEY) === "1",
    );
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().toLowerCase() === DEMO_CODE) {
      window.localStorage.setItem(ACCESS_KEY, "1");
      setGranted(true);
    } else {
      setError(true);
    }
  };

  if (granted === null) return <div className="min-h-screen bg-inkblack" />; // avoid flash
  if (granted) return <>{children}</>;

  return (
    <div className="flex min-h-screen flex-col bg-inkblack text-white">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
        <Link href="/" className="mb-12 font-mono text-[12px] uppercase tracking-wider text-white/50 transition hover:text-white">
          ← Ntombi
        </Link>

        <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-core">Invite-only</div>
        <h1 className="text-3xl font-semibold tracking-tight">The Back Room</h1>
        <p className="mt-4 text-white/60">
          You don&rsquo;t find this cold — you&rsquo;re let in. It&rsquo;s for the businesses we already
          build for. If you&rsquo;re one of ours, you&rsquo;ll have a code.
        </p>

        <form onSubmit={submit} className="mt-8 flex gap-2">
          <input
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder="Access code"
            aria-label="Access code"
            className="flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-core focus:ring-2 focus:ring-core/40"
          />
          <button
            type="submit"
            className="rounded-lg bg-core px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3b76f0]"
          >
            Enter
          </button>
        </form>
        {error && <p className="mt-3 text-sm text-core">That code isn&rsquo;t right. Ask us if you&rsquo;ve misplaced it.</p>}

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="mb-3 text-sm text-white/50">Not a client yet? Start at the front.</p>
          <TalkToNtombi variant="light">Talk to Ntombi</TalkToNtombi>
        </div>

        <p className="mt-10 font-mono text-[10px] uppercase tracking-wider text-white/25">
          Demo gate · code &ldquo;{DEMO_CODE}&rdquo; · replaced by Clerk auth at launch
        </p>
      </div>
    </div>
  );
}
