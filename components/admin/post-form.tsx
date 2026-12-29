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
import { deletePostAction, savePostAction } from "@/app/admin/actions";

export interface PostEditorData {
  id?: string;
  slug: string;
  status: string;
  publishedAt: string | null;
  coverImageUrl: string | null;
  tags: string[];
  translations: {
    en?: {
      title: string;
      excerpt: string;
      bodyMdx: string;
      seoTitle: string | null;
      seoDescription: string | null;
      published: boolean;
    };
    es?: {
      title: string;
      excerpt: string;
      bodyMdx: string;
      seoTitle: string | null;
      seoDescription: string | null;
      published: boolean;
    };
  };
}

const emptyTranslation = {
  title: "",
  excerpt: "",
  bodyMdx: "",
  seoTitle: null as string | null,
  seoDescription: null as string | null,
  published: false,
};

function LocalePostFields({
  locale,
  label,
  data,
}: {
  locale: "en" | "es";
  label: string;
  data: NonNullable<PostEditorData["translations"]["en"]>;
}) {
  return (
    <fieldset className="rounded-2xl border border-line bg-panel p-5">
      <legend className="px-1 text-sm font-bold text-ink">{label}</legend>
      <div className="mt-2 grid gap-4">
        <AdminField label="Title">
          <AdminInput name={`${locale}_title`} defaultValue={data.title} required={data.published} />
        </AdminField>
        <AdminField label="Excerpt">
          <AdminTextarea name={`${locale}_excerpt`} rows={2} defaultValue={data.excerpt} required={data.published} />
        </AdminField>
        <AdminField
          label="MDX body"
          hint="Allowed components: <Callout title='…'>…</Callout>, <Figure src alt caption />, <Playground title language codeId /> (common bundled demos) or code for inline HTML. Code fences use Shiki."
        >
          <AdminTextarea
            name={`${locale}_bodyMdx`}
            rows={20}
            defaultValue={data.bodyMdx}
            required={data.published}
            className="font-mono text-xs leading-6"
          />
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

export function PostForm({ post, saved }: { post: PostEditorData; saved?: boolean }) {
  const en = post.translations.en ?? emptyTranslation;
  const es = post.translations.es ?? emptyTranslation;
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/posts" className="text-sm font-semibold text-accent">← Posts</Link>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink">
            {post.id ? "Edit post" : "New post"}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            MDX is compiled on the server with a component whitelist. Playgrounds are sandboxed iframes with scripts only; no visitor code runs on the server.
          </p>
        </div>
        {post.id ? (
          <Link href={`/admin/preview/post/${post.id}`} className={secondaryButton}>Preview draft</Link>
        ) : null}
      </div>
      {saved ? (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          Post saved.
        </p>
      ) : null}

      <form action={savePostAction} className="mt-8 space-y-6">
        {post.id ? <input type="hidden" name="id" value={post.id} /> : null}
        <section className="rounded-3xl border border-line bg-panel p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Slug">
              <AdminInput name="slug" defaultValue={post.slug} placeholder="article-slug" />
            </AdminField>
            <AdminField label="Status">
              <AdminSelect name="status" defaultValue={post.status}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </AdminSelect>
            </AdminField>
            <AdminField label="Published at (UTC)" hint="Optional. If publishing without a date, now is used.">
              <AdminInput
                name="publishedAt"
                type="datetime-local"
                defaultValue={post.publishedAt ? post.publishedAt.slice(0, 16) : ""}
              />
            </AdminField>
            <AdminField label="Tags (comma separated)">
              <AdminInput name="tags" defaultValue={post.tags.join(", ")} />
            </AdminField>
            <AdminField label="Cover image URL" className="md:col-span-2">
              <AdminInput name="coverImageUrl" type="url" defaultValue={post.coverImageUrl ?? ""} />
            </AdminField>
          </div>
        </section>

        <div className="space-y-6">
          <LocalePostFields locale="en" label="English" data={en} />
          <LocalePostFields locale="es" label="Español" data={es} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className={primaryButton}>Save post</button>
          <Link href="/admin/posts" className={secondaryButton}>Cancel</Link>
        </div>
      </form>

      {post.id ? (
        <form action={deletePostAction} className="mt-8 border-t border-line pt-6">
          <input type="hidden" name="id" value={post.id} />
          <button type="submit" className={dangerButton}>Delete post</button>
        </form>
      ) : null}
    </div>
  );
}
