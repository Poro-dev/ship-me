import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";

interface Props {
  tips: string[];
  locale: Locale;
}

export default function TipsList({ tips, locale }: Props) {
  if (!tips.length) return null;

  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2 flex items-center gap-2">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-amber-500"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
        {t("tips", locale)}
      </h4>
      <ul className="space-y-1.5">
        {tips.map((tip, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm text-[var(--muted)] leading-relaxed"
          >
            <span className="shrink-0 mt-0.5 text-amber-500/70">&#8226;</span>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}
