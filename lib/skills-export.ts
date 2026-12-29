import type { Locale } from "@/content/types";
import type { SkillView } from "@/lib/content";
import { skillCategoryLabel } from "@/lib/skill-labels";
import { absoluteUrl } from "@/lib/utils";

function csvField(value: string): string {
  const clean = value.replace(/\r?\n/g, " ").trim();
  if (/[",]/.test(clean)) return `"${clean.replace(/"/g, '""')}"`;
  return clean;
}

export function buildSkillsCsv(skills: SkillView[], locale: Locale): string {
  const headers =
    locale === "es"
      ? ["Habilidad", "Categoría", "Evidencia", "Prueba", "Enlace de prueba"]
      : ["Skill", "Category", "Evidence", "Proof", "Proof link"];
  const rows: string[] = [headers.map(csvField).join(",")];
  for (const skill of skills) {
    const category = skillCategoryLabel(skill.category, locale);
    if (skill.evidence.length === 0) {
      rows.push(
        [skill.name, category, skill.description, "", ""].map(csvField).join(","),
      );
      continue;
    }
    for (const evidence of skill.evidence) {
      rows.push(
        [
          skill.name,
          category,
          evidence.detail,
          evidence.label,
          evidence.href ? absoluteUrl(evidence.href) : "",
        ]
          .map(csvField)
          .join(","),
      );
    }
  }
  // UTF-8 BOM keeps accented characters readable in spreadsheet programs.
  return `\uFEFF${rows.join("\r\n")}\r\n`;
}

export function skillsFilename(locale: Locale): string {
  return locale === "es"
    ? "Donovan_Roberts_Matriz_Habilidades_ES.csv"
    : "Donovan_Roberts_Skill_Matrix_EN.csv";
}
