"use client";

import { useEffect, useState } from "react";

const EXAMPLES = [
  "get my NIN in Ikeja",
  "keke fare from Ikeja to Ojota",
  "fix React 404 on refresh",
  "what is a 360 camera shot called",
  "renew my passport",
  "register a business name",
];

function useTypewriter(enabled: boolean) {
  const [text, setText] = useState(EXAMPLES[0]);
  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, pos = EXAMPLES[0].length, wait = 30;
    const id = setInterval(() => {
      if (wait > 0) { wait--; return; }
      if (pos >= EXAMPLES[i].length) {
        // finished typing: hold, then jump straight to the next example's first word
        i = (i + 1) % EXAMPLES.length;
        pos = EXAMPLES[i].indexOf(" ") > 0 ? EXAMPLES[i].indexOf(" ") : 1;
      } else {
        pos++;
        if (pos >= EXAMPLES[i].length) wait = 30;
      }
      setText(EXAMPLES[i].slice(0, pos));
    }, 60);
    return () => clearInterval(id);
  }, [enabled]);
  return text;
}

export function AddressSearch({ defaultValue = "", autoType = true }: { defaultValue?: string; autoType?: boolean }) {
  const typed = useTypewriter(autoType);
  return (
    <form action="/search" className="search-pill" role="search">
      <span className="host" aria-hidden="true">
        <span className="host-long">404found/</span>
        <span className="host-short">/</span>
      </span>
      <label htmlFor="q" className="sr-only">What are you trying to do?</label>
      <input id="q" name="q" defaultValue={defaultValue} placeholder={autoType ? typed : "what are you trying to do?"} autoComplete="off" />
      <button type="submit">Find it</button>
    </form>
  );
}
