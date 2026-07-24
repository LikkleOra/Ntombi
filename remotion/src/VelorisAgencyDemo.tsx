import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, HEIGHT } from "./theme";
import { SECTIONS, SCROLL_KEYS } from "./veloris/content";
import {
  HeroSection,
  BenchSection,
  ServicesSection,
  ClientsSection,
  PricingSection,
  CtaSection,
} from "./veloris/sections";
import { NtombiGuide } from "./veloris/NtombiGuide";
import { AUDIO_ENABLED } from "./script";
import { AudioBed } from "./AudioBed";

// This tour's SFX are timed to the scroll, not chat; the music bed is shared.
const VELORIS_SFX_FILE = "soundtrack-veloris-sfx.mp3";

const SECTION_COMPONENTS = {
  hero: HeroSection,
  bench: BenchSection,
  services: ServicesSection,
  clients: ClientsSection,
  pricing: PricingSection,
  cta: CtaSection,
} as const;

/**
 * The Veloris agency tour: one continuous vertical scroll from the landing
 * hero to the closing CTA, hitting the benchmark strip, the five services,
 * the real clients, and pricing on the way down — with Ntombi hosting from
 * the docked guide. Same palette/fonts/soundtrack as the wedding demo.
 */
export const VelorisAgencyDemo: React.FC = () => {
  const frame = useCurrentFrame();

  // hold-then-glide scroll through the stacked sections
  const idx = interpolate(frame, SCROLL_KEYS.frames, SCROLL_KEYS.index, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = -idx * HEIGHT;

  return (
    <AbsoluteFill style={{ background: COLORS.paper }}>
      {/* the scrolling page */}
      <div style={{ transform: `translateY(${translateY}px)`, willChange: "transform" }}>
        {SECTIONS.map((s) => {
          const Comp = SECTION_COMPONENTS[s.id];
          return (
            <div key={s.id} style={{ height: HEIGHT }}>
              <Comp frame={frame} from={s.from} />
            </div>
          );
        })}
      </div>

      {/* Ntombi hosts from the bottom, always present */}
      <NtombiGuide />

      {AUDIO_ENABLED && <AudioBed sfxFile={VELORIS_SFX_FILE} />}
    </AbsoluteFill>
  );
};
