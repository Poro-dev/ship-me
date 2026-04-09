"use client";

import Link from "next/link";
import type { Locale } from "@/lib/types";
import ProgressBar from "./ProgressBar";

interface Props {
  locale: Locale;
  setLocale: (l: Locale) => void;
  showProgress?: boolean;
  completed?: number;
  total?: number;
}

export default function Header({
  locale,
  setLocale,
  showProgress = false,
  completed = 0,
  total = 0,
}: Props) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-[var(--foreground)] tracking-tight">
          ShipMe
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden sm:flex items-center gap-1 text-sm">
            <Link
              href="/"
              className="px-3 py-1.5 rounded-md text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/guide"
              className="px-3 py-1.5 rounded-md text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {locale === "es" ? "Guía" : "Guide"}
            </Link>
            <Link
              href="/why"
              className="px-3 py-1.5 rounded-md text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {locale === "es" ? "Por que" : "Why"}
            </Link>
          </nav>
          <div className="hidden sm:block w-px h-5 bg-[var(--border)]" />
          {showProgress && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-[var(--muted)]">
              <span>
                {completed}/{total}
              </span>
              <div className="w-24">
                <ProgressBar completed={completed} total={total} />
              </div>
            </div>
          )}

          <div className="flex items-center rounded-lg border border-[var(--border)] overflow-hidden text-sm">
            <button
              onClick={() => setLocale("es")}
              className={`px-2.5 py-1 transition-colors flex items-center gap-1.5 ${
                locale === "es"
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              <span className="text-sm leading-none">🇦🇷</span>
              ES
            </button>
            <button
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 transition-colors flex items-center gap-1.5 ${
                locale === "en"
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              <span className="text-sm leading-none">🇬🇧</span>
              EN
            </button>
          </div>
        </div>
      </div>
      {showProgress && (
        <div className="sm:hidden">
          <ProgressBar completed={completed} total={total} />
        </div>
      )}
    </header>
  );
}
