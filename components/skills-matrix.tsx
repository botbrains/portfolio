import Link from "next/link";
import type { Locale } from "@/content/types";
import type { SkillView } from "@/lib/content";
import { skillCategoryLabel, skillCategoryOrder } from "@/lib/skill-labels";
import { t } from "@/lib/i18n";

export function SkillsMatrix({
  skills,
  locale,
  showEvidence = true,
}: {
  skills: SkillView[];
  locale: Locale;
  showEvidence?: boolean;
}) {
  return (
    <div className="space-y-10">
      {skillCategoryOrder.map((category) => {
        const group = skills.filter((skill) => skill.category === category);
        if (group.length === 0) return null;
        return (
          <section key={category}>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {skillCategoryLabel(category, locale)}
            </h3>
            <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-panel">
              {group.map((skill) => (
                <div key={skill.key} className="p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-ink">{skill.name}</h4>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{skill.description}</p>
                  {showEvidence && skill.evidence.length > 0 ? (
                    <ul className="mt-3 space-y-1.5">
                      {skill.evidence.map((evidence, index) => (
                        <li key={`${skill.key}-${index}`} className="text-xs leading-5 text-ink/75">
                          <span className="font-semibold text-ink">{t(locale, "resume.evidence")}:</span>{" "}
                          {evidence.label ? (
                            evidence.href ? (
                              <Link href={evidence.href} className="underline decoration-accent/40 underline-offset-2 hover:text-accent">
                                {evidence.label}
                              </Link>
                            ) : (
                              <span className="font-semibold text-ink">{evidence.label}</span>
                            )
                          ) : null}
                          {evidence.label ? " — " : ""}
                          {evidence.detail}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
