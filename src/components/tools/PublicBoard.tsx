"use client";

import { useMemo, useState } from "react";
import { SignInButton } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { TOOL_CATEGORY_LABELS } from "@convex/domain/types";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { CategoryFilter, type CategorySelection } from "@/components/tools/CategoryFilter";
import { ToolCardShell } from "@/components/tools/ToolCardShell";
import { SECONDARY_BUTTON_CLASS, PRIMARY_BUTTON_CLASS } from "@/components/ui/formStyles";
import { ToolGridSkeleton } from "@/components/ui/Skeletons";
import { AvailabilityBadge, CategoryAvatar } from "@/components/ui/StatusBadges";
import { Lock } from "lucide-react";

export function PublicBoard() {
  const publicTools = useQuery(api.tools.listPublicAvailable);
  const [selectedCategory, setSelectedCategory] = useState<CategorySelection>("all");

  const filteredTools = useMemo(() => {
    if (!publicTools) return undefined;
    if (selectedCategory === "all") return publicTools;
    return publicTools.filter((tool) => tool.category === selectedCategory);
  }, [publicTools, selectedCategory]);

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <BrandLogo hideTaglineOnMobile />
          <SignInButton mode="modal">
            <button
              type="button"
              className={`shrink-0 whitespace-nowrap ${PRIMARY_BUTTON_CLASS}`}
            >
              Sign in to lend or borrow
            </button>
          </SignInButton>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
              Available neighborhood tools
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
              Sign in with your neighbor account to inspect tool condition, list your own gear,
              or submit borrow requests.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-stone-200/90 bg-surface px-3 py-1.5 text-xs font-medium text-stone-700 shadow-[0_1px_2px_rgba(24,24,27,0.03)] sm:self-auto">
            <Lock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            Owner details hidden until signed in
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-stone-200/80 bg-surface/75 p-3.5 shadow-[0_1px_2px_rgba(24,24,27,0.02)] sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <CategoryFilter
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            label="Filter public tools by category"
          />
          {filteredTools !== undefined && (
            <p className="shrink-0 whitespace-nowrap text-xs font-medium tabular-nums text-ink-muted">
              {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"} available
            </p>
          )}
        </div>

        {filteredTools === undefined ? (
          <ToolGridSkeleton count={6} variant="public" label="Loading public tools" />
        ) : filteredTools.length === 0 ? (
          <EmptyState
            categoryLabel={
              selectedCategory === "all" ? null : TOOL_CATEGORY_LABELS[selectedCategory]
            }
            onShowAll={() => setSelectedCategory("all")}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => (
              <ToolCardShell
                key={tool._id}
                icon={<CategoryAvatar category={tool.category} />}
                title={tool.name}
                meta={TOOL_CATEGORY_LABELS[tool.category]}
                headerRight={<AvailabilityBadge status="available" />}
                footer={
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>Sign in to view condition &amp; owner</span>
                  </div>
                }
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function EmptyState({
  categoryLabel,
  onShowAll,
}: {
  categoryLabel: string | null;
  onShowAll: () => void;
}) {
  if (categoryLabel === null) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-surface p-12 text-center">
        <p className="text-sm font-semibold text-ink">No available tools listed right now.</p>
        <p className="mt-1 text-xs text-ink-muted">
          Sign in to be the first neighbor to list a tool.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-stone-300 bg-surface p-12 text-center">
      <p className="text-sm font-semibold text-ink">
        No {categoryLabel.toLowerCase()} available right now.
      </p>
      <p className="mt-1 text-xs text-ink-muted">
        Try another category, or sign in to see every listing and request future dates.
      </p>
      <button type="button" onClick={onShowAll} className={`mt-4 ${SECONDARY_BUTTON_CLASS}`}>
        Show all categories
      </button>
    </div>
  );
}
