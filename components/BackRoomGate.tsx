"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TalkToNtombi } from "./TalkToNtombi";

/**
 * Back Room access gate — a deliberate STUB for Clerk. In production the
 * gate becomes a Clerk session check (only existing clients are provisioned).
 * Here it uses a local flag + demo code so the gated experience is
 * demonstrable without external auth. NOT real security.
 */
const ACCESS_KEY = "veloris_backroom_access";
const DEMO_CODE = "insider";

export function BackRoomGate({ children }: { children: React.ReactNode }) {
  const [granted, setGranted] = useState<boolean | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setGranted(typeof window !== "undefined" && window.localStorage.getItem(ACCESS_KEY) === "1");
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

  if (granted === null) return <div className="min-h-screen bg-night" />;
  if (granted) return <>{children}</>;

  return (
    <div className="flex min-h-screen flex-col bg-night text-cloud">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
        <Link href="/" className="mb-12 font-mono text-[12px] uppercase tracking-wider text-mute hover:text-white">
          ← Ntombi
        </Link>

        <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-pink">Invite-only</div>
        <h1 className="font-serif text-4xl tracking-tight">The Back Room</h1>
        <p className="mt-4 text-mute">
          You don&rsquo;t find this cold — you&rsquo;re let in. It&rsquo;s for the businesses already running
          Ntombi. If you&rsquo;re one of ours, you&rsquo;ll have a code.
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
            className="min-w-0 flex-1 border border-edge2 bg-raised px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-mute2 focus:border-pink"
          />
          <button type="submit" className="bg-pink px-5 py-3 font-mono text-sm font-bold uppercase text-white transition hover:brightness-110">
            Enter
          </button>
        </form>
        {error && <p className="mt-3 text-sm text-pink">That code isn&rsquo;t right. Ask us if you&rsquo;ve misplaced it.</p>}

        <div className="mt-10 border-t border-edge2 pt-6">
          <p className="mb-3 text-sm text-mute">Not a client yet? Start at the front.</p>
          <TalkToNtombi variant="pink" className="px-5 py-3">Talk to Ntombi</TalkToNtombi>
        </div>

        <p className="mt-10 font-mono text-[10px] uppercase tracking-wider text-mute2">
          Demo gate · code &ldquo;{DEMO_CODE}&rdquo; · replaced by Clerk auth at launch
        </p>
      </div>
    </div>
  );
}
