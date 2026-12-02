import {
  TOOL_CATEGORY_LABELS,
  TOOL_CONDITION_LABELS,
  type LoanStatus,
  type ToolCategory,
  type ToolCondition,
} from "@convex/domain/types";
import { getCategoryIcon } from "@/lib/categoryIcons";
import { ShieldCheck } from "lucide-react";

const CATEGORY_AVATAR_STYLES: Record<ToolCategory, string> = {
  power_tools: "bg-amber-50 text-amber-800 ring-amber-200/80",
  garden: "bg-emerald-50 text-emerald-800 ring-emerald-200/80",
  kitchen: "bg-orange-50 text-orange-800 ring-orange-200/80",
  camping: "bg-teal-50 text-teal-800 ring-teal-200/80",
  electronics: "bg-sky-50 text-sky-800 ring-sky-200/80",
  automotive: "bg-slate-100 text-slate-700 ring-slate-200",
  other: "bg-stone-100 text-stone-700 ring-stone-200",
};

export function CategoryAvatar({ category }: { category: ToolCategory }) {
  const Icon = getCategoryIcon(category);
  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${CATEGORY_AVATAR_STYLES[category]}`}
      aria-hidden="true"
    >
      <Icon className="h-4 w-4" />
    </div>
  );
}

export function CategoryBadge({ category }: { category: ToolCategory }) {
  const Icon = getCategoryIcon(category);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-800 ring-1 ring-inset ring-stone-300/70">
      <Icon className="h-3.5 w-3.5 text-stone-600" aria-hidden="true" />
      {TOOL_CATEGORY_LABELS[category]}
    </span>
  );
}

export function ConditionBadge({ condition }: { condition: ToolCondition }) {
  return (
    <span className="inline-flex items-center rounded-md bg-surface-muted px-2 py-0.5 text-xs font-medium text-stone-700 ring-1 ring-inset ring-stone-200">
      {TOOL_CONDITION_LABELS[condition]}
    </span>
  );
}

export function AvailabilityBadge({
  status,
}: {
  status: "available" | "borrowed";
}) {
  if (status === "available") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-900 ring-1 ring-inset ring-emerald-700/20">
        <span
          className="h-1.5 w-1.5 rounded-full bg-emerald-700"
          aria-hidden="true"
        />
        Available
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900 ring-1 ring-inset ring-amber-700/25">
      <span
        className="h-1.5 w-1.5 rounded-full bg-amber-600"
        aria-hidden="true"
      />
      Borrowed today
    </span>
  );
}

const LOAN_STATUS_STYLES: Record<LoanStatus, string> = {
  pending: "bg-sky-50 text-sky-900 ring-sky-700/25",
  approved: "bg-emerald-50 text-emerald-900 ring-emerald-700/25",
  declined: "bg-rose-50 text-rose-900 ring-rose-700/25",
  returned: "bg-stone-100 text-stone-800 ring-stone-300",
  cancelled: "bg-stone-50 text-stone-600 ring-stone-300",
};

export function LoanStatusBadge({
  status,
  isOverdue,
}: {
  status: LoanStatus;
  isOverdue?: boolean;
}) {
  if (isOverdue) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-900 ring-1 ring-inset ring-red-700/30">
        <span
          className="h-1.5 w-1.5 rounded-full bg-red-600"
          aria-hidden="true"
        />
        Overdue
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${LOAN_STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

export function TrustedLenderBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-pine/10 px-2 py-0.5 text-xs font-semibold text-pine ring-1 ring-inset ring-pine/20">
      <ShieldCheck className="h-3.5 w-3.5 text-pine" aria-hidden="true" />
      Trusted Lender
    </span>
  );
}
