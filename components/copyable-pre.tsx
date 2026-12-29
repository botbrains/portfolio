"use client";

import { useRef } from "react";
import { useState, type HTMLAttributes } from "react";
import { Check, Copy } from "lucide-react";

export function CopyablePre({
  node: _node,
  locale = "en",
  ...props
}: HTMLAttributes<HTMLPreElement> & { node?: unknown; locale?: "en" | "es" }) {
  const ref = useRef<HTMLPreElement>(null);
  void _node;
  const [copied, setCopied] = useState(false);
  const labels =
    locale === "es"
      ? { copy: "Copiar", copied: "Copiado", ariaCopy: "Copiar código", ariaCopied: "Código copiado" }
      : { copy: "Copy", copied: "Copied", ariaCopy: "Copy code", ariaCopied: "Copied" };

  async function copy() {
    const text = ref.current?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="group relative my-6 overflow-hidden rounded-2xl border border-line bg-[#0f172a] text-slate-100">
      <button
        type="button"
        onClick={copy}
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-100 transition hover:bg-white/20"
        aria-label={copied ? labels.ariaCopied : labels.ariaCopy}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? labels.copied : labels.copy}
      </button>
      <pre {...props} ref={ref} className="overflow-x-auto p-5 pt-11 text-[13px] leading-6" />
    </div>
  );
}
