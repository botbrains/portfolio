import { NextResponse } from "next/server";
import { syncSelectedRepos } from "@/lib/github-sync";
import { isCronAuthorized } from "@/lib/cron";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await syncSelectedRepos();
  return NextResponse.json(result, {
    status: result.errors.length > 0 && result.synced === 0 ? 500 : 200,
  });
}
