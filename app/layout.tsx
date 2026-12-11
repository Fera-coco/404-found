import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BottomNav, { DeskItems, DeskNav, NavItems } from "@/components/BottomNav";
import { PlusIcon } from "@/components/Icons";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 Found: you were lost, not anymore",
  description:
    "Ask people who just did it. Get a checklist that works. Papers, fares, dev errors and creative questions, answered by real people.",
};

export const viewport: Viewport = { themeColor: "#F3EFE6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="top-bar">
            <Link href="/" className="logo" aria-label="404 Found home">
              <span className="logo-code">404</span>
              <span className="logo-word"><s>not</s>found</span>
            </Link>
            <nav className="top-links" aria-label="Site">
              <Link href="/" className="mobile-home">Home</Link>
              <span className="desk-links">
                <Suspense fallback={<DeskItems path="" />}>
                  <DeskNav />
                </Suspense>
              </span>
              <Link href="/ask" className="ask-btn">
                <PlusIcon size={16} /> Ask
              </Link>
            </nav>
          </header>
          <main className="content">{children}</main>
          <Suspense fallback={<NavItems path="" />}>
            <BottomNav />
          </Suspense>
        </div>
      </body>
    </html>
  );
}
