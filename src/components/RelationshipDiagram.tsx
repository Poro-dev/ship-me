"use client";

import type { Locale } from "@/lib/types";

interface Props {
  locale: Locale;
}

const data = {
  en: {
    title: "How it all connects",
    subtitle: "ShipMe MCP sits in the middle, connecting all the tools so you don't have to.",
    youLabel: "YOU",
    youDesc: "Just ask Claude",
    center: { label: "ShipMe MCP", icon: "🔌", desc: "Orchestrates everything post-setup" },
    claude: { label: "Claude Code", icon: "🧠", desc: "Your genie — tell it what you want, it makes it happen" },
    github: { label: "GitHub", icon: "🔑", desc: "Stores your code, tracks every change" },
    vercel: { label: "Vercel", icon: "▲", desc: "Puts your app live on the internet" },
    project: { label: "Your Project", icon: "📁", desc: "Your folder with all your files" },
    claudemd: { label: "CLAUDE.md", icon: "📝", desc: "A file in your folder that briefs Claude" },
  },
  es: {
    title: "Como se conecta todo",
    subtitle: "ShipMe MCP esta en el medio, conectando todas las herramientas para que vos no tengas que hacerlo.",
    youLabel: "VOS",
    youDesc: "Solo pedile a Claude",
    center: { label: "ShipMe MCP", icon: "🔌", desc: "Orquesta todo despues del setup" },
    claude: { label: "Claude Code", icon: "🧠", desc: "Tu genio — le decis que queres y lo hace realidad" },
    github: { label: "GitHub", icon: "🔑", desc: "Guarda tu codigo, rastrea cada cambio" },
    vercel: { label: "Vercel", icon: "▲", desc: "Pone tu app en vivo en internet" },
    project: { label: "Tu Proyecto", icon: "📁", desc: "Tu carpeta con todos tus archivos" },
    claudemd: { label: "CLAUDE.md", icon: "📝", desc: "Un archivo en tu carpeta que le da contexto a Claude" },
  },
};

function Node({ icon, label, desc, borderColor, bgColor }: { icon: string; label: string; desc: string; borderColor: string; bgColor: string }) {
  return (
    <div className="px-3 py-2.5 rounded-xl border text-center" style={{ borderColor, backgroundColor: bgColor }}>
      <span className="text-lg">{icon}</span>
      <div className="text-xs font-bold text-[var(--foreground)] mt-1">{label}</div>
      <div className="text-[10px] text-[var(--muted)] mt-0.5 leading-tight">{desc}</div>
    </div>
  );
}

export default function RelationshipDiagram({ locale }: Props) {
  const d = data[locale];

  return (
    <div className="w-full max-w-2xl mx-auto my-6">
      <div className="text-center mb-5">
        <h3 className="text-lg font-bold text-[var(--foreground)]">{d.title}</h3>
        <p className="text-xs text-[var(--muted)]">{d.subtitle}</p>
      </div>

      {/* Flow: YOU → Claude → ShipMe → [GitHub, Vercel, Project, CLAUDE.md] */}
      <div className="flex flex-col items-center gap-0">

        {/* YOU */}
        <div className="px-4 py-2 rounded-2xl bg-[var(--foreground)] text-[var(--background)] text-center">
          <div className="text-xs font-bold">{d.youLabel}</div>
          <div className="text-[10px] opacity-70">{d.youDesc}</div>
        </div>

        {/* Connector */}
        <div className="w-0.5 h-5 bg-[var(--muted)]" />

        {/* Claude Code */}
        <div className="w-56">
          <Node icon={d.claude.icon} label={d.claude.label} desc={d.claude.desc} borderColor="var(--accent)" bgColor="color-mix(in srgb, var(--accent) 5%, transparent)" />
        </div>

        {/* Connector */}
        <div className="w-0.5 h-5 bg-[var(--accent)]" />

        {/* ShipMe MCP — center hub */}
        <div className="w-60">
          <div className="px-4 py-3 rounded-2xl border-2 text-center" style={{ borderColor: "#34d399", backgroundColor: "color-mix(in srgb, #34d399 8%, transparent)" }}>
            <span className="text-xl">{d.center.icon}</span>
            <div className="text-sm font-bold text-[var(--foreground)] mt-1">{d.center.label}</div>
            <div className="text-[10px] text-[var(--muted)] mt-0.5">{d.center.desc}</div>
          </div>
        </div>

        {/* Connector — branch down */}
        <div className="w-0.5 h-4 bg-[#34d399]" />

        {/* Grouped box: the ecosystem ShipMe manages */}
        <div className="w-full max-w-md rounded-2xl border-2 border-dashed border-[var(--border)] p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] text-center mb-2">
            {locale === "es" ? "Manejado por ShipMe" : "Managed by ShipMe"}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Node icon={d.github.icon} label={d.github.label} desc={d.github.desc} borderColor="#a78bfa" bgColor="color-mix(in srgb, #a78bfa 5%, transparent)" />
            <Node icon={d.vercel.icon} label={d.vercel.label} desc={d.vercel.desc} borderColor="#f472b6" bgColor="color-mix(in srgb, #f472b6 5%, transparent)" />
            <Node icon={d.project.icon} label={d.project.label} desc={d.project.desc} borderColor="var(--border)" bgColor="var(--surface)" />
            <Node icon={d.claudemd.icon} label={d.claudemd.label} desc={d.claudemd.desc} borderColor="#f59e0b" bgColor="color-mix(in srgb, #f59e0b 5%, transparent)" />
          </div>
        </div>

        {/* Connector to result */}
        <div className="w-0.5 h-5 bg-[var(--success)]" />

        {/* Result */}
        <div className="px-5 py-2.5 rounded-2xl bg-[var(--success)] text-white text-center">
          <div className="text-sm font-bold">{locale === "es" ? "TU APP" : "YOUR APP"}</div>
          <div className="text-xs opacity-80">{locale === "es" ? "En vivo en internet" : "Live on the internet"}</div>
        </div>
      </div>
    </div>
  );
}
