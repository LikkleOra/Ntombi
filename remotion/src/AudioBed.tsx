import React from "react";
import { Audio, interpolate, staticFile, useVideoConfig } from "remotion";
import { SONG_FILE, SONG_VOLUME, SONG_START_FRAMES } from "./script";

/**
 * Shared audio for both demos: the real music track ("Soweto") as the bed,
 * trimmed to start at 0:10 and held at 80% with a short fade-in and a ~1.5s
 * fade-out under the end card — plus the demo's own generated SFX layered on
 * top so the pops / whooshes / chimes still land over the music.
 */
export const AudioBed: React.FC<{ sfxFile: string }> = ({ sfxFile }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const fadeOutStart = durationInFrames - Math.round(1.5 * fps);

  // gentle fade-in (~0.4s) and ~1.5s fade-out on both layers
  const fade = (f: number) => {
    const inGain = interpolate(f, [0, 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const outGain = interpolate(f, [fadeOutStart, durationInFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return Math.min(inGain, outGain);
  };

  return (
    <>
      <Audio
        src={staticFile(SONG_FILE)}
        trimBefore={SONG_START_FRAMES}
        volume={(f) => SONG_VOLUME * fade(f)}
      />
      {/* generated SFX sit just over the music */}
      <Audio src={staticFile(sfxFile)} volume={(f) => 1.2 * fade(f)} />
    </>
  );
};
