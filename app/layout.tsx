import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BottomNav, { DeskItems, DeskNav, NavItems } from "@/components/BottomNav";
import { PlusIcon } from "@/components/Icons";
import ThemePicker, { THEME_SCRIPT } from "@/components/ThemePicker";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";

const description =
  "Ask people who just did it. Get a checklist that works. Papers, fares, dev errors and creative questions, answered by real people.";

export const metadata: Metadata = {
  metadataBase: new URL("https://404-found-dusky.vercel.app"),
  title: "404 Found: you were lost, not anymore",
  description,
  openGraph: {
    title: "404 Found: you were lost, not anymore",
    description,
    siteName: "404 Found",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "404 Found: you were lost, not anymore",
    description,
  },
};

export const viewport: Viewport = { themeColor: "#0E7C5A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <header className="top">
          <div className="top-inner">
            <Link href="/" className="logo" aria-label="404 Found home">
              <span className="logo-code">404</span>
              <span className="logo-word">
                <s>not</s>found
              </span>
            </Link>
            <nav className="top-links" aria-label="Site">
              <Link href="/" className="mobile-home">
                Home
              </Link>
              <span className="desk-links">
                <Suspense fallback={<DeskItems path="" />}>
                  <DeskNav />
                </Suspense>
              </span>
              <ThemePicker />
              <Link href="/ask" className="glow-btn ask-btn">
                <PlusIcon size={16} /> Ask
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <Suspense fallback={<NavItems path="" />}>
          <BottomNav />
        </Suspense>
      </body>
    </html>
  );
}
