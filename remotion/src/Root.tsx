import React from "react";
import { Composition } from "remotion";
import { loadFont as loadHanken } from "@remotion/google-fonts/HankenGrotesk";
import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadSpaceMono } from "@remotion/google-fonts/SpaceMono";
import { loadFont as loadEmoji } from "@remotion/google-fonts/NotoColorEmoji";
import { NtombiWeddingDemo } from "./NtombiWeddingDemo";
import { VelorisAgencyDemo } from "./VelorisAgencyDemo";
import { WIDTH, HEIGHT, FPS, DURATION_FRAMES } from "./theme";

// Same three families the live site loads, so the clip is pixel-faithful.
// Only the weights/subsets we actually use — keeps the render's font
// fetches light and deterministic.
loadHanken("normal", { weights: ["500", "700", "800"], subsets: ["latin"] });
loadNewsreader("normal", { weights: ["400", "500"], subsets: ["latin"] });
loadNewsreader("italic", { weights: ["500"], subsets: ["latin"] });
loadSpaceMono("normal", { weights: ["400", "700"], subsets: ["latin"] });
// Color emoji — without this, headless Chromium falls back to monochrome
// outline glyphs for older emoji (😩 😏 😂 😌). Forces them all to color.
loadEmoji();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NtombiWeddingDemo"
        component={NtombiWeddingDemo}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VelorisAgencyDemo"
        component={VelorisAgencyDemo}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
