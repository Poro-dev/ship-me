"use client";

import type { Locale } from "@/lib/types";

interface Props {
  locale: Locale;
}

const data = {
  en: {
    youLabel: "YOU",
    youDesc: "Describe what you want",
    houseLabel: "YOUR APP",
    houseDesc: "Live on the internet",
    layers: [
      {
        house: { label: "The Architect", desc: "Designs the house from your description" },
        tool: { label: "Claude Code", icon: "🧠", desc: "AI coding assistant that lives in your terminal" },
        color: "var(--accent)",
      },
      {
        house: { label: "The Workbench", desc: "Where the architect drafts and refines" },
        tool: { label: "VS Code", icon: "💻", desc: "Your code editor" },
        color: "#22d3ee",
      },
      {
        house: { label: "The Building Specs", desc: "Materials, standards, special instructions" },
        tool: { label: "CLAUDE.md", icon: "📝", desc: "A file that tells Claude about your project" },
        color: "#f59e0b",
      },
      {
        house: { label: "The Land Registry", desc: "Plans filed, every version tracked" },
        tool: { label: "GitHub", icon: "🔑", desc: "Where your code is stored and version-controlled" },
        color: "#a78bfa",
      },
      {
        house: { label: "The Construction Crew", desc: "Plumbing, wiring, connecting to the grid" },
        tool: { label: "ShipMe MCP", icon: "🔌", desc: "Plugin that handles deploying, secrets, and status" },
        color: "#34d399",
      },
      {
        house: { label: "The Lot & Neighborhood", desc: "Land with utilities, connected to the world" },
        tool: { label: "Vercel", icon: "▲", desc: "Free cloud hosting for your app" },
        color: "#f472b6",
      },
    ],
  },
  es: {
    youLabel: "VOS",
    youDesc: "Describis lo que queres",
    houseLabel: "TU APP",
    houseDesc: "En vivo en internet",
    layers: [
      {
        house: { label: "El Arquitecto", desc: "Disena la casa a partir de tu descripcion" },
        tool: { label: "Claude Code", icon: "🧠", desc: "Asistente de codigo con IA que vive en tu terminal" },
        color: "var(--accent)",
      },
      {
        house: { label: "La Mesa de Trabajo", desc: "Donde el arquitecto dibuja y refina" },
        tool: { label: "VS Code", icon: "💻", desc: "Tu editor de codigo" },
        color: "#22d3ee",
      },
      {
        house: { label: "Las Especificaciones", desc: "Materiales, estandares, instrucciones especiales" },
        tool: { label: "CLAUDE.md", icon: "📝", desc: "Un archivo que le cuenta a Claude sobre tu proyecto" },
        color: "#f59e0b",
      },
      {
        house: { label: "El Registro de Planos", desc: "Planos archivados, cada version rastreada" },
        tool: { label: "GitHub", icon: "🔑", desc: "Donde se guarda tu codigo con control de versiones" },
        color: "#a78bfa",
      },
      {
        house: { label: "La Cuadrilla", desc: "Plomeria, cableado, conexion a la red" },
        tool: { label: "ShipMe MCP", icon: "🔌", desc: "Plugin que maneja deploy, secretos y estado" },
        color: "#34d399",
      },
      {
        house: { label: "El Terreno y Barrio", desc: "Terreno con servicios, conectado al mundo" },
        tool: { label: "Vercel", icon: "▲", desc: "Hosting gratis para tu app" },
        color: "#f472b6",
      },
    ],
  },
};

