import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import type { Locale } from "@/content/types";
import { getMessages, isLocale } from "@/lib/i18n";
import { siteUrl } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { IntlProvider } from "@/components/intl-provider";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const isEs = locale === "es";
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: isEs
        ? "Donovan Roberts — Soporte técnico, servicio de campo y desarrollo de software"
        : "Donovan Roberts — Technical Support, Field Service & Software Developer",
      template: "%s | Donovan Roberts",
    },
    description: isEs
      ? "Portafolio bilingüe de Donovan Roberts: más de 3 años de soporte técnico empresarial, servicio de campo, desarrollo full-stack y entrenamiento de IA."
      : "Bilingual portfolio of Donovan Roberts: 3+ years of enterprise technical support, field service, full-stack development, and AI training for computer-use agents.",
    applicationName: "Donovan Roberts Portfolio",
    authors: [{ name: "Donovan Roberts", url: "https://github.com/botbrains" }],
    creator: "Donovan Roberts",
    robots: { index: true, follow: true },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}

const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <IntlProvider locale={locale} messages={getMessages(locale) as unknown as Record<string, unknown>}>
          <a
            href="#main"
            className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {locale === "es" ? "Saltar al contenido" : "Skip to content"}
          </a>
          <SiteHeader locale={locale} />
          <main id="main" className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </IntlProvider>
      </body>
    </html>
  );
}
