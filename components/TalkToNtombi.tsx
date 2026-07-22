"use client";

import { useNtombi } from "@/app/providers";

type Props = {
  children?: React.ReactNode;
  variant?: "solid" | "ghost" | "light";
  className?: string;
};

/** The primary interaction, reused in nav / hero / footer. */
export function TalkToNtombi({ children = "Talk to Ntombi", variant = "solid", className = "" }: Props) {
  const { openNtombi } = useNtombi();

  const styles =
    variant === "solid"
      ? "bg-core text-white hover:bg-abyss"
      : variant === "light"
        ? "bg-white text-abyss hover:bg-mist"
        : "border border-core/40 text-abyss hover:border-core hover:bg-mist/50";

  return (
    <button
      onClick={openNtombi}
      className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${styles} ${className}`}
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 font-mono text-[11px]">N</span>
      {children}
    </button>
  );
}
