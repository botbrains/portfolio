import type { Locale } from "@/content/types";

const labels: Record<Locale, Record<string, string>> = {
  en: {
    support: "Support & IT",
    systems: "Systems & Hardware",
    tools: "Tools & Platforms",
    development: "Development & Data",
  },
  es: {
    support: "Soporte e IT",
    systems: "Sistemas y hardware",
    tools: "Herramientas y plataformas",
    development: "Desarrollo y datos",
  },
};

export function skillCategoryLabel(category: string, locale: Locale): string {
  return labels[locale][category] ?? category;
}

export const skillCategoryOrder = ["support", "systems", "tools", "development"];
