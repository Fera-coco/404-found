import type { SectionId } from "./supabase";

export const SECTIONS: Record<
  SectionId,
  { name: string; short: string; blurb: string; askHint: string; tint: string; ink: string }
> = {
  papers: {
    name: "Papers",
    short: "IDs, passports, registrations",
    blurb: "IDs, passports and registrations. What to bring and where to go.",
    askHint: "e.g. Get my NIN, renew my passport, register a business",
    tint: "#E0E7FF",
    ink: "#3730A3",
  },
  fares: {
    name: "Fares",
    short: "What things cost right now",
    blurb: "What things cost right now, from people who just paid.",
    askHint: "e.g. Keke fare from Ikeja to Ojota, price of a bag of rice",
    tint: "#D1FAE5",
    ink: "#065F46",
  },
  dev: {
    name: "Dev",
    short: "Stuck on an error? Ask real devs",
    blurb: "Stuck on an error? Ask developers who already fixed it.",
    askHint: "e.g. My React app shows 404 when I refresh",
    tint: "#FFEDD5",
    ink: "#9A3412",
  },
  create: {
    name: "Create",
    short: "“What is this called?” for video and design",
    blurb: "Can’t remember what something is called? Ask here.",
    askHint: "e.g. What is the shot where the camera circles someone?",
    tint: "#FCE7F3",
    ink: "#9D174D",
  },
};

export const SECTION_IDS = Object.keys(SECTIONS) as SectionId[];

export function isSection(s: string): s is SectionId {
  return s in SECTIONS;
}

export function timeAgo(iso: string | null): string {
  if (!iso) return "not yet";
  const s = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return d === 1 ? "yesterday" : `${d} days ago`;
  const w = Math.floor(d / 7);
  if (w < 5) return w === 1 ? "1 week ago" : `${w} weeks ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
