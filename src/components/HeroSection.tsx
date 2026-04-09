"use client";

import Link from "next/link";
import type { Locale, GuideStep } from "@/lib/types";
import { t } from "@/lib/i18n";
import { stepsEn } from "@/data/steps.en";
import { stepsEs } from "@/data/steps.es";

interface Props {
  locale: Locale;
}

export default function HeroSection({ locale }: Props) {
  const steps: GuideStep[] = locale === "es" ? stepsEs : stepsEn;

  return (
    <div className="flex flex-col items-center px-4 pt-28 pb-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          Claude Code Guide
        </div>

        {/* Title + problem as one flow */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] tracking-tight leading-[1.1] mb-3">
          {t("heroSubtitle", locale)}
        </h1>
        <p className="text-lg sm:text-xl text-[var(--muted)] leading-relaxed max-w-xl mx-auto mb-10">
          <span className="font-semibold text-[var(--foreground)]">{t("heroProblem", locale)}</span>{" "}
          {t("heroProblemSub", locale)}
        </p>

        {/* CTA */}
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
      </div>

      {/* What's here — 3 value boxes */}
      <div className="w-full max-w-3xl mb-16">
        <h2 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wider mb-4 text-center">
          {t("heroWhatsHere", locale)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="text-2xl mb-3">📋</div>
            <div className="text-sm font-semibold text-[var(--foreground)] mb-1">
              {t("heroBox1Title", locale)}
            </div>
            <div className="text-xs text-[var(--muted)] leading-relaxed">
              {t("heroBox1Desc", locale)}
            </div>
          </div>
          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="text-2xl mb-3">⚙️</div>
            <div className="text-sm font-semibold text-[var(--foreground)] mb-1">
              {t("heroBox2Title", locale)}
            </div>
            <div className="text-xs text-[var(--muted)] leading-relaxed">
              {t("heroBox2Desc", locale)}
            </div>
          </div>
          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="text-2xl mb-3">🔌</div>
            <div className="text-sm font-semibold text-[var(--foreground)] mb-1">
              {t("heroBox3Title", locale)}
            </div>
            <div className="text-xs text-[var(--muted)] leading-relaxed">
              {t("heroBox3Desc", locale)}
            </div>
          </div>
        </div>

      </div>

      {/* Steps preview grid */}
      <div className="w-full max-w-3xl">
        <h2 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wider mb-4 text-center">
          {t("stepsPreview", locale)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* Step 0 — The Concept */}
          <Link
            href="/concept"
            className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/30 transition-colors"
          >
            <span className="text-xl shrink-0">🏗️</span>
            <div className="min-w-0">
              <div className="text-xs text-[var(--muted)]">
                Step 0
              </div>
              <div className="text-sm font-medium text-[var(--foreground)] truncate">
                {locale === "es" ? "El Concepto" : "The Concept"}
              </div>
            </div>
          </Link>
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/30 transition-colors"
            >
              <span className="text-xl shrink-0">{step.icon}</span>
              <div className="min-w-0">
                <div className="text-xs text-[var(--muted)]">
                  Step {step.number}
                </div>
                <div className="text-sm font-medium text-[var(--foreground)] truncate">
                  {step.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
