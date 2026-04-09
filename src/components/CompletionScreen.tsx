"use client";

import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";

interface Props {
  onReset: () => void;
  locale: Locale;
}

export default function CompletionScreen({ onReset, locale }: Props) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 relative overflow-hidden">
      {/* CSS-only confetti */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full animate-[confetti_3s_ease-out_forwards]"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `-5%`,
              backgroundColor: [
                "#6366f1",
                "#22c55e",
                "#f59e0b",
                "#ef4444",
                "#3b82f6",
                "#ec4899",
              ][i % 6],
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="text-6xl mb-6">
        {"\u{1F389}"}
      </div>
      <h2 className="text-3xl font-bold text-[var(--foreground)] mb-3">
        {t("allComplete", locale)}
      </h2>
      <p className="text-lg text-[var(--muted)] mb-2 max-w-md">
        {t("allCompleteSubtitle", locale)}
      </p>
      <p className="text-sm text-[var(--muted)] mb-8 max-w-md">
        {t("allCompleteDescription", locale)}
      </p>
      <button
        onClick={onReset}
        className="px-5 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
      >
        {t("resetProgress", locale)}
      </button>
    </div>
  );
}
