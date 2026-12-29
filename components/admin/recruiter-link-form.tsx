"use client";

import { useActionState } from "react";
import {
  AdminField,
  AdminInput,
  AdminTextarea,
  primaryButton,
} from "@/components/admin/form-controls";
import {
  createRecruiterLinkAction,
  type RecruiterLinkFormState,
} from "@/app/admin/actions";

const initial: RecruiterLinkFormState = {};

export function RecruiterLinkForm() {
  const [state, formAction, pending] = useActionState(createRecruiterLinkAction, initial);
  return (
    <div className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
      <h2 className="text-base font-bold text-ink">Create a tracked link</h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        The raw token is shown once. Only a SHA-256 hash is stored. The private label is never shown publicly except in the small “Shared by” line on the link page.
      </p>
      <form action={formAction} className="mt-4 grid gap-4 md:grid-cols-2">
        <AdminField label="Private label" hint="For example: Acme Corp — platform support role.">
          <AdminInput name="label" required placeholder="Recruiter or company label" />
        </AdminField>
        <AdminField label="Expires in days" hint="0 means no expiry. You can revoke it at any time.">
          <AdminInput name="expiresDays" type="number" min={0} defaultValue={30} />
        </AdminField>
        <AdminField label="Private note (optional)" className="md:col-span-2">
          <AdminTextarea name="note" rows={2} />
        </AdminField>
        <div className="md:col-span-2">
          <button type="submit" className={primaryButton} disabled={pending}>
            {pending ? "Creating…" : "Create tracked link"}
          </button>
        </div>
      </form>
      {state.error ? (
        <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
          {state.error}
        </p>
      ) : null}
      {state.url ? (
        <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p className="text-sm font-bold text-emerald-800 dark:text-emerald-200">
            Copy this link now. It will not be shown again.
          </p>
          <input
            readOnly
            value={state.url}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-2 w-full rounded-xl border border-emerald-500/30 bg-paper px-3 py-2 font-mono text-xs text-ink"
            aria-label="Tracked recruiter link"
          />
        </div>
      ) : null}
    </div>
  );
}
