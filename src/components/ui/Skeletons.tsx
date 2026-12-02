interface ToolGridSkeletonProps {
  count?: number;
  variant?: "public" | "member" | "listing";
  columns?: "two" | "three";
  label?: string;
}

export function ToolGridSkeleton({
  count = 6,
  variant = "member",
  columns = "three",
  label = "Loading tools",
}: ToolGridSkeletonProps) {
  const gridClass =
    columns === "two"
      ? "grid grid-cols-1 gap-4 md:grid-cols-2"
      : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div role="status" aria-label={label} className={gridClass}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex min-w-0 flex-col justify-between rounded-2xl border border-stone-200/90 bg-surface p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
        >
          <div className="animate-pulse">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="h-9 w-9 shrink-0 rounded-xl bg-surface-muted" />
                <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                  <div className="h-4 w-3/4 rounded-md bg-stone-200/80" />
                  <div className="h-3 w-1/2 rounded-md bg-surface-muted" />
                </div>
              </div>
              <div className="h-5 w-16 shrink-0 rounded-full bg-surface-muted" />
            </div>

            {variant !== "public" && (
              <div className="mt-4 space-y-2">
                <div className="h-3.5 w-full rounded-md bg-surface-muted" />
                <div className="h-3.5 w-4/5 rounded-md bg-surface-muted" />
              </div>
            )}
          </div>

          <div className="mt-4 animate-pulse border-t border-stone-100 pt-3.5">
            {variant === "public" ? (
              <div className="h-3 w-44 rounded-md bg-surface-muted" />
            ) : variant === "listing" ? (
              <div className="flex justify-end gap-2">
                <div className="h-7 w-14 rounded-lg bg-surface-muted" />
                <div className="h-7 w-16 rounded-lg bg-surface-muted" />
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-surface-muted" />
                  <div className="h-3.5 w-20 rounded-md bg-stone-200/70" />
                </div>
                <div className="h-7 w-24 rounded-lg bg-surface-muted" />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function LoanListSkeleton({
  count = 3,
  label = "Loading loans",
}: {
  count?: number;
  label?: string;
}) {
  return (
    <div role="status" aria-label={label} className="space-y-3">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="animate-pulse rounded-2xl border border-stone-200/90 bg-surface p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <div className="h-4 w-48 rounded-md bg-stone-200/80" />
                <div className="h-5 w-16 rounded-full bg-surface-muted" />
                <div className="h-5 w-14 rounded-md bg-surface-muted" />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="h-3.5 w-36 rounded-md bg-surface-muted" />
                <div className="h-3.5 w-28 rounded-md bg-surface-muted" />
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <div className="h-7 w-20 rounded-lg bg-surface-muted" />
            </div>
          </div>
          <div className="mt-3.5 border-t border-stone-100 pt-2.5">
            <div className="h-3 w-44 rounded-md bg-surface-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminUsersRowsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }, (_, index) => (
        <tr key={index} aria-hidden="true" className="animate-pulse">
          <td className="px-4 py-3.5">
            <div className="h-4 w-36 rounded-md bg-stone-200/80" />
          </td>
          <td className="px-4 py-3.5">
            <div className="h-3.5 w-14 rounded-md bg-surface-muted" />
          </td>
          <td className="px-4 py-3.5">
            <div className="h-5 w-24 rounded-full bg-surface-muted" />
          </td>
          <td className="px-4 py-3.5">
            <div className="ml-auto h-7 w-32 rounded-lg bg-surface-muted" />
          </td>
        </tr>
      ))}
    </>
  );
}

export function DashboardSyncSkeleton() {
  return (
    <div role="status" aria-label="Syncing your neighbor profile" className="space-y-6">
      <div aria-hidden="true" className="animate-pulse space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <div className="space-y-2">
            <div className="h-5 w-44 rounded-md bg-stone-200/80" />
            <div className="h-3.5 w-80 max-w-full rounded-md bg-surface-muted" />
          </div>
          <div className="hidden h-3.5 w-20 rounded-md bg-surface-muted sm:block" />
        </div>

        <div className="space-y-3 rounded-2xl border border-stone-200/80 bg-surface/75 p-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="h-10 w-full rounded-xl bg-surface-muted sm:max-w-md" />
            <div className="h-10 w-44 shrink-0 rounded-xl bg-surface-muted" />
          </div>
          <div className="flex gap-1.5 overflow-hidden border-t border-stone-100 pt-3">
            {[78, 86, 68, 72, 74, 84, 82, 58].map((width, index) => (
              <div
                key={index}
                style={{ width }}
                className="h-8 shrink-0 rounded-lg bg-surface-muted"
              />
            ))}
          </div>
        </div>
      </div>

      <ToolGridSkeleton count={6} variant="member" label="Loading catalog" />
    </div>
  );
}
