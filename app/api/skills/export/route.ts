import { getSkills } from "@/lib/content";
import { buildSkillsCsv, skillsFilename } from "@/lib/skills-export";
import { isLocale } from "@/lib/i18n";
import { logServerEventFromRequest } from "@/lib/analytics-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawLocale = url.searchParams.get("locale") ?? "en";
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const format = url.searchParams.get("format") ?? "csv";

  try {
    const skills = await getSkills(locale);
    await logServerEventFromRequest(request, {
      type: "skill_export",
      path: "/api/skills/export",
      locale,
    });

    if (format === "json") {
      return new Response(JSON.stringify({ locale, generatedAt: new Date().toISOString(), skills }, null, 2), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition": `attachment; filename="Donovan_Roberts_Skill_Matrix_${locale.toUpperCase()}.json"`,
          "Cache-Control": "private, no-store",
        },
      });
    }

    const csv = buildSkillsCsv(skills, locale);
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${skillsFilename(locale)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("skill export:", error);
    return new Response("Could not export the skill matrix.", { status: 500 });
  }
}
