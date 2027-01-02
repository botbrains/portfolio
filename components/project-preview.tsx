import clsx from "clsx";

const PREVIEWS: Record<string, { glyph: string; label: string; note: string }> = {
  "one4-dev": {
    glyph: "/.*/",
    label: "regex playground",
    note: "live · accounts · payments",
  },
  "cat-rave-radio": {
    glyph: "233",
    label: "DJ sets → Sonos",
    note: "docker · nas · tailscale",
  },
  "bitcoin-data-analysis": {
    glyph: "₿",
    label: "4 network signals",
    note: "python · jupyter",
  },
  miner4: {
    glyph: "M4",
    label: "hashrate market",
    note: "archived · repo",
  },
  "portfolio-platform": {
    glyph: "</>",
    label: "this portfolio",
    note: "next · prisma · neon",
  },
};

export function ProjectPreview({ slug, className }: { slug: string; className?: string }) {
  const preview = PREVIEWS[slug] ?? {
    glyph: slug.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase() || "PR",
    label: slug.replace(/-/g, " "),
    note: "case study",
  };
  return (
    <div
      aria-hidden
      className={clsx(
        "relative isolate flex h-36 flex-col justify-between overflow-hidden rounded-xl bg-[#0b0e17] p-4 text-[#fff9f2]",
        className,
      )}
    >
      <div className="preview-dots pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#e3a5ee]/25 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-14 -left-10 h-28 w-28 rounded-full bg-[#4df8ce]/20 blur-2xl" />
      <div className="relative flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#fff9f2]/70">
        <span>{preview.label}</span>
        <span className="text-right">{preview.note}</span>
      </div>
      <div className="relative flex items-end justify-between gap-3">
        <span className="gradient-text-pastel font-mono text-4xl font-bold leading-none tracking-tight sm:text-5xl">
          {preview.glyph}
        </span>
        <span className="flex items-center gap-1 pb-1">
          <span className="h-1.5 w-10 rounded-full bg-[#4df8ce]/80" />
          <span className="h-1.5 w-6 rounded-full bg-[#84a1fd]/80" />
          <span className="h-1.5 w-3 rounded-full bg-[#e3a5ee]/80" />
        </span>
      </div>
    </div>
  );
}
