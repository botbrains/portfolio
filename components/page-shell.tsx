import type { ReactNode } from "react";
import type { Locale } from "@/content/types";
import { AnalyticsBeacon } from "@/components/analytics-beacon";

export function PageShell({
  locale,
  path,
  experimentKey,
  variantKey,
  projectSlug,
  children,
}: {
  locale: Locale;
  path: string;
  experimentKey?: string | null;
  variantKey?: string | null;
  projectSlug?: string | null;
  children: ReactNode;
}) {
  return (
    <>
      <AnalyticsBeacon
        locale={locale}
        path={path}
        experimentKey={experimentKey}
        variantKey={variantKey}
        projectSlug={projectSlug}
      />
      {children}
    </>
  );
}
