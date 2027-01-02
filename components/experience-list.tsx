import type { Locale } from "@/content/types";
import type { ExperienceView } from "@/lib/content";
import { formatDateRange } from "@/lib/i18n";

export function ExperienceList({
  experiences,
  locale,
  limit,
  showHighlights = true,
}: {
  experiences: ExperienceView[];
  locale: Locale;
  limit?: number;
  showHighlights?: boolean;
}) {
  const visible = limit ? experiences.slice(0, limit) : experiences;
  return (
    <div className="space-y-8">
      {visible.map((experience) => {
        const dates = formatDateRange(
          experience.startDate,
          experience.endDate,
          experience.current,
          locale,
        );
        return (
          <article
            key={experience.id}
            id={`experience-${experience.id}`}
            className="grid gap-3 border-t border-line pt-6 first:border-t-0 first:pt-0 md:grid-cols-[160px_1fr] md:gap-8"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {dates ? <p>{dates}</p> : null}
              {experience.location ? <p className="mt-1 font-normal normal-case tracking-normal">{experience.location}</p> : null}
            </div>
            <div>
              <h3 className="text-lg font-bold leading-snug text-ink">{experience.role}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{experience.company}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{experience.summary}</p>
              {showHighlights && experience.highlights.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm leading-6 text-ink/85">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
