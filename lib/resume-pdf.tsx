import React from "react";
import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { Locale } from "@/content/types";
import {
  getAwards,
  getEducation,
  getExperiences,
  getProfile,
  getProjects,
  getSkills,
  type ExperienceView,
  type ProfileView,
  type ProjectView,
  type SkillView,
} from "@/lib/content";
import { skillCategoryLabel, skillCategoryOrder } from "@/lib/skill-labels";
import { formatDateRange } from "@/lib/i18n";

const styles = StyleSheet.create({
  page: {
    paddingTop: 38,
    paddingBottom: 38,
    paddingHorizontal: 46,
    fontFamily: "Helvetica",
    fontSize: 9.2,
    lineHeight: 1.35,
    color: "#111827",
  },
  name: {
    fontFamily: "Helvetica-Bold",
    fontSize: 18,
    marginBottom: 3,
  },
  contact: {
    fontSize: 8.8,
    color: "#374151",
    marginBottom: 2,
  },
  section: {
    marginTop: 13,
    marginBottom: 4,
    paddingBottom: 2,
    borderBottomWidth: 0.7,
    borderBottomColor: "#9ca3af",
    fontFamily: "Helvetica-Bold",
    fontSize: 10.2,
    letterSpacing: 0.5,
  },
  itemTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.6,
  },
  meta: {
    fontSize: 8.6,
    color: "#4b5563",
    marginBottom: 1.5,
  },
  paragraph: {
    marginBottom: 3,
  },
  bullet: {
    marginLeft: 9,
    marginBottom: 1.5,
  },
  project: {
    marginBottom: 5,
  },
  skillRow: {
    marginBottom: 2.2,
  },
});

const labels = {
  en: {
    summary: "PROFESSIONAL SUMMARY",
    experience: "PROFESSIONAL EXPERIENCE",
    projects: "TECHNICAL PROJECTS",
    skills: "SKILLS",
    education: "EDUCATION",
    awards: "AWARDS AND ADDITIONAL QUALIFICATIONS",
    stack: "Stack: ",
    current: "Present",
    datesMissing: "Dates not listed",
  },
  es: {
    summary: "RESUMEN PROFESIONAL",
    experience: "EXPERIENCIA PROFESIONAL",
    projects: "PROYECTOS TÉCNICOS",
    skills: "HABILIDADES",
    education: "EDUCACIÓN",
    awards: "PREMIOS Y CUALIFICACIONES ADICIONALES",
    stack: "Tecnologías: ",
    current: "Presente",
    datesMissing: "Fechas no indicadas",
  },
} as const;

export function resumeFilename(locale: Locale): string {
  return locale === "es"
    ? "Donovan_Roberts_Resume_ES.pdf"
    : "Donovan_Roberts_Resume_EN.pdf";
}

function Section({ title }: { title: string }) {
  return <Text style={styles.section}>{title}</Text>;
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <Text style={styles.bullet}>
      {"• "}
      {children}
    </Text>
  );
}

function ExperienceBlock({
  experience,
  locale,
}: {
  experience: ExperienceView;
  locale: Locale;
}) {
  const dates = formatDateRange(
    experience.startDate,
    experience.endDate,
    experience.current,
    locale,
  );
  return (
    <View style={{ marginBottom: 8 }}>
      <Text style={styles.itemTitle}>{experience.role}</Text>
      <Text style={styles.meta}>
        {[experience.company, experience.location, dates].filter(Boolean).join(" | ")}
      </Text>
      <Text style={styles.paragraph}>{experience.summary}</Text>
      {experience.highlights.map((highlight) => (
        <Bullet key={highlight}>{highlight}</Bullet>
      ))}
    </View>
  );
}

function ProjectBlock({ project, locale }: { project: ProjectView; locale: Locale }) {
  return (
    <View style={styles.project}>
      <Text style={styles.itemTitle}>{project.title}</Text>
      <Text style={styles.meta}>{project.tagline}</Text>
      <Text style={styles.paragraph}>
        {labels[locale].stack}
        {project.stack.join(" · ")}
      </Text>
      <Text style={styles.paragraph}>{project.outcome}</Text>
      {project.repoUrl ? <Text style={styles.meta}>{project.repoUrl}</Text> : null}
      {project.liveUrl ? <Text style={styles.meta}>{project.liveUrl}</Text> : null}
    </View>
  );
}

function SkillsBlock({ skills, locale }: { skills: SkillView[]; locale: Locale }) {
  return (
    <>
      {skillCategoryOrder.map((category) => {
        const names = skills
          .filter((skill) => skill.category === category)
          .map((skill) => skill.name);
        if (names.length === 0) return null;
        return (
          <View key={category} style={styles.skillRow}>
            <Text>
              <Text style={styles.itemTitle}>
                {skillCategoryLabel(category, locale)}:{" "}
              </Text>
              {names.join(", ")}
            </Text>
          </View>
        );
      })}
    </>
  );
}

export function ResumeDocument({
  locale,
  profile,
  experiences,
  projects,
  skills,
  education,
  awards,
}: {
  locale: Locale;
  profile: ProfileView;
  experiences: ExperienceView[];
  projects: ProjectView[];
  skills: SkillView[];
  education: { credential: string; school: string; location: string; year: string }[];
  awards: string[];
}) {
  const l = labels[locale];
  return (
    <Document
      title={`${profile.name} — ${locale === "es" ? "Currículum" : "Resume"}`}
      author={profile.name}
      subject={profile.headline}
      creator="Developer Portfolio"
    >
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.contact}>
          {[profile.location, profile.email, profile.phone].filter(Boolean).join(" | ")}
        </Text>
        <Text style={styles.contact}>
          {[profile.github.replace(/^https?:\/\//, ""), profile.website.replace(/^https?:\/\//, "")].join(" | ")}
        </Text>

        <Section title={l.summary} />
        <Text style={styles.paragraph}>{profile.summary}</Text>

        <Section title={l.experience} />
        {experiences.map((experience) => (
          <ExperienceBlock key={experience.id} experience={experience} locale={locale} />
        ))}

        <Section title={l.projects} />
        {projects.map((project) => (
          <ProjectBlock key={project.slug} project={project} locale={locale} />
        ))}

        <Section title={l.skills} />
        <SkillsBlock skills={skills} locale={locale} />

        <Section title={l.education} />
        {education.map((item) => (
          <View key={item.credential} style={{ marginBottom: 4 }}>
            <Text style={styles.itemTitle}>{item.credential}</Text>
            <Text style={styles.meta}>
              {[item.school, item.location, item.year].filter(Boolean).join(" | ")}
            </Text>
          </View>
        ))}

        <Section title={l.awards} />
        {awards.map((award) => (
          <Bullet key={award}>{award}</Bullet>
        ))}
      </Page>
    </Document>
  );
}

export async function renderResumePdf(locale: Locale): Promise<Uint8Array> {
  const [profile, experiences, allProjects, skills] = await Promise.all([
    getProfile(locale),
    getExperiences(locale),
    getProjects(locale),
    getSkills(locale),
  ]);
  const projects = allProjects.filter(
    (project) => project.slug !== "portfolio-platform",
  );
  const buffer = await renderToBuffer(
    <ResumeDocument
      locale={locale}
      profile={profile}
      experiences={experiences}
      projects={projects}
      skills={skills}
      education={getEducation(locale)}
      awards={getAwards(locale)}
    />,
  );
  return new Uint8Array(buffer);
}
