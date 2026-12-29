"use client";

import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";

export function DemoFrame({
  title,
  src,
  eyebrow,
  launchLabel,
  loadingLabel,
  readyLabel,
  note,
  externalLabel,
}: {
  title: string;
  src: string;
  eyebrow: string;
  launchLabel: string;
  loadingLabel: string;
  readyLabel: string;
  note: string;
  externalLabel: string;
}) {
  const [requested, setRequested] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{title}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRequested(true)}
            disabled={loaded}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-ink transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-default disabled:opacity-80"
            data-track="demo_open"
            data-track-label={title}
          >
            <Play className="h-4 w-4" aria-hidden />
            {loaded ? readyLabel : requested ? loadingLabel : launchLabel}
          </button>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            data-track="outbound_click"
            data-track-label={`${title} — external`}
          >
            {externalLabel}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
        {requested ? (
          <iframe
            src={src}
            title={title}
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200">
              <Play className="h-6 w-6" aria-hidden />
            </div>
            <p className="max-w-md font-serif text-2xl text-white">{title}</p>
            <p className="max-w-md text-sm leading-6 text-slate-300">{note}</p>
          </div>
        )}
      </div>
      <p className="border-t border-line px-5 py-3 text-xs leading-5 text-muted">{note}</p>
    </div>
  );
}
