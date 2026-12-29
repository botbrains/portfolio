# Donovan Roberts — Portfolio Platform

A bilingual portfolio for Donovan Roberts: technical support, field service, software development, and AI-training work. It is a CMS-backed Next.js application with safe iframe demos, a writing section with MDX and sandboxed playgrounds, first-party analytics, recruiter attribution, generated resume documents, and controlled hero experiments.

Canonical origin: `https://portfolio.one4.dev`

## What is included

- **Public site:** English at `/`, Spanish at `/es`, localized path segments, project case studies, resume, recruiter view, privacy page, RSS, sitemap, robots, JSON-LD, and generated Open Graph images.
- **Content model:** Prisma + Neon Postgres. Shared records with one translation row per locale. A locale publishes only when every required field is present.
- **CMS:** GitHub OAuth admin at `/admin`, projects, MDX posts, structured resume and skills, hero defaults, experiments, recruiter links, GitHub sync, settings, and audit logs.
- **Safe demos:** click-to-load iframe facade, fixed aspect ratio, sandbox, allowlisted origin (`https://one4.dev`), CSP `frame-src`, and a server-side frame-header check before a project saves.
- **Writing:** MDX compiled on the server with a component whitelist, Shiki code blocks, copy buttons, callouts, and sandboxed `Playground` iframes. No visitor code executes on the server.
- **GitHub sync:** admin-selected repositories, daily Vercel Cron, manual sync, metadata only, curated copy is never overwritten, broken homepages and archived repositories are flagged.
- **Analytics:** first-party events, daily-salted HMAC visitor IDs, 90-day raw event retention, daily rollups, bot filtering, rate limiting, Global Privacy Control/Do Not Track support, and a private dashboard.
- **Experiments:** one active hero test per locale, deterministic weighted assignment, stable cookie, server rendering without flicker, Beta-Binomial posterior with 95% credible intervals, minimum sample and duration before a recommendation. Promotion is manual.
- **Recruiter tools:** noindex recruiter view, tracked SHA-256-hashed links that expire or revoke, ATS-oriented PDF resumes in English and Spanish, and skill-matrix CSV/JSON exports with evidence links.

## Local setup

Requires Node 20.9+ (Node 22 recommended) and a Postgres database (Neon is used in production).

```bash
npm install
cp .env.example .env
npx prisma generate
npm run db:migrate
npm run db:seed
npm run dev
```

The public site works from bundled seed content when `DATABASE_URL` is not set, which makes the design reviewable before infrastructure is connected. Admin editing, analytics, and GitHub sync require the database.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, no trailing slash. |
| `DATABASE_URL`, `DIRECT_URL` | Neon pooled and direct Postgres URLs. |
| `AUTH_SECRET` | Auth.js secret. |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | GitHub OAuth app credentials. Callback: `https://portfolio.one4.dev/api/auth/callback/github`. |
| `ADMIN_GITHUB_IDS` | Comma-separated GitHub numeric IDs. Defaults to `129420545`. |
| `GITHUB_TOKEN` | Optional fine-grained token for private repository metadata and higher rate limits. |
| `CRON_SECRET` | Protects `/api/cron/github-sync` and `/api/cron/analytics-rollup`. |
| `ANALYTICS_SALT` | Server-only salt for daily visitor hashes. Keep stable. |
| `HERO_EXPERIMENT_ENABLED` | Set to `false` to stop assigning hero variants. |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Optional search-console verification tokens. |

## Content editing

- `/admin/projects` edits curated case studies, demo configuration, locales, and the linked GitHub repository.
- `/admin/posts` edits MDX articles. Draft previews are at `/admin/preview/post/[id]`.
- `/admin/resume` edits the structured profile, experiences, skills, and evidence as JSON. Saving replaces those records and re-links evidence; project slugs must already exist.
- `/admin/experiments` creates and controls hero experiments. Promoting a variant writes the default hero and completes the test.
- `/admin/recruiter-links` creates tracked links. The raw token is shown once; only its SHA-256 hash is stored.
- `/admin/analytics` shows page views, unique visitors, recruiter funnel, top pages and projects, referrers, experiment results, and per-link engagement.
- `/admin/sync` selects repositories and runs metadata sync.

## GitHub sync

1. Add `owner/repo` under `/admin/sync`. The initial fetch stores metadata only.
2. Link the repository to a project from `/admin/projects/[id]`.
3. Vercel Cron calls `/api/cron/github-sync` daily at 08:00 UTC. “Run sync” triggers it manually.
4. Sync updates repository metadata, stars, languages, license, archived state, last push, and a working homepage. It never changes curated case-study copy.
5. Broken or archived repositories are flagged; sync errors are logged in `GithubSyncRun`.

