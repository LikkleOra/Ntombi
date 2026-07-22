"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { NtombiOverlay } from "@/components/NtombiOverlay";

type NtombiCtx = { open: boolean; openNtombi: () => void; closeNtombi: () => void };

const Ctx = createContext<NtombiCtx | null>(null);

export function useNtombi(): NtombiCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNtombi must be used inside <Providers>");
  return ctx;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openNtombi = useCallback(() => setOpen(true), []);
  const closeNtombi = useCallback(() => setOpen(false), []);

  return (
    <Ctx.Provider value={{ open, openNtombi, closeNtombi }}>
      {children}
      <NtombiOverlay open={open} onClose={closeNtombi} />
    </Ctx.Provider>
  );
}
