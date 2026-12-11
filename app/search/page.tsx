import { Suspense } from "react";
import Link from "next/link";
import { supabase, type ThreadCard } from "@/lib/supabase";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";
import { PlusIcon, SearchIcon } from "@/components/Icons";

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
      <form action="/search" className="search" role="search" style={{ marginBottom: 16 }}>
        <SearchIcon size={20} />
        <label htmlFor="q" className="sr-only">Search</label>
        <input id="q" name="q" defaultValue={q} placeholder="What are you trying to do?" autoComplete="off" />
        <button type="submit">Find</button>
      </form>
      {q && <p className="meta" style={{ marginBottom: 10 }}>{threads.length ? `Found ${threads.length} for “${q}”` : `Nothing found for “${q}” yet`}</p>}
      {threads.length > 0 && <ThreadList threads={threads} showSection />}
      <div style={{ marginTop: 14 }}>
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
        <h1>Search</h1>
      </div>
      <Suspense fallback={<ListSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}
