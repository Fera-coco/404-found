import { Suspense } from "react";
import Link from "next/link";
import { supabase, type ThreadCard } from "@/lib/supabase";
import { SECTIONS } from "@/lib/sections";
import { SectionIcon } from "@/components/Icons";
import { AddressSearch } from "@/components/Hero";
import { HeroArt } from "@/components/Art";
import ThreadList from "@/components/ThreadList";
import ListSkeleton from "@/components/Skeleton";
import Footer from "@/components/Footer";

const SECTION_ORDER = { papers: 0, fares: 1, dev: 2, create: 3 } as const;

async function Found() {
  const { data } = await supabase
    .from("thread_cards")
    .select("*")
    .gt("answer_count", 0)
    .order("created_at", { ascending: false })
    .limit(30);
  const threads = ((data ?? []) as ThreadCard[])
    .sort((a, b) => SECTION_ORDER[a.section] - SECTION_ORDER[b.section])
    .slice(0, 6);
  if (!threads.length)
    return (
      <div className="empty">
        <div className="code">404</div>
        <strong>No guides found. Yet.</strong>
        Ask the first question.
      </div>
    );
  return <ThreadList threads={threads} />;
}

async function HelpSomeone() {
  const { data } = await supabase
    .from("thread_cards")
    .select("*")
    .eq("answer_count", 0)
    .order("created_at", { ascending: false })
    .limit(8);
  const threads = (data ?? []) as ThreadCard[];
  if (!threads.length) return null;
  return (
    <section className="help" aria-labelledby="help-title">
      <div className="h2-row">
        <h2 id="help-title">Help someone</h2>
        <span className="mono">still looking for a 200</span>
      </div>
      <ul className="help-strip">
        {threads.map((t) => (
          <li key={t.id}>
            <Link href={`/${t.section}/${t.slug}`} className="help-card">
              <span className="badge badge-look">404 STILL LOOKING</span>
              <span className="help-title">{t.title}</span>
              <span className="help-meta">
                {SECTIONS[t.section].name} · {t.location}
              </span>
              <span className="help-cta">I know this &rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="band">
        <div className="band-inner hero">
          <div className="hero-stage">
            <div className="giant ice" aria-hidden="true">404</div>
            <p className="oops" aria-hidden="true">
              Oops... something went <s>wrong</s> found.
            </p>
            <HeroArt />
          </div>
          <div className="hero-row">
            <h1 className="hero-title">You were lost. Not anymore.</h1>
            <p className="hero-p">Step-by-step checklists for Nigerian paperwork and prices, from official sources and people who just did it.</p>
            <AddressSearch />
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="h2-row">
          <h2>Start here</h2>
        </div>
        <div className="lead-grid">
          {(["papers", "fares"] as const).map((id) => (
            <Link key={id} href={`/${id}`} className="section-card lead-card">
              <span className={`tile tile-${id}`}>
                <SectionIcon id={id} size={24} />
              </span>
              <strong>{SECTIONS[id].name}</strong>
              <small>{SECTIONS[id].blurb}</small>
              <span className="path">/{id} &rarr;</span>
            </Link>
          ))}
        </div>
        <div className="extras">
          <span className="extras-label">Also on 404 Found</span>
          {(["dev", "create"] as const).map((id) => (
            <Link key={id} href={`/${id}`} className="extra-link">
              <span className={`tile tile-sm tile-${id}`}>
                <SectionIcon id={id} size={16} />
              </span>
              {SECTIONS[id].name}
              <small>{SECTIONS[id].short}</small>
            </Link>
          ))}
        </div>

        <div className="h2-row">
          <h2>Found guides</h2>
          <Link href="/papers" style={{ fontWeight: 600 }}>
            All Papers guides
          </Link>
        </div>
        <Suspense fallback={<ListSkeleton />}>
          <Found />
        </Suspense>

        <Suspense fallback={null}>
          <HelpSomeone />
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
