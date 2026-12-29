import { NextResponse } from "next/server";
import { getActiveExperimentConfig } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const localeParam = url.searchParams.get("locale") ?? "en";
  const locale = isLocale(localeParam) ? localeParam : "en";
  const config = await getActiveExperimentConfig(locale);
  return NextResponse.json(config, {
    headers: { "Cache-Control": "no-store" },
  });
}
