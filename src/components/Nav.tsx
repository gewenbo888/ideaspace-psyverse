"use client";

import Link from "next/link";
import { useI } from "@/lib/providers";

export function Nav() {
  const { tr, lang, setLang } = useI();
  return (
    <header className="sticky top-0 z-30 border-b border-smoke/40 bg-ink/80 backdrop-blur">
      <div className="container-i flex h-16 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-xl font-semibold tracking-tight">{tr("brand")}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">◆</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {[
            { href: "/graph", k: "navGraph" as const },
            { href: "/synthesize", k: "navSynthesize" as const },
            { href: "/innovation", k: "navInnovation" as const },
            { href: "/expand", k: "navExpand" as const },
          ].map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:text-cyan"
            >
              {tr(it.k)}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setLang(lang === "en" ? "zh" : "en")}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone transition-colors hover:text-cyan"
          aria-label="Toggle language"
        >
          {tr("langToggle")}
        </button>
      </div>
    </header>
  );
}
