import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";
import { BOOKED_BANNER_FRAME, SALON } from "../script";

/**
 * The pay-off: a booking-confirmed card lands in the transcript, the
 * same hot-pink action block from the live chat — except here it reads
 * as DONE. This is the "she books the call" promise, delivered.
 */
export const BookedBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - BOOKED_BANNER_FRAME;
  if (local < 0) return null;

  const enter = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.7 },
  });
  const y = interpolate(enter, [0, 1], [30, 0]);
  const scale = interpolate(enter, [0, 1], [0.9, 1]);
  const opacity = interpolate(local, [0, 6], [0, 1], { extrapolateRight: "clamp" });

  // check-mark draw
  const check = interpolate(local, [6, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          background: COLORS.pink,
          padding: "30px 40px",
          borderRadius: 4,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.18)",
            display: "grid",
            placeItems: "center",
          }}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 12.5l5 5L20 6.5"
              stroke="#fff"
              strokeWidth={3.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={30}
              strokeDashoffset={30 - 30 * check}
            />
          </svg>
        </div>
        <div style={{ lineHeight: 1.28 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            Booking confirmed
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 34,
              fontWeight: 700,
              color: "#fff",
              marginTop: 4,
            }}
          >
            Sat · 9:00 AM · {SALON.stylist} · trial included
          </div>
        </div>
      </div>
    </div>
  );
};
