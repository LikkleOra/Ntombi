"use client";

import { useEffect } from "react";
import { NtombiChat } from "./NtombiChat";

export function NtombiOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-night/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Talk to Ntombi"
      onClick={onClose}
    >
      <div
        className="flex h-[85vh] w-full max-w-md flex-col overflow-hidden border border-edge2 bg-raised shadow-2xl sm:h-[38rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-end bg-raised px-3 pt-3">
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center text-mute transition hover:text-white"
          >
            ✕
          </button>
        </div>
        <div className="min-h-0 flex-1">
          <NtombiChat variant="panel" />
        </div>
      </div>
    </div>
  );
}
