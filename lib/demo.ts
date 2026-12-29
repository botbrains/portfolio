export const ALLOWED_DEMO_ORIGINS = ["https://one4.dev"] as const;

export function isAllowedDemoUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (ALLOWED_DEMO_ORIGINS as readonly string[]).includes(url.origin)
    );
  } catch {
    return false;
  }
}

export interface FrameCheckResult {
  ok: boolean;
  reason: string;
  status?: number;
  xFrameOptions?: string | null;
  frameAncestors?: string | null;
}

export async function checkFrameHeaders(url: string): Promise<FrameCheckResult> {
  if (!isAllowedDemoUrl(url)) {
    return {
      ok: false,
      reason: "Origin is not on the allowlist.",
    };
  }
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        "user-agent": "portfolio-embed-check/1.0",
        accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(8000),
    });
    if (response.body) {
      try {
        await response.body.cancel();
      } catch {
        // The response body is not needed; failing to cancel is harmless.
      }
    }
    if (!response.ok) {
      return {
        ok: false,
        reason: `The demo returned HTTP ${response.status}.`,
        status: response.status,
      };
    }
    const xFrameOptions = response.headers.get("x-frame-options");
    const csp = response.headers.get("content-security-policy") ?? "";
    const frameAncestorsMatch = csp.match(/frame-ancestors\s+([^;]+)/i);
    const frameAncestors = frameAncestorsMatch?.[1]?.trim() ?? null;
    if (xFrameOptions && /deny|sameorigin/i.test(xFrameOptions)) {
      return {
        ok: false,
        reason: `Blocked by X-Frame-Options: ${xFrameOptions}.`,
        status: response.status,
        xFrameOptions,
        frameAncestors,
      };
    }
    if (
      frameAncestors &&
      !/https:\/\/portfolio\.one4\.dev|\*/i.test(frameAncestors)
    ) {
      return {
        ok: false,
        reason: `Blocked by CSP frame-ancestors: ${frameAncestors}.`,
        status: response.status,
        xFrameOptions,
        frameAncestors,
      };
    }
    return {
      ok: true,
      reason: "No frame-blocking headers detected.",
      status: response.status,
      xFrameOptions,
      frameAncestors,
    };
  } catch (error) {
    return {
      ok: false,
      reason: error instanceof Error ? error.message : "Could not reach the demo.",
    };
  }
}

export async function checkLiveUrl(url: string): Promise<"ok" | "broken" | "unverified"> {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "broken";
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "user-agent": "portfolio-link-check/1.0" },
      signal: AbortSignal.timeout(8000),
    });
    if (response.body) {
      try {
        await response.body.cancel();
      } catch {
        // The status is enough for a link check.
      }
    }
    return response.status >= 200 && response.status < 400 ? "ok" : "broken";
  } catch {
    return "unverified";
  }
}
