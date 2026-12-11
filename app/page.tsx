import { Suspense } from "react";
import Link from "next/link";
import { supabase, type ThreadCard } from "@/lib/supabase";
import { SECTIONS, SECTION_IDS } from "@/lib/sections";
import { SearchIcon, SectionIcon } from "@/components/Icons";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";

async function Recent() {
  const { data } = await supabase
    .from("thread_cards")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(6);
  const threads = (data ?? []) as ThreadCard[];
  if (!threads.length) return <p className="empty">Nothing here yet. Ask the first question.</p>;
  return <ThreadList threads={threads} showSection />;
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
        <h1>
          You were lost.
          <br />
          Not anymore.
        </h1>
          <p>Ask people who just did it. Get a checklist that works.</p>
        </div>
        <form action="/search" className="search" role="search">
          <SearchIcon size={20} />
          <label htmlFor="q" className="sr-only">
            What are you trying to do?
          </label>
          <input id="q" name="q" placeholder="What are you trying to do?" autoComplete="off" />
          <button type="submit">Find</button>
        </form>
      </section>

      <div className="section-grid">
        {SECTION_IDS.map((id) => (
          <Link key={id} href={`/s/${id}`} className="section-card">
            <span className="section-icon" style={{ background: SECTIONS[id].tint, color: SECTIONS[id].ink }}>
              <SectionIcon id={id} size={20} />
            </span>
            <strong>{SECTIONS[id].name}</strong>
            <small>{SECTIONS[id].short}</small>
          </Link>
        ))}
      </div>

      <h2 className="h2">Recently asked</h2>
      <Suspense fallback={<ListSkeleton />}>
        <Recent />
      </Suspense>
    </>
  );
}
