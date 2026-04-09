"use client";

import type { GuideStep, Locale } from "@/lib/types";
import { t, tReplace } from "@/lib/i18n";
import CommandBlock from "./CommandBlock";
import VerificationBlock from "./VerificationBlock";
import TipsList from "./TipsList";
import RelationshipDiagram from "./RelationshipDiagram";

interface Props {
  step: GuideStep;
  isComplete: boolean;
  onMarkComplete: () => void;
  locale: Locale;
}

export default function StepCard({
  step,
  isComplete,
  onMarkComplete,
  locale,
}: Props) {
  return (
    <article className="max-w-2xl w-full">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{step.icon}</span>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
            {tReplace("stepOf", locale, {
              current: step.number,
              total: 9,
            })}
          </span>
          <span className="text-xs text-[var(--muted)]">
            {tReplace("minutesEstimate", locale, {
              minutes: step.estimatedMinutes,
            })}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-[var(--foreground)] leading-tight">
          {step.title}
        </h2>
        <p className="text-[var(--muted)] mt-1">{step.subtitle}</p>
      </div>

      {/* Relationship diagram for Step 1 — at the top */}
      {step.id === "what-is-claude-code" && (
        <RelationshipDiagram locale={locale} />
      )}

      {/* Analogy */}
      <div className="mb-5 p-4 rounded-xl bg-[var(--accent)]/5 border border-[var(--accent)]/15">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-sm">🏗️</span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {t("analogyLabel", locale)}
          </span>
        </div>
        <p className="text-sm text-[var(--foreground)]/80 leading-relaxed italic">
          {step.analogy}
        </p>
      </div>

      {/* Explanation */}
      <div className="text-sm text-[var(--foreground)]/80 leading-relaxed mb-6 whitespace-pre-line">
        {step.explanation}
      </div>

      {/* Commands */}
      {step.commands.length > 0 && (
        <div className="mb-4">
          {step.commands.map((cmd, i) => (
            <CommandBlock key={i} {...cmd} />
          ))}
        </div>
      )}

      {/* Verification — skip for "The System" step */}
      {step.id !== "what-is-claude-code" && (
        <VerificationBlock {...step.verification} locale={locale} />
      )}

      {/* Tips */}
      {step.tips && step.tips.length > 0 && (
        <TipsList tips={step.tips} locale={locale} />
      )}

      {/* Links */}
      {step.links && step.links.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2">
            {t("usefulLinks", locale)}
          </h4>
          <div className="flex flex-wrap gap-2">
            {step.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--accent)] hover:bg-[var(--accent)]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Mark Complete */}
      <div className="mt-8">
        <button
          onClick={onMarkComplete}
          disabled={isComplete}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
            isComplete
              ? "bg-[var(--success)]/15 text-[var(--success)] cursor-default"
              : "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          }`}
        >
          {isComplete ? (
            <span className="flex items-center gap-2">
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
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {t("completed", locale)}
            </span>
          ) : (
            t("markComplete", locale)
          )}
        </button>
      </div>
    </article>
  );
}
