import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";
import { END_CARD_FROM_FRAME } from "../script";

/**
 * The sign-off. Chat wipes away to the site's cream surface; the
 * Newsreader headline states the promise, and the Veloris wordmark
 * closes it. Royal blue + hot pink — both brand accents in one frame.
 */
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - END_CARD_FROM_FRAME;
  if (local < 0) return null;

  // cream surface wipes up over the chat
  const wipe = spring({ frame: local, fps, config: { damping: 200, mass: 0.9 } });
  const translateY = interpolate(wipe, [0, 1], [100, 0]);

  const headline = spring({
    frame: local - 8,
    fps,
    config: { damping: 200 },
  });
  const sub = interpolate(local, [24, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mark = interpolate(local, [40, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: COLORS.paper,
        transform: `translateY(${translateY}%)`,
        padding: 96,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* hairline top rule + kicker */}
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 26,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: COLORS.blue,
          opacity: interpolate(local, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Meet Ntombi
      </div>

      <h1
        style={{
          fontFamily: FONTS.serif,
          fontSize: 118,
          lineHeight: 1.02,
          color: COLORS.ink,
          fontWeight: 500,
          margin: "34px 0 0",
          letterSpacing: "-0.02em",
          opacity: headline,
          transform: `translateY(${interpolate(headline, [0, 1], [24, 0])}px)`,
        }}
      >
        The receptionist who never{" "}
        <span style={{ fontStyle: "italic", color: COLORS.blue }}>
          clocks out
        </span>
        .
      </h1>

      <p
        style={{
          fontFamily: FONTS.sans,
          fontSize: 44,
          lineHeight: 1.34,
          color: COLORS.ink,
          margin: "40px 0 0",
          maxWidth: "88%",
          opacity: sub,
          transform: `translateY(${interpolate(sub, [0, 1], [18, 0])}px)`,
        }}
      >
        She answers every message, guides the client, and{" "}
        <span
          style={{
            background: COLORS.pink,
            color: "#fff",
            padding: "2px 14px",
            borderRadius: 3,
          }}
        >
          books the chair
        </span>{" "}
        — while you sleep.
      </p>

      {/* Veloris wordmark */}
      <div
        style={{
          marginTop: 96,
          display: "flex",
          alignItems: "center",
          gap: 22,
          opacity: mark,
          transform: `translateY(${interpolate(mark, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 20,
            height: 20,
            background: COLORS.blue,
            borderRadius: "50%",
          }}
        />
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 40,
            fontWeight: 800,
            color: COLORS.ink,
            letterSpacing: "-0.02em",
          }}
        >
          Veloris
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 26,
            color: COLORS.ink,
            opacity: 0.55,
          }}
        >
          / veloris.ai
        </span>
      </div>
    </AbsoluteFill>
  );
};
