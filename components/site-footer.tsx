import Link from "next/link";
import type { Locale } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";
import { WavyDivider } from "@/components/wavy-divider";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="relative mt-24 bg-panel/40">
      <WavyDivider className="opacity-90" />
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-12 text-center sm:px-6">
        <Link
          href={localizedPath(locale, "home")}
          className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="window-frame rounded-lg p-[2px]">
            <span className="flex h-8 items-center rounded-[5px] bg-panel px-2.5 font-mono text-xs font-bold tracking-tight text-ink">
              DR
            </span>
          </span>
          <span className="font-serif text-xl font-bold text-ink">Donovan Roberts</span>
        </Link>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">{t(locale, "footer.built")}</p>
        <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <Link href={localizedPath(locale, "projects")} className="nav-link">
            {t(locale, "nav.work")}
          </Link>
          <Link href={localizedPath(locale, "blog")} className="nav-link">
            {t(locale, "nav.writing")}
          </Link>
          <Link href={localizedPath(locale, "resume")} className="nav-link">
            {t(locale, "nav.resume")}
          </Link>
          <Link href={localizedPath(locale, "recruiter")} className="nav-link">
            {t(locale, "nav.recruiter")}
          </Link>
          <Link href={localizedPath(locale, "privacy")} className="nav-link">
            {t(locale, "footer.privacy")}
          </Link>
          <a
            href="https://github.com/botbrains"
            className="nav-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
        <Link
          href={localizedPath(locale, "project", { slug: "portfolio-platform" })}
          className="window-frame mt-7 inline-flex rounded-lg p-[2px] transition hover:brightness-110"
        >
          <span className="flex flex-col items-center rounded-[5px] bg-panel px-4 py-2 font-mono text-[10px] font-bold uppercase leading-4 tracking-[0.16em] text-ink">
            <span>{t(locale, "footer.howBuilt")}</span>
            <span className="text-[9px] font-medium tracking-[0.12em] text-muted">
              Next.js · Prisma · Neon
            </span>
          </span>
        </Link>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {t(locale, "footer.rights", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
