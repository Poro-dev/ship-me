"use client";

import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";
import AnalogyDiagram from "./AnalogyDiagram";

interface Props {
  locale: Locale;
  onContinue: () => void;
}

const analogyMap = {
  en: [
    { icon: "🧠", role: "Claude Code", analogy: "The Architect", desc: "Designs and builds what you describe" },
    { icon: "💻", role: "VS Code", analogy: "The Workbench", desc: "Where the architect works" },
    { icon: "🔑", role: "GitHub", analogy: "The Land Registry", desc: "Where plans are filed and versioned" },
    { icon: "▲", role: "Vercel", analogy: "The Lot & Neighborhood", desc: "Where your house stands, connected to the world" },
    { icon: "🔌", role: "ShipMe MCP", analogy: "The Construction Crew", desc: "Plumbing, wiring, connecting to the grid" },
    { icon: "📝", role: "CLAUDE.md", analogy: "The Building Specs", desc: "Tells the crew what kind of house this is" },
  ],
  es: [
    { icon: "🧠", role: "Claude Code", analogy: "El Arquitecto", desc: "Disena y construye lo que vos describis" },
    { icon: "💻", role: "VS Code", analogy: "La Mesa de Trabajo", desc: "Donde trabaja el arquitecto" },
    { icon: "🔑", role: "GitHub", analogy: "El Registro de Planos", desc: "Donde se archivan y versionan los planos" },
    { icon: "▲", role: "Vercel", analogy: "El Terreno y Barrio", desc: "Donde se para tu casa, conectada al mundo" },
    { icon: "🔌", role: "ShipMe MCP", analogy: "La Cuadrilla", desc: "Plomeria, cableado, conexion a la red" },
    { icon: "📝", role: "CLAUDE.md", analogy: "Las Especificaciones", desc: "Le dice a la cuadrilla que tipo de casa es" },
  ],
};

export default function SystemOverview({ locale, onContinue }: Props) {
  const items = analogyMap[locale];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium mb-4">
          <span>🏗️</span>
          {t("analogyLabel", locale)}
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] tracking-tight mb-3">
          {t("systemOverviewTitle", locale)}
        </h2>
        <p className="text-[var(--muted)] leading-relaxed max-w-lg mx-auto">
          {t("systemOverviewSubtitle", locale)}
        </p>
      </div>

      {/* Main analogy text */}
      {(() => {
        const parts = t("systemOverviewBody", locale).split("|");
        return (
          <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] mb-8 space-y-3">
            <p className="text-base font-bold text-[var(--foreground)]">
              {parts[0]}
            </p>
            <p className="text-sm text-[var(--foreground)]/80 leading-relaxed">
              {parts[1]}
            </p>
            <p className="text-sm text-[var(--foreground)]/80 leading-relaxed italic">
              {parts[2]}
            </p>
          </div>
        );
      })()}

      {/* Diagram */}
      <AnalogyDiagram locale={locale} />

      {/* Continue button */}
      <div className="text-center">
        <button
          onClick={onContinue}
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
        </button>
      </div>
    </div>
  );
}
