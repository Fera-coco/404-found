import { Suspense } from "react";
import Link from "next/link";
import { supabase, type ThreadCard } from "@/lib/supabase";
import { SECTIONS, SECTION_IDS } from "@/lib/sections";
import { ArrowIcon, SectionIcon } from "@/components/Icons";
import { AddressSearch, Terminal } from "@/components/Hero";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";

async function getRecent() {
  const { data } = await supabase.from("thread_cards").select("*").order("created_at", { ascending: false }).limit(12);
  return (data ?? []) as ThreadCard[];
}

async function Ticker() {
  const threads = await getRecent();
  if (!threads.length) return null;
  const items = [...threads, ...threads];
  return (
    <div className="ticker" aria-label="Latest questions">
      <div className="ticker-track">
        {items.map((t, i) => (
          <Link key={`${t.id}-${i}`} href={`/q/${t.id}`} tabIndex={i >= threads.length ? -1 : undefined} aria-hidden={i >= threads.length || undefined}>
            {t.answer_count > 0 ? <span className="tk tk-found">200 FOUND</span> : <span className="tk tk-look">404 LOOKING</span>}
            {t.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

async function Recent() {
  const threads = (await getRecent()).slice(0, 6);
  if (!threads.length)
    return (
      <div className="empty">
        <div className="code">4<span>0</span>4</div>
        <strong>No questions found. Yet.</strong>
        Ask the first one.
      </div>
    );
  return <ThreadList threads={threads} showSection />;
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1 className="sr-only">404 Found. You were lost. Not anymore.</h1>
          <div className="big-code" aria-hidden="true">
            4<span className="zero">0</span>4
          </div>
          <div className="status-line" aria-hidden="true">
            <span className="not">NOT</span>
            <span className="stamp">FOUND</span>
          </div>
          <p className="hero-sub">You were lost. Not anymore.</p>
          <p className="hero-p">Ask people who just did it. Get a checklist that actually works, for papers, prices, code and creative stuff.</p>
          <AddressSearch />
        </div>
        <Terminal />
      </section>

      <Suspense fallback={null}>
        <Ticker />
      </Suspense>

      <h2 className="h2">
        Pick your problem <span className="mono">{"// 4 routes, all of them 200"}</span>
      </h2>
      <div className="section-grid">
        {SECTION_IDS.map((id) => (
          <Link key={id} href={`/s/${id}`} className="section-card">
            <span className="arrow"><ArrowIcon size={18} /></span>
            <span className="section-icon" style={{ background: SECTIONS[id].tint, color: SECTIONS[id].ink }}>
              <SectionIcon id={id} size={20} />
            </span>
            <strong>{SECTIONS[id].name}</strong>
            <small>{SECTIONS[id].short}</small>
            <span className="path">/{id}</span>
          </Link>
        ))}
      </div>

      <h2 className="h2">
        Recently lost <span className="mono">{"// tap one to see what was found"}</span>
      </h2>
      <Suspense fallback={<ListSkeleton />}>
        <Recent />
      </Suspense>
    </>
  );
}
