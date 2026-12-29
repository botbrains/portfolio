"use client";

import { useEffect } from "react";

export function RecruiterLinkCookie({ linkId }: { linkId: string }) {
  useEffect(() => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `rl=${encodeURIComponent(linkId)}; Max-Age=${60 * 60 * 24 * 30}; Path=/; SameSite=Lax${secure}`;
  }, [linkId]);
  return null;
}
