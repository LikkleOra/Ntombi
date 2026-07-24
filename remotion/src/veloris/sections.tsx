import React from "react";
import { interpolate, spring } from "remotion";
import { COLORS, FONTS, HEIGHT, FPS } from "../theme";
import { SERVICES, CLIENTS, TIERS, BENCH } from "./content";

/* ------------------------------------------------------------------
   Each section is one full 9:16 screen. It receives the global `frame`
   and its own `from` (the frame it parks in view); internal reveals are
   timed off `local = frame - from`. Palette + fonts are the live site's.
   ------------------------------------------------------------------ */

type SectionProps = { frame: number; from: number };

const Shell: React.FC<
  React.PropsWithChildren<{ bg: string; pad?: number }>
> = ({ bg, pad = 90, children }) => (
  <div
    style={{
      width: "100%",
      height: HEIGHT,
      background: bg,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

// staggered reveal helper — pure (no hooks) so it's safe inside .map()
const reveal = (local: number, at: number) => {
  const s = spring({ frame: local - at, fps: FPS, config: { damping: 200, mass: 0.7 } });
  const opacity = interpolate(local - at, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity, y: interpolate(s, [0, 1], [26, 0]) };
};

const Kicker: React.FC<{ color: string; children: React.ReactNode }> = ({
  color,
  children,
}) => (
  <div
    style={{
      fontFamily: FONTS.mono,
      fontSize: 26,
      letterSpacing: "0.06em",
      color,
      marginBottom: 26,
    }}
  >
    {children}
  </div>
);

/* ---------------- 01 · HERO — the problem ---------------- */
export const HeroSection: React.FC<SectionProps> = ({ frame, from }) => {
  const local = frame - from;
  const mark = reveal(local, 0);
  const l1 = reveal(local, 8);
  const l2 = reveal(local, 16);
  const bar = interpolate(local - 26, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bullets = [
    "Answers every call & WhatsApp, 24/7 — three at a time.",
    "Books jobs, screens time-wasters, escalates the real ones.",
    "The calls you miss? They ring the next name on Google.",
  ];
  return (
    <Shell bg={COLORS.paper}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 64,
          opacity: mark.opacity,
        }}
      >
        <span style={{ width: 30, height: 30, background: COLORS.ink }} />
        <span
          style={{ fontFamily: FONTS.mono, fontSize: 40, fontWeight: 700, color: COLORS.ink }}
        >
          Veloris
        </span>
      </div>

      <Kicker color={COLORS.slate}>
        01 — THE PROBLEM <span style={{ color: COLORS.blue }}>// you are the answering machine</span>
      </Kicker>

      <h1
        style={{
          fontFamily: FONTS.mono,
          fontSize: 74,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: COLORS.ink,
          margin: 0,
          opacity: l1.opacity,
          transform: `translateY(${l1.y}px)`,
        }}
      >
        You hired someone to answer the phone.
      </h1>
      <h1
        style={{
          fontFamily: FONTS.mono,
          fontSize: 74,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: COLORS.blue,
          margin: "18px 0 0",
          opacity: l2.opacity,
          transform: `translateY(${l2.y}px)`,
        }}
      >
        You&rsquo;re still answering the phone.
      </h1>

      <div
        style={{
          height: 4,
          width: `${bar * 100}%`,
          background: COLORS.blue,
          margin: "48px 0",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {bullets.map((b, i) => {
          const r = reveal(local, 44 + i * 8);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 18,
                fontFamily: FONTS.sans,
                fontSize: 34,
                lineHeight: 1.3,
                color: COLORS.stone,
                opacity: r.opacity,
                transform: `translateY(${r.y}px)`,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, color: COLORS.blue }}>&rarr;</span>
              {b}
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---------------- 02 · BENCHMARK ---------------- */
export const BenchSection: React.FC<SectionProps> = ({ frame, from }) => {
  const local = frame - from;
  return (
    <Shell bg={COLORS.night}>
      <Kicker color={COLORS.pink}>BY THE NUMBERS</Kicker>
      <div style={{ display: "flex", flexDirection: "column", gap: 2, background: COLORS.edge2, border: `2px solid ${COLORS.edge2}` }}>
        {BENCH.map((b, i) => {
          const r = reveal(local, i * 14);
          return (
            <div
              key={i}
              style={{
                background: COLORS.night,
                padding: "56px 48px",
                opacity: r.opacity,
                transform: `translateY(${r.y}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 120,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: b.accent === "pink" ? COLORS.pink : "#fff",
                }}
              >
                {b.n}
              </div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 34, color: COLORS.mute, marginTop: 18 }}>
                {b.label}
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---------------- 03 · SERVICES ---------------- */
export const ServicesSection: React.FC<SectionProps> = ({ frame, from }) => {
  const local = frame - from;
  return (
    <Shell bg={COLORS.paper}>
      <Kicker color={COLORS.blue}>WHAT VELORIS DOES</Kicker>
      <h2
        style={{
          fontFamily: FONTS.serif,
          fontSize: 64,
          letterSpacing: "-0.02em",
          color: COLORS.ink,
          margin: "0 0 48px",
        }}
      >
        Five things off your plate.
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {SERVICES.map((s, i) => {
          const r = reveal(local, 20 + i * 34);
          const last = i === SERVICES.length - 1;
          return (
            <div
              key={s.n}
              style={{
                display: "flex",
                gap: 28,
                alignItems: "baseline",
                padding: "30px 0",
                borderBottom: last ? "none" : `1px solid ${COLORS.line}`,
                opacity: r.opacity,
                transform: `translateY(${r.y}px)`,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 28, color: COLORS.blue, minWidth: 56 }}>
                {s.n}
              </span>
              <div>
                <div style={{ fontFamily: FONTS.serif, fontSize: 46, color: COLORS.ink, lineHeight: 1.1 }}>
                  {s.label}
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 30, color: COLORS.stone, marginTop: 8 }}>
                  {s.build}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---------------- 04 · CLIENTS ---------------- */
export const ClientsSection: React.FC<SectionProps> = ({ frame, from }) => {
  const local = frame - from;
  return (
    <Shell bg={COLORS.night}>
      <Kicker color={COLORS.slate}>WHO SHE ANSWERS FOR</Kicker>
      <h2
        style={{
          fontFamily: FONTS.serif,
          fontSize: 60,
          letterSpacing: "-0.02em",
          color: "#fff",
          margin: "0 0 44px",
          lineHeight: 1.08,
        }}
      >
        Three real businesses.
        <br />
        One receptionist between them.
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {CLIENTS.map((c, i) => {
          const r = reveal(local, 16 + i * 20);
          return (
            <div
              key={c.name}
              style={{
                border: `1px solid ${COLORS.edge2}`,
                background: COLORS.raised,
                padding: "36px 40px",
                opacity: r.opacity,
                transform: `translateY(${r.y}px)`,
              }}
            >
              <div style={{ fontFamily: FONTS.serif, fontSize: 52, color: "#fff", lineHeight: 1 }}>
                {c.name}
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: COLORS.sky, margin: "10px 0 14px" }}>
                {c.tag}
              </div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 32, color: COLORS.mute }}>{c.line}</div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---------------- 05 · PRICING ---------------- */
export const PricingSection: React.FC<SectionProps> = ({ frame, from }) => {
  const local = frame - from;
  return (
    <Shell bg={COLORS.paper}>
      <Kicker color={COLORS.blue}>PRICING — IN RANDS</Kicker>
      <h2
        style={{
          fontFamily: FONTS.serif,
          fontSize: 64,
          letterSpacing: "-0.02em",
          color: COLORS.ink,
          margin: "0 0 12px",
        }}
      >
        No &ldquo;contact sales&rdquo;.
      </h2>
      <div style={{ fontFamily: FONTS.sans, fontSize: 30, color: COLORS.slate, marginBottom: 44 }}>
        No contracts. Cancel any month.
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {TIERS.map((t, i) => {
          const r = reveal(local, 14 + i * 18);
          return (
            <div
              key={t.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: COLORS.card,
                border: t.featured ? `3px solid ${COLORS.blue}` : `1px solid ${COLORS.line}`,
                padding: "40px 44px",
                opacity: r.opacity,
                transform: `translateY(${r.y}px)`,
                position: "relative",
              }}
            >
              {t.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: -20,
                    left: 40,
                    background: COLORS.blue,
                    color: "#fff",
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    padding: "6px 16px",
                  }}
                >
                  Most popular
                </div>
              )}
              <div style={{ fontFamily: FONTS.mono, fontSize: 30, color: COLORS.blue, textTransform: "uppercase" }}>
                {t.name}
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 66, fontWeight: 700, color: COLORS.ink, lineHeight: 1 }}>
                {t.price}
                <span style={{ fontSize: 26, color: COLORS.slate, fontWeight: 400 }}> /mo</span>
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ---------------- 06 · CTA end card ---------------- */
export const CtaSection: React.FC<SectionProps> = ({ frame, from }) => {
  const local = frame - from;
  const head = reveal(local, 6);
  const sub = reveal(local, 20);
  const chip = reveal(local, 32);
  const mark = reveal(local, 44);
  return (
    <Shell bg={COLORS.paper}>
      <Kicker color={COLORS.blue}>MEET VELORIS</Kicker>
      <h1
        style={{
          fontFamily: FONTS.serif,
          fontSize: 108,
          lineHeight: 1.02,
          letterSpacing: "-0.02em",
          color: COLORS.ink,
          fontWeight: 500,
          margin: 0,
          opacity: head.opacity,
          transform: `translateY(${head.y}px)`,
        }}
      >
        The receptionist who never{" "}
        <span style={{ fontStyle: "italic", color: COLORS.blue }}>clocks out</span>.
      </h1>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 38,
          color: COLORS.stone,
          margin: "40px 0 0",
          opacity: sub.opacity,
          transform: `translateY(${sub.y}px)`,
        }}
      >
        Agents · automation · websites · content · marketing.
      </div>
      <div
        style={{
          marginTop: 56,
          opacity: chip.opacity,
          transform: `translateY(${chip.y}px)`,
        }}
      >
        <span
          style={{
            display: "inline-block",
            background: COLORS.pink,
            color: "#fff",
            fontFamily: FONTS.mono,
            fontSize: 34,
            fontWeight: 700,
            padding: "22px 34px",
          }}
        >
          Ask her yourself &rarr; veloris.ai
        </span>
      </div>
      <div
        style={{
          marginTop: 88,
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: mark.opacity,
          transform: `translateY(${mark.y}px)`,
        }}
      >
        <span style={{ width: 22, height: 22, background: COLORS.blue, borderRadius: "50%" }} />
        <span style={{ fontFamily: FONTS.sans, fontSize: 42, fontWeight: 800, color: COLORS.ink }}>
          Veloris
        </span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 26, color: COLORS.ink, opacity: 0.5 }}>
          / veloris.ai
        </span>
      </div>
    </Shell>
  );
};
