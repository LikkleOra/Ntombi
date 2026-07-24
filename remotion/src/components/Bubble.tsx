import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

/**
 * A single chat bubble. Springs up + fades in on `appearFrame`,
 * mirroring the pop of the real NtombiChat bubbles. Ntombi sits left
 * on the site's dark bubble; the client sits right on royal blue.
 */
export const Bubble: React.FC<{
  from: "ntombi" | "client";
  text: string;
  appearFrame: number;
}> = ({ from, text, appearFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mine = from === "client";

  const local = frame - appearFrame;
  const enter = spring({
    frame: local,
    fps,
    config: { damping: 200, stiffness: 180, mass: 0.6 },
  });
  const opacity = interpolate(local, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enter, [0, 1], [26, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: mine ? "flex-end" : "flex-start",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      <div
        style={{
          maxWidth: "80%",
          background: mine ? COLORS.blue : COLORS.edge,
          color: mine ? "#ffffff" : COLORS.cloud,
          fontFamily: FONTS.sans,
          fontSize: 40,
          lineHeight: 1.34,
          padding: "26px 32px",
          borderRadius: 4,
          fontWeight: 500,
          letterSpacing: "-0.01em",
        }}
      >
        {text}
      </div>
    </div>
  );
};
