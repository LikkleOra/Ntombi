import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONTS } from "./theme";
import {
  MESSAGES,
  BOOKED_BANNER_FRAME,
  END_CARD_FROM_FRAME,
  AUDIO_ENABLED,
  MUSIC_FILE,
} from "./script";
import { ChatHeader } from "./components/ChatHeader";
import { Bubble } from "./components/Bubble";
import { Typing } from "./components/Typing";
import { BookedBanner } from "./components/BookedBanner";
import { EndCard } from "./components/EndCard";

/**
 * The whole 30s. Dark chat surface with the pinned Ntombi header; the
 * transcript is bottom-anchored so each new bubble scrolls the stack up
 * exactly like a live conversation. Voiceover (Ntombi's lines) + a music
 * bed layer in when AUDIO_ENABLED is flipped on in script.ts.
 */
export const NtombiWeddingDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const appeared = MESSAGES.filter((m) => frame >= m.appearFrame);
  const typing = MESSAGES.find(
    (m) =>
      m.typingFromFrame != null &&
      frame >= m.typingFromFrame &&
      frame < m.appearFrame,
  );
  const bookedShown = frame >= BOOKED_BANNER_FRAME;

  // whole chat gently recedes as the end card wipes up
  const chatFade = interpolate(
    frame,
    [END_CARD_FROM_FRAME - 6, END_CARD_FROM_FRAME + 10],
    [1, 0.35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ background: COLORS.night }}>
      {/* faint pink glow, top — brand warmth behind the glass */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 60% at 50% -10%, rgba(255,78,147,0.18), transparent 60%)`,
        }}
      />

      <AbsoluteFill style={{ opacity: chatFade }}>
        <StatusBar />
        <ChatHeader />

        {/* transcript — bottom-anchored scroll */}
        <div
          style={{
            position: "absolute",
            top: 250,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 26,
            padding: "0 48px 56px",
          }}
        >
          {appeared.map((m) => (
            <Bubble
              key={m.id}
              from={m.from}
              text={m.text}
              appearFrame={m.appearFrame}
            />
          ))}
          {typing?.typingFromFrame != null && (
            <Typing from={typing.typingFromFrame} until={typing.appearFrame} />
          )}
          {bookedShown && <BookedBanner />}
        </div>
      </AbsoluteFill>

      <EndCard />

      {/* ---------- AUDIO (off until files exist in /public) ---------- */}
      {AUDIO_ENABLED && (
        <>
          <Audio src={staticFile(MUSIC_FILE)} volume={0.28} />
          {MESSAGES.filter((m) => m.voice).map((m) => (
            <Sequence
              key={`vo-${m.id}`}
              from={m.appearFrame}
              durationInFrames={m.voice!.durationInFrames}
            >
              <Audio src={staticFile(m.voice!.file)} volume={1} />
            </Sequence>
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

/** A slim phone status bar for that "real handset" read. */
const StatusBar: React.FC = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "22px 48px 0",
      fontFamily: FONTS.mono,
      fontSize: 26,
      color: COLORS.cloud,
    }}
  >
    <span>9:41</span>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <span style={{ fontSize: 22, color: COLORS.mute }}>WhatsApp Business</span>
      <span style={{ opacity: 0.85, letterSpacing: 2 }}>••••</span>
      {/* drawn battery */}
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 3,
        }}
      >
        <span
          style={{
            width: 40,
            height: 20,
            border: `2px solid ${COLORS.cloud}`,
            borderRadius: 5,
            padding: 3,
            display: "inline-flex",
          }}
        >
          <span
            style={{
              flex: 1,
              background: COLORS.lime,
              borderRadius: 1,
            }}
          />
        </span>
        <span
          style={{
            width: 3,
            height: 8,
            background: COLORS.cloud,
            borderRadius: 2,
          }}
        />
      </span>
    </div>
  </div>
);
