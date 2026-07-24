import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";
import { captionAt, SCROLL_KEYS } from "./content";

/**
 * Ntombi hosts the tour from a docked bar at the bottom: her pink "N"
 * avatar (live "online" pulse) plus one sassy caption per section, and a
 * thin scroll-progress line so you feel the journey down the page.
 * She's the constant — the centerpiece — while the site scrolls behind.
 */
export const NtombiGuide: React.FC = () => {
  const frame = useCurrentFrame();
  const cap = captionAt(frame);
  const local = frame - cap.from;

  // caption swaps with a quick fade + rise
  const capOpacity = interpolate(local, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const capY = interpolate(local, [0, 12], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // progress across the 6 sections (0..1)
  const progress =
    interpolate(frame, SCROLL_KEYS.frames, SCROLL_KEYS.index, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) / 5;

  const pulse = 1 + 0.05 * Math.sin(frame / 8);
  const ring = interpolate(Math.sin(frame / 8), [-1, 1], [0.15, 0.45]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(11,11,12,0.94)",
        borderTop: `2px solid ${COLORS.pink}`,
        padding: "34px 44px 40px",
      }}
    >
      {/* scroll progress */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: COLORS.edge }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", background: COLORS.pink }} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ position: "relative", width: 84, height: 84, flexShrink: 0 }}>
          <div
            style={{
              position: "absolute",
              inset: -6,
              borderRadius: "50%",
              border: `4px solid ${COLORS.pink}`,
              opacity: ring,
              transform: `scale(${pulse})`,
            }}
          />
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: "50%",
              background: COLORS.pink,
              display: "grid",
              placeItems: "center",
              fontFamily: FONTS.serif,
              fontSize: 46,
              color: "#fff",
            }}
          >
            N
          </div>
        </div>

        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              color: COLORS.lime,
              marginBottom: 8,
            }}
          >
            ● Ntombi · your guide
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 36,
              fontWeight: 600,
              lineHeight: 1.25,
              color: COLORS.cloud,
              opacity: capOpacity,
              transform: `translateY(${capY}px)`,
            }}
          >
            {cap.text}
          </div>
        </div>
      </div>
    </div>
  );
};
