"use client";

import { useState } from "react";
import type { Id } from "@convex/_generated/dataModel";
import {
  TOOL_CATEGORY_LABELS,
  TOOL_CONDITION_LABELS,
} from "@convex/domain/types";
import {
  AvailabilityToggle,
  matchesSearch,
  ToolSearchInput,
  type AvailabilityFilter,
} from "@/components/tools/BrowseFilters";
import { CategoryFilter, type CategorySelection } from "@/components/tools/CategoryFilter";
import { ToolCardShell } from "@/components/tools/ToolCardShell";
import { ToolGridSkeleton } from "@/components/ui/Skeletons";
import {
  AvailabilityBadge,
  CategoryAvatar,
  TrustedLenderBadge,
} from "@/components/ui/StatusBadges";
import type { AuthenticatedToolItem } from "@/types/lendloop";

export function BrowseToolsTab({
  tools,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onChangeSearch,
  onRequestBorrow,
}: {
  tools: AuthenticatedToolItem[] | undefined;
  selectedCategory: CategorySelection;
  onSelectCategory: (category: CategorySelection) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  onRequestBorrow: (tool: { _id: Id<"tools">; name: string }) => void;
}) {
  const [availability, setAvailability] = useState<AvailabilityFilter>("all");

  const filtered = (tools ?? []).filter(
    (tool) =>
      (availability === "all" || tool.status === "available") &&
      matchesSearch(tool, searchQuery),
  );

  const hasActiveFilters =
    selectedCategory !== "all" || searchQuery.trim() !== "" || availability !== "all";

  function resetFilters() {
    onSelectCategory("all");
    onChangeSearch("");
    setAvailability("all");
  }

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-lg font-semibold tracking-[-0.015em] text-ink">
              Neighborhood catalog
            </h1>
            <p className="mt-0.5 text-xs text-ink-muted">
              Browse shared gear nearby and request borrow dates directly from neighbors.
            </p>
          </div>
          {tools !== undefined && (
            <span className="text-xs font-medium tabular-nums text-ink-muted">
              Showing {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
            </span>
          )}
        </div>

        <div className="space-y-3 rounded-2xl border border-stone-200/80 bg-surface/75 p-3.5 shadow-[0_1px_2px_rgba(24,24,27,0.02)] sm:p-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <ToolSearchInput value={searchQuery} onChange={onChangeSearch} />
            <AvailabilityToggle value={availability} onChange={setAvailability} />
          </div>

          <div className="border-t border-stone-100 pt-3">
            <CategoryFilter
              selected={selectedCategory}
              onSelect={onSelectCategory}
              label="Filter tools by category"
            />
          </div>
        </div>
      </div>

      {tools === undefined ? (
        <ToolGridSkeleton count={6} variant="member" label="Loading neighborhood catalog" />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-surface p-12 text-center">
          <p className="text-sm font-semibold text-ink">No tools match your current filter.</p>
          <p className="mt-1 text-xs text-ink-muted">
            Try clearing your search or showing all categories and availability.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg border border-stone-300 bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => {
            const ownerLabel = tool.isOwner ? "You" : tool.ownerDisplayName;
            const ownerInitial = ownerLabel.trim().charAt(0).toUpperCase() || "N";
            return (
              <ToolCardShell
                key={tool._id}
                icon={<CategoryAvatar category={tool.category} />}
                title={tool.name}
                meta={`${TOOL_CATEGORY_LABELS[tool.category]} · ${TOOL_CONDITION_LABELS[tool.condition]}`}
                headerRight={<AvailabilityBadge status={tool.status} />}
                body={tool.description}
                footer={
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[11px] font-semibold text-stone-700 ring-1 ring-inset ring-stone-200/90"
                      >
                        {ownerInitial}
                      </span>
                      <span className="truncate font-medium text-ink">
                        {ownerLabel}
                      </span>
                      {tool.isOwnerTrustedLender && <TrustedLenderBadge />}
                    </div>

                    {!tool.isOwner && (
                      <button
                        type="button"
                        onClick={() => onRequestBorrow({ _id: tool._id, name: tool.name })}
                        className="shrink-0 whitespace-nowrap rounded-lg bg-pine px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-pine-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-1 cursor-pointer"
                      >
                        {tool.status === "borrowed" ? "Book future dates" : "Request borrow"}
                      </button>
                    )}
                  </div>
                }
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
