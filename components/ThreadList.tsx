import Link from "next/link";
import type { ThreadCard } from "@/lib/supabase";
import { SECTIONS, timeAgo } from "@/lib/sections";
import { PinIcon } from "./Icons";

export default function ThreadList({ threads, showSection }: { threads: ThreadCard[]; showSection?: boolean }) {
  return (
    <ul className="thread-list">
      {threads.map((t) => {
        const found = t.answer_count > 0;
        return (
          <li key={t.id}>
            <Link href={`/q/${t.id}`} className="ticket">
              <span className={found ? "stub stub-found" : "stub stub-look"}>
                <b>{found ? "200" : "404"}</b>
                <span>{found ? "Found" : "Looking"}</span>
              </span>
              <span className="ticket-body">
                {showSection && <span className="eyebrow">/{t.section}</span>}
                <span className="ticket-title">{t.title}</span>
                <span className="meta">
                  <PinIcon size={13} /> {t.location}
                </span>
                <span className="meta">
                  {found ? `${t.answer_count} ${t.answer_count === 1 ? "answer" : "answers"}` : "No answers yet. Be the 200"}
                  {t.last_confirmed_at ? ` · confirmed ${timeAgo(t.last_confirmed_at)}` : ""}
                </span>
              </span>
              <span className="sr-only">{SECTIONS[t.section].name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
