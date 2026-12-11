import { Suspense } from "react";
import Link from "next/link";
import { supabase, type ThreadCard } from "@/lib/supabase";
import { SECTIONS, SECTION_IDS } from "@/lib/sections";
import { SectionIcon } from "@/components/Icons";
import { AddressSearch } from "@/components/Hero";
import { HeroArt } from "@/components/Art";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";
import Footer from "@/components/Footer";

async function Recent() {
  const { data } = await supabase.from("thread_cards").select("*").order("created_at", { ascending: false }).limit(6);
  const threads = (data ?? []) as ThreadCard[];
  if (!threads.length)
    return (
      <div className="empty">
        <div className="code">404</div>
        <strong>No questions found. Yet.</strong>
        Ask the first one.
      </div>
    );
  return <ThreadList threads={threads} />;
}

export default function Home() {
  return (
    <>
      <section className="band">
        <div className="band-inner">
          <div className="hero-stage">
            <div className="giant ice" aria-hidden="true">404</div>
            <p className="oops" aria-hidden="true">
              Oops...
              <br />
              something went
              <br />
              <s>wrong</s> found.
            </p>
            <HeroArt />
          </div>
          <div className="hero-row">
            <div>
              <h1 className="hero-title">You were lost. Not anymore.</h1>
              <p className="hero-p">Ask people who just did it. Get a checklist that works.</p>
            </div>
            <AddressSearch />
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="h2-row">
          <h2>Pick your problem</h2>
          <span className="mono">4 routes, all of them 200</span>
        </div>
        <div className="section-grid">
          {SECTION_IDS.map((id) => (
            <Link key={id} href={`/s/${id}`} className="section-card">
              <span className={`tile tile-${id}`}>
                <SectionIcon id={id} size={22} />
              </span>
              <strong>{SECTIONS[id].name}</strong>
              <small>{SECTIONS[id].short}</small>
              <span className="path">/{id} &rarr;</span>
            </Link>
          ))}
        </div>

        <div className="h2-row">
          <h2>Recently lost</h2>
          <Link href="/search" style={{ fontWeight: 600 }}>
            Search everything
          </Link>
        </div>
        <Suspense fallback={<ListSkeleton />}>
          <Recent />
        </Suspense>

        <div className="cta">
          <div>
            <strong>Know something people keep asking?</strong>
            <span>Turn someone&apos;s 404 into a 200. It takes a minute.</span>
          </div>
          <Link href="/ask" className="glow-btn">
            File a lost report
          </Link>
        </div>

        <Footer />
      </div>
    </>
  );
}
