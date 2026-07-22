"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  OPENING,
  UNSURE_TURN,
  BOOK_TURN,
  routedTurn,
  moreTurn,
  routeText,
  type NtombiTurn,
  type QuickReply,
} from "@/lib/ntombiFlow";
import { BOOKING_URL } from "@/lib/config";
import type { ServiceId } from "@/lib/services";

type Msg =
  | { from: "ntombi"; text: string }
  | { from: "you"; text: string };

const THINK_MS = 650; // Ntombi's "thinking" rhythm — the one motion that's hers

export function NtombiChat({ variant = "panel" }: { variant?: "panel" | "inline" }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [replies, setReplies] = useState<QuickReply[]>([]);
  const [thinking, setThinking] = useState(false);
  const [booked, setBooked] = useState(false);
  const [input, setInput] = useState("");
  const lastRoute = useRef<ServiceId | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const playTurn = useCallback(
    (turn: NtombiTurn) => {
      if (turn.route) lastRoute.current = turn.route;
      setReplies([]);
      const lines = turn.say;
      let i = 0;
      const pushNext = () => {
        setThinking(true);
        window.setTimeout(
          () => {
            setThinking(false);
            setMessages((m) => [...m, { from: "ntombi", text: lines[i] }]);
            i += 1;
            if (i < lines.length) {
              pushNext();
            } else {
              if (turn.replies) setReplies(turn.replies);
              if (turn.book) setBooked(true);
            }
          },
          reduce ? 0 : THINK_MS,
        );
      };
      pushNext();
    },
    [reduce],
  );

  // Kick off the conversation once.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    playTurn(OPENING);
  }, [playTurn]);

  // Keep the transcript pinned to the newest line.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, thinking, replies, reduce]);

  const handle = useCallback(
    (value: string, label?: string) => {
      setMessages((m) => [...m, { from: "you", text: label ?? value }]);
      setReplies([]);

      if (value === "__book") return playTurn(BOOK_TURN);
      if (value === "__more" && lastRoute.current) return playTurn(moreTurn(lastRoute.current));
      if (value === "unsure") return playTurn(UNSURE_TURN);

      const id =
        value === "agents" ||
        value === "automation" ||
        value === "websites" ||
        value === "content" ||
        value === "marketing"
          ? (value as ServiceId)
          : routeText(value);

      if (id === "unsure") return playTurn(UNSURE_TURN);
      return playTurn(routedTurn(id));
    },
    [playTurn],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = input.trim();
    if (!t || thinking) return;
    setInput("");
    handle(t);
  };

  return (
    <div className={variant === "inline" ? "flex flex-col h-[30rem] max-h-[70vh]" : "flex flex-col h-full"}>
      {/* header */}
      <div className="flex items-center gap-3 border-b border-mist/70 px-5 py-4">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-core font-mono text-sm font-semibold text-white">
          N
        </span>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-abyss">Ntombi</div>
          <div className="font-mono text-[11px] text-core">live intake · she books the call</div>
        </div>
      </div>

      {/* transcript */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
        {messages.map((m, i) => (
          <Bubble key={i} from={m.from} text={m.text} />
        ))}
        {thinking && <Typing />}

        {booked && (
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-lg bg-core px-4 py-3 text-sm font-semibold text-white transition hover:bg-abyss"
          >
            Open the booking →
          </a>
        )}
      </div>

      {/* quick replies + input */}
      <div className="border-t border-mist/70 px-5 py-4">
        {replies.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {replies.map((r) => (
              <button
                key={r.value}
                onClick={() => handle(r.value, r.label)}
                className="rounded-full border border-core/40 bg-mist/40 px-3.5 py-1.5 text-sm text-abyss transition hover:border-core hover:bg-mist"
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type it in your own words…"
            aria-label="Message Ntombi"
            className="flex-1 rounded-lg border border-mist bg-white px-3.5 py-2.5 text-sm text-inkblack outline-none placeholder:text-abyss/40 focus:border-core focus:ring-2 focus:ring-core/30"
          />
          <button
            type="submit"
            disabled={thinking || !input.trim()}
            className="rounded-lg bg-abyss px-4 py-2.5 text-sm font-semibold text-white transition enabled:hover:bg-core disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

function Bubble({ from, text }: Msg) {
  const mine = from === "you";
  return (
    <div className={mine ? "flex justify-end" : "flex justify-start"}>
      <div
        className={
          mine
            ? "max-w-[82%] rounded-2xl rounded-br-sm bg-abyss px-4 py-2.5 text-sm text-white"
            : "max-w-[82%] rounded-2xl rounded-bl-sm bg-mist/50 px-4 py-2.5 text-sm text-inkblack"
        }
      >
        {text}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-mist/50 px-4 py-3">
        <Dot delay="0ms" />
        <Dot delay="150ms" />
        <Dot delay="300ms" />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="h-1.5 w-1.5 animate-bounce rounded-full bg-core"
      style={{ animationDelay: delay, animationDuration: "1s" }}
    />
  );
}
