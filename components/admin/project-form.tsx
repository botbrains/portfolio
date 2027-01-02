import Link from "next/link";
import {
  AdminCheckbox,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
  dangerButton,
  primaryButton,
  secondaryButton,
} from "@/components/admin/form-controls";
import { saveProjectAction, deleteProjectAction } from "@/app/admin/actions";

export interface ProjectEditorData {
  id?: string;
  slug: string;
  status: string;
  featured: boolean;
  sortOrder: number;
  demoType: string | null;
  demoUrl: string | null;
  repoUrl: string | null;
  liveUrl: string | null;
  liveUrlStatus: string | null;
  githubRepoFullName: string | null;
  translations: {
    en?: {
      title: string;
      tagline: string;
      problem: string;
      constraints: string;
      role: string;
      actions: string;
      outcome: string;
      stack: string[];
      seoTitle: string | null;
      seoDescription: string | null;
      published: boolean;
    };
    es?: {
      title: string;
      tagline: string;
      problem: string;
      constraints: string;
      role: string;
      actions: string;
      outcome: string;
      stack: string[];
      seoTitle: string | null;
      seoDescription: string | null;
      published: boolean;
    };
  };
}

const emptyTranslation = {
  title: "",
  tagline: "",
  problem: "",
  constraints: "",
  role: "",
  actions: "",
  outcome: "",
  stack: [] as string[],
  seoTitle: null as string | null,
  seoDescription: null as string | null,
  published: false,
};

function LocaleFields({
  locale,
  label,
  data,
}: {
  locale: "en" | "es";
  label: string;
  data: NonNullable<ProjectEditorData["translations"]["en"]>;
}) {
  return (
    <fieldset className="rounded-2xl border border-line bg-panel p-5">
      <legend className="px-1 text-sm font-bold text-ink">{label}</legend>
      <div className="mt-2 grid gap-4">
        <AdminField label="Title">
          <AdminInput name={`${locale}_title`} defaultValue={data.title} required={data.published} />
        </AdminField>
        <AdminField label="Tagline">
          <AdminTextarea name={`${locale}_tagline`} rows={2} defaultValue={data.tagline} required={data.published} />
        </AdminField>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Problem">
            <AdminTextarea name={`${locale}_problem`} rows={3} defaultValue={data.problem} required={data.published} />
          </AdminField>
          <AdminField label="Constraints">
            <AdminTextarea name={`${locale}_constraints`} rows={3} defaultValue={data.constraints} required={data.published} />
          </AdminField>
        </div>
        <AdminField label="Role">
          <AdminTextarea name={`${locale}_role`} rows={2} defaultValue={data.role} required={data.published} />
        </AdminField>
        <AdminField label="What I built and did">
          <AdminTextarea name={`${locale}_actions`} rows={4} defaultValue={data.actions} required={data.published} />
        </AdminField>
        <AdminField label="Outcome">
          <AdminTextarea name={`${locale}_outcome`} rows={3} defaultValue={data.outcome} required={data.published} />
        </AdminField>
        <AdminField label="Stack (comma separated)">
          <AdminInput name={`${locale}_stack`} defaultValue={data.stack.join(", ")} />
        </AdminField>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="SEO title">
            <AdminInput name={`${locale}_seoTitle`} defaultValue={data.seoTitle ?? ""} />
          </AdminField>
          <AdminField label="SEO description">
            <AdminTextarea name={`${locale}_seoDescription`} rows={2} defaultValue={data.seoDescription ?? ""} />
          </AdminField>
        </div>
        <AdminCheckbox
          name={`${locale}_published`}
          label={`${label} translation published`}
          defaultChecked={data.published}
        />
      </div>
    </fieldset>
  );
}

