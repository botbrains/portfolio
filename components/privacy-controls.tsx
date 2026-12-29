"use client";

import { useEffect, useState } from "react";

export function PrivacyControls({
  optOutLabel,
  optInLabel,
  savedLabel,
}: {
  optOutLabel: string;
  optInLabel: string;
  savedLabel: string;
}) {
  const [optedOut, setOptedOut] = useState(false);
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOptedOut(window.localStorage.getItem("portfolio-optout") === "1");
    setReady(true);
  }, []);

  function toggle() {
    const next = !optedOut;
    setOptedOut(next);
    if (next) window.localStorage.setItem("portfolio-optout", "1");
    else window.localStorage.removeItem("portfolio-optout");
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }

  return (
    <div className="not-prose mt-6 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={toggle}
        disabled={!ready}
        className="inline-flex rounded-full border border-line bg-panel px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent disabled:opacity-60"
      >
        {optedOut ? optInLabel : optOutLabel}
      </button>
      <span className="text-sm text-muted" role="status">
        {saved ? savedLabel : ""}
      </span>
    </div>
  );
}
