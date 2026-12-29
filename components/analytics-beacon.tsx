"use client";

import { useEffect, useMemo, useRef } from "react";

interface AnalyticsProps {
  locale: "en" | "es";
  path: string;
  experimentKey?: string | null;
  variantKey?: string | null;
  projectSlug?: string | null;
}

interface QueuedEvent {
  type: string;
  path: string;
  locale?: string;
  projectSlug?: string;
  experimentKey?: string;
  variantKey?: string;
  referrerHost?: string;
  metadata?: Record<string, unknown>;
}

function measurementAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.localStorage.getItem("portfolio-optout") === "1") return false;
  } catch {
    // Storage can be blocked; continue with other privacy checks.
  }
  const nav = navigator as Navigator & {
    globalPrivacyControl?: boolean;
    doNotTrack?: string;
  };
  if (nav.globalPrivacyControl) return false;
  if (nav.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1") {
    return false;
  }
  return true;
}

function send(event: QueuedEvent) {
  const payload = JSON.stringify(event);
  const blob = new Blob([payload], { type: "application/json" });
  if (navigator.sendBeacon && navigator.sendBeacon("/api/events", blob)) return;
  void fetch("/api/events", {
    method: "POST",
    body: payload,
    headers: { "Content-Type": "application/json" },
    keepalive: true,
  }).catch(() => undefined);
}

export function AnalyticsBeacon({
  locale,
  path,
  experimentKey,
  variantKey,
  projectSlug,
}: AnalyticsProps) {
  const milestones = useRef(new Set<number>());
  const engagedSeconds = useRef(0);
  const lastScrollCheck = useRef(0);
  const baseEvent = useMemo<QueuedEvent>(() => {
    return {
      type: "pageview",
      path,
      locale,
      ...(experimentKey ? { experimentKey } : {}),
      ...(variantKey ? { variantKey } : {}),
      ...(projectSlug ? { projectSlug } : {}),
    };
  }, [locale, path, experimentKey, variantKey, projectSlug]);

  useEffect(() => {
    if (!measurementAllowed()) return;
    const referrerHost = (() => {
      try {
        return document.referrer ? new URL(document.referrer).hostname : undefined;
      } catch {
        return undefined;
      }
    })();
    send({ ...baseEvent, referrerHost });

    function onScroll() {
      const now = Date.now();
      if (now - lastScrollCheck.current < 250) return;
      lastScrollCheck.current = now;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height <= 0) return;
      const percent = Math.min(100, Math.round((window.scrollY / height) * 100));
      for (const milestone of [25, 50, 75, 100]) {
        if (percent >= milestone && !milestones.current.has(milestone)) {
          milestones.current.add(milestone);
          send({
            ...baseEvent,
            type: "scroll",
            metadata: { percent: milestone },
          });
        }
      }
    }

    function onClick(event: MouseEvent) {
      const target = (event.target as Element | null)?.closest("[data-track]");
      if (!target) return;
      const type = target.getAttribute("data-track");
      if (!type) return;
      const label = target.getAttribute("data-track-label") ?? undefined;
      const project =
        target.getAttribute("data-project-slug") ?? projectSlug ?? undefined;
      const href =
        target instanceof HTMLAnchorElement ? target.href : undefined;
      send({
        ...baseEvent,
        type,
        ...(project ? { projectSlug: project } : {}),
        metadata: {
          ...(label ? { label } : {}),
          ...(href ? { href: href.slice(0, 500) } : {}),
        },
      });
    }

    function tick() {
      if (document.visibilityState !== "visible") return;
      engagedSeconds.current += 15;
      send({
        ...baseEvent,
        type: "engaged",
        metadata: { seconds: engagedSeconds.current },
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    const timer = window.setInterval(tick, 15_000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      window.clearInterval(timer);
    };
  }, [baseEvent, projectSlug]);

  return null;
}
