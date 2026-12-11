import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, type Answer, type Point, type ThreadCard } from "@/lib/supabase";
import { SECTIONS } from "@/lib/sections";
import { BackIcon } from "@/components/Icons";
import ListSkeleton from "@/components/Skeleton";
import ThreadView from "./ThreadView";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function Thread({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const [{ data: thread }, { data: points }, { data: answers }] = await Promise.all([
    supabase.from("thread_cards").select("*").eq("id", id).maybeSingle(),
    supabase.from("point_counts").select("*").eq("thread_id", id),
    supabase.from("answers").select("*").eq("thread_id", id).order("upvotes", { ascending: false }).order("created_at", { ascending: true }),
  ]);
  if (!thread) notFound();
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
    <div className="narrow">
      <Link href={`/s/${t.section}`} className="back">
        <BackIcon size={20} /> {SECTIONS[t.section].name}
      </Link>
      <ThreadView thread={t} points={sortedPoints} answers={fullAnswers} />
    </div>
  );
}

export default function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ListSkeleton rows={4} />}>
      <Thread params={params} />
    </Suspense>
  );
}
