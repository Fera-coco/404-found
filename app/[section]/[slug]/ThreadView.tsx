"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase, type Answer, type Point, type ThreadCard } from "@/lib/supabase";
import { SECTIONS, timeAgo } from "@/lib/sections";
import Link from "next/link";
import { BackIcon, CheckIcon, PinIcon, UpIcon } from "@/components/Icons";
import { IdCard, Pin } from "@/components/Art";

function useLocalSet(key: string) {
  const [set, setSet] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setSet(new Set(JSON.parse(raw)));
    } catch {}
  }, [key]);
  const toggle = (id: string, on?: boolean) =>
    setSet((prev) => {
      const next = new Set(prev);
      const want = on ?? !next.has(id);
      if (want) next.add(id);
      else next.delete(id);
      try {
        localStorage.setItem(key, JSON.stringify([...next]));
      } catch {}
      return next;
    });
  return [set, toggle] as const;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "?") + (parts[1]?.[0] ?? "")).toUpperCase();
}

export default function ThreadView({ thread, points, answers }: { thread: ThreadCard; points: Point[]; answers: Answer[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<"list" | "answers">(points.length ? "list" : "answers");
  const [checked, toggleChecked] = useLocalSet(`404f-check-${thread.id}`);
  const [upvoted, toggleUpvoted] = useLocalSet("404f-upvoted");
  const [confirmed, toggleConfirmed] = useLocalSet("404f-confirmed");
  const [busy, setBusy] = useState(false);

  const pointText = useMemo(() => new Map(points.map((p) => [p.id, p.text])), [points]);
  const doneCount = points.filter((p) => checked.has(p.id)).length;
  const pct = points.length ? Math.round((doneCount / points.length) * 100) : 0;
  const isConfirmed = confirmed.has(thread.id);
  const people = answers.filter((a) => !a.is_starter).length;
  const found = points.length > 0;
  const [stamping, setStamping] = useState(false);
  const allDone = points.length > 0 && doneCount === points.length;
  const loadingText = allDone ? "200 OK. All sorted." : doneCount === 0 ? "Tick things off as you go" : `Getting there... ${pct}% sorted`;

  async function confirm() {
    if (isConfirmed || busy) return;
    setBusy(true);
    const { error } = await supabase.rpc("confirm_thread", { p_thread: thread.id });
    setBusy(false);
    if (!error) {
      toggleConfirmed(thread.id, true);
      setStamping(true);
      setTimeout(() => setStamping(false), 1800);
      router.refresh();
    }
  }

  async function upvote(id: string) {
    if (upvoted.has(id)) return;
    toggleUpvoted(id, true);
    const { error } = await supabase.rpc("upvote_answer", { p_answer: id });
    if (error) toggleUpvoted(id, false);
    else router.refresh();
  }

  return (
    <>
      <section className="band q-band">
        <div className="band-inner">
          <div className="q-top">
            <Link href={`/${thread.section}`} className="back">
              <BackIcon size={20} /> {SECTIONS[thread.section].name}
            </Link>
            <span className="q-url">404found/{thread.section}/{thread.slug}</span>
          </div>
          <div className="q-art" aria-hidden="true">
            <IdCard style={{ right: 0, top: 0, width: "100%", transform: "rotate(10deg)" }} />
            <Pin style={{ left: "-6%", top: "52%", width: "36%" }} />
          </div>
          <div style={{ marginTop: 16 }}>
            {found ? (
              <span className="badge badge-found">200 FOUND</span>
            ) : (
              <span className="badge badge-look" style={{ background: "#fff" }}>404 STILL LOOKING</span>
            )}
          </div>
          <h1 className="q-title">{thread.title}</h1>
          <span className="q-meta">
            <PinIcon size={14} /> {thread.location}
            {" · "}
            {thread.last_confirmed_at
              ? `confirmed ${timeAgo(thread.last_confirmed_at)} by ${thread.confirm_count} ${thread.confirm_count === 1 ? "person" : "people"}`
              : `asked ${timeAgo(thread.created_at)} by ${thread.author}`}
          </span>
        </div>
      </section>

      <div className="q-card">
        <div className="tabs" role="tablist">
          <button className="tab" role="tab" aria-selected={tab === "list"} onClick={() => setTab("list")}>
            Checklist
          </button>
          <button className="tab" role="tab" aria-selected={tab === "answers"} onClick={() => setTab("answers")}>
            Answers ({answers.length})
          </button>
        </div>

        {tab === "list" && (
          <div role="tabpanel">
            {points.length === 0 ? (
              <div style={{ textAlign: "center", padding: "28px 8px 8px", color: "var(--muted)" }}>
                <div className="empty-code" style={{ fontFamily: "var(--display)", fontSize: 56, fontWeight: 700, lineHeight: 1, color: "var(--p)" }}>404</div>
                <strong style={{ display: "block", color: "var(--ink)", fontSize: 17, margin: "6px 0 4px" }}>Checklist not found. Yet.</strong>
                It builds itself from answers. Be the one who turns this into a 200.
                <div style={{ marginTop: 16 }}>
                  <button className="btn btn-glow" onClick={() => setTab("answers")}>
                    I know this. Let me answer
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="note">
                  {people > 0
                    ? `Built from ${people} ${people === 1 ? "answer" : "answers"}. Most mentioned first.`
                    : "Starter list. Add what worked for you."}
                </p>
                <div className="loading-row" aria-live="polite">
                  <span>{loadingText}</span>
                  <span>
                    {doneCount}/{points.length}
                  </span>
                </div>
                <div className={allDone ? "bar done" : "bar"}>
                  <div style={{ width: `${Math.max(pct, 2)}%` }} />
                </div>
                <div className="checklist">
                  {points.map((p, i) => (
                    <button key={p.id} className="check-item" aria-pressed={checked.has(p.id)} onClick={() => toggleChecked(p.id)}>
                      <span className="check-box">{checked.has(p.id) && <CheckIcon size={15} />}</span>
                      <span className="check-text">
                        <span>{p.text}</span>
                        <span className={i === 0 && p.mentions > 1 ? "mentions hot" : "mentions"}>
                          {p.mentions === 1 ? "x1 mention" : `x${p.mentions} people said this`}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
                <SourceLine thread={thread} />
                <div className="after">
                  <button className={isConfirmed ? "btn btn-done full" : "btn btn-glow full"} onClick={confirm} disabled={busy}>
                    {isConfirmed ? "200 OK. You confirmed this list" : "I did it. Stamp it FOUND"}
                  </button>
                  <button className="btn btn-ghost" onClick={() => setTab("answers")}>
                    Something missing? Add it
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {tab === "answers" && (
          <div role="tabpanel" className="stack answers">
            {answers.map((a) => (
              <article key={a.id} className="answer">
                <span className={a.is_starter ? "avatar starter" : "avatar"} aria-hidden="true">
                  {a.is_starter ? "4F" : initials(a.author)}
                </span>
                <div className="answer-body">
                  <div className="answer-who">
                    {a.author}
                    {a.is_starter && <em className="starter-tag">Starter</em>} <span>· {timeAgo(a.created_at)}</span>
                  </div>
                  {a.body && <p>{a.body}</p>}
                  {a.pointIds.length > 0 && (
                    <div className="chips">
                      {a.pointIds.map((pid) => pointText.get(pid) && <span key={pid} className="chip">{pointText.get(pid)}</span>)}
                    </div>
                  )}
                  <button className="up" aria-pressed={upvoted.has(a.id)} onClick={() => upvote(a.id)}>
                    <UpIcon size={14} /> {a.upvotes} found this useful
                  </button>
                </div>
              </article>
            ))}
            <AnswerForm threadId={thread.id} points={points} onDone={() => { setTab("list"); router.refresh(); }} />
          </div>
        )}
      </div>

      <div className="helper">
        <svg width="44" height="44" viewBox="0 0 70 70" aria-hidden="true" style={{ flex: "none" }}>
          <path d="M35 4v62M8 19l54 32M8 51l54-32" stroke="var(--yellow)" strokeWidth="10" strokeLinecap="round" />
        </svg>
        <p>
          <b>Been here recently?</b>
          Tell people what actually happened, so the list stays fresh.
        </p>
      </div>

      {stamping && (
        <div className="stamp-overlay" role="status">
          <div className="big-stamp">
            FOUND
            <small>200 OK. Thanks for confirming</small>
          </div>
        </div>
      )}
    </>
  );
}

function AnswerForm({ threadId, points, onDone }: { threadId: string; points: Point[]; onDone: () => void }) {
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [newPoints, setNewPoints] = useState("");
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    try {
      setName(localStorage.getItem("404f-name") ?? "");
    } catch {}
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const lines = newPoints.split("\n").map((l) => l.trim()).filter((l) => l.length >= 2);
    if (!picked.size && !lines.length && !body.trim()) {
      setErr("Tick something that worked, add a point, or write a note.");
      return;
    }
    if (lines.length > 10) {
      setErr("Keep it to 10 new points or fewer.");
      return;
    }
    setSending(true);
    setErr("");
    try {
      localStorage.setItem("404f-name", name.trim());
    } catch {}
    const { error } = await supabase.rpc("create_answer", {
      p_thread: threadId,
      p_author: name.trim().slice(0, 40) || "Anonymous",
      p_body: body.trim().slice(0, 1000),
      p_point_ids: [...picked],
      p_new_points: lines.map((l) => l.slice(0, 200)),
    });
    setSending(false);
    if (error) {
      setErr("Couldn't post that. Check your connection and try again.");
      return;
    }
    setPicked(new Set());
    setNewPoints("");
    setBody("");
    onDone();
  }

  return (
    <form className="form answer-form" onSubmit={submit}>
      <h2 className="form-title">Found it? Help the next person</h2>
      {points.length > 0 && (
        <fieldset className="field">
          <legend>Tick what was true for you</legend>
          <div className="pick-list" style={{ marginTop: 6 }}>
            {points.map((p) => (
              <button
                type="button"
                key={p.id}
                className="pick"
                aria-pressed={picked.has(p.id)}
                onClick={() =>
                  setPicked((prev) => {
                    const n = new Set(prev);
                    if (n.has(p.id)) n.delete(p.id);
                    else n.add(p.id);
                    return n;
                  })
                }
              >
                <span className="check-box">{picked.has(p.id) && <CheckIcon size={15} />}</span>
                {p.text}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="field">
        <label htmlFor="np">{points.length ? "Anything else people need? One per line" : "What do people need? One per line"}</label>
        <textarea id="np" className="textarea" value={newPoints} onChange={(e) => setNewPoints(e.target.value)} placeholder={"Bring a photocopy\nGo before 8am"} />
      </div>
      <div className="field">
        <label htmlFor="body">Short note (optional)</label>
        <textarea id="body" className="textarea" style={{ minHeight: 72 }} value={body} onChange={(e) => setBody(e.target.value)} maxLength={1000} placeholder="Where you went, how long it took, tips" />
      </div>
      <div className="field">
        <label htmlFor="name">Your name (optional)</label>
        <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Anonymous" autoComplete="given-name" />
      </div>
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn btn-dark" disabled={sending}>
        {sending ? "Posting..." : "Post my answer"}
      </button>
    </form>
  );
}

function SourceLine({ thread }: { thread: ThreadCard }) {
  if (!thread.source_name) return null;
  const checked = thread.checked_at
    ? new Date(thread.checked_at + "T00:00:00Z").toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" })
    : null;
  return (
    <p className="source-line">
      Source:{" "}
      {thread.source_url ? (
        <a href={thread.source_url} target="_blank" rel="noopener noreferrer">
          {thread.source_name}
        </a>
      ) : (
        thread.source_name
      )}
      {checked ? `, checked ${checked}` : ""}. Rules and fees change, so confirm with them before you pay.
    </p>
  );
}
