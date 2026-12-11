import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, type ThreadCard } from "@/lib/supabase";
import { SECTIONS, SECTION_IDS, isSection } from "@/lib/sections";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";
import Footer from "@/components/Footer";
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
        <div className="code">404</div>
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
      <section className="band">
        <div className="band-inner">
          <span className="crumb">
            <Link href="/">404found</Link>/{section}
          </span>
          <h1 className="band-title">{s.name}</h1>
          <p className="band-sub">{s.blurb}</p>
        </div>
      </section>
      <div className="wrap" style={{ paddingTop: 24 }}>
        <Suspense fallback={<ListSkeleton />}>
          <Threads section={section} />
        </Suspense>
        <div style={{ marginTop: 18, maxWidth: 420 }}>
          <Link href={`/ask?section=${section}`} className="btn btn-ghost">
            <PlusIcon size={18} /> Lost something here? Ask
          </Link>
        </div>
        <Footer />
      </div>
    </>
  );
}
