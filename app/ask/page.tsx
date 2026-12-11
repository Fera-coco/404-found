import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import AskForm from "./AskForm";

export const metadata: Metadata = { title: "Ask a question · 404 Found" };

export default function AskPage() {
  return (
    <div className="narrow">
      <div className="page-head">
        <span className="crumb">
          <Link href="/">404found</Link>/ask
        </span>
        <h1>File a lost report</h1>
        <p>Say what you&apos;re trying to do and where. People who just did it will tell you what worked.</p>
      </div>
      <div className="form-card">
        <Suspense>
          <AskForm />
        </Suspense>
      </div>
    </div>
  );
}
