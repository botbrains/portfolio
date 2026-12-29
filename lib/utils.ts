import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.one4.dev").replace(
    /\/$/,
    "",
  );
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function truncate(value: string, length: number): string {
  if (value.length <= length) return value;
  return `${value.slice(0, length - 1).trimEnd()}…`;
}

export function isBotUserAgent(userAgent: string | null): boolean {
  if (!userAgent) return true;
  return /bot|crawler|spider|crawling|facebookexternalhit|slurp|bingpreview|headless|lighthouse|pagespeed|vercel/i.test(
    userAgent,
  );
}

export function deviceFromUserAgent(userAgent: string | null): string {
  const value = (userAgent ?? "").toLowerCase();
  if (/ipad|tablet/.test(value)) return "tablet";
  if (/mobi|iphone|android/.test(value)) return "mobile";
  return "desktop";
}

export function safeReferrerHost(referrer: string | null): string | null {
  if (!referrer) return null;
  try {
    const url = new URL(referrer);
    return url.hostname.slice(0, 120);
  } catch {
    return null;
  }
}
