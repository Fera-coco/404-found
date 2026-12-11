"use client";

import { useEffect, useState } from "react";

export const THEMES = [
  { id: "green", label: "Green" },
  { id: "blue", label: "Blue" },
  { id: "tangerine", label: "Tangerine" },
  { id: "magenta", label: "Magenta" },
] as const;

export const THEME_SCRIPT =
  "try{var t=localStorage.getItem('404f-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}";

export default function ThemePicker({ showLabel }: { showLabel?: boolean }) {
  const [theme, setTheme] = useState("green");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "green");
    const onChange = () => setTheme(document.documentElement.dataset.theme || "green");
    window.addEventListener("404f-theme", onChange);
    return () => window.removeEventListener("404f-theme", onChange);
  }, []);

  function pick(id: string) {
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem("404f-theme", id);
    } catch {}
    setTheme(id);
    window.dispatchEvent(new Event("404f-theme"));
  }

  return (
    <div className="theme-picker" role="group" aria-label="Colour theme">
      {showLabel && <span className="label">Pick your colour</span>}
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`swatch swatch-${t.id}`}
          aria-pressed={theme === t.id}
          aria-label={`${t.label} theme`}
          title={t.label}
          onClick={() => pick(t.id)}
        />
      ))}
    </div>
  );
}
