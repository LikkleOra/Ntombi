import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

/**
 * Ntombi's three bouncing pink dots — the "she's typing" tell from
 * the live chat. Shown between `from` and `until`, then the bubble
 * replaces it. Each dot bounces on a staggered 1s loop.
 */
export const Typing: React.FC<{ from: number; until: number }> = ({
  from,
  until,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= until) return null;

  const appear = interpolate(frame - from, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ display: "flex", justifyContent: "flex-start", opacity: appear }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: COLORS.edge,
          padding: "30px 34px",
          borderRadius: 4,
        }}
      >
        {[0, 1, 2].map((i) => (
          <Dot key={i} index={i} frame={frame} />
        ))}
      </div>
    </div>
  );
};

const Dot: React.FC<{ index: number; frame: number }> = ({ index, frame }) => {
  // 1s loop (30 frames) with a ~4.5-frame stagger per dot, like the CSS delay.
  const t = ((frame - index * 4.5) % 30) / 30;
  const bounce = Math.sin(t * Math.PI * 2);
  const y = interpolate(bounce, [-1, 1], [4, -10]);
  return (
    <span
      style={{
        width: 16,
        height: 16,
        borderRadius: "50%",
        background: COLORS.pink,
        display: "block",
        transform: `translateY(${y}px)`,
      }}
    />
  );
};
