"use client";

import Link from "next/link";
import Header from "@/components/Header";
import { useLocale } from "@/hooks/useLocale";
import { t } from "@/lib/i18n";

export default function WhyPage() {
  const { locale, setLocale } = useLocale();

  return (
    <>
      <Header locale={locale} setLocale={setLocale} />
      <div className="pt-14 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <div className="mb-8">
            <span className="text-4xl mb-4 block">💬</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] tracking-tight mb-4">
              {t("whyIBuiltThis", locale)}
            </h1>
          </div>

          <div className="text-lg text-[var(--foreground)]/80 leading-relaxed space-y-4">
            <p>{t("whyIBuiltThisBody", locale)}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-12">
            <Link
              href="/guide"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] transition-colors active:scale-[0.98]"
            >
              {t("startGuide", locale)}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--foreground)] font-medium hover:bg-[var(--surface)] transition-colors"
            >
              {t("backToHome", locale)}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
