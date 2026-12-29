"use client";

import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";

export function IntlProvider({
  locale,
  messages,
  children,
}: {
  locale: "en" | "es";
  messages: Record<string, unknown>;
  children: ReactNode;
}) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
