"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TalkToNtombi } from "./TalkToNtombi";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "border-b border-mist bg-white/85 backdrop-blur" : "border-b border-transparent bg-white/60 backdrop-blur"
      }`}
    >
      <nav className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-abyss">
          Veloris
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          <a href="#what" className="text-sm text-abyss/70 transition hover:text-abyss">What she does</a>
          <a href="#demo" className="text-sm text-abyss/70 transition hover:text-abyss">Live demo</a>
          <a href="#proof" className="text-sm text-abyss/70 transition hover:text-abyss">Proof</a>
          <a href="#services" className="text-sm text-abyss/70 transition hover:text-abyss">Services</a>
        </div>
        <TalkToNtombi className="!px-4 !py-2 text-[13px]" />
      </nav>
    </header>
  );
}
