import Link from "next/link";
import type { ThreadCard } from "@/lib/supabase";
import { SECTIONS, timeAgo } from "@/lib/sections";

export default function ThreadList({ threads }: { threads: ThreadCard[]; showSection?: boolean }) {
  return (
    <ul className="thread-list">
      {threads.map((t) => {
        const found = t.answer_count > 0;
        return (
          <li key={t.id}>
            <Link href={`/${t.section}/${t.slug}`} className="receipt">
              <span className="receipt-main">
                {found ? <span className="badge badge-found">200 FOUND</span> : <span className="badge badge-look">404 STILL LOOKING</span>}
                <span className="receipt-title">{t.title}</span>
                <span className="receipt-note">
                  {found
                    ? t.last_confirmed_at
                      ? `Confirmed ${timeAgo(t.last_confirmed_at)}`
                      : `Asked ${timeAgo(t.created_at)}`
                    : "No answers yet. Be the 200."}
                </span>
              </span>
              <span className="receipt-meta">
                <span>
                  Section <b>{SECTIONS[t.section].name}</b>
                </span>
                <span>
                  {t.section === "dev" || t.section === "create" ? "Using" : "Where"} <b>{t.location}</b>
                </span>
                <span>
                  Answers <b>{t.answer_count}</b>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