export default function AnalogyDiagram({ locale }: Props) {
  const d = data[locale];

  return (
    <div className="w-full max-w-4xl mx-auto my-10">
      {/* YOU node with column headers on the sides */}
      <div className="hidden sm:grid sm:grid-cols-[1fr_auto_1fr] items-center mb-2 px-2">
        <div className="text-center">
          <div className="text-2xl mb-1">🏠</div>
          <div className="text-sm font-bold text-[var(--foreground)]">
            {locale === "es" ? "Construir una casa" : "Building a house"}
          </div>
          <div className="text-xs text-[var(--muted)]">
            {locale === "es" ? "La analogia" : "The analogy"}
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="px-5 py-2.5 rounded-2xl bg-[var(--foreground)] text-[var(--background)] text-center">
            <div className="text-sm font-bold">{d.youLabel}</div>
            <div className="text-xs opacity-70">{d.youDesc}</div>
          </div>
          <svg width="24" height="32" viewBox="0 0 24 32" fill="none" className="mt-1">
            <path d="M12 0 L12 24 M6 18 L12 24 L18 18" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="text-center">
          <div className="text-2xl mb-1">💻</div>
          <div className="text-sm font-bold text-[var(--foreground)]">
            {locale === "es" ? "Construir software" : "Building software"}
          </div>
          <div className="text-xs text-[var(--muted)]">
            {locale === "es" ? "Lo que realmente usas" : "What you actually use"}
          </div>
        </div>
      </div>

      {/* Mobile: YOU node */}
      <div className="sm:hidden flex justify-center mb-2">
        <div className="px-5 py-2.5 rounded-2xl bg-[var(--foreground)] text-[var(--background)] text-center">
          <div className="text-sm font-bold">{d.youLabel}</div>
          <div className="text-xs opacity-70">{d.youDesc}</div>
        </div>
      </div>
      <div className="sm:hidden flex justify-center mb-2">
        <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
          <path d="M12 0 L12 24 M6 18 L12 24 L18 18" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Layers */}
      <div className="space-y-2">
        {d.layers.map((layer, i) => (
          <div key={i} className="relative">
            {/* Desktop: side-by-side with connector */}
            <div className="hidden sm:grid sm:grid-cols-[1fr_60px_1fr] items-center gap-0">
              {/* House side */}
              <div
                className="p-3.5 rounded-xl border-l-[3px] bg-[var(--surface)] border border-[var(--border)]"
                style={{ borderLeftColor: layer.color }}
              >
                <div className="text-sm font-semibold text-[var(--foreground)]">{layer.house.label}</div>
                <div className="text-xs text-[var(--muted)] mt-0.5">{layer.house.desc}</div>
              </div>

              {/* Connector */}
              <div className="flex items-center justify-center">
                <svg width="60" height="20" viewBox="0 0 60 20" fill="none">
                  <line x1="0" y1="10" x2="50" y2="10" stroke={layer.color} strokeWidth="2" strokeDasharray="4 3" opacity="0.5" />
                  <circle cx="54" cy="10" r="4" fill={layer.color} opacity="0.7" />
                </svg>
              </div>

              {/* Tool side */}
              <div
                className="p-3.5 rounded-xl border-r-[3px] bg-[var(--surface)] border border-[var(--border)] flex items-start gap-3"
                style={{ borderRightColor: layer.color }}
              >
                <span className="text-xl shrink-0 mt-0.5">{layer.tool.icon}</span>
                <div>
                  <div className="text-sm font-bold text-[var(--foreground)]">{layer.tool.label}</div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">{layer.tool.desc}</div>
                </div>
              </div>
            </div>

            {/* Mobile: stacked card */}
            <div
              className="sm:hidden p-3.5 rounded-xl border-l-[3px] bg-[var(--surface)] border border-[var(--border)]"
              style={{ borderLeftColor: layer.color }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[var(--foreground)]">{layer.house.label}</div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">{layer.house.desc}</div>
                </div>
                <div className="shrink-0 px-2.5 py-1.5 rounded-lg bg-[var(--background)]">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{layer.tool.icon}</span>
                    <span className="text-xs font-bold text-[var(--foreground)]">{layer.tool.label}</span>
                  </div>
                  <div className="text-[10px] text-[var(--muted)] mt-0.5">{layer.tool.desc}</div>
                </div>
              </div>
            </div>

            {/* Vertical connector between layers */}
            {i < d.layers.length - 1 && (
              <div className="flex justify-center py-0.5">
                <svg width="2" height="8" viewBox="0 0 2 8">
                  <line x1="1" y1="0" x2="1" y2="8" stroke="var(--border)" strokeWidth="2" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Down arrow */}
      <div className="flex justify-center mt-2 mb-2">
        <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
          <path d="M12 0 L12 24 M6 18 L12 24 L18 18" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* APP node at bottom */}
      <div className="flex justify-center">
        <div className="px-5 py-2.5 rounded-2xl bg-[var(--success)] text-white text-center">
          <div className="text-sm font-bold">{d.houseLabel}</div>
          <div className="text-xs opacity-80">{d.houseDesc}</div>
        </div>
      </div>
    </div>
  );
}
