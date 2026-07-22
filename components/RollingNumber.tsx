"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Odometer-style rolling counter (the HydraDB "we ship" move).
 * Each digit is a vertical 0–9 strip that slides to its target on scroll.
 * Reduced motion / no-IO -> shows the final value immediately.
 */
export function RollingNumber({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setLive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setLive(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const digits = String(Math.max(0, Math.round(value))).split("");

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline font-mono tabular-nums ${className}`}
      aria-label={`${prefix}${value}${suffix}`}
    >
      {prefix && <span aria-hidden>{prefix}</span>}
      {digits.map((d, i) => (
        <Digit key={i} target={Number(d)} live={live} index={i} />
      ))}
      {suffix && <span aria-hidden>{suffix}</span>}
    </span>
  );
}

function Digit({ target, live, index }: { target: number; live: boolean; index: number }) {
  // Height of one glyph line, in em, so the strip scales with font-size.
  const LINE = 1.15;
  const offset = live ? target : 0;
  return (
    <span
      aria-hidden
      className="relative inline-block overflow-hidden"
      style={{ height: `${LINE}em`, width: "0.62em" }}
    >
      <span
        className="absolute left-0 top-0 flex flex-col items-center"
        style={{
          transform: `translateY(-${offset * LINE}em)`,
          transition: "transform 1.1s cubic-bezier(.16,1,.3,1)",
          transitionDelay: `${index * 90}ms`,
        }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} style={{ height: `${LINE}em`, lineHeight: `${LINE}em` }}>
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}
