import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { getRecruiterLinkByToken } from "@/lib/content";
import { recordRecruiterOpen } from "@/lib/analytics-server";
import { RecruiterView } from "@/components/recruiter-view";
import { RecruiterLinkCookie } from "@/components/recruiter-link-cookie";
import { t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Recruiter view | Donovan Roberts",
  robots: { index: false, follow: false },
};

export default async function TrackedRecruiterPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const link = await getRecruiterLinkByToken(token);
  if (!link) notFound();

  const expired = Boolean(link.expiresAt && link.expiresAt.getTime() < Date.now());
  const revoked = Boolean(link.revokedAt);

  if (expired || revoked) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-panel p-8 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          Donovan Roberts
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink">
          {revoked ? t("en", "recruiter.linkRevoked") : t("en", "recruiter.linkExpired")}
        </h1>
        <Link
          href="/recruiter"
          className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink"
        >
          {t("en", "recruiter.publicLink")}
        </Link>
      </div>
    );
  }

  const cookieStore = await cookies();
  const visitorId = cookieStore.get("pid")?.value ?? crypto.randomUUID();
  await recordRecruiterOpen(link.id, visitorId);

  return (
    <>
      <RecruiterLinkCookie linkId={link.id} />
      <div className="text-sm text-muted">
        <Link href="/" className="hover:text-accent">
          Donovan Roberts
        </Link>
      </div>
      <RecruiterView locale="en" sharedBy={link.label} analyticsPath="/r/[token]" />
    </>
  );
}
