"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, SectionIcon } from "./Icons";
import { SECTIONS, SECTION_IDS } from "@/lib/sections";

export default function BottomNav() {
  return <NavItems path={usePathname() || "/"} />;
}

export function NavItems({ path }: { path: string }) {
  const items = [
    { href: "/", label: "Home", icon: <HomeIcon />, active: path === "/" },
    ...SECTION_IDS.map((id) => ({
      href: `/${id}`,
      label: SECTIONS[id].name,
      icon: <SectionIcon id={id} />,
      active: path === `/${id}` || path.startsWith(`/${id}/`),
    })),
  ];
  return (
    <nav className="bottom-nav" aria-label="Main">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={it.active ? "nav-item active" : "nav-item"} aria-current={it.active ? "page" : undefined}>
          {it.icon}
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function DeskNav() {
  return <DeskItems path={usePathname() || "/"} />;
}

export function DeskItems({ path }: { path: string }) {
  const items = [
    { href: "/", label: "Home", active: path === "/" },
    ...SECTION_IDS.map((id) => ({ href: `/${id}`, label: SECTIONS[id].name, active: path === `/${id}` || path.startsWith(`/${id}/`) })),
  ];
  return (
    <>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={it.active ? "desk-link active" : "desk-link"} aria-current={it.active ? "page" : undefined}>
          {it.label}
        </Link>
      ))}
    </>
  );
}
