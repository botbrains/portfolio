import { prisma } from "@/lib/prisma";
import { profile as profileSeed, experiences as experiencesSeed, skills as skillsSeed } from "@/content/resume";
import { saveResumeJsonAction } from "@/app/admin/actions";
import { AdminTextarea, primaryButton } from "@/components/admin/form-controls";

export const dynamic = "force-dynamic";

export default async function AdminResumePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  let data: unknown = {
    profile: profileSeed,
    experiences: experiencesSeed,
    skills: skillsSeed,
  };

  if (prisma) {
    try {
      const [profileRow, expRows, skillRows] = await Promise.all([
        prisma.profile.findUnique({ where: { id: "profile" }, include: { translations: true } }),
        prisma.experience.findMany({
          include: { translations: true },
          orderBy: { sortOrder: "asc" },
        }),
        prisma.skill.findMany({
          include: {
            translations: true,
            evidence: {
              orderBy: { sortOrder: "asc" },
              include: {
                experience: { select: { key: true } },
                project: { select: { slug: true } },
              },
            },
          },
          orderBy: { sortOrder: "asc" },
        }),
      ]);
      if (profileRow) {
        const tr = (locale: "en" | "es") => {
          const row = profileRow.translations.find((item) => item.locale === locale);
          return row
            ? {
                headline: row.headline,
                summary: row.summary,
                availability: row.availability,
                aiSummary: row.aiSummary,
                published: row.published,
              }
            : undefined;
        };
        data = {
          profile: {
            name: profileRow.name,
            email: profileRow.email,
            phone: profileRow.phone ?? "",
            location: profileRow.location,
            github: profileRow.github,
            website: profileRow.website,
            translations: { en: tr("en"), es: tr("es") },
          },
          experiences: expRows.map((exp) => ({
            key: exp.key,
            company: exp.company,
            location: exp.location,
            startDate: exp.startDate,
            endDate: exp.endDate,
            current: exp.current,
            sortOrder: exp.sortOrder,
            published: exp.published,
            translations: {
              en: exp.translations.find((item) => item.locale === "en")
                ? {
                    role: exp.translations.find((item) => item.locale === "en")!.role,
                    summary: exp.translations.find((item) => item.locale === "en")!.summary,
                    highlights: exp.translations.find((item) => item.locale === "en")!.highlights,
                  }
                : undefined,
              es: exp.translations.find((item) => item.locale === "es")
                ? {
                    role: exp.translations.find((item) => item.locale === "es")!.role,
                    summary: exp.translations.find((item) => item.locale === "es")!.summary,
                    highlights: exp.translations.find((item) => item.locale === "es")!.highlights,
                  }
                : undefined,
            },
          })),
          skills: skillRows.map((skill) => ({
            key: skill.key,
            category: skill.category,
            sortOrder: skill.sortOrder,
            translations: {
              en: skill.translations.find((item) => item.locale === "en")
                ? {
                    name: skill.translations.find((item) => item.locale === "en")!.name,
                    description: skill.translations.find((item) => item.locale === "en")!.description,
                  }
                : undefined,
              es: skill.translations.find((item) => item.locale === "es")
                ? {
                    name: skill.translations.find((item) => item.locale === "es")!.name,
                    description: skill.translations.find((item) => item.locale === "es")!.description,
                  }
                : undefined,
            },
            evidence: skill.evidence.map((evidence) => ({
              ...(evidence.experience?.key ? { experienceKey: evidence.experience.key } : {}),
              ...(evidence.project?.slug ? { projectSlug: evidence.project.slug } : {}),
              noteEn: evidence.noteEn,
              noteEs: evidence.noteEs,
            })),
          })),
        };
      }
    } catch (error) {
      console.error("admin resume load:", error);
    }
  }

  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Content</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Resume and skills</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        One structured record powers the public resume, recruiter view, generated PDFs, and skill-matrix exports.
        Saving replaces the profile, experiences, and skills with the JSON below; evidence may reference an existing project slug or an experience key.
        Project slugs must already exist. Spanish translations can be published independently.
      </p>
      {saved ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          Resume and skills saved.
        </p>
      ) : null}
      {!prisma ? (
        <p className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
          Read-only seed preview. Connect the database to save changes.
        </p>
      ) : null}
      <form action={saveResumeJsonAction} className="mt-6">
        <AdminTextarea
          name="json"
          rows={38}
          defaultValue={JSON.stringify(data, null, 2)}
          readOnly={!prisma}
          className="font-mono text-xs leading-6"
          spellCheck={false}
        />
        <div className="mt-4 flex items-center gap-3">
          <button type="submit" className={primaryButton} disabled={!prisma}>
            Save resume and skills
          </button>
          <span className="text-xs text-muted">Tip: keep a copy of this JSON before large edits.</span>
        </div>
      </form>
    </div>
  );
}
