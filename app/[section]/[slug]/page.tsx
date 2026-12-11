import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabase, type Answer, type Point, type ThreadCard } from "@/lib/supabase";
import Footer from "@/components/Footer";
import { isSection } from "@/lib/sections";
import ListSkeleton from "@/components/Skeleton";
import ThreadView from "./ThreadView";


async function Thread({ params }: { params: Promise<{ section: string; slug: string }> }) {
  const { section, slug } = await params;
  if (!isSection(section) || !/^[a-z0-9-]{1,80}$/.test(slug)) notFound();
  const { data: thread } = await supabase.from("thread_cards").select("*").eq("section", section).eq("slug", slug).maybeSingle();
  if (!thread) notFound();
  const id = thread.id as string;

  const [{ data: points }, { data: answers }] = await Promise.all([
    supabase.from("point_counts").select("*").eq("thread_id", id),
    supabase.from("answers").select("*").eq("thread_id", id).order("upvotes", { ascending: false }).order("created_at", { ascending: true }),
  ]);
  const t = thread as ThreadCard;

  const answerIds = (answers ?? []).map((a) => a.id);
  const { data: links } = answerIds.length
    ? await supabase.from("answer_points").select("answer_id, point_id").in("answer_id", answerIds)
    : { data: [] as { answer_id: string; point_id: string }[] };

  const byAnswer = new Map<string, string[]>();
  for (const l of links ?? []) byAnswer.set(l.answer_id, [...(byAnswer.get(l.answer_id) ?? []), l.point_id]);

  const sortedPoints = ((points ?? []) as Point[]).sort(
    (a, b) => b.mentions - a.mentions || a.created_at.localeCompare(b.created_at)
  );
  const fullAnswers: Answer[] = (answers ?? []).map((a) => ({ ...a, pointIds: byAnswer.get(a.id) ?? [] }));

  return (
    <>
      <ThreadView thread={t} points={sortedPoints} answers={fullAnswers} />
      <div className="wrap">
        <Footer />
      </div>
    </>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ section: string; slug: string }> }): Promise<Metadata> {
  const { section, slug } = await params;
  if (!isSection(section)) return {};
  const { data } = await supabase.from("threads").select("title, location, source_name").eq("section", section).eq("slug", slug).maybeSingle();
  if (!data) return { title: "Not found · 404 Found" };
  const description = `Step-by-step checklist: ${data.title} (${data.location}).${data.source_name ? ` Based on ${data.source_name} guidance and people who just did it.` : " Built from people who just did it."}`;
  return {
    title: `${data.title} · 404 Found`,
    description,
    alternates: { canonical: `/${section}/${slug}` },
    openGraph: { title: data.title, description, url: `/${section}/${slug}` },
  };
}

export default function ThreadPage({ params }: { params: Promise<{ section: string; slug: string }> }) {
  return (
    <Suspense fallback={<div className="wrap" style={{ paddingTop: 24 }}><ListSkeleton rows={4} /></div>}>
      <Thread params={params} />
    </Suspense>
  );
}
