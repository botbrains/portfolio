import Link from "next/link";
import { Mail } from "lucide-react";
import type { Locale } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitch } from "@/components/locale-switch";

export function SiteHeader({ locale }: { locale: Locale }) {
  const links = [
    { href: localizedPath(locale, "projects"), label: t(locale, "nav.work") },
    { href: localizedPath(locale, "blog"), label: t(locale, "nav.writing") },
    { href: localizedPath(locale, "resume"), label: t(locale, "nav.resume") },
    { href: localizedPath(locale, "recruiter"), label: t(locale, "nav.recruiter") },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={localizedPath(locale, "home")}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={t(locale, "nav.homeLabel")}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-bold text-paper transition group-hover:bg-accent group-hover:text-accent-ink">
            DR
          </span>
          <span className="hidden text-sm font-bold tracking-tight text-ink sm:inline">
            Donovan Roberts
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="mailto:donovan.roberts27@icloud.com"
            className="hidden h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-bold text-paper transition hover:bg-accent hover:text-accent-ink sm:inline-flex"
            data-track="contact_click"
            data-track-label="header email"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden />
            {t(locale, "nav.contact")}
          </a>
          <LocaleSwitch locale={locale} label={t(locale, "nav.switchLanguage")} />
          <ThemeToggle label={t(locale, "nav.theme")} />
          <details className="relative md:hidden">
            <summary className="inline-flex h-9 cursor-pointer list-none items-center rounded-full border border-line px-3 text-xs font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {t(locale, "nav.menu")}
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-panel p-2 shadow-xl">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-accent/10"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="mailto:donovan.roberts27@icloud.com"
                className="mt-1 block rounded-xl bg-ink px-3 py-2.5 text-sm font-semibold text-paper"
                data-track="contact_click"
                data-track-label="mobile menu email"
              >
                {t(locale, "nav.contact")}
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
