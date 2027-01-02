import type { ReactNode } from "react";
import clsx from "clsx";

export function WindowFrame({
  title,
  eyebrow,
  actions,
  children,
  className,
  bodyClassName,
  titleBar = "gradient",
  interactive = false,
}: {
  title?: ReactNode;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  titleBar?: "gradient" | "subtle";
  interactive?: boolean;
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl p-[2px]",
        interactive ? "window-card-frame" : "window-frame",
        className,
      )}
    >
      <div className={clsx("overflow-hidden rounded-[0.875rem] bg-panel", bodyClassName)}>
        {title ? (
          <div
            className={clsx(
              "flex items-center gap-2 px-4 py-2",
              titleBar === "gradient"
                ? "window-titlebar"
                : "border-b border-line bg-paper/60 text-muted",
            )}
          >
            <span className="flex items-center gap-1.5" aria-hidden>
              <span className="block h-2 w-2 rounded-[1px] border-[1.5px] border-current opacity-75" />
              <span className="block h-2 w-2 rounded-[1px] border-[1.5px] border-current opacity-75" />
              <span className="block h-2 w-2 rounded-[1px] border-[1.5px] border-current opacity-75" />
            </span>
            <span
              className={clsx(
                "ml-1 min-w-0 flex-1 truncate font-mono text-[10px] font-bold uppercase tracking-[0.16em]",
                titleBar === "subtle" && "text-muted",
              )}
            >
              {eyebrow ? <span className="opacity-70">{eyebrow} / </span> : null}
              {title}
            </span>
            {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}
