"use client";

import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";
import CommandBlock from "./CommandBlock";

interface Props {
  locale: Locale;
}

const workflows = {
  en: [
    {
      title: "Start a new project",
      commands: [
        { label: "Create project", command: "cd ~/Projects && npx create-next-app@latest my-new-app" },
        { label: "Enter project", command: "cd my-new-app" },
        { label: "Add CLAUDE.md", command: "claude", note: 'Tell Claude: "create a CLAUDE.md for this project"' },
        { label: "Deploy", command: "claude", note: 'Tell Claude: "ship it"' },
      ],
    },
    {
      title: "Work on an existing project",
      commands: [
        { label: "Open your project", command: "cd ~/Projects/my-project" },
        { label: "Start dev server", command: "npm run dev" },
        { label: "Open Claude Code", command: "claude", note: "Ask Claude to help you build features, fix bugs, or refactor code." },
      ],
    },
    {
      title: "Deploy your changes",
      commands: [
        { label: "From your project directory", command: "claude", note: 'Tell Claude: "deploy" or "ship it" — it handles git, GitHub, and Vercel automatically.' },
      ],
    },
    {
      title: "Add an API key or secret",
      commands: [
        { label: "From your project directory", command: "claude", note: 'Tell Claude: "set the environment variable GOOGLE_API_KEY to xyz" — it stores it on Vercel and locally.' },
      ],
    },
    {
      title: "Check deployment status",
      commands: [
        { label: "From your project directory", command: "claude", note: 'Tell Claude: "what\'s the status of this project?" — it checks git, Vercel, and secrets.' },
      ],
    },
  ],
  es: [
    {
      title: "Arrancar un proyecto nuevo",
      commands: [
        { label: "Crear proyecto", command: "cd ~/Projects && npx create-next-app@latest mi-nueva-app" },
        { label: "Entrar al proyecto", command: "cd mi-nueva-app" },
        { label: "Agregar CLAUDE.md", command: "claude", note: 'Decile a Claude: "crea un CLAUDE.md para este proyecto"' },
        { label: "Subir", command: "claude", note: 'Decile a Claude: "subilo"' },
      ],
    },
    {
      title: "Trabajar en un proyecto existente",
      commands: [
        { label: "Abrir tu proyecto", command: "cd ~/Projects/mi-proyecto" },
        { label: "Arrancar servidor de desarrollo", command: "npm run dev" },
        { label: "Abrir Claude Code", command: "claude", note: "Pedile a Claude que te ayude a armar features, arreglar bugs o refactorizar codigo." },
      ],
    },
    {
      title: "Subir tus cambios",
      commands: [
        { label: "Desde el directorio de tu proyecto", command: "claude", note: 'Decile a Claude: "deploy" o "subilo" — se encarga de git, GitHub y Vercel automaticamente.' },
      ],
    },
    {
      title: "Agregar una API key o secreto",
      commands: [
        { label: "Desde el directorio de tu proyecto", command: "claude", note: 'Decile a Claude: "seteame la variable de entorno GOOGLE_API_KEY con xyz" — la guarda en Vercel y localmente.' },
      ],
    },
    {
      title: "Ver el estado del deploy",
      commands: [
        { label: "Desde el directorio de tu proyecto", command: "claude", note: 'Decile a Claude: "cual es el estado de este proyecto?" — chequea git, Vercel y secretos.' },
      ],
    },
  ],
};

export default function CheatSheet({ locale }: Props) {
  const items = workflows[locale];

  return (
    <div className="max-w-2xl mx-auto mt-8 mb-4">
      <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">⚡</span>
          <h3 className="text-lg font-bold text-[var(--foreground)]">
            {t("cheatSheetTitle", locale)}
          </h3>
        </div>
        <p className="text-sm text-[var(--muted)] mb-6">
          {t("cheatSheetSubtitle", locale)}
        </p>

        <div className="space-y-6">
          {items.map((workflow, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                {workflow.title}
              </h4>
              {workflow.commands.map((cmd, j) => (
                <CommandBlock key={j} {...cmd} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
