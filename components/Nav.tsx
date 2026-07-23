"use client";

import Link from "next/link";
import { TalkToNtombi } from "./TalkToNtombi";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <nav className="flex items-center justify-between px-6 py-[18px] sm:px-14">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-block h-[22px] w-[22px] bg-ink" />
          <span className="font-mono text-xl font-bold tracking-tight">Veloris</span>
        </Link>
        <div className="flex items-center font-mono text-[13px]">
          <a href="#how" className="hidden px-4 py-3 hover:text-blue sm:block">
            HOW SHE WORKS
          </a>
          <a href="#pricing" className="hidden px-4 py-3 hover:text-blue sm:block">
            PRICING
          </a>
          <Link href="/back-room" className="hidden border border-ink px-5 py-3 hover:bg-ink hover:text-paper sm:block">
            LOG IN
          </Link>
          <TalkToNtombi className="px-5 py-3.5" />
        </div>
      </nav>
    </header>
  );
}
