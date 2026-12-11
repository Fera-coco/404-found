"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase, type SectionId } from "@/lib/supabase";
import { SECTIONS, SECTION_IDS, isSection } from "@/lib/sections";
import { SectionIcon } from "@/components/Icons";

export default function AskForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get("section") ?? "";
  const [section, setSection] = useState<SectionId>(isSection(initial) ? initial : "papers");
  const [title, setTitle] = useState(params.get("q") ?? "");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    try {
      setName(localStorage.getItem("404f-name") ?? "");
      setLocation(localStorage.getItem("404f-location") ?? "");
    } catch {}
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const t = title.trim();
    if (t.length < 5) {
      setErr("Write a bit more so people know what you need.");
      return;
    }
    setSending(true);
    setErr("");
    try {
      localStorage.setItem("404f-name", name.trim());
      localStorage.setItem("404f-location", location.trim());
    } catch {}
    const { data, error } = await supabase.rpc("create_thread", {
      p_section: section,
      p_title: t.slice(0, 160),
      p_location: location.trim().slice(0, 80) || (section === "dev" || section === "create" ? "Online" : "Anywhere"),
      p_author: name.trim().slice(0, 40) || "Anonymous",
    });
    if (error || !data) {
      setSending(false);
      setErr("Couldn't post that. Check your connection and try again.");
      return;
    }
    const { data: row } = await supabase.from("threads").select("slug").eq("id", data).maybeSingle();
    router.push(row ? `/${section}/${row.slug}` : `/${section}`);
  }

  return (
    <form className="form" onSubmit={submit}>
      <fieldset className="field">
        <legend>Section</legend>
        <div className="seg" style={{ marginTop: 6 }}>
          {SECTION_IDS.map((id) => (
            <button type="button" key={id} aria-pressed={section === id} onClick={() => setSection(id)}>
              <SectionIcon id={id} size={18} /> {SECTIONS[id].name}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="title">What are you trying to do?</label>
        <textarea id="title" className="textarea" style={{ minHeight: 80 }} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={160} placeholder={SECTIONS[section].askHint} required />
      </div>
      <div className="field">
        <label htmlFor="loc">Where?</label>
        <input id="loc" className="input" value={location} onChange={(e) => setLocation(e.target.value)} maxLength={80} placeholder={section === "dev" || section === "create" ? "Online" : "e.g. Lagos, Ikeja"} />
        <p className="hint">Rules and prices change by city, so this helps people answer.</p>
      </div>
      <div className="field">
        <label htmlFor="name">Your name (optional)</label>
        <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Anonymous" autoComplete="given-name" />
      </div>
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn btn-dark" disabled={sending}>
        {sending ? "Sending report..." : "Send the lost report"}
      </button>
    </form>
  );
}
