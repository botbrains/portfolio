import Link from "next/link";
import type { Locale } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-24 border-t border-line bg-panel/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <Link
            href={localizedPath(locale, "home")}
            className="font-serif text-xl font-semibold text-ink"
          >
            Donovan Roberts
          </Link>
          <p className="mt-2 text-sm leading-6 text-muted">{t(locale, "footer.built")}</p>
          <p className="mt-2 text-xs text-muted">{t(locale, "footer.rights", { year: new Date().getFullYear() })}</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <Link href={localizedPath(locale, "projects")} className="hover:text-ink">
            {t(locale, "nav.work")}
          </Link>
          <Link href={localizedPath(locale, "blog")} className="hover:text-ink">
            {t(locale, "nav.writing")}
          </Link>
          <Link href={localizedPath(locale, "resume")} className="hover:text-ink">
            {t(locale, "nav.resume")}
          </Link>
          <Link href={localizedPath(locale, "recruiter")} className="hover:text-ink">
            {t(locale, "nav.recruiter")}
          </Link>
          <Link href={localizedPath(locale, "privacy")} className="hover:text-ink">
            {t(locale, "footer.privacy")}
          </Link>
          <Link
            href={localizedPath(locale, "project", { slug: "portfolio-platform" })}
            className="hover:text-ink"
          >
            {t(locale, "footer.howBuilt")}
          </Link>
          <a href="https://github.com/botbrains" className="hover:text-ink" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
