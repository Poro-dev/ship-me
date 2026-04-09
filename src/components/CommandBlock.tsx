"use client";

import type { CommandBlock as CommandBlockType } from "@/lib/types";
import CopyButton from "./CopyButton";

// Parses markdown-style links [text](url) into React elements
function renderWithLinks(text: string) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <a
        key={match.index}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
      >
        {match[1]}
      </a>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

export default function CommandBlock({ label, command, note, type = "terminal", bullets }: CommandBlockType) {
  // Instruction type — no black box, clean text with optional bullets
  if (type === "instruction") {
    return (
      <div className="mb-4">
        <div className="text-sm font-medium text-[var(--foreground)] mb-1.5">
          {renderWithLinks(label)}
        </div>
        {bullets && bullets.length > 0 && (
          <ul className="ml-4 space-y-1">
            {bullets.map((bullet, i) => (
              <li key={i} className="text-sm text-[var(--foreground)]/80 leading-relaxed flex items-start gap-2">
                <span className="text-[var(--accent)] mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span>{renderWithLinks(bullet)}</span>
              </li>
            ))}
          </ul>
        )}
        {note && (
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed ml-4">
            {renderWithLinks(note)}
          </p>
        )}
      </div>
    );
  }

  // Terminal type — black box with copy button
  return (
    <div className="mb-3">
      <div className="text-sm font-medium text-[var(--foreground)] mb-1.5">
        {renderWithLinks(label)}
      </div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] mb-1">
        💻 Using the terminal
      </div>
      <div className="relative rounded-lg bg-[#1e1e2e] dark:bg-[#0d0d14] border border-[var(--border)] overflow-hidden">
        <div className="flex items-start justify-between gap-2 p-3">
          <pre className="flex-1 overflow-x-auto text-sm leading-relaxed font-mono text-[#e2e8f0] whitespace-pre-wrap break-all">
            <code>{command}</code>
          </pre>
          <CopyButton text={command} />
        </div>
      </div>
      {note && (
        <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
          {renderWithLinks(note)}
        </p>
      )}
    </div>
  );
}
