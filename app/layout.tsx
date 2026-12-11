import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BottomNav, { DeskItems, DeskNav, NavItems } from "@/components/BottomNav";
import { PlusIcon } from "@/components/Icons";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 Found: you were lost, not anymore",
  description:
    "Ask people who just did it. Get a checklist that works. Papers, fares, dev errors and creative questions, answered by real people.",
};

export const viewport: Viewport = { themeColor: "#F7F6F2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap"
        />
      </head>
      <body>
        <div className="shell">
          <header className="top-bar">
            <Link href="/" className="logo" aria-label="404 Found home">
              404 <span>Found</span>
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
