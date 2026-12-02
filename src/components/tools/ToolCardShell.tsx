import type { ReactNode } from "react";

interface ToolCardShellProps {
  title: string;
  icon?: ReactNode;
  meta?: ReactNode;
  headerRight?: ReactNode;
  badges?: ReactNode;
  body?: ReactNode;
  footer: ReactNode;
}

/**
 * Shared card layout used across public, browse, and owner-listing views.
 */
export function ToolCardShell({
  title,
  icon,
  meta,
  headerRight,
  badges,
  body,
  footer,
}: ToolCardShellProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-stone-200/90 bg-surface p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)] transition-all duration-150 hover:border-stone-300/90 hover:shadow-[0_8px_24px_-12px_rgba(24,24,27,0.14)]">
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            {icon}
            <div className="min-w-0">
              <h2 className="min-w-0 break-words text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                {title}
              </h2>
              {meta && (
                <p className="mt-0.5 text-xs font-medium text-ink-muted">{meta}</p>
              )}
            </div>
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </div>
        {badges && <div className="mt-3 flex flex-wrap gap-1.5">{badges}</div>}
        {body && (
          <p className="mt-3.5 line-clamp-2 break-words text-sm leading-relaxed text-ink-muted">
            {body}
          </p>
        )}
      </div>

      <div className="mt-4 border-t border-stone-100 pt-3.5">{footer}</div>
    </article>
  );
}
