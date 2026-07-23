"use client";

import { useNtombi } from "@/app/providers";

type Props = {
  children?: React.ReactNode;
  /** blue = on cream, pink = on dark, outline = bordered ink */
  variant?: "blue" | "pink" | "outline";
  className?: string;
};

/** The primary interaction, reused in nav / hero / sections / footer. */
export function TalkToNtombi({ children = "TALK TO NTOMBI →", variant = "blue", className = "" }: Props) {
  const { openNtombi } = useNtombi();

  const styles =
    variant === "blue"
      ? "bg-blue text-white hover:bg-ink"
      : variant === "pink"
        ? "bg-pink text-white hover:brightness-110"
        : "border border-ink text-ink hover:bg-ink hover:text-paper";

  return (
    <button
      onClick={openNtombi}
      className={`inline-flex items-center gap-2 font-mono text-[13px] font-bold uppercase tracking-wide transition ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
