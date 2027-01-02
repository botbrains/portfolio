"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import type { Locale } from "@/content/types";
import { playgrounds } from "@/content/playgrounds";

export function Playground({
  title,
  language = "html",
  code,
  codeId,
  locale = "en",
}: {
  title: string;
  language?: string;
  code?: string;
  codeId?: string;
  locale?: Locale;
}) {
  const [running, setRunning] = useState(false);
  const [runId, setRunId] = useState(0);
  const resolvedCode = codeId ? (playgrounds[codeId] ?? "") : (code ?? "");
  function run() {
    if (!running) {
      setRunning(true);
      return;
    }
    setRunId((value) => value + 1);
  }
  const labels =
    locale === "es"
      ? {
          run: "Ejecutar ejemplo",
          rerun: "Reiniciar",
          hint: "Se ejecuta en un marco aislado. No puede acceder a esta página.",
          code: "Ver código",
          sandbox: "Playground de código aislado",
        }
      : {
          run: "Run example",
          rerun: "Restart",
          hint: "Runs in a sandboxed frame. It cannot access this page.",
          code: "View code",
          sandbox: "Sandboxed code playground",
        };
  return (
    <div className="window-frame not-prose my-8 rounded-2xl p-[2px]">
      <div className="overflow-hidden rounded-[0.875rem] bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <p className="text-sm font-semibold text-ink">{title}</p>
          <p className="mt-0.5 text-xs text-muted">{labels.hint}</p>
        </div>
        <button
          type="button"
          onClick={run}
          className="button-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          data-track="demo_open"
          data-track-label={title}
        >
          {running ? (
            <RotateCcw className="h-4 w-4" aria-hidden />
          ) : (
            <Play className="h-4 w-4" aria-hidden />
          )}
          {running ? labels.rerun : labels.run}
        </button>
      </div>
      {running ? (
        <iframe
          key={runId}
          title={`${labels.sandbox}: ${title}`}
          srcDoc={resolvedCode}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          className="h-[280px] w-full border-0 bg-[#0f172a]"
        />
      ) : (
        <div className="preview-dots relative flex h-[180px] items-center justify-center bg-[#0b0e17] p-6 text-center text-sm text-[#fff9f2]/70">
          {labels.hint}
        </div>
      )}
      <details className="border-t border-line px-5 py-3">
        <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {labels.code}
        </summary>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-xs leading-5 text-slate-100">
          <code data-language={language}>{resolvedCode}</code>
        </pre>
      </details>
      </div>
    </div>
  );
}
