/* ============================================================
   The five things Veloris does — written symptom-first (the owner's
   problem), with the capability named quietly beneath. Ntombi routes
   an intake to one of these `id`s. Order = how they're shown.
   ============================================================ */

export type ServiceId =
  | "agents"
  | "automation"
  | "websites"
  | "content"
  | "marketing";

export type Service = {
  id: ServiceId;
  label: string; // quiet capability name
  symptom: string; // the owner's own words
  build: string; // what we build
};

export const SERVICES: Service[] = [
  {
    id: "agents",
    label: "AI agents & chatbots",
    symptom: "“The phone rings when I can't answer, and those callers phone the next name on Google.”",
    build: "Ntombi, or an agent like her — answers, qualifies, books, and hands the tricky parts to you.",
  },
  {
    id: "automation",
    label: "Automation",
    symptom: "“The same admin eats my evenings — quotes, invoices, follow-ups, over and over.”",
    build: "The system that makes the repeat work disappear so you stop doing it by hand.",
  },
  {
    id: "websites",
    label: "Websites",
    symptom: "“My site looks like 2015. People land, don't trust it, and leave.”",
    build: "A fast, clear site engineered to make the call happen — built to convert, not to win awards.",
  },
  {
    id: "content",
    label: "Content & video",
    symptom: "“I've got nothing good to post — no photos, no video, nothing that looks like me.”",
    build: "Video and photography that makes you look as real as you already are.",
  },
  {
    id: "marketing",
    label: "Social & digital marketing",
    symptom: "“I know I should be posting. I don't. And when I do, it's rushed and it shows.”",
    build: "We run it — planned, shot, scheduled — so it just happens without you.",
  },
];

export const SERVICE_BY_ID = Object.fromEntries(
  SERVICES.map((s) => [s.id, s]),
) as Record<ServiceId, Service>;
