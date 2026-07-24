import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";
import { SALON } from "../script";

/**
 * The chat header from NtombiChat.tsx: pink "N" avatar, her name, and
 * the green online status — here we say she's answering for the salon.
 * Slides down in the cold-open, avatar giving a soft "online" pulse.
 */
export const ChatHeader: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({ frame, fps, config: { damping: 200 } });
  const y = interpolate(drop, [0, 1], [-90, 0]);

  // gentle avatar pulse — a living "online" ring
  const pulse = 1 + 0.06 * Math.sin(frame / 9);
  const ringOpacity = interpolate(Math.sin(frame / 9), [-1, 1], [0.15, 0.45]);

  return (
    <div
      style={{
        transform: `translateY(${y}px)`,
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "42px 48px",
        borderBottom: `2px solid ${COLORS.edge2}`,
        background: COLORS.raised,
      }}
    >
      <div style={{ position: "relative", width: 92, height: 92 }}>
        <div
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            border: `4px solid ${COLORS.pink}`,
            opacity: ringOpacity,
            transform: `scale(${pulse})`,
          }}
        />
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: "50%",
            background: COLORS.pink,
            display: "grid",
            placeItems: "center",
            fontFamily: FONTS.serif,
            fontSize: 50,
            color: "#fff",
          }}
        >
          N
        </div>
      </div>

      <div style={{ lineHeight: 1.25 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 42,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Ntombi
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 24,
            color: COLORS.lime,
            marginTop: 4,
          }}
        >
          ● online · answering for {SALON.name}
        </div>
      </div>
    </div>
  );
};
