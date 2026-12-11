import { Suspense } from "react";
import type { Metadata } from "next";
import AskForm from "./AskForm";

export const metadata: Metadata = { title: "Ask a question · 404 Found" };

export default function AskPage() {
  return (
    <div className="narrow">
      <div className="page-head">
        <h1>Ask a question</h1>
        <p>Say what you want to do and where. People who just did it will tell you what worked.</p>
      </div>
      <Suspense>
        <AskForm />
      </Suspense>
    </div>
  );
}
