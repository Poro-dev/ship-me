"use client";

import type { VerificationCheck } from "@/lib/types";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";
import CopyButton from "./CopyButton";

interface Props extends VerificationCheck {
  locale: Locale;
}

export default function VerificationBlock({
  instruction,
  command,
  expectedOutput,
  locale,
}: Props) {
  return (
    <div className="rounded-lg border-2 border-[var(--accent)]/30 bg-[var(--accent)]/5 p-4 mt-4">
      <h4 className="text-sm font-semibold text-[var(--accent)] mb-2 flex items-center gap-2">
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
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
        {t("verification", locale)}
      </h4>
      <p className="text-sm text-[var(--foreground)] leading-relaxed">
        {instruction}
      </p>
      {command && (
        <div className="mt-3 relative rounded-lg bg-[#1e1e2e] dark:bg-[#0d0d14] border border-[var(--border)] overflow-hidden">
          <div className="flex items-start justify-between gap-2 p-3">
            <pre className="flex-1 overflow-x-auto text-sm font-mono text-[#e2e8f0]">
              <code>{command}</code>
            </pre>
            <CopyButton text={command} />
          </div>
        </div>
      )}
      {expectedOutput && (
        <p className="mt-2 text-xs text-[var(--muted)] italic leading-relaxed">
          {expectedOutput}
        </p>
      )}
    </div>
  );
}
