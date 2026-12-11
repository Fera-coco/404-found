import Link from "next/link";
import type { ThreadCard } from "@/lib/supabase";
import { SECTIONS, timeAgo } from "@/lib/sections";
import { ChevronIcon, PinIcon } from "./Icons";

export default function ThreadList({ threads, showSection }: { threads: ThreadCard[]; showSection?: boolean }) {
  return (
    <ul className="thread-list">
      {threads.map((t) => (
        <li key={t.id}>
          <Link href={`/q/${t.id}`} className="thread-card">
            <span className="thread-card-body">
              {showSection && <span className="eyebrow">{SECTIONS[t.section].name}</span>}
              <span className="thread-title">{t.title}</span>
              <span className="meta">
                <PinIcon size={14} /> {t.location}
              </span>
              <span className="meta">
                {t.answer_count === 0
                  ? "No answers yet. Be the first"
                  : `${t.answer_count} ${t.answer_count === 1 ? "answer" : "answers"}`}
                {t.last_confirmed_at ? ` · confirmed ${timeAgo(t.last_confirmed_at)}` : ""}
              </span>
            </span>
            <ChevronIcon size={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
