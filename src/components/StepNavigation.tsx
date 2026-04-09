"use client";

import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";

interface Props {
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  locale: Locale;
}

export default function StepNavigation({
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  locale,
}: Props) {
  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--border)]">
      <button
        onClick={onPrev}
        disabled={!hasPrev}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          hasPrev
            ? "text-[var(--foreground)] hover:bg-[var(--border)]"
            : "text-[var(--muted)] cursor-not-allowed opacity-50"
        }`}
      >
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
          <path d="M15 18l-6-6 6-6" />
        </svg>
        {t("prevStep", locale)}
      </button>

      <button
        onClick={onNext}
        disabled={!hasNext}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          hasNext
            ? "text-[var(--foreground)] hover:bg-[var(--border)]"
            : "text-[var(--muted)] cursor-not-allowed opacity-50"
        }`}
      >
        {t("nextStep", locale)}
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
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
