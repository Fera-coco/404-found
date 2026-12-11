import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import AskForm from "./AskForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Ask a question · 404 Found" };

export default function AskPage() {
  return (
    <>
      <section className="band ask-band">
        <div className="band-inner">
          <span className="crumb">
            <Link href="/">404found</Link>/ask
          </span>
          <h1 className="band-title">File a lost report</h1>
          <p className="band-sub">Say what you&apos;re trying to do and where. People who just did it will tell you what worked.</p>
        </div>
      </section>
      <div className="panel">
        <Suspense>
          <AskForm />
        </Suspense>
      </div>
      <div className="wrap">
        <Footer />
      </div>
    </>
  );
}
