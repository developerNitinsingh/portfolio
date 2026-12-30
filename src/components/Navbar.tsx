"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tickerText } from "@/data/siteData";

function Navbar() {
  const pathname = usePathname();
  const sectionHref = (sectionId: string) =>
    pathname === "/" ? `#${sectionId}` : `/#${sectionId}`;

  const navButton =
    "hidden px-5 text-[0.58rem] uppercase tracking-[0.28em] text-white/45 transition hover:text-[var(--color-acid)] md:flex md:items-center";

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-2 border-b border-white/10 bg-[rgba(8,9,10,0.92)] backdrop-blur-xl md:grid-cols-[auto_1fr_auto]">
      <Link
        href="/"
        className="flex items-center border-r border-white/10 px-6 py-4 font-display text-2xl tracking-[0.08em] text-[var(--color-acid)] sm:px-8"
      >
        NS.
      </Link>
      <div className="hidden overflow-hidden md:flex md:items-center md:px-5">
        <div className="ticker-text whitespace-nowrap text-[0.58rem] uppercase tracking-[0.35em] text-white/20">
          {tickerText.repeat(2)}
        </div>
      </div>
      <nav className="flex border-l border-white/10">
        <Link href={sectionHref("about")} className={navButton}>
          About
        </Link>
        <Link href={sectionHref("skills")} className={navButton}>
          Skills
        </Link>
        <Link href={sectionHref("work")} className={navButton}>
          Work
        </Link>
        <Link
          href="/projects"
          className={`hidden px-5 text-[0.58rem] uppercase tracking-[0.28em] transition md:flex md:items-center ${pathname === "/projects" ? "text-[var(--color-acid)]" : "text-white/45 hover:text-[var(--color-acid)]"}`}
        >
          Projects
        </Link>
        <Link href={sectionHref("feedback")} className={navButton}>
          Feedback
        </Link>
        <Link
          href={sectionHref("contact")}
          className="flex items-center bg-[var(--color-acid)] px-5 py-4 font-medium uppercase tracking-[0.24em] text-[var(--color-ink)] transition hover:bg-[var(--color-acid-dim)]"
        >
          Hire Me
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