## Analytics and privacy

Events are posted to `/api/events` from a small first-party beacon. The server hashes the random visitor ID with a daily salt and stores no raw IP address. Browser events are suppressed for admin/preview, when Global Privacy Control or Do Not Track is present, or when the visitor opts out on the privacy page. Downloads and exports are logged server-side. Raw events are deleted after 90 days by `/api/cron/analytics-rollup`; daily aggregates remain.

There are no third-party analytics scripts or advertising pixels. Opening a demo loads `https://one4.dev` only after the visitor clicks.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

- Unit tests cover experiment statistics, deterministic assignment, skill-matrix CSV, demo origin validation, GitHub merge rules, and localized routing.
- Playwright covers the public pages, demo click-to-load, sandboxed playgrounds, noindex recruiter view, admin auth gate, PDF output, and CSV export.
- CI runs verification and end-to-end jobs in `.github/workflows/ci.yml`.

After deployment, also verify the custom domain, GitHub OAuth callback, cron runs, Search Console/Bing verification, sitemap submission, and real PDF/CSV downloads. Lighthouse targets are 95+ in each category on home, project, blog, and recruiter pages, with mobile LCP under 2 seconds, CLS under 0.05, and INP under 200 ms.

## Deploy with GitHub + Vercel

Vercel builds this Next.js app directly from GitHub. No Docker image or container host is needed.

1. Create a GitHub repository under `botbrains` (for example `portfolio`) and push this project’s `main` branch. In the app, commit from the bar above the message field, then push from Files → branch → Push.
2. In Vercel, choose **Add New → Project** and import the GitHub repository. Use the **Next.js** framework preset, root directory `.`, and build command `npm run build` (it runs `prisma generate && next build`). Node 22 is selected by `.nvmrc` and `engines`.
3. Create a Neon Postgres database (Vercel Marketplace or Neon directly). In Vercel → Project → Settings → Environment Variables, add the variables from `.env.example` for Production, Preview, and Development. At minimum: `NEXT_PUBLIC_SITE_URL`, `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `ADMIN_GITHUB_IDS`, `CRON_SECRET`, and `ANALYTICS_SALT`. Set these before the first build so `prisma generate` and the app have them.
4. Prepare the database against the production Neon URL:
   - From a terminal: `npm run db:migrate` then `npm run db:seed`.
   - Without a terminal: add repository Actions secrets `DATABASE_URL` and `DIRECT_URL`, open **Actions → Prepare database → Run workflow**, and run it once. The workflow runs `prisma db push` and the seed script. Re-running the seed updates seed records and resets skill evidence, so run it before making admin edits.
5. Deploy from Vercel. Every push to `main` becomes a production deployment; branches and pull requests get preview deployments.
6. In Vercel → Project → Settings → Domains, add `portfolio.one4.dev` and create the DNS record in the one4.dev DNS account. Keep `NEXT_PUBLIC_SITE_URL=https://portfolio.one4.dev` and redeploy after changing it.
7. Create a GitHub OAuth App with callback URL `https://portfolio.one4.dev/api/auth/callback/github`, then put its client ID and secret in `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET`. Admin sign-in uses the production callback; preview deployments can still render the public site and setup screen.
8. Vercel picks up the daily cron jobs from `vercel.json` automatically. Confirm `CRON_SECRET` is set in Vercel.
9. After deployment, verify the domain, OAuth callback, cron runs, Search Console/Bing verification, sitemap submission, and real PDF/CSV downloads.

There is no lockfile in this initial repository, so Vercel and CI installs use `npm install`. Commit `package-lock.json` after the first local install to pin dependency resolution. Without a database configured, Vercel still serves the public site from the bundled seed content, but admin editing, analytics, and GitHub sync stay read-only until Neon is connected.

The repository is intended to be public as part of the work sample. Review the resume/contact policy and Spanish copy before launching.

## Known constraints

- Spanish and English copy are seeded from the verified resume and supplied AI-training facts. Spanish content should be reviewed by Donovan before publishing.
- `miner4.vercel.app` is currently offline; the case study links to the repository and shows an offline notice instead of a broken iframe.
- The one4.dev embed was verified as framable with no `X-Frame-Options` or `frame-ancestors` block at build time. The admin save check re-tests it; if it starts blocking frames, update the embed or fall back to an external link.
- No contact-form email delivery, payments, multi-author roles, public AI chatbot, or server-side visitor code execution are included.
