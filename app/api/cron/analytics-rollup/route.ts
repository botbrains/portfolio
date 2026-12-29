import { NextResponse } from "next/server";
import { rollupAnalytics } from "@/lib/analytics-server";
import { isCronAuthorized } from "@/lib/cron";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await rollupAnalytics();
  return NextResponse.json(result);
}
