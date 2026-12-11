import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { supabase } from "@/lib/supabase";
import { SECTION_IDS } from "@/lib/sections";

const BASE = "https://404-found-dusky.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const { data } = await supabase.from("threads").select("section, slug, created_at, last_confirmed_at, checked_at");
  return [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    ...SECTION_IDS.map((id) => ({ url: `${BASE}/${id}`, changeFrequency: "daily" as const, priority: 0.8 })),
    ...(data ?? []).map((t) => ({
      url: `${BASE}/${t.section}/${t.slug}`,
      lastModified: t.last_confirmed_at ?? t.checked_at ?? t.created_at,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
