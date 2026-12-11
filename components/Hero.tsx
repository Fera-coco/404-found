"use client";

import { useEffect, useState } from "react";
import { LockIcon } from "./Icons";

const EXAMPLES = [
  "get my NIN in Ikeja",
  "keke fare from Ikeja to Ojota",
  "fix React 404 on refresh",
  "what is a 360 camera shot called",
  "renew my passport",
  "register a business name",
];

function useTypewriter() {
  const [text, setText] = useState(EXAMPLES[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, pos = EXAMPLES[0].length, deleting = true, wait = 18;
    const id = setInterval(() => {
      if (wait > 0) { wait--; return; }
      const word = EXAMPLES[i];
      if (deleting) {
        pos--;
        if (pos <= 0) { deleting = false; i = (i + 1) % EXAMPLES.length; }
      } else {
        pos++;
        if (pos >= EXAMPLES[i].length) { deleting = true; wait = 22; }
      }
      setText((deleting ? word : EXAMPLES[i]).slice(0, Math.max(0, pos)));
    }, 55);
    return () => clearInterval(id);
  }, []);
  return text;
}

export function AddressSearch({ defaultValue = "", autoType = true }: { defaultValue?: string; autoType?: boolean }) {
  const typed = useTypewriter();
  return (
    <form action="/search" className="addr" role="search">
      <span className="addr-host" aria-hidden="true">
        <LockIcon size={14} />
        <span className="addr-host-long"><b>404found</b>/how-to/</span>
        <span className="addr-host-short"><b>/</b></span>
      </span>
      <label htmlFor="q" className="sr-only">What are you trying to do?</label>
      <input id="q" name="q" defaultValue={defaultValue} placeholder={autoType ? typed : "what are you trying to do?"} autoComplete="off" />
      <button type="submit">Find it</button>
    </form>
  );
}

export function Terminal() {
  const lines: { t: React.ReactNode; d: number }[] = [
    { t: <><span className="dim">$</span> curl 404found/how-to/nin?city=lagos</>, d: 0.2 },
    { t: <span className="dim">HTTP/1.1 <span className="bad">404 NOT FOUND</span></span>, d: 0.7 },
    { t: <>HTTP/1.1 <span className="ok">200 FOUND</span></>, d: 1.2 },
    { t: <span className="dim">{"// checklist built from real answers"}</span>, d: 1.6 },
    { t: <>[<span className="ok">x</span>] pre-enrol online, print the slip</>, d: 1.9 },
    { t: <>[<span className="ok">x</span>] one original ID</>, d: 2.1 },
    { t: <>[ ] BVN if you have one</>, d: 2.3 },
    { t: <>[ ] it&apos;s free. don&apos;t pay agents</>, d: 2.5 },
    { t: <><span className="dim">$</span> <span className="cursor" /></>, d: 2.8 },
  ];
  return (
    <div className="terminal" aria-hidden="true">
      <div className="term-bar"><i /><i /><i /><span>~/lost-and-found</span></div>
      <div className="term-body">
        {lines.map((l, i) => (
          <div key={i} className="term-line" style={{ animationDelay: `${l.d}s` }}>{l.t}</div>
        ))}
      </div>
    </div>
  );
}
