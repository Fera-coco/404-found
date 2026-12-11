import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, type ThreadCard } from "@/lib/supabase";
import { SECTIONS, SECTION_IDS, isSection } from "@/lib/sections";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";
import { PlusIcon } from "@/components/Icons";

export function generateStaticParams() {
  return SECTION_IDS.map((section) => ({ section }));
}

async function Threads({ section }: { section: string }) {
  const { data } = await supabase
    .from("thread_cards")
    .select("*")
    .eq("section", section)
    .order("created_at", { ascending: false })
    .limit(50);
  const threads = (data ?? []) as ThreadCard[];
  if (!threads.length)
    return (
      <div className="empty">
        <div className="code">4<span>0</span>4</div>
        <strong>Questions not found. Yet.</strong>
        Be the first to ask here.
      </div>
    );
  return <ThreadList threads={threads} />;
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const s = SECTIONS[section];
  return (
    <>
      <div className="page-head">
        <span className="crumb">
          <Link href="/">404found</Link>/{section}
        </span>
        <h1>{s.name}</h1>
        <p>{s.blurb}</p>
      </div>
      <Suspense fallback={<ListSkeleton />}>
        <Threads section={section} />
      </Suspense>
      <div style={{ marginTop: 18 }}>
        <Link href={`/ask?section=${section}`} className="btn btn-ghost">
          <PlusIcon size={18} /> Lost something here? Ask
        </Link>
      </div>
    </>
  );
}
