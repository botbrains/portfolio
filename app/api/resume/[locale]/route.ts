import { renderResumePdf, resumeFilename } from "@/lib/resume-pdf";
import { isLocale } from "@/lib/i18n";
import { logServerEventFromRequest } from "@/lib/analytics-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ locale: string }> },
) {
  const { locale: rawLocale } = await context.params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  try {
    const pdf = await renderResumePdf(locale);
    await logServerEventFromRequest(request, {
      type: "resume_download",
      path: `/api/resume/${locale}`,
      locale,
    });
    return new Response(pdf as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${resumeFilename(locale)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("resume pdf:", error);
    return new Response("Could not generate the resume PDF.", { status: 500 });
  }
}
