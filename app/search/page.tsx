import { Suspense } from "react";
import Link from "next/link";
import { supabase, type ThreadCard } from "@/lib/supabase";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";
import { PlusIcon } from "@/components/Icons";
import { AddressSearch } from "@/components/Hero";

async function Results({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 100);
  const words = q.split(/\s+/).map((w) => w.replace(/[%_,()*\\]/g, "")).filter((w) => w.length > 1).slice(0, 6);

  let threads: ThreadCard[] = [];
  if (words.length) {
    const ors = words.map((w) => `title.ilike.%${w}%,location.ilike.%${w}%`).join(",");
    const { data } = await supabase.from("thread_cards").select("*").or(ors).order("answer_count", { ascending: false }).limit(30);
    threads = (data ?? []) as ThreadCard[];
  }

  return (
    <>
      <AddressSearch defaultValue={q} autoType={false} />
      <div style={{ height: 20 }} />
      {q && threads.length > 0 && (
        <p className="searching">
          <span className="code-badge found">200</span> found {threads.length} for &ldquo;{q}&rdquo;
        </p>
      )}
      {q && threads.length === 0 && (
        <div className="empty">
          <div className="code">4<span>0</span>4</div>
          <strong>Nobody has asked &ldquo;{q}&rdquo; yet</strong>
          Ask it, and the people who know will answer.
        </div>
      )}
      {threads.length > 0 && <ThreadList threads={threads} showSection />}
      <div style={{ marginTop: 18 }}>
        <Link href={`/ask${q ? `?q=${encodeURIComponent(q)}` : ""}`} className="btn btn-ghost">
          <PlusIcon size={18} /> {threads.length ? "Not it? Ask your own question" : "Ask it and let people answer"}
        </Link>
      </div>
    </>
  );
}

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <>
      <div className="page-head">
        <span className="crumb">
          <Link href="/">404found</Link>/search
        </span>
        <h1>Search</h1>
        <p>Someone has probably been lost here before you.</p>
      </div>
      <Suspense fallback={<ListSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}