export function ProjectForm({
  project,
  saved,
}: {
  project: ProjectEditorData;
  saved?: boolean;
}) {
  const en = project.translations.en ?? emptyTranslation;
  const es = project.translations.es ?? emptyTranslation;
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/projects" className="text-sm font-semibold text-accent">
            ← Projects
          </Link>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink">
            {project.id ? "Edit project" : "New project"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Curated copy is never overwritten by GitHub sync. Publishing a locale requires every case-study field in that locale.
          </p>
        </div>
        {project.id ? (
          <Link href={`/admin/preview/project/${project.id}`} className={secondaryButton}>
            Preview draft
          </Link>
        ) : null}
      </div>
      {saved ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          Project saved.
        </p>
      ) : null}

      <form action={saveProjectAction} className="mt-8 space-y-6">
        {project.id ? <input type="hidden" name="id" value={project.id} /> : null}
        <section className="rounded-3xl border border-line bg-panel p-5">
          <h2 className="text-sm font-bold text-ink">Routing and display</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <AdminField label="Slug" hint="Lowercase hyphens, used in the public URL.">
              <AdminInput name="slug" defaultValue={project.slug} placeholder="project-slug" />
            </AdminField>
            <AdminField label="Sort order">
              <AdminInput name="sortOrder" type="number" defaultValue={project.sortOrder} />
            </AdminField>
            <AdminField label="Status">
              <AdminSelect name="status" defaultValue={project.status}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </AdminSelect>
            </AdminField>
            <div className="flex items-end pb-2">
              <AdminCheckbox name="featured" label="Featured on home" defaultChecked={project.featured} />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-panel p-5">
          <h2 className="text-sm font-bold text-ink">Demo and links</h2>
          <p className="mt-1 text-xs leading-5 text-muted">
            Iframe demos are only allowed from https://one4.dev. Saving checks the URL for X-Frame-Options and frame-ancestors before accepting it.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <AdminField label="Demo type">
              <AdminSelect name="demoType" defaultValue={project.demoType ?? ""}>
                <option value="">None</option>
                <option value="iframe">Iframe (click to load)</option>
                <option value="link">External link</option>
                <option value="video">Video URL</option>
                <option value="gallery">Gallery</option>
              </AdminSelect>
            </AdminField>
            <AdminField label="Demo URL">
              <AdminInput name="demoUrl" type="url" defaultValue={project.demoUrl ?? ""} placeholder="https://one4.dev/#playground" />
            </AdminField>
            <AdminField label="Source repository URL">
              <AdminInput name="repoUrl" type="url" defaultValue={project.repoUrl ?? ""} placeholder="https://github.com/botbrains/..." />
            </AdminField>
            <AdminField label="Live URL">
              <AdminInput name="liveUrl" type="url" defaultValue={project.liveUrl ?? ""} />
            </AdminField>
            <AdminField label="Live URL status">
              <AdminSelect name="liveUrlStatus" defaultValue={project.liveUrlStatus ?? ""}>
                <option value="">Unknown</option>
                <option value="ok">Working</option>
                <option value="broken">Broken / offline</option>
                <option value="unverified">Unverified</option>
                <option value="archived">Archived build</option>
              </AdminSelect>
            </AdminField>
            <AdminField label="GitHub repo full name" hint="Optional: owner/repo. Links synced metadata to this project.">
              <AdminInput name="githubRepo" defaultValue={project.githubRepoFullName ?? ""} placeholder="botbrains/Miner4" />
            </AdminField>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          <LocaleFields locale="en" label="English" data={en} />
          <LocaleFields locale="es" label="Español" data={es} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className={primaryButton}>
            Save project
          </button>
          <Link href="/admin/projects" className={secondaryButton}>
            Cancel
          </Link>
        </div>
      </form>

      {project.id ? (
        <form action={deleteProjectAction} className="mt-8 border-t border-line pt-6">
          <input type="hidden" name="id" value={project.id} />
          <button type="submit" className={dangerButton}>
            Delete project
          </button>
          <p className="mt-2 text-xs text-muted">
            Deletes both translations. Skill evidence pointing at this project is preserved but loses its project link.
          </p>
        </form>
      ) : null}
    </div>
  );
}
