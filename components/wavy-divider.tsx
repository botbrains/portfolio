import type { CSSProperties } from "react";
import clsx from "clsx";

const WAVE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="12" viewBox="0 0 120 12"><path d="M0 6 C 10 1, 20 1, 30 6 S 50 11, 60 6 S 80 1, 90 6 S 110 11, 120 6" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round"/></svg>';

const WAVE_MASK = `url("data:image/svg+xml,${encodeURIComponent(WAVE_SVG)}")`;

export function WavyDivider({ className }: { className?: string }) {
  const style: CSSProperties = {
    backgroundImage: "var(--brand-gradient)",
    WebkitMaskImage: WAVE_MASK,
    maskImage: WAVE_MASK,
    WebkitMaskRepeat: "repeat-x",
    maskRepeat: "repeat-x",
    WebkitMaskSize: "120px 12px",
    maskSize: "120px 12px",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  };
  return <div aria-hidden className={clsx("h-3 w-full", className)} style={style} />;
}
