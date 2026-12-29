import type { Metadata } from "next";
import Link from "next/link";
import "@/app/globals.css";
import { LogIn, LogOut } from "lucide-react";
import { hasAuthConfig } from "@/auth";
import { getAdminSession } from "@/lib/authz";
import { prisma } from "@/lib/prisma";
import { signInAction, signOutAction } from "@/app/admin/auth-actions";

export const metadata: Metadata = {
  title: "Portfolio Admin",
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/resume", label: "Resume & skills" },
  { href: "/admin/experiments", label: "Experiments" },
  { href: "/admin/recruiter-links", label: "Recruiter links" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/sync", label: "GitHub sync" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAdminSession();

  if (!hasAuthConfig) {
    return (
      <html lang="en">
        <body className="min-h-screen bg-paper font-sans text-ink antialiased">
          <main className="mx-auto flex min-h-screen max-w-2xl items-center px-4 py-12">
            <div className="w-full rounded-3xl border border-line bg-panel p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Portfolio admin
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight">
                Connect GitHub sign-in
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted">
                Set AUTH_GITHUB_ID, AUTH_GITHUB_SECRET, and AUTH_SECRET in the environment,
                then add the callback URL{" "}
                <code className="rounded bg-paper px-1.5 py-0.5">
                  {process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.one4.dev"}
                  /api/auth/callback/github
                </code>{" "}
                to the GitHub OAuth app.
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                {prisma
                  ? "Database connection configured."
                  : "DATABASE_URL is not set, so the public site is currently serving seed content."}
              </p>
              <Link href="/" className="mt-6 inline-flex text-sm font-bold text-accent">
                ← Back to the portfolio
              </Link>
            </div>
          </main>
        </body>
      </html>
    );
  }

  if (!admin) {
    return (
      <html lang="en">
        <body className="min-h-screen bg-paper font-sans text-ink antialiased">
          <main className="mx-auto flex min-h-screen max-w-2xl items-center px-4 py-12">
            <div className="w-full rounded-3xl border border-line bg-panel p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Portfolio admin
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight">
                Sign in to edit the portfolio
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted">
                Only the GitHub account on the admin allowlist can enter.
              </p>
              <form action={signInAction} className="mt-6">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink"
                >
                  <LogIn className="h-4 w-4" aria-hidden />
                  Sign in with GitHub
                </button>
              </form>
              <Link href="/" className="mt-6 inline-flex text-sm font-bold text-accent">
                ← Back to the portfolio
              </Link>
            </div>
          </main>
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col md:flex-row">
          <aside className="border-b border-line bg-panel/70 p-4 md:min-h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r md:p-5">
            <div className="flex items-center justify-between gap-3 md:block">
              <Link href="/admin" className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-bold text-paper">
                  DR
                </span>
                <span className="text-sm font-bold">Admin</span>
              </Link>
              <form action={signOutAction} className="md:mt-5">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden />
                  Sign out
                </button>
              </form>
            </div>
            <nav aria-label="Admin" className="mt-5 flex flex-wrap gap-1 md:flex-col">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-accent/10 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-5 border-t border-line pt-4 text-xs text-muted">
              <p>{admin.name}</p>
              <p className="mt-0.5 font-mono">GitHub ID {admin.githubId}</p>
              <Link href="/" className="mt-3 inline-flex text-accent hover:underline">
                View public site →
              </Link>
            </div>
          </aside>
          <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
            {!prisma ? (
              <div className="mb-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-6 text-amber-900 dark:text-amber-100">
                <strong>Database is not connected.</strong> Set DATABASE_URL and DIRECT_URL,
                run the Prisma migration, and seed the database to enable editing, analytics,
                and sync. The public site is currently serving seed content.
              </div>
            ) : null}
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
