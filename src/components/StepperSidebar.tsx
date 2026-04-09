"use client";

import type { GuideStep, Locale } from "@/lib/types";

interface Props {
  steps: GuideStep[];
  currentStepId: string;
  completedSteps: string[];
  onStepClick: (stepId: string) => void;
  locale: Locale;
}

export default function StepperSidebar({
  steps,
  currentStepId,
  completedSteps,
  onStepClick,
  locale,
}: Props) {
  return (
    <nav aria-label="Guide steps">
      {/* Desktop: vertical list */}
      <div className="hidden md:block w-64 shrink-0">
        <ul className="space-y-1 sticky top-20">
          {steps.map((step) => {
            const isCurrent = step.id === currentStepId;
            const isComplete = completedSteps.includes(step.id);

            return (
              <li key={step.id}>
                <button
                  onClick={() => onStepClick(step.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-3 ${
                    isCurrent
                      ? "bg-[var(--accent)]/10 text-[var(--accent)] font-medium"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium border ${
                      isComplete
                        ? "bg-[var(--success)] border-[var(--success)] text-white"
                        : isCurrent
                        ? "border-[var(--accent)] text-[var(--accent)]"
                        : "border-[var(--border)] text-[var(--muted)]"
                    }`}
                  >
                    {isComplete ? (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </span>
                  <span className="truncate">{step.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile: horizontal scrollable strip */}
      <div className="md:hidden overflow-x-auto pb-2 mb-4 -mx-4 px-4">
        <div className="flex gap-2 min-w-max">
          {steps.map((step) => {
            const isCurrent = step.id === currentStepId;
            const isComplete = completedSteps.includes(step.id);

            return (
              <button
                key={step.id}
                onClick={() => onStepClick(step.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isCurrent
                    ? "bg-[var(--accent)] text-white"
                    : isComplete
                    ? "bg-[var(--success)]/15 text-[var(--success)]"
                    : "bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)]"
                }`}
              >
                {isComplete ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <span>{step.number}</span>
                )}
                <span>{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
