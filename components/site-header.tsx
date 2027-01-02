import Link from "next/link";
import { Mail } from "lucide-react";
import type { Locale } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitch } from "@/components/locale-switch";
import { WavyDivider } from "@/components/wavy-divider";

export function SiteHeader({ locale }: { locale: Locale }) {
  const links = [
    { href: localizedPath(locale, "projects"), label: t(locale, "nav.work") },
    { href: localizedPath(locale, "blog"), label: t(locale, "nav.writing") },
    { href: localizedPath(locale, "resume"), label: t(locale, "nav.resume") },
    { href: localizedPath(locale, "recruiter"), label: t(locale, "nav.recruiter") },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={localizedPath(locale, "home")}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={t(locale, "nav.homeLabel")}
        >
          <span className="grid grid-cols-3 gap-[3px]" aria-hidden>
            {Array.from({ length: 12 }).map((_, index) => (
              <span key={index} className="block h-[3px] w-[3px] rounded-full bg-accent/80" />
            ))}
          </span>
          <span className="window-frame rounded-lg p-[2px] transition group-hover:brightness-110">
            <span className="flex h-7 items-center rounded-[5px] bg-panel px-2 font-mono text-xs font-bold tracking-tight text-ink">
              DR
            </span>
          </span>
          <span className="hidden font-serif text-sm font-bold tracking-tight text-ink sm:inline">
            Donovan Roberts
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-semibold text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="mailto:donovan.roberts27@icloud.com"
            className="button-gradient hidden h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold sm:inline-flex"
            data-track="contact_click"
            data-track-label="header email"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden />
            {t(locale, "nav.contact")}
          </a>
          <LocaleSwitch locale={locale} label={t(locale, "nav.switchLanguage")} />
          <ThemeToggle label={t(locale, "nav.theme")} />
          <details className="relative md:hidden">
            <summary className="inline-flex h-9 cursor-pointer list-none items-center rounded-lg border border-line bg-panel/70 px-3 text-xs font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {t(locale, "nav.menu")}
            </summary>
            <div className="window-frame mt-2 w-56 rounded-xl p-[2px] shadow-2xl">
              <div className="rounded-[0.65rem] bg-panel p-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-accent/10 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="mailto:donovan.roberts27@icloud.com"
                  className="button-gradient mt-1 block rounded-lg px-3 py-2.5 text-sm font-bold"
                  data-track="contact_click"
                  data-track-label="mobile menu email"
                >
                  {t(locale, "nav.contact")}
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
      <WavyDivider className="pointer-events-none absolute inset-x-0 -bottom-[5px] h-[10px] opacity-80" />
    </header>
  );
}
